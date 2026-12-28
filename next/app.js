var cg=Object.defineProperty;var hg=(i,t,e)=>t in i?cg(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var va=(i,t,e)=>hg(i,typeof t!="symbol"?t+"":t,e);var hp=0,Cu=1,up=2;var $s=1,fp=2,Or=3,Ui=0,xn=1,tn=2,Xs=0,Br=1,zr=2,Pu=3,Iu=4,dp=5;var js=100,pp=101,mp=102,gp=103,vp=104,bp=200,xp=201,_p=202,yp=203,Lu=204,Du=205,Mp=206,Sp=207,wp=208,Ep=209,Tp=210,Ap=211,Rp=212,Cp=213,Pp=214,Tl=0,Al=1,Rl=2,wr=3,Cl=4,Pl=5,Il=6,Ll=7,lc=0,Ip=1,Lp=2,ki=0,Nu=1,Fu=2,Uu=3,ku=4,Ou=5,Bu=6,so=7;var zu=300,ss=301,Ss=302,ro=303,ao=304,Dl=1e3,Ri=1001,Nl=1002,je=1003,cc=1004;var Hu=1005;var Ze=1006,Dp=1007;var Ks=1008;var zn=1009,Gu=1010,Vu=1011,Hr=1012,hc=1013,bi=1014,_n=1015,xi=1016,uc=1017,fc=1018,Ys=1020,Wu=35902,qu=35899,$u=1021,Xu=1022,yn=1023,Pi=1026,Oi=1027,ju=1028,dc=1029,ws=1030,pc=1031;var mc=1033,oo=33776,lo=33777,co=33778,ho=33779,gc=35840,vc=35841,bc=35842,xc=35843,_c=36196,yc=37492,Mc=37496,Sc=37488,wc=37489,uo=37490,Ec=37491,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Nc=37816,Fc=37817,Uc=37818,kc=37819,Oc=37820,Bc=37821,zc=36492,Hc=36494,Gc=36495,Vc=36283,Wc=36284,fo=36285,qc=36286;var Aa=2300,Fl=2301,Sl=2302,vu=2303,bu=2400,xu=2401,_u=2402;var Np=3200;var $c=0,Fp=1,kn="",Fn="srgb",Ra="srgb-linear",Ca="linear",ke="srgb";var wl=7680;var Up=519,kp=512,Op=513,Bp=514,Ku=515,zp=516,Hp=517,Yu=518,Ju=519,Zu=35044,po=35048;var Qu="300 es",ei=2e3,Er=2001;function ug(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fg.Float16Array=Float16Array);function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Tr("canvas");return i.style.display="block",i}var Sd={},Ar=null;function Pa(...i){let t="THREE."+i.shift();Ar?Ar("log",t,...i):console.log(t,...i)}function Vp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Vp(i);let t="THREE."+i.shift();if(Ar)Ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Vp(i);let t="THREE."+i.shift();if(Ar)Ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ci(...i){let t=i.join(" ");t in Sd||(Sd[t]=!0,Zt(...i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qp={[Tl]:Tl,[Rl]:Il,[Cl]:Cl,[wr]:Pl,[Al]:Al,[Il]:Rl,[Ll]:Ll,[Pl]:wr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qh=Math.PI/180,Ul=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function pg(i,t){return(i%t+t)%t}function $h(i,t,e){return(1-e)*i+e*t}function Xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rf=class rf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rf.prototype.isVector2=!0;var Gt=rf,Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o;let b=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=b,c*=b,u*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},af=class af{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};af.prototype.isVector3=!0;var V=af,Xh=new V,wd=new Cn,of=class of{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],_=s[4],M=s[7],w=s[2],y=s[5],v=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*g+o*_+l*y,r[6]=a*m+o*M+l*v,r[1]=c*x+u*b+f*w,r[4]=c*g+u*_+f*y,r[7]=c*m+u*M+f*v,r[2]=h*x+d*b+p*w,r[5]=h*g+d*_+p*y,r[8]=h*m+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jh.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jh.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};of.prototype.isMatrix3=!0;var Qt=of,jh=new Qt,Ed=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ra]:{primaries:t,whitePoint:n,transfer:Ca,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var _e=mg();function es(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Tr("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=es(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(es(e[n]/255)*255):e[n]=es(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gg=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kh(s[a].image)):r.push(Kh(s[a]))}else r=Kh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var vg=0,Yh=new V,gn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Ze,a=Ks,o=yn,l=zn,c=i.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Js(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dl:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dl:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=zu;gn.DEFAULT_ANISOTROPY=1;var lf=class lf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(d+1)/2,w=(m+1)/2,y=(u+h)/4,v=(f+x)/4,S=(p+g)/4;return _>M&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(f-x)/b,this.z=(h-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lf.prototype.isVector4=!0;var Ie=lf,Ol=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ol{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oc=class oc{constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),a=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,xg)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ps.crossVectors(n,qn),ps.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ps.crossVectors(n,qn)),ps.normalize(),Vo.crossVectors(qn,ps),s[0]=ps.x,s[4]=Vo.x,s[8]=qn.x,s[1]=ps.y,s[5]=Vo.y,s[9]=qn.y,s[2]=ps.z,s[6]=Vo.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],_=n[7],M=n[11],w=n[15],y=s[0],v=s[4],S=s[8],C=s[12],T=s[1],L=s[5],R=s[9],I=s[13],N=s[2],z=s[6],O=s[10],U=s[14],$=s[3],W=s[7],K=s[11],it=s[15];return r[0]=a*y+o*T+l*N+c*$,r[4]=a*v+o*L+l*z+c*W,r[8]=a*S+o*R+l*O+c*K,r[12]=a*C+o*I+l*U+c*it,r[1]=u*y+f*T+h*N+d*$,r[5]=u*v+f*L+h*z+d*W,r[9]=u*S+f*R+h*O+d*K,r[13]=u*C+f*I+h*U+d*it,r[2]=p*y+x*T+g*N+m*$,r[6]=p*v+x*L+g*z+m*W,r[10]=p*S+x*R+g*O+m*K,r[14]=p*C+x*I+g*U+m*it,r[3]=b*y+_*T+M*N+w*$,r[7]=b*v+_*L+M*z+w*W,r[11]=b*S+_*R+M*O+w*K,r[15]=b*C+_*I+M*U+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],b=l*d-c*h,_=o*d-c*f,M=o*h-l*f,w=a*d-c*u,y=a*h-l*u,v=a*f-o*u;return e*(x*b-g*_+m*M)-n*(p*b-g*w+m*y)+s*(p*_-x*w+m*v)-r*(p*M-x*y+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=e*o-n*a,_=e*l-s*a,M=e*c-r*a,w=n*l-s*o,y=n*c-r*o,v=s*c-r*l,S=u*x-f*p,C=u*g-h*p,T=u*m-d*p,L=f*g-h*x,R=f*m-d*x,I=h*m-d*g,N=b*I-_*R+M*L+w*T-y*C+v*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(o*I-l*R+c*L)*z,t[1]=(s*R-n*I-r*L)*z,t[2]=(x*v-g*y+m*w)*z,t[3]=(h*y-f*v-d*w)*z,t[4]=(l*T-a*I-c*C)*z,t[5]=(e*I-s*T+r*C)*z,t[6]=(g*M-p*v-m*_)*z,t[7]=(u*v-h*M+d*_)*z,t[8]=(a*R-o*T+c*S)*z,t[9]=(n*T-e*R-r*S)*z,t[10]=(p*y-x*M+m*b)*z,t[11]=(f*M-u*y-d*b)*z,t[12]=(o*C-a*L-l*S)*z,t[13]=(e*L-n*C+s*S)*z,t[14]=(x*_-p*w-g*b)*z,t[15]=(u*w-f*_+h*b)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,b=l*c,_=l*u,M=l*f,w=n.x,y=n.y,v=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+M)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(h+m))*y,s[6]=(g+b)*y,s[7]=0,s[8]=(p+_)*v,s[9]=(g-b)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ar.set(s[0],s[1],s[2]).length(),o=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,u=1/o,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Er)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ei)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Er)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};oc.prototype.isMatrix4=!0;var Me=oc,ar=new V,fi=new Me,bg=new V(0,0,0),xg=new V(1,1,1),ps=new V,Vo=new V,qn=new V,Ad=new Me,Rd=new Cn,ns=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_g=0,Cd=new V,or=new Cn,Yi=new Me,Wo=new V,ba=new V,yg=new V,Mg=new Cn,Pd=new V(1,0,0),Id=new V(0,1,0),Ld=new V(0,0,1),Dd={type:"added"},Sg={type:"removed"},lr={type:"childadded",child:null},Jh={type:"childremoved",child:null},Zh=!0,Qh=!0,vn=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ns,n=new Cn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Qt}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Cd.copy(t).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(ba,Wo,this.up):Yi.lookAt(Wo,ba,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Yi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dd),lr.child=t,this.dispatchEvent(lr),lr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sg),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}};vn.DEFAULT_UP=new V(0,1,0);var Rn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ks={h:0,s:0,l:0};function tu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=pg(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tu(a,r,t+1/3),this.g=tu(a,r,t),this.b=tu(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return _e.workingToColorSpace(An.copy(this),t),Math.round(ye(An.r*255,0,255))*65536+Math.round(ye(An.g*255,0,255))*256+Math.round(ye(An.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Fn){_e.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(ks),di.s===0&&(di.h=ks.h),ks.s===0&&(ks.h=di.h);let n=$h(di.h,ks.h,e),s=$h(di.s,ks.s,e),r=$h(di.l,ks.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new oe;oe.NAMES=jp;var Gs=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new V,Ji=new V,eu=new V,Zi=new V,cr=new V,hr=new V,Nd=new V,nu=new V,iu=new V,su=new V,ru=new Ie,au=new Ie,ou=new Ie,Ir=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Ji.subVectors(n,e),eu.subVectors(t,e);let a=pi.dot(pi),o=pi.dot(Ji),l=pi.dot(eu),c=Ji.dot(Ji),u=Ji.dot(eu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(a,Zi.y),l.addScaledVector(o,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ru.setScalar(0),au.setScalar(0),ou.setScalar(0),ru.fromBufferAttribute(t,e),au.fromBufferAttribute(t,n),ou.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ru,r.x),a.addScaledVector(au,r.y),a.addScaledVector(ou,r.z),a}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Ji.subVectors(t,e),pi.cross(Ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),pi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;cr.subVectors(s,n),hr.subVectors(r,n),nu.subVectors(t,n);let l=cr.dot(nu),c=hr.dot(nu);if(l<=0&&c<=0)return e.copy(n);iu.subVectors(t,s);let u=cr.dot(iu),f=hr.dot(iu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(cr,a);su.subVectors(t,r);let d=cr.dot(su),p=hr.dot(su);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(hr,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Nd.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(Nd,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(cr,a).addScaledVector(hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xa),$o.subVectors(this.max,xa),ur.subVectors(t.a,xa),fr.subVectors(t.b,xa),dr.subVectors(t.c,xa),!lu(Eg,ur,fr,dr,$o)))return!1;ms.subVectors(fr,ur),gs.subVectors(dr,fr),Os.subVectors(ur,dr);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Os.z,Os.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Os.z,0,-Os.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Os.y,Os.x,0];return lu(e,ur,fr,dr,$o)?(Xo.crossVectors(ms,gs),e=[Xo.x,Xo.y,Xo.z],lu(e,ur,fr,dr,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qi=[new V,new V,new V,new V,new V,new V,new V,new V],mi=new V,qo=new Li,ur=new V,fr=new V,dr=new V,ms=new V,gs=new V,Os=new V,xa=new V,$o=new V,Xo=new V,Bs=new V,Eg=[1,0,0,0,1,0,0,0,1];function lu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),u=n.dot(Bs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var sn=new V,jo=new Gt,Tg=0,Oe=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xp(t,this.array)}};var La=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Da=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var zt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ag=new Li,_a=new V,cu=new V,ni=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ag.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(cu)),this.expandByPoint(_a.copy(t.center).sub(cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rg=0,ti=new Me,hu=new vn,pr=new V,$n=new Li,ya=new Li,Ti=new V,Ko=new V,Yo=new V,Ee=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ug(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return hu.lookAt(t),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ko.addVectors(this.boundingBox.min,$n.min),Yo.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Ko),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ya.setFromBufferAttribute(o),this.morphTargetsRelative?(Ko.addVectors($n.min,ya.min),Yo.addVectors($n.max,ya.max),$n.expandByPoint(Ko),$n.expandByPoint(Yo)):($n.expandByPoint(ya.min),$n.expandByPoint(ya.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ti.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),Ti.add(pr)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new V,l[C]=new V;let u=new V,f=new V,h=new V,d=new Gt,p=new Gt,x=new Gt,g=new V,m=new V;function b(C,T,L){c[C]=c[T]=c[L]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,L),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(R),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(R),o[C].add(g),o[T].add(g),o[L].add(g),l[C].add(m),l[T].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,T=_.length;C<T;++C){let L=_[C],R=L.start,I=L.count;for(let N=R,z=Math.min(t.count,R+I);N<z;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new V,w=new V,y=new V,v=new V;function S(C){y.fromBufferAttribute(s,C),v.copy(y);let T=o[C];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,T);let R=w.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,T=n.count;C<T;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Oe(h,u,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=Js()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Js()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new V,Na=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xp(t,this.data.array)}},uu=new V,Cg=new V,Pg=new Qt,gi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=uu.subVectors(n,e).cross(Cg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pg.getNormalMatrix(t),s=this.coplanarPoint(uu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ig=0,ii=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=Br,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Du,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Lr=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,Ma=new V,gr=new V,vr=new V,br=new Gt,Sa=new Gt,Kp=new Me,Jo=new V,wa=new V,Zo=new V,Ud=new Gt,fu=new Gt,kd=new Gt,Fa=class extends vn{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zl(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Na(n,3,0,!1)),mr.setAttribute("uv",new Na(n,2,3,!1))}this.geometry=mr,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Kp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-vr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qo(Jo.set(-.5,-.5,0),vr,a,gr,s,r),Qo(wa.set(.5,-.5,0),vr,a,gr,s,r),Qo(Zo.set(.5,.5,0),vr,a,gr,s,r),Ud.set(0,0),fu.set(1,0),kd.set(1,1);let o=t.ray.intersectTriangle(Jo,wa,Zo,!1,Ma);if(o===null&&(Qo(wa.set(-.5,.5,0),vr,a,gr,s,r),fu.set(0,1),o=t.ray.intersectTriangle(Jo,Zo,wa,!1,Ma),o===null))return;let l=t.ray.origin.distanceTo(Ma);l<t.near||l>t.far||e.push({distance:l,point:Ma.clone(),uv:Ir.getInterpolation(Ma,Jo,wa,Zo,Ud,fu,kd,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Qo(i,t,e,n,s,r){br.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sa.x=r*br.x-s*br.y,Sa.y=s*br.x+r*br.y):Sa.copy(br),i.copy(t),i.x+=Sa.x,i.y+=Sa.y,i.applyMatrix4(Kp)}var ts=new V,du=new V,tl=new V,el=new V,Vs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){du.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),el.copy(this.origin).sub(du);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tl),o=el.dot(this.direction),l=-el.dot(tl),c=el.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(du).addScaledVector(tl,h),d}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,b=n.y-a.y,_=n.z-a.z,M=Math.abs(l),w=Math.abs(c),y=Math.abs(u),v,S,C,T,L,R,I,N,z,O,U,$;if(M>=w&&M>=y?(C=l,R=f,z=p,$=m,l>=0?(v=c,S=u,T=h,L=d,I=x,N=g,O=b,U=_):(v=u,S=c,T=d,L=h,I=g,N=x,O=_,U=b)):w>=y?(C=c,R=h,z=x,$=b,c>=0?(v=u,S=l,T=d,L=f,I=g,N=p,O=_,U=m):(v=l,S=u,T=f,L=d,I=p,N=g,O=m,U=_)):(C=u,R=d,z=g,$=_,u>=0?(v=l,S=c,T=f,L=h,I=p,N=x,O=m,U=b):(v=c,S=l,T=h,L=f,I=x,N=p,O=b,U=m)),C===0)return null;let W=v/C,K=S/C,it=1/C,ct=T-W*R,pt=L-K*R,J=I-W*z,ft=N-K*z,Et=O-W*$,Dt=U-K*$,dt=Et*ft-Dt*J,qt=ct*Dt-pt*Et,De=J*pt-ft*ct;if(s){if(dt<0||qt<0||De<0)return null}else if((dt<0||qt<0||De<0)&&(dt>0||qt>0||De>0))return null;let kt=dt+qt+De;if(kt===0)return null;let ce=it*(dt*R+qt*z+De*$);return(kt>0?ce<0:ce>0)?null:this.at(ce/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hl=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new Me,zs=new Vs,nl=new ni,Bd=new V,il=new V,sl=new V,rl=new V,zd=new V,Hd=new V,Gd=new V,al=new Gt,ol=new Gt,ll=new Gt,pu=new Ie,cl=new Ie,Vd=new V,hl=new V,me=class extends vn{constructor(t=new Ee,e=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(pu.fromBufferAttribute(a[c],e),o?cl.addScaledVector(pu,f):cl.addScaledVector(pu.sub(n),f))}n.add(cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(nl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(nl,Bd)===null||zs.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,w=_;M<w;M+=3){let y=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=ul(this,m,t,n,c,u,f,y,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=ul(this,a,t,n,c,u,f,b,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,w=_;M<w;M+=3){let y=M,v=M+1,S=M+2;s=ul(this,m,t,n,c,u,f,y,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=g,_=g+1,M=g+2;s=ul(this,a,t,n,c,u,f,b,_,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lg(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ui,o),l===null)return null;hl.copy(o),hl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:i}}function ul(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,il),i.getVertexAttribute("position",l,sl),i.getVertexAttribute("position",c,rl);let u=Lg(i,t,e,n,il,sl,rl,Vd);if(u){let f=new V;Ir.getBarycoord(Vd,il,sl,rl,f),s&&(i.getVertexAttribute("uv",o,al),i.getVertexAttribute("uv",l,ol),i.getVertexAttribute("uv",c,ll),u.uv=new Gt().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),r&&(i.getVertexAttribute("uv1",o,al),i.getVertexAttribute("uv1",l,ol),i.getVertexAttribute("uv1",c,ll),u.uv1=new Gt().addScaledVector(al,f.x).addScaledVector(ol,f.y).addScaledVector(ll,f.z)),a&&(i.getVertexAttribute("normal",o,zd),i.getVertexAttribute("normal",l,Hd),i.getVertexAttribute("normal",c,Gd),u.normal=new V().addScaledVector(zd,f.x).addScaledVector(Hd,f.y).addScaledVector(Gd,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Ir.getNormal(il,sl,rl,h.normal),u.face=h,u.barycoord=f}return u}var Di=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=je,u=je,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hs=new ni,Dg=new Gt(.5,.5),fl=new V,Ni=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],_=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-u,m-p,w-b).normalize(),s[1].setComponents(c+a,d+u,m+p,w+b).normalize(),s[2].setComponents(c+o,d+f,m+x,w+_).normalize(),s[3].setComponents(c-o,d-f,m-x,w-_).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,d-h,m-g,w-M).normalize();else if(s[4].setComponents(c-l,d-h,m-g,w-M).normalize(),e===ei)s[5].setComponents(c+l,d+h,m+g,w+M).normalize();else if(e===Er)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Dg.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fl.x=s.normal.x>0?t.max.x:t.min.x,fl.y=s.normal.y>0?t.max.y:t.min.y,fl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new Me,Gl=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ni),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ni),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ws=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vl=new V,Wl=new V,qd=new Me,Ea=new Vs,dl=new ni,mu=new V,$d=new V,Dr=class extends vn{constructor(t=new Ee,e=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vl.fromBufferAttribute(e,s-1),Wl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vl.distanceTo(Wl);t.setAttribute("lineDistance",new zt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;qd.copy(s).invert(),Ea.copy(t.ray).applyMatrix4(qd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),b=u.getX(x+1),_=pl(this,t,Ea,l,m,b,x);_&&e.push(_)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=pl(this,t,Ea,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=pl(this,t,Ea,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=pl(this,t,Ea,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vl.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),e.distanceSqToSegment(Vl,Wl,mu,$d)>n)return;mu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mu);if(!(c<t.near||c>t.far))return{distance:c,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Xd=new V,jd=new V,Ua=class extends Dr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),jd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(jd);t.setAttribute("lineDistance",new zt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ql=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kd=new Me,yu=new Vs,ml=new ni,gl=new V,ka=class extends vn{constructor(t=new Ee,e=new ql){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;Kd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);gl.fromBufferAttribute(f,g),Yd(gl,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)gl.fromBufferAttribute(f,p),Yd(gl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yd(i,t,e,n,s,r,a){let o=yu.distanceSqToPoint(i);if(o<e){let l=new V;yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends gn{constructor(t,e,n,s,r=Ze,a=Ze,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ba=class extends gn{constructor(t=[],e=ss,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bs=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends gn{constructor(t,e,n=bi,s,r,a,o=je,l=je,c,u=Pi,f=1){if(u!==Pi&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends is{constructor(t,e=bi,n=ss,s,r,a=je,o=je,l,c=Pi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ha=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(f,2));function p(x,g,m,b,_,M,w,y,v,S,C){let T=M/v,L=w/S,R=M/2,I=w/2,N=y/2,z=v+1,O=S+1,U=0,$=0,W=new V;for(let K=0;K<O;K++){let it=K*L-I;for(let ct=0;ct<z;ct++){let pt=ct*T-R;W[x]=pt*b,W[g]=it*_,W[m]=N,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=y>0?1:-1,u.push(W.x,W.y,W.z),f.push(ct/v),f.push(1-K/S),U+=1}}for(let K=0;K<S;K++)for(let it=0;it<v;it++){let ct=h+it+z*K,pt=h+it+z*(K+1),J=h+(it+1)+z*(K+1),ft=h+(it+1)+z*K;l.push(ct,pt,ft),l.push(pt,J,ft),$+=6}o.addGroup(d,$,C),d+=$,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ga=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new zt(f,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(d,2));function b(){let M=new V,w=new V,y=0,v=(e-t)/n;for(let S=0;S<=r;S++){let C=[],T=S/r,L=T*(e-t)+t;for(let R=0;R<=s;R++){let I=R/s,N=I*l+o,z=Math.sin(N),O=Math.cos(N);w.x=L*z,w.y=-T*n+g,w.z=L*O,f.push(w.x,w.y,w.z),M.set(z,v,O).normalize(),h.push(M.x,M.y,M.z),d.push(I,1-T),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let T=x[C][S],L=x[C+1][S],R=x[C+1][S+1],I=x[C][S+1];(t>0||C!==0)&&(u.push(T,L,I),y+=3),(e>0||C!==r-1)&&(u.push(L,R,I),y+=3)}c.addGroup(m,y,0),m+=y}function _(M){let w=p,y=new Gt,v=new V,S=0,C=M===!0?t:e,T=M===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),p++;let L=p;for(let R=0;R<=s;R++){let N=R/s*l+o,z=Math.cos(N),O=Math.sin(N);v.x=C*O,v.y=g*T,v.z=C*z,f.push(v.x,v.y,v.z),h.push(0,T,0),y.x=z*.5+.5,y.y=O*.5*T+.5,d.push(y.x,y.y),p++}for(let R=0;R<s;R++){let I=w+R,N=L+R;M===!0?u.push(N,N+1,I):u.push(N+1,N,I),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $l=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new V,M=new V,w=new V;for(let y=0;y<e.length;y+=3)d(e[y+0],_),d(e[y+1],M),d(e[y+2],w),l(_,M,w,b)}function l(b,_,M,w){let y=w+1,v=[];for(let S=0;S<=y;S++){v[S]=[];let C=b.clone().lerp(M,S/y),T=_.clone().lerp(M,S/y),L=y-S;for(let R=0;R<=L;R++)R===0&&S===y?v[S][R]=C:v[S][R]=C.clone().lerp(T,R/L)}for(let S=0;S<y;S++)for(let C=0;C<2*(y-S)-1;C++){let T=Math.floor(C/2);C%2===0?(h(v[S][T+1]),h(v[S+1][T]),h(v[S][T])):(h(v[S][T+1]),h(v[S+1][T+1]),h(v[S+1][T]))}}function c(b){let _=new V;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(b),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function u(){let b=new V;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let M=g(b)/2/Math.PI+.5,w=m(b)/Math.PI+.5;a.push(M,1-w)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let _=a[b+0],M=a[b+2],w=a[b+4],y=Math.max(_,M,w),v=Math.min(_,M,w);y>.9&&v<.1&&(_<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),w<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,_){let M=b*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function p(){let b=new V,_=new V,M=new V,w=new V,y=new Gt,v=new Gt,S=new Gt;for(let C=0,T=0;C<r.length;C+=9,T+=6){b.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),y.set(a[T+0],a[T+1]),v.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(b).add(_).add(M).divideScalar(3);let L=g(w);x(y,T+0,b,L),x(v,T+2,_,L),x(S,T+4,M,L)}}function x(b,_,M,w){w<0&&b.x===1&&(a[_]=b.x-1),M.x===0&&M.z===0&&(a[_]=w/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function Ng(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Va(r,a,e,o,l,c,0),a}function Yp(i,t,e,n,s){let r;if(s===Yg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jd(a/n|0,i[a],i[a+1],r);return r&&Nr(r,r.next)&&(qa(r),r=r.next),r}function qs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Wg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ug(i,n,s,r):Fg(i)){t.push(l.i,i.i,c.i),qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=kg(qs(i),t),Va(i,t,e,n,s,r,2)):a===2&&Og(i,t,e,n,s,r):Va(qs(i),t,e,n,s,r,1);break}}}function Fg(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ta(s,o,r,l,a,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ug(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),g=Math.max(u,f,h),m=Mu(d,p,t,e,n),b=Mu(x,g,t,e,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=m&&M&&M.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,f,c,h,_.x,_.y)&&Xe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ta(o,u,l,f,c,h,M.x,M.y)&&Xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ta(o,u,l,f,c,h,_.x,_.y)&&Xe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Ta(o,u,l,f,c,h,M.x,M.y)&&Xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Nr(n,s)&&Zp(n,e,e.next,s)&&Wa(n,s)&&Wa(s,n)&&(t.push(n.i,e.i,s.i),qa(e),qa(e.next),e=i=s),e=e.next}while(e!==i);return qs(e)}function Og(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xg(a,o)){let l=Qp(a,o);a=qs(a,a.next),l=qs(l,l.next),Va(a,t,e,n,s,r,0),Va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Yp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($g(c))}s.sort(zg);for(let r=0;r<s.length;r++)e=Hg(s[r],e);return e}function zg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hg(i,t){let e=Gg(i,t);if(!e)return t;let n=Qp(e,i);return qs(n,n.next),qs(e,e.next)}function Gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Nr(i,e))return e;do{if(Nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Wa(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Vg(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Vg(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Wg(i,t,e,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qg(s)}function qg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ta(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jp(i,t,e,n,s,r,a,o)}function Xg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jg(i,t)&&(Wa(i,t)&&Wa(t,i)&&Kg(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||Nr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nr(i,t){return i.x===t.x&&i.y===t.y}function Zp(i,t,e,n){let s=bl(Xe(i,t,e)),r=bl(Xe(i,t,n)),a=bl(Xe(e,n,i)),o=bl(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&vl(i,e,t)||r===0&&vl(i,n,t)||a===0&&vl(e,i,n)||o===0&&vl(e,t,n))}function vl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bl(i){return i>0?1:i<0?-1:0}function jg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Zp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Wa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Kg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qp(i,t){let e=Su(i.i,i.x,i.y),n=Su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jd(i,t,e,n){let s=Su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var wu=class{static triangulate(t,e,n=2){return Ng(t,e,n)}},$a=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zd(t),Qd(n,t);let a=t.length;e.forEach(Zd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qd(n,e[l]);let o=wu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xa=class i extends $l{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xs=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let b=m*h-a;for(let _=0;_<c;_++){let M=_*f-r;p.push(M,-b,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,M=b+c*(m+1),w=b+1+c*(m+1),y=b+1+c*m;d.push(_,M,y),d.push(M,w,y)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ja=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new V,h=new V,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,M=a+_*o,w=t*Math.cos(M),y=Math.sqrt(t*t-w*w),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,T=s+C*r;f.x=-y*Math.cos(T),f.y=w,f.z=y*Math.sin(T),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(C+v,1-_),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let _=u[m][b+1],M=u[m][b],w=u[m+1][b],y=u[m+1][b+1];(m!==0||a>0)&&d.push(_,M,y),(m!==n-1||l<Math.PI)&&d.push(M,w,y)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(x,3)),this.setAttribute("uv",new zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ka=class extends ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tp(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Zs(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var tm={clone:Zs,merge:Pn},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=Jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xl=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Un=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$c,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=lc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:r=t,o=2*e-n;break;case _u:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:a=t,l=2*n-e;break;case _u:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,b=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+b*a[c+w]+_*a[l+w]+M*a[f+w];return r}},Yl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Jl=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends _s{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,b=f[m],_=f[m+1],M=t*h+p*2,w=u[M],y=u[M+1],v=ev(n,e,b,w,s);r[p]=em(v,x,_,y,g)}return r}};function em(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ev(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=em(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),xl(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Aa:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break;case vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Aa;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Sl;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;xl(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;xl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function np(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Fl;var ys=class extends jn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Aa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Ql.prototype.ValueTypeName="color";var tc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};tc.prototype.ValueTypeName="number";var ec=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ya=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends jn{constructor(t,e,n){super(t,e,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Aa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="vector";var El={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ip(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ip(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ip(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new ic,Ur=class{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=new WeakMap,sc=class extends Ur{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=El.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=_r.get(a);f===void 0&&(f=[],_r.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Tr("img");function l(){u(),e&&e(this);let f=_r.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}_r.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),El.remove(`image:${t}`);let h=_r.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}_r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),El.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ja=class extends Ur{constructor(t){super(t)}load(t,e,n,s){let r=new gn,a=new sc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Za=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qa=class extends Za{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gu=new Me,sp=new V,rp=new V,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_l=new V,yl=new Cn,Ai=new V,to=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_l,yl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_l,yl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new V,ap=new Gt,op=new Gt,dn=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,ap,op),e.subVectors(op,ap)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eo=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Eu=class extends rc{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends Za{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vi=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var yr=-90,Mr=1,kr=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new dn(yr,Mr,t,e);r.layers=this.layers,this.add(r);let a=new dn(yr,Mr,t,e);a.layers=this.layers,this.add(a);let o=new dn(yr,Mr,t,e);o.layers=this.layers,this.add(o);let l=new dn(yr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new dn(yr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ac=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ef="\\[\\]\\.:\\/",nv=new RegExp("["+ef+"]","g"),nf="[^"+ef+"]",iv="[^"+ef.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",nf),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),lv=new RegExp("^"+sv+rv+av+ov+"$"),cv=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],Tu=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(t){let e=lv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(n)||Ml.includes(e.objectIndex)||Ml.includes(s)||Ml.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Tu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ZM=new Float32Array(1);var lp=new Me,io=class{constructor(t,e,n=0,s=1/0){this.ray=new Vs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lp),this}intersectObject(t,e=!0,n=[]){return Au(t,this,n,e),n.sort(cp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Au(t[s],this,n,e);return n.sort(cp),n}};function cp(i,t){return i.distance-t.distance}function Au(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],t,e,!0)}}var cf=class cf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};cf.prototype.isMatrix2=!0;var Ru=cf;function sf(i,t,e,n){let s=hv(n);switch(e){case $u:return i*t;case ju:return i*t/s.components*s.byteLength;case dc:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case Xu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case xc:return Math.max(i,16)*Math.max(t,8)/4;case gc:case bc:return Math.max(i,8)*Math.max(t,8)/2;case _c:case yc:case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:case uo:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zc:case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fo:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hv(i){switch(i){case zn:case Gu:return{byteLength:1,components:1};case Hr:case Vu:case xi:return{byteLength:2,components:1};case uc:case fc:return{byteLength:2,components:4};case bi:case hc:case _n:return{byteLength:4,components:1};case Wu:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fv(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xv=`#ifdef USE_AOMAP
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
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tv=`#ifdef USE_IRIDESCENCE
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
#endif`,Av=`#ifdef USE_BUMPMAP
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Uv=`#define PI 3.141592653589793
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
} // validated`,kv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,tb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ib=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sb=`#ifdef USE_ANISOTROPY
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
#endif`,rb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cb=`PhysicalMaterial material;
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
#endif`,hb=`uniform sampler2D dfgLUT;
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
}`,ub=`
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
#endif`,fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,db=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mb=`#if defined( USE_POINTS_UV )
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
#endif`,Sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ab=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rb=`#ifdef USE_MORPHTARGETS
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
#endif`,Cb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fb=`#ifdef USE_NORMALMAP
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
#endif`,Ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jb=`float getShadowMask() {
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
}`,Zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qb=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform float backgroundBlurriness;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,kx=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Bx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:dv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:vv,alphatest_pars_fragment:bv,aomap_fragment:xv,aomap_pars_fragment:_v,batching_pars_vertex:yv,batching_vertex:Mv,begin_vertex:Sv,beginnormal_vertex:wv,bsdfs:Ev,iridescence_fragment:Tv,bumpmap_pars_fragment:Av,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Fv,common:Uv,defaultnormal_vertex:kv,displacementmap_pars_vertex:Ov,displacementmap_vertex:Bv,emissivemap_fragment:zv,emissivemap_pars_fragment:Hv,colorspace_fragment:Gv,colorspace_pars_fragment:Vv,envmap_fragment:Wv,envmap_common_pars_fragment:qv,envmap_pars_fragment:$v,envmap_pars_vertex:Xv,envmap_physical_pars_fragment:sb,envmap_vertex:jv,fog_vertex:Kv,fog_pars_vertex:Yv,fog_fragment:Jv,fog_pars_fragment:Zv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:tb,lights_lambert_fragment:eb,lights_lambert_pars_fragment:nb,lights_pars_begin:ib,lights_toon_fragment:rb,lights_toon_pars_fragment:ab,lights_phong_fragment:ob,lights_phong_pars_fragment:lb,lights_physical_fragment:cb,lights_physical_pars_fragment:hb,lights_fragment_begin:ub,lights_fragment_maps:fb,lights_fragment_end:db,lightprobes_pars_fragment:pb,logdepthbuf_fragment:mb,logdepthbuf_pars_fragment:gb,logdepthbuf_pars_vertex:vb,logdepthbuf_vertex:bb,map_fragment:xb,map_pars_fragment:_b,map_particle_fragment:yb,map_particle_pars_fragment:Mb,metalnessmap_fragment:Sb,metalnessmap_pars_fragment:wb,morphinstance_vertex:Eb,morphcolor_vertex:Tb,morphnormal_vertex:Ab,morphtarget_pars_vertex:Rb,morphtarget_vertex:Cb,normal_fragment_begin:Pb,normal_fragment_maps:Ib,normal_pars_fragment:Lb,normal_pars_vertex:Db,normal_vertex:Nb,normalmap_pars_fragment:Fb,clearcoat_normal_fragment_begin:Ub,clearcoat_normal_fragment_maps:kb,clearcoat_pars_fragment:Ob,iridescence_pars_fragment:Bb,opaque_fragment:zb,packing:Hb,premultiplied_alpha_fragment:Gb,project_vertex:Vb,dithering_fragment:Wb,dithering_pars_fragment:qb,roughnessmap_fragment:$b,roughnessmap_pars_fragment:Xb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:Kb,shadowmap_vertex:Yb,shadowmask_pars_fragment:Jb,skinbase_vertex:Zb,skinning_pars_vertex:Qb,skinning_vertex:tx,skinnormal_vertex:ex,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ax,transmission_pars_fragment:ox,uv_pars_fragment:lx,uv_pars_vertex:cx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:vx,depth_vert:bx,depth_frag:xx,distance_vert:_x,distance_frag:yx,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:wx,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:Rx,meshlambert_frag:Cx,meshmatcap_vert:Px,meshmatcap_frag:Ix,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Ux,meshphysical_frag:kx,meshtoon_vert:Ox,meshtoon_frag:Bx,points_vert:zx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Vx,sprite_vert:Wx,sprite_frag:qx},vo=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Xs});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Ze),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Jc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new me(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ss||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zc(i,t,e){return new vo(i,{minFilter:Ks,generateMipmaps:t,type:xi,colorSpace:Ra,depthBuffer:e})}function Vr(i,t,e){return new We({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:xn,blending:Xs,depthTest:!1,depthWrite:!1})}function im(i){return Vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sm(i){return Vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $x=256,rm=256,Xx=512,ff=class{constructor(t){this._cubeMapGenerator=new Jc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xc(6/r),16),$x),o=Math.min(2*a,rm),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zc(a,!1,!1),n.texture.minFilter=Ze);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jx());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ss||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xc(s),rm),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jx(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},zi={basic:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new oe(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Pn([Ct.points,Ct.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Pn([Ct.common,Ct.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Pn([Ct.sprite,Ct.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Pn([Ct.lights,Ct.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};zi.physical={uniforms:Pn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Kc={r:0,b:0,g:0},Kx=new Me,Em=new Qt;Em.set(-1,0,0,0,1,0,0,0,1);function Yx(i,t,e,n,s,r){let a=new oe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=y.mapping;(v===ss||v===Ss||v===ro||v===ao)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(w):y=t.get(y)}return y}function g(w){let y=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==S){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new ff(i)),v.renderTarget=p.fromTexture(y,S,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(w){let y=!1,v=x(w);v===null?_(a,o):v&&v.isColor&&(_(v,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,y){let v=x(y);v&&v.isCubeTexture?(c===void 0&&(c=new me(new Fi(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Zs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Em),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==ke,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new me(new xs(2,2),new We({name:"BackgroundMaterial",uniforms:Zs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,y){w.getRGB(Kc,tf(i)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:b,dispose:M}}function Jx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,R,I,N,z){let O=!1,U=f(L,N,I,R);r!==U&&(r=U,c(r.object)),O=d(L,N,I,z),O&&p(L,N,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(L,R,I,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,R,I,N){let z=N.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let U=L.isInstancedMesh===!0?L.id:0,$=O[U];$===void 0&&($={},O[U]=$);let W=$[I.id];W===void 0&&(W={},$[I.id]=W);let K=W[z];return K===void 0&&(K=h(l()),W[z]=K),K}function h(L){let R=[],I=[],N=[];for(let z=0;z<e;z++)R[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,R,I,N){let z=r.attributes,O=R.attributes,U=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let it=z[W],ct=O[W];if(ct===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor)),it===void 0||it.attribute!==ct||ct&&it.data!==ct.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function p(L,R,I,N){let z={},O=R.attributes,U=0,$=I.getAttributes();for(let W in $)if($[W].location>=0){let it=O[W];it===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let ct={};ct.attribute=it,it&&it.data&&(ct.data=it.data),z[W]=ct,U++}r.attributes=z,r.attributesNum=U,r.index=N}function x(){let L=r.newAttributes;for(let R=0,I=L.length;R<I;R++)L[R]=0}function g(L){m(L,0)}function m(L,R){let I=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;I[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),z[L]!==R&&(i.vertexAttribDivisor(L,R),z[L]=R)}function b(){let L=r.newAttributes,R=r.enabledAttributes;for(let I=0,N=R.length;I<N;I++)R[I]!==L[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function _(L,R,I,N,z,O,U){U===!0?i.vertexAttribIPointer(L,R,I,z,O):i.vertexAttribPointer(L,R,I,N,z,O)}function M(L,R,I,N){x();let z=N.attributes,O=I.getAttributes(),U=R.defaultAttributeValues;for(let $ in O){let W=O[$];if(W.location>=0){let K=z[$];if(K===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let it=K.normalized,ct=K.itemSize,pt=t.get(K);if(pt===void 0)continue;let J=pt.buffer,ft=pt.type,Et=pt.bytesPerElement,Dt=ft===i.INT||ft===i.UNSIGNED_INT||K.gpuType===hc;if(K.isInterleavedBufferAttribute){let dt=K.data,qt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,De=K.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let kt=0;kt<W.locationSize;kt++)m(W.location+kt,dt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let kt=0;kt<W.locationSize;kt++)g(W.location+kt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let kt=0;kt<W.locationSize;kt++)_(W.location+kt,ct/W.locationSize,ft,it,qt*Et,(De+ct/W.locationSize*kt)*Et,Dt)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt,K.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<W.locationSize;dt++)g(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let dt=0;dt<W.locationSize;dt++)_(W.location+dt,ct/W.locationSize,ft,it,ct*Et,ct/W.locationSize*dt*Et,Dt)}}else if(U!==void 0){let it=U[$];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(W.location,it);break;case 3:i.vertexAttrib3fv(W.location,it);break;case 4:i.vertexAttrib4fv(W.location,it);break;default:i.vertexAttrib1fv(W.location,it)}}}}b()}function w(){C();for(let L in n){let R=n[L];for(let I in R){let N=R[I];for(let z in N){let O=N[z];for(let U in O)u(O[U].object),delete O[U];delete N[z]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let R=n[L.id];for(let I in R){let N=R[I];for(let z in N){let O=N[z];for(let U in O)u(O[U].object),delete O[U];delete N[z]}}delete n[L.id]}function v(L){for(let R in n){let I=n[R];for(let N in I){let z=I[N];if(z[L.id]===void 0)continue;let O=z[L.id];for(let U in O)u(O[U].object),delete O[U];delete z[L.id]}}}function S(L){for(let R in n){let I=n[R],N=L.isInstancedMesh===!0?L.id:0,z=I[N];if(z!==void 0){for(let O in z){let U=z[O];for(let $ in U)u(U[$].object),delete U[$];delete z[O]}delete I[N],Object.keys(I).length===0&&delete n[R]}}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Zx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==zn&&v!==_n&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:y}}function t1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gi,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let b=r?0:n,_=b*4,M=m.clippingState||null;l.value=M,M=u(p,h,_,d);for(let w=0;w!==_;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(f[_]).applyMatrix4(b,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var am=256,e1=3,n1=20,Tm=256,Am=16,i1=3,s1=new V,r1=new oe,Qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=s1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(r1));let g=new kr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(am,Xc(t))}_fromTexture(t,e){t.mapping===ss||t.mapping===Ss?this._setSize(t.image.length===0?am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zc(t,!1,!1),n=Math.log2(t)-e1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a1(),this._integrationMaterial=o1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Am);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-i1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function a1(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tm}u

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
	`)}function o1(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Am}},`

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
	`)}function l1(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`)}function c1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ro||d===ao)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new vo(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ro||d===ao,x=d===ss||d===Ss;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Qc(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let b=h.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Qc(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===ro?h.mapping=ss:d===ao&&(h.mapping=Ss),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function h1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ci("WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.count:g.count-1,_=g.count>=65535?Da:La,M=new _(Math.ceil(b/3)*6,1),w=M.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,C=0;S<b;S+=3){let T=v[S+0],L=v[S+1],R=v[S+2];w[C++]=T,w[C++]=L,w[C++]=L,w[C++]=R,w[C++]=R,w[C++]=T}}else{m=g.version;for(let v=0,S=0;v<b;v+=3){let C=v+0,T=v+1,L=v+2;w[S++]=C,w[S++]=T,w[S++]=T,w[S++]=L,w[S++]=L,w[S++]=C}}M.version=m;let y=r.get(p);y&&t.remove(y),r.set(p,M)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function f1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*w*4*f),v=new Ia(y,M,w,f);v.type=_n,v.needsUpdate=!0;let S=_*4;for(let T=0;T<f;T++){let L=g[T],R=m[T],I=b[T],N=M*w*4*T;for(let z=0;z<L.count;z++){let O=z*S;d===!0&&(s.fromBufferAttribute(L,z),y[N+O+0]=s.x,y[N+O+1]=s.y,y[N+O+2]=s.z,y[N+O+3]=0),p===!0&&(s.fromBufferAttribute(R,z),y[N+O+4]=s.x,y[N+O+5]=s.y,y[N+O+6]=s.z,y[N+O+7]=0),x===!0&&(s.fromBufferAttribute(I,z),y[N+O+8]=s.x,y[N+O+9]=s.y,y[N+O+10]=s.z,y[N+O+11]=I.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Gt(M,w)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function m1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var g1={[Nu]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[so]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function v1(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ee;u.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new zt([0,2,0,0,2,0],2));let f=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(u,f),d=new eo(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,_=[],M=!1,w=performance.now();this.setSize=function(y,v){a.setSize(y,v),o!==null&&o.setSize(y,v),l!==null&&l.setSize(y,v);for(let S=0;S<_.length;S++){let C=_[S];C.setSize&&C.setSize(y,v)}},this.setEffects=function(y){_=y,M=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new Xn(v,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(v,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new is(v,S),r===!0&&(c.format=Oi,c.type=Ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<_.length;T++){let L=_[T];L.setSize&&L.setSize(v,S),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,v){if(g||y.toneMapping===ki&&_.length===0)return!1;if(b=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,g=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let C=a,T=o;for(let L=0;L<_.length;L++){let R=_[L];R.enabled!==!1&&(R.render(y,T,C,S),R.needsSwap!==!1&&(C=T,T=T===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,f.defines={},_e.getTransfer(p)===ke&&(f.defines.SRGB_TRANSFER="");let L=g1[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(b),y.render(h,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Rm=new gn,Cm=new is(1,1),Pm=new za(1),Im=new Ia,Lm=new Bl,Dm=new Ba,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function cn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eh(i,t){let e=lm[t];e===void 0&&(e=new Int32Array(t),lm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function b1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),hn(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),hn(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(cn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,n))return;cm.set(n),i.uniformMatrix4fv(this.addr,!1,cm),hn(e,n)}}function E1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function nh(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nh(Cm):r=Rm,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lm,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nh(Pm):r=Dm,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Im,s)}function k1(i){switch(i){case 5126:return b1;case 35664:return x1;case 35665:return _1;case 35666:return y1;case 35674:return M1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(i,t){i.uniform1fv(this.addr,t)}function B1(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function z1(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function G1(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V1(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function W1(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function X1(i,t){i.uniform3iv(this.addr,t)}function j1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function Y1(i,t){i.uniform2uiv(this.addr,t)}function J1(i,t){i.uniform3uiv(this.addr,t)}function Z1(i,t){i.uniform4uiv(this.addr,t)}function Q1(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=nh(Cm):a=Rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t_(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lm,r[a])}function e_(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=nh(Pm):a=Dm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=eh(e,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Im,r[a])}function i_(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return q1;case 35667:case 35671:return $1;case 35668:case 35672:return X1;case 35669:case 35673:return j1;case 5125:return K1;case 36294:return Y1;case 36295:return J1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}var df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i_(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function fm(i,t){i.seq.push(t),i.map[t.id]=t}function s_(i,t,e){let n=i.name,s=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),a=hf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fm(e,c===void 0?new df(o,i,t):new pf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new mf(o),fm(e,f)),e=f}}}var Gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);s_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function dm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var r_=37297,a_=0;function o_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var pm=new Qt;function l_(i){_e._getMatrix(pm,_e.workingColorSpace,i);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Ca:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o_(i.getShaderSource(t),o)}else return r}function c_(i,t){let e=l_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var h_={[Nu]:"Linear",[Fu]:"Reinhard",[Uu]:"Cineon",[ku]:"ACESFilmic",[Bu]:"AgX",[so]:"Neutral",[Ou]:"Custom"};function u_(i,t){let e=h_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yc=new V;function f_(){_e.getLuminanceCoefficients(Yc);let i=Yc.x.toFixed(4),t=Yc.y.toFixed(4),e=Yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function p_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function go(i){return i!==""}function gm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(i){return i.replace(g_,v_)}function v_(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gf(e)}var b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bm(i){return i.replace(b_,x_)}function x_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var __={[$s]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function y_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M_={[Ss]:"ENVMAP_MODE_REFRACTION"};function S_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var w_={[lc]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function E_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w_[i.combine]||"ENVMAP_BLENDING_NONE"}function T_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=y_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=S_(e),f=E_(e),h=d_(e),d=p_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(go).join(`
`),g.length>0&&(g+=`
`)):(x=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),g=[xm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?de.tonemapping_pars_fragment:"",e.toneMapping!==ki?u_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),a=gf(a),a=gm(a,e),a=vm(a,e),o=gf(o),o=gm(o,e),o=vm(o,e),a=bm(a),o=bm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,_=m+g+o,M=dm(s,s.VERTEX_SHADER,b),w=dm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(w)||"",N=L.trim(),z=R.trim(),O=I.trim(),U=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,w);else{let W=mm(s,M,"vertex"),K=mm(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+W+`
`+K)}else N!==""?Zt("WebGLProgram: Program Info Log:",N):(z===""||O==="")&&($=!1);$&&(T.diagnostics={runnable:U,programLog:N,vertexShader:{log:z,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(M),s.deleteShader(w),v=new Gr(s,p),S=m_(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,r_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var A_=0,vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bf(t),e.set(t,n)),n}},bf=class{constructor(t){this.id=A_++,this.code=t,this.usedTimes=0}};function R_(i){return i===ws||i===uo||i===fo}function C_(i,t,e,n,s,r){let a=new Cr,o=new vf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,C,T,L,R){let I=T.fog,N=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||z,O),$=h[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=K!==void 0?K.length:0,ct=0;N.morphAttributes.position!==void 0&&(ct=1),N.morphAttributes.normal!==void 0&&(ct=2),N.morphAttributes.color!==void 0&&(ct=3);let pt,J,ft,Et;if($){let Rt=zi[$];pt=Rt.vertexShader,J=Rt.fragmentShader}else{pt=v.vertexShader,J=v.fragmentShader;let Rt=o.getVertexShaderStage(v),fe=o.getFragmentShaderStage(v);o.update(v,Rt,fe),ft=Rt.id,Et=fe.id}let Dt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),qt=L.isInstancedMesh===!0,De=L.isBatchedMesh===!0,kt=!!v.map,ce=!!v.matcap,he=!!U,Kt=he&&U.isPMREMTexture===!0,st=!!v.aoMap,ot=!!v.lightMap,gt=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Ht=!!v.displacementMap,Ft=!!v.emissiveMap,Xt=!!v.metalnessMap,se=!!v.roughnessMap,Te=v.anisotropy>0,k=v.clearcoat>0,le=v.diffuseRoughness>0,ee=v.dispersion>0,ne=v.retroreflectivity>0,lt=v.iridescence>0,ve=v.sheen>0,Nt=v.transmission>0,Tt=Te&&!!v.anisotropyMap,D=k&&!!v.clearcoatMap,E=k&&!!v.clearcoatNormalMap,q=k&&!!v.clearcoatRoughnessMap,rt=le&&!!v.diffuseRoughnessMap,et=lt&&!!v.iridescenceMap,vt=lt&&!!v.iridescenceThicknessMap,yt=ve&&!!v.sheenColorMap,Q=ve&&!!v.sheenRoughnessMap,tt=!!v.specularMap,xt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,B=Nt&&!!v.transmissionMap,Z=Nt&&!!v.thicknessMap,ht=!!v.gradientMap,mt=!!v.alphaMap,wt=v.alphaTest>0,At=!!v.alphaHash,ie=!!v.extensions,ut=ki;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ue=Kt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Wt={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:pt,fragmentShader:J,defines:v.defines,customVertexShaderID:ft,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:De,batchingColor:De&&L._colorsTexture!==null,instancing:qt,instancingColor:qt&&L.instanceColor!==null,instancingMorph:qt&&L.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:kt,matcap:ce,envMap:he,envMapMode:he&&U.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?ue.length-1:null,envMapSize:Kt?ue[0].width:null,aoMap:st,lightMap:ot,bumpMap:gt,normalMap:_t,displacementMap:Ht,emissiveMap:Ft,normalMapObjectSpace:_t&&v.normalMapType===Fp,normalMapTangentSpace:_t&&v.normalMapType===$c,packedNormalMap:_t&&v.normalMapType===$c&&R_(v.normalMap.format),metalnessMap:Xt,roughnessMap:se,anisotropy:Te,anisotropyMap:Tt,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:le,diffuseRoughnessMap:rt,dispersion:ee,retroreflection:ne,iridescence:lt,iridescenceMap:et,iridescenceThicknessMap:vt,sheen:ve,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:Ut,transmission:Nt,transmissionMap:B,thicknessMap:Z,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Br&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:wt,alphaHash:At,combine:v.combine,mapUv:kt&&d(v.map.channel),aoMapUv:st&&d(v.aoMap.channel),lightMapUv:ot&&d(v.lightMap.channel),bumpMapUv:gt&&d(v.bumpMap.channel),normalMapUv:_t&&d(v.normalMap.channel),displacementMapUv:Ht&&d(v.displacementMap.channel),emissiveMapUv:Ft&&d(v.emissiveMap.channel),metalnessMapUv:Xt&&d(v.metalnessMap.channel),roughnessMapUv:se&&d(v.roughnessMap.channel),anisotropyMapUv:Tt&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:xt&&d(v.specularColorMap.channel),specularIntensityMapUv:Ut&&d(v.specularIntensityMap.channel),transmissionMapUv:B&&d(v.transmissionMap.channel),thicknessMapUv:Z&&d(v.thicknessMap.channel),alphaMapUv:mt&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||Te),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(kt||mt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:kt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===ke,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let S=h[v.type],C;if(S){let T=zi[S];C=tm.clone(T.uniforms)}else C=v.uniforms;return C}function _(v,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new T_(i,S,v,s),c.push(C),u.set(S,C)),C}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:y}}function P_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _m(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ym(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=g,b.group=m),t++,b}function l(h,d,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let _=o(h,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(h,d,p,x,g,m){let b=o(h,d,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function u(h,d){e.length>1&&e.sort(h||I_),n.length>1&&n.sort(d||_m),s.length>1&&s.sort(d||_m)}function f(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function L_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ym,i.set(n,[a])):s>=r.length?(a=new ym,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k_(i){let t=new D_,e=N_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Me,a=new Me;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,b=0,_=0,M=0,w=0,y=0,v=0,S=0,C=0;c.sort(U_);for(let L=0,R=c.length;L<R;L++){let I=c[L],N=I.color,z=I.intensity,O=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ws?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*z,f+=N.g*z,h+=N.b*z;else if(I.isSunLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=U;let it=W.getViewportCount();for(let ct=0;ct<it;ct++)n.sunShadowMatrix[x+ct]=W.getMatrix(ct),n.sunShadowCascade[x+ct]=W._cascadeData[ct];x+=it,p++}n.sun[d]=$,d++}else if(I.isDirectionalLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=I.shadow.matrix,w++}n.directional[g]=$,g++}else if(I.isSpotLight){let $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(N).multiplyScalar(z),$.distance=O,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[b]=$;let W=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,W.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[b]=W.matrix,I.castShadow){let K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[b]=K,n.spotShadowMap[b]=U,v++}b++}else if(I.isRectAreaLight){let $=t.get(I);$.color.copy(N).multiplyScalar(z),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[_]=$,_++}else if(I.isPointLight){let $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let W=I.shadow,K=e.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=$,m++}else if(I.isHemisphereLight){let $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(z),$.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[M]=$,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==d||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==b||T.rectAreaLength!==_||T.hemiLength!==M||T.numSunShadows!==p||T.numDirectionalShadows!==w||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=b,n.rectArea.length=_,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,T.sunLength=d,T.directionalLength=g,T.pointLength=m,T.spotLength=b,T.rectAreaLength=_,T.hemiLength=M,T.numSunShadows=p,T.numDirectionalShadows=w,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=S,n.version=F_++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let M=c[b];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Mm(i){let t=new k_(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function O_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mm(i),t.set(s,[o])):r>=a.length?(o=new Mm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,H_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],G_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Sm=new Me,mo=new V,uf=new V;function V_(i,t,e){let n=new Ni,s=new Gt,r=new Gt,a=new Ie,o=new Fr,l=new jl,c={},u=e.maxTextureSize,f={[Ui]:xn,[xn]:Ui,[tn]:tn},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(y,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===fp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Xs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=m!==this.type;I&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=y.length;N<z;N++){let O=y[N],U=O.shadow;if(U===void 0){Zt("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let $=U.getFrameExtents();s.multiply($),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Or){if(O.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Xn(s.x,s.y,{format:ws,type:xi,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new is(s.x,s.y,_n),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=Pi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=je,U.map.depthTexture.magFilter=je}else O.isPointLight?(U.map=new vo(s.x),U.map.depthTexture=new za(s.x,bi)):(U.map=new Xn(s.x,s.y),U.map.depthTexture=new is(s.x,s.y,bi)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=Pi,this.type===$s?(U.map.depthTexture.compareFunction=W?Yu:Ku,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=je,U.map.depthTexture.magFilter=je);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,S);let it=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let ct=0;ct<K;ct++){let pt=U.getCamera(ct);if(O.isPointLight){let J=U.camera,ft=U.matrix,Et=O.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),mo.setFromMatrixPosition(O.matrixWorld),J.position.copy(mo),uf.copy(J.position),uf.add(H_[ct]),J.up.copy(G_[ct]),J.lookAt(uf),J.updateMatrixWorld(),ft.makeTranslation(-mo.x,-mo.y,-mo.z),Sm.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sm,J.coordinateSystem,J.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,ct),i.clear();else{ct===0&&(i.setRenderTarget(U.map),i.clear());let J=U.getViewport(ct);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(a)}n=U.getFrustum(ct),M(v,S,pt,O,it,this.type)}U.isPointLightShadow!==!0&&this.type===Or&&b(U,S),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,T,L)};function b(y,v){let S=t.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Xn(s.x,s.y,{format:ws,type:xi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,S,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,S,d,x,null)}function _(y,v,S,C){let T=null,L=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)T=L;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=T.uuid,I=v.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let z=N[I];z===void 0&&(z=T.clone(),N[I]=z,v.addEventListener("dispose",w)),T=z}if(T.visible=v.visible,T.wireframe=v.wireframe,C===Or?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=i.properties.get(T);R.light=S}return T}function M(y,v,S,C,T,L){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Or)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let N=t.update(y),z=y.material;if(Array.isArray(z)){let O=N.groups;for(let U=0,$=O.length;U<$;U++){let W=O[U],K=z[W.materialIndex];if(K&&K.visible){let it=_(y,K,C,L);y.onBeforeShadow(i,y,v,S,N,it,W),i.renderBufferDirect(S,null,N,it,y,W),y.onAfterShadow(i,y,v,S,N,it,W)}}}else if(z.visible){let O=_(y,z,C,L);y.onBeforeShadow(i,y,v,S,N,O,null),i.renderBufferDirect(S,null,N,O,y,null),y.onAfterShadow(i,y,v,S,N,O,null)}}let I=y.children;for(let N=0,z=I.length;N<z;N++)M(I[N],v,S,C,T,L)}function w(y){y.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],T=y.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function W_(i,t){function e(){let B=!1,Z=new Ie,ht=null,mt=new Ie(0,0,0,0);return{setMask:function(wt){ht!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){B=wt},setClear:function(wt,At,ie,ut,ue){ue===!0&&(wt*=ut,At*=ut,ie*=ut),Z.set(wt,At,ie,ut),mt.equals(Z)===!1&&(i.clearColor(wt,At,ie,ut),mt.copy(Z))},reset:function(){B=!1,ht=null,mt.set(-1,0,0,0)}}}function n(){let B=!1,Z=!1,ht=null,mt=null,wt=null;return{setReversed:function(At){if(Z!==At){let ie=t.get("EXT_clip_control");At?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),Z=At;let ut=wt;wt=null,this.setClear(ut)}},getReversed:function(){return Z},setTest:function(At){At?dt(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(At){ht!==At&&!B&&(i.depthMask(At),ht=At)},setFunc:function(At){if(Z&&(At=qp[At]),mt!==At){switch(At){case Tl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=At}},setLocked:function(At){B=At},setClear:function(At){wt!==At&&(wt=At,Z&&(At=1-At),i.clearDepth(At))},reset:function(){B=!1,ht=null,mt=null,wt=null,Z=!1}}}function s(){let B=!1,Z=null,ht=null,mt=null,wt=null,At=null,ie=null,ut=null,ue=null;return{setTest:function(Wt){B||(Wt?dt(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Wt){Z!==Wt&&!B&&(i.stencilMask(Wt),Z=Wt)},setFunc:function(Wt,Rt,fe){(ht!==Wt||mt!==Rt||wt!==fe)&&(i.stencilFunc(Wt,Rt,fe),ht=Wt,mt=Rt,wt=fe)},setOp:function(Wt,Rt,fe){(At!==Wt||ie!==Rt||ut!==fe)&&(i.stencilOp(Wt,Rt,fe),At=Wt,ie=Rt,ut=fe)},setLocked:function(Wt){B=Wt},setClear:function(Wt){ue!==Wt&&(i.clearStencil(Wt),ue=Wt)},reset:function(){B=!1,Z=null,ht=null,mt=null,wt=null,At=null,ie=null,ut=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,_=null,M=null,w=null,y=null,v=null,S=new oe(0,0,0),C=0,T=!1,L=null,R=null,I=null,N=null,z=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,$=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=$>=2);let K=null,it={},ct=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),J=new Ie().fromArray(ct),ft=new Ie().fromArray(pt);function Et(B,Z,ht,mt){let wt=new Uint8Array(4),At=i.createTexture();i.bindTexture(B,At),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ht;ie++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Z+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return At}let Dt={};Dt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(wr),_t(!1),Ht(Cu),dt(i.CULL_FACE),ot(Xs);function dt(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function qt(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function De(B,Z){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Z&&h[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),h[i.DRAW_FRAMEBUFFER]=Z,h[i.READ_FRAMEBUFFER]=Z,!0):h[B]===Z?!1:(i.bindFramebuffer(B,Z),h[B]=Z,!0)}function kt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function ce(B,Z){let ht=p,mt=!1;if(B){ht=d.get(Z),ht===void 0&&(ht=[],d.set(Z,ht));let wt=B.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let At=0,ie=wt.length;At<ie;At++)ht[At]=i.COLOR_ATTACHMENT0+At;ht.length=wt.length,mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ht)}function he(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Kt={[js]:i.FUNC_ADD,[pp]:i.FUNC_SUBTRACT,[mp]:i.FUNC_REVERSE_SUBTRACT};Kt[gp]=i.MIN,Kt[vp]=i.MAX;let st={[bp]:i.ZERO,[xp]:i.ONE,[_p]:i.SRC_COLOR,[Lu]:i.SRC_ALPHA,[Tp]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[Du]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[Sp]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[Rp]:i.ONE_MINUS_CONSTANT_COLOR,[Cp]:i.CONSTANT_ALPHA,[Pp]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(B,Z,ht,mt,wt,At,ie,ut,ue,Wt){if(B===Xs){g===!0&&(qt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),B!==dp){if(B!==m||Wt!==T){if((b!==js||w!==js)&&(i.blendEquation(i.FUNC_ADD),b=js,w=js),Wt)switch(B){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}_=null,M=null,y=null,v=null,S.set(0,0,0),C=0,m=B,T=Wt}return}wt=wt||Z,At=At||ht,ie=ie||mt,(Z!==b||wt!==w)&&(i.blendEquationSeparate(Kt[Z],Kt[wt]),b=Z,w=wt),(ht!==_||mt!==M||At!==y||ie!==v)&&(i.blendFuncSeparate(st[ht],st[mt],st[At],st[ie]),_=ht,M=mt,y=At,v=ie),(ut.equals(S)===!1||ue!==C)&&(i.blendColor(ut.r,ut.g,ut.b,ue),S.copy(ut),C=ue),m=B,T=!1}function gt(B,Z){B.side===tn?qt(i.CULL_FACE):dt(i.CULL_FACE);let ht=B.side===xn;Z&&(ht=!ht),_t(ht),B.blending===Br&&B.transparent===!1?ot(Xs):ot(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let mt=B.stencilWrite;o.setTest(mt),mt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Xt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function Ht(B){B!==hp?(dt(i.CULL_FACE),B!==R&&(B===Cu?i.cullFace(i.BACK):B===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),R=B}function Ft(B){B!==I&&(U&&i.lineWidth(B),I=B)}function Xt(B,Z,ht){B?(dt(i.POLYGON_OFFSET_FILL),(N!==Z||z!==ht)&&(N=Z,z=ht,a.getReversed()&&(Z=-Z,ht=-ht),i.polygonOffset(Z,ht))):qt(i.POLYGON_OFFSET_FILL)}function se(B){B?dt(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function Te(B){B===void 0&&(B=i.TEXTURE0+O-1),K!==B&&(i.activeTexture(B),K=B)}function k(B,Z,ht){ht===void 0&&(K===null?ht=i.TEXTURE0+O-1:ht=K);let mt=it[ht];mt===void 0&&(mt={type:void 0,texture:void 0},it[ht]=mt),(mt.type!==B||mt.texture!==Z)&&(K!==ht&&(i.activeTexture(ht),K=ht),i.bindTexture(B,Z||Dt[B]),mt.type=B,mt.texture=Z)}function le(){let B=it[K];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function lt(){try{i.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ve(){try{i.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function q(){try{i.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function rt(){try{i.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function et(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function vt(B,Z){f[B]!==Z&&(i.pixelStorei(B,Z),f[B]=Z)}function yt(B){J.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function Q(B){ft.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ft.copy(B))}function tt(B,Z){let ht=c.get(Z);ht===void 0&&(ht=new WeakMap,c.set(Z,ht));let mt=ht.get(B);mt===void 0&&(mt=i.getUniformBlockIndex(Z,B.name),i.uniformBlockBinding(Z,mt,mt),ht.set(B,mt))}function xt(B,Z,ht){let wt=c.get(Z).get(B);l[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,it={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,_=null,M=null,w=null,y=null,v=null,S=new oe(0,0,0),C=0,T=!1,L=null,R=null,I=null,N=null,z=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:qt,bindFramebuffer:De,getBoundFramebuffer:kt,drawBuffers:ce,useProgram:he,setBlending:ot,setMaterial:gt,setFlipSided:_t,setCullFace:Ht,setLineWidth:Ft,setPolygonOffset:Xt,setScissorTest:se,activeTexture:Te,bindTexture:k,unbindTexture:le,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:q,texImage3D:rt,pixelStorei:vt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:xt,texStorage2D:D,texStorage3D:E,texSubImage2D:lt,texSubImage3D:ve,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Tt,scissor:yt,viewport:Q,reset:Ut}}function q_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return g?new OffscreenCanvas(D,E):Tr("canvas")}function b(D,E,q){let rt=1,et=Tt(D);if((et.width>q||et.height>q)&&(rt=q/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let vt=Math.floor(rt*et.width),yt=Math.floor(rt*et.height);h===void 0&&(h=m(vt,yt));let Q=E?m(vt,yt):h;return Q.width=vt,Q.height=yt,Q.getContext("2d").drawImage(D,0,0,vt,yt),Zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+vt+"x"+yt+")."),Q}else return"data"in D&&Zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),D;return D}function _(D){return D.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,E,q,rt,et,vt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt;rt&&(yt=t.get("EXT_texture_norm16"),yt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(q===i.FLOAT&&(Q=i.R32F),q===i.HALF_FLOAT&&(Q=i.R16F),q===i.UNSIGNED_BYTE&&(Q=i.R8),q===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),q===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.R8UI),q===i.UNSIGNED_SHORT&&(Q=i.R16UI),q===i.UNSIGNED_INT&&(Q=i.R32UI),q===i.BYTE&&(Q=i.R8I),q===i.SHORT&&(Q=i.R16I),q===i.INT&&(Q=i.R32I)),E===i.RG&&(q===i.FLOAT&&(Q=i.RG32F),q===i.HALF_FLOAT&&(Q=i.RG16F),q===i.UNSIGNED_BYTE&&(Q=i.RG8),q===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),q===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RG8UI),q===i.UNSIGNED_SHORT&&(Q=i.RG16UI),q===i.UNSIGNED_INT&&(Q=i.RG32UI),q===i.BYTE&&(Q=i.RG8I),q===i.SHORT&&(Q=i.RG16I),q===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),q===i.UNSIGNED_INT&&(Q=i.RGB32UI),q===i.BYTE&&(Q=i.RGB8I),q===i.SHORT&&(Q=i.RGB16I),q===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),q===i.UNSIGNED_INT&&(Q=i.RGBA32UI),q===i.BYTE&&(Q=i.RGBA8I),q===i.SHORT&&(Q=i.RGBA16I),q===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),q===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let tt=vt?Ca:_e.getTransfer(et);q===i.FLOAT&&(Q=i.RGBA32F),q===i.HALF_FLOAT&&(Q=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Q=tt===ke?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),q===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(D,E){let q;return D?E===null||E===bi||E===Ys?q=i.DEPTH24_STENCIL8:E===_n?q=i.DEPTH32F_STENCIL8:E===Hr&&(q=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===bi||E===Ys?q=i.DEPTH_COMPONENT24:E===_n?q=i.DEPTH_COMPONENT32F:E===Hr&&(q=i.DEPTH_COMPONENT16),q}function S(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==je&&D.minFilter!==Ze?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function C(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),x.register(D,E,E)}function T(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function L(D){I(D.target)}function R(D){N(D.target)}function I(D){D.removeEventListener("dispose",L),T(D),O(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function N(D){D.removeEventListener("dispose",R),T(D),$(D)}function z(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}p.clear(),f.clear()}function O(D){let E=n.get(D);if(E.__webglInit===void 0)return;let q=D.source,rt=d.get(q);if(rt){let et=rt[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(D),Object.keys(rt).length===0&&d.delete(q)}n.remove(D)}function U(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let q=D.source,rt=d.get(q);delete rt[E.__cacheKey],a.memory.textures--}function $(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&I(q),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let vt=0;vt<E.__webglFramebuffer[et].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[et][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let rt=D.textures;for(let et=0,vt=rt.length;et<vt;et++){let yt=n.get(rt[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(rt[et])}n.remove(D)}let W=0;function K(){W=0}function it(){return W}function ct(D){W=D}function pt(){let D=W;return D>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function J(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ft(D,E){let q=n.get(D);if(D.isVideoTexture&&ve(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let rt=D.image;if(rt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(q,D,E);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function Et(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ot(q,D,E);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Dt(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){ot(q,D,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function dt(D,E){let q=n.get(D);if(D.version>0&&q.__version!==D.version){gt(q,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let qt={[Dl]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},De={[je]:i.NEAREST,[cc]:i.NEAREST_MIPMAP_NEAREST,[Hu]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Dp]:i.LINEAR_MIPMAP_NEAREST,[Ks]:i.LINEAR_MIPMAP_LINEAR},kt={[kp]:i.NEVER,[Ju]:i.ALWAYS,[Op]:i.LESS,[Ku]:i.LEQUAL,[Bp]:i.EQUAL,[Yu]:i.GEQUAL,[zp]:i.GREATER,[Hp]:i.NOTEQUAL};function ce(D,E){let q=E.magFilter,rt=E.minFilter;if(E.type===_n&&E.format!==Pi&&E.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((q!==je||rt!==je&&rt!==cc)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=je,rt=rt!==je&&rt!==Ze&&E.mipmaps.length>0?cc:je),i.texParameteri(D,i.TEXTURE_WRAP_S,qt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,qt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,qt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,De[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,De[rt]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,kt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===je||E.minFilter!==Hu&&E.minFilter!==Ks||E.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function he(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",L),C(E));let rt=E.source,et=d.get(rt);et===void 0&&(et={},d.set(rt,et));let vt=J(E);if(vt!==D.__cacheKey){et[vt]===void 0&&(et[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),et[vt].usedTimes++;let yt=et[D.__cacheKey];yt!==void 0&&(et[D.__cacheKey].usedTimes--,yt.usedTimes===0&&U(E)),D.__cacheKey=vt,D.__webglTexture=et[vt].texture}return q}function Kt(D,E,q){return Math.floor(Math.floor(D/q)/E)}function st(D,E,q,rt){let vt=D.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,rt,E.data);else{vt.sort((Ut,B)=>Ut.start-B.start);let yt=0;for(let Ut=1;Ut<vt.length;Ut++){let B=vt[yt],Z=vt[Ut],ht=B.start+B.count,mt=Kt(Z.start,E.width,4),wt=Kt(B.start,E.width,4);Z.start<=ht+1&&mt===wt&&Kt(Z.start+Z.count-1,E.width,4)===mt?B.count=Math.max(B.count,Z.start+Z.count-B.start):(++yt,vt[yt]=Z)}vt.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ut=0,B=vt.length;Ut<B;Ut++){let Z=vt[Ut],ht=Math.floor(Z.start/4),mt=Math.ceil(Z.count/4),wt=ht%E.width,At=Math.floor(ht/E.width),ie=mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,wt,At,ie,ut,q,rt,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ot(D,E,q){let rt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(rt=i.TEXTURE_3D);let et=he(D,E),vt=E.source;e.bindTexture(rt,D.__webglTexture,i.TEXTURE0+q);let yt=n.get(vt);if(vt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=_e.getPrimaries(_e.workingColorSpace),ue=E.colorSpace===kn?null:_e.getPrimaries(E.colorSpace),Wt=E.colorSpace===kn||ut===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=b(E.image,!1,s.maxTextureSize);tt=Nt(E,tt);let xt=r.convert(E.format,E.colorSpace),Ut=r.convert(E.type),B=y(E.internalFormat,xt,Ut,E.normalized,E.colorSpace,E.isVideoTexture);ce(rt,E);let Z,ht=E.mipmaps,mt=E.isVideoTexture!==!0,wt=yt.__version===void 0||et===!0,At=vt.dataReady,ie=S(E,tt);if(E.isDepthTexture)B=v(E.format===Oi,E.type),wt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,B,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,B,tt.width,tt.height,0,xt,Ut,null));else if(E.isDataTexture)if(ht.length>0){mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,B,ht[0].width,ht[0].height);for(let ut=0,ue=ht.length;ut<ue;ut++)Z=ht[ut],mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,xt,Ut,Z.data):e.texImage2D(i.TEXTURE_2D,ut,B,Z.width,Z.height,0,xt,Ut,Z.data);E.generateMipmaps=!1}else mt?(wt&&e.texStorage2D(i.TEXTURE_2D,ie,B,tt.width,tt.height),At&&st(E,tt,xt,Ut)):e.texImage2D(i.TEXTURE_2D,0,B,tt.width,tt.height,0,xt,Ut,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,B,ht[0].width,ht[0].height,tt.depth);for(let ut=0,ue=ht.length;ut<ue;ut++)if(Z=ht[ut],E.format!==yn)if(xt!==null)if(mt){if(At)if(E.layerUpdates.size>0){let Wt=sf(Z.width,Z.height,E.format,E.type);for(let Rt of E.layerUpdates){let fe=Z.data.subarray(Rt*Wt/Z.data.BYTES_PER_ELEMENT,(Rt+1)*Wt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Rt,Z.width,Z.height,1,xt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,tt.depth,xt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,Z.width,Z.height,tt.depth,0,Z.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Z.width,Z.height,tt.depth,xt,Ut,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,Z.width,Z.height,tt.depth,0,xt,Ut,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,B,ht[0].width,ht[0].height);for(let ut=0,ue=ht.length;ut<ue;ut++)Z=ht[ut],E.format!==yn?xt!==null?mt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,xt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,Z.width,Z.height,0,Z.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Z.width,Z.height,xt,Ut,Z.data):e.texImage2D(i.TEXTURE_2D,ut,B,Z.width,Z.height,0,xt,Ut,Z.data)}else if(E.isDataArrayTexture)if(mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,B,tt.width,tt.height,tt.depth),At)if(E.layerUpdates.size>0){let ut=sf(tt.width,tt.height,E.format,E.type);for(let ue of E.layerUpdates){let Wt=tt.data.subarray(ue*ut/tt.data.BYTES_PER_ELEMENT,(ue+1)*ut/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,tt.width,tt.height,1,xt,Ut,Wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,Ut,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,tt.width,tt.height,tt.depth,0,xt,Ut,tt.data);else if(E.isData3DTexture)mt?(wt&&e.texStorage3D(i.TEXTURE_3D,ie,B,tt.width,tt.height,tt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,Ut,tt.data)):e.texImage3D(i.TEXTURE_3D,0,B,tt.width,tt.height,tt.depth,0,xt,Ut,tt.data);else if(E.isFramebufferTexture){if(wt)if(mt)e.texStorage2D(i.TEXTURE_2D,ie,B,tt.width,tt.height);else{let ut=tt.width,ue=tt.height;for(let Wt=0;Wt<ie;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,B,ut,ue,0,xt,Ut,null),ut>>=1,ue>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==ut){ut.appendChild(tt),f.add(E),ut.onpaint=fe=>{let nn=fe.changedElements;for(let hi of f)nn.includes(hi.image)&&(hi.needsUpdate=!0)},ut.requestPaint();return}let ue;try{ue=ut.getElementImageDefaultSize(tt)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ut.requestPaint();return}let Wt=Math.ceil(ue.width),Rt=Math.ceil(ue.height);if(Wt===0||Rt===0)return;(wt||D.__width!==Wt||D.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Wt,D.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Wt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(mt&&wt){let ut=Tt(ht[0]);e.texStorage2D(i.TEXTURE_2D,ie,B,ut.width,ut.height)}for(let ut=0,ue=ht.length;ut<ue;ut++)Z=ht[ut],mt?At&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt,Ut,Z):e.texImage2D(i.TEXTURE_2D,ut,B,xt,Ut,Z);E.generateMipmaps=!1}else if(mt){if(wt){let ut=Tt(tt);e.texStorage2D(i.TEXTURE_2D,ie,B,ut.width,ut.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ut,tt)}else e.texImage2D(i.TEXTURE_2D,0,B,xt,Ut,tt);_(E)&&E.mipmapsAutoUpdate===!0&&M(rt),yt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function gt(D,E,q){if(E.image.length!==6)return;let rt=he(D,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let vt=n.get(et);if(et.version!==vt.__version||rt===!0){e.activeTexture(i.TEXTURE0+q);let yt=_e.getPrimaries(_e.workingColorSpace),Q=E.colorSpace===kn?null:_e.getPrimaries(E.colorSpace),tt=E.colorSpace===kn||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ut=E.image[0]&&E.image[0].isDataTexture,B=[];for(let Rt=0;Rt<6;Rt++)!xt&&!Ut?B[Rt]=b(E.image[Rt],!0,s.maxCubemapSize):B[Rt]=Ut?E.image[Rt].image:E.image[Rt],B[Rt]=Nt(E,B[Rt]);let Z=B[0],ht=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),wt=y(E.internalFormat,ht,mt,E.normalized,E.colorSpace),At=E.isVideoTexture!==!0,ie=vt.__version===void 0||rt===!0,ut=et.dataReady,ue=S(E,Z);ce(i.TEXTURE_CUBE_MAP,E);let Wt;if(E.isDepthTexture){if(wt=v(E.format===Oi,E.type),ie)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Z.width,Z.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,Z.width,Z.height,0,ht,mt,null)}else if(xt){At&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,wt,Z.width,Z.height);for(let Rt=0;Rt<6;Rt++){Wt=B[Rt].mipmaps;for(let fe=0;fe<Wt.length;fe++){let nn=Wt[fe];E.format!==yn?ht!==null?At?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,nn.width,nn.height,ht,nn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,wt,nn.width,nn.height,0,nn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,nn.width,nn.height,ht,mt,nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,wt,nn.width,nn.height,0,ht,mt,nn.data)}}}else{if(Wt=E.mipmaps,At&&ie){Wt.length>0&&ue++;let Rt=Tt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,wt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Ut){At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,B[Rt].width,B[Rt].height,ht,mt,B[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,B[Rt].width,B[Rt].height,0,ht,mt,B[Rt].data);for(let fe=0;fe<Wt.length;fe++){let hi=Wt[fe].image[Rt].image;At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,hi.width,hi.height,ht,mt,hi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,wt,hi.width,hi.height,0,ht,mt,hi.data)}}else{At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ht,mt,B[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,wt,ht,mt,B[Rt]);for(let fe=0;fe<Wt.length;fe++){let nn=Wt[fe];At?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,ht,mt,nn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,wt,ht,mt,nn.image[Rt])}}}_(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),vt.__version=et.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function _t(D,E,q,rt,et,vt){let yt=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),tt=y(q.internalFormat,yt,Q,q.normalized,q.colorSpace),xt=n.get(E),Ut=n.get(q);if(Ut.__renderTarget=E,!xt.__hasExternalTextures){let B=Math.max(1,E.width>>vt),Z=Math.max(1,E.height>>vt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,vt,tt,B,Z,E.depth,0,yt,Q,null):e.texImage2D(et,vt,tt,B,Z,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,Ut.__webglTexture,0,ne(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,Ut.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(D,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let rt=E.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,vt=v(E.stencilBuffer,et),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),vt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,D)}else{let rt=E.textures;for(let et=0;et<rt.length;et++){let vt=rt[et],yt=r.convert(vt.format,vt.colorSpace),Q=r.convert(vt.type),tt=y(vt.internalFormat,yt,Q,vt.normalized,vt.colorSpace);lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),tt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(D,E,q){let rt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let vt=rt?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),rt?dt(E.depthTexture,0):ft(E.depthTexture,0);let yt=et.__webglTexture,Q=ne(E),tt=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=E.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,yt,0);else if(E.depthTexture.format===Oi)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(D){let E=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),rt){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=rt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)Ft(E.__webglFramebuffer[rt],D,rt);else D.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],D,0):Ft(E.__webglFramebuffer,D,0);else if(q){E.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[rt]),E.__webglDepthbuffer[rt]===void 0)E.__webglDepthbuffer[rt]=i.createRenderbuffer(),Ht(E.__webglDepthbuffer[rt],D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ht(E.__webglDepthbuffer,D,!1);else{let et=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(D,E,q){let rt=n.get(D);E!==void 0&&_t(rt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Xt(D)}function Te(D){let E=D.texture,q=n.get(D),rt=n.get(E);D.addEventListener("dispose",R),C(D);let et=D.textures,vt=D.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=E.version,a.memory.textures++),vt){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)q.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else q.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)q.__webglFramebuffer[Q]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=et.length;Q<tt;Q++){let xt=n.get(et[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&lt(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];q.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let xt=r.convert(tt.format,tt.colorSpace),Ut=r.convert(tt.type),B=y(tt.internalFormat,xt,Ut,tt.normalized,tt.colorSpace,D.isXRRenderTarget===!0),Z=ne(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)_t(q.__webglFramebuffer[Q][tt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else _t(q.__webglFramebuffer[Q],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);_(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=et.length;Q<tt;Q++){let xt=et[Q],Ut=n.get(xt),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ut.__webglTexture),ce(B,xt),_t(q.__webglFramebuffer,D,xt,i.COLOR_ATTACHMENT0+Q,B,0),_(xt)&&M(B)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),ce(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)_t(q.__webglFramebuffer[tt],D,E,i.COLOR_ATTACHMENT0,Q,tt);else _t(q.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,Q,0);_(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Xt(D)}function k(D){let E=D.textures;for(let q=0,rt=E.length;q<rt;q++){let et=E[q];if(_(et)&&et.mipmapsAutoUpdate===!0){let vt=w(D),yt=n.get(et).__webglTexture;e.bindTexture(vt,yt),M(vt),e.unbindTexture()}}}let le=[];function ee(D){if(D.samples>0){if(lt(D)===!1){let E=D.textures,q=D.width,rt=D.height,et=i.COLOR_BUFFER_BIT,vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(D),Q=E.length>1;if(Q)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Ut=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,q,rt,0,0,q,rt,et,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&le.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Ut=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ne(D){return Math.min(s.maxSamples,D.samples)}function lt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(D){let E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Nt(D,E){let q=D.colorSpace,rt=D.format,et=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Ra&&q!==kn&&(_e.getTransfer(q)===ke?(rt!==yn||et!==zn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",q)),E}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=K,this.getTextureUnits=it,this.setTextureUnits=ct,this.setTexture2D=ft,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=dt,this.rebindTextures=se,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=lt,this.dispose=z}function $_(i,t){function e(n,s=kn){let r,a=_e.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gu)return i.BYTE;if(n===Vu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Xu)return i.RGB;if(n===yn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===ho)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===vc||n===bc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===Mc||n===Sc||n===wc||n===uo||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return r.COMPRESSED_RG11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Fc||n===Uc||n===kc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Wc||n===fo||n===qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:X_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new xf,m={},b=e.getContextAttributes(),_=null,M=null,w=[],y=[],v=new Gt,S=null,C=null,T=new dn;T.viewport=new Ie;let L=new dn;L.viewport=new Ie;let R=[T,L],I=new ac,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=w[J];return ft===void 0&&(ft=new Pr,w[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=w[J];return ft===void 0&&(ft=new Pr,w[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=w[J];return ft===void 0&&(ft=new Pr,w[J]=ft),ft.getHandSpace()};function O(J){let ft=y.indexOf(J.inputSource);if(ft===-1)return;let Et=w[ft];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||a),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",$);for(let J=0;J<w.length;J++){let ft=y[J];ft!==null&&(y[J]=null,w[J].disconnect(ft))}N=null,z=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(_),d=null,h=null,f=null,s=null,M=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Oi:Pi,Dt=b.stencil?Ys:bi);let qt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Xn(h.textureWidth,h.textureHeight,{format:yn,type:zn,depthTexture:new is(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Xn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(J){for(let ft=0;ft<J.removed.length;ft++){let Et=J.removed[ft],Dt=y.indexOf(Et);Dt>=0&&(y[Dt]=null,w[Dt].disconnect(Et))}for(let ft=0;ft<J.added.length;ft++){let Et=J.added[ft],Dt=y.indexOf(Et);if(Dt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=y.length){y.push(Et),Dt=qt;break}else if(y[qt]===null){y[qt]=Et,Dt=qt;break}if(Dt===-1)break}let dt=w[Dt];dt&&dt.connect(Et)}}function W(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ft=J.near,Et=J.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),I.near=L.near=T.near=ft,I.far=L.far=T.far=Et,(N!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,z=I.far),I.layers.mask=J.layers.mask|6,T.layers.mask=I.layers.mask&-5,L.layers.mask=I.layers.mask&-3;let Dt=J.parent,dt=I.cameras;W(I,Dt);for(let qt=0;qt<dt.length;qt++)W(dt[qt],Dt);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),K(J,I,Dt)};function K(J,ft,Et){Et===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ul*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(J){return m[J]};let it=null;function ct(J,ft){if(u=ft.getViewerPose(c||a),p=ft,u!==null){let Et=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Dt=!1;Et.length!==I.cameras.length&&(I.cameras.length=0,Dt=!0);for(let kt=0;kt<Et.length;kt++){let ce=Et[kt],he=null;if(d!==null)he=d.getViewport(ce);else{let st=f.getViewSubImage(h,ce);he=st.viewport,kt===0&&(t.setRenderTargetTextures(M,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(M))}let Kt=R[kt];Kt===void 0&&(Kt=new dn,Kt.layers.enable(kt),Kt.viewport=new Ie,R[kt]=Kt),Kt.matrix.fromArray(ce.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ce.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(he.x,he.y,he.width,he.height),kt===0&&(I.matrix.copy(Kt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Dt===!0&&I.cameras.push(Kt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let kt=f.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&g.init(kt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let kt=0;kt<Et.length;kt++){let ce=Et[kt].camera;if(ce){let he=m[ce];he||(he=new Ha,m[ce]=he);let Kt=f.getCameraImage(ce);he.sourceTexture=Kt}}}}for(let Et=0;Et<w.length;Et++){let Dt=y[Et],dt=w[Et];Dt!==null&&dt!==void 0&&dt.update(Dt,ft,c||a)}it&&it(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let pt=new wm;pt.setAnimationLoop(ct),this.setAnimationLoop=function(J){it=J},this.dispose=function(){}}},K_=new Me,Nm=new Qt;Nm.set(-1,0,0,0,1,0,0,0,1);function Y_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,_,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),_=b.envMap,M=b.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J_(i,t,e,n){let s={},r={};function a(b,_){let M=_.program;n.uniformBlockBinding(b,M,s[b.id])}function o(b,_){let M=s[b.id];M===void 0&&(p(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(b,w);let y=t.render.frame;r[b.id]!==y&&(c(b),r[b.id]=y)}function l(b){let _=i.createBuffer(),M=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],M=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,v=M.length;y<v;y++){let S=M[y];if(Array.isArray(S))for(let C=0,T=S.length;C<T;C++)u(S[C],y,C,w);else u(S,y,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,_,M,w){if(h(b,_,M,w)===!0){let y=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let T=v[C],L=x(T,!0);f(T,b.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,b.__data)}}function f(b,_,M){typeof b=="number"||typeof b=="boolean"?_[M]=b:b.isMatrix3?(_[M]=b.elements[0],_[M+1]=b.elements[1],_[M+2]=b.elements[2],_[M+3]=0,_[M+4]=b.elements[3],_[M+5]=b.elements[4],_[M+6]=b.elements[5],_[M+7]=0,_[M+8]=b.elements[6],_[M+9]=b.elements[7],_[M+10]=b.elements[8],_[M+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-M),M):b.toArray(_,M)}function h(b,_,M,w){let y=b.value,v=_+"_"+M;if(Array.isArray(y)){w[v]===void 0&&(w[v]=[]);let S=w[v],C=!1;for(let T=0;T<y.length;T++)d(y[T],S,T)===!0&&(C=!0);return C}return d(y,w,v)}function d(b,_,M){if(_[M]===void 0)return typeof b=="number"||typeof b=="boolean"?_[M]=b:ArrayBuffer.isView(b)?_[M]=b.slice():_[M]=b.clone(),!0;{let w=_[M];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return _[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let _=b.uniforms,M=0,w=16;for(let v=0,S=_.length;v<S;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let T=0,L=C.length;T<L;T++){let R=C[T],I=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(_[v])||Array.isArray(R.value),z=M;for(let U=0,$=I.length;U<$;U++){let W=I[U],K=x(W,N),it=M%w,ct=it%K.boundary,pt=it+ct;M+=ct,pt!==0&&w-pt<K.storage&&(M+=w-pt),U===0&&(z=M),M+=K.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}let y=M%w;return y>0&&(M+=w-y),b.__size=M,b.__cache={},this}function x(b,_){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(b){let _=b.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function Q_(){return Bi===null&&(Bi=new Di(Z_,16,16,ws,xi),Bi.name="DFG_LUT",Bi.minFilter=Ze,Bi.magFilter=Ze,Bi.wrapS=Ri,Bi.wrapT=Ri,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var th=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([mc,pc,dc]),m=new Set([zn,bi,Hr,Ys,uc,fc]),b=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,R=null,I=null,N=null,z=null;this._outputColorSpace=Fn;let O=0,U=0,$=null,W=-1,K=null,it=new Ie,ct=new Ie,pt=null,J=new oe(0),ft=0,Et=e.width,Dt=e.height,dt=1,qt=null,De=null,kt=new Ie(0,0,Et,Dt),ce=new Ie(0,0,Et,Dt),he=!1,Kt=new Ni,st=new Gl,ot=!1,gt=!1,_t=new Me,Ht=new V,Ft=new Ie,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Te(){return $===null?dt:1}let k=n;function le(A,H){return e.getContext(A,H)}let ee,ne,lt,ve,Nt,Tt,D,E,q,rt,et,vt,yt,Q,tt,xt,Ut,B,Z,ht,mt,wt,At;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),k===null){let H="webgl2";if(k=le(H,A),k===null)throw le(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+A.message),A}function ie(){ee=new h1(k),ee.init(),mt=new $_(k,ee),ne=new Qx(k,ee,t,mt),lt=new W_(k,ee),ne.reversedDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),I=k.createFramebuffer(),N=k.createFramebuffer(),z=k.createFramebuffer(),ve=new d1(k),Nt=new P_,Tt=new q_(k,ee,lt,Nt,ne,mt,ve),D=new c1(T),E=new fv(k),wt=new Jx(k,E),q=new u1(k,E,ve,wt),rt=new m1(k,q,E,wt,ve),B=new p1(k,ne,Tt),tt=new t1(Nt),et=new C_(T,D,ee,ne,wt,tt),vt=new Y_(T,Nt),yt=new L_,Q=new O_(ee),Ut=new Yx(T,D,lt,rt,p,l),xt=new V_(T,rt,ne),At=new J_(k,ve,ne,lt),Z=new Zx(k,ee,ve),ht=new f1(k,ee,ve),ve.programs=et.programs,T.capabilities=ne,T.extensions=ee,T.properties=Nt,T.renderLists=yt,T.shadowMap=xt,T.state=lt,T.info=ve}x!==zn&&(C=new v1(x,e.width,e.height,o,s,r));let ut=new _f(T,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ee.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ee.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A===void 0||A===dt||(dt=A,this.setSize(Et,Dt,!1))},this.getSize=function(A){return A.set(Et,Dt)},this.setSize=function(A,H,Y=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=A,Dt=H,e.width=Math.floor(A*dt),e.height=Math.floor(H*dt),Y===!0&&(e.style.width=A+"px",e.style.height=H+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Et*dt,Dt*dt).floor()},this.setDrawingBufferSize=function(A,H,Y){Et=A,Dt=H,dt=Y,e.width=Math.floor(A*Y),e.height=Math.floor(H*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(x===zn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(kt)},this.setViewport=function(A,H,Y,X){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,H,Y,X),lt.viewport(it.copy(kt).multiplyScalar(Te()).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,H,Y,X){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,H,Y,X),lt.scissor(ct.copy(ce).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(A){lt.setScissorTest(he=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){De=A},this.getClearColor=function(A){return A.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Y=!0){let X=0;if(A){let j=!1;if($!==null){let Mt=$.texture.format;j=g.has(Mt)}if(j){let Mt=$.texture.type,Ot=m.has(Mt),St=Ut.getClearColor(),Pt=Ut.getClearAlpha(),$t=St.r,re=St.g,xe=St.b;Ot?(b[0]=$t,b[1]=re,b[2]=xe,b[3]=Pt,k.clearBufferuiv(k.COLOR,0,b)):(_[0]=$t,_[1]=re,_[2]=xe,_[3]=Pt,k.clearBufferiv(k.COLOR,0,_))}else X|=k.COLOR_BUFFER_BIT}H&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),C!==null&&C.dispose(),Ut.dispose(),yt.dispose(),Q.dispose(),Tt.dispose(),Nt.dispose(),D.dispose(),rt.dispose(),q.dispose(),wt.dispose(),At.dispose(),et.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",dd),ut.removeEventListener("sessionend",pd),Ns.stop()};function ue(A){A.preventDefault(),Pa("WebGLRenderer: Context Lost."),L=!0}function Wt(){Pa("WebGLRenderer: Context Restored."),L=!1;let A=ve.autoReset,H=xt.enabled,Y=xt.autoUpdate,X=xt.needsUpdate,j=xt.type;ie(),ve.autoReset=A,xt.enabled=H,xt.autoUpdate=Y,xt.needsUpdate=X,xt.type=j}function Rt(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function fe(A){let H=A.target;H.removeEventListener("dispose",fe),nn(H)}function nn(A){hi(A),Nt.remove(A)}function hi(A){let H=Nt.get(A).programs;H!==void 0&&(H.forEach(function(Y){et.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,Y,X,j,Mt){H===null&&(H=Xt);let Ot=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=ag(A,H,Y,X,j);lt.setMaterial(X,Ot);let Pt=Y.index,$t=1;if(X.wireframe===!0){if(Pt=q.getWireframeAttribute(Y),Pt===void 0)return;$t=2}let re=Y.drawRange,xe=Y.attributes.position,Vt=re.start*$t,pe=(re.start+re.count)*$t;Mt!==null&&(Vt=Math.max(Vt,Mt.start*$t),pe=Math.min(pe,(Mt.start+Mt.count)*$t)),Pt!==null?(Vt=Math.max(Vt,0),pe=Math.min(pe,Pt.count)):xe!=null&&(Vt=Math.max(Vt,0),pe=Math.min(pe,xe.count));let Je=pe-Vt;if(Je<0||Je===1/0)return;wt.setup(j,X,St,Y,Pt);let He,ze=Z;if(Pt!==null&&(He=E.get(Pt),ze=ht,ze.setIndex(He)),j.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*Te()),ze.setMode(k.LINES)):ze.setMode(k.TRIANGLES);else if(j.isLine){let wn=X.linewidth;wn===void 0&&(wn=1),lt.setLineWidth(wn*Te()),j.isLineSegments?ze.setMode(k.LINES):j.isLineLoop?ze.setMode(k.LINE_LOOP):ze.setMode(k.LINE_STRIP)}else j.isPoints?ze.setMode(k.POINTS):j.isSprite&&ze.setMode(k.TRIANGLES);if(j.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ze.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let wn=j._multiDrawStarts,Bt=j._multiDrawCounts,Dn=j._multiDrawCount,Ne=Pt?E.get(Pt).bytesPerElement:1,Fs=Nt.get(X).currentProgram.getUniforms();for(let En=0;En<Dn;En++)Fs.setValue(k,"_gl_DrawID",En),ze.render(wn[En]/Ne,Bt[En])}else if(j.isInstancedMesh)ze.renderInstances(Vt,Je,j.count);else if(Y.isInstancedBufferGeometry){let wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bt=Math.min(Y.instanceCount,wn);ze.renderInstances(Vt,Je,Bt)}else ze.render(Vt,Je)};function fd(A,H,Y,X){R!==null&&A.isNodeMaterial&&R.setObject(X,A),ot===!0&&tt.setState(A,Y,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,ga(A,H,X),A.side=Ui,A.needsUpdate=!0,ga(A,H,X),A.side=tn):ga(A,H,X)}this.compile=function(A,H,Y=null){Y===null&&(Y=A),R!==null&&R.renderStart(A,H,Y),y=Q.get(Y),y.init(H),S.push(y),Y.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),A!==Y&&A.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(),R!==null&&R.updateLights(y.state.lightsArray),gt=this.localClippingEnabled,ot=tt.init(this.clippingPlanes,gt),ot===!0&&tt.setGlobalState(this.clippingPlanes,H),R!==null&&xt.render(y.state.shadowsArray,Y,H);let X=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Ot=0;Ot<Mt.length;Ot++){let St=Mt[Ot];fd(St,Y,H,j),X.add(St)}else fd(Mt,Y,H,j),X.add(Mt)}),y=S.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(A,H,Y=null){let X=this.compile(A,H,Y);return new Promise(j=>{function Mt(){if(X.forEach(function(Ot){let Pt=Nt.get(Ot).currentProgram;(Pt===void 0||Pt.isReady())&&X.delete(Ot)}),X.size===0){j(A);return}setTimeout(Mt,10)}ee.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Vh=null;function sg(A){Vh&&Vh(A)}function dd(){Ns.stop()}function pd(){Ns.start()}let Ns=new wm;Ns.setAnimationLoop(sg),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(A){Vh=A,ut.setAnimationLoop(A),A===null?Ns.stop():Ns.start()},ut.addEventListener("sessionstart",dd),ut.addEventListener("sessionend",pd),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;R!==null&&R.renderStart(A,H);let Y=ut.enabled===!0&&ut.isPresenting===!0,X=C!==null&&($===null||Y)&&C.begin(T,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,H,$),y=Q.get(A,S.length),y.init(H),y.state.textureUnits=Tt.getTextureUnits(),S.push(y),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?st.setFromArrayCamera(H):Kt.setFromProjectionMatrix(_t,ei,H.reversedDepth),gt=this.localClippingEnabled,ot=tt.init(this.clippingPlanes,gt),w=yt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Ot=T.xr.getDepthSensingMesh();Ot!==null&&Wh(Ot,H,-1/0,T.sortObjects)}Wh(A,H,0,T.sortObjects),w.finish(),R!==null&&R.updateLights(y.state.lightsArray),T.sortObjects===!0&&w.sort(qt,De),se=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,se&&Ut.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ot===!0&&tt.beginShadows();let j=y.state.shadowsArray;if(xt.render(j,A,H),ot===!0&&tt.endShadows(),(X&&C.hasRenderPass())===!1){let Ot=w.opaque,St=w.transmissive;if(y.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(St.length>0)for(let $t=0,re=Pt.length;$t<re;$t++){let xe=Pt[$t];gd(Ot,St,A,xe)}se&&Ut.render(A);for(let $t=0,re=Pt.length;$t<re;$t++){let xe=Pt[$t];md(w,A,xe,xe.viewport)}}else St.length>0&&gd(Ot,St,A,H),se&&Ut.render(A),md(w,A,H)}$!==null&&U===0&&(Tt.updateMultisampleRenderTarget($),Tt.updateRenderTargetMipmap($)),X&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,H),wt.resetDefaultState(),W=-1,K=null,S.pop(),S.length>0?(y=S[S.length-1],Tt.setTextureUnits(y.state.textureUnits),ot===!0&&tt.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,R!==null&&R.renderEnd()};function Wh(A,H,Y,X){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Ot=H.isArrayCamera?st:Kt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){X&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(_t);let St=rt.update(A),Pt=A.material;Pt.visible&&w.push(A,St,Pt,Y,Ft.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Ot=H.isArrayCamera?st:Kt;if(!A.frustumCulled||A.intersectsFrustum(Ot)){let St=rt.update(A),Pt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ft.copy(St.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(_t)),Array.isArray(Pt)){let $t=St.groups;for(let re=0,xe=$t.length;re<xe;re++){let Vt=$t[re],pe=Pt[Vt.materialIndex];pe&&pe.visible&&w.push(A,St,pe,Y,Ft.z,Vt,H)}}else Pt.visible&&w.push(A,St,Pt,Y,Ft.z,null,H)}}}let Mt=A.children;for(let Ot=0,St=Mt.length;Ot<St;Ot++)Wh(Mt[Ot],H,Y,X)}function md(A,H,Y,X){let{opaque:j,transmissive:Mt,transparent:Ot}=A;y.setupLightsView(Y),ot===!0&&tt.setGlobalState(T.clippingPlanes,Y),X&&lt.viewport(it.copy(X)),j.length>0&&Ho(j,H,Y),Mt.length>0&&Ho(Mt,H,Y),Ot.length>0&&Ho(Ot,H,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function gd(A,H,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let Vt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Xn(1,1,{generateMipmaps:!0,type:Vt?xi:zn,minFilter:Ks,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[X.id],Ot=X.viewport||it;Mt.setSize(Ot.z*T.transmissionResolutionScale,Ot.w*T.transmissionResolutionScale);let St=T.getRenderTarget(),Pt=T.getActiveCubeFace(),$t=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(J),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),se&&Ut.render(Y);let re=T.toneMapping;T.toneMapping=ki;let xe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),ot===!0&&tt.setGlobalState(T.clippingPlanes,X),Ho(A,Y,X),Tt.updateMultisampleRenderTarget(Mt),Tt.updateRenderTargetMipmap(Mt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,Je=H.length;pe<Je;pe++){let He=H[pe],{object:ze,geometry:wn,material:Bt,group:Dn}=He;if(Bt.side===tn&&ze.layers.test(X.layers)){let Ne=Bt.side;Bt.side=xn,Bt.needsUpdate=!0,vd(ze,Y,X,wn,Bt,Dn),Bt.side=Ne,Bt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Tt.updateMultisampleRenderTarget(Mt),Tt.updateRenderTargetMipmap(Mt))}T.setRenderTarget(St,Pt,$t),T.setClearColor(J,ft),xe!==void 0&&(X.viewport=xe),T.toneMapping=re}function Ho(A,H,Y){let X=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Mt=A.length;j<Mt;j++){let Ot=A[j],{object:St,geometry:Pt,group:$t}=Ot,re=Ot.material;re.allowOverride===!0&&X!==null&&(re=X),St.layers.test(Y.layers)&&vd(St,H,Y,Pt,re,$t)}}function vd(A,H,Y,X,j,Mt){R!==null&&j.isNodeMaterial&&R.setObject(A,j),A.onBeforeRender(T,H,Y,X,j,Mt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(T,H,Y,X,A,Mt),j.transparent===!0&&j.side===tn&&j.forceSinglePass===!1?(j.side=xn,j.needsUpdate=!0,T.renderBufferDirect(Y,H,X,j,A,Mt),j.side=Ui,j.needsUpdate=!0,T.renderBufferDirect(Y,H,X,j,A,Mt),j.side=tn):T.renderBufferDirect(Y,H,X,j,A,Mt),A.onAfterRender(T,H,Y,X,j,Mt)}function bd(A){let H=0;for(let Y of A)Y.texture!==null&&H++;return H}function ga(A,H,Y){H.isScene!==!0&&(H=Xt);let X=Nt.get(A),j=y.state.lights,Mt=y.state.shadowsArray,Ot=j.state.version,St=et.getParameters(A,j.state,Mt,H,Y,y.state.lightProbeGridArray),Pt=et.getProgramCacheKey(St),$t=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let re=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=D.get(A.envMap||X.environment,re),X.envMapRotation=X.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",fe),$t=new Map,X.programs=$t,X.programVariants=new Map);let xe=$t.get(Pt);if(xe!==void 0){if(X.currentProgram===xe&&X.lightsStateVersion===Ot)return _d(A,St),xe}else St.uniforms=et.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,Y,St),A.onBeforeCompile(St,T),xe=et.acquireProgram(St,Pt),$t.set(Pt,xe),X.uniforms=St.uniforms;let Vt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=tt.uniform),_d(A,St),X.needsLights=lg(A),X.lightsStateVersion=Ot,X.needsLights&&(Vt.ambientLightColor.value=j.state.ambient,Vt.sunLights.value=j.state.sun,Vt.sunLightShadows.value=j.state.sunShadow,Vt.directionalLights.value=j.state.directional,Vt.directionalLightShadows.value=j.state.directionalShadow,Vt.spotLights.value=j.state.spot,Vt.spotLightShadows.value=j.state.spotShadow,Vt.rectAreaLights.value=j.state.rectArea,Vt.ltc_1.value=j.state.rectAreaLTC1,Vt.ltc_2.value=j.state.rectAreaLTC2,Vt.pointLights.value=j.state.point,Vt.pointLightShadows.value=j.state.pointShadow,Vt.hemisphereLights.value=j.state.hemi,Vt.sunShadowMatrix.value=j.state.sunShadowMatrix,Vt.sunShadowCascade.value=j.state.sunShadowCascade,Vt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Vt.spotLightMatrix.value=j.state.spotLightMatrix,Vt.spotLightMap.value=j.state.spotLightMap,Vt.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=bd(y.state.lightProbeGridArray),X.currentProgram=xe,X.uniformsList=null,xe}function rg(A,H,Y,X,j){let Mt=Nt.get(A),Ot=Mt.currentProgram.id+","+X+","+j,St=Mt.programVariants.get(Ot);return St===void 0?(St=ga(A,H,Y),Mt.programVariants.set(Ot,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=j),St}function xd(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Gr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function _d(A,H){let Y=Nt.get(A);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function ag(A,H,Y,X,j){H.isScene!==!0&&(H=Xt),Tt.resetTextureUnits();let Mt=H.fog,Ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,St=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:_e.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=D.get(X.envMap||Ot,Pt),re=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,xe=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Vt=!!Y.morphAttributes.position,pe=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color,He=ki;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(He=T.toneMapping);let ze=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wn=ze!==void 0?ze.length:0,Bt=Nt.get(X),Dn=y.state.lights;if(ot===!0&&(gt===!0||A!==K)){let Ge=A===K&&X.id===W;tt.setState(X,A,Ge)}let Ne=!1,Fs=!1;X.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Dn.state.version||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==$t||X.fog===!0&&Bt.fog!==Mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==re||Bt.vertexTangents!==xe||Bt.morphTargets!==Vt||Bt.morphNormals!==pe||Bt.morphColors!==Je||Bt.morphTargetsCount!==wn||Bt.numLightProbeGrids!==bd(y.state.lightProbeGridArray)?Ne=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==He)&&(Fs=!0):(Ne=!0,Bt.__version=X.version);let En=Bt.currentProgram;(Ne===!0||Fs===!0)&&(En=Fs===!0?rg(X,H,j,St,He):ga(X,H,j),R&&X.isNodeMaterial&&R.onUpdateProgram(X,En,Bt));let Go=!1,ds=!1,Us=!1,Pe=En.getUniforms(),fn=Bt.uniforms;if(lt.useProgram(En.program)&&(Go=!0,ds=!0,Us=!0),X.id!==W&&(W=X.id,ds=!0),Go||K!==A){lt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Pe.setValue(k,"projectionMatrix",A.projectionMatrix),Pe.setValue(k,"viewMatrix",A.matrixWorldInverse);let ln=Pe.map.cameraPosition;ln!==void 0&&ln.setValue(k,Ht.setFromMatrixPosition(A.matrixWorld)),ne.logarithmicDepthBuffer&&Pe.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pe.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,ds=!0,Us=!0)}if(Bt.needsLights&&(Dn.state.sunShadowMap.length>0&&Pe.setValue(k,"sunShadowMap",Dn.state.sunShadowMap,Tt),Dn.state.directionalShadowMap.length>0&&Pe.setValue(k,"directionalShadowMap",Dn.state.directionalShadowMap,Tt),Dn.state.spotShadowMap.length>0&&Pe.setValue(k,"spotShadowMap",Dn.state.spotShadowMap,Tt),Dn.state.pointShadowMap.length>0&&Pe.setValue(k,"pointShadowMap",Dn.state.pointShadowMap,Tt)),j.isSkinnedMesh){Pe.setOptional(k,j,"bindMatrix"),Pe.setOptional(k,j,"bindMatrixInverse");let Ge=j.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Pe.setValue(k,"boneTexture",Ge.boneTexture,Tt))}j.isBatchedMesh&&(Pe.setOptional(k,j,"batchingTexture"),Pe.setValue(k,"batchingTexture",j._matricesTexture,Tt),Pe.setOptional(k,j,"batchingIdTexture"),Pe.setValue(k,"batchingIdTexture",j._indirectTexture,Tt),Pe.setOptional(k,j,"batchingColorTexture"),j._colorsTexture!==null&&Pe.setValue(k,"batchingColorTexture",j._colorsTexture,Tt));let ui=Y.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&B.update(j,Y,En),(ds||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,Pe.setValue(k,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(fn.envMapIntensity.value=H.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=Q_()),ds){if(Pe.setValue(k,"toneMappingExposure",T.toneMappingExposure),Bt.needsLights&&og(fn,Us),Mt&&X.fog===!0&&vt.refreshFogUniforms(fn,Mt),vt.refreshMaterialUniforms(fn,X,dt,Dt,y.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ge=M,ln=0;for(let Ei of y.state.lightProbeGridArray)Ei.texture!==null&&(Ge.textures[ln]=Ei.texture,Ge.min[ln]=Ei.boundingBox.min,Ge.max[ln]=Ei.boundingBox.max,Ge.resolution[ln]=Ei.resolution,Ge.intensity[ln]=Ei.intensity,ln++);for(let Ei in Ge)Ge[Ei].length=ln;fn.probesSH.value=Ge.textures,fn.probesMin.value=Ge.min,fn.probesMax.value=Ge.max,fn.probesResolution.value=Ge.resolution,fn.probesIntensity.value=Ge.intensity}Gr.upload(k,xd(Bt),fn,Tt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Gr.upload(k,xd(Bt),fn,Tt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pe.setValue(k,"center",j.center),Pe.setValue(k,"modelViewMatrix",j.modelViewMatrix),Pe.setValue(k,"normalMatrix",j.normalMatrix),Pe.setValue(k,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let Ge=X.uniformsGroups;for(let ln=0,Ei=Ge.length;ln<Ei;ln++){let Md=Ge[ln];At.update(Md,En),At.bind(Md,En)}}return En}function og(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function lg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,H,Y){let X=Nt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(A.texture).__webglTexture=H,Nt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Y=Nt.get(A);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Y=0){$=A,O=H,U=Y;let X=null,j=!1,Mt=!1;if(A){let St=Nt.get(A);if(St.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),it.copy(A.viewport),ct.copy(A.scissor),pt=A.scissorTest,lt.viewport(it),lt.scissor(ct),lt.setScissorTest(pt),W=-1;return}else if(St.__webglFramebuffer===void 0)Tt.setupRenderTarget(A);else if(St.__hasExternalTextures)Tt.rebindTextures(A,Nt.get(A.texture).__webglTexture,Nt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let re=A.depthTexture;if(St.__boundDepthTexture!==re){if(re!==null&&Nt.has(re)&&(A.width!==re.image.width||A.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);let $t=Nt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[H])?X=$t[H][Y]:X=$t[H],j=!0):A.samples>0&&Tt.useMultisampledRTT(A)===!1?X=Nt.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[Y]:X=$t,it.copy(A.viewport),ct.copy(A.scissor),pt=A.scissorTest}else it.copy(kt).multiplyScalar(dt).round(),ct.copy(ce).multiplyScalar(dt).round(),pt=he;if(Y!==0&&(X=I),lt.bindFramebuffer(k.FRAMEBUFFER,X)&&lt.drawBuffers(A,X),lt.viewport(it),lt.scissor(ct),lt.setScissorTest(pt),j){let St=Nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,Y)}else if(Mt){let St=H;for(let Pt=0;Pt<A.textures.length;Pt++){let $t=Nt.get(A.textures[Pt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Pt,$t.__webglTexture,Y,St)}}else if(A!==null&&Y!==0){let St=Nt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,Y)}W=-1};function yd(A){let H=Nt.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=ne.textureFormatReadable(A.format),H.__typeReadable=ne.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,Y,X,j,Mt,Ot,St=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let $t=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,Pt);try{let re=A.textures[St],xe=re.format,Vt=re.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let pe=yd(re);if(pe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-X&&Y>=0&&Y<=A.height-j&&k.readPixels(H,Y,X,j,mt.convert(xe),mt.convert(Vt),Mt)}finally{lt.bindFramebuffer(k.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,H,Y,X,j,Mt,Ot,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Nt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ot!==void 0&&(Pt=Pt[Ot]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(H>=0&&H<=A.width-X&&Y>=0&&Y<=A.height-j){let $t=lt.getBoundFramebuffer(k.READ_FRAMEBUFFER);lt.bindFramebuffer(k.READ_FRAMEBUFFER,Pt);let re=A.textures[St],xe=re.format,Vt=re.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let pe=yd(re);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(H,Y,X,j,mt.convert(xe),mt.convert(Vt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(k.READ_FRAMEBUFFER,$t);let He=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wp(k,He,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Je),k.deleteSync(He),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,Y=0){let X=Math.pow(2,-Y),j=Math.floor(A.image.width*X),Mt=Math.floor(A.image.height*X),Ot=H!==null?H.x:0,St=H!==null?H.y:0;Tt.setTexture2D(A,0),lt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ot,St,j,Mt),lt.unbindTexture()},this.copyTextureToTexture=function(A,H,Y=null,X=null,j=0,Mt=0){let Ot,St,Pt,$t,re,xe,Vt,pe,Je,He=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(Y!==null)Ot=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,$t=Y.min.x,re=Y.min.y,xe=Y.isBox3?Y.min.z:0;else{let Pe=Math.pow(2,-j);Ot=Math.floor(A.width*Pe),St=Math.floor(A.height*Pe),A.isDataArrayTexture?Pt=He.depth:A.isData3DTexture?Pt=Math.floor(He.depth*Pe):Pt=1,$t=0,re=0,xe=0}X!==null?(Vt=X.x,pe=X.y,Je=X.z):(Vt=0,pe=0,Je=0);let ze=mt.convert(H.format),wn=mt.convert(H.type),Bt;H.isData3DTexture?(Tt.setTexture3D(H,0),Bt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Tt.setTexture2DArray(H,0),Bt=k.TEXTURE_2D_ARRAY):(Tt.setTexture2D(H,0),Bt=k.TEXTURE_2D),lt.activeTexture(k.TEXTURE0),lt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),lt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),lt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Dn=lt.getParameter(k.UNPACK_ROW_LENGTH),Ne=lt.getParameter(k.UNPACK_IMAGE_HEIGHT),Fs=lt.getParameter(k.UNPACK_SKIP_PIXELS),En=lt.getParameter(k.UNPACK_SKIP_ROWS),Go=lt.getParameter(k.UNPACK_SKIP_IMAGES);lt.pixelStorei(k.UNPACK_ROW_LENGTH,He.width),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,He.height),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,$t),lt.pixelStorei(k.UNPACK_SKIP_ROWS,re),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,xe);let ds=A.isDataArrayTexture||A.isData3DTexture,Us=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Pe=Nt.get(A),fn=Nt.get(H),ui=Nt.get(Pe.__renderTarget),Ge=Nt.get(fn.__renderTarget);lt.bindFramebuffer(k.READ_FRAMEBUFFER,ui.__webglFramebuffer),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ln=0;ln<Pt;ln++)ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(A).__webglTexture,j,xe+ln),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(H).__webglTexture,Mt,Je+ln)),k.blitFramebuffer($t,re,$t+Ot,re+St,Vt,pe,Vt+Ot,pe+St,k.DEPTH_BUFFER_BIT,k.NEAREST);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Nt.has(A)){let Pe=Nt.get(A),fn=Nt.get(H);lt.bindFramebuffer(k.READ_FRAMEBUFFER,N),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let ui=0;ui<Pt;ui++)ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pe.__webglTexture,j,xe+ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,j),Us?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,fn.__webglTexture,Mt,Je+ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,fn.__webglTexture,Mt),j!==0?k.blitFramebuffer($t,re,$t+Ot,re+St,Vt,pe,Vt+Ot,pe+St,k.COLOR_BUFFER_BIT,k.NEAREST):Us?k.copyTexSubImage3D(Bt,Mt,Vt,pe,Je+ui,$t,re,Ot,St):k.copyTexSubImage2D(Bt,Mt,Vt,pe,$t,re,Ot,St);lt.bindFramebuffer(k.READ_FRAMEBUFFER,null),lt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Us?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Bt,Mt,Vt,pe,Je,Ot,St,Pt,ze,wn,He.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Bt,Mt,Vt,pe,Je,He.width,He.height,Pt,ze,He.data):k.texSubImage3D(Bt,Mt,Vt,pe,Je,Ot,St,Pt,ze,wn,He):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Mt,Vt,pe,Ot,St,ze,wn,He.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Mt,Vt,pe,He.width,He.height,ze,He.data):k.texSubImage2D(k.TEXTURE_2D,Mt,Vt,pe,Ot,St,ze,wn,He);lt.pixelStorei(k.UNPACK_ROW_LENGTH,Dn),lt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ne),lt.pixelStorei(k.UNPACK_SKIP_PIXELS,Fs),lt.pixelStorei(k.UNPACK_SKIP_ROWS,En),lt.pixelStorei(k.UNPACK_SKIP_IMAGES,Go),Mt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Bt),lt.unbindTexture()},this.initRenderTarget=function(A){Nt.get(A).__webglFramebuffer===void 0&&Tt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Tt.setTextureCube(A,0):A.isData3DTexture?Tt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Tt.setTexture2DArray(A,0):Tt.setTexture2D(A,0),lt.unbindTexture()},this.resetState=function(){O=0,U=0,$=null,lt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Kn=Uint8Array,$r=Uint16Array,ty=Int32Array,Fm=new Kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Um=new Kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ey=new Kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),km=function(i,t){for(var e=new $r(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ty(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Om=km(Fm,2),Bm=Om.b,ny=Om.r;Bm[28]=258,ny[258]=28;var zm=km(Um,0),iy=zm.b,dE=zm.r,Sf=new $r(32768);for(Fe=0;Fe<32768;++Fe)rs=(Fe&43690)>>1|(Fe&21845)<<1,rs=(rs&52428)>>2|(rs&13107)<<2,rs=(rs&61680)>>4|(rs&3855)<<4,Sf[Fe]=((rs&65280)>>8|(rs&255)<<8)>>1;var rs,Fe,bo=(function(i,t,e){for(var n=i.length,s=0,r=new $r(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new $r(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new $r(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Sf[f]>>l]=c}else for(o=new $r(n),s=0;s<n;++s)i[s]&&(o[s]=Sf[a[i[s]-1]++]>>15-i[s]);return o}),xo=new Kn(288);for(Fe=0;Fe<144;++Fe)xo[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)xo[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)xo[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)xo[Fe]=8;var Fe,Hm=new Kn(32);for(Fe=0;Fe<32;++Fe)Hm[Fe]=5;var Fe;var sy=bo(xo,9,1);var ry=bo(Hm,5,1),yf=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},_i=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Mf=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},ay=function(i){return(i+7)/8|0},oy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Kn(i.subarray(t,e))};var ly=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],yi=function(i,t,e){var n=new Error(t||ly[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,yi),!e)throw n;return n},Gm=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,f=t.p||0,h=t.b||0,d=t.l,p=t.d,x=t.m,g=t.n;if(!s||u&&!d)return o?new Kn(0):e.subarray(0,t.b||0);o&&(e=new Kn(s*3));var m=function(kt){var ce=e.length;if(kt>ce){var he=new Kn(Math.max(ce*2,kt));he.set(e),e=he}};do{if(!d){u=_i(i,f,1);var b=_i(i,f+1,3);if(f+=3,b)if(b==1)d=sy,p=ry,x=9,g=5;else if(b==2){var y=_i(i,f,31)+257,v=_i(i,f+10,15)+4,S=y+_i(i,f+5,31)+1;f+=14;for(var C=new Kn(S),T=new Kn(19),L=0;L<v;++L)T[ey[L]]=_i(i,f+L*3,7);f+=v*3;for(var R=yf(T),I=(1<<R)-1,N=bo(T,R,1),L=0;L<S;){var z=N[_i(i,f,I)];f+=z&15;var _=z>>4;if(_<16)C[L++]=_;else{var O=0,U=0;for(_==16?(U=3+_i(i,f,3),f+=2,O=C[L-1]):_==17?(U=3+_i(i,f,7),f+=3):_==18&&(U=11+_i(i,f,127),f+=7);U--;)C[L++]=O}}var $=C.subarray(0,y),W=C.subarray(y);x=yf($),g=yf(W),d=bo($,x,1),p=bo(W,g,1)}else yi(1);else{var _=ay(f)+4,M=i[_-4]|i[_-3]<<8,w=_+M;if(w>s){l&&yi(0);break}c&&m(h+M),e.set(i.subarray(_,Math.min(w,_+e.length-h)),h),t.b=h+=M,t.p=f=w*8,t.f=u;continue}if(f>a){l&&yi(0);break}}c&&m(h+131072);for(var K=(1<<x)-1,it=(1<<g)-1,ct=f;;ct=f){var O=d[Mf(i,f)&K],pt=O>>4;if(f+=O&15,f>a){l&&yi(0);break}if(O||yi(2),pt<256)e[h++]=pt;else if(pt==256){ct=f,d=null;break}else{var J=pt-254;if(pt>264){var L=pt-257,ft=Fm[L];J=_i(i,f,(1<<ft)-1)+Bm[L],f+=ft}var Et=p[Mf(i,f)&it],Dt=Et>>4;Et||yi(3),f+=Et&15;var W=iy[Dt];if(Dt>3){var ft=Um[Dt];W+=Mf(i,f)&(1<<ft)-1,f+=ft}if(f>a){l&&yi(0);break}c&&m(h+131072);var dt=h+J;if(h<W){var qt=r-W,De=Math.min(W,dt);for(qt+h<0&&yi(3);h<De;++h)e[h]=n[qt+h]}for(;h<dt;++h)e[h]=e[h-W]}}t.l=d,t.p=ct,t.b=h,t.f=u,d&&(u=1,t.m=x,t.d=p,t.n=g)}while(!u&&(c||h<e.length));return h!=e.length&&o?oy(e,0,h):e.subarray(0,h)};var cy=new Kn(0);var hy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&yi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},uy=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Vm(i,t){return Gm(i,{i:2},t&&t.out,t&&t.dictionary)}function Wm(i,t){var e=hy(i),n=i.length-e-8,s=uy(i);return(n<0||s>n*1032)&&yi(6,"invalid gzip data"),Gm(i.subarray(e,-8),{i:2},t&&t.out||new Kn(s),t&&t.dictionary)}var fy=typeof TextDecoder<"u"&&new TextDecoder,dy=0;try{fy.decode(cy,{stream:!0}),dy=1}catch{}var py={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array},qm=39.9,sh=820,$m=320;function Xm(i){let t=Wm(new Uint8Array(i)),e=new DataView(t.buffer,t.byteOffset),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let o in s){let[l,c,u,f]=s[o],h=c[0],d=c[1]||1,p=py[l],x=p.BYTES_PER_ELEMENT,g=t.subarray(r,r+f),m=new p(h*d),b=new p(h*d);if(r+=f,x===1)new Uint8Array(m.buffer).set(g);else{let _=h*d,M=new Uint16Array(m.buffer);for(let w=0;w<_;w++)M[w]=g[w]|g[_+w]<<8}for(let _=0;_<d;_++){let M=0;for(let w=0;w<h;w++){let y=m[_*h+w];u?(M=M+y|0,b[w*d+_]=M):b[w*d+_]=y}}a[o]=b}return a}var my=329,gy=129,ih=class{constructor(t){let e=this.h0=new Float32Array(t.length);for(let n=0;n<e.length;n++)e[n]=t[n]/100;this.use()}use(t,e,n,s){this.h=t||this.h0,this.w=e||my,this.m=n||gy,this.s=s||5}at(t,e){let n=this.w,s=this.m,r=(t+sh)/this.s,a=(e+$m)/this.s;r=r<0?0:r>n-1.001?n-1.001:r,a=a<0?0:a>s-1.001?s-1.001:a;let o=r|0,l=a|0,c=r-o,u=a-l,f=this.h,h=l*n+o;return(f[h]*(1-c)+f[h+1]*c)*(1-u)+(f[h+n]*(1-c)+f[h+n+1]*c)*u}n(t,e,n){let r=(this.at(t+4,e)-this.at(t-4,e))/8,a=(this.at(t,e+4)-this.at(t,e-4))/8,o=1/Math.hypot(r,1,a);return n[0]=-r*o,n[1]=o,n[2]=-a*o,n}},pn=i=>i/qm-sh,Mn=i=>i/qm-$m;function Hi(i,t,e){let n=!1;for(let s=0,r=i.length/2,a=r-1;s<r;a=s++){let o=i[2*s],l=i[2*s+1],c=i[2*a],u=i[2*a+1];l>e!=u>e&&t<(c-o)*(e-l)/(u-l)+o&&(n=!n)}return n}var un=Math.PI/180,vy=31.8557,by=35.8427;function Gi(i,t,e,n){let s=Date.UTC(i,t-1,e)/864e5+24405875e-1+(n-3)/24,r=(s-2451545)/36525,a=(280.46646+r*(36000.76983+3032e-7*r))%360,o=(357.52911+r*(35999.05029-1537e-7*r))*un,l=.016708634-r*(42037e-9+1267e-10*r),c=Math.sin(o)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*o)*(.019993-101e-6*r)+Math.sin(3*o)*289e-6,u=(125.04-1934.136*r)*un,f=(a+c-.00569-.00478*Math.sin(u))*un,h=(23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(u))*un,d=Math.asin(Math.sin(h)*Math.sin(f)),p=Math.tan(h/2)**2,x=a*un,g=4/un*(p*Math.sin(2*x)-2*l*Math.sin(o)+4*l*p*Math.sin(o)*Math.cos(2*x)-.5*p*p*Math.sin(4*x)-1.25*l*l*Math.sin(2*o)),m=(((n*60+g+4*by-180)%1440+1440)%1440/4-180)*un,b=vy*un,_=Math.asin(Math.sin(b)*Math.sin(d)+Math.cos(b)*Math.cos(d)*Math.cos(m));return{az:(Math.atan2(-Math.sin(m)*Math.cos(d),(Math.sin(d)-Math.sin(_)*Math.sin(b))/Math.cos(b))/un+360)%360,alt:_/un}}function Xr(i,t,e,n=-.833){let s=(r,a)=>{let o=Gi(i,t,e,a).alt>n;for(let l=0;l<30;l++){let c=(r+a)/2;Gi(i,t,e,c).alt>n===o?a=c:r=c}return(r+a)/2};return[s(2,12.5),s(12.5,23)]}function Es(i,t,e=[0,0,0]){let n=Math.cos(t*un);return e[0]=n*Math.cos((i-124.4)*un),e[1]=Math.sin(t*un),e[2]=n*Math.cos((i-214.4)*un),e}var jm=(i,t)=>{let e=i*Math.sin(124.4*un)+t*Math.sin(214.4*un),n=i*Math.cos(124.4*un)+t*Math.cos(214.4*un);return(Math.atan2(e,n)/un+360)%360},wf=()=>{let i=new Date(Date.now()+108e5);return{y:i.getUTCFullYear(),m:i.getUTCMonth()+1,d:i.getUTCDate(),h:i.getUTCHours()+i.getUTCMinutes()/60}};var _o=V,si=i=>new oe(i),te=i=>({value:i}),It={uTime:te(0),uNight:te(0),uShade:te(null),uPlot:te(null),uCol:te([]),uTint:te(.8),uWin:te(0),uLamp:te(0),uGrow:te(1),uCloud:te(1),uAz:te(new Gt(1,0)),uSky:te(si("#cfe3ee")),uLab:te(1),uArea:te(0),uFar:te(0),uWalk:te(0),uBlink:te(0),uCam:te(new _o),uFogC:te(si("#dfe8ea")),uFogK:te(0),uCut:te(0),uNear:te(0),uWipe:te(-1e9),uMk:te(null),uMs:te(new Ie(0,0,0,0)),uMl:te(new Ie(0,0,0,0)),uTall:te(1),uPx:te(1),uVS:te(new oe(.9,.82,.68))},jr=`
uniform sampler2D uMk;uniform vec4 uMs,uMl;
float seen(){if(uMl.w<.5)return 1.;vec2 n=gl_FragCoord.xy*uMs.xy+uMs.zw;n*=(1.+uMl.y*min(dot(n,n),1.5))*uMl.x;return 1.-smoothstep(.30,.70,texture2D(uMk,vec2(n.x+.5,.5-n.y*uMl.z)).r);}
`,ah=()=>({uMk:It.uMk,uMs:It.uMs,uMl:It.uMl}),xy=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut,uWipe;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`,_y=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;function Mi(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,It),t.u&&Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.vp||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vb||"")+`
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+xy+(t.fp||"")).replace("#include <color_fragment>",`float ao0=1.;if(vW.x<uWipe&&uWipe<1e8)discard;
`+(t.fc||"")).replace("#include <emissivemap_fragment>",t.fe||"").replace("#include <aomap_fragment>",_y).replace("#include <opaque_fragment>",`outgoingLight=fogIt(outgoingLight,vW);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.key,i}var yy=["asph","side","track","plot","line","garden","patio","pool","isl","svc","tan","terr","grove","plough","red","pave","scrub","cream","orch","scrubtan","crop","grovered","yard","redsoil","pitch","sand","basin","lawn","path"],My={asph:"#979a97",side:"#e8e3d7",track:"#e6d5b4",plot:"#dfcfac",line:"#f7f0df",garden:"#97b06f",patio:"#ece4d5",pool:"#46b7ca",isl:"#86ab64",svc:"#bdbb8e",tan:"#d6b98b",terr:"#ccb28c",grove:"#c69c76",plough:"#d1ab7d",red:"#c48a65",pave:"#ece5d8",scrub:"#a3ab84",cream:"#ecdcbe",orch:"#d2ab80",scrubtan:"#c3b78b",crop:"#88b066",grovered:"#b98162",yard:"#d6d1c5",redsoil:"#ba7a5c",pitch:"#469c60",sand:"#efdab0",basin:"#66bba6",lawn:"#8bb36d",path:"#ece5d8"},rh=[[-18,"#9db4ff",0,"#2a3d63","#1a2430",1.5,"#22365a","#0b1526","#152132",1],[-7,"#9db4ff",0,"#44598a","#2a3344",1.8,"#4c6194","#1b2d50","#22334f",1],[-3.6,"#ff9a5e",0,"#7f8ec4","#565468",1.95,"#c08c97","#405f92","#4d6493",1],[-1.2,"#ff9a5e",0,"#959fca","#756763",2,"#f0a988","#5a7bab","#8a93b5",1],[1.2,"#ff9450",3,"#a3b2d6","#8f7c6c",1.8,"#fac79f","#7ba0c8","#d8b9a6",1],[8,"#ffbd80",3.9,"#b3c8e4","#a08c74",1.75,"#fadcb8","#8fb9d6","#e6d6c1",1],[22,"#ffdfb2",4.1,"#c3d8ea","#ab9a80",1.8,"#eef0e8","#9cc7e2","#e9e8dd",1],[45,"#fff0d6",4.1,"#cbdeed","#b3a284",1.6,"#eaf1f1","#9fcae5","#e8ece4",1],[90,"#fff5e4",4,"#d0e1ee","#b6a689",1.5,"#eaf1f1","#9fcae5","#e9ede5",1]].map(i=>i.map((t,e)=>typeof t=="string"?si(t):t)),ME=si("#000");function Sy(i){let t=0;for(;t<rh.length-2&&i>rh[t+1][0];)t++;let e=rh[t],n=rh[t+1],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])));return e.map((r,a)=>typeof r=="number"?r+(n[a]-r)*s:r.clone().lerp(n[a],s))}var Ef=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},oh=class{constructor(t,{hi:e=!0,ar:n=1,aa:s=!0}={}){this.hi=e;let r=this.r=new th({canvas:t,antialias:s,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.outputColorSpace=Fn,r.toneMapping=so,r.shadowMap.enabled=!0,r.shadowMap.type=$s,r.shadowMap.autoUpdate=!1,r.info.autoReset=!1,this.scene=new Gs,this.cam=new dn(30,n,1,9e3),this.cam.layers.enable(1);let a=this.sun=new no("#fff",3);a.castShadow=!0,a.shadow.mapSize.setScalar(e?4096:2048),a.shadow.radius=1.6,a.layers.enable(2),a.layers.enable(3),this.scene.add(a,a.target),this.hemi=new Qa("#fff","#888",1.4),this.hemi.layers.enable(2),this.hemi.layers.enable(3),this.scene.add(this.hemi),this.sdir=new _o(0,1,0),this.shadow={x:0,z:0,s:0},this.dirtyShadow=!0}async load(t,e,n=""){let[s,r]=await Promise.all([fetch(t+"model.bin"+n).then(a=>a.arrayBuffer()),new Ja().loadAsync(t+"shade.webp"+n)]);return r.flipY=!1,r.colorSpace=kn,r.minFilter=Ze,r.generateMipmaps=!1,It.uShade.value=r,this.meta=e,this.b=Xm(s),this.g=new ih(this.b.hg),this.build(),this}build(){let t=this.b;It.uCol.value=yy.map(s=>si(My[s]));let e=this.meta.n;this.pd=new Uint8Array(e*4);let n=new Di(this.pd,e,1,yn);n.needsUpdate=!0,It.uPlot.value=n,this.pt=n,this.sky(),this.table(),this.ground(),this.slab(),this.tiles(),this.houses(),this.trees(),this.lamps(),this.cars(),this.labels(),this.farLand(),this.pickSetup()}sky(){let t=this.skyM=new We({side:xn,depthWrite:!1,uniforms:{uT:te(si("#9cc6e0")),uH:te(si("#e2ebec")),uG:te(si("#e2e5df")),uS:te(new _o(0,1,0)),uSC:te(si("#fff")),uN:te(0),uTime:It.uTime,uR:this.res=te(new Gt(1,1))},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`}),e=new me(new ja(4e3,48,24),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e),this.skyMesh=e}ground(){let t=this.b,e=t.gc.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=[0,0,0];for(let c=0;c<e;c++){let u=pn(t.gx[2*c]),f=Mn(t.gx[2*c+1]);n[3*c]=u,n[3*c+1]=this.g.at(u,f),n[3*c+2]=f,this.g.n(u,f,r),s.set(r,3*c)}let a=new Ee;a.setAttribute("position",new Oe(n,3)),a.setAttribute("normal",new Oe(s,3)),a.setAttribute("aC",new Oe(t.gc,1)),a.setAttribute("aP",new Oe(t.gp,1)),a.setIndex(new Oe(t.gi,1)),this.gpos=n;let o=Mi(new Un,{key:"ground",vp:"attribute float aC,aP;flat varying float vC,vP;",vb:"vC=aC;vP=aP;",fp:"flat varying float vC,vP;uniform vec3 uCol[29];",fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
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
     diffuseColor.rgb=k;ao0=aoAt(p);`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}"}),l=this.groundM=new me(a,o);l.receiveShadow=!0,l.castShadow=!0,this.scene.add(l)}slab(){let t=this.b.bd,e=t.length/2,n=this.BOT=-20,s=[],r=[],a=[],o=[];for(let h=0;h<=e;h++){let d=h%e,p=(d+1)%e,x=(d+e-1)%e,g=pn(t[2*d]),m=Mn(t[2*d+1]),b=pn(t[2*p])-pn(t[2*x]),_=Mn(t[2*p+1])-Mn(t[2*x+1]),M=Math.hypot(b,_),w=this.g.at(g,m);for(let y of[w,n])s.push(g,y,m),r.push(_/M,0,-b/M),a.push(w);if(h<e){let y=2*h;o.push(y,y+2,y+1,y+1,y+2,y+3)}}let l=0;for(let h=0;h<e;h++){let d=(h+1)%e;l+=pn(t[2*h])*Mn(t[2*d+1])-pn(t[2*d])*Mn(t[2*h+1])}if(l<0)for(let h=0;h<r.length;h++)r[h]=-r[h];let c=new Ee;c.setAttribute("position",new zt(s,3)),c.setAttribute("normal",new zt(r,3)),c.setAttribute("aT",new zt(a,1)),c.setIndex(o);let u=Mi(new Un({side:tn}),{key:"slab",vp:"attribute float aT;varying float vT;",vb:"vT=aT;",fp:"varying float vT;",fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`}),f=new me(c,u);f.castShadow=!0,f.receiveShadow=!1,this.scene.add(f),this.slabM=f}table(){let t=this.tabM=new Ka({color:"#2b3440",opacity:.26});t.depthWrite=!1;let e=new me(new xs(6e3,6e3).rotateX(-Math.PI/2),t);e.position.y=-21.5,e.receiveShadow=!1,e.renderOrder=-5,this.scene.add(e),this.tableMesh=e;let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d"),r=this.b.bd,a=r.length/2,o=512/2800;s.fillStyle="#000",s.fillRect(0,0,512,256),s.fillStyle="#fff",s.beginPath();for(let p=0;p<a;p++)s.lineTo((pn(r[2*p])+1400)*o,(Mn(r[2*p+1])+700)*o);s.fill();let l=s.getImageData(0,0,512,256),c=l.data,u=new Float32Array(512*256),f=new Float32Array(512*256);for(let p=0;p<u.length;p++)u[p]=c[4*p]/255;for(let p=0;p<3;p++){for(let g=0;g<256;g++)for(let m=0;m<512;m++){let b=0;for(let _=-9;_<=9;_++)b+=u[g*512+Math.min(511,Math.max(0,m+_))];f[g*512+m]=b/19}for(let g=0;g<256;g++)for(let m=0;m<512;m++){let b=0;for(let _=-9;_<=9;_++)b+=f[Math.min(255,Math.max(0,g+_))*512+m];u[g*512+m]=b/19}}let h=new Uint8Array(512*256*4);for(let p=0;p<u.length;p++)h[4*p]=h[4*p+1]=h[4*p+2]=u[p]*255,h[4*p+3]=255;let d=new Di(h,512,256);d.magFilter=d.minFilter=Ze,d.needsUpdate=!0,this.tabS=te(new V(0,0,.3)),t.onBeforeCompile=p=>{p.uniforms.uBoard={value:d},p.uniforms.uOff=this.tabS,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=transformed.xz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}`).replace(/gl_FragColor = vec4\( color[^;]*;/,"float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));")}}tiles(){let t=this.b,e=this.meta.plots,n=this.tid=Object.keys(e).filter(w=>e[w].st==="A"||e[w].st==="R"),s=new Map(n.map((w,y)=>[e[w].i,y]));this.tix=Object.fromEntries(n.map((w,y)=>[w,y]));let r=[],a=[],o=[],l=[],c=[],u=new Map,f=new Map,h=(w,y)=>{let v=w+"_"+y,S=u.get(v);if(S===void 0){S=r.length/3,u.set(v,S),r.push(pn(t.gx[2*w]),this.gpos[3*w+1],Mn(t.gx[2*w+1]));let C=[0,0,0];this.g.n(r[3*S],r[3*S+2],C),a.push(...C),o.push(y),l.push(t.gc[w]===4?1:0)}return S},d=w=>t.gx[2*w]*65536+t.gx[2*w+1];for(let w=0;w<t.gi.length;w+=3){let y=t.gi[w],v=s.get(t.gp[y]);if(v===void 0||t.gc[y]!==3&&t.gc[y]!==4)continue;let S=[0,1,2].map(C=>t.gi[w+C]);c.push(...S.map(C=>h(C,v)));for(let C=0;C<3;C++){let T=d(S[C]),L=d(S[(C+1)%3]),R=v+"|"+L+"|"+T;f.has(R)?f.delete(R):f.set(v+"|"+T+"|"+L,[S[C],S[(C+1)%3],v])}}for(let[w,y,v]of f.values()){let S=pn(t.gx[2*w]),C=Mn(t.gx[2*w+1]),T=pn(t.gx[2*y]),L=Mn(t.gx[2*y+1]),R=Math.hypot(T-S,L-C)||1,I=r.length/3;for(let[N,z,O]of[[S,C,1],[T,L,1],[T,L,-1],[S,C,-1]])r.push(N,this.g.at(N,z)-(O<0?.6:0),z),a.push(-(L-C)/R,0,(T-S)/R),o.push(v+(O<0?.5:0)),l.push(2);c.push(I,I+2,I+1,I,I+3,I+2)}let p=new Ee;p.setAttribute("position",new zt(r,3)),p.setAttribute("normal",new zt(a,3)),p.setAttribute("aI",new zt(o,1)),p.setAttribute("aE",new zt(l,1)),p.setIndex(c);let x=n.length;this.td=new Float32Array(x*4);let g=this.tt=new Di(this.td,x,1,yn,_n);g.needsUpdate=!0,this.tU={uTile:te(g)};let m="attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;",b="{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}",_=Mi(new Un({transparent:!0}),{key:"tile",u:this.tU,vp:m,vb:b,fp:"flat varying vec4 vS;varying float vE,vSd;",fc:"if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);",fe:"{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}"}),M=this.tileM=new me(p,_);M.receiveShadow=!0,M.castShadow=!0,M.renderOrder=2,M.frustumCulled=!1,M.customDepthMaterial=this.depth(this.tU,m.replace("flat varying vec4 vS;varying float vE;varying float vSd;",""),b.replace("vS=s_;vE=aE;","").replace("vSd=1.-lo_;",""),"tileD"),this.scene.add(M)}tileGeo(t){let e=this.b,n=this.meta.plots[t].i,s=[],r=[],a=[],o=new Map,l=[0,0,0];for(let u=0;u<e.gi.length;u+=3){let f=e.gi[u];if(e.gp[f]===n)for(let h=0;h<3;h++){let d=e.gi[u+h],p=e.gx[2*d]*65536+e.gx[2*d+1],x=o.get(p);if(x===void 0){x=s.length/3,o.set(p,x);let g=pn(e.gx[2*d]),m=Mn(e.gx[2*d+1]);s.push(g,this.g.at(g,m)+.05,m),this.g.n(g,m,l),r.push(...l)}a.push(x)}}let c=new Ee;return c.setAttribute("position",new zt(s,3)),c.setAttribute("normal",new zt(r,3)),c.setIndex(a),c}depth(t,e,n,s){let r=new Fr({side:tn});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,It,t||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n)},r.customProgramCacheKey=()=>s,r}houses(){let t=this.b,e=(u,f)=>{let h=t[u+"y"].length,d=new Float32Array(h*3);for(let x=0;x<h;x++)d[3*x]=pn(t[u+"x"][2*x]),d[3*x+1]=t[u+"y"][x]/100-20,d[3*x+2]=Mn(t[u+"x"][2*x+1]);let p=new Ee;if(p.setAttribute("position",new Oe(d,3)),p.setAttribute("normal",new Oe(t[u+"n"],3,!0)),p.setIndex(new Oe(t[u+"i"],1)),f){let x=new Float32Array(h*2);for(let m=0;m<2*h;m++)x[m]=t.hu[m]/50;p.setAttribute("aU",new Oe(x,2)),p.setAttribute("aM",new Oe(t.hm,1)),p.setAttribute("aS",new Oe(t.hs,1));let g=new Float32Array(h);for(let m=0;m<h;m++)g[m]=t.hb[m]/100-20;p.setAttribute("aB",new Oe(g,1))}return p},n="uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}",s="attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;"+n,a=Mi(new Un({side:tn}),{key:"house",vp:s,vb:"vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));",fp:"varying vec2 vU;flat varying float vM,vH;varying float vUp;",fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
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
     diffuseColor.rgb=k;`,fe:"{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}"}),o=this.houseM=new me(e("h",1),a);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.depth(null,"attribute float aB;"+n,"if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));","houseD"),this.scene.add(o);let l=Mi(new Un,{key:"fence",vp:n,vb:"if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));",fc:"diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);",fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}"}),c=this.fenceM=new me(e("w",0),l);c.castShadow=c.receiveShadow=!0,this.scene.add(c)}trees(){let t=this.b,e=t.tx.length/2,n=this.hi,s=[[],[],[]];for(let u=0;u<e;u++)s[t.tr[4*u+2]].push(u);let r=u=>{let f=[],h=[],d=[],p=[],x=(m,b)=>{let M=f.length/3;for(let w=0;w<=5;w++){let y=w/5*6.2832;for(let v of[0,b])f.push(Math.cos(y)*m*(v?.7:1),v,Math.sin(y)*m*(v?.7:1)),h.push(Math.cos(y),0,Math.sin(y)),d.push(0)}for(let w=0;w<5;w++){let y=M+2*w;p.push(y,y+1,y+2,y+1,y+3,y+2)}},g=(m,b,_,M,w,y,v,S)=>{let C=new Xa(1,v),T=C.attributes.position,L=new Map;for(let R=0;R<T.count;R++){let I=T.getX(R),N=T.getY(R),z=T.getZ(R),O=I.toFixed(3)+N.toFixed(3)+z.toFixed(3),U=L.get(O);if(U===void 0){U=f.length/3,L.set(O,U);let $=1+.13*Math.sin(I*5.1+S)*Math.cos(z*4.3+S*2)+.09*Math.sin(N*6+S);f.push(m+I*M*$,b+N*w*$,_+z*y*$);let W=Math.hypot(I/M,N/w,z/y);h.push(I/M/W,N/w/W,z/y/W),d.push(1)}p.push(U)}};if(u===0)x(.16,.42),g(0,.64,0,.96,.36,.96,n?1:0,1);else if(u===1)x(.12,.4),g(.06,.62,0,.84,.37,.84,n?1:0,3),n&&g(-.34,.5,.3,.5,.24,.5,0,5);else{let m=n?8:5,b=[[0,.06],[.62,.1],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],_=f.length/3;x(.16,.12);let M=f.length/3;for(let w=0;w<b.length;w++)for(let y=0;y<=m;y++){let v=y/m*6.2832,S=b[w][0]*(1+.08*Math.sin(y*2.4+w*1.7));f.push(Math.cos(v)*S,b[w][1],Math.sin(v)*S),h.push(Math.cos(v)*.93,.36*(w<2?-1:1),Math.sin(v)*.93),d.push(1)}for(let w=0;w<b.length-1;w++)for(let y=0;y<m;y++){let v=M+w*(m+1)+y;p.push(v,v+m+1,v+1,v+1,v+m+1,v+m+2)}}return[f,h,d,p]},a="attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}",o="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}",l="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}",c=[[".235,.285,.125",".33,.36,.19"],[".115,.225,.055",".21,.32,.085"],[".055,.135,.050",".10,.19,.065"]];this.treeMs=[],this.treeMats=[];for(let u=0;u<3;u++){let[f,h,d,p]=r(u),x=Mi(new Un,{key:"tree"+u,vp:a,vn:o,vb:l+"vK=aK;vY=position.y;vSe=iP.w;",fp:"varying float vK,vY;flat varying float vSe;",fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${c[u][0]}),vec3(${c[u][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}"}),g=this.depth(null,a.replace("varying float vK,vY;flat varying float vSe;",""),l,"treeD");this.treeMats[u]=x;let m=new Map;for(let b of s[u]){let _=Math.floor((pn(t.tx[2*b])+sh)/164);(m.get(_)||m.set(_,[]).get(_)).push(b)}for(let b of m.values()){let _=new vi;_.setAttribute("position",new zt(f,3)),_.setAttribute("normal",new zt(h,3)),_.setAttribute("aK",new zt(d,1)),_.setIndex(p);let M=new Float32Array(b.length*4),w=new Float32Array(b.length*2),y=1e9,v=-1e9,S=1e9,C=-1e9;b.forEach((L,R)=>{let I=pn(t.tx[2*L]),N=Mn(t.tx[2*L+1]);M.set([I,this.g.at(I,N),N,t.tr[4*L+3]&15|0],4*R),M[4*R+3]=t.tr[4*L+3]/16,w[2*R]=t.tr[4*L]/20,w[2*R+1]=t.tr[4*L+1]/10,y=Math.min(y,I),v=Math.max(v,I),S=Math.min(S,N),C=Math.max(C,N)}),_.setAttribute("iP",new bn(M,4)),_.setAttribute("iS",new bn(w,2)),_.instanceCount=b.length,_.boundingSphere=new ni(new _o((y+v)/2,22,(S+C)/2),Math.hypot(v-y,C-S)/2+45);let T=new me(_,x);T.castShadow=T.receiveShadow=!0,T.customDepthMaterial=g,this.scene.add(T),this.treeMs.push(T)}}}lamps(){let t=this.b,e=t.la.length,n=new vi,s=new Ga(.07,.12,6.4,5,1,!0).translate(0,3.2,0),r=new Fi(1.7,.1,.1).translate(.85,6.35,0),a=new Fi(.75,.12,.3).translate(1.6,6.28,0),o=[],l=[],c=[],u=[];[[s,0],[r,0],[a,1]].forEach(([b,_])=>{let M=o.length/3;o.push(...b.attributes.position.array),l.push(...b.attributes.normal.array);for(let w=0;w<b.attributes.position.count;w++)c.push(_);for(let w of b.index.array)u.push(w+M)}),n.setAttribute("position",new zt(o,3)),n.setAttribute("normal",new zt(l,3)),n.setAttribute("aK",new zt(c,1)),n.setIndex(u);let f=new Float32Array(e*4),h=new Float32Array(e*3);for(let b=0;b<e;b++){let _=pn(t.lx[2*b]),M=Mn(t.lx[2*b+1]),w=t.la[b]/255*6.28319;f.set([_,this.g.at(_,M),M,w],4*b),h.set([_+Math.cos(w)*1.6,f[4*b+1]+6.2,M+Math.sin(w)*1.6],3*b)}n.setAttribute("iP",new bn(f,4)),n.instanceCount=e;let d=Mi(new Un,{key:"lamp",vp:"attribute float aK;attribute vec4 iP;varying float vK;",vn:"{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",vb:"{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}",fp:"varying float vK;",fc:"diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);",fe:"totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);"}),p=new me(n,d);p.frustumCulled=!1,p.castShadow=!1,this.scene.add(p),this.lampM=p;let x=new Ee;x.setAttribute("position",new Oe(h,3));let g=new We({transparent:!0,depthWrite:!1,blending:zr,uniforms:{uLamp:It.uLamp,uPx:te(1)},vertexShader:"uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}",fragmentShader:"uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}"}),m=this.glow=new ka(x,g);m.frustumCulled=!1,m.renderOrder=6,this.scene.add(m)}carGeo(){let t=(l,c,u,f,h,d,p,x=1)=>{let g=new Fi(l,c,u),m=g.attributes.position;for(let b=0;b<m.count;b++)m.getY(b)>0&&(m.setX(b,m.getX(b)*x),m.setZ(b,m.getZ(b)*(x<1?.88:1)));return g.translate(f,h,d),g.computeVertexNormals(),[g,p]},e=[t(4.3,.72,1.8,0,.72,0,0),t(2.5,.62,1.62,-.15,1.36,0,1,.74),t(.08,.18,1.5,2.16,.82,0,2),t(.08,.18,1.5,-2.16,.86,0,3),t(.7,.62,1.86,1.35,.33,0,4),t(.7,.62,1.86,-1.35,.33,0,4)],n=[],s=[],r=[],a=[];for(let[l,c]of e){let u=n.length/3;n.push(...l.attributes.position.array),s.push(...l.attributes.normal.array);for(let f=0;f<l.attributes.position.count;f++)r.push(c);for(let f of l.index.array)a.push(f+u)}let o=new vi;return o.setAttribute("position",new zt(n,3)),o.setAttribute("normal",new zt(s,3)),o.setAttribute("aK",new zt(r,1)),o.setIndex(a),o}cars(){let t=this.b,e=t.ca.length/2,n=this.meta.routes,s=0;this.routes=n.map(b=>{let _=new Float32Array(b*2);for(let M=0;M<b;M++)_[2*M]=pn(t.rx[2*(s+M)]),_[2*M+1]=Mn(t.rx[2*(s+M)+1]);return s+=b,_});let r=this.mv=[];this.routes.forEach((b,_)=>{for(let M=0;M<(this.hi?4:3);M++)r.push({r:b,L:b.length/2-1,t:(M+.31*_)/(this.hi?4:3)%1*(b.length/2-1),v:(M%2?1:-1)*(.95+.35*((_*7+M*3)%5)/5),c:(_*3+M*5)%7})});let a=e+r.length,o=this.carGeo(),l=this.carA=new Float32Array(a*4),c=new Float32Array(a*3);for(let b=0;b<e;b++){let _=pn(t.cx[2*b]),M=Mn(t.cx[2*b+1]);l.set([_,this.g.at(_,M),M,t.ca[2*b]/255*6.28319],4*b),c.set([t.ca[2*b+1],0,0],3*b)}r.forEach((b,_)=>{c.set([b.c,1,0],3*(e+_))}),this.carN=e,this.carP=new bn(l,4),this.carP.setUsage(po),this.carB=new bn(c,3),o.setAttribute("iP",this.carP),o.setAttribute("iB",this.carB),o.instanceCount=a;let u="attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;",f="{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",h="{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}",d=Mi(new Un,{key:"car",vp:u,vn:f,vb:h+"vK=aK;vB=iB;",fp:"varying float vK;flat varying vec3 vB;",fc:"float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;",fe:"if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}"}),p=this.carM=new me(o,d);p.frustumCulled=!1,p.castShadow=!0,p.customDepthMaterial=this.depth(null,u.replace("varying float vK;flat varying vec3 vB;",""),h,"carD"),this.scene.add(p);let x=new vi;x.setAttribute("position",new zt([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3)),x.setIndex([0,2,1,0,3,2]),x.instanceCount=r.length,this.beam=new bn(new Float32Array(r.length*4),4),this.beam.setUsage(po),this.beamS=new bn(new Float32Array(r.length),1),this.beamS.setUsage(po),x.setAttribute("iP",this.beam),x.setAttribute("iZ",this.beamS);let g=new We({transparent:!0,depthWrite:!1,blending:zr,side:tn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:It.uNight},vertexShader:"attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}"}),m=this.beamM=new me(x,g);m.frustumCulled=!1,m.renderOrder=5,this.scene.add(m),this.moveCars(0)}moveCars(t){let e=this.carA,n=this.carN;this.mv.forEach((s,r)=>{s.t+=s.v*t*8.2/6,s.t>s.L-.01&&(s.t=0),s.t<0&&(s.t=s.L-.02);let a=Math.floor(s.t),o=s.t-a,l=s.r,c=l[2*a],u=l[2*a+1],f=l[2*a+2],h=l[2*a+3],d=f-c,p=h-u,x=Math.hypot(d,p)||1;d/=x,p/=x,s.v<0&&(d=-d,p=-p);let g=c+(f-c)*o-p*1.9,m=u+(h-u)*o+d*1.9,b=this.g.at(g,m),_=(this.g.at(g+d*3,m+p*3)-this.g.at(g-d*3,m-p*3))/6,M=Math.atan2(p,d);(s.a===void 0||t===0)&&(s.a=M);let w=(M-s.a+9.42478)%6.28319-3.14159;s.a+=w*Math.min(1,t*5);let y=Math.min(s.t,s.L-s.t),v=y<1.2?-60:0,S=4*(n+r);e[S]=g,e[S+1]=b+v,e[S+2]=m,e[S+3]=s.a,this.carB.array[3*(n+r)+2]=_,this.beam.array.set([g,b+v,m,s.a],4*r),this.beamS.array[r]=_}),this.carP.needsUpdate=!0,this.carB.needsUpdate=!0,this.beam.needsUpdate=!0,this.beamS.needsUpdate=!0}labels(){let t=this.meta.plots,e=this.tid,n=e.length,s=256,r=192,a=2048,o=8,l=Math.ceil(n/o),c=document.createElement("canvas");c.width=a,c.height=l*r;let u=c.getContext("2d");u.textAlign="center",u.fillStyle="#fff",e.forEach((b,_)=>{let M=_%o*s+s/2,w=Math.floor(_/o)*r;u.font='600 108px "Lexend Variable",sans-serif',u.textBaseline="alphabetic",u.fillText(b,M,w+102),u.font='400 52px "Lexend Variable",sans-serif',t[b].a&&u.fillText(t[b].a+" m\xB2",M,w+166)});let f=new bs(c);f.anisotropy=8,f.flipY=!1,f.colorSpace=kn;let h=new vi;h.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,2,1,0,3,2]);let d=new Float32Array(n*4),p=new Float32Array(n*4);e.forEach((b,_)=>{let M=t[b],[w,y]=M.c,v=6,S=(this.g.at(w+v,y)-this.g.at(w-v,y))/(2*v),C=(this.g.at(w,y+v)-this.g.at(w,y-v))/(2*v);d.set([w,this.g.at(w,y),y,Math.min(11.5,M.R*1.02)],4*_),p.set([S,C,_%o,Math.floor(_/o)],4*_)}),h.setAttribute("iP",new bn(d,4)),h.setAttribute("iS",new bn(p,4)),h.instanceCount=n;let x=this.ex=e.map(b=>{let _=t[b].r,[M,w]=t[b].c,y=0,v=1,S=0;for(let T=0;T<_.length;T+=2){let L=(T+2)%_.length,R=_[L]-_[T],I=_[L+1]-_[T+1],N=Math.hypot(R,I);N>y&&(y=N,v=R/N,S=I/N)}let C=(T,L)=>{let R=1e9;for(let I=0;I<_.length;I+=2){let N=(I+2)%_.length,z=_[I]-M,O=_[I+1]-w,U=_[N]-_[I],$=_[N+1]-_[I+1],W=T*$-L*U;if(Math.abs(W)<1e-9)continue;let K=(z*$-O*U)/W,it=(z*L-O*T)/W;K>0&&it>=0&&it<=1&&(R=Math.min(R,K))}return R>1e8?10:R};return[v,S,Math.min(C(v,S),C(-v,-S)),Math.min(C(-S,v),C(S,-v))]});h.setAttribute("iE",new bn(new Float32Array(x.flat()),4));let g=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:te(f),uAz:It.uAz,uLab:It.uLab,uArea:It.uArea,uTile:this.tU.uTile,uGrid:te(new Gt(1/o,1/l)),uNight:It.uNight,uSel:this.selU=te(new Gt(-1,1)),uK:this.selK=te(0),uUp:this.upU=te(.35),uNear:It.uNear,uTall:It.uTall,...ah()},vertexShader:`attribute vec4 iP,iS,iE;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK,uUp,uNear,uTall;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.)*mix(1.,.87,uArea);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);{float c_=abs(dot(uAz.yx,iE.xy)),s_=abs(uAz.y*iE.y-uAz.x*iE.x);o.y*=clamp(min(iE.z/max(c_,.001),iE.w/max(s_,.001))*mix(.94,.80,uArea)/(.75*max(z,.01)),1.,uTall);}vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+uUp,iP.z+w.y);{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}`,fragmentShader:jr+"uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a)*seen();if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}"}),m=this.labM=new me(h,g);m.frustumCulled=!1,m.renderOrder=4,m.layers.set(1),m.layers.enable(2),this.scene.add(m)}relabel(t){let e=this.meta.plots,n=this.labM.geometry,s=n.attributes.iP,r=n.attributes.iS;this.tid.forEach((a,o)=>{let[l,c]=e[a].c,u=6,f=Math.min(11.5,e[a].R*1.02),h=t&&t[a];h&&h.length>2&&(l=h[2],c=h[3],f*=h[4]),t&&(!h||h[0]<.1)&&(f=0),s.setXYZW(o,l,this.g.at(l,c),c,f);{let p=this.ex[o],x=n.attributes.iE,g=h&&h.length>2?e[a].R*h[4]:0;x.setXYZW(o,p[0],p[1],g||p[2],g||p[3]),x.needsUpdate=!0}let d=p=>Math.max(-.4,Math.min(.4,p));r.setX(o,d((this.g.at(l+u,c)-this.g.at(l-u,c))/(2*u))),r.setY(o,d((this.g.at(l,c+u)-this.g.at(l,c-u))/(2*u)))}),s.needsUpdate=r.needsUpdate=!0}drawn(t){for(let e of[this.groundM,this.slabM,this.tableMesh,this.tileM,this.houseM,this.fenceM,this.lampM,this.glow,this.carM,this.beamM,this.compG,this.farM,...this.treeMs])e&&(t||e!==this.farM)&&(e.visible=t);t&&this.farM&&(this.farM.visible=!1),this.isDrawn=t,this.dirtyShadow=!0}pickSetup(){let t=this.pickG=new Rn;t.visible=!1,this.scene.add(t);let e=this.pU={uK:te(0),uC:te(si("#ffffff")),uNight:It.uNight,uH:te(7),uTime:It.uTime,uNear:It.uNear,...ah()};this.lineMat=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:e,vertexShader:"uniform float uNear;void main(){vec3 p=position;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:jr+"uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK*mix(.34,1.,seen()));}"}),this.curMat=new We({transparent:!0,depthWrite:!1,side:tn,uniforms:e,vertexShader:"attribute float aT;varying float t;uniform float uH,uK,uNear;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:jr+"uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight)*seen());}"});let n=this.dimC=document.createElement("canvas");n.width=1024,n.height=512,this.dimT=new bs(n),this.dimT.flipY=!1,this.dimT.anisotropy=8,this.dimT.colorSpace=kn,this.dimMat=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...e,uT:te(this.dimT),uAz:It.uAz},vertexShader:"attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;uniform float uNear;varying vec2 q;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:jr+"uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK*seen());}"})}pick(t){let e=this.pickG;for(let _ of[...e.children])e.remove(_),_.geometry.dispose();if(e.visible=!!t,this.selU.value.x=-1,!t)return;let n=this.meta.plots[t],s=n.r,r=s.length/2,a=this.g,o=[],l=[],c=[],u=[],f=[],h=0;for(let _=0;_<r;_++){let M=(_+1)%r;h+=s[2*_]*s[2*M+1]-s[2*M]*s[2*_+1]}let d=h>0?1:-1;for(let _=0;_<r;_++){let M=(_+1)%r,w=s[2*_],y=s[2*_+1],v=s[2*M],S=s[2*M+1],C=Math.hypot(v-w,S-y),T=Math.max(1,Math.round(C/3)),L=-(S-y)/C*d,R=(v-w)/C*d;for(let I=0;I<T;I++){let N=I/T,z=(I+1)/T,O=[[w+(v-w)*N,y+(S-y)*N],[w+(v-w)*z,y+(S-y)*z]],U=o.length/3,$=c.length/3;for(let W of O){let K=a.at(W[0],W[1]);o.push(W[0]-L*.15,K+.22,W[1]-R*.15,W[0]+L*.42,K+.22,W[1]+R*.42),c.push(W[0],K,W[1],W[0],K,W[1]),u.push(0,1)}l.push(U,U+1,U+2,U+1,U+3,U+2),f.push($,$+1,$+2,$+1,$+3,$+2)}}let p=new Ee;p.setAttribute("position",new zt(o,3)),p.setIndex(d>0?l:l.reverse()),this.lineMat.side=tn;let x=new me(p,this.lineMat);x.renderOrder=5;let g=new Ee;g.setAttribute("position",new zt(c,3)),g.setAttribute("aT",new zt(u,1)),g.setIndex(f);let m=new me(g,this.curMat);m.renderOrder=7,It.uNear.value>0?this.tid.includes(t)?(p.dispose(),g.dispose()):(e.add(x),g.dispose()):e.add(x,m);{let _=Math.min(11.5,n.R*1.02);this.selU.value.set(this.tid.indexOf(t),Math.min(1,Math.max(.6,(n.R-4.2)/(_*.84)))),this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;let b=n.s||[];if(b.length){let _=this.dimC.getContext("2d");_.clearRect(0,0,1024,512),_.textAlign="center",_.textBaseline="middle",_.font='600 62px "Lexend Variable",sans-serif';let M=[],w=[],y=[],v=[],S=[],C=[],T=4,L=128,R=256;b.slice(0,16).forEach((z,O)=>{let U=(z[1]?"":"\u2248")+(z[1]?String(z[0]):z[0].toFixed(1)),$=O%T*R,W=Math.floor(O/T)*L;_.lineWidth=16,_.lineJoin="round",_.strokeStyle="rgba(6,40,24,.78)",_.strokeText(U,$+R/2,W+L/2+4),_.fillStyle="#fff",_.fillText(U,$+R/2,W+L/2+4);let K=Math.cos(z[4]),it=Math.sin(z[4]),ct=-it,pt=K,J=z[2]+ct*2,ft=z[3]+pt*2,Et=!1;for(let he=0,Kt=r-1;he<r;Kt=he++){let st=s[2*he],ot=s[2*he+1],gt=s[2*Kt],_t=s[2*Kt+1];ot>ft!=_t>ft&&J<(gt-st)*(ft-ot)/(_t-ot)+st&&(Et=!Et)}Et||(ct=-ct,pt=-pt);let Dt=Math.hypot(z[7]-z[5],z[8]-z[6]),dt=Math.min(3.7,Math.max(1.5,Dt*.42)),qt=dt*.5+.75,De=z[2]+ct*qt,kt=z[3]+pt*qt,ce=M.length/3;for(let[he,Kt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){M.push(De,a.at(De,kt),kt);let st=1.5,ot=(a.at(De+st,kt)-a.at(De-st,kt))/(2*st),gt=(a.at(De,kt+st)-a.at(De,kt-st))/(2*st);w.push(K,it),y.push(he*dt,Kt*dt*.5),v.push(($+(he+1)/2*R)/1024,(W+(Kt+1)/2*L)/512),S.push(.45+Math.abs(ot)*dt*.6+Math.abs(gt)*dt*.6)}C.push(ce,ce+2,ce+1,ce,ce+3,ce+2)}),this.dimT.needsUpdate=!0;let I=new Ee;I.setAttribute("position",new zt(M,3)),I.setAttribute("aD",new zt(w,2)),I.setAttribute("aQ",new zt(y,2)),I.setAttribute("aUV",new zt(v,2)),I.setAttribute("aY",new zt(S,1)),I.setIndex(C),this.dimMat.side=tn;let N=this.dimM=new me(I,this.dimMat);N.renderOrder=8,N.frustumCulled=!1,e.add(N)}else this.dimM=null;for(let _ of e.children)_.layers.set(1),_.layers.enable(2)}compass(t){let e=this.compG||(this.compG=new Rn);for(let l of[...e.children])e.remove(l),l.geometry.dispose();this.scene.add(e);let n=905,s=-20.6,r=[];for(let l=0;l<240;l++){let c=l/240*6.28319,u=(l+1)/240*6.28319;r.push(Math.cos(c)*n,s,Math.sin(c)*n,Math.cos(u)*n,s,Math.sin(u)*n)}for(let l=0;l<72;l++){let c=Es(l*5,0),u=l%18===0?0:l%3===0?26:13;u&&r.push(c[0]*n,s,c[2]*n,c[0]*(n+u),s,c[2]*(n+u))}let a=new Ee;a.setAttribute("position",new zt(r,3)),this.compL=this.compL||new Ws({transparent:!0,opacity:.3,depthWrite:!1});let o=new Ua(a,this.compL);o.renderOrder=-4,e.add(o),t.forEach((l,c)=>{let u=document.createElement("canvas");u.width=u.height=128;let f=u.getContext("2d");f.font="500 "+(l.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillStyle="#fff",f.fillText(l,64,70);let h=new bs(u),d=new We({transparent:!0,depthWrite:!1,uniforms:{uT:te(h),uAz:It.uAz,uC:this.compC||(this.compC=te(si("#123")))},vertexShader:"uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}",fragmentShader:`uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);
#include <colorspace_fragment>
}`}),p=new me(new xs(2,2),d),x=Es(c*90,0);p.position.set(x[0]*(n+44),s,x[2]*(n+44)),p.frustumCulled=!1,p.renderOrder=-4,d.side=tn,e.add(p)})}path(t,e,n,s){if(!this.pathL){this.pathL=new Dr(new Ee,new Ws({color:"#e8a13a",transparent:!0,opacity:0,depthWrite:!1})),this.pathL.renderOrder=9,this.pathL.frustumCulled=!1,this.scene.add(this.pathL);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.28,"rgba(255,236,190,1)"),c.addColorStop(.34,"rgba(255,205,120,.55)"),c.addColorStop(1,"rgba(255,190,90,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),this.sunS=new Fa(new Lr({map:new bs(o),transparent:!0,depthWrite:!1,opacity:0})),this.sunS.scale.setScalar(120),this.sunS.renderOrder=10,this.scene.add(this.sunS)}let r=[],a=620;for(let o=4;o<=21;o+=.2){let l=Gi(t,e,n,o);if(l.alt<-1)continue;let c=Es(l.az,l.alt);r.push(c[0]*a,20+c[1]*a,c[2]*a)}this.pathL.geometry.setAttribute("position",new zt(r,3)),this.pathL.geometry.attributes.position.needsUpdate=!0}sunMark(t){if(!this.pathL)return;let e=Es(this.saz,this.alt),n=620;this.sunS.position.set(e[0]*n,20+e[1]*n,e[2]*n),this.sunS.material.opacity=this.alt>-1?t:0,this.pathL.material.opacity=t*.75}farLand(){let t=this.b.fg,e=141,n=111,s=[],r=[];for(let h=0;h<n;h++)for(let d=0;d<e;d++){let p=-1400+20*d,x=-1100+20*h;s.push(p,t[h*e+d]/10-.9,x)}let a=(h,d)=>h>-770&&h<770&&d>-250&&d<250;for(let h=0;h<n-1;h++)for(let d=0;d<e-1;d++){let p=h*e+d;r.push(p,p+e,p+1,p+1,p+e,p+e+1)}let o=new Ee;o.setAttribute("position",new zt(s,3)),o.setIndex(r),o.computeVertexNormals();let l=this.b.bd,c=l.length/2,u=Mi(new Un,{key:"far",fc:"vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;"}),f=this.farM=new me(o,u);f.visible=!1,f.receiveShadow=!0,this.scene.add(f)}setSun(t,e,n,s){let r=Gi(t,e,n,s),a=r.alt,o=Sy(a);this.alt=a,this.saz=r.az,Es(r.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);let l=this._d,c=this.night=Ef(3.5,-6,a),u=o[2],f=o[1];if(a<-3.2&&(Es(232,48,l),u=.85*Ef(-3.2,-8,a),f=si("#9fb8ff")),this.sdir.set(...l),this.sun.color.copy(f),this.compL){let d=c>.5?"#ffffff":"#163528";this.compL.color.set(d),this.compC.value.set(d)}this.sun.intensity=u,this.hemi.color.copy(o[3]),this.hemi.groundColor.copy(o[4]),this.hemi.intensity=o[5]*1.12;let h=this.skyM.uniforms;h.uH.value.copy(o[6]),h.uT.value.copy(o[7]),h.uG.value.copy(o[8]),Es(r.az,a,l),h.uS.value.set(...l),h.uSC.value.copy(o[1]),h.uN.value=c,It.uNight.value=c,It.uWin.value=c*(s>=17||s<1?1:s<5.5?.18:.5),It.uLamp.value=Ef(1.5,-4.5,a),It.uSky.value.copy(o[7]).lerp(o[6],.5),It.uFogC.value.copy(o[6]),It.uCloud.value=a>2?1:0;{let d=Math.min(230,62/Math.max(.16,this.sdir.y)),p=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/p*d,-this.sdir.z/p*d,a>0?.3:.16)}return this.r.toneMappingExposure=o[9],this.dirtyShadow=!0,r}fitShadow(t,e,n){let s=Math.min(860,Math.max(70,n*.62)),r=this.shadow,a=r.s;(!a||s>a*.98||s<a*.52)&&(a=Math.min(860,s*1.35),r.s=0);let o=a>=850;if(r.s&&!this.dirtyShadow&&!o&&Math.max(Math.abs(t-r.x),Math.abs(e-r.z))<a*.3||r.s&&o&&!this.dirtyShadow)return!1;r.s=a,r.x=o?0:t,r.z=o?0:e;let l=this.sun.shadow.camera,c=1500;l.left=-a,l.right=a,l.top=a*(o?.52:1),l.bottom=-a*(o?.52:1),l.near=10,l.far=c*2,l.updateProjectionMatrix();let u=this.g.at(r.x,r.z);if(this.sun.target.position.set(r.x,o?20:u,r.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,c),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),o){l.up.set(this.sdir.x*0+0,0,1);let f=new _o(1,0,0);l.up.crossVectors(this.sdir,f).normalize(),l.up.y<0&&Math.abs(l.up.z)<.1&&l.up.negate()}else l.up.set(0,1,.001);return this.sun.shadow.normalBias=o?1.1:a>200?.55:.22,this.sun.shadow.bias=o?-7e-4:-4e-4,this.r.shadowMap.needsUpdate=!0,this.dirtyShadow=!1,!0}resize(t,e,n){It.uPx.value=n,this.res.value.set(t*n,e*n),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.glow.material.uniforms.uPx.value=e*n*1.1}render(){let t=this.r,e=this.cam,n=this.air;if(t.info.reset(),!n||!n.ready)return t.render(this.scene,e);let s=t.getPixelRatio(),r=It.uNight.value,a=e.layers.mask,o=this.film?this.film():null;t.setRenderTarget(null),t.autoClear=!1,t.clear(!0,!0,!0),(!o||o.k<1)&&n.draw(e,this.w*s,this.h*s),o&&this.paint(o),It.uNight.value=0,e.layers.set(2),e.layers.enable(4),this.house3&&e.layers.enable(3),t.render(this.scene,e),e.layers.mask=a,t.autoClear=!0,It.uNight.value=r}};var{PI:ri,sin:qe,cos:Ke,min:In,max:Ae,hypot:mn,exp:Vi,log:Yn,abs:Re}=Math,Ce=(i,t,e)=>i<t?t:i>e?e:i,Km=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Ym=i=>1-(1-i)**3,yo=i=>(i=(i+ri)%(2*ri),i<0?i+ri:i-ri),lh=class{constructor(t,e,n){this.W=t,this.el=e,this.on=n,this.s={x:0,z:10,D:1900,a:0,p:.7,f:30},this.in={l:0,r:0,t:0,b:0},this.ins={...this.in},this.v={x:0,z:0,a:0,p:0},this.k=0,this.st=null,this.home=null,this.tw=null,this.pt=new Map,this.ray=new io,this.idle=0,this.spin=!1,this.q0=new Cn,this.q1=new Cn,this.p1=new V,this.m=new Me,this.air=!1,this.o={...this.s,h:0},this.vc=new dn(30,1,1,9e3),this.bind()}low(t){let e=[[60,.36],[110,.42],[220,.5],[480,.6],[1e3,.68],[2400,.74]],n=Yn(Ce(t,60,2400));for(let s=1;s<e.length;s++)if(t<=e[s][0]||s===e.length-1){let r=Yn(e[s-1][0]),a=Yn(e[s][0]);return e[s-1][1]+(e[s][1]-e[s-1][1])*Ce((n-r)/(a-r),0,1)}}setReach(t){if(!t)return;let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<n.length;s++)n[s]=e.charCodeAt(s);this.rq={...t,d:n,k:Yn(t.hi/t.lo)/255}}reach(t,e,n){let s=this.rq,r=this.minD||0;if(!s)return r;let a=Ce((t-s.x0)/s.s,0,s.w-1.001),o=Ce((e-s.z0)/s.s,0,s.h-1.001),l=(n/(2*ri)*s.n%s.n+s.n)%s.n,c=a|0,u=o|0,f=l|0,h=a-c,d=o-u,p=l-f,x=0;for(let g=0;g<8;g++)x+=(g&1?h:1-h)*(g&2?d:1-d)*(g&4?p:1-p)*s.d[((u+(g>>1&1))*s.w+c+(g&1))*s.n+(f+(g>>2))%s.n];return Ae(r,s.lo*Vi(x*s.k)*Ce(this.W.h/2/Math.tan((this.home?this.home.f:42)*ri/360)/990,.85,1.35))}hold(){let t=this.s,e=Ce(Ae(t.w||t.D,this.reach(t.x,t.z,t.a)),this.minD||60,this.maxD||2600);Re(e-t.D)>.01&&(t.p+=(this.low(e)-this.low(t.D))*.9,t.D=e)}side(t,e,n,s=1){let r=n,a=1e9;for(let o=-s;o<=s+.001;o+=s/12){let l=Yn(this.reach(t,e,n+o))+.22*Re(o);l<a&&(a=l,r=n+o)}return r}place(t,e,n){let s=this.W,r=s.g,a=r.at(e.x,e.z)+(e.h||0);t.aspect=s.w/s.h,t.position.set(e.x+e.D*Ke(e.p)*qe(e.a),a+e.D*qe(e.p),e.z+e.D*Ke(e.p)*Ke(e.a));let o=r.at(Ce(t.position.x,-800,800),Ce(t.position.z,-300,300))+22;t.position.y<o&&(t.position.y=o),t.up.set(0,1,0),t.lookAt(e.x,a,e.z),t.fov=e.f,t.near=2,t.far=9e3,n=n||this.ins;let l=(n.r-n.l)/2,c=(n.b-n.t)/2;return l||c?t.setViewOffset(s.w,s.h,l,c,s.w,s.h):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(),t}snap(){this.s.w=this.s.D,this.ha=NaN,Object.assign(this.o,{h:0},this.s),this.apply()}now(){let t=this.W.cam,e=t.projectionMatrix.elements;return this.from(t.position,t.quaternion,e[5]*this.W.h/2,(1-e[8])*this.W.w/2,(1+e[9])*this.W.h/2)}from(t,e,n,s,r){let a=this.W,o=this.ins,l=a.w/2-(o.r-o.l)/2,c=a.h/2-(o.b-o.t)/2,u=new V((l-s)/n,(r-c)/n,-1).normalize().applyQuaternion(e),f=a.g,h=20;for(;h<420&&t.y+u.y*h>f.at(t.x+u.x*h,t.z+u.z*h);)h+=1.5;let d=t.x+u.x*h,p=t.z+u.z*h;return{x:d,z:p,h:t.y+u.y*h-f.at(d,p),D:h,a:Math.atan2(-u.x,-u.z),p:Math.asin(Ce(-u.y,-1,1)),f:2*Math.atan(a.h/2/n)*180/ri}}limits(){let t=this.s;if(this.air){(t.x!==this.hx||t.z!==this.hz||t.a!==this.ha||t.w!==this.hw)&&(this.hold(),this.hx=t.x,this.hz=t.z,this.ha=t.a,this.hw=t.w),t.p=Ce(t.p,In(.2,this.p0??.2),1.32),t.x=Ce(t.x,-700,700),t.z=Ce(t.z,-262,272);return}t.D=Ce(t.D,this.minD||46,this.maxD||3400),t.p=Ce(t.p,.16,1.5),t.x=Ce(t.x,-780,780),t.z=Ce(t.z,-270,280)}fit(t,e,n,s,r=14){let a=this.W,o=a.w,l=a.h,c=Ae(160,o-this.in.l-this.in.r),u=Ae(160,l-this.in.t-this.in.b),f=new dn(n,o/l,1,9e3),h=new V,d=0,p=0,x=1;for(let b of s)d+=b[0]/s.length,p+=b[2]/s.length;for(let b of s)x=Ae(x,mn(b[0]-d,b[2]-p));let g=x/Math.tan(n*ri/360)*1.5*Ae(1,l/o),m=(b,_,M)=>{let w=a.g.at(b,_);f.position.set(b+M*Ke(e)*qe(t),w+M*qe(e),_+M*Ke(e)*Ke(t)),f.lookAt(b,w,_),f.updateMatrixWorld(),f.updateProjectionMatrix();let y=9,v=-9,S=9,C=-9;for(let T of s)h.set(T[0],T[1],T[2]).project(f),y=In(y,h.x),v=Ae(v,h.x),S=In(S,h.y),C=Ae(C,h.y);return[y,v,S,C]};for(let b=0;b<r;b++){let _=m(d,p,g),M=(_[1]-_[0])*o/2/c,w=(_[3]-_[2])*l/2/u,y=(_[0]+_[1])/2,v=(_[2]+_[3])/2;g*=Ce(Ae(M,w)**.9,.62,1.6);let S=g*Math.tan(n*ri/360),C=y*S*o/l,T=v*S/Ae(.35,qe(e));d+=C*Ke(t)-T*qe(t),p+=-C*qe(t)-T*Ke(t)}return{x:d,z:p,D:g,a:t,p:e,f:n}}whole(t){let e=this.W.b.bd,n=e.length/2,s=[];for(let r=0;r<n;r+=6){let a=e[2*r]/39.9-820,o=e[2*r+1]/39.9-320;s.push([a,this.W.g.at(a,o)+4,o],[a,-20,o])}return this.fit(t,this.home.p,this.home.f,s,14)}setHome(){let t=this.W.b.bd,e=t.length/2,n=[];if(this.pts)for(let[c,u]of this.pts)n.push([c,this.W.g.at(c,u),u]);else for(let c=0;c<e;c+=6){let u=t[2*c]/39.9-820,f=t[2*c+1]/39.9-320;n.push([u,this.W.g.at(u,f)+4,f],[u,-20,f])}let s=this.W.w-this.in.l-this.in.r,r=this.W.h-this.in.t-this.in.b,a=s/r;this.port=a<1.02;let o=this.air?{r:[1.15,1.95],p:this.port?.6:.46,f:this.port?48:42}:this.pts&&a>.8&&a<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.1],p:.74,f:30},l=null;for(let c=o.r[0];c<=o.r[1]+.001;c+=.055){let u=this.fit(c,o.p,o.f,n,7);u.c=u.D*(this.cost?this.cost(u):1),(!l||u.c<l.c)&&(l=u)}return this.home=this.fit(l.a,o.p,o.f,n,16),this.maxD=this.home.D*(this.air?1.12:1.35),this.home}busy(){return!!this.tw}fly(t,{ms:e=1500,flat:n=!1,then:s,run:r=!1,free:a=!1}={}){if(this.minD&&!this.air&&t.D<this.minD&&(t={...t,D:this.minD}),this.away&&this.away(t,{ms:e,then:s}))return;let o=this.air?{...this.o}:{...this.s},l={...this.s,h:0,...t};l.a=o.a+yo(l.a-o.a),this.air&&(Object.assign(this.s,o),!r&&!a&&(l.D=Ce(Ae(l.D,this.reach(l.x,l.z,l.a)),this.minD||60,this.maxD||2600)),this.s.w=l.w=l.D),o.h=o.h||0;let c=mn(l.x-o.x,l.z-o.z),u=n?0:Ce(Yn(1+c/(.9*Ae(o.D,l.D)))*.55,0,.5);if(this.v={x:0,z:0,a:0,p:0},this.on.still||e<=0){Object.assign(this.s,l),this.ha=NaN,this.air?this.snap():this.apply(),this.on.move(),s&&s();return}this.tw={f:o,t:l,lift:u,t0:0,ms:e,then:s,run:r},this.on.wake()}stand(t,e,n,s,r=2200){this.st={x:t,z:e,e:n,a:s,p:-.03,f:64,te:n},this.kt=1,this.kms=this.on.still?0:r,this.on.wake()}leave(t=1500){this.kt=0,this.kms=this.on.still?0:t,this.on.wake()}step(t){let e=!1,n=this.s,s=this.v;for(let r in this.in){let a=this.in[r]-this.ins[r];Re(a)>.4?(this.ins[r]+=this.on.still?a:a*(1-Vi(-t*9)),e=!0):this.ins[r]=this.in[r]}if(this.tw){let r=this.tw;r.t0+=t*1e3;let a=In(1,r.t0/r.ms),o=r.run?Ym(a):Km(a);for(let l of["x","z","a","p","f","h"])n[l]=r.f[l]+(r.t[l]-r.f[l])*o;n.D=Vi(Yn(r.f.D)+(Yn(r.t.D)-Yn(r.f.D))*o+r.lift*qe(ri*o)),e=!0,a>=1&&(this.tw=null,n.w=r.t.D,r.then&&r.then())}else if(!this.pt.size)if(this.air)if(mn(s.x,s.z)>.4||Re(s.a)>.003||Re(s.p)>.003){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Vi(-t*2.9);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still?(this.sv=In(1,(this.sv||0)+t/1.6),n.a+=t*.055*this.sv*(this.spin===!0?1:this.spin),this.limits(),e=!0):this.sv=0;else if(mn(s.x,s.z)>.4||Re(s.a)>.002||Re(s.p)>.002){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Vi(-t*4.2);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(n.a+=t*.035,e=!0);if(this.kt!==void 0&&this.k!==this.kt&&(this.k=this.kms?Ce(this.k+(this.kt>this.k?1:-1)*t*1e3/this.kms,0,1):this.kt,e=!0,this.k===0&&(this.st=null),this.on.stand(this.k)),this.st&&Re(this.st.te-this.st.e)>.01&&(this.st.e+=(this.st.te-this.st.e)*(1-Vi(-t*3.5)),e=!0),this.air&&!this.ext){let r=this.o;if(this.tw||this.on.still)Object.assign(r,{h:0},n);else{let a=1-Vi(-t*(this.pt.size?24:this.spin?30:10)),o=u=>{let f=(n[u]||0)-(r[u]||0);return r[u]=(r[u]||0)+f*a,Re(f)},l=Re(Yn(n.D/r.D));r.D=Vi(Yn(r.D)+(Yn(n.D)-Yn(r.D))*a),Ae(o("x")/r.D,o("z")/r.D,o("h")/r.D,o("a"),o("p"),o("f")*.02,l)>2e-5?e=!0:Object.assign(r,{h:0},n)}}return e&&this.apply(),e}apply(){let t=this.W,e=t.cam,n=this.s,s=t.g,r=s.at(n.x,n.z);if(e.aspect=t.w/t.h,this.ext){this.ext(e),this.on.move();return}if(this.air){let d=this.o;this.place(e,d),It.uAz.value.set(Ke(d.a),qe(d.a)),It.uCam.value.copy(e.position);let p=Ce(e.position.x,-820,820),x=Ce(e.position.z,-320,320);It.uTall.value=Ce(.62/Ae(.2,qe(d.p)),1,1.75),this.on.move();return}e.position.set(n.x+n.D*Ke(n.p)*qe(n.a),r+n.D*qe(n.p),n.z+n.D*Ke(n.p)*Ke(n.a));let a=s.at(Ce(e.position.x,-800,800),Ce(e.position.z,-300,300))+5;e.position.y<a&&(e.position.y=a),e.up.set(0,1,0),e.lookAt(n.x,r,n.z);let o=n.f,l=Ae(.6,n.D*.02),c=n.a;if(this.k>0&&this.st){let d=this.st,p=Km(this.k);this.p1.set(d.x,s.at(d.x,d.z)+d.e,d.z),this.q0.copy(e.quaternion),this.m.lookAt(new V(0,0,0),new V(-qe(d.a)*Ke(d.p),qe(d.p),-Ke(d.a)*Ke(d.p)),e.up),this.q1.setFromRotationMatrix(this.m),e.position.lerp(this.p1,Ym(p)),e.quaternion.copy(this.q0).slerp(this.q1,p),o=n.f+(d.f-n.f)*p,l=l+(.12-l)*p,c=p>.5?d.a:n.a}e.fov=o,e.near=l,e.far=9e3;let u=this.ins,f=(u.r-u.l)/2*(1-this.k),h=(u.b-u.t)/2*(1-this.k*.5);f||h?e.setViewOffset(t.w,t.h,f,h,t.w,t.h):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),It.uAz.value.set(Ke(c),qe(c)),It.uCam.value.copy(e.position),t.skyMesh.position.copy(e.position),this.k>.55&&this.st?t.fitShadow(this.st.x,this.st.z,190):t.fitShadow(n.x,n.z,n.D),this.on.move()}rayAt(t,e){return this.ray.setFromCamera(new Gt(t/this.W.w*2-1,1-e/this.W.h*2),this.W.cam),this.ray.ray}plane(t,e,n){let s=this.rayAt(t,e),r=(n-s.origin.y)/s.direction.y;return!(r>0)||r>7e3?null:[s.origin.x+s.direction.x*r,s.origin.z+s.direction.z*r]}hit(t,e){let n=this.rayAt(t,e),s=n.origin,r=n.direction,a=this.W.g,o=u=>s.y+r.y*u-a.at(s.x+r.x*u,s.z+r.z*u),l=Ae(0,r.y<0?(62-s.y)/r.y:0),c=Ae(3,this.s.D*.008);o(l)<0&&(l=0);for(let u=0;u<900;u++){let f=l+c;if(o(f)<0){let h=l,d=f;for(let g=0;g<14;g++){let m=(h+d)/2;o(m)<0?d=m:h=m}let p=s.x+r.x*d,x=s.z+r.z*d;return Re(p)>812||Re(x)>312?null:[p,x]}if(l=f,s.y+r.y*l<-40)return null}return null}zoomAir(t,e,n){let s=this.s,r=this.vc,a=s.D,o=this.W.g.at(s.x,s.z);this.place(r,s);let l=this.on_(r,t,e,o);s.w=s.D=Ce(n<1?Ae(a*n,In(a,this.reach(s.x,s.z,s.a))):a*n,this.minD||60,this.maxD||2600),s.p+=(this.low(s.D)-this.low(a))*.9,s.h=(s.h||0)*In(1,n),s.f!==this.home.f&&n>1&&(s.f+=(this.home.f-s.f)*.12),this.limits(),this.place(r,s);let c=this.on_(r,t,e,o);if(l&&c){let u=l[0]-c[0],f=l[1]-c[1],h=mn(u,f),d=Re(a-s.D)*1.6+1;h>d&&(u*=d/h,f*=d/h),s.x+=u,s.z+=f,this.limits()}}on_(t,e,n,s){this.ray.setFromCamera(new Gt(e/this.W.w*2-1,1-n/this.W.h*2),t);let r=this.ray.ray;if(r.direction.y>-.05)return null;let a=(s-r.origin.y)/r.direction.y;return a>0&&a<5e3?[r.origin.x+r.direction.x*a,r.origin.z+r.direction.z*a]:null}gain(t){let e=this.s,n=this.ins,s=this.W.h,r=s/2/Math.tan(e.f*ri/360),a=Math.atan((t-s/2+(n.b-n.t)/2)/r),o=Ae(.13,e.p+a);return In(e.D*qe(e.p)/qe(o)**2*Ke(a)**2/r,2.6*e.D/s)}zoomAt(t,e,n){if(this.air)return this.zoomAir(t,e,n);let s=this.s,r=this.W.g.at(s.x,s.z),a=this.plane(t,e,r);if(this.minD&&n<1&&s.D*n<this.minD){if(this.over=(this.over||1)*In(1,s.D*n/this.minD),this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(t,e)))return}else this.over=1;s.D*=n,this.limits(),this.apply();let o=this.plane(t,e,r);if(a&&o){let l=Ce(1.6-s.p,.4,1);s.x+=(a[0]-o[0])*l,s.z+=(a[1]-o[1])*l,this.limits(),this.apply()}}turning(){return this.s.D>this.home.D*.62}bind(){let t=this.el,e=this.pt,n=h=>{let d=t.getBoundingClientRect();return[h.clientX-d.left,h.clientY-d.top]},s=null,r=0,a=0,o=0,l=null,c=()=>{let h=[...e.values()];if(this.v={x:0,z:0,a:0,p:0},h.length===1){let[d,p]=h[0].c,x=this.s;s={n:1,x:d,y:p,x0:d,y0:p,s:{...x},turn:h[0].b===2||h[0].b===1||h[0].sh||!this.air&&this.turning(),y0g:this.W.g.at(x.x,x.z),t:performance.now()},s.g=this.plane(d,p,s.y0g)}else if(h.length>1){let[d,p]=[h[0].c,h[1].c];s={n:2,d:mn(d[0]-p[0],d[1]-p[1]),r:Math.atan2(p[1]-d[1],p[0]-d[0]),mx:(d[0]+p[0])/2,my:(d[1]+p[1])/2,mode:0,mx0:(d[0]+p[0])/2,my0:(d[1]+p[1])/2,d0:mn(d[0]-p[0],d[1]-p[1]),r0:Math.atan2(p[1]-d[1],p[0]-d[0])}}},u=(h,d,p)=>{let x=this.s,g=this.v;if(s.n===1){if(l&&l.ok)return;if(this.ext){if(!this.on.grab||!this.on.grab())return;s.x=h[0],s.y=h[1],s.t=d;return}let m=h[0]-s.x,b=h[1]-s.y,_=Ae(8,d-s.t)/1e3;s.t=d,s.x=h[0],s.y=h[1];let M=(p.pointerType==="touch"?2.1:1.9)/Ae(380,In(this.W.w,1e3));if(s.turn){let S=1.5/Ae(500,this.W.h);x.a-=m*M,x.p+=b*S,g.a=g.a*.5-.5*m*M/_,g.p=g.p*.5+.5*b*S/_,g.x=g.z=0,this.limits(),this.on.wake();return}if(s.sx=(s.sx||0)+m,s.sy=(s.sy||0)+b,s.ax)s.ax==="x"?(Re(s.sy)>70?s.ax="b":b=0,Re(m)>Re(s.sy)*.02&&(s.sy*=.97)):s.ax==="y"&&(Re(s.sx)>60?s.ax="b":m=0,s.sx*=.97);else{let S=Re(s.sx),C=Re(s.sy);if(Ae(S,C)<5)return;s.ax=S>1.4*C?"x":C>1.4*S?"y":"b",this.on.moved&&this.on.moved(),m=s.sx,b=s.sy,s.sx=s.sy=0}let w=b*(this.gain(h[1])+this.gain(h[1]-b))/2,y=-qe(x.a),v=-Ke(x.a);x.a-=m*M,x.x+=y*w,x.z+=v*w,x.h=(x.h||0)*Vi(-Re(b)*.01),g.a=g.a*.5-.5*m*M/_,g.x=g.x*.5+.5*y*w/_,g.z=g.z*.5+.5*v*w/_,g.p=0,this.limits()}else{if(this.ext&&(!this.on.grab||!this.on.grab()))return;let m=[...e.values()];if(m.length<2)return;let b=m[0].c,_=m[1].c,M=mn(b[0]-_[0],b[1]-_[1]),w=Math.atan2(_[1]-b[1],_[0]-b[0]),y=(b[0]+_[0])/2,v=(b[1]+_[1])/2;if(!s.mode)if(Re(M-s.d0)>10||Re(yo(w-s.r0))*M>12)s.mode=1;else if(Re(v-s.my0)>12&&Re(v-s.my0)>1.4*Re(y-s.mx0))s.mode=2;else if(Re(y-s.mx0)>10)s.mode=1;else return;if(s.mode===2)x.p+=(v-s.my)*.0045,x.a-=(y-s.mx)*1.4/Ae(380,In(this.W.w,1e3)),this.limits(),Re(M-s.d0)>46&&(s.mode=1);else{let S=this.W.g.at(x.x,x.z),C=x.D,T=this.vc;this.place(T,x);let L=this.on_(T,s.mx,s.my,S);x.a+=yo(w-s.r);{let I=s.d/Ae(1,M);x.w=x.D=Ce(I<1?Ae(C*I,In(C,this.reach(x.x,x.z,x.a))):C*I,this.minD||60,this.maxD||2600)}x.p+=(this.low(x.D)-this.low(C))*.9,x.h=(x.h||0)*.95,this.limits(),this.place(T,x);let R=this.on_(T,y,v,S);if(L&&R){let I=mn(L[0]-R[0],L[1]-R[1]),N=In(1,x.D*.4/Ae(1,I));x.x+=(L[0]-R[0])*N,x.z+=(L[1]-R[1])*N,this.limits()}}s.d=M,s.r=w,s.mx=y,s.my=v}this.on.wake()};t.addEventListener("contextmenu",h=>h.preventDefault()),t.addEventListener("pointerdown",h=>{if(this.on.lock&&this.on.lock())return;try{t.setPointerCapture(h.pointerId)}catch{}let d=n(h);e.set(h.pointerId,{c:d,b:h.button,sh:h.shiftKey||h.ctrlKey}),this.spin=!1,this.idle=0;let p=!!this.tw&&!this.ext;if(p&&(this.tw=null),this.air&&!this.ext){let x=p?this.o.D:this.s.w||this.o.D;Object.assign(this.s,this.o),this.s.w=x}e.size===1?l={x:d[0],y:d[1],t:performance.now(),ok:h.button===0}:l=null,c(),this.on.touch(),this.on.wake()}),t.addEventListener("pointermove",h=>{let d=n(h),p=e.get(h.pointerId);if(!p){this.on.hover(d[0],d[1],h.pointerType);return}let x=performance.now();if(p.c=d,l&&mn(d[0]-l.x,d[1]-l.y)>(h.pointerType==="touch"?9:5)&&(l.ok=!1),!s)return;let g=this.s;if(this.air){u(d,x,h);return}if(this.ext){if(s.n===1)this.on.look&&this.on.look(d[0]-s.x,d[1]-s.y,!0,Ae(4,x-s.t)/1e3),s.t=x,s.x=d[0],s.y=d[1];else{let m=[...e.values()];if(m.length<2)return;let b=m[0].c,_=m[1].c,M=mn(b[0]-_[0],b[1]-_[1]),w=(b[0]+_[0])/2,y=(b[1]+_[1])/2;this.on.look&&this.on.look(w-s.mx,y-s.my,!0,.016),this.on.zoom&&this.on.zoom(w,y,M/Ae(1,s.d)),s.d=M,s.mx=w,s.my=y}return}if(this.st&&this.k>.5){if(s.n===1){let m=this.st,b=m.f/this.W.h*ri/180*1.15;m.a+=(d[0]-s.x)*b,m.p=Ce(m.p+(d[1]-s.y)*b,-1.1,1),s.x=d[0],s.y=d[1],this.apply()}else{let m=[...e.values()],b=mn(m[0].c[0]-m[1].c[0],m[0].c[1]-m[1].c[1]);this.st.f=Ce(this.st.f*s.d/b,28,80),s.d=b,this.apply()}return}if(s.n===1){let m=d[0]-s.x,b=d[1]-s.y,_=Ae(8,x-s.t)/1e3;if(s.t=x,s.turn){let M=2.6/Ae(360,In(this.W.w,900)),w=1.7/Ae(500,this.W.h);g.a-=m*M,g.p+=b*w,this.limits(),this.v.a=this.v.a*.6-.4*m*M/_,this.v.p=this.v.p*.6+.4*b*w/_}else{let M=this.plane(d[0],d[1],s.y0g);if(M&&s.g){let w=s.g[0]-M[0],y=s.g[1]-M[1],v=mn(w,y),S=g.D*.35;v>S&&(w*=S/v,y*=S/v),g.x+=w,g.z+=y,this.limits(),this.v.x=this.v.x*.6+.4*w/_,this.v.z=this.v.z*.6+.4*y/_}}s.x=d[0],s.y=d[1],this.apply()}else{let m=[...e.values()];if(m.length<2)return;let b=m[0].c,_=m[1].c,M=mn(b[0]-_[0],b[1]-_[1]),w=Math.atan2(_[1]-b[1],_[0]-b[0]),y=(b[0]+_[0])/2,v=(b[1]+_[1])/2;if(s.mode||(Re(v-s.my0)>14&&Re(M-s.d0)<18&&Re(qe(w))<.7?s.mode=2:(Re(M-s.d0)>8||Re(yo(w-s.r))>.05)&&(s.mode=1)),s.mode===2)g.p+=(v-s.my)*.005,this.limits(),this.apply();else if(s.mode===1){let S=this.W.g.at(g.x,g.z),C=this.plane(s.mx,s.my,S);if(g.a+=yo(w-s.r),g.D*=s.d/M,this.minD&&g.D<this.minD&&(this.over=(this.over||1)*g.D/this.minD,this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(y,v)))){s.d=M;return}this.limits(),this.apply();let T=this.plane(y,v,S);if(C&&T){let L=mn(C[0]-T[0],C[1]-T[1]),R=In(1,g.D*.5/Ae(1,L));g.x+=(C[0]-T[0])*R,g.z+=(C[1]-T[1])*R,this.limits(),this.apply()}}s.mode&&(s.d=M,s.r=w),s.mx=y,s.my=v}this.on.wake()});let f=h=>{if(!e.get(h.pointerId))return;e.delete(h.pointerId);let p=performance.now();if(!this.air&&this.ext&&this.on.look&&!e.size&&this.on.look(0,0,!1,0,p-(s&&s.t||p)>70),e.size)c();else if(s&&s.n===1&&p-s.t>70&&(this.v={x:0,z:0,a:0,p:0}),this.st&&(this.v={x:0,z:0,a:0,p:0}),s=null,l&&l.ok&&h.type==="pointerup"&&p-l.t<420){let[x,g]=[l.x,l.y];if(this.air&&p-r<310&&mn(x-a,g-o)<34&&!this.ext){r=0,this.on.dbl();let m={...this.s},b=this.hit(x,g);if(b){let _=Ce(m.D*.45,this.minD||60,9999);this.fly({x:m.x+(b[0]-m.x)*.75,z:m.z+(b[1]-m.z)*.75,D:_,p:m.p+(this.low(_)-this.low(m.D))*.9},{ms:750,flat:!0})}}else if(p-r<310&&mn(x-a,g-o)<34&&this.ext&&this.on.zoom)r=0,this.on.dbl(),this.on.tapZoom&&this.on.tapZoom(x,g);else if(p-r<310&&mn(x-a,g-o)<34&&!this.st&&!this.ext){r=0,this.on.dbl();let m={...this.s},b=this.hit(x,g);b&&this.minD&&m.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(x,g)||b&&this.fly({x:m.x+(b[0]-m.x)*.6,z:m.z+(b[1]-m.z)*.6,D:Ce(m.D*.5,this.minD||60,9999)},{ms:520,flat:!0})}else r=p,a=x,o=g,this.on.tap(x,g,h.pointerType)}l=null,this.on.wake()};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",h=>{if(h.preventDefault(),this.on.lock&&this.on.lock())return;let d=n(h),p=Vi(Ce(h.deltaY*(h.deltaMode===1?18:1),-240,240)*(h.ctrlKey?.008:.0014));if(this.air){if(this.ext&&(!this.on.grab||!this.on.grab()))return;this.spin=!1,this.tw&&(this.tw=null,Object.assign(this.s,this.o),this.s.w=this.o.D);let x=h.shiftKey?0:h.deltaX*(h.deltaMode===1?18:1);Re(x)>Re(h.deltaY)*1.3&&!h.ctrlKey?this.s.a+=x*.0022:this.zoomAir(d[0],d[1],p),this.on.touch(),this.on.wake();return}if(this.ext){this.on.zoom&&this.on.zoom(d[0],d[1],1/p),this.on.wake();return}this.spin=!1,this.tw=null,this.st?(this.st.f=Ce(this.st.f*p,28,80),this.apply()):this.zoomAt(d[0],d[1],p),this.on.touch(),this.on.wake()},{passive:!1}),t.addEventListener("keydown",h=>{if(this.air){let m=this.s,b=h.key,_=m.D*.12,M=-qe(m.a),w=-Ke(m.a);if(!/^(Arrow(Left|Right|Up|Down)|\+|=|-)$/.test(b)||h.metaKey||h.altKey||(h.preventDefault(),this.ext&&(!this.on.grab||!this.on.grab())))return;this.spin=!1,this.tw&&(this.tw=null,Object.assign(this.s,this.o),this.s.w=this.o.D),b==="ArrowLeft"?m.a-=.16:b==="ArrowRight"?m.a+=.16:b==="ArrowUp"?h.shiftKey?m.p+=.08:(m.x+=M*_,m.z+=w*_):b==="ArrowDown"?h.shiftKey?m.p-=.08:(m.x-=M*_,m.z-=w*_):this.zoomAir(this.W.w/2-(this.ins.r-this.ins.l)/2,this.W.h/2-(this.ins.b-this.ins.t)/2,b==="-"?1.3:.77),this.limits(),this.on.touch(),this.on.wake();return}if(this.ext){this.on.key&&this.on.key(h);return}let d=this.s,p=h.key,x=d.D*.08,g=!0;this.st?p==="ArrowLeft"?this.st.a+=.12:p==="ArrowRight"?this.st.a-=.12:p==="ArrowUp"?this.st.p=In(1,this.st.p+.08):p==="ArrowDown"?this.st.p=Ae(-1.1,this.st.p-.08):g=!1:p==="+"||p==="="?d.D*=.8:p==="-"?d.D*=1.25:p==="ArrowLeft"?h.shiftKey?d.a-=.12:(d.x-=Ke(d.a)*x,d.z+=qe(d.a)*x):p==="ArrowRight"?h.shiftKey?d.a+=.12:(d.x+=Ke(d.a)*x,d.z-=qe(d.a)*x):p==="ArrowUp"?h.shiftKey?d.p+=.08:(d.x-=qe(d.a)*x,d.z-=Ke(d.a)*x):p==="ArrowDown"?h.shiftKey?d.p-=.08:(d.x+=qe(d.a)*x,d.z+=Ke(d.a)*x):g=!1,g&&(h.preventDefault(),this.spin=!1,this.tw=null,this.limits(),this.apply(),this.on.wake())})}};var{hypot:Qs,min:Si,max:Hn,abs:Ye,sin:wy,cos:RE,atan2:CE,PI:Ey,round:Jr}=Math,Kr=3.35,Yr=i=>({value:i}),Tf=[[.95,.93,.88],[.9,.82,.68],[.84,.71,.52],[.86,.72,.63]],Jm={f:2,s:.62,r:0,c:1,p:1,t:1};function Ty(i){let t=i.r,e=t.length/2,n=0;for(let h=0;h<e;h++){let d=(h+1)%e;n+=t[2*h]*t[2*d+1]-t[2*d]*t[2*h+1]}let s=n>0?1:-1,r=[];for(let h=0;h<e;h++){let d=(h+1)%e,p=t[2*h],x=t[2*h+1],g=t[2*d],m=t[2*d+1],b=Qs(g-p,m-x);if(b<.3)continue;let _=-(m-x)/b*s,M=(g-p)/b*s,w=0;for(let y of i.fr)_*y[6]+M*y[7]<-.93&&Ye((y[4]-p)*_+(y[5]-x)*M)<2.2&&(w=y[3]||12);r.push({x0:p,z0:x,x1:g,z1:m,l:b,ix:_,iz:M,st:w})}let a=i.fr.filter(h=>h[3]).sort((h,d)=>d[3]*1.2+d[0]*.2-h[3]*1.2-h[0]*.2)[0]||i.fr[0],o=-a[6],l=-a[7],c=r.filter(h=>{let d=Ye(h.ix*o+h.iz*l);return d>.93||d<.36}).sort((h,d)=>d.l-h.l)[0];if(c){let h=c.ix*o+c.iz*l;if(Ye(h)>.7)o=c.ix*Math.sign(h),l=c.iz*Math.sign(h);else{let d=-c.iz*o+c.ix*l;o=-c.iz*Math.sign(d),l=c.ix*Math.sign(d)}}let u=l,f=-o;return{E:r,F:a,ux:u,uz:f,vx:o,vz:l,o:[a[4],a[5]],P:[...Array(e).keys()].map(h=>[t[2*h],t[2*h+1]])}}var Ay=(i,t,e,n,s,r)=>{let a=0,o=1,l=e-i,c=n-t;for(let[d,p]of[[-l,i+s],[l,s-i],[-c,t+r],[c,r-t]])if(Ye(d)<1e-9)p<0&&(a=2);else{let x=p/d;d<0?a=Hn(a,x):o=Si(o,x)}if(a<=o)return 0;let u=(d,p)=>Qs(Hn(Ye(d)-s,0),Hn(Ye(p)-r,0)),f=Si(u(i,t),u(e,n)),h=l*l+c*c;for(let[d,p]of[[-s,-r],[s,-r],[s,r],[-s,r]]){let x=Hn(0,Si(1,((d-i)*l+(p-t)*c)/h));f=Si(f,Qs(i+l*x-d,t+c*x-p))}return f};function Af(i,t){let e=Ty(i),{ux:n,uz:s,vx:r,vz:a,o,E:l}=e,c=(R,I)=>[(R-o[0])*n+(I-o[1])*s,(R-o[0])*r+(I-o[1])*a],u=e.P.map(R=>c(R[0],R[1])),f=u.flat(),h=l.map(R=>{let I=c(R.x0,R.z0),N=c(R.x1,R.z1);return{a:I,b:N,nu:R.ix*n+R.iz*s,nv:R.ix*r+R.iz*a,s:R.st?4:3}}),d=Si(...u.map(R=>R[0])),p=Hn(...u.map(R=>R[0])),x=Si(...u.map(R=>R[1])),g=Hn(...u.map(R=>R[1])),m=(R,I,N,z)=>{if(!Hi(f,R,I))return!1;for(let O of h)if((R-O.a[0])*O.nu+(I-O.a[1])*O.nv-Ye(O.nu)*N/2-Ye(O.nv)*z/2<O.s-.01&&Ay(O.a[0]-R,O.a[1]-I,O.b[0]-R,O.b[1]-I,N/2,z/2)<O.s-.01)return!1;return!0},b=(R,I=.8)=>{let N=null;for(let z of[1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){let O=Math.sqrt(R*z),U=R/O;if(!(U<7.2||O<7.2)){for(let $=x+U/2;$<=g-U/2+.01;$+=I)for(let W=d+O/2;W<=p-O/2+.01;W+=I)if(m(W,$,O,U)){let K=$*1+Ye(W-(d+p)/2)*.35+Ye(z-1.3)*5;(!N||K<N.s)&&(N={s:K,cu:W,cv:$,w:O,d:U})}}}return N},_=i.a||i.wh[0]*i.wh[1]*i.sq,M=60,w=Si(_*.52,620);if(i._mx===void 0){for(let R=0;R<8;R++){let I=(M+w)/2;b(I,1.1)?M=I:w=I}i._mx=M}M=i._mx;let y=Math.floor(M/5)*5,v=Hn(80,Math.ceil(y*.42/5)*5),S=Jr((v+(y-v)*t.s)/5)*5,C=b(S)||b(M);if(!C)return null;let T=t.f===3?.52:1,L=Jr(S*Si(t.f,2)+(t.f===3?S*T:0)-(t.f>1?C.w*.36*3:0));return{fr:e,h:C,A:S,amin:v,amax:y,total:L,area:_,garden:Hn(0,Jr(_-S-(t.p?28:0))),cover:Jr(S/_*100)}}var ch=class{constructor(){this.P=[],this.N=[],this.U=[],this.M=[],this.S=[],this.B=[],this.I=[],this.b=0}quad(t,e,n,s,r,a,o,l){let c=this.P.length/3;for(let d of[t,e,n,s])this.P.push(...d);for(let d=0;d<4;d++)this.N.push(...r),this.U.push(...a[d]),this.M.push(o),this.S.push(l),this.B.push(this.b);let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],f=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],h=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]];h[0]*r[0]+h[1]*r[1]+h[2]*r[2]>=0?this.I.push(c,c+1,c+2,c,c+2,c+3):this.I.push(c,c+2,c+1,c,c+3,c+2)}tri(t,e,n,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],u=Qs(...c)||1;c=c.map(p=>p/u);let f=[t,e,n],h=s;c[1]<0&&(c=c.map(p=>-p),f=[t,n,e],h=[s[0],s[2],s[1]]);let d=this.P.length/3;for(let p=0;p<3;p++)this.P.push(...f[p]),this.N.push(...c),this.U.push(...h[p]),this.M.push(r),this.S.push(a),this.B.push(this.b);this.I.push(d,d+1,d+2)}geo(){let t=new Ee,e=(n,s,r)=>t.setAttribute(n,new zt(s,r));return e("position",this.P,3),e("normal",this.N,3),e("aU",this.U,2),e("aM",this.M,1),e("aS",this.S,1),e("aB",this.B,1),t.setIndex(this.I),t}},hh=class{constructor(t){this.W=t,this.g=new Rn,this.g.visible=!1,t.scene.add(this.g),this.k=1,this.yU={uH:Yr(new Ie),uF:Yr(new Ie),uO:Yr(new Gt),uPool:Yr(new Ie),uDr:Yr(new V),uIn:Yr(1)},this.yM=Mi(new Un({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"yard",u:this.yU,fp:"uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}",fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:"{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}"})}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&!t.userData.keep&&t.geometry.dispose()}show(t,e,n){let s=this.W,r=s.g,a=Af(e,n);if(this.clear(),this.g.visible=!!a,this.pl=a,!a)return null;let{fr:o,h:l}=a,{ux:c,uz:u,vx:f,vz:h,o:d}=o,p=(st,ot,gt)=>[d[0]+st*c+ot*f,gt,d[1]+st*u+ot*h],x=(st,ot)=>{let gt=p(st,ot,0);return r.at(gt[0],gt[2])},{cu:g,cv:m,w:b,d:_}=l,M=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([st,ot])=>x(g+st*b/2,m+ot*_/2)),w=Si(...M)-1,y=(M[0]+M[1])/2,v=Hn(y,(y+Hn(...M))/2)+.35,S=253+n.c*0,C=252,T=new ch;T.b=w,It.uVS.value.setRGB(...Tf[n.c]);let L=(st,ot)=>[st*c+ot*f,0,st*u+ot*h],R=(st,ot,gt,_t,Ht,Ft,Xt,se,Te="")=>{[[st,gt,ot,gt,0,-1],[ot,gt,ot,_t,1,0],[ot,_t,st,_t,0,1],[st,_t,st,gt,-1,0]].forEach(([le,ee,ne,lt,ve,Nt],Tt)=>{if(Te.includes(Tt))return;let D=Qs(ne-le,lt-ee),E=Xt===0&&D>1.7?Hn(1,Jr(D/3.6)):Xt===0?0:D;T.quad(p(le,ee,Ht),p(le,ee,Ft),p(ne,lt,Ft),p(ne,lt,Ht),L(ve,Nt),[[0,Ht-v],[0,Ft-v],[E,Ft-v],[E,Ht-v]],Xt,C)}),se!=null&&T.quad(p(st,gt,Ft),p(ot,gt,Ft),p(ot,_t,Ft),p(st,_t,Ft),[0,1,0],[[st,gt],[ot,gt],[ot,_t],[st,_t]],se,C)},I=(st,ot,gt,_t,Ht,Ft)=>{Ft.includes("f")&&R(st,ot,gt,gt+.22,Ht,Ht+.95,3,3),Ft.includes("b")&&R(st,ot,_t-.22,_t,Ht,Ht+.95,3,3),Ft.includes("l")&&R(st,st+.22,gt,_t,Ht,Ht+.95,3,3),Ft.includes("r")&&R(ot-.22,ot,gt,_t,Ht,Ht+.95,3,3)},N=(st,ot,gt,_t,Ht)=>{st-=.55,ot+=.55,gt-=.55,_t+=.55;let se=ot-st,Te=_t-gt,k=Si(se,Te)/2,le=k*.44,ee=Ht-.12;R(st,ot,gt,_t,ee-.16,ee,3,null);let ne=p(st,gt,ee),lt=p(ot,gt,ee),ve=p(ot,_t,ee),Nt=p(st,_t,ee);if(se>=Te){let Tt=p(st+k,gt+k,ee+le),D=p(ot-k,gt+k,ee+le),E=(rt,...et)=>et,q=(rt,et)=>T.tri(rt[0],rt[1],rt[2],et,1,C);q([ne,lt,D],[[0,0],[se,0],[se-k,k]]),q([ne,D,Tt],[[0,0],[se-k,k],[k,k]]),q([ve,Nt,Tt],[[0,0],[se,0],[se-k,k]]),q([ve,Tt,D],[[0,0],[se-k,k],[k,k]]),q([lt,ve,D],[[0,0],[Te,0],[k,k]]),q([Nt,ne,Tt],[[0,0],[Te,0],[k,k]])}else{let Tt=p(st+k,gt+k,ee+le),D=p(st+k,_t-k,ee+le),E=(q,rt)=>T.tri(q[0],q[1],q[2],rt,1,C);E([lt,ve,D],[[0,0],[Te,0],[Te-k,k]]),E([lt,D,Tt],[[0,0],[Te-k,k],[k,k]]),E([Nt,ne,Tt],[[0,0],[Te,0],[Te-k,k]]),E([Nt,Tt,D],[[0,0],[Te-k,k],[k,k]]),E([ne,lt,Tt],[[0,0],[se,0],[k,k]]),E([ve,Nt,D],[[0,0],[se,0],[k,k]])}return ee+le},z=g-b/2,O=g+b/2,U=m-_/2,$=m+_/2,W=n.f,K=v+Kr,it=v+2*Kr,ct=b*.36,pt=3,J=n.r===0;R(z,O,U,$,w,K,0,2);let ft=g-b*.13;R(ft-1.9,ft+1.9,U-1.7,U+.02,v+2.75,v+3.05,3,3);for(let st of[-1.65,1.65])R(ft+st-.17,ft+st+.17,U-1.6,U-1.26,w,v+2.75,3,null);R(ft-1.95,ft+1.95,U-1.8,U+.02,w,v+.02,3,3);{let st=x(ft,U-2.6);for(let ot=0;ot<8&&v-.17*(ot+1)>st+.03;ot++)R(ft-1.3,ft+1.3,U-1.8-.33*(ot+1),U-1.8-.33*ot,w,v-.17*(ot+1),3,3)}R(ft-.62,ft+.62,U-.05,U+.02,v,v+2.35,9,null);let Et=(st,ot,gt,_t,Ht,Ft)=>{let Xt=gt;T.quad(p(st,Xt,_t),p(st,Xt,Ht),p(ot,Xt,Ht),p(ot,Xt,_t),L(0,Ft),[[0,0],[0,Ht-_t],[ot-st,Ht-_t],[ot-st,0]],8,C)};Et(ft+2.4,Si(O-.5,ft+2.4+b*.3),U-.05,v+.12,v+2.7,-1),Et(g-b*.28,g+b*.28,$+.05,v+.1,v+2.75,1);let Dt=K;if(W===1)J?Dt=N(z,O,U,$,K):(I(z,O,U,$,K,"fblr"),Dt=K+.95);else{R(z,O-ct,U,$,K,it,0,2),R(O-ct,O,U+pt,$,K,it,0,2,"3"),T.quad(p(O-ct,U,K),p(O-ct,U,it),p(O-ct,U+pt,it),p(O-ct,U+pt,K),L(1,0),[[0,Kr],[0,2*Kr],[1,2*Kr],[1,Kr]],0,C),I(O-ct,O,U,U+pt,K,"fr"),Et(O-ct+.5,O-.5,U+pt-.05,K+.1,K+2.6,-1);for(let st=0;st<5;st++)R(O-ct+.1,O-.05,U+.25+st*.62,U+.37+st*.62,K+2.75,K+2.9,9,9);if(R(O-.2,O-.05,U+.1,U+.25,K,K+2.75,9,null),R(O-ct,O,U+.08,U+.25,K+2.6,K+2.77,9,9),W===2)if(J)Dt=N(z,O-ct,U,$,it),Dt=Hn(Dt,N(O-ct-.3,O,U+pt,$,it-.02));else{I(z,O-ct,U,$,it,"fbl"),I(O-ct,O,U+pt,$,it,"fbr"),I(O-ct-.22,O-ct,U,U+pt,it,"r"),Dt=it+.95;let st=[z+b*.62,U+_*.72];R(st[0]-2,st[0]+2,st[1]-1.7,st[1]+1.7,it,it+2.6,3,2)}else{let st=it+2.95,ot=z+b*.08,gt=z+b*.7,_t=U+_*.32,Ht=$-.02;I(z,O-ct,U,$,it,"fl"),I(O-ct,O,U+pt,$,it,"fr"),I(z,O,U,$,it,"b"),R(ot,gt,_t,Ht,it,st,0,2),Et(ot+.8,gt-.8,_t-.05,it+.1,it+2.55,-1);for(let Ft=0;Ft<6;Ft++)R(ot,gt,_t-3.3+Ft*.62,_t-3.18+Ft*.62,it+2.6,it+2.74,9,9);for(let Ft of[ot+.1,gt-.25])R(Ft,Ft+.15,_t-3.3,_t-3.15,it,it+2.6,9,null);J?Dt=N(ot,gt,_t,Ht,st):(I(ot,gt,_t,Ht,st,"fblr"),Dt=st+.95)}}let dt=new me(T.geo(),s.houseM.material);dt.castShadow=dt.receiveShadow=!0,dt.customDepthMaterial=s.houseM.customDepthMaterial,dt.frustumCulled=!1;let qt=new Rn;qt.position.y=w,dt.position.y=-w,qt.add(dt),this.g.add(qt),this.hold=qt;let De=s.tileGeo(t),kt=new me(De,this.yM);kt.receiveShadow=!0,kt.renderOrder=1,this.g.add(kt),this.yU.uH.value.set(g,m,b/2,_/2),this.yU.uF.value.set(c,u,f,h),this.yU.uO.value.set(d[0],d[1]),this.yU.uDr.value.set(O-1.7,1.75,m),this.pool=null;let ce=(st,ot,gt)=>{let _t=p(st,ot,0);return[[-gt[0],-gt[1]],[gt[0],-gt[1]],[gt[0],gt[1]],[-gt[0],gt[1]]].every(Ft=>{let Xt=p(st+Ft[0],ot+Ft[1],0);return Hi(e.r,Xt[0],Xt[2])})};if(n.p){let st=null;for(let ot of[[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let gt=-1;gt<48;gt+=.8)for(let _t=g-34;_t<g+34;_t+=.8){if(Ye(_t-g)<b/2+ot[0]+2.6&&Ye(gt-m)<_/2+ot[1]+2.6||Ye(_t-(O-1.7))<ot[0]+2.4&&gt<m||!ce(_t,gt,[ot[0]+1.9,ot[1]+1.9]))continue;let Ht=(gt>m?0:14)+Ye(_t-g)*.4+Ye(gt-(m+_/2+ot[1]+3.2))*.6;(!st||Ht<st.s)&&(st={s:Ht,u:_t,v:gt,r:ot})}if(st)break}this.pool=st}this.yU.uPool.value.set(...this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]);let he=new ch;he.b=w;let Kt=o.P;for(let st=0;st<Kt.length;st++){let ot=Kt[st],gt=Kt[(st+1)%Kt.length],_t=Qs(gt[0]-ot[0],gt[1]-ot[1]),Ht=Hn(1,Jr(_t/3));for(let Ft=0;Ft<Ht;Ft++){let Xt=[ot[0]+(gt[0]-ot[0])*Ft/Ht,ot[1]+(gt[1]-ot[1])*Ft/Ht],se=[ot[0]+(gt[0]-ot[0])*(Ft+1)/Ht,ot[1]+(gt[1]-ot[1])*(Ft+1)/Ht],Te=(Xt[0]+se[0])/2-d[0],k=(Xt[1]+se[1])/2-d[1],le=Te*c+k*u;if(Te*f+k*h<m-_/2&&(Ye(le-(O-1.7))<2.6||Ye(le-g)<1.5))continue;let ne=(gt[1]-ot[1])/_t,lt=-(gt[0]-ot[0])/_t,ve=r.at(Xt[0],Xt[1]),Nt=r.at(se[0],se[1]),Tt=.11,D=1.25;for(let E of[1,-1])he.quad([Xt[0]+ne*Tt*E,ve-.3,Xt[1]+lt*Tt*E],[Xt[0]+ne*Tt*E,ve+D,Xt[1]+lt*Tt*E],[se[0]+ne*Tt*E,Nt+D,se[1]+lt*Tt*E],[se[0]+ne*Tt*E,Nt-.3,se[1]+lt*Tt*E],[ne*E,0,lt*E],[[0,0],[0,1],[1,1],[1,0]],3,C);he.quad([Xt[0]+ne*Tt,ve+D,Xt[1]+lt*Tt],[se[0]+ne*Tt,Nt+D,se[1]+lt*Tt],[se[0]-ne*Tt,Nt+D,se[1]-lt*Tt],[Xt[0]-ne*Tt,ve+D,Xt[1]-lt*Tt],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,C)}}if(he.P.length){let st=new me(he.geo(),s.houseM.material);st.castShadow=st.receiveShadow=!0,st.customDepthMaterial=s.houseM.customDepthMaterial,st.frustumCulled=!1,this.g.add(st)}if(n.t){let st=[[],[]],ot=+t*7919,gt=()=>(ot=ot*16807%2147483647,ot/2147483647);for(let _t=0;_t<Kt.length;_t++){let Ht=Kt[_t],Ft=Kt[(_t+1)%Kt.length],Xt=Qs(Ft[0]-Ht[0],Ft[1]-Ht[1]);for(let se=2.4;se<Xt-1.6;se+=3.3+gt()*1.4){let Te=Ht[0]+(Ft[0]-Ht[0])*se/Xt,k=Ht[1]+(Ft[1]-Ht[1])*se/Xt,le=-(Ft[1]-Ht[1])/Xt,ee=(Ft[0]-Ht[0])/Xt;Hi(e.r,Te+le*1.5,k+ee*1.5)||(le=-le,ee=-ee);let ne=Te+le*1.7,lt=k+ee*1.7;if(!Hi(e.r,ne,lt))continue;let ve=(ne-d[0])*c+(lt-d[1])*u,Nt=(ne-d[0])*f+(lt-d[1])*h;if(Nt<m-_/2&&(Ye(ve-(O-1.7))<3.6||Ye(ve-g)<2.6)||Ye(ve-g)<b/2+1.9&&Ye(Nt-m)<_/2+1.9||this.pool&&Ye(ve-this.pool.u)<this.pool.r[0]+2.2&&Ye(Nt-this.pool.v)<this.pool.r[1]+2.2)continue;let Tt=gt()<.55?1:0;st[Tt].push([ne,lt,Tt?.95:1.75+gt()*.5,Tt?4.6+gt()*1.6:3.9+gt()*1.3,gt()*16])}}[1,2].forEach((_t,Ht)=>{if(!st[Ht].length)return;let Ft=s.treeMs.find(le=>le.material===s.treeMats[_t]),Xt=new vi;for(let le of["position","normal","aK"])Xt.setAttribute(le,Ft.geometry.getAttribute(le));Xt.setIndex(Ft.geometry.index);let se=new Float32Array(st[Ht].length*4),Te=new Float32Array(st[Ht].length*2);st[Ht].forEach((le,ee)=>{se.set([le[0],r.at(le[0],le[1]),le[1],le[4]],4*ee),Te.set([le[2],le[3]],2*ee)}),Xt.setAttribute("iP",new bn(se,4)),Xt.setAttribute("iS",new bn(Te,2)),Xt.instanceCount=st[Ht].length;let k=new me(Xt,Ft.material);k.castShadow=k.receiveShadow=!0,k.customDepthMaterial=Ft.customDepthMaterial,k.frustumCulled=!1,this.g.add(k)})}return this.top=Dt,this.base=v,s.dirtyShadow=!0,a}hide(){this.clear(),this.g.visible=!1,this.pl=null,this.W.dirtyShadow=!0}grow(t){if(this.hold){let e=t>=1?1:(1-Math.pow(1-t,3))*(1+.1*wy(t*Ey)*(1-t));this.hold.scale.y=Hn(.001,e),this.W.dirtyShadow=!0}}};var Ry=i=>Math.round(i).toLocaleString("en-US"),Gn=Ry,Sn={ar:{dir:"rtl",other:"English",otherL:"EN",title:"\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \xB7 \u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643",h1:"\u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",sub:"\u0645\u062C\u0633\u0651\u0645 \u062D\u064A\u0651 \u0645\u0628\u0646\u064A\u0651 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639. \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621.",load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631",go:"\u0627\u0628\u062F\u0623",ask:"\u0645\u062B\u0627\u0644: \u0632\u0627\u0648\u064A\u0629 \u062D\u0648\u0627\u0644\u064A 700 \u0645\u062A\u0631",askL:"\u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647",mic:"\u062A\u062D\u062F\u0651\u062B \u0628\u062F\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",hear:"\u0623\u0633\u0645\u0639\u0643\u2026",micErr:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647.",clear:"\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",chips:[["s600","\u0623\u0642\u0644 \u0645\u0646 600 \u0645\xB2"],["corner","\u0632\u0627\u0648\u064A\u0629"],["park","\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],["open","\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629"],["morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D"],["proj","\u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629"],["villa","\u0627\u0644\u0641\u064A\u0644\u0627"]],availN:i=>i===1?"\u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646":i<=10?`${i} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629`,matchN:i=>i===0?"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0622\u0646":i===1?"\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u0646\u0627\u0633\u0628\u0643":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u062A\u0646\u0627\u0633\u0628\u0627\u0646\u0643":i<=10?`${i} \u0642\u0637\u0639 \u062A\u0646\u0627\u0633\u0628\u0643`:`${i} \u0642\u0637\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0643`,none:"\u062C\u0631\u0651\u0628 \u0645\u0633\u0627\u062D\u0629 \u0623\u0648\u0633\u0639 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0642\u0637\u0639\u0629\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0644\u0646\u0628\u0644\u063A\u0643 \u0639\u0646\u062F \u062A\u0648\u0641\u0651\u0631 \u0642\u0637\u0639\u0629 \u0645\u0634\u0627\u0628\u0647\u0629.",noneB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",noneM:i=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A: ${i}`,sort:"\u0627\u0644\u062A\u0631\u062A\u064A\u0628",sorts:[["asc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0635\u063A\u0631 \u0623\u0648\u0644\u0627\u064B"],["desc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0643\u0628\u0631 \u0623\u0648\u0644\u0627\u064B"],["num","\u0631\u0642\u0645 \u0627\u0644\u0642\u0637\u0639\u0629"]],sortBest:"\u0627\u0644\u0623\u0646\u0633\u0628 \u0623\u0648\u0644\u0627\u064B",plot:"\u0642\u0637\u0639\u0629",A:"\u0645\u062A\u0627\u062D\u0629",R:"\u0645\u062D\u062C\u0648\u0632\u0629",m2:"\u0645\xB2",m:"\u0645",jod:"\u062F\u064A\u0646\u0627\u0631",from:i=>`\u062A\u0628\u062F\u0623 \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631`,fromS:i=>`\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631/\u0645\xB2\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644`,onReq:"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644",wa:"\u0648\u0627\u062A\u0633\u0627\u0628",call:"\u0627\u062A\u0635\u0627\u0644",route:"\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",share:"\u0645\u0634\u0627\u0631\u0643\u0629",save:"\u0623\u0636\u0641 \u0644\u0642\u0627\u0626\u0645\u062A\u064A",saved:"\u0641\u064A \u0642\u0627\u0626\u0645\u062A\u064A",close:"\u0625\u063A\u0644\u0627\u0642",back:"\u0631\u062C\u0648\u0639",waTop:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",waPlot:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062D\u062C\u0632 / \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i}${t?` (${t})`:""} \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631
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
${e}`,gUse:"Suits semi-detached villas, one large villa with a garden and pool, or an apartment complex.",gPrice:"Contact us for more information or a group offer",gTot:i=>`${i} m\xB2 together`,vT:"Luxury villa for sale or rent",vTag:"Villa",vSub:"Plot 225, former French Embassy residence for 4 years",vSale:"Sale",vYear:"Yearly rent",vMonth:"Monthly rent",vDep:"+ refundable deposit",vLand:"Land",vBuilt:"Built",vRooms:(i,t)=>`${i} bedrooms, ${t} bathrooms`,vWa:"Ask about the villa",vMsg:"Hello, I'd like to ask about the villa (plot 225) at GreenLand, Naour",vAll:"All photos",vReel:"Villa video",vList:"Listing on OpenSooq",vFeat:["Private pool, front and rear gardens, terraces, balconies and roof","Natural stone fronts, fitted kitchen, built-in wardrobes, oven, fridge and washer","Underfloor heating and A/C, double glazing, electric shutters","Maid's room, laundry, storage, BBQ area and garage"],sun:"Sun",days:["Today","Summer","Winter"],sunT:"Hour of the day",rise:"Sunrise",set:"Sunset",part:i=>i,parts:["Night","Dawn","Morning","Late morning","Midday","Afternoon","Sunset","Evening"],sunHint:"Drag the sun",home:"Whole project",north2:"Turn to north",menu:"Menu",more:"About",tour:"Watch the tour",tourS:"About a minute",stop:"Stop the tour",ar:"The model on your table",arS:"Augmented reality on your phone",arQ:"Scan with your phone to see the model on your table.",arI:"Opens on iPhone in Safari. On Android it needs Google Play Services for AR.",arTap:"Tap the picture to see the model on your table.",arGo:"Put it on my table",scan:"Scan to open it on your phone",tv:"Office screen mode",tvS:"Runs by itself, with a code for every plot",real:"The current site",realS:"The map on a satellite picture",svcT:"A gated compound with every service",svc:[["Gated compound","24/7 security"],["Fibre internet","Electricity, water, sewage"],["Parks and green spaces","Horse stable, yoga studio"],["Near schools","ICS, Choueifat and universities"],["15 min to Abdoun Corridor","25 min to the airport"],["Services nearby","Mosque, pharmacy, supermarket"]],near:"Distances from GreenLand",nearL:[["ICS International School","5\u201310 min"],["German Jordanian University","10 min"],["Choueifat School","10\u201315 min"],["Abdoun Corridor","15 min"],["Petra and Al-Zaytoonah Univ.","15\u201320 min"],["Queen Alia Airport","25 min"]],contact:"Contact us",loc:"Naour, Amman",how:"How the model was made",howT:"Plot and street outlines come from the land plan, ground heights from the street levels written on it and public elevation data, and the sun is worked out for Naour at every hour. House shapes and tree positions are approximate, from an aerial picture, and some may have changed. Elevation data: Terrain Tiles, SRTM courtesy of the U.S. Geological Survey.",copied:"Link copied",err:"The model did not load. Check your connection and try again.",retry:"Try again",nogl:"This browser cannot show the model. Open the page in Chrome or Safari, or use the current site.",noFind:i=>`Plot ${i} is not for sale`,shareT:i=>`Plot ${i} at GreenLand - Naour, Amman`,shareAll:"GreenLand plots - Naour, Amman",tags:{corner:"Corner",park:"Near the park",open:"Open view",morning:"Morning sun",evening:"Afternoon sun",wide:i=>`${i} m street`,flat:"Almost level",two:"Two streets",proj:i=>`Group ${i}`,film:"Aerial video",big:"Large",reg:"Regular shape"},cap:["GreenLand, Naour","A gated compound with 24/7 security","Parks and green spaces between the houses","A finished villa for sale or rent","Pick your plot: every green one is available","Stand on it and look around","Abdoun Corridor is 15 minutes away"],park:"The park",parkS:"About 10,700 m\xB2 and a pitch"}};var Cy=i=>i.toLowerCase().replace(/[\u0660-\u0669]/g,t=>t.charCodeAt(0)-1632).replace(/[\u06f0-\u06f9]/g,t=>t.charCodeAt(0)-1776).replace(/[\u064b-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/٬/g,",").replace(/(\d)[,٫](?=\d{3}(\D|$))/g,"$1").replace(/\s+/g," ").trim(),Zm=(i,...t)=>t.some(e=>i.includes(e)),Py=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],Iy={\u0639\u0634\u0631\u0647:10,\u0639\u0634\u0631\u064A\u0646:20,\u062B\u0644\u0627\u062B\u064A\u0646:30,\u062A\u0644\u0627\u062A\u064A\u0646:30,\u0627\u0631\u0628\u0639\u064A\u0646:40,\u062E\u0645\u0633\u064A\u0646:50,\u0633\u062A\u064A\u0646:60,\u0633\u0628\u0639\u064A\u0646:70,\u062B\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0633\u0639\u064A\u0646:90},Rf={\u0627\u0644\u0641:1e3,\u0627\u0644\u0641\u064A\u0646:2e3},Ly=["one","two","three","four","five","six","seven","eight","nine"],Cf=i=>{let t=Py.find(e=>e[0].test(i));return t?t[1]:0};function Dy(i){let t=i.split(" "),e=[],n=(r,a)=>a(r)?["",r]:/^[وبل]./.test(r)&&a(r.slice(1))?[r[0],r.slice(1)]:null,s=r=>{let a=t[r]||"";return a[0]==="\u0648"&&Iy[a.slice(1)]||0};for(let r=0;r<t.length;r++){let a=n(t[r],Cf),o="",l=0;if(a){o=a[0],l=Cf(a[1]);let c=s(r+1);c&&(l+=c,r++)}else if((a=n(t[r],c=>Rf[c]))&&!/\d$/.test(e[e.length-1]||"")){let c=t[r+1]||"",u=c[0]==="\u0648"?Cf(c.slice(1)):0;if(u){l=Rf[a[1]]+u,o=a[0],r++;let f=s(r+1);f&&(l+=f,r++)}else(!c||/^(متر|م|م2|م²)$/.test(c))&&(l=Rf[a[1]],o=a[0])}e.push(l?(o?o+" ":"")+l:t[r])}return e.join(" ").replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(r,a)=>(Ly.indexOf(a)+1)*100+(r.endsWith("fifty")?50:0))}function Qm(i,t){let e=Dy(Cy(i)),n={text:e,want:[]};if(!e)return n;if(/^#?\d{3}$/.test(e))return n.id=e.replace("#",""),n;let s=e.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);s&&(n.idm=s[1]);let r=[];e=e.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(h,d)=>(r.push(+d*1e3)," $ ")).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(h,d)=>(r.push(+d)," $ ")),r.length===2?(n.pmin=Math.min(...r),n.pmax=Math.max(...r)):r.length===1&&(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(e)?n.pmin=r[0]:n.pmax=r[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(e)?1.08:1)),e=e.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(h,d,p,x)=>d+" "+(x==="\u0639\u0634\u0631\u064A\u0646"?20:x==="\u0639\u0634\u0631\u0647"?10:/^ا[ثتط]/.test(x)?12:/^ار/.test(x)?14:16));let a=e.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);a&&(n.wide=+a[1],e=e.replace(a[0]," ")),/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(e)&&n.want.push("pair");let l="(\\d{3,4})",c=h=>e.match(new RegExp(h)),u;(u=c(`(?:\u0628\u064A\u0646|\u0645\u0646|between|from)?\\s*${l}\\s*(?:\u0645|\u0645\u062A\u0631|\u06452|\u0645\xB2|m2|m\xB2|sqm)?\\s*(?:\u0648|\u0627\u0644\u064A|\u0644|\u0644\u0640|-|\u2013|to|and)\\s*(?:\u0627\u0644)?${l}`))?(n.min=Math.min(+u[1],+u[2]),n.max=Math.max(+u[1],+u[2])):(u=c(`(?:\u0627\u0642\u0644 \u0645\u0646|\u062A\u062D\u062A|\u0645\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0644\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0627\u0635\u063A\u0631 \u0645\u0646|under|below|less than|up to|max|smaller than)\\s*${l}`))?n.max=+u[1]:(u=c(`(?:\u0627\u0643\u062B\u0631 \u0645\u0646|\u0627\u0643\u0628\u0631 \u0645\u0646|\u0641\u0648\u0642|\u0639\u0644\u064A \u0627\u0644\u0627\u0642\u0644|\u0644\u0627 \u062A\u0642\u0644 \u0639\u0646|\u0645\u0627 \u062A\u0642\u0644 \u0639\u0646|over|above|more than|at least|min|bigger than|larger than)\\s*${l}`))?n.min=+u[1]:!n.idm&&(u=c(`(?:^|[^\\d])${l}(?:[^\\d]|$)`))&&(n.near=+u[1]);let f=(h,...d)=>{Zm(e,...d)&&n.want.push(h)};return f("corner","\u0632\u0627\u0648\u064A","\u0643\u0648\u0631\u0646\u0631","\u0631\u0643\u0646","corner"),f("two","\u0634\u0627\u0631\u0639\u064A\u0646","two streets","\u0648\u0627\u062C\u0647\u062A\u064A\u0646"),f("park","\u062D\u062F\u064A\u0642","\u0628\u0627\u0631\u0643","\u0627\u0644\u0639\u0627\u0628","\u0627\u0648\u0644\u0627\u062F","\u0627\u0637\u0641\u0627\u0644","park","playground","kids","garden near"),f("open","\u0627\u0637\u0644\u0627\u0644","\u0645\u0637\u0644","\u0645\u0646\u0638\u0631","\u0645\u0643\u0634\u0648\u0641","\u0645\u0641\u062A\u0648\u062D","view","open","overlook"),f("morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u062D","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0635\u0628\u062D","\u0635\u0628\u0627\u062D","\u0634\u0631\u0642\u064A","morning","sunrise","east"),f("evening","\u0627\u0644\u0639\u0635\u0631","\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u063A\u0631\u0628","\u063A\u0631\u0628\u064A","sunset","west","afternoon","evening"),f("sunny","\u0645\u0634\u0645\u0633","\u0634\u0645\u0633 \u0643\u062B\u064A\u0631","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627","\u0634\u0645\u0633 \u0641\u064A \u0627\u0644\u0634\u062A\u0627","sunny","winter sun"),n.want.includes("morning")&&n.want.includes("sunny")&&n.want.splice(n.want.indexOf("sunny"),1),f("flat","\u0645\u0633\u062A\u0648\u064A","\u0645\u0633\u0637\u062D","\u0633\u0647\u0644\u0647 \u0627\u0644\u0628\u0646\u0627\u0621","flat","level"),f("wide","\u0634\u0627\u0631\u0639 \u0639\u0631\u064A\u0636","\u0634\u0627\u0631\u0639 \u0648\u0627\u0633\u0639","wide street","wide road"),f("reg","\u0645\u0646\u062A\u0638\u0645","\u0645\u0631\u0628\u0639","\u0645\u0633\u062A\u0637\u064A\u0644","regular","square","rectang"),f("film","\u0641\u064A\u062F\u064A\u0648","\u062F\u0631\u0648\u0646","video","drone"),f("proj","\u0645\u0634\u0631\u0648\u0639","\u0645\u0634\u0627\u0631\u064A\u0639","\u0627\u0633\u0643\u0627\u0646","\u0634\u0642\u0642","\u0639\u0645\u0627\u0631\u0647","\u0628\u0646\u0627\u064A\u0647","\u0641\u0644\u0644","\u0645\u0633\u062A\u062B\u0645\u0631","\u0627\u0633\u062A\u062B\u0645\u0627\u0631","project","apartment","building","invest","complex","semi-detached"),f("villa","\u0641\u064A\u0644\u0627","\u0644\u0644\u0627\u064A\u062C\u0627\u0631","\u0627\u064A\u062C\u0627\u0631","\u062C\u0627\u0647\u0632","villa","rent","ready house"),f("big","\u0643\u0628\u064A\u0631","\u0648\u0627\u0633\u0639","large","big","spacious"),f("small","\u0635\u063A\u064A\u0631","\u0627\u0631\u062E\u0635","\u0631\u062E\u064A\u0635","\u0627\u0642\u062A\u0635\u0627\u062F","small","cheap","lowest price","budget"),f("best","\u0627\u062D\u0633\u0646","\u0627\u0641\u0636\u0644","best"),n.want.includes("villa")&&n.want.includes("proj")&&!Zm(e,"\u0641\u0644\u0644","\u0645\u0634\u0631\u0648\u0639","project")&&n.want.splice(n.want.indexOf("proj"),1),n.pmax&&(n.max=Math.min(n.max||1e9,n.pmax/t)),n.pmin&&(n.min=Math.max(n.min||0,n.pmin/t)),n.empty=!n.want.length&&!n.min&&!n.max&&!n.near&&!n.idm&&!n.wide,n}var Wi=i=>Math.max(0,Math.min(1,i));function t0(i,t,e){let n=t.fr.filter(c=>c[3]),s=n.length>1&&Math.abs((n[0][1]-n[1][1]+540)%360-180)<150&&Math.abs((n[0][1]-n[1][1]+540)%360-180)>40,r=n.length>1&&!s,a=e.findIndex(c=>c.includes(i)),o=Math.max(0,...n.map(c=>Math.cos((c[1]-100)*Math.PI/180)*Math.min(1,c[0]/14))),l=Math.max(0,...n.map(c=>Math.cos((c[1]-260)*Math.PI/180)*Math.min(1,c[0]/14)));return{corner:s,two:r,g:a,east:o,west:l,wide:Math.max(0,...n.map(c=>c[3])),walk:t.wk,open:t.op,flat:t.dh<2.6,winter:t.sun[0],reg:t.sq>.96,film:!!t.vid,area:t.a||0}}function uh(i,t,e,n,s){let r=[];for(let a of t){let o=e[a],l=n[a],c=o.a||0,u=0,f=0,h=[];if(!c||i.min&&c<i.min*.995||i.max&&c>i.max*1.005)continue;if(i.near){let x=Math.abs(c-i.near)/i.near;if(x>.16)continue;u+=1-x/.16,f++}let d=(x,g,m)=>x<m?!1:(u+=x,f++,g&&h.push(g),!0),p=!0;for(let x of i.want){let g=!0;if(x==="corner"?g=d(l.corner?1:0,"corner",.5):x==="two"?g=d(l.two||l.corner?1:0,l.two?"two":"corner",.5):x==="park"?g=d(Wi(1.15-l.walk/900),"park",.28):x==="open"?g=d(Wi((l.open-20)/42),"open",.42):x==="morning"?g=d(l.east,"morning",.62):x==="evening"?g=d(l.west,"evening",.55):x==="sunny"?g=d(Wi((l.winter-6)/3.4),null,.7):x==="flat"?g=d(Wi((5.2-o.dh)/3.4),l.flat?"flat":null,.55):x==="wide"?g=d(Wi((l.wide-10)/8),["wide",l.wide],.45):x==="reg"?g=d(Wi((o.sq-.8)/.18),"reg",.6):x==="film"?g=d(l.film?1:0,"film",.5):x==="proj"?g=d(l.g>=0?1:0,["proj",l.g],.5):x==="pair"?g=d(o.nb.some(m=>e[m]&&e[m].st==="A")?1:0,null,.5):x==="big"?d(Wi((c-560)/340),null,0):x==="small"?d(Wi((900-c)/390),null,0):x==="best"&&d(Wi((l.open-20)/42)*.5+Wi((l.winter-6)/3.4)*.5,null,0),!g){p=!1;break}}p&&(i.wide&&Math.abs(l.wide-i.wide)>.5&&!o.fr.some(x=>x[3]===i.wide)||(i.wide&&h.push(["wide",i.wide]),r.push({id:a,s:f?u/f:0,tags:h})))}return r.sort((a,o)=>o.s-a.s||e[a.id].a-e[o.id].a)}function e0(i,t,e,n,s){let r=["pair","film","reg","big","small","best","flat","wide","sunny","evening","morning","open","park","two","corner","proj"],a={...i,want:[...i.want]};for(let o=0;o<=r.length+2;o++){let l=uh(a,t,e,n,s);if(l.length)return l.slice(0,6);let c=r.find(f=>a.want.includes(f));if(c){a={...a,want:a.want.filter(f=>f!==c)};continue}if(a.wide){a={...a,wide:0};continue}let u=a.near||(a.max&&a.min?(a.min+a.max)/2:a.max||a.min);return u?t.filter(f=>e[f].a).sort((f,h)=>Math.abs(e[f].a-u)-Math.abs(e[h].a-u)).slice(0,4).map(f=>({id:f,s:0,tags:[]})):[]}return[]}var Ny={wa:'<path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />',phone:'<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />',route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" /> <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />',share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" /> <path d="M12 14v-11" /> <path d="M9 6l3 -3l3 3" />',heart:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',x:'<path d="M18 6l-12 12" /> <path d="M6 6l12 12" />',back:'<path d="M5 12l14 0" /> <path d="M13 18l6 -6" /> <path d="M13 6l6 6" />',eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',house:'<path d="M3 21l18 0" /> <path d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11" /> <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5" />',play:'<path d="M7 4v16l13 -8l-13 -8" />',mic:'<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" /> <path d="M5 10a7 7 0 0 0 14 0" /> <path d="M8 21l8 0" /> <path d="M12 17l0 4" />',search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" />',sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',fit:'<path d="M16 4l4 0l0 4" /> <path d="M14 10l6 -6" /> <path d="M8 20l-4 0l0 -4" /> <path d="M4 20l6 -6" /> <path d="M16 20l4 0l0 -4" /> <path d="M14 14l6 6" /> <path d="M8 4l-4 0l0 4" /> <path d="M4 4l6 6" />',ar:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2" /> <path d="M4 16v2a2 2 0 0 0 2 2h2" /> <path d="M16 4h2a2 2 0 0 1 2 2v2" /> <path d="M16 20h2a2 2 0 0 0 2 -2v-2" /> <path d="M12 12.5l4 -2.5" /> <path d="M8 10l4 2.5v4.5l4 -2.5v-4.5l-4 -2.5l-4 2.5" /> <path d="M8 10v4.5l4 2.5" />',tv:'<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /> <path d="M16 3l-4 4l-4 -4" />',menu:'<path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" />',dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /> <path d="M7 11l5 5l5 -5" /> <path d="M12 4l0 12" />',check:'<path d="M5 12l5 5l10 -10" />',trash:'<path d="M4 7l16 0" /> <path d="M10 11l0 6" /> <path d="M14 11l0 6" /> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />',pin:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />',send:'<path d="M10 14l11 -11" /> <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />',photo:'<path d="M15 8h.01" /> <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" /> <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /> <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />',walk:'<path d="M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M7 21l3 -4" /> <path d="M16 21l-2 -4l-3 -3l1 -6" /> <path d="M6 12l2 -3l4 -1l3 3l3 1" />',mount:'<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" /> <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />',compass:'<path d="M8 16l2 -6l6 -2l-2 6l-6 2" /> <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M12 3l0 2" /> <path d="M12 19l0 2" /> <path d="M3 12l2 0" /> <path d="M19 12l2 0" />',stairs:'<path d="M22 5h-5v5h-5v5h-5v5h-5" />',users:'<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /> <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M17 10h2a2 2 0 0 1 2 2v1" /> <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />',clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M12 7v5l3 3" />',stop:'<path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />',mail:'<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" /> <path d="M3 7l9 6l9 -6" />',lang:'<path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" /> <path d="M4 6.371h7" /> <path d="M5 9c0 2.144 2.252 3.908 6 4" /> <path d="M12 20l4 -9l4 9" /> <path d="M19.1 18h-6.2" /> <path d="M6.694 3l.793 .582" />',map:'<path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" /> <path d="M9 4v13" /> <path d="M15 7v5.5" /> <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" /> <path d="M19 18v.01" />',plus:'<path d="M12 5l0 14" /> <path d="M5 12l14 0" />',shield:'<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /> <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M12 12l0 2.5" />',wifi:'<path d="M12 18l.01 0" /> <path d="M9.172 15.172a4 4 0 0 1 5.656 0" /> <path d="M6.343 12.343a8 8 0 0 1 11.314 0" /> <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />',trees:'<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /> <path d="M15 21l0 -3" /> <path d="M8 13l-2 -2" /> <path d="M8 12l2 -2" /> <path d="M8 21v-13" /> <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />',school:'<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />',car:'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />',store:'<path d="M3 21l18 0" /> <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" /> <path d="M5 21l0 -10.15" /> <path d="M19 21l0 -10.15" /> <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />',corner:'<path d="M4 20v-15a1 1 0 0 1 1 -1h15" />',up:'<path d="M6 15l6 -6l6 6" />',film:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4" /> <path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" />',device:'<path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -8" /> <path d="M20 11v2" /> <path d="M7 12h-.01" />',link:'<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" />',road:'<path d="M4 19l4 -14" /> <path d="M16 5l4 14" /> <path d="M12 8v-2" /> <path d="M12 13v-2" /> <path d="M12 18v-2" />',list:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',drone:'<path d="M10 10h4v4h-4l0 -4" /> <path d="M10 10l-3.5 -3.5" /> <path d="M9.96 6a3.5 3.5 0 1 0 -3.96 3.96" /> <path d="M14 10l3.5 -3.5" /> <path d="M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96" /> <path d="M14 14l3.5 3.5" /> <path d="M14.04 18a3.5 3.5 0 1 0 3.96 -3.96" /> <path d="M10 14l-3.5 3.5" /> <path d="M6 14.04a3.5 3.5 0 1 0 3.96 3.96" />',sat:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M3.6 9h16.8" /> <path d="M3.6 15h16.8" /> <path d="M11.5 3a17 17 0 0 0 0 18" /> <path d="M12.5 3a17 17 0 0 1 0 18" />',cube:'<path d="M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718" /> <path d="M12 22v-10" /> <path d="M12 12l8.73 -5.04" /> <path d="M3.27 6.96l8.73 5.04" />',pause:'<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" /> <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />',cam:'<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" /> <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />'},jt=(i,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ny[i]||""}</svg>`;var tr=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(tr||{}),Fy=[0,1],i0=[1,0],s0=[2,3],r0=[3,2],Uy={L:Fy,M:i0,Q:s0,H:r0},ky=/^\d*$/,Oy=/^[A-Z0-9 $%*+./:-]*$/,Pf="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Nf=1,Ff=40,n0=3,By=3,fh=40,zy=10,a0=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],o0=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],If=class{constructor(t,e,n,s){va(this,"size");va(this,"mask");va(this,"modules",[]);va(this,"types",[]);if(this.version=t,this.ecc=e,t<Nf||t>Ff)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let o=0;o<this.size;o++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),s===-1){let o=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<o&&(s=l,o=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,tr.Timing),this.setFunctionModule(n,6,n%2===0,tr.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,as(s,r));this.setFunctionModule(8,7,as(s,6)),this.setFunctionModule(8,8,as(s,7)),this.setFunctionModule(7,8,as(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,as(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,as(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,as(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=as(e,n),r=this.size-11+n%3,a=Math.floor(n/3);this.setFunctionModule(r,a,s),this.setFunctionModule(a,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),a=t+s,o=e+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,r!==2&&r!==4,tr.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,tr.Alignment)}setFunctionModule(t,e,n,s=tr.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==dh(e,n))throw new RangeError("Invalid argument");let s=o0[n[0]][e],r=a0[n[0]][e],a=Math.floor(Lf(e)/8),o=s-a%s,l=Math.floor(a/s),c=[],u=Ky(r);for(let h=0,d=0;h<s;h++){let p=t.slice(d,d+l-r+(h<o?0:1));d+=p.length;let x=Yy(p,u);h<o&&p.push(0),c.push(p.concat(x))}let f=[];for(let h=0;h<c[0].length;h++)c.forEach((d,p)=>{(h!==l-r||p>=o)&&f.push(d[h])});return f}drawCodewords(t){if(t.length!==Math.floor(Lf(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let a=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][a]&&e<t.length*8&&(this.modules[l][a]=as(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===a?(o++,o===5?t+=n0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*fh),a=this.modules[r][c],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*fh}for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===a?(o++,o===5?t+=n0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*fh),a=this.modules[c][r],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*fh}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let o=this.modules[r][a];o===this.modules[r][a+1]&&o===this.modules[r+1][a]&&o===this.modules[r+1][a+1]&&(t+=By)}let e=0;for(let r of this.modules)e=r.reduce((a,o)=>a+(o?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*zy,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function os(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function as(i,t){return(i>>>t&1)!==0}var Mo=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},Hy=[1,10,12,14],Gy=[2,9,11,13],Vy=[4,8,16,16];function l0(i,t){return i[Math.floor((t+7)/17)+1]}function c0(i){let t=[];for(let e of i)os(e,8,t);return new Mo(Vy,i.length,t)}function Wy(i){if(!h0(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);os(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new Mo(Hy,i.length,t)}function qy(i){if(!u0(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=Pf.indexOf(i.charAt(e))*45;n+=Pf.indexOf(i.charAt(e+1)),os(n,11,t)}return e<i.length&&os(Pf.indexOf(i.charAt(e)),6,t),new Mo(Gy,i.length,t)}function $y(i){return i===""?[]:h0(i)?[Wy(i)]:u0(i)?[qy(i)]:[c0(jy(i))]}function h0(i){return ky.test(i)}function u0(i){return Oy.test(i)}function Xy(i,t){let e=0;for(let n of i){let s=l0(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function jy(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function Lf(i){if(i<Nf||i>Ff)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function dh(i,t){return Math.floor(Lf(i)/8)-a0[t[0]][i]*o0[t[0]][i]}function Ky(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=Df(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=Df(e,2)}return t}function Yy(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,a)=>e[a]^=Df(r,s))}return e}function Df(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function Jy(i,t,e=1,n=40,s=-1,r=!0){if(!(Nf<=e&&e<=n&&n<=Ff)||s<-1||s>7)throw new RangeError("Invalid value");let a,o;for(a=e;;a++){let f=dh(a,t)*8,h=Xy(i,a);if(h<=f){o=h;break}if(a>=n)throw new RangeError("Data too long")}for(let f of[i0,s0,r0])r&&o<=dh(a,f)*8&&(t=f);let l=[];for(let f of i){os(f.mode[0],4,l),os(f.numChars,l0(f.mode,a),l);for(let h of f.getData())l.push(h)}let c=dh(a,t)*8;os(0,Math.min(4,c-l.length),l),os(0,(8-l.length%8)%8,l);for(let f=236;l.length<c;f^=253)os(f,8,l);let u=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((f,h)=>u[h>>>3]|=f<<7-(h&7)),new If(a,t,u,s)}function Uf(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:a=-1,border:o=1}=t||{},l=typeof i=="string"?$y(i):Array.isArray(i)?[c0(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=Jy(l,Uy[e],s,r,a,n),u=Zy({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},o);return t?.invert&&(u.data=u.data.map(f=>f.map(h=>!h))),t?.onEncoded?.(u),u}function Zy(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let a=0;a<t;a++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},a=>!1)),i.data.push(Array.from({length:n},a=>!1));let s=tr.Border;i.types.forEach(r=>{for(let a=0;a<t;a++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},a=>s)),i.types.push(Array.from({length:n},a=>s));return i}var f0=[.825,-.565],d0=[-.565,-.825],qi=(i,t)=>[i*f0[0]+t*f0[1],-(i*d0[0]+t*d0[1])],ge=i=>i.toFixed(1);function p0(i){let t=[];for(let f=0;f<i.r.length;f+=2)t.push(qi(i.r[f],i.r[f+1]));let e=t.map(f=>f[0]),n=t.map(f=>f[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=Math.max(r-s,o-a,34)*1.12,c=(s+r)/2,u=(a+o)/2;return`<svg class="sh" viewBox="${ge(c-l/2)} ${ge(u-l/2)} ${ge(l)} ${ge(l)}" aria-hidden="true"><path d="M${t.map(f=>ge(f[0])+" "+ge(f[1])).join("L")}Z"/></svg>`}function kf(i,t,e){let n=[];for(let S=0;S<i.r.length;S+=2)n.push(qi(i.r[S],i.r[S+1]));let s=qi(...i.c),r=Math.max(...n.map(S=>Math.hypot(S[0]-s[0],S[1]-s[1]))),a=r+10.5,o=(a+5)*2,l=(a+6.5)*2,c=s[0],u=s[1],f=Math.max(2.7,o/25),h=S=>ge(S[0]-c),d=S=>ge(S[1]-u),p="",x=e===1?[2026,6,21]:[2026,12,21],[g,m]=Xr(...x),b=Gi(...x,g).az,_=Gi(...x,m).az,M=S=>[Math.sin(S*Math.PI/180)*a,-Math.cos(S*Math.PI/180)*a],w=M(b),y=M(_);p+=`<circle r="${ge(a)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${ge(w[0])} ${ge(w[1])}A${ge(a)} ${ge(a)} 0 ${_-b>180?1:0} 1 ${ge(y[0])} ${ge(y[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;for(let[S,C]of[[w,t.rise],[y,t.set]]){let T=S[0]<0;p+=`<circle cx="${ge(S[0])}" cy="${ge(S[1])}" r="1.9" fill="var(--go)"/><text x="${ge(S[0]+(T?3:-3))}" y="${ge(S[1]+(S[1]>0?-3:5.4))}" font-size="${ge(f*.8)}" text-anchor="${T?"start":"end"}" style="fill:var(--go)" direction="ltr">${C}</text>`}p+=`<path d="M${n.map(S=>h(S)+" "+d(S)).join("L")}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;for(let S of i.fr){if(!S[3])continue;let C=qi(S[6],S[7]),T,L,R=-C[1],I=C[0],N=null;for(let O of i.s||[]){let U=[O[7]-O[5],O[8]-O[6]],$=Math.hypot(...U)||1,W=Math.abs((U[0]*S[6]+U[1]*S[7])/$),K=Math.abs((O[2]-S[4])*S[6]+(O[3]-S[5])*S[7]);W<.35&&K<3.5&&(!N||$>N.l)&&(N={l:$,a:qi(O[5],O[6]),b:qi(O[7],O[8])})}if(N)T=(N.a[0]+N.b[0])/2-c,L=(N.a[1]+N.b[1])/2-u,p+=`<path d="M${h(N.a)} ${d(N.a)}L${h(N.b)} ${d(N.b)}" stroke="var(--ln)" stroke-width="2.4"/>`;else{let O=qi(S[4],S[5]);T=O[0]-c,L=O[1]-u}let z=Math.atan2(I,R)*180/Math.PI;z>90&&(z-=180),z<-90&&(z+=180),p+=`<text transform="translate(${ge(T+C[0]*6)} ${ge(L+C[1]*6)}) rotate(${ge(z)})" text-anchor="middle" dominant-baseline="central" font-size="${ge(f)}" font-weight="600">${t.street(S[3])}</text>`}let v=!1;for(let S of i.s||[]){let C=qi(S[2],S[3]),T=qi(S[5],S[6]),L=qi(S[7],S[8]),R=-(L[1]-T[1]),I=L[0]-T[0],N=Math.hypot(R,I)||1;R/=N,I/=N;let z=C[0]-c,O=C[1]-u;z*R+O*I>0&&(R=-R,I=-I);let U=Math.atan2(L[1]-T[1],L[0]-T[0])*180/Math.PI;U>90&&(U-=180),U<-90&&(U+=180),S[1]||(v=!0),p+=`<text transform="translate(${ge(z+R*3.3)} ${ge(O+I*3.3)}) rotate(${ge(U)})" text-anchor="middle" dominant-baseline="central" font-size="${ge(N<8?f*.8:f*.94)}" direction="ltr">${S[1]?S[0]:"\u2248"+S[0].toFixed(1)}</text>`}return p+=`<g transform="translate(0 ${ge(-a)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${ge(f*.95)}" text-anchor="middle" font-size="${ge(f*.8)}">${t.north}</text></g>`,{svg:`<svg viewBox="${ge(-o/2)} ${ge(-l/2)} ${ge(o)} ${ge(l)}" role="img" aria-label="${t.shape}">${p}</svg>`,ap:v}}function Of(i){return`<div class="bars">${i.map(t=>`<i class="${t<3?"z":""}" style="height:${Math.max(3,t)}%"></i>`).join("")}</div><div class="bx">${i.map((t,e)=>`<span class="num">${e%3===1?e+5:""}</span>`).join("")}</div>`}function Bf(i,t="qr"){let e=Uf(i,{ecc:"M",border:0}),n=e.size,s="";for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.data[r][a]&&(s+=`M${a} ${r}h1v1h-1z`);return`<svg class="${t}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${s}" fill="#10261b"/></svg>`}function m0(i,t,e,n,s){let r=Uf(t,{ecc:"M",border:0}),a=r.size,o=s/a;i.fillStyle="#fff",i.fillRect(e-14,n-14,s+28,s+28),i.fillStyle="#10261b";for(let l=0;l<a;l++)for(let c=0;c<a;c++)r.data[l][c]&&i.fillRect(e+c*o,n+l*o,o+.4,o+.4)}var ai=4,Ts=21.5;function g0(i,t,e,n,s=400,r=58){let a=p=>{let x=(p-ai)/(Ts-ai);return(n?1-x:x)*s},o=p=>r*.72-p/90*r*.72-(p<0?p*0:0),l=[];for(let p=ai;p<=Ts+.01;p+=.25){let x=Gi(i,t,e,p).alt;l.push([a(p),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))])}let[c,u]=Xr(i,t,e),f=r*.74,h=l.map(p=>ge(p[0])+" "+ge(p[1])).join("L"),d="u"+Math.round(c*1e3);return{svg:`<svg viewBox="0 0 ${s} ${r}" preserveAspectRatio="none"><defs><clipPath id="${d}"><rect x="0" y="0" width="${s}" height="${f}"/></clipPath></defs><g clip-path="url(#${d})"><path d="M${h}L${l[l.length-1][0]} ${f}L${l[0][0]} ${f}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${ge(f)}H${s}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${h}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:p=>{let x=Gi(i,t,e,p).alt;return[n?1-(p-ai)/(Ts-ai):(p-ai)/(Ts-ai),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))/r]},r:c,s:u}}var ph=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var M=m.charCodeAt(_);b[_]=M>96?M-97:M>64?M-39:M+4}for(var w=0,_=0;_<m.length;++_)b[w++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,w)}function l(m,b,_,M,w,y,v){var S=m.exports.sbrk,C=M+3&-4,T=S(C*w),L=S(y.length),R=new Uint8Array(m.exports.memory.buffer);R.set(y,L);var I=b(T,M,w,L,y.length);if(I==0&&v&&v(T,C,w),_.set(R.subarray(T,T+M*w)),S(T-S(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var M=_.data;b.pending-=M.count,b.requests[M.id][M.action](M.value),delete b.requests[M.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),M=URL.createObjectURL(_),w=f.length;w<m;++w)f[w]=d(M);for(var w=m;w<f.length;++w)f[w].object.postMessage({});f.length=m,URL.revokeObjectURL(M)}function x(m,b,_,M,w){for(var y=f[0],v=1;v<f.length;++v)f[v].pending<y.pending&&(y=f[v]);return new Promise(function(S,C){var T=new Uint8Array(_),L=++h;y.pending+=m,y.requests[L]={resolve:S,reject:C},y.object.postMessage({id:L,count:m,size:b,source:T,mode:M,filter:w},[T.buffer])})}function g(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var M=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],M,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:M},[M.buffer])}catch(w){self.postMessage({id:b.id,count:b.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,_,M,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,_,M,r.exports[c[w]])},decodeIndexBuffer:function(m,b,_,M){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,_,M)},decodeIndexSequence:function(m,b,_,M){l(r,r.exports.meshopt_decodeIndexSequence,m,b,_,M)},decodeGltfBuffer:function(m,b,_,M,w,y){l(r,r.exports[u[w]],m,b,_,M,r.exports[c[y]])},decodeGltfBufferAsync:function(m,b,_,M,w){return f.length>0?x(m,b,_,u[M],c[w]):a.then(function(){var y=new Uint8Array(m*b);return l(r,r.exports[u[M]],y,m,b,_,r.exports[c[w]]),y})}}})();var{min:v0,max:mh,abs:So,sqrt:GE,ceil:Qy,floor:VE,tan:WE,hypot:tM}=Math,wo=2048,eM=()=>{let i=null,t=null,e=null,n=new Uint32Array(65536),s=async a=>{if(typeof DecompressionStream>"u")return null;let o=new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("deflate-raw")));return new Uint8Array(await o.arrayBuffer())},r=(a,o,l,c,u,f)=>{let h=new Uint32Array(f*2048*4),d=pt=>a.subarray(pt*o,(pt+1)*o),[p,x,g,m,b,_,M,w,y,v,S,C,T,L,R,I,N]=Array.from({length:17},(pt,J)=>d(J)),z=u/65535,O=0,U=0,$=0,W=0,K=0,it=0,ct=pt=>pt&1?-(pt+1>>1):pt>>1;for(let pt=0;pt<o;pt++){O=O+ct(p[pt]|x[pt]<<8)&65535,U=U+ct(g[pt]|m[pt]<<8)&65535,$=$+ct(b[pt]|_[pt]<<8)&65535,W=W+ct(L[pt])&255,K=K+ct(R[pt])&255,it=it+ct(I[pt])&255;let J=T[pt],ft=v[pt]|(J>>2&1)<<8,Et=S[pt]|(J>>3&1)<<8,Dt=C[pt]|(J>>4&1)<<8,dt=4*pt;h[dt]=O|U<<16,h[dt+1]=($|M[pt]<<16|w[pt]<<23|(J&3)<<30)>>>0,h[dt+2]=(K+W&255|W<<8|(it+W&255)<<16|N[pt]<<24|(ft&3)<<30)>>>0,h[dt+3]=(ft>>2|Et<<7|Dt<<16|y[pt]<<25)>>>0;let qt=3*(l+pt);i[qt]=c[0]+O*z,i[qt+1]=c[1]+U*z,i[qt+2]=c[2]+$*z}return h};onmessage=async a=>{let o=a.data;if(o.t==="init")i=new Float32Array(o.cap*3),t=new Float32Array(o.cap),e=new Uint32Array(t.buffer);else if(o.t==="get")try{let l=o.b;if(!l){let u=await fetch(o.u);if(!u.ok)throw 0;l=await u.arrayBuffer()}let c=o.raw?new Uint8Array(l):await s(l);if(!c){postMessage({t:"help",k:o.k,b:l},[l]);return}postMessage({t:"here",k:o.k}),self.held=self.held||new Map,self.held.set(o.k,c)}catch{postMessage({t:"bad",k:o.k})}else if(o.t==="put"){let l=self.held.get(o.k);if(self.held.delete(o.k),!l)return;let c=r(l,o.n,o.base,o.o,o.e,o.rows);postMessage({t:"data",k:o.k,d:c},[c.buffer])}else if(o.t==="sort"){let{r:l,d:c,id:u,c:f}=o,[h,d,p]=c,x=0;for(let _=0;_<l.length;_+=2)x+=l[_+1];let g=o.buf&&o.buf.byteLength>=x*4?new Uint32Array(o.buf):new Uint32Array(x+(x>>3)+1024);n.fill(0);let m=0;for(let _=0;_<l.length;_+=2){let M=l[_]+l[_+1];for(let w=l[_];w<M;w++)t[m++]=i[3*w]*h+i[3*w+1]*d+i[3*w+2]*p-f}for(let _=0;_<x;_++){let M=(e[_]>>>11)-520192;M=t[_]<=1||M<0?0:M>65535?65535:M,e[_]=65535-M,n[65535-M]++}let b=0;for(let _=0;_<65536;_++){let M=n[_];n[_]=b,b+=M}m=0;for(let _=0;_<l.length;_+=2){let M=l[_]+l[_+1];for(let w=l[_];w<M;w++)g[n[e[m++]]++]=w}postMessage({t:"order",id:u,n:x,o:g.buffer},[g.buffer])}}},nM=`#version 300 es
precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
uniform usampler2D uD;uniform sampler2D uB;uniform mat4 uV,uP;uniform vec2 uF,uS;uniform float uEv;layout(location=0) in uint aI;out vec2 vq;out vec4 vc;
void main(){vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);ivec2 t=ivec2(int(aI&2047u),int(aI>>11));uvec4 d=texelFetch(uD,t,0);vec4 b=texelFetch(uB,ivec2(0,t.y),0),g=texelFetch(uB,ivec2(1,t.y),0);
 vec3 p=b.xyz+vec3(float(d.x&65535u),float(d.x>>16),float(d.y&65535u))*b.w;vec4 c=uV*vec4(p,1.);gl_Position=vec4(0.,0.,2.,1.);if(c.z>-.8)return;vec4 q=uP*c;if(abs(q.x)>q.w*1.25||abs(q.y)>q.w*1.25)return;
 vec3 s=exp(${(-4.6).toFixed(3)}+vec3(float((d.y>>16)&127u),float((d.y>>23)&127u),float(d.w>>25))*${(9.1/127).toFixed(6)});
 int j=int(d.y>>30);vec3 e=(vec3(float((d.z>>30)|((d.w&127u)<<2)),float((d.w>>7)&511u),float((d.w>>16)&511u))/511.*2.-1.)*.70710678;float m=sqrt(max(0.,1.-dot(e,e)));vec4 r=j==0?vec4(m,e):j==1?vec4(e.x,m,e.yz):j==2?vec4(e.xy,m,e.z):vec4(e,m);
 float x=r.x,y=r.y,z=r.z,w=r.w;mat3 R=mat3(1.-2.*(y*y+z*z),2.*(x*y+w*z),2.*(x*z-w*y),2.*(x*y-w*z),1.-2.*(x*x+z*z),2.*(y*z+w*x),2.*(x*z+w*y),2.*(y*z-w*x),1.-2.*(x*x+y*y)),M=mat3(uV)*R;M[0]*=s.x;M[1]*=s.y;M[2]*=s.z;
 float iz=-1./c.z;vec3 r2=vec3(M[0].z,M[1].z,M[2].z),B0=uF.x*iz*(vec3(M[0].x,M[1].x,M[2].x)+c.x*iz*r2),B1=uF.y*iz*(vec3(M[0].y,M[1].y,M[2].y)+c.y*iz*r2);
 float a=dot(B0,B0)+.22,f=dot(B0,B1),h=dot(B1,B1)+.22,o=.5*(a+h),u=sqrt(max(1e-9,.25*(a-h)*(a-h)+f*f)),l1=o+u,l2=max(.05,o-u);vec2 v=abs(f)<1e-5?(a>=h?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(f,l1-a));
 vq=k*2.8284;vec2 px=k.x*min(sqrt(l1)*2.8284,900.)*v+k.y*min(sqrt(l2)*2.8284,900.)*vec2(-v.y,v.x);
 vc=vec4(float(d.z&255u),float((d.z>>8)&255u),float((d.z>>16)&255u),float((d.z>>24)&63u)*(255./63.)*g.x)/255.;gl_Position=vec4(q.xy/q.w+px/uS*2.,0.,1.);}`,iM=`#version 300 es
precision mediump float;in vec2 vq;in vec4 vc;out vec4 o;void main(){float r=dot(vq,vq);if(r>8.)discard;float a=vc.a*exp(-.5*r);o=vec4(vc.rgb*a,a);}`,sM=`#version 300 es
precision highp float;uniform mat4 uI;out vec3 d;void main(){vec2 p=vec2(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.);vec4 a=uI*vec4(p,1.,1.);d=a.xyz;gl_Position=vec4(p,1.,1.);}`,rM=`#version 300 es
precision highp float;in vec3 d;out vec4 o;void main(){float e=normalize(d).y;vec3 c=mix(vec3(.880,.905,.925),vec3(.690,.775,.870),smoothstep(-.01,.50,e));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.,1.);}`,gh=class{constructor(t,{mob:e=!1,changed:n}){this.W=t,this.mob=e,this.changed=n,this.gl=t.r.getContext(),this.ready=!1,this.busy=0,this.up=[],this.id=0,this.sent=null,this.n=0,this.buf=[],this.tick=0,this.max=e?76e4:3e6,this.r1=e?1.15:.95,this.r2=e?3.6:2.7,this.full=0,this.key="",this.bk=0,this.goal=0,this.ids=[],this.hid=null;let s=URL.createObjectURL(new Blob(["("+eM.toString()+")()"],{type:"text/javascript"}));this.wk=new Worker(s),this.wk.onmessage=r=>this.msg(r.data)}async load(t,e,n=()=>{}){this.base=t;let s=this.J=await fetch(t+"gs.json"+e).then(l=>{if(!l.ok)throw Error("no scene");return l.json()});this.v="?v="+s.v;let r=this.rows=v0(this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE),this.mob?1024:2432),a=this.gl;this.cap=r*wo,this.wk.postMessage({t:"init",cap:this.cap}),this.fr=[[0,r]],this.T=new Map,this.M=new Map,this.H=new Map,this.N=new Map,this.A=s.a.map((l,c)=>({k:"a"+c,f:l.f,n:l.n,o:l.o,e:l.e,wide:!!l.s,t:l.t&&l.t.map(u=>({k:u[0],s:u[1],n:u[2],g:u[5],...this.sq(u[0],u[3],u[4],l.s?l:s)}))}));for(let[l,c,u]of[[s.d,"s",this.T],[s.m||[],"m",this.M]])for(let[f,h,d,p,x]of l)u.set(f,{k:c+f,q:f,f:c+f,n:h,g:x,...this.sq(f,d,p,s),o:[s.x0+f.split("_")[0]*s.s,d,s.z0+f.split("_")[1]*s.s],e:s.s,st:0,use:0});if(s.b){this.hb={k:"b",f:s.b.f,n:s.b.n,o:s.b.o,e:s.b.e,st:0,h:1};for(let[l,c,u,f,h,d,p,x]of s.b.t){let g={q:l,id:l,o:u,e:f,cs:h,cn:d,x:u[0]+f/2,z:u[2]+f/2,y:(u[1]+p)/2,hx:f/2,hy:(p-u[1])/2,m:3,st:0,use:0,h:1};this.H.set(l,{...g,k:"h"+l,f:"h"+l,n:c}),x&&this.N.set(l,{...g,k:"n"+l,f:"n"+l,n:x})}}this.build();let o=0;return await Promise.all(this.A.map(l=>this.get(l).then(()=>n(++o/this.A.length)))),this.ready=!0,this.W.r.resetState(),this}sq(t,e,n,s){let[r,a]=t.split("_").map(Number);return{x:s.x0+(r+.5)*s.s,y:(e+n)/2,z:s.z0+(a+.5)*s.s,hx:s.s/2,hy:(n-e)/2,m:s.s>99?40:3}}build(){let t=this.gl,e=(a,o)=>{let l=t.createShader(a);if(t.shaderSource(l,o),t.compileShader(l),!t.getShaderParameter(l,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(l));return l},n=(a,o)=>{let l=t.createProgram();if(t.attachShader(l,e(t.VERTEX_SHADER,a)),t.attachShader(l,e(t.FRAGMENT_SHADER,o)),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))throw Error(t.getProgramInfoLog(l));return l},s=this.pg=n(nM,iM);this.L={};for(let a of["uD","uB","uV","uP","uF","uS","uEv"])this.L[a]=t.getUniformLocation(s,a);this.sk=n(sM,rM),this.sI=t.getUniformLocation(this.sk,"uI");let r=(a,o,l,c,u)=>{let f=t.createTexture();t.bindTexture(t.TEXTURE_2D,f),t.texStorage2D(t.TEXTURE_2D,1,l,a,o);for(let h of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,h,t.NEAREST);for(let h of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,h,t.CLAMP_TO_EDGE);return f};this.tD=r(wo,this.rows,t.RGBA32UI),this.tB=r(2,this.rows,t.RGBA32F),this.va=t.createVertexArray(),this.vb=t.createBuffer(),t.bindVertexArray(this.va),t.bindBuffer(t.ARRAY_BUFFER,this.vb),this.vbn=0,t.enableVertexAttribArray(0),t.vertexAttribIPointer(0,1,t.UNSIGNED_INT,0,0),t.vertexAttribDivisor(0,1),t.bindVertexArray(null),this.ve=t.createVertexArray(),this.W.r.resetState()}room(t){for(let e=0;e<this.fr.length;e++){let n=this.fr[e];if(n[1]>=t){let s=n[0];return n[0]+=t,n[1]-=t,n[1]||this.fr.splice(e,1),s}}return-1}free(t,e){this.fr.push([t,e]),this.fr.sort((n,s)=>n[0]-s[0]);for(let n=0;n<this.fr.length-1;)this.fr[n][0]+this.fr[n][1]===this.fr[n+1][0]?(this.fr[n][1]+=this.fr[n+1][1],this.fr.splice(n+1,1)):n++}drop(t){this.free(t.r,t.h_),t.st=0,this.full-=t.n}find(t){let e=t[0];return e==="b"?this.hb:e==="a"?this.A[+t.slice(1)]:{h:this.H,n:this.N,m:this.M,s:this.T}[e].get(t.slice(1))}*all(){yield*this.T.values(),yield*this.M.values(),yield*this.H.values(),yield*this.N.values()}get(t){return t.p||(t.st=1,this.busy++,t.p=new Promise((e,n)=>{t.ok=e,t.no=n}),this.wk.postMessage({t:"get",k:t.k,u:new URL(this.base+t.f+".s"+this.v,location.href).href})),t.p}msg(t){if(t.t==="help"){let e;try{e=Vm(new Uint8Array(t.b))}catch{return this.msg({t:"bad",k:t.k})}let n=e.slice();this.wk.postMessage({t:"get",k:t.k,b:n.buffer,raw:!0},[n.buffer]);return}if(t.t==="bad"){let e=this.find(t.k);this.busy--,e.st=0,e.p=null,e.bad=(e.bad||0)+1,e.no(Error("scene part"));return}if(t.t==="here"){let e=this.find(t.k),n=Qy(e.n/wo),s=this.room(n);for(;s<0;){let r=[...this.all()].filter(a=>a.st===2&&a.use<this.tick-2).sort((a,o)=>a.use-o.use)[0];if(!r)break;this.drop(r),s=this.room(n)}if(s<0){this.wk.postMessage({t:"put",k:t.k,n:0,base:0,o:[0,0,0],e:1,rows:0}),e.none=!0;return}e.r=s,e.h_=n,e.b=s*wo,this.wk.postMessage({t:"put",k:t.k,n:e.n,base:e.b,o:e.o,e:e.e,rows:n});return}if(t.t==="data"){let e=this.find(t.k);if(this.busy--,e.none){e.none=!1,e.st=0,e.p=null,e.ok();return}this.up.push([e,t.d]),this.changed(),e.k[0]==="a"&&this.attach(9);return}t.t==="order"&&(this.ord={o:t.o,n:t.n,sent:this.sent},this.sent=null,this.changed())}attach(t=1){let e=this.gl,n=!1;for(;t--&&this.up.length;){let[s,r]=this.up.shift();e.activeTexture(e.TEXTURE0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.bindTexture(e.TEXTURE_2D,this.tD),e.texSubImage2D(e.TEXTURE_2D,0,0,s.r,wo,s.h_,e.RGBA_INTEGER,e.UNSIGNED_INT,r);let a=new Float32Array(s.h_*8);for(let o=0;o<s.h_;o++)a.set([s.o[0],s.o[1],s.o[2],s.e/65535,s.h?this.op():1,0,0,0],8*o);e.bindTexture(e.TEXTURE_2D,this.tB),e.texSubImage2D(e.TEXTURE_2D,0,0,s.r,2,s.h_,e.RGBA,e.FLOAT,a),s.st=2,s.p=null,s.use=this.tick,this.full+=s.n,s.ok(),n=!0,this.key="",this.W.r.resetState()}return n}update(t,e,n){if(!this.ready)return!1;let s=this.attach(this.mob?1:2);this.tick++;let r=y=>{for(let v of n.planes){let S=v.normal;if(S.x*y.x+S.y*y.y+S.z*y.z+v.constant<-((So(S.x)+So(S.z))*(y.hx+y.m)+So(S.y)*(y.hy+y.m)))return!1}return!0},a=y=>tM(mh(0,So(t.x-y.x)-y.hx),mh(0,So(t.z-y.z)-y.hx),t.y-y.y),o=[],l=this.bk>0||this.goal?this.ids.map(y=>this.H.get(y)).filter(y=>y&&r(y)):[];for(let y of this.T.values())r(y)&&(y.d=a(y),o.push(y));for(let y of l)y.d=a(y)*.8,o.push(y);o.sort((y,v)=>y.d-v.d);let c=0,u=[],f=new Map,h=this.hid;this.pend=this.up.length;let d=y=>{y.st===0&&(y.bad||0)<3&&this.busy<(this.mob?3:6)&&this.get(y).catch(()=>{}),y.st===1&&this.pend++};for(let y of o){let v=(y.h?this.N:this.M).get(y.q),S=e/mh(1,y.d),C=S>this.r2&&c+y.n<=this.max?y:v&&S>this.r1&&c+v.n<=this.max?v:null;if(!C)continue;c+=C.n,C.use=this.tick,d(C);let T=C.st===2?C:y.st===2?y:v&&v.st===2?v:null;T&&(T.use=this.tick,f.set((y.h?"h":"")+y.q,T))}this.goal&&this.hb&&this.hb.st===0&&(this.hb.bad||0)<3&&this.get(this.hb).catch(()=>{});let p=(y,v)=>{let S=u.length;v&&(S&&u[S-2]+u[S-1]===y?u[S-1]+=v:u.push(y,v))},x=(y,v,S)=>{if(!S||!h){p(y,v);return}let C=v;for(let T of S)C-=T[2];p(y,C);for(let T of S)h.has(T[0])||p(y+T[1],T[2])};for(let y of this.A)if(y.st===2){if(!y.t){p(y.b,y.n);continue}for(let v of y.t)(y.wide||!f.has(v.k))&&r(v)&&x(y.b+v.s,v.n,v.g)}for(let[y,v]of f)y[0]!=="h"&&x(v.b,v.n,v.g);if(this.bk>0)for(let y of l){let v=f.get("h"+y.q);v?p(v.b,v.n):this.hb.st===2&&p(this.hb.b+y.cs,y.cn)}this.R=u;let g=this.W.cam,m=g.matrixWorldInverse.elements,b=[-m[2],-m[6],-m[10]],_=b[0]*t.x+b[1]*t.y+b[2]*t.z,M=u.length;for(let y=0;y<u.length;y++)M=M*31+u[y]|0;let w=b.map(y=>y.toFixed(3)).join()+[t.x,t.y,t.z].map(y=>y.toFixed(t.y<200?1:0)).join()+M;if(w!==this.key&&!this.sent){this.key=w,this.sent=w;let y=this.buf.pop();this.wk.postMessage({t:"sort",id:++this.id,r:u,d:b,c:_,buf:y},y?[y]:[])}return s||this.ord||w!==this.key}op(){let t=this.bk;return t*t*(3-2*t)}show(t,e){!this.H||!this.H.size||(t.length&&(this.ids=t),this.goal=t.length?1:0,this.now=!!e,this.key="",this.changed())}step(t){if(this.bk===this.goal)return!1;let e=this.hb;if(this.goal&&e.st!==2)return(e.bad||0)>2&&(this.goal=0),!1;this.bk=this.now?this.goal:this.goal?v0(1,this.bk+t/1.15):mh(0,this.bk-t/.6),(this.bk>.55&&!this.hid||this.bk<=.55&&this.hid)&&(this.hid=this.bk>.55?new Set(this.ids):null,this.key="");let n=this.gl,s=this.op();n.activeTexture(n.TEXTURE0),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.bindTexture(n.TEXTURE_2D,this.tB);for(let r of[e,...this.H.values(),...this.N.values()])if(r.st===2){let a=new Float32Array(r.h_*4);for(let o=0;o<a.length;o+=4)a[o]=s;n.texSubImage2D(n.TEXTURE_2D,0,1,r.r,1,r.h_,n.RGBA,n.FLOAT,a)}return this.W.r.resetState(),this.bk===0&&(this.key=""),!0}get waiting(){return!!this.sent||!!this.ord||this.up.length>0||this.goal&&this.hb.st===1}draw(t,e,n){let s=this.gl;if(!this.ready)return!1;s.disable(s.DEPTH_TEST),s.depthMask(!1),s.disable(s.CULL_FACE),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.colorMask(!0,!0,!0,!0),s.disable(s.BLEND);let r=this.mI||(this.mI=t.projectionMatrixInverse.clone());if(r.copy(t.matrixWorld),r.elements[12]=r.elements[13]=r.elements[14]=0,r.multiply(t.projectionMatrixInverse),s.useProgram(this.sk),s.uniformMatrix4fv(this.sI,!1,r.elements),s.bindVertexArray(this.ve),s.drawArrays(s.TRIANGLES,0,3),this.ord){let a=this.ord;this.ord=null,s.bindBuffer(s.ARRAY_BUFFER,this.vb);let o=new Uint32Array(a.o,0,a.n);a.n>this.vbn&&(this.vbn=a.n+(a.n>>3),s.bufferData(s.ARRAY_BUFFER,this.vbn*4,s.DYNAMIC_DRAW)),s.bufferSubData(s.ARRAY_BUFFER,0,o),this.n=a.n,this.buf.length<2&&this.buf.push(a.o)}if(this.n){s.enable(s.BLEND),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ONE_MINUS_SRC_ALPHA),s.useProgram(this.pg);let a=this.L,o=t.projectionMatrix.elements;s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.tD),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.tB),s.uniform1i(a.uD,0),s.uniform1i(a.uB,1),s.uniformMatrix4fv(a.uV,!1,t.matrixWorldInverse.elements),s.uniformMatrix4fv(a.uP,!1,o),s.uniform2f(a.uF,o[0]*e/2,o[5]*n/2),s.uniform2f(a.uS,e,n),s.bindVertexArray(this.va),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,this.n)}return s.bindVertexArray(null),s.depthMask(!0),this.W.r.resetState(),!0}};var b0=V,Zr=i=>({value:i}),{PI:aM,min:Eo,max:Qr,abs:oM,hypot:To,tan:lM,log:KE,floor:x0}=Math,_0=(i,t,e)=>i<t?t:i>e?e:i,oi={uPoly:Zr(null),uInf:Zr(null),uTile:Zr(null),uPG:Zr(1),uMax:Zr(.5),uLift:Zr(3.2)},cM=`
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
`,hM=()=>new We({colorWrite:!1,side:Ui,vertexShader:"void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xyz*(1.+2.4/max(4.,length(v.xyz))),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});function uM(){return new We({transparent:!0,depthWrite:!1,side:tn,uniforms:{uPoly:oi.uPoly,uInf:oi.uInf,uTile:oi.uTile,uPG:oi.uPG,uPx:It.uPx,uMax:oi.uMax,uNight:It.uNight,uLift:oi.uLift,...ah()},vertexShader:"attribute float aI;uniform float uLift;varying vec3 vW;flat varying float vI;void main(){vW=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:jr+"varying vec3 vW;uniform float uNight;"+cM})}function fM(i,t){let e=[],n=i.map((s,r)=>{let a=[];for(let o=0;o<s.length;o+=2){let l=s[o],c=s[o+1],u=null,f=1.1;for(let h of e){if(h.p.has(r)){To(h.x-l,h.z-c)<.05&&(u=h);continue}let d=To(h.x-l,h.z-c);d<f&&(f=d,u=h)}u||e.push(u={x:l,z:c,k:0,p:new Set}),u.p.has(r)||(u.x=(u.x*u.k+l)/(u.k+1),u.z=(u.z*u.k+c)/(u.k+1),u.k++,u.p.add(r)),a[a.length-1]!==u&&a.push(u)}return a[0]===a[a.length-1]&&a.pop(),a});for(let s=0;s<6;s++)for(let r of e){let a=null;n.forEach((o,l)=>{if(!r.p.has(l))for(let c=0;c<o.length;c++){let u=o[c],f=o[(c+1)%o.length],h=f.x-u.x,d=f.z-u.z,p=h*h+d*d;if(p<9)continue;let x=((r.x-u.x)*h+(r.z-u.z)*d)/p;if(x<.01||x>.99)continue;let g=To(r.x-u.x-h*x,r.z-u.z-d*x);g<.9&&(!a||g<a.d)&&(a={d:g,a:u,b:f,u:x})}}),a&&(r.t=a,r.x=a.a.x+(a.b.x-a.a.x)*a.u,r.z=a.a.z+(a.b.z-a.a.z)*a.u)}for(let s of e)s.y=t(s.x,s.z);for(let s=0;s<12;s++)for(let r of e)r.t&&(r.y=r.t.a.y+(r.t.b.y-r.t.a.y)*r.t.u);return n}var zf=class{constructor(t,e,n,s,r,a,o){this.k=t,this.l=e,this.x=n,this.z=s,this.s=r,this.box=new Li(new b0(n,a,s),new b0(n+r,o,s+r)),this.ch=null,this.m=null,this.st=0,this.use=0}},vh=class{constructor(t,{mob:e=!1}={}){this.W=t,this.mob=e,this.on=!1,this.g=new Rn,this.g.visible=!1,t.scene.add(this.g),this.pg=new Rn,this.g.add(this.pg),this.busy=0,this.t=0,this.pending=1,this.fr=new Ni,this.pm=new Me,this.up=[],this.loaded=0,this.changed=()=>{}}start(t,e="",n=()=>{}){this.base=t,this.v=e,this.p0=fetch(t+"index.json"+e).then(s=>s.json()).then(async s=>[s,await fetch(t+s.gr.file+"?v="+s.v).then(r=>r.arrayBuffer())]),this.air=new gh(this.W,{mob:this.mob,changed:()=>this.changed()}),this.pa=this.air.load(t,e,n);for(let s of[this.p0,this.pa])s.catch(()=>{});return this}async load(){await ph.ready;let[t,e]=await this.p0,n=this.tv="?v="+t.v,s=t.gr.w*t.gr.h,r=new Int16Array(e,s*2,t.g5.w*t.g5.h);this.near=new Float32Array(r.length);for(let a=0;a<r.length;a++)this.near[a]=r[a]/100;this.nodes=new Map;for(let a in t.t){let[o,l,c]=a.split("_").map(Number),u=t.lv[o],f=t.t[a];this.nodes.set(a,new zf(a,o,t.x0+l*u,t.z0+c*u,u,f[1],f[2]))}for(let a of this.nodes.values()){let[o,l,c]=a.k.split("_").map(Number);a.ch=[0,1,2,3].map(u=>this.nodes.get(`${o+1}_${2*l+(u&1)}_${2*c+(u>>1)}`)).filter(Boolean)}return this.roots=[...this.nodes.values()].filter(a=>a.l===0),this.J=t,this.plots(),await this.pa,this}plots(){let t=this.W,e=t.meta.plots,n=t.tid,s=n.length,r=this.J.g5,a=[],o=new Float32Array(s*4),l=Float32Array.from(this.near),c=(b,_)=>{let M=_0((b+820)/r.s,0,r.w-1.001),w=_0((_+320)/r.s,0,r.h-1.001),y=M|0,v=w|0,S=M-y,C=w-v,T=v*r.w+y;return(l[T]*(1-S)+l[T+1]*S)*(1-C)+(l[T+r.w]*(1-S)+l[T+r.w+1]*S)*C},u=fM(n.map(b=>e[b].r),c),f=[],h=[],d=[],p=2.4;u.forEach((b,_)=>{let M=b.length;o[4*_]=a.length/4,o[4*_+1]=M;let w=0;b.forEach((L,R)=>{let I=b[(R+1)%M];a.push(L.x,L.z,I.x,I.z),w+=L.x*I.z-I.x*L.z});let y=w>0?1:-1,v=f.length/3,S=(L,R)=>{let I=To(R.x-L.x,R.z-L.z);return[(R.z-L.z)/I*y,-(R.x-L.x)/I*y]};for(let L of b)f.push(L.x,L.y,L.z),h.push(_);let C=$a.triangulateShape(b.map(L=>new Gt(L.x,L.z)),[]);for(let L of C){d.push(v+L[0],v+L[1],v+L[2]);let[R,I,N]=L.map(O=>b[O]),z=(I.z-N.z)*(R.x-N.x)+(N.x-I.x)*(R.z-N.z);if(!(oM(z)<1e-6))for(let O=Qr(0,x0((Eo(R.z,I.z,N.z)+320)/r.s));O<=Eo(r.h-1,(Qr(R.z,I.z,N.z)+320)/r.s+1);O++)for(let U=Qr(0,x0((Eo(R.x,I.x,N.x)+820)/r.s));U<=Eo(r.w-1,(Qr(R.x,I.x,N.x)+820)/r.s+1);U++){let $=U*r.s-820,W=O*r.s-320,K=((I.z-N.z)*($-N.x)+(N.x-I.x)*(W-N.z))/z,it=((N.z-R.z)*($-N.x)+(R.x-N.x)*(W-N.z))/z,ct=1-K-it;K>=-.02&&it>=-.02&&ct>=-.02&&(this.near[O*r.w+U]=K*R.y+it*I.y+ct*N.y)}}let T=f.length/3;b.forEach((L,R)=>{let I=S(b[(R+M-1)%M],L),N=S(L,b[(R+1)%M]),z=I[0]+N[0],O=I[1]+N[1],U=To(z,O)||1;z/=U,O/=U;let $=p/Qr(.4,z*N[0]+O*N[1]);f.push(L.x+z*$,L.y,L.z+O*$),h.push(_)});for(let L=0;L<M;L++){let R=(L+1)%M;d.push(v+L,T+L,v+R,v+R,T+L,T+R)}});let x=(b,_,M,w,y)=>{let v=new Di(b,_,M,w,y);return v.needsUpdate=!0,v};oi.uPoly.value=x(new Float32Array(a),a.length/4,1,yn,_n),oi.uInf.value=x(o,s,1,yn,_n),oi.uTile.value=t.tt;let g=new Ee;g.setAttribute("position",new zt(f,3)),g.setAttribute("aI",new zt(h,1)),g.setIndex(d);let m=this.pm_=new me(g,uM());m.frustumCulled=!1,m.renderOrder=2,m.matrixAutoUpdate=!1,m.layers.enable(2),m.visible=!1,t.scene.add(m)}async get(t){t.st=1,this.busy++;try{let e=await fetch(this.base+t.k+".g"+this.tv).then(b=>{if(!b.ok)throw 0;return b.arrayBuffer()}),n=new DataView(e),s=b=>n.getUint32(4*b,!0),r=s(1),a=s(2),o=s(3),l=s(4),c=n.getFloat32(32,!0),u=n.getFloat32(36,!0),f=40,h=f+o+(-o&3),d=new Uint8Array(r*16),p=new Uint8Array(a*4);ph.decodeVertexBuffer(d,r,16,new Uint8Array(e,f,o)),ph.decodeIndexBuffer(p,a,4,new Uint8Array(e,h,l));let x=new Uint16Array(d.buffer),g=new Float32Array(r*3);for(let b=0;b<r;b++)g[3*b]=t.x-2+x[8*b]*u,g[3*b+1]=c+x[8*b+1]*u,g[3*b+2]=t.z-2+x[8*b+2]*u;let m=new Ee;m.setAttribute("position",new Oe(g,3)),m.setIndex(new Oe(r<65536?new Uint16Array(new Uint32Array(p.buffer)):new Uint32Array(p.buffer),1)),m.boundingBox=t.box.clone(),m.boundingSphere=t.box.getBoundingSphere(new ni),this.up.push([t,m]),this.changed()}catch{t.st=0,t.bad=(t.bad||0)+1}this.busy--}attach(){let t=this.mob?1:2,e=!1;for(;t--&&this.up.length;){let[n,s]=this.up.shift(),r=n.v=new me(s,this.ov||(this.ov=hM()));r.visible=!1,r.matrixAutoUpdate=!1,r.layers.set(4),r.renderOrder=-9,this.pg.add(r),n.st=2,this.loaded++,e=!0}return e}drop(t){this.pg.remove(t.v),t.v.geometry.dispose(),t.v=null,t.st=0,this.loaded--}update(){if(!this.on)return!1;let t=this.W,e=t.cam,n=e.position,s=this.attach();this.t++,this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let r=t.r.getPixelRatio(),a=t.h*r/(2*lM(e.fov*aM/360)),o=this.mob?4:2.6,l=[],c=[];{let p=m=>this.fr.intersectsBox(m.box),x=m=>m.s/1016*a/Qr(4,m.box.distanceToPoint(n)),g=m=>{let b=x(m);if(b>o&&m.ch.length){let _=m.ch.filter(p),M=!0;for(let w of _)w.use=this.t,w.st!==2&&(M=!1,w.st===0&&(w.bad||0)<3&&l.push([x(w)*(4-w.l),w]));if(m.st!==2&&m.st===0&&l.push([1e6,m]),M||m.st!==2&&_.every(w=>w.st===2)){for(let w of _)g(w);return}}m.st===2?c.push(m):m.st===0&&(m.bad||0)<3&&l.push([1e5+b,m])};for(let m of this.roots)p(m)&&g(m)}let u=this.shown||[],f=u.length!==c.length||c.some((p,x)=>u[x]!==p);for(let p of u)p.v&&(p.v.visible=!1);for(let p of c)p.v.visible=!0,p.use=this.t;this.shown=c,l.sort((p,x)=>x[0]-p[0]);for(let[,p]of l){if(this.busy>=(this.mob?4:8))break;p.st===0&&this.get(p)}let h=this.mob?40:127;if(this.loaded>h){let p=[...this.nodes.values()].filter(x=>x.st===2&&x.l>1&&x.use<this.t-30).sort((x,g)=>x.use-g.use);for(;this.loaded>h&&p.length;)this.drop(p.shift())}let d=this.air.update(n,a/r*Eo(devicePixelRatio||1,1.5),this.fr);return this.pending=l.length+this.busy+this.up.length+(this.air.pend||0),s||f||d||this.up.length>0}};var{PI:JE,min:Hf,max:Ao,abs:ta,tan:ZE,atan:QE}=Math,Gf=(i,t,e)=>i<t?t:i>e?e:i;var Ro=V,bh=Cn,xh=class{constructor(t,e,n,s,r){this.W=t,this.R=e,this.cam=n,this.PH=s,this.h=r,this.i=-1,this.p=new Ro,this.q=new bh,this.rate=1.35,this.best={}}async load(){let t=this.R.base,e=this.R.v,n=this.J=await fetch(t+"flights.json"+e).then(d=>d.json());this.d=new Float32Array(await fetch(t+"flights.bin"+e).then(d=>d.arrayBuffer())),this.F=n.f;let s=this.W,r=s.meta.plots,a=s.g,o=new bh,l=new Ro,c=.5/n.f,u=c/n.asp,f=this.h.mob()?.68:.85;this.best={};let h=13;for(let d in r){if(d==="225")continue;let p=r[d],x=a.at(p.c[0],p.c[1]),g=null,m=null;n.c.forEach((_,M)=>{let w=Math.ceil((_.a||0)*n.hz),y=[],v=[];for(let T=w;T<_.m;T+=6){let L=(_.o+T)*7,R=this.d;l.set(p.c[0]-R[L],x-R[L+1],p.c[1]-R[L+2]);let I=l.length();l.applyQuaternion(o.set(-R[L+3],-R[L+4],-R[L+5],R[L+6]));let N=-l.z,z=l.x/N/c,O=l.y/N/u;y.push(N>5&&ta(z)<f&&ta(O)<.8?(1-.55*Ao(ta(z)*.85/f,ta(O)))*Gf(150/I,.15,1.6):0),v.push(I)}let S=0,C=0;for(let T=0;T<y.length;T++)if(y[T]>.12){S++,C+=y[T];let L=(w+6*(T-S+1))/n.hz;if((!m||C>m.s)&&(m={i:M,t:L,s:C,D:v[T]}),S>=h){let R=0;for(let I=T-h+1;I<=T;I++)R+=y[I];(!g||R>g.s)&&(g={i:M,t:(w+6*(T-h+1))/n.hz,s:R,D:v[T-(h>>1)]})}}else S=C=0});let b=g||(m&&m.s>3?m:null);if(b){let _=n.c[b.i],M=this.d,w=Math.ceil(b.t*n.hz),y=0,v=Hf(_.m,w+n.hz*30);for(;w<v&&y<6;w++){let S=(_.o+w)*7;l.set(p.c[0]-M[S],x-M[S+1],p.c[1]-M[S+2]).applyQuaternion(o.set(-M[S+3],-M[S+4],-M[S+5],M[S+6]));let C=-l.z;y=C>5&&ta(l.x/C/c)<f*1.04&&ta(l.y/C/u)<.88?0:y+1}b.e=Ao(b.t+4,(w-y)/n.hz-.3),b.t=Ao(_.a||0,b.t-1.6),this.best[d]=b}}return this.build(),this}pose(t,e,n,s){let r=this.J.c[t],a=Gf(e*this.J.hz,0,r.m-1.001),o=a|0,l=a-o,c=this.d,u=(r.o+o)*7,f=u+7;n.set(c[u]+(c[f]-c[u])*l,c[u+1]+(c[f+1]-c[u+1])*l,c[u+2]+(c[f+2]-c[u+2])*l),s.set(c[u+3],c[u+4],c[u+5],c[u+6]).slerp(this.tq||(this.tq=new bh),0),this.tq.set(c[f+3],c[f+4],c[f+5],c[f+6]),s.slerp(this.tq,l)}build(){let t=this.v=document.createElement("video");Object.assign(t,{muted:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto",loop:!1}),t.setAttribute("playsinline",""),t.setAttribute("muted","");for(let n of["seeked","loadeddata","canplay"])t.addEventListener(n,()=>{this.last=-1,this.on&&this.h.wake()});let e=this.t=new Oa(t);e.colorSpace=kn,e.generateMipmaps=!1,e.minFilter=e.magFilter=Ze,e.flipY=!1,this.live={p:this.p,q:this.q,R:new Qt,L:new Ro(this.J.f,this.J.k,1),tex:e}}src(t){let e=this.J.c[t],n=navigator.connection||{},s=n.saveData||/2g|3g/.test(n.effectiveType||""),r=Ao(this.W.w,this.W.h*this.J.asp)*Hf(devicePixelRatio||1,2);return this.R.base+`f${e.id}.${r>1900&&!s?"h":"m"}.mp4`}open(t,e=0,n=null,s=null){e=Ao(e,this.J.c[t].a||0);let r=this.i!==t;this.i=t,r&&(this.v.src=this.src(t)),this.at=e,this.vt=void 0;let a=()=>{this.v.currentTime=e};this.v.readyState>0?a():this.v.addEventListener("loadedmetadata",a,{once:!0}),this.v.playbackRate=this.rate,this.on=!0,this.shown=!1,this.done=!1,this.t0=performance.now(),this.t1=e,this.stop=s,this.last=-1,this.focus=n,this.play(),this.put(e),this.h.wake()}view(t,e,n){this.i0=this.i,this.i=t,this.put(Hf(e,this.J.c[t].dur-.1));let[s,r,a]=this.PH.frame(this.live,n),o=this.cam.from(this.p,this.q,this.live.L.x*s,r,a);return this.i=this.i0,o}eye(){let t=new Ro(0,0,-1).applyQuaternion(this.q),e=this.W.g,n=5;for(;n<340&&this.p.y+t.y*n>e.at(this.p.x+t.x*n,this.p.z+t.z*n);)n+=2;return new Ro(this.p.x+t.x*n,e.at(this.p.x+t.x*n,this.p.z+t.z*n),this.p.z+t.z*n)}put(t){this.pose(this.i,t,this.p,this.q),this.live.R.setFromMatrix4((this.m4||(this.m4=new Me)).makeRotationFromQuaternion((this.qi||(this.qi=new bh)).copy(this.q).invert()))}play(){let t=this.v.play();t&&t.catch(e=>{this.on&&e&&e.name!=="AbortError"&&this.h.no()})}time(){return this.v.readyState>1?this.vt??this.v.currentTime:this.at}watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=!0;let t=(e,n)=>{this.vt=n.mediaTime,this.vn=performance.now(),this.on?this.v.requestVideoFrameCallback(t):this.wt=!1};this.v.requestVideoFrameCallback(t)}}step(t){if(!this.on)return!1;let e=this.v,n=e.readyState>1&&!e.paused,s=this.time(),r=performance.now()-this.t0;return this.watch(),this.shown?!this.done&&(e.ended||this.stop!=null&&s>=this.stop)?(this.done=!0,this.h.over(),!0):n||this.last!==s?(this.last=s,this.put(s),this.cam.ext&&this.cam.apply(),!0):!1:e.readyState>2&&!e.seeking&&!e.paused&&r>420&&e.currentTime>=this.t1-.3?(this.shown=!0,this.put(s),this.PH.show(this.live,this.focus||this.eye(),{ms:Gf(1500-r*.35,850,1400),run:this.cam.busy()}),this.h.began(),!0):(r>9e3&&this.h.no(),!1)}close(){this.on&&(this.shown&&this.put(this.time()),this.on=!1,this.shown=!1,this.v.pause())}};var{PI:Po,min:y0,max:As,abs:Co,hypot:M0,sin:S0,cos:w0,atan:dM,atan2:Vf,exp:_h,log:yh}=Math,nr=16/9,Sh=(i,t,e)=>i<t?t:i>e?e:i,$i=i=>({value:i}),er=V;var E0=Qt,Mh=Me,T0=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,A0=(i,t,e)=>{let n=Sh((e-i)/(t-i),0,1);return n*n*(3-2*n)},pM=i=>(i=(i+Po)%(2*Po),i<0?i+Po:i-Po),mM="varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}",gM=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uR;uniform vec3 uCP,uC,uPL,uL;uniform sampler2D uT;uniform float uK,uSoft;
void main(){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z,t=dn<-1e-5?max(0.,-h/dn):1e7;
 vec3 q=uR*(t<3e4?uCP+d*t-uC:d);float v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);n*=(1.+uL.y*min(dot(n,n),1.5))*uL.x;vec2 o=max(abs(n)-vec2(.5,${(.5/nr).toFixed(6)}),0.);float c=v>0.?1.-smoothstep(0.,.03,length(o)):0.;
 gl_FragColor=vec4(texture2D(uT,clamp(vec2(n.x+.5,.5-n.y*${nr.toFixed(6)}),.002,.998)).rgb,uK*mix(1.,c,uSoft));if(gl_FragColor.a<.004)discard;}`,wh=class{constructor(t,e,n){this.W=t,this.cam=e,this.h=n,this.on=!1,this.cur=null,this.tr=null,this.gh=null,this.fr=null,this.foc=null,this.vw={S:0,u:.5,v:.5};let s=this.u={uPI:$i(new Mh),uCR:$i(new E0),uR:$i(new E0),uCP:$i(new er),uC:$i(new er),uPL:$i(new er),uL:$i(new er),uT:$i(null),uK:$i(1),uSoft:$i(0)},r=new Ee;r.setAttribute("position",new zt([-1,-1,0,3,-1,0,-1,3,0],3));let a=new me(r,new We({uniforms:s,vertexShader:mM,fragmentShader:gM,transparent:!0,depthTest:!1,depthWrite:!1}));a.frustumCulled=!1,this.sc=new Gs,this.sc.add(a)}F(t,e){return new er(t,this.W.g.at(t,e),e)}film(){let t=this.gh;if(t)return{P:t.P,k:t.k*(1-A0(0,1,t.t))};if(!this.on)return null;let e=this.tr,n=e?e.P:this.cur;return n?{P:n,k:e?A0(.28,.94,T0(e.t)):1}:null}paint(t){let e=this.u,n=this.W.cam,s=t.P,r=n.layers.mask;n.layers.set(0),e.uPI.value.copy(n.projectionMatrixInverse),e.uCR.value.setFromMatrix4((this.m0||(this.m0=new Mh)).makeRotationFromQuaternion(n.quaternion)),e.uCP.value.copy(n.position),e.uR.value.copy(s.R),e.uC.value.copy(s.p),e.uL.value.copy(s.L),e.uT.value=s.tex,e.uK.value=t.k,e.uSoft.value=t.k<1?1:0,this.W.r.render(this.sc,n),n.layers.mask=r}see(t,e){let n=e.clone().sub(t.p).applyMatrix3(t.R),s=-n.z;if(s<4)return null;let r=n.x/s,a=n.y/s,o=(1+t.L.y*y0(r*r+a*a,1.5))*t.L.x;return{u:r*o+.5,v:.5-a*o*nr}}lo(){let t=this.fr,e=t.W-t.l-t.r,n=t.H-t.t-t.b;return As(e,n*nr)*1.012}mid(){let t=this.fr;return[(t.cl+t.W-t.cr)/2,(t.ct+t.H-t.cb)/2]}aim(t,e){let n=e&&this.see(t,e);return{S:this.lo(),u:n?n.u:.5,v:n?n.v:.5}}put(t){let e=this.fr,n=.994*.5*t.S,s=n/nr,[r,a]=this.mid();return[Sh(r+(.5-t.u)*t.S,e.W-e.r-n,e.l+n),Sh(a+(.5-t.v)*t.S/nr,e.H-e.b-s,e.t+s)]}frame(t,e){this.fr={...this.h.free()};let n=this.aim(t,e);return[n.S,...this.put(n)]}clamp(){let t=this.vw,[e,n]=this.mid();t.S=this.lo();let[s,r]=this.put(t);return t.u=.5-(s-e)/t.S,t.v=.5-(r-n)*nr/t.S,[s,r]}proj(t,e,n,s,r){let a=this.W,o=2,l=9e3,c=2*t.L.x*e;return r.set(c/a.w,0,1-2*n/a.w,0,0,c/a.h,2*s/a.h-1,0,0,0,-(l+o)/(l-o),-2*l*o/(l-o),0,0,-1,0)}show(t,e,n={}){let s=this.W.cam;this.gh=null,this.foc=e,this.fr={...this.h.free()},this.vw=this.aim(t,e),this.tr={P:t,from:{p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},t:0,ms:this.h.still()?0:n.ms||1100,F:e.clone(),run:n.run},this.on=!0,this.cam.tw=null,this.cam.spin=!1,this.cam.ext=r=>this.drive(r),this.plane(e),this.h.enter(),this.tr.ms||this.land(),this.h.wake()}land(){this.cur=this.tr.P,this.tr=null,this.cam.apply()}drop(t=460){if(!this.on)return;let e=this.film(),n=e&&e.P;this.tr=null,this.on=!1,this.cur=null,this.foc=null,this.cam.ext=null,It.uTall.value=1,this.gh=n&&e.k>.02?{P:{p:n.p.clone(),q:n.q.clone(),R:n.R.clone(),L:n.L,tex:n.tex},k:e.k,t:0,ms:this.h.still()?1:t}:null,this.h.left(),this.h.wake()}plane(t){let e=this.W.g,n=45,s=(e.at(t.x+n,t.z)-e.at(t.x-n,t.z))/(2*n),r=(e.at(t.x,t.z+n)-e.at(t.x,t.z-n))/(2*n),a=0,o=0;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let u=t.x+l*15,f=t.z+c*15;a+=e.at(u,f)-s*u-r*f,o++}this.u.uPL.value.set(s,r,a/o)}drive(t){let e=this.tr,n=e?e.P:this.cur,[s,r]=this.clamp(),a=this.proj(n,this.vw.S,s,r,this.m1||(this.m1=new Mh)),o=n.p,l=n.q;if(e&&e.t<1){let f=e.run?1-(1-e.t)**3:T0(e.t),h=e.F,d=e.from,p=d.p.clone().sub(h),x=n.p.clone().sub(h),g=M0(p.x,p.z),m=M0(x.x,x.z),b=Vf(p.x,p.z),_=b+pM(Vf(x.x,x.z)-b)*f,M=_h(yh(As(1,g))*(1-f)+yh(As(1,m))*f),w=_h(yh(As(1,p.y))*(1-f)+yh(As(1,x.y))*f);o=new er(h.x+M*S0(_),h.y+w,h.z+M*w0(_)),l=d.q.clone().slerp(n.q,f);let y=this.m2||(this.m2=new Mh),v=y.elements,S=d.m.elements,C=a.elements;for(let N=0;N<16;N++)v[N]=S[N]+(C[N]-S[N])*f;let T=(N,z,O)=>{let U=h.clone().sub(N).applyQuaternion(z.clone().invert());return U.z>-1?null:[(O[0]*U.x+O[8]*U.z)/-U.z,(O[5]*U.y+O[9]*U.z)/-U.z]},L=T(d.p,d.q,S),R=T(n.p,n.q,C),I=T(o,l,v);L&&R&&I&&As(Co(L[0]),Co(L[1]))<1.6&&(v[8]+=I[0]-(L[0]+(R[0]-L[0])*f),v[9]+=I[1]-(L[1]+(R[1]-L[1])*f)),t.projectionMatrix.copy(y)}else t.projectionMatrix.copy(a);t.position.copy(o),t.quaternion.copy(l),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.fov=2*dM(1/t.projectionMatrix.elements[5])*180/Po,t.near=2,t.far=9e3,t.updateMatrixWorld(),It.uCam.value.copy(t.position);let c=new er(0,0,-1).applyQuaternion(t.quaternion),u=Vf(-c.x,-c.z);It.uAz.value.set(w0(u),S0(u)),It.uTall.value=Sh(.62/As(.2,-c.y),1,1.75)}step(t){if(this.gh&&(this.gh.t+=t*1e3/this.gh.ms,this.gh.t>=1&&(this.gh=null),!this.on))return!0;if(!this.on)return!1;let e=!1,n=this.h.free(),s=this.fr;for(let a in n){let o=n[a]-s[a];Co(o)>.4?(s[a]=a==="W"||a==="H"||this.h.still()?n[a]:s[a]+o*(1-_h(-t*10)),e=!0):s[a]=n[a]}let r=this.tr;if(r)r.t=y0(1,r.t+t*1e3/As(1,r.ms)),e=!0,r.t>=1&&this.land();else if(this.cur){let a=this.foc&&this.see(this.cur,this.foc),o=a&&a.u>0&&a.u<1?a.u:.5,l=a&&a.v>0&&a.v<1?a.v:.5,c=1-_h(-t*2),u=this.vw.u,f=this.vw.v;this.vw.u+=(o-u)*c,this.vw.v+=(l-f)*c,this.clamp(),Co(this.vw.u-u)+Co(this.vw.v-f)>1e-4&&(e=!0)}return e&&this.cam.apply(),e}};var Wf=new URL(import.meta.url).search,at=i=>document.getElementById(i),Cs=new URLSearchParams(location.search),vM=new URLSearchParams(location.hash.slice(1)),Qe=document.documentElement,bM="962797033330",Zf="+962797033330",No=location.origin+location.pathname.replace(/index\.html$/,"");var xM="https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA",Uo={get(i){try{return localStorage.getItem("gl3d_"+i)}catch{return null}},set(i,t){try{localStorage.setItem("gl3d_"+i,t)}catch{}}},P={v:"home",pid:null,gid:-1,crit:null,res:null,near:!1,q:"",chip:"",sort:"asc",list:[],h:12,day:0,live:!0,o:{...Jm},season:0,eye:1,hov:null,tv:Cs.has("tv"),still:matchMedia("(prefers-reduced-motion:reduce)").matches,home:!0,hero:!0,bm:Cs.has("built")?1:0,fid:null},ea=Cs.get("view")==="draw",Se=null,ae=null,we=null,Lt=!1,$e=null,F=Sn.ar,en,bt,nt,G,Be,Is;var Yt=!1,Rh,Qf=[],li="peek",ji=0,Jn={},Ue=!0,sr=0,Ch=0,O0=0,On=null,Xi=null,ir=null,Rs=0,Vn=null,Kf=[],Le=null,na=null,qf=0,Ln=1,Uh=matchMedia("(pointer:coarse)").matches,Wn=(i,t,e)=>i<t?t:i>e?e:i,$f=(i,t,e)=>{let n=Wn((e-i)/(t-i),0,1);return n*n*(3-2*n)},B0=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ds=i=>`https://wa.me/${bM}?text=${encodeURIComponent(i)}`;var R0=i=>{let t=Math.round(i*60);return Math.floor(t/60)%24+":"+String(t%60).padStart(2,"0")},ci=(i,t="",e="")=>{let n=[i&&"plot="+i,e,F===Sn.en&&"lang=en"].filter(Boolean).join("&");return No+(n?"?"+n:"")+(t?"#"+t:"")},z0=i=>`https://www.google.com/maps/dir/?api=1&destination=${i.ll[0]},${i.ll[1]}`,H0=i=>!!i&&Object.entries(en.vst[i]||{}).every(([t,e])=>bt[t]&&bt[t].st===e),td=i=>F===Sn.en?i.replace(/،/g,","):i,oa=i=>i.a?`${Gn(i.a)} ${F.m2}`:"",zo=i=>Gn(Math.round(i.a*en.price/10)*10),_M=()=>{let i=wf();return[[i.y,i.m,i.d],[i.y,6,21],[i.y,12,21]]},kh=()=>_M()[P.day],Ph="",Io=[];function G0(){let i=nt.night>.55&&!Lt?"1":"0";Qe.dataset.n!==i&&(Qe.dataset.n=i,document.querySelector("meta[name=theme-color]").content=i==="1"?"#152132":"#eef3f0")}function Zn(i,t=!0){P.h=i;let e=kh();nt.setSun(e[0],e[1],e[2],i),G0(),t&&V0(),nt.sunMark(Rs),Ue=!0,Oh()}function Ih(i,t=1200,e){if(Lt){e&&e();return}if(P.still||t<=0){Zn(i),e&&e();return}On={a:P.h,b:i,t:0,ms:t,then:e},be()}function ed(){let i=kh();na=g0(i[0],i[1],i[2],F.dir==="rtl"),at("sD").innerHTML=na.svg+'<i id="sK"></i>',nt&&nt.path(i[0],i[1],i[2]),at("sS").innerHTML=F.days.map((t,e)=>`<button data-a="day" data-i="${e}" class="${P.day===e?"on":""}">${t}</button>`).join(""),V0()}function V0(){if(!na)return;let i=P.h,[t,e]=[na.r,na.s],n=F.parts,s=i<t-1.3||i>=21.5?0:i<t+.1?1:i<t+2.6?2:i<11.6?3:i<14.2?4:i<e-.7?5:i<e+.45?6:7;at("sT").textContent=R0(i),at("sP").textContent=n[s];let[r,a]=na.at(Wn(i,ai,Ts));a=Math.min(a,.74),r=Wn(r,.035,.965);let o=at("sK");o.style.cssText=`position:absolute;left:${r*100}%;top:${a*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${nt&&nt.alt>-1?"var(--go)":"var(--bg)"};border:2px solid ${nt&&nt.alt>-1?"var(--bg)":"var(--go)"};box-shadow:0 0 0 1.5px var(--go)`,at("sD").setAttribute("aria-valuenow",Math.round(i*60)),at("sD").setAttribute("aria-valuetext",R0(i)+" "+n[s]),at("sD").setAttribute("aria-label",F.sunT)}function yM(){let i=at("sD"),t=!1,e=s=>{let r=i.getBoundingClientRect(),a=Wn((s-r.left)/r.width,0,1);F.dir==="rtl"&&(a=1-a),P.live=!1,On=null,Zn(ai+a*(Ts-ai)),be()};i.addEventListener("pointerdown",s=>{Le||(t=!0,i.setPointerCapture(s.pointerId),at("sunbar").classList.add("open"),ia=1,e(s.clientX),an(!1))}),i.addEventListener("pointermove",s=>t&&e(s.clientX));let n=()=>{t=!1,ia=0,be()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("keydown",s=>{let r=(s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0)*(F.dir==="rtl"?-1:1)||(s.key==="ArrowUp"?1:s.key==="ArrowDown"?-1:0);r&&(s.preventDefault(),P.live=!1,Zn(Wn(P.h+r*.25,ai,Ts)),be())})}var ia=0;function be(){O0=performance.now(),!sr&&!document.hidden&&(Ch=performance.now(),sr=requestAnimationFrame(Bh))}var Oh=()=>{!sr&&!document.hidden&&(Ch=performance.now(),sr=requestAnimationFrame(Bh))},MM=i=>!P.still&&(P.tv||Le||i-O0<45e3),Lo=0,Eh=[],C0=0,P0=0,sa=!1,Xf=0,SM=0,I0=!1;function Bh(i){if(P.shoot){sr=0;return}sr=-1;let t=(i-Ch)/1e3;Ch=i;let e=t;t=Wn(t,0,.1);let n=!1;if(G.step(t)&&(n=!0,Ue=!0),ae&&ae.step(t)&&(n=Ue=!0),we&&we.step(t)&&(n=Ue=!0),Lt){Se.air.step(t)&&(n=Ue=!0);let a=Se.air.goal&&Se.air.bk===0||ae.on&&!ae.shown&&i-ae.t0>1500;a!==I0&&(I0=a,Qe.classList.toggle("busy",!!a))}let s=we&&we.on&&!we.tr;if(Se&&Se.on&&(s?i-C0>320&&(C0=i,Se.update()):(Ue||Se.pending||Se.air.waiting)&&Se.update()&&(Ue=!0)),On){On.t+=t*1e3;let a=Wn(On.t/On.ms,0,1),o=a<.5?2*a*a:1-(-2*a+2)**2/2;if(Zn(On.a+(On.b-On.a)*o),n=!0,a>=1){let l=On.then;On=null,l&&l()}}Xi&&(Xi.t+=t,It.uGrow.value=Wn(Xi.t/Xi.d,0,1),nt.dirtyShadow=!0,Ue=n=!0,Xi.t>=Xi.d&&(Xi=null,It.uGrow.value=1)),ir!==null&&(ir+=t/.9,Be.grow(ir),Ue=n=!0,ir>=1&&(ir=null)),nd(t)&&(n=Ue=!0),Math.abs(ia-Rs)>.01?(Rs+=(ia-Rs)*(1-Math.exp(-t*6)),nt.sunMark(Rs),n=Ue=!0):Rs!==ia&&(Rs=ia,nt.sunMark(Rs),Ue=!0),Le&&Le.tick&&Le.tick(t);let r=!Lt&&MM(i);if(r?(It.uTime.value+=t,!n&&Yt?Lo^=1:Lo=0,(!Lo||n)&&(nt.moveCars(n||!Yt?t:t*2),Ue=!0)):Lo=0,Lt&&wM(n,i,s),Lt&&(nt.house3=!!(Be.pl&&P.pid&&bt[P.pid])),Ue&&!(Lo&&!n)){if(nt.dirtyShadow&&(!Lt||nt.house3)){let a=G.s;G.k>.55&&G.st?nt.fitShadow(G.st.x,G.st.z,190):Lt?nt.fitShadow(bt[P.pid].c[0],bt[P.pid].c[1],120):nt.fitShadow(a.x,a.z,a.D)}if(nt.render(),EM(),Ue=!1,(n||r)&&(Eh.push(e),Eh.length>=20)){let a=Eh.slice().sort((o,l)=>o-l)[10];if(Eh=[],a>.034&&a<.5){if(++qf>1){qf=0,Xf=0;let o=Yt?.9:.85;!Lt||s?Ln>o&&(Ln=Math.max(o,Ln-.25)):++SM&1&&Ln>o?Ln=Math.max(o,Ln-.25):Se.air.max=Math.max(3e5,Se.air.max*.72),Ue=!0,Lt||nt.resize(nt.w,nt.h,Ln)}}else qf=0,a<.0185&&Lt&&!s&&Ln<L0()&&++Xf>7&&(Xf=0,Ln=Math.min(L0(),Ln+.2),Ue=!0)}}sr=n||r||Ue||Le||sa===null||ae&&ae.on&&!ae.shown||Se&&Se.on&&!s&&(Se.pending||Se.air.waiting)?requestAnimationFrame(Bh):0}var L0=()=>Math.min(devicePixelRatio||1,Yt?1.75:1.6);function wM(i,t,e){i&&!e?(P0=t,sa=!1):sa||(sa=e||t-P0>420?!0:null);let n=sa?Math.max(Ln,Math.min(devicePixelRatio||1,e?2:2.2)):Ln;nt.r.getPixelRatio()!==n&&(nt.resize(nt.w,nt.h,n),Ue=!0)}function nd(i){let t=$f(300,1500,G.s.D),e=G.k,n=P.pid,s=P.res,r=new Set(s?s.map(x=>x.id):[]),a=P.gid>=0?new Set(en.groups[P.gid]):null,o=!1,l=P.still?1:1-Math.exp(-i*7);nt.tid.forEach((x,g)=>{let m=bt[x],b=Qf[g],_=.6+t*6.5,M=0,w=.95;m.st==="S"||n&&(P.v==="build"||P.v==="plot"&&e>.4)&&x===n?(_=0,w=0):e>.3?(_=.05,w=Math.max(0,.5*(1-e))):n&&P.v!=="home"?x===n?(_=.35,M=.35,w=.66):(_*=.6,w=P.v==="build"?.55:.9):a?a.has(x)&&m.st==="A"?(_+=5+t*9,M=.45):(_=.2,w=.34):s&&(r.has(x)?(_+=3+t*11,M=.4):(_=.2,w=.34)),Vn&&Vn.t-1.5-(m.c[0]+800)/1600*1.3<0&&(_=0,w=0),P.hov===x&&(_+=1.2+t*5,M=Math.max(M,.6)),Lt&&(_=0,w=m.st==="S"?0:n&&x===n?.62:Math.max(w,.5),e>.3&&(w*=1-e*.7),(P.v==="build"&&x===n||P.bm&&$e&&$e[x])&&(w=0));let y=[_,m.st==="A"?1:0,M,w];for(let v=0;v<4;v++){let S=y[v]-b[v];Math.abs(S)>.004?(b[v]+=v===1?S:S*l,o=!0):b[v]=y[v],nt.td[4*g+v]=b[v]}}),o&&(nt.tt.needsUpdate=!0,(G.s.D<900||Vn)&&(nt.dirtyShadow=!0));let c=we&&we.on?200:Lt?G.o.D*1.35:G.s.D,u=Lt?3.2+30*$f(330,950,c):3.2,f=1-e*.75,h=$f(720,470,c);It.uLab.value!==f&&(It.uLab.value=f,o=!0),Math.abs(It.uArea.value-h)>.004&&(It.uArea.value=h,o=!0);{let x=oi.uLift,g=u-x.value;Math.abs(g)>.05?(x.value+=g*l,o=!0):x.value=u,Lt&&(It.uNear.value=x.value+1.3)}let d=P.pid&&(P.v==="plot"||P.v==="villa")?P.v==="plot"?1-e*.45:1:P.v==="build"?.35:0,p=nt.pU.uK;return Math.abs(p.value-d)>.004?(p.value+=(d-p.value)*l,o=!0):p.value=d,nt.dimM&&(nt.dimM.visible=P.v==="plot"&&e<.5&&!(P.bm&&$e&&$e[P.pid])),Vn&&(Vn.t+=i),o}function id(){let i=bt[225],t=(e,n,s,r={})=>{let a=document.createElement("div");a.className="pin",a.innerHTML=s,at("pins").append(a),Kf.push({e:a,x:e,z:n,...r,up:r.y??12})};at("pins").innerHTML="",Kf=[],t(i.c[0],i.c[1],`<button class="v" data-a="villa">${F.vTag}</button>`,{y:15,on:()=>(P.v==="home"&&!P.res&&!Le||Lt&&P.v==="villa")&&!(we&&we.on)&&G.k<.2&&!Vn}),t(-520,-35,`<button data-a="park">${F.park}</button>`,{y:13,on:()=>P.v==="home"&&!(we&&we.on)&&G.k<.2&&!P.res&&!Vn&&!Le});for(let[e,n,s]of[["\u0639\u0628\u062F\u0648\u0646","Abdoun",24],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","Queen Alia Airport",136],["\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u064A\u062A","Dead Sea",249]]){let r=s*Math.PI/180;t(0,0,`<span>${F===Sn.ar?e:n}</span>`,{az:r,on:()=>G.k>.9&&P.from!=="build"})}}function EM(){let i=nt.w,t=nt.h,e=nt.cam,n=e.projectionMatrix.elements,s=e.matrixWorldInverse.elements;for(let r of Kf){let a=r.on(),o=r.x,l=a?nt.g.at(r.x,r.z)+r.up:0,c=r.z;if(a&&r.az!==void 0&&G.st){let u=G.st,f=r.az*180/Math.PI;o=u.x+Math.cos((f-124.4)*Math.PI/180)*2500,c=u.z+Math.cos((f-214.4)*Math.PI/180)*2500,l=e.position.y+95}if(a){let u=s[0]*o+s[4]*l+s[8]*c+s[12],f=s[1]*o+s[5]*l+s[9]*c+s[13],h=s[2]*o+s[6]*l+s[10]*c+s[14];if(h>-1)a=!1;else{let d=((n[0]*u+n[8]*h)/-h*.5+.5)*i,p=(.5-(n[5]*f+n[9]*h)/-h*.5)*t;d<-40||d>i+40||p<30||p>t+30||tg(d,p)?a=!1:r.e.style.transform=`translate(${d.toFixed(1)}px,${(p-(r.az===void 0?26:0)).toFixed(1)}px)`}}r.v!==a&&(r.v=a,r.e.style.display=a?"":"none")}if(G.st&&Rh){let r=jm(-Math.sin(G.st.a),-Math.cos(G.st.a));Rh.textContent=F.DN[["N","NE","E","SE","S","SW","W","NW"][Math.floor((r+22.5)/45)%8]]}$M()}var Th=(i,t)=>{let e=bt[i],n=t&&t.length?t:AM(i);return`<button class="row ${e.st}" data-a="plot" data-id="${i}">${p0(e)}<span><span class="n num">${i}</span><span class="tg" style="display:block">${n.map(TM).join("\u060C ").replace(/، /g,F===Sn.ar?"\u060C ":", ")}</span></span><span class="r"><span class="a">${oa(e)}</span><br><span class="p">${e.a?F.from(zo(e)):F.R}</span></span></button>`},TM=i=>Array.isArray(i)?i[0]==="proj"?F.tags.proj(F.gN[i[1]]):F.tags[i[0]](i[1]):F.tags[i],AM=i=>{let t=Is[i],e=[];return t.corner?e.push("corner"):t.two&&e.push("two"),t.walk<420&&e.push("park"),t.open>=46&&e.push("open"),t.flat&&e.push("flat"),e.length<2&&t.wide>=16&&e.push(["wide",t.wide]),!Lt&&e.length<2&&t.film&&H0(bt[i].vid)&&e.push("film"),e.slice(0,2)},cs=()=>Object.keys(bt).filter(i=>bt[i].st==="A"),W0=()=>Object.keys(bt).filter(i=>bt[i].st==="R");function sd(){at("vHome").innerHTML=`<h1>${F.h1}</h1><p class="sub" id="subT">${Lt?rn.sub:F.sub}</p><div class="ask">${jt("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${F.askL}" placeholder="${F.ask}" value="${B0(P.q)}"><button id="qx" data-a="qx" aria-label="${F.clear}" hidden>${jt("x")}</button>${ng?`<button id="mic" data-a="mic" aria-label="${F.mic}">${jt("mic")}</button>`:""}</div>
  <div class="chips" id="chips">${F.chips.map(i=>`<button data-a="chip" data-c="${i[0]}" class="${P.chip===i[0]?"on":""}">${i[1]}</button>`).join("")}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${F.sort}">${F.sorts.map(i=>`<option value="${i[0]}" ${P.sort===i[0]?"selected":""}>${i[1]}</option>`).join("")}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`,at("q").addEventListener("input",i=>{P.chip="",zh(i.target.value)}),at("q").addEventListener("keydown",i=>{i.key==="Enter"&&(i.target.blur(),P.crit&&P.crit.id?q0(P.crit.id):Yt&&Bn("mid"))}),at("q").addEventListener("focus",()=>{an(!1),Yt&&li==="peek"&&Bn("mid")}),at("sort").addEventListener("change",i=>{P.sort=i.target.value,ls()}),ls()}function ls(){let i=P.chip==="proj"&&!P.q,t;if(at("chips").querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.c===P.chip)),at("qx").hidden=!P.q,at("sort").hidden=i||P.near,i){at("cnt").textContent=F.gT,at("rows").innerHTML=`<p class="no" style="margin:0 0 10px">${F.gSub}</p><div class="rows">${en.groups.map((n,s)=>{let r=n.filter(o=>bt[o].st==="A"),a=r.reduce((o,l)=>o+(bt[l].a||0),0);return`<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${s}"><span><span class="n">${F.grp} ${F.gN[s]}</span><span class="tg num" style="display:block">${n.join(", ")}</span></span><span class="r"><span class="a">${Gn(a)} ${F.m2}</span><br><span class="p">${F.gAv(r.length,n.length)}</span></span></button>`}).join("")}</div>`,at("ft").innerHTML="";return}let e={asc:(n,s)=>bt[n].a-bt[s].a,desc:(n,s)=>bt[s].a-bt[n].a,num:(n,s)=>n-s}[P.sort];if(P.res){let s=P.crit&&(P.crit.want.length||P.crit.near)&&P.sort==="asc"?P.res:[...P.res].sort((r,a)=>e(r.id,a.id));at("cnt").textContent=P.near?F.matchN(0):F.matchN(s.length),at("rows").innerHTML=(P.near?`<div class="none"><p>${F.none}</p><a class="bt" target="_blank" rel="noopener" href="${Ds(F.noneM(P.q))}">${jt("wa")}${F.noneB}</a></div>`:"")+`<div class="rows">${s.map(r=>Th(r.id,r.tags)).join("")}</div>`}else{t=cs().sort(e),at("cnt").innerHTML=F.availN(t.length);let n=W0().sort((s,r)=>s-r);at("rows").innerHTML=`<div class="rows">${t.map(s=>Th(s)).join("")}${n.map(s=>Th(s,[])).join("")}</div>`}at("ft").innerHTML=`<button class="bt" data-a="about">${F.more}</button>`}function zh(i,t={}){P.q=i,P.gid=-1;let e=Qm(i,en.price);if(P.crit=e,P.near=!1,!i.trim()||e.empty&&!e.id)P.res=null,i.trim()&&!e.id&&i.trim().length>2&&(P.res=null);else if(e.want.includes("villa")&&!e.want.includes("proj")){if(P.res=null,t.go)return Ls()}else if(e.id||e.idm){let n=e.id||e.idm;P.res=bt[n]&&bt[n].st!=="S"&&bt[n].st!=="U"?[{id:n,s:1,tags:[]}]:[],P.res.length||(P.res=null)}else P.res=uh(e,cs(),bt,Is,en.groups),P.res.length||(P.near=!0,P.res=e0(e,cs(),bt,Is,en.groups));ls(),P.res&&P.res.length&&!t.noFly&&Oo(P.res.map(n=>n.id)),be()}function q0(i){if(i==="225")return Ls();bt[i]&&(bt[i].st==="A"||bt[i].st==="R")?ca(i):us(F.noFind(i))}function RM(i){if(an(!1),i==="villa")return Ls();if(P.chip===i){P.chip="",P.q="",at("q").value="",P.res=null,P.gid=-1,ls(),hs();return}if(P.chip=i,P.q="",at("q").value="",P.gid=-1,i==="proj")P.res=en.groups.flat().filter(t=>bt[t].st==="A").map(t=>({id:t,s:1,tags:[]})),P.crit=null,ls(),Oo(P.res.map(t=>t.id)),Yt&&Bn("mid");else{let t={s600:{max:600,want:[]},corner:{want:["corner"]},park:{want:["park"]},open:{want:["open"]},morning:{want:["morning"]}}[i];P.crit={text:"",...t},P.res=uh(P.crit,cs(),bt,Is,en.groups),P.near=!1,ls(),Oo(P.res.map(e=>e.id))}be()}function pa(i,t){P.v=t,at("vHome").hidden=!0;let e=at("vSub");e.hidden=!1,e.innerHTML=td(i),at("scroll").scrollTop=0,at("bList").hidden=!P.list.length,requestAnimationFrame(()=>fs()),Ue=!0,be()}var CM=(i,t,e)=>{let n=ci(i,t,e),s=i?F.shareT(i):F.shareAll;navigator.share&&Uh?navigator.share({title:s,text:s,url:n}).catch(()=>{}):(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>us(F.copied)).catch(()=>window.open(Ds(s+`
`+n),"_blank","noopener"))},ko=(i,t=6)=>{let e=[];for(let n=0;n<i.r.length;n+=2){let s=nt.g.at(i.r[n],i.r[n+1]);e.push([i.r[n],s,i.r[n+1]],[i.r[n],s+t,i.r[n+1]])}return e},PM=(i,t)=>{let e=(t-i)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),i+e};function $0(i){let t=i.fr.filter(e=>e[3]).sort((e,n)=>n[3]*1.2+n[0]*.2-e[3]*1.2-e[0]*.2)[0]||i.fr[0];return Math.atan2(t[6],t[7])}function ma(i,t={}){let e=bt[i],n=$0(e)+(t.da??.34),s=G.fit(n,t.p??.86,t.f??30,ko(e,t.h??3));return s.D*=t.k??(Yt?1.32:1.75),s}function Oo(i){if(!i.length)return;let t=i.flatMap(s=>ko(bt[s],10)),e=G.s,n=G.fit(Lt?e.a:G.home.a,Lt?.62:Wn(e.p,.7,.95),G.home.f,t);n.D=Math.max(n.D*1.16,Lt?170:260),n.D>G.home.D*.93&&Object.assign(n,G.home),P.home=n.D>=G.home.D*.93,Qn(),G.fly(n,{ms:Lt?1700:1300})}function hs(i=Lt?2200:1500){P.home=!0,G.spin=!1,Qn(),G.fly(G.home,{ms:i,then:()=>{Lt&&P.v==="home"&&(G.spin=.5)}})}function la(i,t={}){let e=bt[i],n=G.fit(G.side(e.c[0],e.c[1],t.a??G.s.a,i==="225"?Math.PI:.9),.5,G.home.f,ko(e,i==="225"?11:3));return n.D=Math.max(n.D*(t.k??(Yt?1.45:2.1)),t.min??92),n.p=t.p??G.low(n.D)+.04,n}function ca(i,t={}){let e=bt[i];if(!e)return;an(!1),Be.pl&&Be.hide(),P.pid=i,P.hov=null,nt.pick(i);let n=Is[i],s=e.st==="A",r=oa(e),a=e.fr.filter(p=>p[3]),o=!Lt&&H0(e.vid),l=n.g,c=kf(e,F,P.season),u=e.nb.filter(p=>bt[p]&&bt[p].st==="A"),f=P.list.includes(i),h=ci(i),d=[[n.corner?F.fCorner:n.two?F.fFront2:F.fFront,n.corner?F.fCornerV(a[0][3],a[1][3]):a.map(p=>`${F.D[p[2]]}\u060C ${F.street(p[3])}`).join("<br>")]];n.corner&&d.push([F.cmp[2],a.map(p=>F.D[p[2]]).join("\u060C ")]),d.push([F.fSun,F.fSunV(Math.round(e.sun[0]),Math.round(e.sun[2]))],[F.fView,F.fViewV(Math.round(e.op/5)*5,F.DN[e.vd])],[F.fWalk,F.fWalkV(e.wk<60?1:Math.max(2,Math.round(e.wk/78)),Gn(Math.round(e.wk/10)*10))],[F.fLevel,n.flat?F.fLevelF:F.fLevelV(Math.round(e.dh),F.DN[e.dn])]),u.length&&d.push([F.fNb,u.map(p=>`<button class="num" data-a="plot" data-id="${p}">${p}</button>`).join("")]),l>=0&&d.push([F.grp+" "+F.gN[l],`<button data-a="group" data-i="${l}">${F.gAv(en.groups[l].filter(p=>bt[p].st==="A").length,en.groups[l].length)}</button>`]),pa(`<div class="peek"><div class="hd"><div><span class="l">${F.plot}</span><div class="big">${i}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${i}" aria-label="${F.share}">${jt("share")}</button><button class="bt sq" data-a="home" aria-label="${F.close}">${jt("x")}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${e.st}">${F[e.st]}</span>${r?`<span class="ar">${r}</span>`:""}</div>
   ${s?`<div class="pc" style="margin-top:4px"><b>${F.from(zo(e))}</b><small>${F.fromS(en.price)}</small></div>`:""}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${Ds(s?F.waPlot(i,r,h):F.waRes(i,h))}">${jt("wa")}${s?F.wa:F.resB}</a><a class="bt sq" href="tel:${Zf}" aria-label="${F.call}">${jt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${z0(e)}" aria-label="${F.route}">${jt("route")}</a><button class="bt sq ${f?"on":""}" data-a="save" data-id="${i}" aria-pressed="${f}" aria-label="${f?F.saved:F.save}">${jt("heart")}</button></div></div>
   <div class="try">${Lt?"":`<button data-a="stand" data-id="${i}">${jt("eye")}${F.stand}<small>${F.standT}</small></button>`}${s?`<button data-a="build" data-id="${i}">${jt("house")}${F.build}<small>${F.buildT}</small></button>`:""}${o?`<button data-a="film">${jt("play")}${F.film}<small>${en.vdate[e.vid]?F.filmT(en.vdate[e.vid]):""}</small></button>`:""}</div>
   <div id="film"></div>
   ${s?`<h2>${F.shape}</h2><div class="fig">${c.svg}</div>${c.ap?`<p class="no">${F.appr}</p>`:""}`:""}
   <h2>${F.facts}</h2><dl class="fx">${d.map(p=>`<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join("")}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${F.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${P.season?"":"on"}">${F.sw}</button><button data-a="season" data-i="1" class="${P.season?"on":""}">${F.ss}</button></div></div><div id="bars">${Of(e.lit[P.season?2:0])}</div>
   <p class="no">${F.factNote}</p>${s?`<div class="ft"><button class="bt" data-a="card" data-id="${i}">${jt("photo")}${F.card}</button></div>`:""}<p class="no">${F.off}</p>`,"plot"),G.k>0&&!t.keep&&G.leave(900),P.home=!1,Bn("peek"),t.noFly||requestAnimationFrame(()=>{fs(),Lt?rd(i):G.fly(ma(i),{ms:t.ms??1500})});try{history.replaceState(null,"",ci(i))}catch{}on()}var ha=i=>!!(ae&&i&&ae.best[i]);function rd(i){if(P.v==="build"&&P.pid===i)return fa(i,{p:.44,k:Yt?1.2:1.5,spin:!1});P.bm||!ha(i)?fa(i,{a:PM(G.s.a,$0(bt[i])+.34)}):ua(i)}function ua(i,t,e){Qn();let n=i&&ae.best[i],s=t??n.i,r=e??n.t,a=i&&bt[i],o=a?we.F(a.c[0],a.c[1]):null;P.fid=i||null,an(!1),P.home=!1,G.spin=!1;let l=o;if(!o){let u=ae.i;ae.i=s,ae.put(r),l=ae.eye(),ae.i=u}let c=ae.view(s,r+1.6*ae.rate,l);ae.open(s,r,o,n&&t===void 0?n.e:null),G.fly(c,{ms:2300,free:!0}),on()}function Qn(){if(!ae||!ae.on)return!1;if(ae.shown&&we.on){let t=G.now();ae.close(),we.drop(),Object.assign(G.s,t),G.snap()}else ae.close();return on(),!0}function fa(i,t={}){let e=P.pid;G.spin=!1,G.fly(la(i,t),{ms:t.ms||2400,flat:!!t.flat,then:()=>{t.spin!==!1&&P.pid===e&&(P.v==="plot"||P.v==="villa")&&(G.spin=!0)}})}var IM={wake:be,mob:()=>Yt,began:()=>{on(),be()},over(){let i=P.fid;Qn(),!Le&&(i&&P.pid===i&&(P.v==="plot"||P.v==="villa")?fa(i,{flat:!0,ms:3e3}):P.v==="home"&&hs(2600))},no(){let i=P.fid;Qn(),!Le&&i&&P.pid===i&&fa(i)}};function ra(){Be.pl&&Be.hide(),P.v==="list"&&(P.res=P.q||P.chip?P.keep:null),P.pid=null,P.gid=-1,P.v="home",nt.pick(null),at("vSub").hidden=!0,at("vSub").innerHTML="",at("vHome").hidden=!1,at("scroll").scrollTop=0,G.k>0&&G.leave(),ls(),Bn("peek"),requestAnimationFrame(()=>{fs(),P.res&&P.res.length?Oo(P.res.map(i=>i.id)):hs()});try{history.replaceState(null,"",ci())}catch{}on(),be()}function ad(i){an(!1),Be.pl&&Be.hide(),P.pid=null,nt.pick(null),P.gid=i;let t=en.groups[i],e=t.filter(r=>bt[r].st==="A"),n=e.reduce((r,a)=>r+(bt[a].a||0),0),s=F.gN[i];pa(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${jt("back","bk")}</button><h2>${F.grp} ${s}</h2></div><div class="ar">${F.gTot(Gn(n))}</div><p class="no" style="margin:2px 0 0">${F.gAv(e.length,t.length)}. ${F.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${Ds(F.gM(s,e.join(F===Sn.ar?"\u060C ":", "),ci()))}">${jt("wa")}${F.gB}</a></div></div><p style="margin:16px 0 10px">${F.gUse}</p><div class="rows">${t.filter(r=>bt[r].st!=="S").map(r=>Th(r)).join("")}</div>`,"group"),Bn("peek"),P.home=!1,requestAnimationFrame(()=>{fs(),Qn();let r=Lt?G.fit(G.s.a,.55,G.home.f,e.flatMap(a=>ko(bt[a],8))):G.fit(G.home.a,.86,30,e.flatMap(a=>ko(bt[a],8)));r.D=Math.max(r.D*1.35,Lt?130:190),G.fly(r,{ms:Lt?2e3:1400,then:()=>{Lt&&P.gid===i&&(G.spin=.7)}})}),on(),be()}function Ls(i={}){an(!1),Be.pl&&Be.hide(),P.gid=-1,P.res=null,P.chip="",P.pid="225",nt.pick("225");let t=en.villa,e=bt[225],n=(s,r,a="")=>`<div><span>${s}${a?` <small>${a}</small>`:""}</span><b>${Gn(r)} ${F.jod}</b></div>`;pa(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${jt("back","bk")}</button><h2>${F.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${F.share}">${jt("share")}</button></div><p class="no" style="margin:0 0 4px">${F.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${Ds(F.vMsg+`
`+ci("225"))}">${jt("wa")}${F.vWa}</a><a class="bt sq" href="tel:${Zf}" aria-label="${F.call}">${jt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${z0(e)}" aria-label="${F.route}">${jt("route")}</a></div></div>
   <div class="prs">${n(F.vSale,t.sale)}${n(F.vYear,t.rent)}${n(F.vMonth,t.rentMonth,F.vDep)}</div><div class="sum"><div><b>${Gn(t.land)}</b><span>${F.vLand}\u060C ${F.m2}</span></div><div><b>${Gn(t.built)}</b><span>${F.vBuilt}\u060C ${F.m2}</span></div><div><b>${t.beds} + ${t.baths}</b><span>${F.vRooms(t.beds,t.baths)}</span></div></div>
   <h2>${F.vAll}</h2><div class="gal">${t.photos.map(s=>`<img src="../${s[0]}" width="${s[1]}" height="${s[2]}" style="aspect-ratio:${s[1]}/${s[2]}" loading="lazy" alt="${F.vT}">`).join("")}</div><h2>${F.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${F.vFeat.map(s=>`<li style="grid-template-columns:24px 1fr">${jt("check")}<span>${s}</span></li>`).join("")}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${t.listing}">${jt("link")}${F.vList}</a></div>`,"villa"),G.k>0&&G.leave(900),P.home=!1,Bn("peek"),requestAnimationFrame(()=>{fs(),!i.noFly&&(Lt?rd("225"):G.fly(ma("225",{p:.62,h:10,k:Yt?1.5:1.9,da:.45}),{ms:1700}))}),on();try{history.replaceState(null,"",ci("225"))}catch{}be()}function od(){an(!1);let i=["shield","wifi","trees","school","car","store"];Be.pl&&Be.hide(),P.pid=null,P.gid=-1,nt.pick(null),pa(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${jt("back","bk")}</button><h2>${F.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${jt("play")}<span>${F.tour}<small>${F.tourS}</small></span></button><button class="bt" data-a="ar">${jt("ar")}<span>${F.ar}<small>${F.arS}</small></span></button>${Yt?"":`<a class="bt" href="?tv">${jt("tv")}<span>${F.tv}<small>${F.tvS}</small></span></a>`}<a class="bt" href="../">${jt("map")}<span>${F.real}<small>${F.realS}</small></span></a><a class="bt" href="${Lt?"?view=draw":No}">${jt(Lt?"cube":"drone")}<span>${Lt?rn.draw:rn.real}<small>${Lt?rn.drawS:rn.realS}</small></span></a></div>
  <h2>${F.svcT}</h2><ul class="li">${F.svc.map((t,e)=>`<li>${jt(i[e])}<span>${t[0]}<small>${t[1]}</small></span><span></span></li>`).join("")}</ul>
  <h2>${F.near}</h2><ul class="li pl">${F.nearL.map(t=>`<li><span>${t[0]}</span><b style="font-weight:600;white-space:nowrap">${t[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join("")}</ul>
  <h2>${F.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${Ds(F.waTop)}">${jt("wa")}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${Zf}">${jt("phone")}<span>${F.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${jt("mail")}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${xM}">${jt("pin")}<span>${F.loc}</span></a></div>
  <h2>${Lt?rn.howH:F.how}</h2>${Lt?`<p style="margin-bottom:10px">${rn.how(...Se.J.dates)}</p>${$e?`<p style="margin-bottom:10px">${rn.aiH}</p>`:""}`:`<p>${F.howT}</p>`}<p class="no">${F.off}</p>`,"about"),Bn(Yt?"full":"mid"),G.k>0&&G.leave(900),hs(),on()}function Lh(){an(!1),Be.pl&&Be.hide(),P.gid=-1;let i=P.list.filter(n=>bt[n]&&bt[n].st!=="S");P.pid=null,nt.pick(null),P.v!=="list"&&(P.keep=P.res),P.res=i.length?i.map(n=>({id:n,s:1,tags:[]})):null;let t=n=>{let s=bt[n],r=s.fr.filter(a=>a[3]);return[oa(s)||F.R,s.a?`${zo(s)} ${F.jod}`:F.onReq,r.map(a=>F.D[a[2]]).join("<br>"),r.map(a=>a[3]+" "+F.m).join("<br>"),F.hrs(Math.round(s.sun[0])),F.min(s.wk<60?1:Math.max(2,Math.round(s.wk/78))),s.op+"%"]},e=i.map(t);pa(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${jt("back","bk")}</button><h2>${F.listN(i.length)}</h2></div>${i.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${i.map(n=>`<th scope="col"><button class="num" data-a="plot" data-id="${n}">${n}</button></th>`).join("")}</tr></thead><tbody>${F.cmp.map((n,s)=>`<tr><th scope="row">${n}</th>${e.map(r=>`<td>${r[s]}</td>`).join("")}</tr>`).join("")}<tr><th></th>${i.map(n=>`<td><button data-a="unsave" data-id="${n}" aria-label="${F.del} ${n}">${jt("trash")}</button></td>`).join("")}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${Ds(F.listM(i.map(n=>`- ${F.plot} ${n}${bt[n].a?` (${oa(bt[n])})`:""}: ${ci(n)}`).join(`
`),""))}">${jt("wa")}${F.listSend}</a></div><p class="no">${F.factNote}</p>`:`<p>${F.listE}</p>`}`,"list"),Bn("mid"),i.length&&Oo(i),on(),be()}var ld=i=>`b=${i.f}.${Math.round(i.s*100)}.${i.r}.${i.c}.${i.p}.${i.t}`,LM=i=>{let t=(i||"").split(".").map(Number);return t.length===6&&t.every(e=>e>=0)?{f:Wn(t[0],1,3),s:Wn(t[1]/100,0,1),r:t[2]?1:0,c:Wn(t[3],0,3),p:t[4]?1:0,t:t[5]?1:0}:null};function Hh(i,t,e){an(!1),P.pid=i,t&&(P.o={...t}),nt.pick(i);let n=(s,r,a)=>`<button data-a="opt" data-k="${s}" data-v="${r}" class="${P.o[s]==r?"on":""}">${a}</button>`;pa(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${i}" aria-label="${F.back}">${jt("back","bk")}</button><h2>${F.buildT}\u060C ${F.plot} <span class="num">${i}</span></h2></div>
  <div class="ct"><span class="l">${F.bFl}</span><div class="seg" id="oF">${[1,2,3].map(s=>n("f",s,s)).join("")}</div><label for="oS">${F.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(P.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${F.bRoof}</span><div class="seg" id="oR">${F.bRoofs.map((s,r)=>n("r",r,s)).join("")}</div><span class="l">${F.bStone}</span><div class="sw" id="oC">${Tf.map((s,r)=>`<button data-a="opt" data-k="c" data-v="${r}" class="${P.o.c===r?"on":""}" aria-label="${F.stones[r]}" style="background:rgb(${s.map(a=>Math.round(255*Math.pow(a,1/2.2))).join(",")})"></button>`).join("")}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${P.o.p?"on":""}" data-a="opt" data-k="p" data-v="x">${F.bPool}</button><button class="bt wd ${P.o.t?"on":""}" data-a="opt" data-k="t" data-v="x">${F.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${jt("wa")}${F.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${i}">${jt("photo")}${F.bShot}</button>${Lt?"":`<button class="bt wd" data-a="stand" data-id="${i}">${jt("eye")}${F.stand}</button>`}</div></div><p class="no">${F.bNote}</p>`,"build"),at("oS").addEventListener("input",s=>{P.o.s=s.target.value/100,Yf()}),Yf(!0),P.home=!1,Bn("peek"),requestAnimationFrame(()=>{fs(),!e&&(Lt?(Qn(),rd(i)):G.fly(ma(i,{p:.5,h:9,k:Yt?1.18:1.5,da:.55,f:32}),{ms:1500}))}),on()}function Yf(i){let t=P.pid,e=bt[t],n=Be.show(t,e,P.o);if(!n)return;Be.g.traverse(r=>r.layers.enable(3)),nt.house3=Lt,nt.dirtyShadow=!0,i&&!P.still?(ir=0,Be.grow(0)):(ir=null,Be.grow(1)),at("sum").innerHTML=td(`<div><b class="num">${Gn(n.total)}</b><span>${F.bTotal}\u060C ${F.m2}</span></div><div><b class="num">${Gn(n.garden)}</b><span>${F.bGarden}\u060C ${F.m2}</span></div><div><b class="num">${n.cover}%</b><span>${F.bCover}</span></div>`),at("oV").textContent=Gn(n.A)+" "+F.m2;let s=ld(P.o);at("bW").href=Ds(F.bMsg(t,F.bFlN(P.o.f),Gn(n.total),ci(t,s)));try{history.replaceState(null,"",ci(t,s))}catch{}Ue=!0,be()}function X0(i){let t=bt[i];P.pid=i;let e=Be.pl&&P.v==="build";P.from=P.v;let n=t.c[0],s=t.c[1],r=Math.atan2(-Math.cos(t.va*Math.PI/180),-Math.sin(t.va*Math.PI/180));if(e){let l=Af(t,P.o).fr,c=Math.min((l.F[3]||12)+1.5,15.5),u=Be.pl.h,f=l.o[0]+u.cu*l.ux,h=l.o[1]+u.cu*l.uz,d=5,p=-1;for(let x of[5,-5,2.5,-2.5,7.5,-7.5]){let g=f-l.vx*c+l.ux*x,m=h-l.vz*c+l.uz*x,b=Math.atan2(f+l.vx*4-g,h+l.vz*4-m),_=9;for(let M=0;M<nt.b.la.length;M++){let w=nt.b.lx[2*M]/39.9-820-g,y=nt.b.lx[2*M+1]/39.9-320-m;if(Math.hypot(w,y)<c+3){let S=Math.abs(Math.atan2(w,y)-b);S>Math.PI&&(S=2*Math.PI-S),_=Math.min(_,S)}}_>p+.12&&(p=_,d=x)}n=f-l.vx*c+l.ux*d,s=h-l.vz*c+l.uz*d,r=Math.atan2(n-(f+l.vx*4),s-(h+l.vz*4))}P.eye=e?0:1;let a=e?1.7:+F.eyeH[1];nt.farM.visible=!Lt,G.stand(n,s,a,r),e&&(G.st.p=.1,G.st.f=70);let o=typeof DeviceOrientationEvent<"u"&&Uh;at("stand").innerHTML=`<div class="tp"><div class="tt"><span>${F.standOn(i)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${F.exit}</button></div><div class="bm"><span class="hn">${F.look}</span><div class="seg" id="eyes">${F.eye.map((l,c)=>`<button data-a="eye" data-i="${c}" class="${P.eye===c?"on":""}">${l}</button>`).join("")}</div>${o?`<button class="bt" data-a="gyro">${jt("device")}${F.turnOn}</button>`:""}</div>`,Rh=at("hd"),at("stand").hidden=!1,Qe.classList.add("standing"),at("sunbar").classList.remove("off"),be()}var Fo=null;function DM(){let i=()=>{let e=null;Fo=n=>{if(n.alpha==null||!G.st)return;e||(e={al:n.alpha,a:G.st.a});let s=n.alpha-e.al;s=(s+540)%360-180,G.st.a=e.a+s*Math.PI/180,G.st.p=Wn((n.beta-90)*Math.PI/180,-1.1,1),G.apply(),Ue=!0,be()},addEventListener("deviceorientation",Fo)},t=DeviceOrientationEvent;t.requestPermission?t.requestPermission().then(e=>e==="granted"&&i()).catch(()=>{}):i()}function j0(){Fo&&(removeEventListener("deviceorientation",Fo),Fo=null),Qe.classList.remove("standing"),at("stand").hidden=!0,Rh=null,G.leave(),Gh(),be()}var D0=()=>rn.ai;async function K0(i){let t=bt[i],e=1080,n=1350,s=880,r=document.createElement("canvas");r.width=e,r.height=n;let a=r.getContext("2d"),o={...G.s},l={...G.in},c={...G.ins},u=nt.w,f=nt.h,h=P.v==="build",d=It.uLab.value,p=G.k,x=Lt?await qM(e,s,()=>la(i,{k:h?1.35:1.6,min:58,p:.5}),a):!1,g=Lt&&!!P.bm&&!h&&$e&&!!$e[i];x||(G.in={l:0,r:0,t:0,b:0},G.ins={...G.in},G.k=0,nt.resize(e,s,1),Object.assign(G.s,ma(i,h?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55})),G.apply(),It.uLab.value=h?0:1,nt.render(),a.drawImage(at("c"),0,0,e,s),It.uLab.value=d,G.in=l,G.ins=c,G.k=p,Object.assign(G.s,o),nt.resize(u,f,Ln),G.apply()),Ue=!0,be();let m=F===Sn.ar,b=m?e-60:60,_=m?"right":"left",M=(L,R)=>`${R} ${L}px "Lexend Variable","Readex Pro Variable",sans-serif`;if(g){a.font=M(28,600),a.direction=m?"rtl":"ltr",a.textAlign="center",a.textBaseline="alphabetic";let L=a.measureText(D0()).width+44,R=m?e-L-28:28;a.fillStyle="rgba(16,38,27,.88)",a.fillRect(R,s-86,L,58),a.fillStyle="#fff",a.fillText(D0(),R+L/2,s-47)}a.fillStyle="#fff",a.fillRect(0,s,e,n-s),a.fillStyle="#00874b",a.fillRect(0,s,e,10),a.direction=m?"rtl":"ltr",a.textAlign=_,a.textBaseline="alphabetic",a.fillStyle="#52675c",a.font=M(34,500),a.fillText(F.plot,b,s+66),a.fillStyle="#10261b",a.font=M(146,300),a.fillText(i,b+(m?6:-6),s+196),a.font=M(50,600),a.fillText(h&&Be.pl?`${F.bFlN(P.o.f)}\u060C ${Gn(Be.pl.total)} ${F.m2}`.replace("\u060C",m?"\u060C":","):oa(t),b,s+268),a.font=M(38,500),a.fillText(F.from(zo(t)),b,s+324),a.font=M(34,600),a.fillText(m?"\u0648\u0627\u062A\u0633\u0627\u0628 \u20660797 033 330\u2069":"WhatsApp 0797 033 330",b,s+380),a.fillStyle="#52675c",a.font=M(22,400);{let L=e-120-300,R="",I=s+418;for(let N of(h?F.bNote.split(/[.]/)[0]+". ":"").concat(F.cardFoot).split(" "))R&&a.measureText(R+" "+N).width>L?(a.fillText(R,b,I),R=N,I+=30):R=R?R+" "+N:N;a.fillText(R,b,I)}let w=230,y=m?70:e-70-w;m0(a,ci(i,h?ld(P.o):"",g?"built":""),y,s+66,w),await new Promise(L=>{let R=new Image;R.onload=()=>{a.fillStyle="#00874b",a.fillRect(y,s+316,w,108),a.drawImage(R,y+(w-178)/2,s+329,178,82),L()},R.onerror=L,R.src="../logo-white.svg"});let v=r.toDataURL("image/jpeg",.9),S=await(await fetch(v)).blob(),C=new File([S],`greenland-${i}.jpg`,{type:"image/jpeg"}),T=navigator.canShare&&navigator.canShare({files:[C]})&&Uh;J0(`<div class="top2"><h2>${F.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${jt("x")}</button></div><img class="cd" src="${v}" alt="${F.cardT} ${i}"><div class="act">${T?`<button class="bt pr" id="cS">${jt("send")}${F.cardShare}</button>`:""}<a class="bt ${T?"":"pr"}" download="greenland-${i}.jpg" href="${v}">${jt("dl")}${F.cardGet}</a></div>`),T&&(at("cS").onclick=()=>navigator.share({files:[C],text:F.shareT(i)}).catch(()=>{}))}function Y0(i){let t=navigator.userAgent,e=/iPhone|iPad|iPod/.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1,n=/Android/.test(t),s=!!(i&&i.dataset),r="greenland.usdz#allowsContentScaling=1",a=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(No+"greenland.glb")}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(No)};end;`;if(s&&e){let l=document.createElement("a");l.rel="ar",l.href=r,l.append(document.createElement("img")),l.click();return}if(s&&n){location.href=a;return}let o=`<img src="ar.jpg" width="960" height="370" alt="${F.ar}" style="display:block;width:100%;height:auto">`;J0(`<div class="top2"><h2>${F.ar}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${jt("x")}</button></div>${e?`<a rel="ar" href="${r}" style="display:block;border:1.5px solid var(--ln)">${o}</a><p style="margin-top:12px">${F.arTap}</p>`:n?`${o}<div class="act"><a class="bt pr" href="${B0(a)}">${jt("ar")}${F.arGo}</a></div>`:`${o}<p style="margin-top:12px">${F.arQ}</p>${Bf(No+"?ar")}<p class="no" style="margin:0">${F.arI}</p>`}`)}var Ps=(i,t)=>new Promise(e=>{let n=0,s=t.tick;t.tick=r=>{n+=r*1e3,(n>=i||t.off)&&(t.tick=null,e())}}),Do=(i,t)=>new Promise(e=>G.fly(i,{ms:t,then:e}));function aa(i){let t=at("cap");if(!i){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p>${i}</p><br><button class="bt" data-a="stop">${jt("stop")}${F.stop}</button>`,P.tv&&t.querySelector("button").remove()}async function cd(i){let t=Le={off:!1};Be.pl&&Be.hide(),P.pid=null,nt.pick(null),P.res=null,P.gid=-1,P.v="home",at("vSub").hidden=!0,at("vHome").hidden=!1,an(!1),Qe.classList.add("tour");let e={...G.in};G.in={l:0,r:0,t:0,b:0},P.live=!1,P.day=0;let n=F.cap,s=()=>!t.off,r=P.h,a={...G.home},o=async(c,u,f,h,d,p)=>{s()&&(aa(c),h!=null&&Ih(h,d),await Do(u,f),s()&&(G.spin=!0,await Ps(p,t),G.spin=!1))};be(),Lt?(Qn(),P.bm&&Ki(!1)):Zn(6.9),on();let l=Ah(-520,-32,.42,.6,230);if(await o(n[0],{...a,D:a.D*(Lt?.72:.8),a:a.a-.5,p:.4},Lt?2600:10,8.6,5200,Lt?3600:5e3),Lt){let c=(u,f,h,d,p)=>({x:u,z:f,a:h,p:d,D:p*(Yt?1.35:1),f:a.f});await o(n[1],c(-330,30,a.a-.3,.44,330),4200,null,0,2600),await o(n[2],c(-520,-32,a.a+.5,.46,170),3400,null,0,3200),s()&&(P.pid="225",P.v="villa",nt.pick("225")),await o(n[3],la("225",{a:a.a+.4}),3600,null,0,3600),s()&&(P.pid=null,P.v="home",nt.pick(null)),s()&&(P.res=cs().map(u=>({id:u,s:1,tags:[]}))),await o(n[4],c(330,30,a.a+.1,.58,620),4200,null,0,2600),P.res=null,$e&&(s()&&Ki(!0),await o(rn.capB,c(330,30,a.a+.75,.46,430),5200,null,0,4200),s()&&Ki(!1))}else if(await o(n[1],Ah(-330,30,-.55,.42,420),4200,10,3800,2200),await o(n[2],l,3200,11.5,3e3,3e3),s()&&(P.pid="225",P.v="villa",nt.pick("225")),await o(n[3],ma("225",{p:.5,h:9,k:2.1,da:.5}),3400,13,3e3,3e3),s()&&(P.pid=null,P.v="home",nt.pick(null)),s()&&(P.res=cs().map(c=>({id:c,s:1,tags:[]}))),await o(n[4],Ah(330,30,-.35,.62,820),3600,15,3200,3e3),P.res=null,s()){aa(n[5]);let c=bt[408];nt.farM.visible=!Lt,G.stand(c.c[0],c.c[1],8.4,Math.atan2(-Math.cos(c.va*Math.PI/180),-Math.sin(c.va*Math.PI/180)),2600),Ih(16.9,4200),await Ps(2700,t);let u=G.st&&G.st.a,f=0;for(;s()&&f<3600;)await Ps(33,t),f+=33,G.st&&(G.st.a=u+f/3600*.8,G.apply(),Ue=!0);G.leave(2400),await Ps(700,t)}await o(n[6],Lt?{...a}:{...a,D:a.D*.92,p:.7},3600,19.3,6200,4200),Qe.classList.remove("tour"),aa(null),G.in=e,G.spin=!1,Le===t&&(Le=null),P.res=null,on(),i||(P.live=!0,Zn(Bo()),hs())}var Ah=(i,t,e,n,s)=>({x:i,z:t,a:e,p:n,D:s*(Yt?1.5:1),f:30});function hd(){if(!Le)return;Le.off=!0,G.tw=null,On=null;let i=Le.tick;i&&i(0),G.k>0&&G.leave(600),Be.pl&&Be.hide(),Le=null,P.pid=null,P.v="home",nt.pick(null),P.res=null,Qe.classList.remove("tour"),aa(null),P.bm&&Ki(!1),da(),Zn(Bo()),hs()}async function NM(){Qe.classList.add("tour","tv");let i=document.createElement("div");i.id="tv";let t=document.createElement("div");t.id="tvL",t.innerHTML='<i class="lg"></i>',document.body.append(i,t);let e=a=>{let o=bt[a],l=o.fr.filter(c=>c[3]);i.innerHTML=td(`<div class="k"><div class="big num">${a}</div></div><div class="k gr"><p>${oa(o)}\u060C ${F.from(zo(o))}</p><p class="m">${(Is[a].corner?[F.fCornerV(l[0][3],l[1][3])]:l.map(c=>F.D[c[2]]+"\u060C "+F.street(c[3]))).join("\u060C ")}</p><p class="m">${F.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${Bf(ci(a),"")}<span>${F.scan}</span></div>`),i.hidden=!1},n=0,s=async(a,o,l)=>{let c=Le;ua(a,o,o===void 0?void 0:ae.J.c[o].a||0);let u=0;for(;!c.off&&u<l&&ae.on&&!ae.done;)await Ps(150,c),u+=150;Qn()},r=async()=>{if(!ae)return;let a=Le={off:!1},o=n++%ae.J.c.length;Qe.classList.add("tour"),aa((F===Sn.ar?ae.J.c[o].ar:ae.J.c[o].en)+(F===Sn.ar?"\u060C ":", ")+rn.shot(ae.J.date)),P.v="home",P.pid=null,await s(null,o,32e3),aa(null),G.in={l:0,r:0,t:0,b:0},await Do(G.home,2600),Le===a&&(Le=null)};for(;;){i.hidden=!0,await cd(!0),Lt&&await r(),Qe.classList.add("tour"),G.in={l:0,r:0,t:0,b:nt.h*.24};let a=8;for(let o of cs().sort((l,c)=>bt[l].a-bt[c].a)){if(!bt[o]||bt[o].st!=="A")continue;let l=Le={off:!1};if(P.pid=o,P.v="plot",nt.pick(o),e(o),Lt){if(G.ins={...G.in},ha(o)?await s(o,void 0,16e3):await Do(la(o),3e3),G.spin=!0,await Ps(ha(o)?1500:6e3,l),$e&&$e[o]){let c=la(o,{k:1.6});Ki(!0),await Do(c,2200),G.spin=!0,await Ps(5200,l),Ki(!1)}G.spin=!1;continue}a=a>19.4?8:a+.55,Ih(a,2600),await Do(ma(o,{p:.72,k:1.5}),2800),G.spin=!0,await Ps(6200,l),G.spin=!1}P.pid=null,P.v="home",nt.pick(null),Le=null}}function J0(i){at("modal").innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${i}</div>`,at("modal").hidden=!1;let t=at("modal").querySelector("button");t&&t.focus()}function us(i){let t=at("toast");t.textContent=i,t.classList.add("on"),clearTimeout(us.t),us.t=setTimeout(()=>t.classList.remove("on"),2600)}function an(i){P.hero=i,at("hero").classList.toggle("off",!i),Ue=!0,G&&Oh()}function fs(){if(!Yt){ji=0;return}let i=at("vSub").hidden?null:at("vSub").querySelector(".peek"),t=innerHeight,e=at("scroll").scrollTop,n=0;if(i)n=i.offsetHeight+24+16;else if(at("vSub").hidden){let s=at("vHome").querySelector(".cnt");n=s?s.offsetTop+s.offsetHeight+24-at("vHome").offsetTop+2:200}else n=t*.5;Jn={peek:Math.min(Math.round(n),t*.62),mid:Math.round(t*.6),full:t-64},Jn.mid<Jn.peek+60&&(Jn.mid=Math.min(Jn.full,Jn.peek+140)),Dh()}function Dh(){if(!Yt)return;ji=Jn[li]||200;let i=at("panel");i.dataset.s=li,i.style.setProperty("--vis",ji+"px"),Qe.style.setProperty("--pk",ji+"px"),G.in={l:0,r:0,t:58,b:li==="full"?Jn.mid:ji+(Lt||Z0()?66:0)},Gh(),be()}function Bn(i){li=i,i==="peek"&&(at("scroll").scrollTop=0),Yt&&Dh()}var Z0=()=>!Lt&&(!Yt||li==="peek"&&["home","plot","build","villa","group"].includes(P.v));function Gh(){at("sunbar").classList.toggle("off",!(Z0()||Qe.classList.contains("standing")))}var FM=()=>{let i=[[-600,-60],[-440,-60],[-520,20]];for(let t in bt)if(bt[t].st!=="S"&&bt[t].st!=="U"||t==="225")for(let e=0,n=bt[t].r;e<n.length;e+=2)i.push([n[e],n[e+1]]);return i},Q0=[],tg=(i,t)=>Q0.some(e=>i+46>e.left&&i-46<e.right&&t-24>e.top&&t-66<e.bottom);function UM(){Q0=["tools","logo","bMenu","bLang"].map(n=>at(n).getBoundingClientRect()).filter(n=>n.width);let i=G.in,t=F.dir==="rtl",e=G.pts?Yt?[nt.w*.03,nt.w*.03,P.hero?70:30]:[40,40,60]:[0,0,0];G.in={l:i.l+e[t?0:1],r:i.r+e[t?1:0],t:i.t+e[2],b:Yt&&li!=="peek"?Jn.peek+70:i.b},G.setHome(),G.in=i}function da(i){let t=innerWidth,e=innerHeight;Yt=t<900,at("panel").style.transform="",(i||!Ln)&&(Ln=ea?Math.min(devicePixelRatio||1,Yt?1.75:2):Math.min(devicePixelRatio||1,Yt?1.5:1.25)),sa=!1,nt.resize(t,e,Ln);let n=F.dir==="rtl"?"r":"l";G.in={l:0,r:0,t:Yt?58:20,b:Yt?200:Lt?80:110},P.tv?G.in={l:0,r:0,t:30,b:70}:Yt||(G.in[n]=410),Yt?fs():(Qe.style.setProperty("--pk","0px"),Gh()),i&&(G.ins={...G.in}),Ph="",UM(),P.home&&!i&&!Vn&&!(we&&we.on)&&(Object.assign(G.s,G.home),Lt?G.snap():G.apply()),Ue=!0}function kM(){let i=at("grab"),t=at("panel"),e=0,n=0,s=!1,r=0,a=0,o=0,l=0,c=h=>{Yt&&(h.currentTarget===t&&(li!=="peek"||h.target.closest("input,select,.chips,#grab"))||(s=!0,r=0,e=a=h.clientY,n=ji,o=0,l=h.timeStamp))},u=h=>{if(!s)return;let d=e-h.clientY;if(r=Math.max(r,Math.abs(d)),r>6){t.classList.add("drag"),o=(a-h.clientY)/Math.max(1,h.timeStamp-l);let p=Wn(n+d,120,Jn.full);t.style.setProperty("--vis",p+"px"),ji=p}a=h.clientY,l=h.timeStamp},f=h=>{if(!s)return;if(s=!1,t.classList.remove("drag"),r<=6){(h.currentTarget===i||h.target.closest("#grab"))&&Bn(li==="peek"?"mid":li==="mid"?"full":"peek");return}eg=performance.now();let d=["peek","mid","full"],p="peek",x=ji+o*170;for(let g of d)Math.abs(Jn[g]-x)<Math.abs(Jn[p]-x)&&(p=g);Bn(p)};i.addEventListener("pointerdown",h=>{i.setPointerCapture(h.pointerId),c(h)}),i.addEventListener("pointermove",u),i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),t.addEventListener("pointerdown",c),addEventListener("pointermove",h=>s&&u(h)),addEventListener("pointerup",h=>s&&f({currentTarget:t,target:h.target,timeStamp:h.timeStamp}))}var eg=0,ng=window.SpeechRecognition||window.webkitSpeechRecognition,wi=null;function OM(){if(wi){wi.stop();return}try{wi=new ng}catch{return}wi.lang=F===Sn.ar?"ar-JO":"en-US",wi.interimResults=!0;let i=at("mic"),t=at("q");i.classList.add("rec"),t.placeholder=F.hear,wi.onresult=e=>{let n=[...e.results].map(s=>s[0].transcript).join(" ");t.value=n,P.chip="",zh(n,{noFly:!e.results[e.results.length-1].isFinal})},wi.onend=()=>{wi=null,i.classList.remove("rec"),t.placeholder=F.ask},wi.onerror=e=>{/no-speech|aborted/.test(e.error||"")||us(F.micErr)};try{wi.start()}catch{wi.onend(),us(F.micErr)}}function ud(i){F=Sn[i],rn=ig[i],Qe.lang=i,Qe.dir=F.dir,Uo.set("lang",i),document.title=F.title,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=F[t.dataset.t]),at("bLang").textContent=F.otherL,at("bLang").setAttribute("aria-label",F.other),at("bMenu").innerHTML=jt("menu"),at("bMenu").setAttribute("aria-label",F.menu),at("bHome").innerHTML=jt("fit"),at("bHome").setAttribute("aria-label",F.home),at("bList").innerHTML=jt("heart"),at("bList").setAttribute("aria-label",F.list),at("c").setAttribute("aria-label",F.h1)}function BM(){let i=F===Sn.ar?"en":"ar";ud(i),id(),nt.compass(F===Sn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),sd(),ed(),da(),on();let t=P.v,e=P.pid,n=P.gid;t==="plot"?ca(e,{noFly:!0}):t==="build"?Hh(e):t==="villa"?Ls({noFly:!0}):t==="group"?ad(n):t==="about"?od():t==="list"?Lh():(fs(),hs(600))}var Nh={bm:i=>Ki(+i.dataset.m==1),bp:i=>ca(i.dataset.id),film3:()=>{let i=P.pid;ha(i)&&ua(i)},lang:BM,about:()=>P.v==="about"?ra():od(),home:()=>ra(),villa:()=>Ls(),plot:i=>ca(i.dataset.id),group:i=>ad(+i.dataset.i),chip:i=>RM(i.dataset.c),qx:()=>{P.q="",P.chip="",at("q").value="",P.res=null,P.near=!1,P.crit=null,ls(),hs()},mic:OM,fit:()=>{P.v!=="home"?ra():hs()},list:Lh,share:i=>CM(i.dataset.id,P.v==="build"?ld(P.o):"",P.v==="plot"&&P.bm?"built":""),save:i=>{let t=i.dataset.id,e=P.list.indexOf(t);e<0?P.list.push(t):P.list.splice(e,1),Uo.set("list",P.list.join(","));let n=e<0;i.classList.toggle("on",n),i.setAttribute("aria-pressed",n),i.setAttribute("aria-label",n?F.saved:F.save),at("bList").hidden=!P.list.length,n&&us(F.listN(P.list.length))},unsave:i=>{P.list=P.list.filter(t=>t!==i.dataset.id),Uo.set("list",P.list.join(",")),Lh()},stand:i=>X0(i.dataset.id),leave:j0,eye:i=>{P.eye=+i.dataset.i,G.st.te=+F.eyeH[P.eye],at("eyes").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("on",e===P.eye)),be()},gyro:i=>{DM(),i.remove()},build:i=>Hh(i.dataset.id),opt:i=>{let t=i.dataset.k,e=i.dataset.v;e==="x"?(P.o[t]=P.o[t]?0:1,i.classList.toggle("on",!!P.o[t])):(P.o[t]=+e,i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i))),Yf(t==="f")},film:()=>{let i=bt[P.pid],t=at("film");if(t.innerHTML){t.innerHTML="";return}t.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${i.vid}.webp" src="../vid/${i.vid}.mp4"></video><p class="no" style="margin-top:6px">${F.filmNote}</p>`,Yt&&Bn("mid"),setTimeout(()=>t.scrollIntoView({block:"nearest",behavior:P.still?"auto":"smooth"}),250)},season:i=>{P.season=+i.dataset.i;let t=bt[P.pid];at("bars").innerHTML=Of(t.lit[P.season?2:0]),i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i));let e=at("vSub").querySelector(".fig");e&&(e.innerHTML=kf(t,F,P.season).svg)},day:i=>{P.day=+i.dataset.i,ed(),Zn(P.h),be()},card:i=>K0(i.dataset.id),mx:()=>{at("modal").hidden=!0,at("modal").innerHTML=""},ar:Y0,tour:()=>{P.v!=="home"&&ra(),requestAnimationFrame(()=>requestAnimationFrame(()=>cd()))},stop:hd,park:()=>{an(!1),P.home=!1,G.spin=!1,G.fly(Lt?{x:-520,z:-32,a:G.side(-520,-32,G.s.a,1.9),p:.46,D:Yt?210:165,f:G.home.f}:Ah(-520,-32,.3,.66,250),{ms:Lt?2200:1500,then:()=>{Lt&&(G.spin=!0)}}),us(F.park+(F===Sn.ar?"\u060C ":", ")+F.parkS)}};document.addEventListener("click",i=>{if(performance.now()-eg<60){i.preventDefault();return}let t=i.target.closest("[data-a]");if(t){let e=Nh[t.dataset.a];e&&(t.tagName!=="A"&&i.preventDefault(),e(t))}else i.target===at("modal")&&Nh.mx()});addEventListener("keydown",i=>{i.key==="Escape"&&(at("modal").hidden?Le&&!P.tv?hd():Qe.classList.contains("standing")?j0():P.v!=="home"&&ra():Nh.mx())});function Bo(){let i=wf().h,[t,e]=Xr(...kh());return i>t+.5&&i<e-.4?i:e-2}var N0=(i,t)=>(P.bm&&$e&&!(we&&we.on)?XM(i,t):null)||zM(i,t),zM=(i,t)=>{let e=G.hit(i,t);if(!e)return null;for(let n of nt.tid){let s=bt[n];if(s.st!=="S"&&Hi(s.r,e[0],e[1]))return n}if(Hi(bt[225].r,e[0],e[1]))return"225";for(let n in bt)if(Hi(bt[n].r,e[0],e[1]))return n;return e};function HM(i){let t=at("vHome").querySelector(".row.hi");if(t&&t.classList.remove("hi"),i){let e=at("vHome").querySelector(`.row[data-id="${i}"]`);e&&e.classList.add("hi")}}async function Jf(){let i=Cs.get("lang")||Uo.get("lang")||"ar";ud(Sn[i]?i:"ar"),at("ldT").textContent=ea?F.load:rn.load,P.list=(Uo.get("list")||"").split(",").filter(r=>/^\d{3}$/.test(r));let t=document.querySelector(".br b");t.style.width="14%";let e=fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);en=await fetch("model.json"+Wf).then(r=>r.json()),bt=en.plots,t.style.width="26%",U0(await e),Is={};for(let r in bt)Is[r]=t0(r,bt[r],en.groups);Yt=innerWidth<900,P.tv&&Qe.classList.add("tour","tv");let n=Yt||navigator.deviceMemory&&navigator.deviceMemory<4;nt=new oh(at("c"),{hi:!n,aa:ea});let s=ea?null:new vh(nt,{mob:Yt}).start("real/",Wf,r=>{t.style.width=Math.max(parseFloat(t.style.width)||0,26+70*r)+"%"});await Promise.all([nt.load("",en,Wf),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"',"\u0634\u0645\u0627\u0644")]),ea&&(t.style.width="70%"),Be=new hh(nt),Qf=nt.tid.map(r=>[0,bt[r].st==="A"?1:0,0,0]),G=new lh(nt,at("c"),{still:P.still,move:()=>{Ue=!0,Oh()},wake:be,touch:()=>{Vn&&Fh(),an(!1),P.home=!1,at("sunbar").classList.remove("open"),Yt&&li!=="peek"&&!Qe.classList.contains("standing")&&Bn("peek")},dbl:()=>{clearTimeout(jf)},lock:()=>!!Le,grab:()=>(we&&we.on&&Qn(),!G.ext),moved:()=>{ae&&ae.on&&!ae.shown&&(ae.close(),on())},stand:r=>{nt.farM.visible=r>.02,It.uFogK.value=r,nt.tableMesh.visible=nt.compG.visible=r<.5,r===0&&Gh()},hover:(r,a,o)=>{if(o==="touch"||Le||G.k>0||Vn||we&&we.tr)return;let l=performance.now();if(l-(F0||0)<45)return;F0=l;let c=N0(r,a),u=typeof c=="string"&&bt[c].st!=="U"&&P.pid!==c?c:null;at("c").classList.toggle("hov",!!u||c==="225"),P.hov!==u&&(P.hov=u,HM(u),be())},tap:(r,a)=>{if(G.k>0||we&&we.tr)return;clearTimeout(jf);let o=N0(r,a);jf=setTimeout(()=>{if(typeof o=="string")if(o===P.pid&&(P.v==="plot"||P.v==="villa")){if(we&&we.on)return;!G.busy()&&ha(o)&&!P.bm&&ua(o)}else{if(P.v==="build"&&o===P.pid)return;o==="225"?Ls():bt[o].st!=="U"&&ca(o)}else o&&((nt.b?jM(o):null)?us(F.naT):Yt&&!(we&&we.on)&&P.v!=="home"&&P.v!=="build"&&!Lt&&ra())},Uh?230:0)}}),sd(),id(),nt.compass(F===Sn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),yM(),kM(),at("bList").hidden=!P.list.length,da(!0),Object.assign(G.s,G.home),P.h=Bo(),ed(),Zn(P.h),G.apply(),nd(1),nt.render(),ea&&(t.style.width="90%"),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{fs(),Ue=!0,be()}),s&&await WM(s),t.style.width="100%",setTimeout(YM,120),addEventListener("resize",()=>{clearTimeout(Jf.r),Jf.r=setTimeout(()=>{da(),be()},120)}),document.addEventListener("visibilitychange",()=>{document.hidden||be()}),setInterval(async()=>{if(document.hidden)return;let r=await fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(a=>a.ok?a.json():null).catch(()=>null);U0(r)&&(P.v==="home"&&ls(),be()),!Lt&&P.live&&!On&&!Le&&P.day===0&&Zn(Bo())},6e4),at("c").addEventListener("webglcontextlost",r=>{r.preventDefault(),setTimeout(()=>location.reload(),400)}),window.GL={RU:oi,get RL(){return Se},get FL(){return ae},get PH(){return we},get tour(){return Le},get HB(){return $e},film:ua,endFilm:Qn,orbit:fa,built:Ki,viewAir:la,W:nt,cam:G,S:P,A:Nh,U:It,V:Be,plotV:ca,villaV:Ls,groupV:ad,buildV:Hh,standV:X0,aboutV:od,listV:Lh,ask:zh,setSun:Zn,runTour:cd,stopTour:hd,card:K0,setSheet:Bn,frame:Bh,get P(){return bt},get J(){return en}}}var ig={ar:{load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0645\u0634\u0647\u062F",film:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646",draw:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u0645\u0631\u0633\u0648\u0645",drawS:"\u0631\u0633\u0645 \u0644\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u0639 \u062D\u0631\u0643\u0629 \u0627\u0644\u0634\u0645\u0633",real:"\u0627\u0644\u0645\u0634\u0647\u062F \u0627\u0644\u062D\u0642\u064A\u0642\u064A",realS:"\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646",shot:i=>"\u0635\u064F\u0648\u0651\u0631 \u0641\u064A "+i,sub:"\u0627\u0633\u062D\u0628 \u0644\u062A\u062F\u0648\u0631 \u0648\u062A\u0637\u064A\u0631 \u0641\u0648\u0642 \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0623\u0631\u0636 \u0644\u064A\u0639\u0645\u0644 \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646 \u0644\u0647\u0627.",howH:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u0634\u0647\u062F",how:(i,t)=>`\u0627\u0644\u0645\u0634\u0647\u062F \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u062D\u0633\u0648\u0628 \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646 \u0646\u0641\u0633\u0647: \u0645\u0639\u0638\u0645\u0647 \u0645\u0646 ${i}\u060C \u0648\u0645\u0627 \u0644\u0645 \u064A\u0638\u0647\u0631 \u0641\u064A\u0647 \u0645\u0646 ${t}\u060C \u0641\u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0628\u0639\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0639\u0646 \u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u064A\u0648\u0645. \u0639\u0646\u062F \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u0628 \u0627\u0644\u0634\u062F\u064A\u062F \u062A\u0635\u0628\u062D \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0623\u0646\u0639\u0645 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629. \u0627\u0644\u0642\u0637\u0639 \u0645\u0631\u0633\u0648\u0645\u0629 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0645\u0636\u0628\u0648\u0637\u0629 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0627\u0644\u0634\u0648\u0627\u0631\u0639.`,home:"\u062A\u062E\u064A\u0651\u0644 \u0628\u064A\u062A\u0643 \u0639\u0644\u064A\u0647\u0627",bT:["\u0627\u0644\u064A\u0648\u0645","\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621"],bL:"\u0634\u0643\u0644 \u0627\u0644\u0623\u0631\u0636",ai:"\u0635\u0648\u0631\u0629 \u062A\u062E\u064A\u0644\u064A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",aiS:"\u0648\u0644\u064A\u0633\u062A \u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0645\u0639\u062A\u0645\u062F\u0627\u064B",capB:"\u0647\u0643\u0630\u0627 \u0642\u062F \u064A\u0628\u062F\u0648 \u0627\u0644\u062D\u064A \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621",aiH:"\u0645\u0646\u0638\u0631 \xAB\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621\xBB \u062A\u062E\u064A\u0651\u0644\u064A: \u0635\u064F\u0646\u0639\u062A \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062F\u0627\u062E\u0644 \u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639. \u0644\u064A\u0633\u062A \u062A\u0635\u0627\u0645\u064A\u0645 \u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0644\u0627 \u0648\u0639\u062F\u0627\u064B \u0628\u0634\u0643\u0644 \u0627\u0644\u0628\u0646\u0627\u0621\u060C \u0648\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u0645\u0627 \u064A\u064F\u0628\u0646\u0649 \u0641\u0639\u0644\u0627\u064B."},en:{load:"Getting the scene ready",film:"Drone video",draw:"Drawn model",drawS:"A drawing of the project with the moving sun",real:"The real scene",realS:"In 3D, from the drone footage",shot:i=>"Filmed "+i,sub:"Swipe to turn and fly over the project. Tap any plot to play its drone video.",howH:"How the scene was made",how:(i,t)=>`The 3D scene is worked out from the drone footage itself: most of it is from ${i}, and places it missed are from ${t}, so some details may differ from today. Very close up, details become softer than in the original pictures. Plots are drawn from the land plan and fitted to the street kerbs.`,home:"Picture your own house on it",bT:["Today","Once built"],bL:"The land",ai:"Imagined with AI, not a photo",aiS:"and not an approved design",capB:"How the neighbourhood could look once built",aiH:"The view \u201COnce built\u201D is imagined: the houses and gardens were made with AI inside the plot borders. They are not approved designs and not a promise, and what gets built may differ."}},rn=ig.ar,GM=()=>{let i=P.tv||Le,t=Yt||i?0:410,e=F.dir==="rtl",n=Yt&&!i?Math.min(ji||0,Jn.mid||0):0,s=Yt?8:26;return{W:nt.w,H:nt.h,l:e?0:t,r:e?t:0,t:0,b:n,cl:(e?0:t)+s,cr:(e?t:0)+s,ct:P.tv?nt.h*.05:Yt?66:22,cb:P.tv?nt.h*.27:n+(Yt?66:80),tl:Yt&&!i&&e?64:0,tr:Yt&&!i&&!e?64:0}},VM={wake:be,still:()=>P.still,free:GM,enter(){Vn&&Fh(),an(!1),Dh()},left(){Dh(),on()}};function on(){{let a=at("ail");a.hidden=!(P.bm&&(Le||P.tv)),a.textContent=rn.ai}let i=at("picb");if(!i||!G)return;let t=P.pid,e=ae&&ae.on,n=Lt&&$e&&P.v!=="build"&&t!=="225",s=Lt&&(P.v==="plot"||P.v==="villa")&&ha(t)&&!e&&!P.bm;if(!Lt||Le||P.tv||!(n||s)||Yt&&li!=="peek"){i.hidden=!0;return}i.hidden=!1;let r=`<div class="br1">${n?`<div class="seg bsw" role="group" aria-label="${rn.bL}">${rn.bT.map((a,o)=>`<button data-a="bm" data-m="${o}" class="${(P.bm?1:0)===o?"on":""}" aria-pressed="${(P.bm?1:0)===o}">${a}</button>`).join("")}</div>`:""}${s?`<button class="bt" data-a="film3">${jt("play")}${rn.film}</button>`:""}</div>${P.bm&&n?`<small>${rn.ai} ${rn.aiS}</small>`:""}`;on.h!==r&&(on.h=r,i.innerHTML=r)}async function WM(i){try{Se=i,Se.changed=()=>{Ue=!0,Oh()},we=new wh(nt,G,VM),ae=new xh(nt,Se,G,we,IM),await Se.load();let t=Se.J.g5;nt.g.use(Se.near,t.w,t.h,t.s),await ae.load(),Lt=!0,Qe.dataset.real="1",Se.on=!0,Se.g.visible=!0,nt.air=Se.air,nt.film=()=>we.film(),nt.paint=n=>we.paint(n),nt.drawn(!1),nt.skyMesh.visible=!1,Se.pm_.visible=!0,nt.upU.value=.6,It.uNear.value=4.5,It.uGrow.value=1,nt.setSun(2026,5,9,15),G0(),G.air=!0,G.setReach(Se.air.J.q),G.minD=58,G.maxD=2600,G.pts=FM(),$e=Se.air.J.h||null,nt.relabel(),nt.pick(P.pid),id(),sd(),da(!0),Object.assign(G.s,{h:0},G.home),G.snap();let e=at("hero").querySelector("p");e&&(e.textContent=rn.sub),P.bm&&!$e&&(P.bm=0),P.bm&&Ki(!0,!0),await new Promise(n=>{let s=0,r=()=>{Se.update(),Se.air.n>0||++s>60?(nt.render(),n()):setTimeout(r,40)};r()})}catch(t){console.error(t),Se=ae=we=$e=null,Lt=!1,G.air=!1,nt.air=null,nt.film=null,P.bm=0,nt.drawn(!0),nt.g.use(),da(!0)}}async function qM(i,t,e,n){let s={s:{...G.s},o:{...G.o},ins:{...G.ins},in:{...G.in},w:nt.w,h:nt.h,pr:nt.r.getPixelRatio(),lab:It.uLab.value,tw:G.tw,sp:G.spin,min:G.minD},r=Se.air;Qn(),Qe.classList.add("busy"),G.tw=null,G.spin=!1,G.ins={l:0,r:0,t:0,b:0},G.in={...G.ins},nt.resize(i,t,1),G.minD=40,Object.assign(G.s,{h:0},typeof e=="function"?e():e),G.snap(),P.shoot=!0;for(let a=0;a<160&&(Se.update(),!(a>4&&!Se.pending&&!r.waiting));a++)await new Promise(o=>setTimeout(o,60));return nd(1),nt.house3&&nt.fitShadow(G.s.x,G.s.z,120),nt.render(),n.drawImage(at("c"),0,0,i,t),P.shoot=!1,Qe.classList.remove("busy"),G.minD=s.min,G.ins=s.ins,G.in=s.in,nt.resize(s.w,s.h,s.pr),Object.assign(G.s,s.s),Object.assign(G.o,s.o),G.apply(),G.spin=s.sp,It.uLab.value=s.lab,Ue=!0,be(),!0}function Ki(i,t){if(!$e)return;let e=P.bm;P.bm=i?1:0,Se.air.show(i?cs().concat(W0()).filter(n=>$e[n]):[],t||P.still),Ph=null,on(),i&&!e&&P.v==="home"&&!Le&&an(!1),i&&!e&&ae&&ae.on&&(Qn(),P.pid&&P.v==="plot"&&fa(P.pid,{flat:!0})),Ue=!0,be()}function $M(){let i=P.bm&&$e&&!(we&&we.on)&&!Le&&!P.tv,t=i?F.dir+P.pid+cs().length:"";if(t!==Ph&&(Ph=t,Io.forEach(c=>c.e.remove()),Io=i?Object.keys($e).filter(c=>bt[c]&&bt[c].st!=="S").map(c=>{let u=document.createElement("div");return u.className="pin hp"+(c===P.pid?" on":"")+(bt[c].st==="R"?" R":""),u.innerHTML=`<button class="num" data-a="bp" data-id="${c}" aria-label="${F.plot} ${c}">${c}</button>`,u.style.display="none",at("pins").append(u),{e:u,id:c,q:$e[c],v:!1}}):[]),!Io.length)return;let e=nt.w,n=nt.h,s=nt.cam.projectionMatrix.elements,r=nt.cam.matrixWorldInverse.elements,a=[],o=[];for(let c of Io){let[u,f,h,d]=c.q,p=r[0]*u+r[4]*(f+1.4)+r[8]*h+r[12],x=r[1]*u+r[5]*(f+1.4)+r[9]*h+r[13],g=r[2]*u+r[6]*(f+1.4)+r[10]*h+r[14];if(g<-1){let m=((s[0]*p+s[8]*g)/-g*.5+.5)*e,b=(.5-(s[5]*x+s[9]*g)/-g*.5)*n,_=d*s[0]*e/2/-g,M=c.id===P.pid;(M||_>(Yt?34:40))&&m>24&&m<e-24&&b>60&&b<n-(Yt?ji+70:20)&&!tg(m,b)&&o.push([M?-1:-g,c,m,b])}}o.sort((c,u)=>c[0]-u[0]);let l=new Set;for(let[,c,u,f]of o)a.some(h=>Math.abs(h[0]-u)<50&&Math.abs(h[1]-f)<32)||(a.push([u,f]),l.add(c),c.e.style.transform=`translate(${u.toFixed(1)}px,${(f-12).toFixed(1)}px)`);for(let c of Io){let u=l.has(c);c.v!==u&&(c.v=u,c.e.style.display=u?"":"none")}}function XM(i,t){let e=G.rayAt(i,t),n=e.origin,s=e.direction,r=null,a=1e9;for(let o in $e){if(!bt[o]||bt[o].st==="S")continue;let[l,c,u,f,h]=$e[o],d=f*.5,p=0,x=1e9;for(let[g,m,b,_]of[[n.x,s.x,l-d,l+d],[n.y,s.y,h,c],[n.z,s.z,u-d,u+d]]){let M=1/(m||1e-9),w=(b-g)*M,y=(_-g)*M;w>y&&([w,y]=[y,w]),p=Math.max(p,w),x=Math.min(x,y)}p<x&&p<a&&(a=p,r=o)}return r}var jf=0,F0=0,jM=i=>{let t=nt.b,e=null;for(let n=0;n<t.gi.length;n+=3){let s=t.gi[n];if(t.gp[s]<0)continue;let r=[0,1,2].map(a=>[t.gx[2*t.gi[n+a]]/39.9-820,t.gx[2*t.gi[n+a]+1]/39.9-320]).flat();if(Hi(r,i[0],i[1])){e=t.gp[s];break}}return e!==null};function U0(i){if(!Array.isArray(i))return!1;let t=!1;for(let e of i){let n=bt[e.plot_id];if(!n||e.plot_id==="225")continue;let s={Available:"A",Reserved:"R",Sold:"S"}[e.status];s&&n.st!==s&&(n.st=s,t=!0)}return t}var KM=!1;function YM(){KM=!0;let i=Cs.get("plot"),t=LM(vM.get("b")),e=Cs.get("q");if(at("load").classList.add("off"),setTimeout(()=>at("load").remove(),800),P.tv){an(!1),It.uGrow.value=1,NM();return}let n=Cs.get("fly"),s=Lt&&n?ae.J.c.findIndex(l=>l.id===n):-1;if(s>=0&&!(i&&bt[i])){ua(null,s,ae.J.c[s].a||0);return}if(i&&bt[i]){Qf.forEach((l,c)=>{l[0]=2,l[3]=.95}),an(!1),i==="225"?Ls():bt[i].st==="A"&&t?Hh(i,t):q0(i),be();return}if(Cs.has("ar")&&Y0(),e){an(!1),at("q").value=e,zh(e,{go:!0}),be();return}if(P.still){Yt&&!Lt&&an(!1),P.bm&&$e&&Ki(!0),on(),be();return}let r=P.h,a=G.home,o=Xr(...kh())[0]+.12;if(Vn={t:0},Lt){Object.assign(G.s,{...a,h:0,a:a.a-.9,p:.36,D:a.D*.62}),G.snap(),G.fly({...a,h:0},{ms:5200,flat:!0,then:()=>{Fh(),P.v==="home"&&(G.spin=.5)}}),on(),be();return}It.uGrow.value=0,Xi={t:0,d:2.9},P.h=o,Zn(o),Object.assign(G.s,{...a,a:a.a-.62,p:Math.min(1.2,a.p+.28),D:a.D*1.12}),G.apply(),G.fly(a,{ms:4200,flat:!0,then:()=>{G.spin=!Yt}}),Ih(r,4200,()=>{Fh(),Yt&&setTimeout(()=>an(!1),1300)}),be()}function Fh(){Vn&&(Vn=null,Xi&&(Xi=null,It.uGrow.value=1,nt.dirtyShadow=!0),On&&(On=null,Zn(Bo())),be())}try{if(!document.createElement("canvas").getContext("webgl2"))throw 0;Jf().catch(t=>{console.error(t),k0(F.err)})}catch{ud("ar"),k0(F.nogl)}function k0(i){let t=at("load");t&&(t.innerHTML=`<div class="ld"><i class="lg"></i><p>${i}</p><p><a class="bt" href="">${F.retry}</a></p><p><a class="bt" href="../">${F.real}</a></p></div>`)}
