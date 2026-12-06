/* three.js, MIT License, Copyright 2010-2024 three.js authors */
var Fd=0,Yh=1,zd=2;var qu=1,Bd=2,gi=3,Vi=0,nn=1,Ut=2,ki=0,js=1,Vo=2,$h=3,Zh=4,Od=5,ps=100,Hd=101,kd=102,Vd=103,Wd=104,Gd=200,qd=201,Xd=202,Yd=203,Ic=204,Lc=205,$d=206,Zd=207,Kd=208,Jd=209,jd=210,Qd=211,tp=212,ep=213,np=214,Dc=0,Uc=1,Nc=2,nr=3,Fc=4,zc=5,Bc=6,Oc=7,Xu=0,ip=1,sp=2,Qn=0,rp=1,op=2,ap=3,cp=4,lp=5,hp=6,up=7;var Yu=300,ir=301,sr=302,Hc=303,kc=304,sa=306,ti=1e3,vi=1001,Vc=1002,Cn=1003,fp=1004;var po=1005;var Re=1006,tc=1007;var We=1008;var un=1009,$u=1010,Zu=1011,Or=1012,Xl=1013,Mi=1014,Rn=1015,_s=1016,Yl=1017,$l=1018,rr=1020,Ku=35902,Ju=1021,ju=1022,hn=1023,Qu=1024,tf=1025,Qs=1026,or=1027,ra=1028,Zl=1029,ef=1030,Kl=1031;var Jl=1033,zo=33776,Bo=33777,Oo=33778,Ho=33779,Wc=35840,Gc=35841,qc=35842,Xc=35843,Yc=36196,$c=37492,Zc=37496,Kc=37808,Jc=37809,jc=37810,Qc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,ko=36492,hl=36494,ul=36495,nf=36283,fl=36284,dl=36285,pl=36286;var Wo=2300,ml=2301,ec=2302,Kh=2400,Jh=2401,jh=2402;var dp=3200,pp=3201;var mp=0,gp=1,jn="",en="srgb",Yi="srgb-linear",oa="linear",ge="srgb";var zs=7680;var Qh=519,vp=512,xp=513,yp=514,aa=515,_p=516,Mp=517,bp=518,Sp=519,gl=35044,ni=35048;var Hr="300 es",xi=2e3,Go=2001,Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Fr=Math.PI/180,kr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function jl(i,t){return(i%t+t)%t}function Ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function wp(i,t,e){return i!==t?(e-i)/(t-i):0}function zr(i,t,e){return(1-e)*i+e*t}function Tp(i,t,e,n){return zr(i,t,1-Math.exp(-e*n))}function Ap(i,t=1){return t-Math.abs(jl(i,t*2)-t)}function Rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ip(i,t){return i+Math.random()*(t-i)}function Lp(i){return i*(.5-Math.random())}function Dp(i){i!==void 0&&(tu=i);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Up(i){return i*Fr}function Np(i){return i*kr}function Fp(i){return(i&i-1)===0&&i!==0}function zp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Op(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ql={DEG2RAD:Fr,RAD2DEG:kr,generateUUID:yi,clamp:Ye,euclideanModulo:jl,mapLinear:Ep,inverseLerp:wp,lerp:zr,damp:Tp,pingpong:Ap,smoothstep:Rp,smootherstep:Cp,randInt:Pp,randFloat:Ip,randFloatSpread:Lp,seededRandom:Dp,degToRad:Up,radToDeg:Np,isPowerOfTwo:Fp,ceilPowerOfTwo:zp,floorPowerOfTwo:Bp,setQuaternionFromProperEuler:Op,normalize:pe,denormalize:Wn},Nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],S=s[2],E=s[5],w=s[8];return r[0]=o*v+a*x+c*S,r[3]=o*m+a*_+c*E,r[6]=o*p+a*y+c*w,r[1]=l*v+h*x+u*S,r[4]=l*m+h*_+u*E,r[7]=l*p+h*y+u*w,r[2]=d*v+f*x+g*S,r[5]=d*m+f*_+g*E,r[8]=d*p+f*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new Ht;function sf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=qo("canvas");return i.style.display="block",i}var eu={};function Ur(i){i in eu||(eu[i]=!0,console.warn(i))}function kp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Yi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?oa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Yi]:{primaries:nu,whitePoint:su,transfer:oa,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:nu,whitePoint:su,transfer:ge,toXYZ:ru,fromXYZ:ou,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Bs,vl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bs===void 0&&(Bs=qo("canvas")),Bs.width=t.width,Bs.height=t.height;let n=Bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ic(s[o].image)):r.push(ic(s[o]))}else r=ic(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,yn=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vi,s=vi,r=Re,o=We,a=hn,c=un,l=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=yi(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ti:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ti:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Yu;yn.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,S=(p+1)/2,E=(h+d)/4,w=(u+v)/4,A=(g+m)/4;return _>y&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=w/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yo=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),E=Math.atan2(S,p*x);m=Math.sin(m*E)/S,a=Math.sin(a*E)/S}let y=a*x;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sc.copy(this).projectOnVector(t),this.sub(sc)}reflect(t){return this.sub(sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new L,au=new fn,vs=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),go.subVectors(this.max,Pr),Os.subVectors(t.a,Pr),Hs.subVectors(t.b,Pr),ks.subVectors(t.c,Pr),Ni.subVectors(Hs,Os),Fi.subVectors(ks,Hs),as.subVectors(Os,ks);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-as.z,as.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,as.z,0,-as.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-as.y,as.x,0];return!rc(e,Os,Hs,ks,go)||(e=[1,0,0,0,1,0,0,0,1],!rc(e,Os,Hs,ks,go))?!1:(vo.crossVectors(Ni,Fi),e=[vo.x,vo.y,vo.z],rc(e,Os,Hs,ks,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ui=[new L,new L,new L,new L,new L,new L,new L,new L],On=new L,mo=new vs,Os=new L,Hs=new L,ks=new L,Ni=new L,Fi=new L,as=new L,Pr=new L,go=new L,vo=new L,cs=new L;function rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);let a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),l=e.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Xp=new vs,Ir=new L,oc=new L,bi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(oc)),this.expandByPoint(Ir.copy(t.center).sub(oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new L,ac=new L,xo=new L,zi=new L,cc=new L,yo=new L,lc=new L,_l=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ac.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(ac);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=zi.dot(this.direction),c=-zi.dot(xo),l=zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ac).addScaledVector(xo,d),f}intersectSphere(t,e){fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,s,r){cc.subVectors(e,t),yo.subVectors(n,t),lc.crossVectors(cc,yo);let o=this.direction.dot(lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let c=a*this.direction.dot(yo.crossVectors(zi,yo));if(c<0)return null;let l=a*this.direction.dot(cc.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(lc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,$p)}lookAt(t,e,n){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Bi.crossVectors(n,Tn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Bi.crossVectors(n,Tn)),Bi.normalize(),_o.crossVectors(Tn,Bi),s[0]=Bi.x,s[4]=_o.x,s[8]=Tn.x,s[1]=Bi.y,s[5]=_o.y,s[9]=Tn.y,s[2]=Bi.z,s[6]=_o.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],S=n[15],E=s[0],w=s[4],A=s[8],M=s[12],b=s[1],C=s[5],U=s[9],D=s[13],N=s[2],$=s[6],k=s[10],H=s[14],I=s[3],W=s[7],Y=s[11],J=s[15];return r[0]=o*E+a*b+c*N+l*I,r[4]=o*w+a*C+c*$+l*W,r[8]=o*A+a*U+c*k+l*Y,r[12]=o*M+a*D+c*H+l*J,r[1]=h*E+u*b+d*N+f*I,r[5]=h*w+u*C+d*$+f*W,r[9]=h*A+u*U+d*k+f*Y,r[13]=h*M+u*D+d*H+f*J,r[2]=g*E+v*b+m*N+p*I,r[6]=g*w+v*C+m*$+p*W,r[10]=g*A+v*U+m*k+p*Y,r[14]=g*M+v*D+m*H+p*J,r[3]=x*E+_*b+y*N+S*I,r[7]=x*w+_*C+y*$+S*W,r[11]=x*A+_*U+y*k+S*Y,r[15]=x*M+_*D+y*H+S*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,_=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,S=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,E=e*x+n*_+s*y+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=x*w,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*w,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*w,t[4]=_*w,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*w,t[8]=y*w,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*w,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*w,t[12]=S*w,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,x=c*l,_=c*h,y=c*u,S=n.x,E=n.y,w=n.z;return s[0]=(1-(v+p))*S,s[1]=(f+y)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+_)*w,s[9]=(m-x)*w,s[10]=(1-(d+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===xi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,v;if(a===xi)g=(o+r)*u,v=-2*u;else if(a===Go)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new L,Hn=new Ft,Yp=new L(0,0,0),$p=new L(1,1,1),Bi=new L,_o=new L,Tn=new L,cu=new Ft,lu=new fn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zp=0,hu=new L,Ws=new fn,di=new Ft,Mo=new L,Lr=new L,Kp=new L,Jp=new fn,uu=new L(1,0,0),fu=new L(0,1,0),du=new L(0,0,1),pu={type:"added"},jp={type:"removed"},Gs={type:"childadded",child:null},hc={type:"childremoved",child:null},Gn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new sn,n=new fn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Ht}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(t,e){return Ws.setFromAxisAngle(t,e),this.quaternion.premultiply(Ws),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mo.copy(t):Mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Lr,Mo,this.up):di.lookAt(Mo,Lr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(di),this.quaternion.premultiply(Ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Gn.DEFAULT_UP=new L(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new L,pi=new L,uc=new L,mi=new L,qs=new L,Xs=new L,mu=new L,fc=new L,dc=new L,pc=new L,mc=new me,gc=new me,vc=new me,ms=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),pi.subVectors(n,e),uc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(pi),c=kn.dot(uc),l=pi.dot(pi),h=pi.dot(uc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return mc.setScalar(0),gc.setScalar(0),vc.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mc,r.x),o.addScaledVector(gc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),pi.subVectors(t,e),kn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),kn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Xs.subVectors(r,n),fc.subVectors(t,n);let c=qs.dot(fc),l=Xs.dot(fc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=qs.dot(dc),u=Xs.dot(dc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(qs,o);pc.subVectors(t,r);let f=qs.dot(pc),g=Xs.dot(pc);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Xs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mu.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(mu,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(qs,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},bo={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=jl(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return re.fromWorkingColorSpace(tn.copy(this),t),Math.round(Ye(tn.r*255,0,255))*65536+Math.round(Ye(tn.g*255,0,255))*256+Math.round(Ye(tn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=en){re.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(bo);let n=zr(Oi.h,bo.h,e),s=zr(Oi.s,bo.s,e),r=zr(Oi.l,bo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new ee;ee.NAMES=rf;var Qp=0,ar=class extends Wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=yi(),this.name="",this.blending=js,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Lc,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Zo=class extends ar{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new L,So=new Nt,Zt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gl&&(t.usage=this.usage),t}};var Ko=class extends Zt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Zt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Zt{constructor(t,e,n){super(new Float32Array(t),e,n)}},tm=0,Ln=new Ft,yc=new Gn,Ys=new L,An=new vs,Dr=new vs,Ve=new L,ie=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sf(t)?Jo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(An.min,Dr.min),An.expandByPoint(Ve),Ve.addVectors(An.max,Dr.max),An.expandByPoint(Ve)):(An.expandByPoint(Dr.min),An.expandByPoint(Dr.max))}An.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ve.fromBufferAttribute(a,l),c&&(Ys.fromBufferAttribute(t,l),Ve.add(Ys)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;let l=new L,h=new L,u=new L,d=new Nt,f=new Nt,g=new Nt,v=new L,m=new L;function p(A,M,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(v),a[M].add(v),a[b].add(v),c[A].add(m),c[M].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){let b=x[A],C=b.start,U=b.count;for(let D=C,N=C+U;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new L,y=new L,S=new L,E=new L;function w(A){S.fromBufferAttribute(s,A),E.copy(S);let M=a[A];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(E,M);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,M=x.length;A<M;++A){let b=x[A],C=b.start,U=b.count;for(let D=C,N=C+U;D<N;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new Ft,ls=new _l,Eo=new bi,vu=new L,wo=new L,To=new L,Ao=new L,_c=new L,Ro=new L,xu=new L,Co=new L,pt=class extends Gn{constructor(t=new ie,e=new Zo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_c.fromBufferAttribute(u,t),o?Ro.addScaledVector(_c,h):Ro.addScaledVector(_c.sub(e),h))}e.add(Ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Eo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Eo,vu)===null||ls.origin.distanceToSquared(vu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){let E=a.getX(y),w=a.getX(y+1),A=a.getX(y+2);s=Po(this,p,t,n,l,h,u,E,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=Po(this,o,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,S=_;y<S;y+=3){let E=y,w=y+1,A=y+2;s=Po(this,p,t,n,l,h,u,E,w,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=Po(this,o,t,n,l,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function em(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Vi,a),c===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:i}}function Po(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wo),i.getVertexPosition(c,To),i.getVertexPosition(l,Ao);let h=em(i,t,e,n,wo,To,Ao,xu);if(h){let u=new L;ms.getBarycoord(xu,wo,To,Ao,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,c,l,u,new Nt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,c,l,u,new Nt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};ms.getNormal(wo,To,Ao,d.normal),h.face=d,h.barycoord=u}return h}var Vr=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(v,m,p,x,_,y,S,E,w,A,M){let b=y/w,C=S/A,U=y/2,D=S/2,N=E/2,$=w+1,k=A+1,H=0,I=0,W=new L;for(let Y=0;Y<k;Y++){let J=Y*C-D;for(let mt=0;mt<$;mt++){let At=mt*b-U;W[v]=At*x,W[m]=J*_,W[p]=N,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=E>0?1:-1,h.push(W.x,W.y,W.z),u.push(mt/w),u.push(1-Y/A),H+=1}}for(let Y=0;Y<A;Y++)for(let J=0;J<w;J++){let mt=d+J+$*Y,At=d+J+$*(Y+1),G=d+(J+1)+$*(Y+1),et=d+(J+1)+$*Y;c.push(mt,At,et),c.push(At,G,et),I+=6}a.addGroup(f,I,M),f+=I,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function of(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var im={clone:cr,merge:ln},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends ar{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},lr=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new L,yu=new Nt,_u=new Nt,$e=class extends lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,_u),e.subVectors(_u,yu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=-90,Zs=1,Ml=class extends Gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new $e($s,Zs,t,e);r.layers=this.layers,this.add(r);let o=new $e($s,Zs,t,e);o.layers=this.layers,this.add(o);let a=new $e($s,Zs,t,e);a.layers=this.layers,this.add(a);let c=new $e($s,Zs,t,e);c.layers=this.layers,this.add(c);let l=new $e($s,Zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jo=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bl=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Re}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ki});r.uniforms.tEquirect.value=e;let o=new pt(s,r),a=e.minFilter;return e.minFilter===We&&(e.minFilter=Re),new Ml(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Mc=new L,om=new L,am=new Ht,Vn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||am.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new bi,Io=new L,Gi=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+h,m+g,y+x).normalize(),n[3].setComponents(c-o,d-h,m-g,y-x).normalize(),n[4].setComponents(c-a,d-u,m-v,y-_).normalize(),e===xi)n[5].setComponents(c+a,d+u,m+v,y+_).normalize();else if(e===Go)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function af(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hr=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let _=0;_<l;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let _=x+l*p,y=x+l*(p+1),S=x+1+l*(p+1),E=x+1+l*p;f.push(_,y,E),f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Sm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,a0=`struct PhysicalMaterial {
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
}`,c0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,g1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,M1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,D1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,N1=`#define TOON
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
}`,F1=`uniform float size;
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
}`,z1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,O1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:lm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:fm,alphatest_fragment:dm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:vm,batching_vertex:xm,begin_vertex:ym,beginnormal_vertex:_m,bsdfs:Mm,iridescence_fragment:bm,bumpmap_pars_fragment:Sm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Im,common:Lm,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Fm,emissivemap_fragment:zm,emissivemap_pars_fragment:Bm,colorspace_fragment:Om,colorspace_pars_fragment:Hm,envmap_fragment:km,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:e0,envmap_vertex:qm,fog_vertex:Xm,fog_pars_vertex:Ym,fog_fragment:$m,fog_pars_fragment:Zm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Jm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:t0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:c0,lights_fragment_maps:l0,lights_fragment_end:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:v0,map_particle_pars_fragment:x0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:_0,morphinstance_vertex:M0,morphcolor_vertex:b0,morphnormal_vertex:S0,morphtarget_pars_vertex:E0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:P0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:N0,opaque_fragment:F0,packing:z0,premultiplied_alpha_fragment:B0,project_vertex:O0,dithering_fragment:H0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:q0,shadowmap_vertex:X0,shadowmask_pars_fragment:Y0,skinbase_vertex:$0,skinning_pars_vertex:Z0,skinning_vertex:K0,skinnormal_vertex:J0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:t1,tonemapping_pars_fragment:e1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:o1,worldpos_vertex:a1,background_vert:c1,background_frag:l1,backgroundCube_vert:h1,backgroundCube_frag:u1,cube_vert:f1,cube_frag:d1,depth_vert:p1,depth_frag:m1,distanceRGBA_vert:g1,distanceRGBA_frag:v1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:_1,linedashed_frag:M1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:E1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:P1,meshphong_frag:I1,meshphysical_vert:L1,meshphysical_frag:D1,meshtoon_vert:U1,meshtoon_frag:N1,points_vert:F1,points_frag:z1,shadow_vert:B1,shadow_frag:O1,sprite_vert:H1,sprite_frag:k1},ot={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Jn={basic:{uniforms:ln([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ln([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ee(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ln([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ln([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ln([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new ee(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ln([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ln([ot.points,ot.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ln([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ln([ot.common,ot.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ln([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ln([ot.sprite,ot.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:ln([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:ln([ot.lights,ot.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Jn.physical={uniforms:ln([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Lo={r:0,b:0,g:0},us=new sn,V1=new Ft;function W1(i,t,e,n,s,r,o){let a=new ee(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===sa)?(h===void 0&&(h=new pt(new Vr(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:cr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(us)),h.material.toneMapped=re.getTransfer(y.colorSpace)!==ge,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new hr(2,2),new yt({name:"BackgroundMaterial",uniforms:cr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(Lo,of(i)),n.buffers.color.setClear(Lo.r,Lo.g,Lo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function G1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,U,D,N){let $=!1,k=u(D,U,C);r!==k&&(r=k,l(r.object)),$=f(b,D,U,N),$&&g(b,D,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(b,C,U,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,U){let D=U.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let $=N[C.id];$===void 0&&($={},N[C.id]=$);let k=$[D];return k===void 0&&(k=d(c()),$[D]=k),k}function d(b){let C=[],U=[],D=[];for(let N=0;N<e;N++)C[N]=0,U[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,C,U,D){let N=r.attributes,$=C.attributes,k=0,H=U.getAttributes();for(let I in H)if(H[I].location>=0){let Y=N[I],J=$[I];if(J===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(b,C,U,D){let N={},$=C.attributes,k=0,H=U.getAttributes();for(let I in H)if(H[I].location>=0){let Y=$[I];Y===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),N[I]=J,k++}r.attributes=N,r.attributesNum=k,r.index=D}function v(){let b=r.newAttributes;for(let C=0,U=b.length;C<U;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let U=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;U[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),N[b]!==C&&(i.vertexAttribDivisor(b,C),N[b]=C)}function x(){let b=r.newAttributes,C=r.enabledAttributes;for(let U=0,D=C.length;U<D;U++)C[U]!==b[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function _(b,C,U,D,N,$,k){k===!0?i.vertexAttribIPointer(b,C,U,N,$):i.vertexAttribPointer(b,C,U,D,N,$)}function y(b,C,U,D){v();let N=D.attributes,$=U.getAttributes(),k=C.defaultAttributeValues;for(let H in $){let I=$[H];if(I.location>=0){let W=N[H];if(W===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),W!==void 0){let Y=W.normalized,J=W.itemSize,mt=t.get(W);if(mt===void 0)continue;let At=mt.buffer,G=mt.type,et=mt.bytesPerElement,dt=G===i.INT||G===i.UNSIGNED_INT||W.gpuType===Xl;if(W.isInterleavedBufferAttribute){let at=W.data,Ct=at.stride,It=W.offset;if(at.isInstancedInterleavedBuffer){for(let wt=0;wt<I.locationSize;wt++)p(I.location+wt,at.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<I.locationSize;wt++)m(I.location+wt);i.bindBuffer(i.ARRAY_BUFFER,At);for(let wt=0;wt<I.locationSize;wt++)_(I.location+wt,J/I.locationSize,G,Y,Ct*et,(It+J/I.locationSize*wt)*et,dt)}else{if(W.isInstancedBufferAttribute){for(let at=0;at<I.locationSize;at++)p(I.location+at,W.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let at=0;at<I.locationSize;at++)m(I.location+at);i.bindBuffer(i.ARRAY_BUFFER,At);for(let at=0;at<I.locationSize;at++)_(I.location+at,J/I.locationSize,G,Y,J*et,J/I.locationSize*at*et,dt)}}else if(k!==void 0){let Y=k[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(I.location,Y);break;case 3:i.vertexAttrib3fv(I.location,Y);break;case 4:i.vertexAttrib4fv(I.location,Y);break;default:i.vertexAttrib1fv(I.location,Y)}}}}x()}function S(){A();for(let b in n){let C=n[b];for(let U in C){let D=C[U];for(let N in D)h(D[N].object),delete D[N];delete C[U]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let U in C){let D=C[U];for(let N in D)h(D[N].object),delete D[N];delete C[U]}delete n[b.id]}function w(b){for(let C in n){let U=n[C];if(U[b.id]===void 0)continue;let D=U[b.id];for(let N in D)h(D[N].object),delete D[N];delete U[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function q1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function X1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===_s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==un&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:E}}function Y1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,_=x*4,y=p.clippingState||null;c.value=y,y=h(g,d,_,f);for(let S=0;S!==_;++S)y[S]=e[S];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function $1(i){let t=new WeakMap;function e(o,a){return a===Hc?o.mapping=ir:a===kc&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hc||a===kc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new bl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Si=class extends lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,Mu=[.125,.215,.35,.446,.526,.582],gs=20,bc=new Si,bu=new ee,Sc=null,Ec=0,wc=0,Tc=!1,ds=(1+Math.sqrt(5))/2,Ks=1/ds,Su=[new L(-ds,Ks,0),new L(ds,Ks,0),new L(-Ks,0,ds),new L(Ks,0,ds),new L(0,ds,-Ks),new L(0,ds,Ks),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,Ec,wc),this._renderer.xr.enabled=Tc,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:_s,format:hn,colorSpace:Yi,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(r)),this._blurMaterial=K1(r,t,e)}return s}_compileMaterial(t){let e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,bc)}_sceneToCubeUV(t,e,n,s){let a=new $e(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bu),h.toneMapping=Qn,h.autoClear=!1;let f=new Zo({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new pt(new Vr,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(bu),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Do(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Do(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,bc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):gs;m>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let p=[],x=0;for(let w=0;w<gs;++w){let A=w/v,M=Math.exp(-A*A/2);p.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],S=3*y*(s>_-Js?s-_+Js:0),E=4*(this._cubeSize-y);Do(e,S,E,3*y,2*y),c.setRenderTarget(e),c.render(u,bc)}};function Z1(i){let t=[],e=[],n=[],s=i,r=i-Js+1+Mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Js?c=Mu[o-i+Js-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,A=E>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(M,v*g*E),_.set(d,m*g*E);let b=[E,E,E,E,E,E];y.set(b,p*g*E)}let S=new ie;S.setAttribute("position",new Zt(x,v)),S.setAttribute("uv",new Zt(_,m)),S.setAttribute("faceIndex",new Zt(y,p)),t.push(S),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function K1(i,t,e){let n=new Float32Array(gs),s=new L(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wu(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Tu(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function th(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function J1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hc||c===kc,h=c===ir||c===sr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Qo(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Qo(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function j1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Q1(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){let S=x[_+0],E=x[_+1],w=x[_+2];d.push(S,E,E,w,w,S)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let S=_+0,E=_+1,w=_+2;d.push(S,E,E,w,w,S)}}else return;let m=new(sf(d)?Jo:Ko)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function tg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function eg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ng(i,t,e){let n=new WeakMap,s=new me;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*S*4*u),w=new Yo(E,y,S,u);w.type=Rn,w.needsUpdate=!0;let A=_*4;for(let b=0;b<u;b++){let C=m[b],U=p[b],D=x[b],N=y*S*4*b;for(let $=0;$<C.count;$++){let k=$*A;f===!0&&(s.fromBufferAttribute(C,$),E[N+k+0]=s.x,E[N+k+1]=s.y,E[N+k+2]=s.z,E[N+k+3]=0),g===!0&&(s.fromBufferAttribute(U,$),E[N+k+4]=s.x,E[N+k+5]=s.y,E[N+k+6]=s.z,E[N+k+7]=0),v===!0&&(s.fromBufferAttribute(D,$),E[N+k+8]=s.x,E[N+k+9]=s.y,E[N+k+10]=s.z,E[N+k+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Nt(y,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ig(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var qi=class extends yn{constructor(t,e,n,s,r,o,a,c,l,h=Qs){if(h!==Qs&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qs&&(n=Mi),n===void 0&&h===or&&(n=rr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},cf=new yn,Au=new qi(1,1),lf=new Yo,hf=new yl,uf=new jo,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ca(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),He(e,n)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),He(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Oe(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),He(e,n)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function mg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=aa,r=Au):r=cf,e.setTexture2D(t||r,s)}function _g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hf,s)}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||uf,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lf,s)}function Sg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return cg;case 35675:return lg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return vg;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}function Eg(i,t){i.uniform1fv(this.addr,t)}function wg(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tg(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ag(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Rg(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cg(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pg(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ig(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Dg(i,t){i.uniform3iv(this.addr,t)}function Ug(i,t){i.uniform4iv(this.addr,t)}function Ng(i,t){i.uniform1uiv(this.addr,t)}function Fg(i,t){i.uniform2uiv(this.addr,t)}function zg(i,t){i.uniform3uiv(this.addr,t)}function Bg(i,t){i.uniform4uiv(this.addr,t)}function Og(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cf,r[o])}function Hg(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hf,r[o])}function kg(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||uf,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=ca(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lf,r[o])}function Wg(i){switch(i){case 5126:return Eg;case 35664:return wg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return zg;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}var Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sg(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ac=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function Gg(i,t,e){let n=i.name,s=n.length;for(Ac.lastIndex=0;;){let r=Ac.exec(n),o=Ac.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Du(e,l===void 0?new Sl(a,i,t):new El(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wl(a),Du(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Gg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qg=37297,Xg=0;function Yg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nu=new Ht;function $g(i){re._getMatrix(Nu,re.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Yg(i.getShaderSource(t),o)}else return s}function Zg(i,t){let e=$g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kg(i,t){let e;switch(t){case rp:e="Linear";break;case op:e="Reinhard";break;case ap:e="Cineon";break;case cp:e="ACESFilmic";break;case hp:e="AgX";break;case up:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new L;function Jg(){re.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Nr(i){return i!==""}function zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tl(i){return i.replace(ev,iv)}var nv=new Map;function iv(i,t){let e=Xt[t];if(e===void 0){let n=nv.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Tl(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function av(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===sr&&(t="ENVMAP_MODE_REFRACTION"),t}function lv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xu:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function hv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ov(e),l=av(e),h=cv(e),u=lv(e),d=hv(e),f=jg(e),g=Qg(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(m=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Zg("linearToOutputTexel",e.outputColorSpace),Jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Nr).join(`
`)),o=Tl(o),o=zu(o,e),o=Bu(o,e),a=Tl(a),a=zu(a,e),a=Bu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,y=x+p+a,S=Uu(s,s.VERTEX_SHADER,_),E=Uu(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(E).trim(),$=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,E);else{let H=Fu(s,S,"vertex"),I=Fu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+H+`
`+I)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||N==="")&&(k=!1);k&&(C.diagnostics={runnable:$,programLog:U,vertexShader:{log:D,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(S),s.deleteShader(E),A=new er(s,v),M=tv(s,v)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,qg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}var fv=0,Al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rl(t),e.set(t,n)),n}},Rl=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function dv(i,t,e,n,s,r,o){let a=new $o,c=new Al,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,U,D){let N=U.fog,$=D.geometry,k=M.isMeshStandardMaterial?U.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),I=H&&H.mapping===sa?H.image.height:null,W=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Y=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,J=Y!==void 0?Y.length:0,mt=0;$.morphAttributes.position!==void 0&&(mt=1),$.morphAttributes.normal!==void 0&&(mt=2),$.morphAttributes.color!==void 0&&(mt=3);let At,G,et,dt;if(W){let de=Jn[W];At=de.vertexShader,G=de.fragmentShader}else At=M.vertexShader,G=M.fragmentShader,c.update(M),et=c.getVertexShaderID(M),dt=c.getFragmentShaderID(M);let at=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,wt=D.isBatchedMesh===!0,Me=!!M.map,te=!!M.matcap,Te=!!H,B=!!M.aoMap,an=!!M.lightMap,Kt=!!M.bumpMap,Jt=!!M.normalMap,Lt=!!M.displacementMap,be=!!M.emissiveMap,Pt=!!M.metalnessMap,P=!!M.roughnessMap,T=M.anisotropy>0,V=M.clearcoat>0,Q=M.dispersion>0,nt=M.iridescence>0,j=M.sheen>0,St=M.transmission>0,lt=T&&!!M.anisotropyMap,gt=V&&!!M.clearcoatMap,se=V&&!!M.clearcoatNormalMap,st=V&&!!M.clearcoatRoughnessMap,vt=nt&&!!M.iridescenceMap,Dt=nt&&!!M.iridescenceThicknessMap,Bt=j&&!!M.sheenColorMap,xt=j&&!!M.sheenRoughnessMap,ne=!!M.specularMap,qt=!!M.specularColorMap,xe=!!M.specularIntensityMap,F=St&&!!M.transmissionMap,ct=St&&!!M.thicknessMap,K=!!M.gradientMap,tt=!!M.alphaMap,ft=M.alphaTest>0,ht=!!M.alphaHash,Wt=!!M.extensions,Pe=Qn;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let je={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:At,fragmentShader:G,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:wt,batchingColor:wt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Yi,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:te,envMap:Te,envMapMode:Te&&H.mapping,envMapCubeUVHeight:I,aoMap:B,lightMap:an,bumpMap:Kt,normalMap:Jt,displacementMap:d&&Lt,emissiveMap:be,normalMapObjectSpace:Jt&&M.normalMapType===gp,normalMapTangentSpace:Jt&&M.normalMapType===mp,metalnessMap:Pt,roughnessMap:P,anisotropy:T,anisotropyMap:lt,clearcoat:V,clearcoatMap:gt,clearcoatNormalMap:se,clearcoatRoughnessMap:st,dispersion:Q,iridescence:nt,iridescenceMap:vt,iridescenceThicknessMap:Dt,sheen:j,sheenColorMap:Bt,sheenRoughnessMap:xt,specularMap:ne,specularColorMap:qt,specularIntensityMap:xe,transmission:St,transmissionMap:F,thicknessMap:ct,gradientMap:K,opaque:M.transparent===!1&&M.blending===js&&M.alphaToCoverage===!1,alphaMap:tt,alphaTest:ft,alphaHash:ht,combine:M.combine,mapUv:Me&&v(M.map.channel),aoMapUv:B&&v(M.aoMap.channel),lightMapUv:an&&v(M.lightMap.channel),bumpMapUv:Kt&&v(M.bumpMap.channel),normalMapUv:Jt&&v(M.normalMap.channel),displacementMapUv:Lt&&v(M.displacementMap.channel),emissiveMapUv:be&&v(M.emissiveMap.channel),metalnessMapUv:Pt&&v(M.metalnessMap.channel),roughnessMapUv:P&&v(M.roughnessMap.channel),anisotropyMapUv:lt&&v(M.anisotropyMap.channel),clearcoatMapUv:gt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(M.sheenRoughnessMap.channel),specularMapUv:ne&&v(M.specularMap.channel),specularColorMapUv:qt&&v(M.specularColorMap.channel),specularIntensityMapUv:xe&&v(M.specularIntensityMap.channel),transmissionMapUv:F&&v(M.transmissionMap.channel),thicknessMapUv:ct&&v(M.thicknessMap.channel),alphaMapUv:tt&&v(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Jt||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!$.attributes.uv&&(Me||tt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:D.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&re.getTransfer(M.map.colorSpace)===ge,decodeVideoTextureEmissive:be&&M.emissiveMap.isVideoTexture===!0&&re.getTransfer(M.emissiveMap.colorSpace)===ge,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Wt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&M.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=g[M.type],C;if(b){let U=Jn[b];C=im.clone(U.uniforms)}else C=M.uniforms;return C}function S(M,b){let C;for(let U=0,D=h.length;U<D;U++){let N=h[U];if(N.cacheKey===b){C=N,++C.usedTimes;break}}return C===void 0&&(C=new uv(i,b,M,r),h.push(C)),C}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:A}}function pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ku(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||mv),n.length>1&&n.sort(d||ku),s.length>1&&s.sort(d||ku)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vu,i.set(n,[o])):s>=r.length?(o=new Vu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yv=0;function _v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){let t=new vv,e=xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new Ft,o=new Ft;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,S=0,E=0,w=0;l.sort(_v);for(let M=0,b=l.length;M<b;M++){let C=l[M],U=C.color,D=C.intensity,N=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*D,u+=U.g*D,d+=U.b*D;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],D);w++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,I=e.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=k,f++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let H=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,H.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[v]=H.matrix,C.castShadow){let I=e.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,n.spotShadow[v]=I,n.spotShadowMap[v]=$,y++}v++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(U).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let H=C.shadow,I=e.get(C);I.shadowIntensity=H.intensity,I.shadowBias=H.bias,I.shadowNormalBias=H.normalBias,I.shadowRadius=H.radius,I.shadowMapSize=H.mapSize,I.shadowCameraNear=H.camera.near,I.shadowCameraFar=H.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=k,g++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(D),k.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=w,n.version=yv++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Wu(i){let t=new Mv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function bv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Wu(i),t.set(s,[a])):r>=o.length?(a=new Wu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cl=class extends ar{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends ar{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wv(i,t,e){let n=new Gi,s=new Nt,r=new Nt,o=new me,a=new Cl({depthPacking:pp}),c=new Pl,l={},h=e.maxTextureSize,u={[Vi]:nn,[nn]:Vi,[Ut]:Ut},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Sv,fragmentShader:Ev}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let p=this.type;this.render=function(E,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ki),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=p!==gi&&this.type===gi,N=p===gi&&this.type!==gi;for(let $=0,k=E.length;$<k;$++){let H=E[$],I=H.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let W=I.getFrameExtents();if(s.multiply(W),r.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,I.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,I.mapSize.y=r.y)),I.map===null||D===!0||N===!0){let J=this.type!==gi?{minFilter:Cn,magFilter:Cn}:{};I.map!==null&&I.map.dispose(),I.map=new Ge(s.x,s.y,J),I.map.texture.name=H.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();let Y=I.getViewportCount();for(let J=0;J<Y;J++){let mt=I.getViewport(J);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),U.viewport(o),I.updateMatrices(H,J),n=I.getFrustum(),y(w,A,I.camera,H,this.type)}I.isPointLightShadow!==!0&&this.type===gi&&x(I,A),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,C)};function x(E,w){let A=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ge(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,A,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,A,f,v,null)}function _(E,w,A,M){let b=null,C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=b.uuid,D=w.uuid,N=l[U];N===void 0&&(N={},l[U]=N);let $=N[D];$===void 0&&($=b.clone(),N[D]=$,w.addEventListener("dispose",S)),b=$}if(b.visible=w.visible,b.wireframe=w.wireframe,M===gi?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=A}return b}function y(E,w,A,M,b){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===gi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let D=t.update(E),N=E.material;if(Array.isArray(N)){let $=D.groups;for(let k=0,H=$.length;k<H;k++){let I=$[k],W=N[I.materialIndex];if(W&&W.visible){let Y=_(E,W,M,b);E.onBeforeShadow(i,E,w,A,D,Y,I),i.renderBufferDirect(A,null,D,Y,E,I),E.onAfterShadow(i,E,w,A,D,Y,I)}}}else if(N.visible){let $=_(E,N,M,b);E.onBeforeShadow(i,E,w,A,D,$,null),i.renderBufferDirect(A,null,D,$,E,null),E.onAfterShadow(i,E,w,A,D,$,null)}}let U=E.children;for(let D=0,N=U.length;D<N;D++)y(U[D],w,A,M,b)}function S(E){E.target.removeEventListener("dispose",S);for(let A in l){let M=l[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Tv={[Dc]:Uc,[Nc]:Bc,[Fc]:Oc,[nr]:zc,[Uc]:Dc,[Bc]:Nc,[Oc]:Fc,[zc]:nr};function Av(i,t){function e(){let F=!1,ct=new me,K=null,tt=new me(0,0,0,0);return{setMask:function(ft){K!==ft&&!F&&(i.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){F=ft},setClear:function(ft,ht,Wt,Pe,je){je===!0&&(ft*=Pe,ht*=Pe,Wt*=Pe),ct.set(ft,ht,Wt,Pe),tt.equals(ct)===!1&&(i.clearColor(ft,ht,Wt,Pe),tt.copy(ct))},reset:function(){F=!1,K=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,K=null,tt=null,ft=null;return{setReversed:function(ht){if(ct!==ht){let Wt=t.get("EXT_clip_control");ct?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Pe=ft;ft=null,this.setClear(Pe)}ct=ht},getReversed:function(){return ct},setTest:function(ht){ht?at(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ht){K!==ht&&!F&&(i.depthMask(ht),K=ht)},setFunc:function(ht){if(ct&&(ht=Tv[ht]),tt!==ht){switch(ht){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case zc:i.depthFunc(i.GEQUAL);break;case Bc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=ht}},setLocked:function(ht){F=ht},setClear:function(ht){ft!==ht&&(ct&&(ht=1-ht),i.clearDepth(ht),ft=ht)},reset:function(){F=!1,K=null,tt=null,ft=null,ct=!1}}}function s(){let F=!1,ct=null,K=null,tt=null,ft=null,ht=null,Wt=null,Pe=null,je=null;return{setTest:function(de){F||(de?at(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(de){ct!==de&&!F&&(i.stencilMask(de),ct=de)},setFunc:function(de,zn,li){(K!==de||tt!==zn||ft!==li)&&(i.stencilFunc(de,zn,li),K=de,tt=zn,ft=li)},setOp:function(de,zn,li){(ht!==de||Wt!==zn||Pe!==li)&&(i.stencilOp(de,zn,li),ht=de,Wt=zn,Pe=li)},setLocked:function(de){F=de},setClear:function(de){je!==de&&(i.clearStencil(de),je=de)},reset:function(){F=!1,ct=null,K=null,tt=null,ft=null,ht=null,Wt=null,Pe=null,je=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,S=null,E=null,w=new ee(0,0,0),A=0,M=!1,b=null,C=null,U=null,D=null,N=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,H=0,I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=H>=1):I.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=H>=2);let W=null,Y={},J=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),At=new me().fromArray(J),G=new me().fromArray(mt);function et(F,ct,K,tt){let ft=new Uint8Array(4),ht=i.createTexture();i.bindTexture(F,ht),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<K;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ct+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ht}let dt={};dt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),at(i.DEPTH_TEST),o.setFunc(nr),Kt(!1),Jt(Yh),at(i.CULL_FACE),B(ki);function at(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function It(F,ct){return u[F]!==ct?(i.bindFramebuffer(F,ct),u[F]=ct,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function wt(F,ct){let K=f,tt=!1;if(F){K=d.get(ct),K===void 0&&(K=[],d.set(ct,K));let ft=F.textures;if(K.length!==ft.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ht=0,Wt=ft.length;ht<Wt;ht++)K[ht]=i.COLOR_ATTACHMENT0+ht;K.length=ft.length,tt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,tt=!0);tt&&i.drawBuffers(K)}function Me(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let te={[ps]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};te[Vd]=i.MIN,te[Wd]=i.MAX;let Te={[Gd]:i.ZERO,[qd]:i.ONE,[Xd]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[jd]:i.SRC_ALPHA_SATURATE,[Kd]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Yd]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Qd]:i.CONSTANT_COLOR,[tp]:i.ONE_MINUS_CONSTANT_COLOR,[ep]:i.CONSTANT_ALPHA,[np]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,ct,K,tt,ft,ht,Wt,Pe,je,de){if(F===ki){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),F!==Od){if(F!==m||de!==M){if((p!==ps||y!==ps)&&(i.blendEquation(i.FUNC_ADD),p=ps,y=ps),de)switch(F){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.ONE,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,_=null,S=null,E=null,w.set(0,0,0),A=0,m=F,M=de}return}ft=ft||ct,ht=ht||K,Wt=Wt||tt,(ct!==p||ft!==y)&&(i.blendEquationSeparate(te[ct],te[ft]),p=ct,y=ft),(K!==x||tt!==_||ht!==S||Wt!==E)&&(i.blendFuncSeparate(Te[K],Te[tt],Te[ht],Te[Wt]),x=K,_=tt,S=ht,E=Wt),(Pe.equals(w)===!1||je!==A)&&(i.blendColor(Pe.r,Pe.g,Pe.b,je),w.copy(Pe),A=je),m=F,M=!1}function an(F,ct){F.side===Ut?Ct(i.CULL_FACE):at(i.CULL_FACE);let K=F.side===nn;ct&&(K=!K),Kt(K),F.blending===js&&F.transparent===!1?B(ki):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;a.setTest(tt),tt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Jt(F){F!==Fd?(at(i.CULL_FACE),F!==C&&(F===Yh?i.cullFace(i.BACK):F===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),C=F}function Lt(F){F!==U&&(k&&i.lineWidth(F),U=F)}function be(F,ct,K){F?(at(i.POLYGON_OFFSET_FILL),(D!==ct||N!==K)&&(i.polygonOffset(ct,K),D=ct,N=K)):Ct(i.POLYGON_OFFSET_FILL)}function Pt(F){F?at(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+$-1),W!==F&&(i.activeTexture(F),W=F)}function T(F,ct,K){K===void 0&&(W===null?K=i.TEXTURE0+$-1:K=W);let tt=Y[K];tt===void 0&&(tt={type:void 0,texture:void 0},Y[K]=tt),(tt.type!==F||tt.texture!==ct)&&(W!==K&&(i.activeTexture(K),W=K),i.bindTexture(F,ct||dt[F]),tt.type=F,tt.texture=ct)}function V(){let F=Y[W];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(F){At.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),At.copy(F))}function xt(F){G.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),G.copy(F))}function ne(F,ct){let K=l.get(ct);K===void 0&&(K=new WeakMap,l.set(ct,K));let tt=K.get(F);tt===void 0&&(tt=i.getUniformBlockIndex(ct,F.name),K.set(F,tt))}function qt(F,ct){let tt=l.get(ct).get(F);c.get(ct)!==tt&&(i.uniformBlockBinding(ct,tt,F.__bindingPointIndex),c.set(ct,tt))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,Y={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,S=null,E=null,w=new ee(0,0,0),A=0,M=!1,b=null,C=null,U=null,D=null,N=null,At.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:at,disable:Ct,bindFramebuffer:It,drawBuffers:wt,useProgram:Me,setBlending:B,setMaterial:an,setFlipSided:Kt,setCullFace:Jt,setLineWidth:Lt,setPolygonOffset:be,setScissorTest:Pt,activeTexture:P,bindTexture:T,unbindTexture:V,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:vt,texImage3D:Dt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:se,texStorage3D:st,texSubImage2D:j,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Bt,viewport:xt,reset:xe}}function Gu(i,t,e,n){let s=Rv(n);switch(e){case Ju:return i*t;case Qu:return i*t;case tf:return i*t*2;case ra:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case ef:return i*t*2/s.components*s.byteLength;case Kl:return i*t*2/s.components*s.byteLength;case ju:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Wc:case qc:return Math.max(i,8)*Math.max(t,8)/2;case Yc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nf:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rv(i){switch(i){case un:case $u:return{byteLength:1,components:1};case Or:case Zu:case _s:return{byteLength:2,components:1};case Yl:case $l:return{byteLength:2,components:4};case Mi:case Xl:case Rn:return{byteLength:4,components:1};case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return f?new OffscreenCanvas(P,T):qo("canvas")}function v(P,T,V){let Q=1,nt=Pt(P);if((nt.width>V||nt.height>V)&&(Q=V/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(Q*nt.width),St=Math.floor(Q*nt.height);u===void 0&&(u=g(j,St));let lt=T?g(j,St):u;return lt.width=j,lt.height=St,lt.getContext("2d").drawImage(P,0,0,j,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+St+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,T,V,Q,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=T;if(T===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),T===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),T===i.RGBA){let St=nt?oa:re.getTransfer(Q);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=St===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function y(P,T){let V;return P?T===null||T===Mi||T===rr?V=i.DEPTH24_STENCIL8:T===Rn?V=i.DEPTH32F_STENCIL8:T===Or&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Mi||T===rr?V=i.DEPTH_COMPONENT24:T===Rn?V=i.DEPTH_COMPONENT32F:T===Or&&(V=i.DEPTH_COMPONENT16),V}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Cn&&P.minFilter!==Re?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){let T=P.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&h.delete(T)}function w(P){let T=P.target;T.removeEventListener("dispose",w),b(T)}function A(P){let T=n.get(P);if(T.__webglInit===void 0)return;let V=P.source,Q=d.get(V);if(Q){let nt=Q[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(P),Object.keys(Q).length===0&&d.delete(V)}n.remove(P)}function M(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let V=P.source,Q=d.get(V);delete Q[T.__cacheKey],o.memory.textures--}function b(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let nt=0;nt<T.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=P.textures;for(let Q=0,nt=V.length;Q<nt;Q++){let j=n.get(V[Q]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(P)}let C=0;function U(){C=0}function D(){let P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function N(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function $(P,T){let V=n.get(P);if(P.isVideoTexture&&Lt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){let Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,P,T);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function k(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){G(V,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function H(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){G(V,P,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function I(P,T){let V=n.get(P);if(P.version>0&&V.__version!==P.version){et(V,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let W={[ti]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},Y={[Cn]:i.NEAREST,[fp]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[We]:i.LINEAR_MIPMAP_LINEAR},J={[vp]:i.NEVER,[Sp]:i.ALWAYS,[xp]:i.LESS,[aa]:i.LEQUAL,[yp]:i.EQUAL,[bp]:i.GEQUAL,[_p]:i.GREATER,[Mp]:i.NOTEQUAL};function mt(P,T){if(T.type===Rn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Re||T.magFilter===tc||T.magFilter===po||T.magFilter===We||T.minFilter===Re||T.minFilter===tc||T.minFilter===po||T.minFilter===We)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,W[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Y[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Cn||T.minFilter!==po&&T.minFilter!==We||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function At(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));let Q=T.source,nt=d.get(Q);nt===void 0&&(nt={},d.set(Q,nt));let j=N(T);if(j!==P.__cacheKey){nt[j]===void 0&&(nt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[j].usedTimes++;let St=nt[P.__cacheKey];St!==void 0&&(nt[P.__cacheKey].usedTimes--,St.usedTimes===0&&M(T)),P.__cacheKey=j,P.__webglTexture=nt[j].texture}return V}function G(P,T,V){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);let nt=At(P,T),j=T.source;e.bindTexture(Q,P.__webglTexture,i.TEXTURE0+V);let St=n.get(j);if(j.version!==St.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let lt=re.getPrimaries(re.workingColorSpace),gt=T.colorSpace===jn?null:re.getPrimaries(T.colorSpace),se=T.colorSpace===jn||lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let st=v(T.image,!1,s.maxTextureSize);st=be(T,st);let vt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),Bt=_(T.internalFormat,vt,Dt,T.colorSpace,T.isVideoTexture);mt(Q,T);let xt,ne=T.mipmaps,qt=T.isVideoTexture!==!0,xe=St.__version===void 0||nt===!0,F=j.dataReady,ct=S(T,st);if(T.isDepthTexture)Bt=y(T.format===or,T.type),xe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Bt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,vt,Dt,null));else if(T.isDataTexture)if(ne.length>0){qt&&xe&&e.texStorage2D(i.TEXTURE_2D,ct,Bt,ne[0].width,ne[0].height);for(let K=0,tt=ne.length;K<tt;K++)xt=ne[K],qt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,Dt,xt.data):e.texImage2D(i.TEXTURE_2D,K,Bt,xt.width,xt.height,0,vt,Dt,xt.data);T.generateMipmaps=!1}else qt?(xe&&e.texStorage2D(i.TEXTURE_2D,ct,Bt,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,vt,Dt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,st.width,st.height,0,vt,Dt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Bt,ne[0].width,ne[0].height,st.depth);for(let K=0,tt=ne.length;K<tt;K++)if(xt=ne[K],T.format!==hn)if(vt!==null)if(qt){if(F)if(T.layerUpdates.size>0){let ft=Gu(xt.width,xt.height,T.format,T.type);for(let ht of T.layerUpdates){let Wt=xt.data.subarray(ht*ft/xt.data.BYTES_PER_ELEMENT,(ht+1)*ft/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,ht,xt.width,xt.height,1,vt,Wt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,st.depth,vt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Bt,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,xt.width,xt.height,st.depth,vt,Dt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Bt,xt.width,xt.height,st.depth,0,vt,Dt,xt.data)}else{qt&&xe&&e.texStorage2D(i.TEXTURE_2D,ct,Bt,ne[0].width,ne[0].height);for(let K=0,tt=ne.length;K<tt;K++)xt=ne[K],T.format!==hn?vt!==null?qt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Bt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,xt.width,xt.height,vt,Dt,xt.data):e.texImage2D(i.TEXTURE_2D,K,Bt,xt.width,xt.height,0,vt,Dt,xt.data)}else if(T.isDataArrayTexture)if(qt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Bt,st.width,st.height,st.depth),F)if(T.layerUpdates.size>0){let K=Gu(st.width,st.height,T.format,T.type);for(let tt of T.layerUpdates){let ft=st.data.subarray(tt*K/st.data.BYTES_PER_ELEMENT,(tt+1)*K/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,vt,Dt,ft)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,st.width,st.height,st.depth,0,vt,Dt,st.data);else if(T.isData3DTexture)qt?(xe&&e.texStorage3D(i.TEXTURE_3D,ct,Bt,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,st.width,st.height,st.depth,0,vt,Dt,st.data);else if(T.isFramebufferTexture){if(xe)if(qt)e.texStorage2D(i.TEXTURE_2D,ct,Bt,st.width,st.height);else{let K=st.width,tt=st.height;for(let ft=0;ft<ct;ft++)e.texImage2D(i.TEXTURE_2D,ft,Bt,K,tt,0,vt,Dt,null),K>>=1,tt>>=1}}else if(ne.length>0){if(qt&&xe){let K=Pt(ne[0]);e.texStorage2D(i.TEXTURE_2D,ct,Bt,K.width,K.height)}for(let K=0,tt=ne.length;K<tt;K++)xt=ne[K],qt?F&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,vt,Dt,xt):e.texImage2D(i.TEXTURE_2D,K,Bt,vt,Dt,xt);T.generateMipmaps=!1}else if(qt){if(xe){let K=Pt(st);e.texStorage2D(i.TEXTURE_2D,ct,Bt,K.width,K.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,Bt,vt,Dt,st);m(T)&&p(Q),St.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function et(P,T,V){if(T.image.length!==6)return;let Q=At(P,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);let j=n.get(nt);if(nt.version!==j.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);let St=re.getPrimaries(re.workingColorSpace),lt=T.colorSpace===jn?null:re.getPrimaries(T.colorSpace),gt=T.colorSpace===jn||St===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let se=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!se&&!st?vt[tt]=v(T.image[tt],!0,s.maxCubemapSize):vt[tt]=st?T.image[tt].image:T.image[tt],vt[tt]=be(T,vt[tt]);let Dt=vt[0],Bt=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),ne=_(T.internalFormat,Bt,xt,T.colorSpace),qt=T.isVideoTexture!==!0,xe=j.__version===void 0||Q===!0,F=nt.dataReady,ct=S(T,Dt);mt(i.TEXTURE_CUBE_MAP,T);let K;if(se){qt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ne,Dt.width,Dt.height);for(let tt=0;tt<6;tt++){K=vt[tt].mipmaps;for(let ft=0;ft<K.length;ft++){let ht=K[ft];T.format!==hn?Bt!==null?qt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ht.width,ht.height,Bt,ht.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,ne,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,0,0,ht.width,ht.height,Bt,xt,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft,ne,ht.width,ht.height,0,Bt,xt,ht.data)}}}else{if(K=T.mipmaps,qt&&xe){K.length>0&&ct++;let tt=Pt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Bt,xt,vt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,vt[tt].width,vt[tt].height,0,Bt,xt,vt[tt].data);for(let ft=0;ft<K.length;ft++){let Wt=K[ft].image[tt].image;qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,Wt.width,Wt.height,Bt,xt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,ne,Wt.width,Wt.height,0,Bt,xt,Wt.data)}}else{qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Bt,xt,vt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Bt,xt,vt[tt]);for(let ft=0;ft<K.length;ft++){let ht=K[ft];qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,0,0,Bt,xt,ht.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ft+1,ne,Bt,xt,ht.image[tt])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),j.__version=nt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function dt(P,T,V,Q,nt,j){let St=r.convert(V.format,V.colorSpace),lt=r.convert(V.type),gt=_(V.internalFormat,St,lt,V.colorSpace),se=n.get(T),st=n.get(V);if(st.__renderTarget=T,!se.__hasExternalTextures){let vt=Math.max(1,T.width>>j),Dt=Math.max(1,T.height>>j);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,gt,vt,Dt,T.depth,0,St,lt,null):e.texImage2D(nt,j,gt,vt,Dt,0,St,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Jt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,st.__webglTexture,0,Kt(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,st.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Q=T.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,j=y(T.stencilBuffer,nt),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Kt(T);Jt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,j,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,P)}else{let Q=T.textures;for(let nt=0;nt<Q.length;nt++){let j=Q[nt],St=r.convert(j.format,j.colorSpace),lt=r.convert(j.type),gt=_(j.internalFormat,St,lt,j.colorSpace),se=Kt(T);V&&Jt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,gt,T.width,T.height):Jt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),$(T.depthTexture,0);let nt=Q.__webglTexture,j=Kt(T);if(T.depthTexture.format===Qs)Jt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(T.depthTexture.format===or)Jt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(P){let T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ct(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),at(T.__webglDepthbuffer[Q],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),at(T.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(P,T,V){let Q=n.get(P);T!==void 0&&dt(Q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&It(P)}function Me(P){let T=P.texture,V=n.get(P),Q=n.get(T);P.addEventListener("dispose",w);let nt=P.textures,j=P.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[lt]=[];for(let gt=0;gt<T.mipmaps.length;gt++)V.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else V.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)V.__webglFramebuffer[lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(St)for(let lt=0,gt=nt.length;lt<gt;lt++){let se=n.get(nt[lt]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Jt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){let gt=nt[lt];V.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[lt]);let se=r.convert(gt.format,gt.colorSpace),st=r.convert(gt.type),vt=_(gt.internalFormat,se,st,gt.colorSpace,P.isXRRenderTarget===!0),Dt=Kt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,vt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),at(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),mt(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)dt(V.__webglFramebuffer[lt][gt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else dt(V.__webglFramebuffer[lt],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,gt=nt.length;lt<gt;lt++){let se=nt[lt],st=n.get(se);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),mt(i.TEXTURE_2D,se),dt(V.__webglFramebuffer,P,se,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(se)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Q.__webglTexture),mt(lt,T),T.mipmaps&&T.mipmaps.length>0)for(let gt=0;gt<T.mipmaps.length;gt++)dt(V.__webglFramebuffer[gt],P,T,i.COLOR_ATTACHMENT0,lt,gt);else dt(V.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,lt,0);m(T)&&p(lt),e.unbindTexture()}P.depthBuffer&&It(P)}function te(P){let T=P.textures;for(let V=0,Q=T.length;V<Q;V++){let nt=T[V];if(m(nt)){let j=x(P),St=n.get(nt).__webglTexture;e.bindTexture(j,St),p(j),e.unbindTexture()}}}let Te=[],B=[];function an(P){if(P.samples>0){if(Jt(P)===!1){let T=P.textures,V=P.width,Q=P.height,nt=i.COLOR_BUFFER_BIT,j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(P),lt=T.length>1;if(lt)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let se=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,nt,i.NEAREST),c===!0&&(Te.length=0,B.length=0,Te.push(i.COLOR_ATTACHMENT0+gt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Te.push(j),B.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let se=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Kt(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Lt(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function be(P,T){let V=P.colorSpace,Q=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Yi&&V!==jn&&(re.getTransfer(V)===ge?(Q!==hn||nt!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=I,this.rebindTextures=wt,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Jt}function Pv(i,t){function e(n,s=jn){let r,o=re.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===_s)return i.HALF_FLOAT;if(n===Ju)return i.ALPHA;if(n===ju)return i.RGB;if(n===hn)return i.RGBA;if(n===Qu)return i.LUMINANCE;if(n===tf)return i.LUMINANCE_ALPHA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===ra)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===ef)return i.RG;if(n===Kl)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===zo||n===Bo||n===Oo||n===Ho)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wc||n===Gc||n===qc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===$c)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kc||n===Jc||n===jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nf||n===fl||n===dl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Il=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iv={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dv=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yt({vertexShader:Lv,fragmentShader:Dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=new Ll,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],S=new Nt,E=null,w=new $e;w.viewport=new me;let A=new $e;A.viewport=new me;let M=[w,A],b=new Il,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let et=_[G];return et===void 0&&(et=new Br,_[G]=et),et.getTargetRaySpace()},this.getControllerGrip=function(G){let et=_[G];return et===void 0&&(et=new Br,_[G]=et),et.getGripSpace()},this.getHand=function(G){let et=_[G];return et===void 0&&(et=new Br,_[G]=et),et.getHandSpace()};function D(G){let et=y.indexOf(G.inputSource);if(et===-1)return;let dt=_[et];dt!==void 0&&(dt.update(G.inputSource,G.frame,l||o),dt.dispatchEvent({type:G.type,data:G.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",$);for(let G=0;G<_.length;G++){let et=y[G];et!==null&&(y[G]=null,_[G].disconnect(et))}C=null,U=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ge(f.framebufferWidth,f.framebufferHeight,{format:hn,type:un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,dt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?or:Qs,dt=m.stencil?rr:Mi);let Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ge(d.textureWidth,d.textureHeight,{format:hn,type:un,depthTexture:new qi(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(G){for(let et=0;et<G.removed.length;et++){let dt=G.removed[et],at=y.indexOf(dt);at>=0&&(y[at]=null,_[at].disconnect(dt))}for(let et=0;et<G.added.length;et++){let dt=G.added[et],at=y.indexOf(dt);if(at===-1){for(let It=0;It<_.length;It++)if(It>=y.length){y.push(dt),at=It;break}else if(y[It]===null){y[It]=dt,at=It;break}if(at===-1)break}let Ct=_[at];Ct&&Ct.connect(dt)}}let k=new L,H=new L;function I(G,et,dt){k.setFromMatrixPosition(et.matrixWorld),H.setFromMatrixPosition(dt.matrixWorld);let at=k.distanceTo(H),Ct=et.projectionMatrix.elements,It=dt.projectionMatrix.elements,wt=Ct[14]/(Ct[10]-1),Me=Ct[14]/(Ct[10]+1),te=(Ct[9]+1)/Ct[5],Te=(Ct[9]-1)/Ct[5],B=(Ct[8]-1)/Ct[0],an=(It[8]+1)/It[0],Kt=wt*B,Jt=wt*an,Lt=at/(-B+an),be=Lt*-B;if(et.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(be),G.translateZ(Lt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ct[10]===-1)G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Pt=wt+Lt,P=Me+Lt,T=Kt-be,V=Jt+(at-be),Q=te*Me/P*Pt,nt=Te*Me/P*Pt;G.projectionMatrix.makePerspective(T,V,Q,nt,Pt,P),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function W(G,et){et===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(et.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let et=G.near,dt=G.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),b.near=A.near=w.near=et,b.far=A.far=w.far=dt,(C!==b.near||U!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),C=b.near,U=b.far),w.layers.mask=G.layers.mask|2,A.layers.mask=G.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;let at=G.parent,Ct=b.cameras;W(b,at);for(let It=0;It<Ct.length;It++)W(Ct[It],at);Ct.length===2?I(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),Y(G,b,at)};function Y(G,et,dt){dt===null?G.matrix.copy(et.matrixWorld):(G.matrix.copy(dt.matrixWorld),G.matrix.invert(),G.matrix.multiply(et.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(et.projectionMatrix),G.projectionMatrixInverse.copy(et.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=kr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let J=null;function mt(G,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let at=!1;dt.length!==b.cameras.length&&(b.cameras.length=0,at=!0);for(let It=0;It<dt.length;It++){let wt=dt[It],Me=null;if(f!==null)Me=f.getViewport(wt);else{let Te=u.getViewSubImage(d,wt);Me=Te.viewport,It===0&&(t.setRenderTargetTextures(x,Te.colorTexture,d.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(x))}let te=M[It];te===void 0&&(te=new $e,te.layers.enable(It),te.viewport=new me,M[It]=te),te.matrix.fromArray(wt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(wt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Me.x,Me.y,Me.width,Me.height),It===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),at===!0&&b.cameras.push(te)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let It=u.getDepthInformation(dt[0]);It&&It.isValid&&It.texture&&v.init(t,It,s.renderState)}}for(let dt=0;dt<_.length;dt++){let at=y[dt],Ct=_[dt];at!==null&&Ct!==void 0&&Ct.update(at,et,l||o)}J&&J(G,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let At=new af;At.setAnimationLoop(mt),this.setAnimationLoop=function(G){J=G},this.dispose=function(){}}},fs=new sn,Uv=new Ft;function Nv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,of(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,fs.copy(y),fs.x*=-1,fs.y*=-1,fs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(fs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function l(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(x,S);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let _=u();x.__bindingPointIndex=_;let y=i.createBuffer(),S=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],y=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,w=y.length;E<w;E++){let A=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,b=A.length;M<b;M++){let C=A[M];if(f(C,E,M,S)===!0){let U=C.__offset,D=Array.isArray(C.value)?C.value:[C.value],N=0;for(let $=0;$<D.length;$++){let k=D[$],H=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+N,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,S){let E=x.value,w=_+"_"+y;if(S[w]===void 0)return typeof E=="number"||typeof E=="boolean"?S[w]=E:S[w]=E.clone(),!0;{let A=S[w];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return S[w]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(x){let _=x.uniforms,y=0,S=16;for(let w=0,A=_.length;w<A;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,C=M.length;b<C;b++){let U=M[b],D=Array.isArray(U.value)?U.value:[U.value];for(let N=0,$=D.length;N<$;N++){let k=D[N],H=v(k),I=y%S,W=I%H.boundary,Y=I+W;y+=W,Y!==0&&S-Y<H.storage&&(y+=S-Y),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=H.storage}}}let E=y%S;return E>0&&(y+=S-E),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ta=class{constructor(t={}){let{canvas:e=Hp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Qn,this.toneMappingExposure=1;let y=this,S=!1,E=0,w=0,A=null,M=-1,b=null,C=new me,U=new me,D=null,N=new ee(0),$=0,k=e.width,H=e.height,I=1,W=null,Y=null,J=new me(0,0,k,H),mt=new me(0,0,k,H),At=!1,G=new Gi,et=!1,dt=!1,at=new Ft,Ct=new Ft,It=new L,wt=new me,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Te(){return A===null?I:1}let B=n;function an(R,z){return e.getContext(R,z)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ht,!1),B===null){let z="webgl2";if(B=an(z,R),B===null)throw an(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Kt,Jt,Lt,be,Pt,P,T,V,Q,nt,j,St,lt,gt,se,st,vt,Dt,Bt,xt,ne,qt,xe,F;function ct(){Kt=new j1(B),Kt.init(),qt=new Pv(B,Kt),Jt=new X1(B,Kt,t,qt),Lt=new Av(B,Kt),Jt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),be=new eg(B),Pt=new pv,P=new Cv(B,Kt,Lt,Pt,Jt,qt,be),T=new $1(y),V=new J1(y),Q=new cm(B),xe=new G1(B,Q),nt=new Q1(B,Q,be,xe),j=new ig(B,nt,Q,be),Bt=new ng(B,Jt,P),st=new Y1(Pt),St=new dv(y,T,V,Kt,Jt,xe,st),lt=new Nv(y,Pt),gt=new gv,se=new bv(Kt),Dt=new W1(y,T,V,Lt,j,f,c),vt=new wv(y,j,Jt),F=new Fv(B,be,Jt,Lt),xt=new q1(B,Kt,be),ne=new tg(B,Kt,be),be.programs=St.programs,y.capabilities=Jt,y.extensions=Kt,y.properties=Pt,y.renderLists=gt,y.shadowMap=vt,y.state=Lt,y.info=be}ct();let K=new Dl(y,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(k,H,!1))},this.getSize=function(R){return R.set(k,H)},this.setSize=function(R,z,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,H=z,e.width=Math.floor(R*I),e.height=Math.floor(z*I),q===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(k*I,H*I).floor()},this.setDrawingBufferSize=function(R,z,q){k=R,H=z,I=q,e.width=Math.floor(R*q),e.height=Math.floor(z*q),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,z,q,X){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,z,q,X),Lt.viewport(C.copy(J).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,z,q,X){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,z,q,X),Lt.scissor(U.copy(mt).multiplyScalar(I).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(R){Lt.setScissorTest(At=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(R=!0,z=!0,q=!0){let X=0;if(R){let O=!1;if(A!==null){let rt=A.texture.format;O=rt===Jl||rt===Kl||rt===Zl}if(O){let rt=A.texture.type,ut=rt===un||rt===Mi||rt===Or||rt===rr||rt===Yl||rt===$l,_t=Dt.getClearColor(),Mt=Dt.getClearAlpha(),Ot=_t.r,Gt=_t.g,bt=_t.b;ut?(g[0]=Ot,g[1]=Gt,g[2]=bt,g[3]=Mt,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=Ot,v[1]=Gt,v[2]=bt,v[3]=Mt,B.clearBufferiv(B.COLOR,0,v))}else X|=B.COLOR_BUFFER_BIT}z&&(X|=B.DEPTH_BUFFER_BIT),q&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),gt.dispose(),se.dispose(),Pt.dispose(),T.dispose(),V.dispose(),j.dispose(),xe.dispose(),F.dispose(),St.dispose(),K.dispose(),K.removeEventListener("sessionstart",Oh),K.removeEventListener("sessionend",Hh),os.stop()};function tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=be.autoReset,z=vt.enabled,q=vt.autoUpdate,X=vt.needsUpdate,O=vt.type;ct(),be.autoReset=R,vt.enabled=z,vt.autoUpdate=q,vt.needsUpdate=X,vt.type=O}function ht(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Wt(R){let z=R.target;z.removeEventListener("dispose",Wt),Pe(z)}function Pe(R){je(R),Pt.remove(R)}function je(R){let z=Pt.get(R).programs;z!==void 0&&(z.forEach(function(q){St.releaseProgram(q)}),R.isShaderMaterial&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,q,X,O,rt){z===null&&(z=Me);let ut=O.isMesh&&O.matrixWorld.determinant()<0,_t=Dd(R,z,q,X,O);Lt.setMaterial(X,ut);let Mt=q.index,Ot=1;if(X.wireframe===!0){if(Mt=nt.getWireframeAttribute(q),Mt===void 0)return;Ot=2}let Gt=q.drawRange,bt=q.attributes.position,ae=Gt.start*Ot,ye=(Gt.start+Gt.count)*Ot;rt!==null&&(ae=Math.max(ae,rt.start*Ot),ye=Math.min(ye,(rt.start+rt.count)*Ot)),Mt!==null?(ae=Math.max(ae,0),ye=Math.min(ye,Mt.count)):bt!=null&&(ae=Math.max(ae,0),ye=Math.min(ye,bt.count));let Se=ye-ae;if(Se<0||Se===1/0)return;xe.setup(O,X,_t,q,Mt);let xn,ue=xt;if(Mt!==null&&(xn=Q.get(Mt),ue=ne,ue.setIndex(xn)),O.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*Te()),ue.setMode(B.LINES)):ue.setMode(B.TRIANGLES);else if(O.isLine){let Et=X.linewidth;Et===void 0&&(Et=1),Lt.setLineWidth(Et*Te()),O.isLineSegments?ue.setMode(B.LINES):O.isLineLoop?ue.setMode(B.LINE_LOOP):ue.setMode(B.LINE_STRIP)}else O.isPoints?ue.setMode(B.POINTS):O.isSprite&&ue.setMode(B.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ue.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ue.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Et=O._multiDrawStarts,hi=O._multiDrawCounts,fe=O._multiDrawCount,Bn=Mt?Q.get(Mt).bytesPerElement:1,Fs=Pt.get(X).currentProgram.getUniforms();for(let wn=0;wn<fe;wn++)Fs.setValue(B,"_gl_DrawID",wn),ue.render(Et[wn]/Bn,hi[wn])}else if(O.isInstancedMesh)ue.renderInstances(ae,Se,O.count);else if(q.isInstancedBufferGeometry){let Et=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,hi=Math.min(q.instanceCount,Et);ue.renderInstances(ae,Se,hi)}else ue.render(ae,Se)};function de(R,z,q){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,fo(R,z,q),R.side=Vi,R.needsUpdate=!0,fo(R,z,q),R.side=Ut):fo(R,z,q)}this.compile=function(R,z,q=null){q===null&&(q=R),p=se.get(q),p.init(z),_.push(p),q.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),R!==q&&R.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return R.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let ut=0;ut<rt.length;ut++){let _t=rt[ut];de(_t,q,O),X.add(_t)}else de(rt,q,O),X.add(rt)}),_.pop(),p=null,X},this.compileAsync=function(R,z,q=null){let X=this.compile(R,z,q);return new Promise(O=>{function rt(){if(X.forEach(function(ut){Pt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){O(R);return}setTimeout(rt,10)}Kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let zn=null;function li(R){zn&&zn(R)}function Oh(){os.stop()}function Hh(){os.start()}let os=new af;os.setAnimationLoop(li),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){zn=R,K.setAnimationLoop(R),R===null?os.stop():os.start()},K.addEventListener("sessionstart",Oh),K.addEventListener("sessionend",Hh),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,z,A),p=se.get(R,_.length),p.init(z),_.push(p),Ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G.setFromProjectionMatrix(Ct),dt=this.localClippingEnabled,et=st.init(this.clippingPlanes,dt),m=gt.get(R,x.length),m.init(),x.push(m),K.enabled===!0&&K.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Qa(rt,z,-1/0,y.sortObjects)}Qa(R,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,Y),te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,te&&Dt.addToRenderList(m,R),this.info.render.frame++,et===!0&&st.beginShadows();let q=p.state.shadowsArray;vt.render(q,R,z),et===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){let rt=z.cameras;if(O.length>0)for(let ut=0,_t=rt.length;ut<_t;ut++){let Mt=rt[ut];Vh(X,O,R,Mt)}te&&Dt.render(R);for(let ut=0,_t=rt.length;ut<_t;ut++){let Mt=rt[ut];kh(m,R,Mt,Mt.viewport)}}else O.length>0&&Vh(X,O,R,z),te&&Dt.render(R),kh(m,R,z);A!==null&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(y,R,z),xe.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&st.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Qa(R,z,q,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||G.intersectsSprite(R)){X&&wt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ct);let ut=j.update(R),_t=R.material;_t.visible&&m.push(R,ut,_t,q,wt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||G.intersectsObject(R))){let ut=j.update(R),_t=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),wt.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),wt.copy(ut.boundingSphere.center)),wt.applyMatrix4(R.matrixWorld).applyMatrix4(Ct)),Array.isArray(_t)){let Mt=ut.groups;for(let Ot=0,Gt=Mt.length;Ot<Gt;Ot++){let bt=Mt[Ot],ae=_t[bt.materialIndex];ae&&ae.visible&&m.push(R,ut,ae,q,wt.z,bt)}}else _t.visible&&m.push(R,ut,_t,q,wt.z,null)}}let rt=R.children;for(let ut=0,_t=rt.length;ut<_t;ut++)Qa(rt[ut],z,q,X)}function kh(R,z,q,X){let O=R.opaque,rt=R.transmissive,ut=R.transparent;p.setupLightsView(q),et===!0&&st.setGlobalState(y.clippingPlanes,q),X&&Lt.viewport(C.copy(X)),O.length>0&&uo(O,z,q),rt.length>0&&uo(rt,z,q),ut.length>0&&uo(ut,z,q),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Vh(R,z,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ge(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?_s:un,minFilter:We,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let rt=p.state.transmissionRenderTarget[X.id],ut=X.viewport||C;rt.setSize(ut.z,ut.w);let _t=y.getRenderTarget();y.setRenderTarget(rt),y.getClearColor(N),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),te&&Dt.render(q);let Mt=y.toneMapping;y.toneMapping=Qn;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),et===!0&&st.setGlobalState(y.clippingPlanes,X),uo(R,q,X),P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let bt=0,ae=z.length;bt<ae;bt++){let ye=z[bt],Se=ye.object,xn=ye.geometry,ue=ye.material,Et=ye.group;if(ue.side===Ut&&Se.layers.test(X.layers)){let hi=ue.side;ue.side=nn,ue.needsUpdate=!0,Wh(Se,q,X,xn,ue,Et),ue.side=hi,ue.needsUpdate=!0,Gt=!0}}Gt===!0&&(P.updateMultisampleRenderTarget(rt),P.updateRenderTargetMipmap(rt))}y.setRenderTarget(_t),y.setClearColor(N,$),Ot!==void 0&&(X.viewport=Ot),y.toneMapping=Mt}function uo(R,z,q){let X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,rt=R.length;O<rt;O++){let ut=R[O],_t=ut.object,Mt=ut.geometry,Ot=X===null?ut.material:X,Gt=ut.group;_t.layers.test(q.layers)&&Wh(_t,z,q,Mt,Ot,Gt)}}function Wh(R,z,q,X,O,rt){R.onBeforeRender(y,z,q,X,O,rt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),O.onBeforeRender(y,z,q,X,R,rt),O.transparent===!0&&O.side===Ut&&O.forceSinglePass===!1?(O.side=nn,O.needsUpdate=!0,y.renderBufferDirect(q,z,X,O,R,rt),O.side=Vi,O.needsUpdate=!0,y.renderBufferDirect(q,z,X,O,R,rt),O.side=Ut):y.renderBufferDirect(q,z,X,O,R,rt),R.onAfterRender(y,z,q,X,O,rt)}function fo(R,z,q){z.isScene!==!0&&(z=Me);let X=Pt.get(R),O=p.state.lights,rt=p.state.shadowsArray,ut=O.state.version,_t=St.getParameters(R,O.state,rt,z,q),Mt=St.getProgramCacheKey(_t),Ot=X.programs;X.environment=R.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(R.isMeshStandardMaterial?V:T).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",Wt),Ot=new Map,X.programs=Ot);let Gt=Ot.get(Mt);if(Gt!==void 0){if(X.currentProgram===Gt&&X.lightsStateVersion===ut)return qh(R,_t),Gt}else _t.uniforms=St.getUniforms(R),R.onBeforeCompile(_t,y),Gt=St.acquireProgram(_t,Mt),Ot.set(Mt,Gt),X.uniforms=_t.uniforms;let bt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(bt.clippingPlanes=st.uniform),qh(R,_t),X.needsLights=Nd(R),X.lightsStateVersion=ut,X.needsLights&&(bt.ambientLightColor.value=O.state.ambient,bt.lightProbe.value=O.state.probe,bt.directionalLights.value=O.state.directional,bt.directionalLightShadows.value=O.state.directionalShadow,bt.spotLights.value=O.state.spot,bt.spotLightShadows.value=O.state.spotShadow,bt.rectAreaLights.value=O.state.rectArea,bt.ltc_1.value=O.state.rectAreaLTC1,bt.ltc_2.value=O.state.rectAreaLTC2,bt.pointLights.value=O.state.point,bt.pointLightShadows.value=O.state.pointShadow,bt.hemisphereLights.value=O.state.hemi,bt.directionalShadowMap.value=O.state.directionalShadowMap,bt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,bt.spotShadowMap.value=O.state.spotShadowMap,bt.spotLightMatrix.value=O.state.spotLightMatrix,bt.spotLightMap.value=O.state.spotLightMap,bt.pointShadowMap.value=O.state.pointShadowMap,bt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Gt,X.uniformsList=null,Gt}function Gh(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=er.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function qh(R,z){let q=Pt.get(R);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Dd(R,z,q,X,O){z.isScene!==!0&&(z=Me),P.resetTextureUnits();let rt=z.fog,ut=X.isMeshStandardMaterial?z.environment:null,_t=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yi,Mt=(X.isMeshStandardMaterial?V:T).get(X.envMap||ut),Ot=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),bt=!!q.morphAttributes.position,ae=!!q.morphAttributes.normal,ye=!!q.morphAttributes.color,Se=Qn;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Se=y.toneMapping);let xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=xn!==void 0?xn.length:0,Et=Pt.get(X),hi=p.state.lights;if(et===!0&&(dt===!0||R!==b)){let In=R===b&&X.id===M;st.setState(X,R,In)}let fe=!1;X.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==hi.state.version||Et.outputColorSpace!==_t||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==Mt||X.fog===!0&&Et.fog!==rt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==st.numPlanes||Et.numIntersection!==st.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==Gt||Et.morphTargets!==bt||Et.morphNormals!==ae||Et.morphColors!==ye||Et.toneMapping!==Se||Et.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Et.__version=X.version);let Bn=Et.currentProgram;fe===!0&&(Bn=fo(X,z,O));let Fs=!1,wn=!1,Rr=!1,Ee=Bn.getUniforms(),Kn=Et.uniforms;if(Lt.useProgram(Bn.program)&&(Fs=!0,wn=!0,Rr=!0),X.id!==M&&(M=X.id,wn=!0),Fs||b!==R){Lt.buffers.depth.getReversed()?(at.copy(R.projectionMatrix),Vp(at),Wp(at),Ee.setValue(B,"projectionMatrix",at)):Ee.setValue(B,"projectionMatrix",R.projectionMatrix),Ee.setValue(B,"viewMatrix",R.matrixWorldInverse);let Di=Ee.map.cameraPosition;Di!==void 0&&Di.setValue(B,It.setFromMatrixPosition(R.matrixWorld)),Jt.logarithmicDepthBuffer&&Ee.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,wn=!0,Rr=!0)}if(O.isSkinnedMesh){Ee.setOptional(B,O,"bindMatrix"),Ee.setOptional(B,O,"bindMatrixInverse");let In=O.skeleton;In&&(In.boneTexture===null&&In.computeBoneTexture(),Ee.setValue(B,"boneTexture",In.boneTexture,P))}O.isBatchedMesh&&(Ee.setOptional(B,O,"batchingTexture"),Ee.setValue(B,"batchingTexture",O._matricesTexture,P),Ee.setOptional(B,O,"batchingIdTexture"),Ee.setValue(B,"batchingIdTexture",O._indirectTexture,P),Ee.setOptional(B,O,"batchingColorTexture"),O._colorsTexture!==null&&Ee.setValue(B,"batchingColorTexture",O._colorsTexture,P));let Cr=q.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&Bt.update(O,q,Bn),(wn||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,Ee.setValue(B,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Kn.envMap.value=Mt,Kn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Kn.envMapIntensity.value=z.environmentIntensity),wn&&(Ee.setValue(B,"toneMappingExposure",y.toneMappingExposure),Et.needsLights&&Ud(Kn,Rr),rt&&X.fog===!0&&lt.refreshFogUniforms(Kn,rt),lt.refreshMaterialUniforms(Kn,X,I,H,p.state.transmissionRenderTarget[R.id]),er.upload(B,Gh(Et),Kn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(er.upload(B,Gh(Et),Kn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(B,"center",O.center),Ee.setValue(B,"modelViewMatrix",O.modelViewMatrix),Ee.setValue(B,"normalMatrix",O.normalMatrix),Ee.setValue(B,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let In=X.uniformsGroups;for(let Di=0,Ui=In.length;Di<Ui;Di++){let Xh=In[Di];F.update(Xh,Bn),F.bind(Xh,Bn)}}return Bn}function Ud(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Nd(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,z,q){Pt.get(R.texture).__webglTexture=z,Pt.get(R.depthTexture).__webglTexture=q;let X=Pt.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){let q=Pt.get(R);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,q=0){A=R,E=z,w=q;let X=!0,O=null,rt=!1,ut=!1;if(R){let Mt=Pt.get(R);if(Mt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Mt.__hasExternalTextures)P.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let bt=R.depthTexture;if(Mt.__boundDepthTexture!==bt){if(bt!==null&&Pt.has(bt)&&(R.width!==bt.image.width||R.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ut=!0);let Gt=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Gt[z])?O=Gt[z][q]:O=Gt[z],rt=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?O=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[q]:O=Gt,C.copy(R.viewport),U.copy(R.scissor),D=R.scissorTest}else C.copy(J).multiplyScalar(I).floor(),U.copy(mt).multiplyScalar(I).floor(),D=At;if(Lt.bindFramebuffer(B.FRAMEBUFFER,O)&&X&&Lt.drawBuffers(R,O),Lt.viewport(C),Lt.scissor(U),Lt.setScissorTest(D),rt){let Mt=Pt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,q)}else if(ut){let Mt=Pt.get(R.texture),Ot=z||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,q||0,Ot)}M=-1},this.readRenderTargetPixels=function(R,z,q,X,O,rt,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){Lt.bindFramebuffer(B.FRAMEBUFFER,_t);try{let Mt=R.texture,Ot=Mt.format,Gt=Mt.type;if(!Jt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&q>=0&&q<=R.height-O&&B.readPixels(z,q,X,O,qt.convert(Ot),qt.convert(Gt),rt)}finally{let Mt=A!==null?Pt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(R,z,q,X,O,rt,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){let Mt=R.texture,Ot=Mt.format,Gt=Mt.type;if(!Jt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-X&&q>=0&&q<=R.height-O){Lt.bindFramebuffer(B.FRAMEBUFFER,_t);let bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.bufferData(B.PIXEL_PACK_BUFFER,rt.byteLength,B.STREAM_READ),B.readPixels(z,q,X,O,qt.convert(Ot),qt.convert(Gt),0);let ae=A!==null?Pt.get(A).__webglFramebuffer:null;Lt.bindFramebuffer(B.FRAMEBUFFER,ae);let ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kp(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,rt),B.deleteBuffer(bt),B.deleteSync(ye),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,q=0){R.isTexture!==!0&&(Ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);let X=Math.pow(2,-q),O=Math.floor(R.image.width*X),rt=Math.floor(R.image.height*X),ut=z!==null?z.x:0,_t=z!==null?z.y:0;P.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,ut,_t,O,rt),Lt.unbindTexture()},this.copyTextureToTexture=function(R,z,q=null,X=null,O=0){R.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],z=arguments[2],O=arguments[3]||0,q=null);let rt,ut,_t,Mt,Ot,Gt,bt,ae,ye,Se=R.isCompressedTexture?R.mipmaps[O]:R.image;q!==null?(rt=q.max.x-q.min.x,ut=q.max.y-q.min.y,_t=q.isBox3?q.max.z-q.min.z:1,Mt=q.min.x,Ot=q.min.y,Gt=q.isBox3?q.min.z:0):(rt=Se.width,ut=Se.height,_t=Se.depth||1,Mt=0,Ot=0,Gt=0),X!==null?(bt=X.x,ae=X.y,ye=X.z):(bt=0,ae=0,ye=0);let xn=qt.convert(z.format),ue=qt.convert(z.type),Et;z.isData3DTexture?(P.setTexture3D(z,0),Et=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Et=B.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Et=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let hi=B.getParameter(B.UNPACK_ROW_LENGTH),fe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Bn=B.getParameter(B.UNPACK_SKIP_PIXELS),Fs=B.getParameter(B.UNPACK_SKIP_ROWS),wn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Se.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Mt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let Rr=R.isDataArrayTexture||R.isData3DTexture,Ee=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Kn=Pt.get(R),Cr=Pt.get(z),In=Pt.get(Kn.__renderTarget),Di=Pt.get(Cr.__renderTarget);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,In.__webglFramebuffer),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ui=0;Ui<_t;Ui++)Rr&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(R).__webglTexture,O,Gt+Ui),R.isDepthTexture?(Ee&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,O,ye+Ui),B.blitFramebuffer(Mt,Ot,rt,ut,bt,ae,rt,ut,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ee?B.copyTexSubImage3D(Et,O,bt,ae,ye+Ui,Mt,Ot,rt,ut):B.copyTexSubImage2D(Et,O,bt,ae,ye+Ui,Mt,Ot,rt,ut);Lt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ee?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Et,O,bt,ae,ye,rt,ut,_t,xn,ue,Se.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Et,O,bt,ae,ye,rt,ut,_t,xn,Se.data):B.texSubImage3D(Et,O,bt,ae,ye,rt,ut,_t,xn,ue,Se):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,O,bt,ae,rt,ut,xn,ue,Se.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,O,bt,ae,Se.width,Se.height,xn,Se.data):B.texSubImage2D(B.TEXTURE_2D,O,bt,ae,rt,ut,xn,ue,Se);B.pixelStorei(B.UNPACK_ROW_LENGTH,hi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,fe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Bn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Fs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wn),O===0&&z.generateMipmaps&&B.generateMipmap(Et),Lt.unbindTexture()},this.copyTextureToTexture3D=function(R,z,q=null,X=null,O=0){return R.isTexture!==!0&&(Ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,R=arguments[2],z=arguments[3],O=arguments[4]||0),Ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,q,X,O)},this.initRenderTarget=function(R){Pt.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Lt.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,Lt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ei=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ul=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gl,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new L,Ze=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ur=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,h=Cn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class extends Zt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ea=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Nt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,c=new Ft;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var No=new L,Rc=new eh,Cc=new eh,Pc=new eh,Xi=class extends Nl{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(No.subVectors(s[0],s[1]).add(s[0]),l=No);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(No.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=No),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Rc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Cc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Pc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Cc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Pc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Rc.calc(c),Cc.calc(c),Pc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var na=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new Nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var fr=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let E=S/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+y,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=h[p][x+1],y=h[p][x],S=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&f.push(_,y,E),(p!==n-1||c<Math.PI)&&f.push(y,S,E)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Fo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fl=class extends dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-n;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,c=2*n-e;break;case jh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+x*o[l+S]+_*o[c+S]+y*o[u+S];return r}},zl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Bl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&zv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=ml;var xs=class extends qn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Wo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends qn{};Ol.prototype.ValueTypeName="color";var Hl=class extends qn{};Hl.prototype.ValueTypeName="number";var kl=class extends dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ia=class extends qn{InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends qn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Wo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends qn{};Vl.prototype.ValueTypeName="vector";var Wl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Bv=new Wl,Gl=class{constructor(t){this.manager=t!==void 0?t:Bv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var De=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nh="\\[\\]\\.:\\/",Ov=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Hv="[^"+nh.replace("\\.","")+"]",kv=/((?:WC+[\/:])*)/.source.replace("WC",ih),Vv=/(WCOD+)?/.source.replace("WCOD",Hv),Wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),qv=new RegExp("^"+kv+Vv+Wv+Gv+"$"),Xv=["material","materials","bones","map"],ql=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=qv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=ql;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T2=new Float32Array(1);var Dn=class extends Ul{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ff=Ql.degToRad(84),sh=Ql.degToRad(13.5),Ms=new L(Math.sin(ff)*Math.cos(sh),Math.sin(sh),-Math.cos(ff)*Math.cos(sh)).normalize(),bs=(i,t=1)=>new ee(i).multiplyScalar(t),la=()=>new Ft,zt={uTime:{value:0},uSun:{value:Ms},uSunCol:{value:new ee(2.25,1.22,.46)},uFill:{value:new ee(.35,.375,.8)},uBounce:{value:new ee(.34,.28,.22)},uCam:{value:new L},tN:{value:null},tBrush:{value:null},uSM0:{value:null},uSM1:{value:null},uSM2:{value:null},uM0:{value:la()},uM1:{value:la()},uM2:{value:la()},uShOn:{value:0},uHero:{value:new me(0,999,0,1)},uHeroF:{value:new me(0,0,-1,0)},tCloud:{value:null},tMir:{value:null},uMirMat:{value:la()},uMirY:{value:0},uPosts:{value:Array.from({length:18},()=>new Nt(0,1e4))},uSkim:{value:new me(0,0,0,0)},tSceneD:{value:null},uPxS:{value:new Nt},tH:{value:null},tMask:{value:null},uHR:{value:new me(-900,-900,1/1800,1/1800)}},Vt=(i={})=>({...zt,...i}),oh=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float vn3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec2 o=vec2(0,1);
 #define H3(v) h33(i+v).x
 return mix(mix(mix(H3(o.xxx),H3(o.yxx),f.x),mix(H3(o.xyx),H3(o.yyx),f.x),f.y),mix(mix(H3(o.xxy),H3(o.yxy),f.x),mix(H3(o.xyy),H3(o.yyy),f.x),f.y),f.z);}
float vn2(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y);}
float fb2(vec2 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*vn2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}
float fb3(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*vn3(p);p=p*2.03+vec3(7.1,3.2,9.7);a*=.5;}return s;}
`,df=`
uniform float uTime;uniform vec3 uSun,uSunCol,uFill,uBounce,uCam;uniform sampler2D tN,tBrush,tH,tMask;uniform vec4 uHR,uHero,uHeroF;
float gust(vec2 p){float n=textureLod(tN,p*.0017,0.).r*7.;return .5+.5*sin(dot(p,vec2(.83,.55))*.045-uTime*1.35+n);}
vec4 hAt(vec2 p){return textureLod(tH,(p-uHR.xy)*uHR.zw,0.);}
`,Be=oh+df,Yv=[[-.33,-.12],[.42,-.3],[-.1,.52],[.64,.31],[-.71,.34],[-.44,-.78],[.21,-.83],[.3,.92]],rh=(i,t,e)=>Yv.slice(0,t).map(([n,s])=>`s+=texture(${i},vec3(q.xy+vec2(${n.toFixed(2)},${s.toFixed(2)})*R,q.z-${e}));`).join(""),Yt=oh+df+`
uniform highp sampler2DShadow uSM0,uSM1,uSM2;uniform mat4 uM0,uM1,uM2;uniform float uShOn;
float shStatic(vec3 p,vec3 n){vec4 q=uM2*vec4(p+n*.7,1.);if(any(lessThan(q.xyz,vec3(.002)))||any(greaterThan(q.xyz,vec3(.998))))return 1.;vec2 R=vec2(1.7/4096.);float s=0.;${rh("uSM2",4,".0006")}return s*.25;}
float shNear(vec3 p,vec3 n,float far){vec4 q=uM1*vec4(p+n*.16,1.);vec2 e=abs(q.xy-.5);float m=max(e.x,e.y);if(m>.495||q.z>.999||q.z<0.)return far;vec2 R=vec2(1.9/2048.);float s=0.;${rh("uSM1",8,".0007")}return mix(s*.125,far,smoothstep(.43,.495,m));}
float shHero(vec3 p){vec4 q=uM0*vec4(p,1.);vec2 e=abs(q.xy-.5);if(max(e.x,e.y)>.49||q.z>.999||q.z<0.)return 1.;vec2 R=vec2(2.4/1024.);float s=0.;${rh("uSM0",8,".0030")}return s*.125;}
// shadows of the clouds wander over the far parts of the valley
float cloudSh(vec3 p){float n=textureLod(tN,p.xz*.00062+vec2(uTime*.0011,uTime*.0004),0.).r+.13*exp(-dot(p.xz-vec2(40.,-90.),p.xz-vec2(40.,-90.))/52000.);return mix(1.,.22+.78*smoothstep(.37,.47,n),smoothstep(130.,330.,distance(p.xz,uHero.xz)));}
float sunVis(vec3 p,vec3 n){if(uShOn<.5)return 1.;return shNear(p,n,shStatic(p,n)*cloudSh(p))*shHero(p);}
float sunVisFar(vec3 p,vec3 n){return uShOn<.5?1.:shStatic(p,n)*cloudSh(p);}
// three soft tones
float tone3(float x){return .58*smoothstep(-.10,.20,x)+.42*smoothstep(.34,.82,x);}
vec3 fillAt(vec3 n){return mix(uBounce,uFill,smoothstep(-.7,.7,n.y));}
vec3 paint(vec3 a,vec3 n,float vis,float ao){float l=tone3(dot(n,uSun))*vis;vec3 sh=mix(a,a*a*1.25,.30);return a*uSunCol*l+sh*fillAt(n)*ao*(1.-.18*l);}
vec3 skyGrad(vec3 d){float h=max(d.y,0.);vec2 k=normalize(vec2(d.x,d.z)+1e-5),g=normalize(uSun.xz);float a=dot(k,g)*.5+.5,m=max(dot(normalize(vec3(d.x,max(d.y,0.)*.8,d.z)),uSun),0.);
 vec3 c=mix(mix(vec3(.66,.76,.93),vec3(1.,.80,.56),a*a),vec3(.27,.56,.90),smoothstep(0.,.27,h));c=mix(c,vec3(.075,.28,.70),smoothstep(.16,.85,h));
 c=mix(c,vec3(1.,.78,.48),.50*pow(m,7.)*(1.-.5*h));c+=vec3(1.,.74,.38)*(.30*pow(m,36.)+.55*pow(m,260.));return c;}
// air: clear close by, blue-violet across the valley, sky colour at the mountains, gold toward the sun
vec3 air(vec3 c,vec3 p){vec3 v=p-uCam;float d=length(v);vec3 k=v/max(d,1e-3);float low=exp(-max(p.y+6.,0.)*.013),x=max(d-40.,0.);
 float f=1.-exp(-x*(.00030+.00044*low));float far=smoothstep(250.,1500.,d);float m=max(dot(normalize(vec3(k.x,.15,k.z)),normalize(vec3(uSun.x,.15,uSun.z))),0.);
 vec3 h=mix(vec3(.40,.60,.80),vec3(.60,.74,.96),far);h=mix(h,vec3(1.,.74,.42),.62*pow(m,3.5));return mix(c,h,f*.88);}
float brush(vec2 p){return texture(tBrush,p).r;}
`,ha=`uniform sampler2D tSceneD;uniform vec2 uPxS;float seen(){return step(gl_FragCoord.z,texture(tSceneD,gl_FragCoord.xy*uPxS).r+1e-6);}
vec3 grade(vec3 c){float m=max(c.r,max(c.g,c.b));vec3 a=mix(c,.62+.38*(1.-exp(-(c-.62)/.38)),step(.62,c));c=a;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.08);c=pow(max(c,0.),vec3(1./2.2));return mix(c,c*c*(3.-2.*c),.22);}
`,oe=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Tt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Rt=(i,t,e)=>i+(t-i)*e,it=(i,t,e)=>{let n=Tt((e-i)/(t-i));return n*n*(3-2*n)},pf=new Float32Array(65536);{let i=oe(77);for(let t=0;t<65536;t++)pf[t]=i()}var ii=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n;s=s*s*(3-2*s),r=r*r*(3-2*r);let o=(a,c)=>pf[a&255|(c&255)<<8];return Rt(Rt(o(e,n),o(e+1,n),s),Rt(o(e,n+1),o(e+1,n+1),s),r)},_e=(i,t,e=4)=>{let n=.5,s=0;for(let r=0;r<e;r++){s+=n*ii(i,t);let o=i*1.6+t*1.2+7.3;t=t*1.6-i*1.2+3.1,i=o,n*=.5}return s};var mf=new ie;mf.setAttribute("position",new Zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var $v=new Si(-1,1,1,-1,0,1),Ke=class{constructor(t,e={},n={}){this.mat=new yt({uniforms:e,fragmentShader:`varying vec2 vUv;
${t}`,vertexShader:"varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,0.0,1.0);}",depthTest:!1,depthWrite:!1,...n}),this.u=this.mat.uniforms,this.scene=new ei;let s=new pt(mf,this.mat);s.frustumCulled=!1,this.scene.add(s)}render(t,e){let n=t.getRenderTarget(),s=t.autoClear;t.autoClear=!1,t.setRenderTarget(e),t.render(this.scene,$v),t.setRenderTarget(n),t.autoClear=s}};function dn(i,t,e={}){return new Ge(i,t,{type:_s,minFilter:Re,magFilter:Re,depthBuffer:!1,...e})}function gf(i,t,e,{type:n=un,uniforms:s={},srgb:r=!1,w:o=t,h:a=t,aniso:c=8,wrap:l=ti}={}){let h=new Ge(o,a,{type:n,minFilter:We,magFilter:Re,generateMipmaps:!0,depthBuffer:!1,wrapS:l,wrapT:l,anisotropy:c});return r&&(h.texture.colorSpace=en),new Ke(e,s).render(i,h),h.texture}var ua=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]};function ah(i,{srgb:t=!1,repeat:e=!1,aniso:n=8}={}){let s=new ea(i);return s.colorSpace=t?en:jn,s.wrapS=s.wrapT=e?ti:vi,s.anisotropy=n,s.generateMipmaps=!0,s.minFilter=We,s}function vf(i){zt.tN.value=gf(i,512,`
    vec2 h(vec2 p,float n){p=mod(p,n);vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
    float vn(vec2 p,float n){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h(i,n).x,h(i+vec2(1,0),n).x,f.x),mix(h(i+vec2(0,1),n).x,h(i+vec2(1,1),n).x,f.x),f.y);}
    float fb(vec2 u,float n,int o){float a=.5,s=0.,w=0.;for(int i=0;i<o;i++){s+=a*vn(u*n,n);w+=a;a*=.5;n*=2.;u+=.137;}return s/w;}
    float cell(vec2 u,float n){vec2 p=u*n,i=floor(p);float d=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);d=min(d,length(i+g+h(i+g,n)-p));}return d;}
    void main(){float a=fb(vUv,4.,5),b=fb(vUv+.31,16.,4),r=0.,w=.5,n=6.;vec2 u=vUv+.05*vec2(fb(vUv,8.,2),fb(vUv+.5,8.,2));for(int i=0;i<4;i++){float v=1.-abs(vn(u*n,n)*2.-1.);r+=w*v*v;w*=.5;n*=2.;}
      gl_FragColor=vec4(a,b,r,cell(vUv,24.));}`);let t=1024,[e,n]=ua(t),s=oe(5),r=n.createImageData(t,t),o=u=>(n.globalAlpha=1,n.fillStyle="#808080",n.fillRect(0,0,t,t),u(),n.getImageData(0,0,t,t).data),a=(u,d,f,g)=>{for(let v=0;v<u;v++){let m=s()*t,p=s()*t,x=d*(.5+s()),_=f*(.5+s()),y=(s()-.5)*.9,S=Math.round(255*Math.min(1,Math.max(0,.5+(s()-.5)*1.1)));n.globalAlpha=g*(.5+.5*s()),n.fillStyle=`rgb(${S},${S},${S})`;for(let E of[-t,0,t])for(let w of[-t,0,t])m+E<-x||m+E>t+x||p+w<-x||p+w>t+x||(n.save(),n.translate(m+E,p+w),n.rotate(y),n.beginPath(),n.moveTo(-x,0),n.quadraticCurveTo(-x*.6,-_,x*.3,-_*.8),n.quadraticCurveTo(x*1.1,-_*.2,x,_*.15),n.quadraticCurveTo(x*.2,_,-x,0),n.fill(),n.restore())}},c=o(()=>{a(700,70,16,.5),a(5200,26,6,.55)}),l=o(()=>{a(900,130,34,.6),a(500,60,14,.3)}),h=o(()=>{for(let u=0;u<2600;u++){n.globalAlpha=1;let d=Math.round(130+s()*125);n.fillStyle=`rgb(${d},${d},${d})`,n.beginPath(),n.arc(s()*t,s()*t,1.5+s()*3.5,0,7),n.fill()}});for(let u=0;u<t*t*4;u+=4)r.data[u]=c[u],r.data[u+1]=l[u],r.data[u+2]=h[u],r.data[u+3]=255;n.putImageData(r,0,0),zt.tBrush.value=ah(e,{repeat:!0})}function xf(){let[t,e]=ua(2048,1024),n=oe(31);e.clearRect(0,0,512*4,512*2);let s=(f,g=.5,v=0)=>`rgb(${Math.round(255*Math.min(1,Math.max(0,f)))},${Math.round(255*g)},${Math.round(255*v)})`,r=(f,g)=>{e.save(),e.translate((f%4+.5)*512,((f>>2)+.5)*512),e.beginPath(),e.rect(-512/2+3,-512/2+3,506,506),e.clip(),g(),e.restore()},o=(f,g,v,m,p,x,_)=>{e.save(),e.translate(f,g),e.rotate(v),e.fillStyle=s(x,_),e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(m*.25,-p,m*.75,-p*.8,m,0),e.bezierCurveTo(m*.75,p*.8,m*.25,p,0,0),e.fill(),e.fillStyle=s(x+.13,_),e.beginPath(),e.moveTo(m*.05,0),e.bezierCurveTo(m*.3,-p*.9,m*.7,-p*.7,m*.97,0),e.closePath(),e.fill(),e.restore()},a=(f,g,v=.16)=>{e.strokeStyle=s(v,.5,1),e.lineCap="round";for(let m=0;m<f;m++){let p=n()*6.28,x=g*(.6+.4*n());e.lineWidth=5+n()*4,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(Math.cos(p+.4)*x*.5,Math.sin(p+.4)*x*.5,Math.cos(p)*x,Math.sin(p)*x),e.stroke()}},c=f=>{let g=n()*6.28,v=f*Math.sqrt(n());return[Math.cos(g)*v,Math.sin(g)*v]};r(0,()=>{a(4,190);for(let f=0;f<46;f++){let g=f/46,[v,m]=c(178*(1-.35*g)),p=Math.atan2(m,v)+(n()-.5)*1.8;o(v-Math.cos(p)*30,m-Math.sin(p)*30,p,66+n()*34,22+n()*10,.28+.5*g+n()*.14,.35+.3*n())}});let l=(f,g,v,m)=>{let p=n()*6.28,x=.65+.35*n(),_=n()*3;e.save(),e.translate(f,g),e.rotate(_),e.scale(1,x);for(let y=0;y<5;y++){let S=p+y*1.2566;e.fillStyle=s(m-.06+.12*n(),.35+.3*n(),.5),e.beginPath(),e.ellipse(Math.cos(S)*v*.55,Math.sin(S)*v*.55,v*.52,v*.4,S,0,7),e.fill()}e.fillStyle=s(m-.34,.9,.5),e.beginPath(),e.arc(0,0,v*.2,0,7),e.fill(),e.restore()};r(1,()=>{a(6,215);for(let f=0;f<54;f++){let g=f/54,[v,m]=c(200*(1-.3*g));l(v,m,30+n()*16,.42+.46*g+n()*.08)}for(let f=0;f<4;f++){let[g,v]=c(190);o(g,v,n()*6,40,11,.3,.05)}}),r(2,()=>{for(let f=0;f<11;f++){let[g,v]=c(150),m=.25+.5*f/11;for(let p=0;p<46;p++){let x=n()*6.28,_=50+n()*52;e.strokeStyle=s(m+n()*.25,.3+n()*.4),e.lineWidth=3.4+n()*2.5,e.lineCap="round",e.beginPath(),e.moveTo(g,v),e.lineTo(g+Math.cos(x)*_,v+Math.sin(x)*_),e.stroke()}}}),r(3,()=>{e.strokeStyle=s(.45,.5,0),e.lineWidth=5;for(let f=0;f<5;f++)e.beginPath(),e.moveTo(0,-40),e.lineTo((n()-.5)*340,130*n()),e.stroke();for(let f=0;f<44;f++){let[g,v]=c(150),m=1.57+(n()-.5)*2.4;o(g,v-40,m,100+n()*60,12+n()*5,.3+.55*f/44,.35+.3*n())}}),r(4,()=>{for(let f=0;f<11;f++){let g=-190+f*38,v=400+n()*60;for(let m=0;m<22;m++){let p=m/22,x=-250+p*v,_=g+Math.sin(p*4+f)*10;o(_,x,1.57+(m%2?.5:-.5)+(n()-.5)*.4,42+n()*14,8+n()*3,.35+.45*n()*(1-.3*p)+.1*p,.35+.3*n())}}}),r(5,()=>{a(4,180);for(let f=0;f<34;f++){let g=f/34,[v,m]=c(170*(1-.25*g)),p=n()*6.28,x=42+n()*20,_=.32+.48*g+n()*.1,y=.2+.6*n();for(let S=-2;S<=2;S++)o(v,m,p+S*.62,x*(1.15-.16*Math.abs(S)),x*.23,_,y)}}),r(6,()=>{for(let f=0;f<26;f++){let g=(n()-.5)*380,v=-190+n()*260;e.strokeStyle=s(.35,.5,0),e.lineWidth=5,e.beginPath(),e.moveTo(g*.6,250),e.quadraticCurveTo(g*.7,120,g,v),e.stroke(),l(g,v,26+n()*14,.55+.4*n())}for(let f=0;f<20;f++)o((n()-.5)*260,250,-1.57+(n()-.5)*1.1,150+n()*90,12,.3+.4*n(),.5)}),r(7,()=>{for(let f=0;f<58;f++){let g=(n()-.5)*400,v=250+n()*220,m=(n()-.5)*190,p=.3+.5*f/58;e.fillStyle=s(p,.3+.4*n()),e.beginPath(),e.moveTo(g-9,256),e.quadraticCurveTo(g+m*.2-5,256-v*.6,g+m,256-v),e.quadraticCurveTo(g+m*.2+9,256-v*.55,g+10,256),e.fill()}});let h=e.getImageData(0,0,512*4,512*2),u=h.data;for(let f=0;f<u.length;f+=4)u[f+3]<8&&(u[f]=120,u[f+1]=128,u[f+2]=(f>>2)%(512*4)>=512&&(f>>2)%(512*4)<2*512&&f>>2<512*4*512?128:0);let d=new ur(new Uint8Array(u.buffer),512*4,512*2,hn);return d.minFilter=We,d.magFilter=Re,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,d}var uh="uniform highp sampler2D tDepth;uniform mat4 uInvP;vec3 vp(vec2 u,float d){vec4 c=uInvP*vec4(vec3(u,d)*2.0-1.0,1.0);return c.xyz/c.w;}vec3 vpos(vec2 u){return vp(u,textureLod(tDepth,u,0.0).r);}",fh="float ign(vec2 p){return fract(52.9829*fract(dot(p,vec2(0.06711,0.00584))));}",ch=class{constructor(t){this.r=t,this.u={tDepth:{value:null},uInvP:{value:new Ft},uPx:{value:new Nt},uK:{value:1}},this.p=new Ke(`${uh}${fh}uniform vec2 uPx;uniform float uK;void main(){float d=textureLod(tDepth,vUv,0.0).r;if(d>0.99999){gl_FragColor=vec4(1.0,1e4,0.0,1.0);return;}vec3 p=vp(vUv,d);
      vec3 a=vpos(vUv+vec2(uPx.x,0.0))-p,b=p-vpos(vUv-vec2(uPx.x,0.0)),c=vpos(vUv+vec2(0.0,uPx.y))-p,e=p-vpos(vUv-vec2(0.0,uPx.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
      float z=-p.z,R=mix(0.5,3.6,smoothstep(8.0,70.0,z)),s=clamp(R*uK/z,0.004,0.13),ph=ign(gl_FragCoord.xy)*6.283,o=0.0;vec2 asp=vec2(uPx.x/uPx.y,1.0);
      for(int i=0;i<10;i++){float t=(float(i)+0.5)/10.0,g=ph+float(i)*2.399;vec3 q=vpos(vUv+vec2(cos(g),sin(g))*asp*s*sqrt(t))-p;float l2=dot(q,q);o+=max(0.0,dot(q,n)-0.0016*z-0.015)/(l2+0.03*R)*max(0.0,1.0-l2/(R*R));}
      gl_FragColor=vec4(clamp(1.0-o*R*0.26,0.0,1.0),z,0.0,1.0);}`,this.u),this.b=new Ke("uniform sampler2D tA;uniform vec2 uPx;void main(){vec2 c=textureLod(tA,vUv,0.0).rg;float s=0.0,w=0.0;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec2 q=textureLod(tA,vUv+vec2(x,y)*uPx,0.0).rg;float k=exp(-abs(q.g-c.g)/(0.02*c.g+0.05))*exp(-0.22*float(x*x+y*y));s+=q.r*k;w+=k;}gl_FragColor=vec4(s/w,c.g,0.0,1.0);}",{tA:{value:null},uPx:this.u.uPx})}size(t,e){this.a?.dispose(),this.o?.dispose(),this.a=dn(t>>1,e>>1),this.o=dn(t>>1,e>>1),this.u.uPx.value.set(2/t,2/e)}render(t,e){return this.u.tDepth.value=t,this.u.uInvP.value.copy(e.projectionMatrixInverse),this.u.uK.value=e.projectionMatrix.elements[5]*.5,this.p.render(this.r,this.a),this.b.u.tA.value=this.a.texture,this.b.render(this.r,this.o),this.o.texture}},lh=class{constructor(t){this.r=t,this.u={...zt,tDepth:{value:null},uInvP:{value:new Ft},uCamW:{value:new Ft}},this.p=new Ke(`${Yt}${uh}${fh}uniform mat4 uCamW;
      float v1(vec3 p){vec4 a=uM1*vec4(p,1.),b=uM2*vec4(p,1.);vec2 e=abs(a.xy-.5);float r=1.;if(max(e.x,e.y)<.49&&a.z<.999&&a.z>0.)r=texture(uSM1,vec3(a.xy,a.z-.0006));else if(all(greaterThan(b.xyz,vec3(.002)))&&all(lessThan(b.xyz,vec3(.998))))r=texture(uSM2,vec3(b.xy,b.z-.0006));return r;}
      void main(){vec3 v=vpos(vUv),w=(uCamW*vec4(v,1.0)).xyz,D=w-uCam;float L=length(D);D/=L;L=min(L,260.0);float j=ign(gl_FragCoord.xy),s=0.0;const int N=18;
      for(int i=0;i<N;i++){float f=(float(i)+j)/float(N),t=L*f*f;vec3 p=uCam+D*t;s+=v1(p)*exp(-max(p.y,0.0)*0.010)*(2.0*f)*L/float(N);}
      float m=dot(D,uSun),hg=0.36/pow(1.36-1.2*m,1.5);gl_FragColor=vec4(vec3(1.0,0.84,0.56)*s*(hg*0.00092+.00003),1.0);}`,this.u),this.b=new Ke("uniform sampler2D tA;uniform vec2 uPx;void main(){vec3 s=vec3(0.0);float w=0.0;for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){float k=exp(-0.18*float(x*x+y*y));s+=texture2D(tA,vUv+vec2(x,y)*uPx*1.2).rgb*k;w+=k;}gl_FragColor=vec4(s/w,1.0);}",{tA:{value:null},uPx:{value:new Nt}})}size(t,e){this.a?.dispose(),this.o?.dispose(),this.a=dn(t>>2,e>>2),this.o=dn(t>>2,e>>2),this.b.u.uPx.value.set(4/t,4/e)}render(t,e){return this.u.tDepth.value=t,this.u.uInvP.value.copy(e.projectionMatrixInverse),this.u.uCamW.value.copy(e.matrixWorld),this.p.render(this.r,this.a),this.b.u.tA.value=this.a.texture,this.b.render(this.r,this.o),this.o.texture}},hh=class{constructor(t){this.r=t,this.n=6,this.d=new Ke(`uniform sampler2D tA;uniform vec2 uPx;uniform float uFirst;vec3 s(float x,float y){vec3 c=texture2D(tA,vUv+vec2(x,y)*uPx).rgb;if(uFirst>0.5){c=min(c,vec3(12.0));float l=max(c.r,max(c.g,c.b));c*=smoothstep(0.95,2.2,l);}return c;}
      void main(){vec3 c=s(0.0,0.0)*0.125+(s(-1.0,-1.0)+s(1.0,-1.0)+s(-1.0,1.0)+s(1.0,1.0))*0.125+(s(-2.0,0.0)+s(2.0,0.0)+s(0.0,-2.0)+s(0.0,2.0))*0.0625+(s(-2.0,-2.0)+s(2.0,-2.0)+s(-2.0,2.0)+s(2.0,2.0))*0.03125;gl_FragColor=vec4(c,1.0);}`,{tA:{value:null},uPx:{value:new Nt},uFirst:{value:0}}),this.up=new Ke("uniform sampler2D tA,tB;uniform vec2 uPx;uniform float uW;void main(){vec3 c=vec3(0.0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture2D(tB,vUv+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)))/16.0;gl_FragColor=vec4(texture2D(tA,vUv).rgb+c*uW,1.0);}",{tA:{value:null},tB:{value:null},uPx:{value:new Nt},uW:{value:.85}})}size(t,e){for(let n of[...this.D||[],...this.Up||[]])n.dispose();this.D=[],this.Up=[];for(let n=0;n<this.n;n++){let s=Math.max(2,t>>n+1),r=Math.max(2,e>>n+1);this.D.push(dn(s,r)),this.Up.push(dn(s,r))}}render(t,e,n){let s=t,r=e,o=n;this.D.forEach((a,c)=>{this.d.u.tA.value=s,this.d.u.uPx.value.set(1/r,1/o),this.d.u.uFirst.value=c?0:1,this.d.render(this.r,a),s=a.texture,r=a.width,o=a.height});for(let a=this.n-2;a>=0;a--)this.up.u.tA.value=this.D[a].texture,this.up.u.tB.value=s,this.up.u.uPx.value.set(1/this.D[a+1].width,1/this.D[a+1].height),this.up.render(this.r,this.Up[a]),s=this.Up[a].texture;return s}},fa=class{constructor(t){this.r=t,this.exposure=1,this.blur=1,this.white=0,this.first=!0,this.ao=new ch(t),this.shafts=new lh(t),this.bloom=new hh(t);let e={value:new Nt};this.px=e,this.comp=new Ke(`
      uniform sampler2D tSrc,tAO,tShaft,tBloom;uniform float uExp,uWhite;
      float sh(float x){return x<.62?x:.62+.38*(1.-exp(-(x-.62)/.38));}
      void main(){vec3 c=textureLod(tSrc,vUv,0.).rgb;float ao=texture2D(tAO,vUv).r;vec3 aoc=mix(vec3(.30,.26,.52),vec3(1.),ao);float l=dot(c,vec3(.3,.59,.11));c*=mix(aoc,vec3(1.),smoothstep(.9,2.,l)*.6);
        c+=texture2D(tShaft,vUv).rgb;c+=texture2D(tBloom,vUv).rgb*.060;c*=uExp;
        vec2 q=vUv-.5;c*=1.-.34*smoothstep(.18,.62,dot(q,q)*1.25);
        float m=max(c.r,max(c.g,c.b));vec3 a=vec3(sh(c.r),sh(c.g),sh(c.b)),b=c*(sh(m)/max(m,1e-4));c=mix(a,b,.45);
        l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.10);c=mix(c,c*vec3(.93,.99,1.10),(1.-smoothstep(0.,.35,l))*.6);c=mix(c,c*vec3(1.035,1.0,.95),smoothstep(.35,.9,l)*.8);
        c=mix(c,vec3(1.,.97,.88),uWhite);c=pow(max(c,0.),vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.22);gl_FragColor=vec4(c,1.);}`,{tSrc:{value:null},tAO:{value:null},tShaft:{value:null},tBloom:{value:null},uExp:{value:1},uWhite:{value:0}});let n="",s=3;{let r=[];for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)a*a+o*o<=s*s+1&&r.push([a,o]);for(let[o,a]of r){n+=`{vec3 c=textureLod(tSrc,vUv+vec2(${o.toFixed(1)},${a.toFixed(1)})*s,0.).rgb;vec3 c2=c*c;`;let c=Math.atan2(a,o),l=Math.hypot(o,a),h=Math.exp(-l*l/(s*s)*1.1);for(let u=0;u<8;u++){let d=Math.abs(Math.atan2(Math.sin(c-u*Math.PI/4),Math.cos(c-u*Math.PI/4))),f=l===0?.125:Math.max(0,1-d/.95)**1.5*h;f>.02&&(n+=`m${u}+=vec4(c,1.)*${f.toFixed(4)};v${u}+=c2*${f.toFixed(4)};`)}n+=`}
`}}this.paint=new Ke(`uniform sampler2D tSrc;uniform vec2 uPx;uniform float uAmt;
      void main(){vec2 s=uPx*uAmt;${[...Array(8).keys()].map(r=>`vec4 m${r}=vec4(0.);vec3 v${r}=vec3(0.);`).join("")}
      ${n}
      vec4 o=vec4(0.);vec3 mm,vv;float w;
      ${[...Array(8).keys()].map(r=>`mm=m${r}.rgb/m${r}.w;vv=abs(v${r}/m${r}.w-mm*mm);w=1./(1.+pow(900.*(vv.r+vv.g+vv.b),4.));w+=1e-6;o+=vec4(mm,1.)*w;`).join(`
`)}
      vec3 c=textureLod(tSrc,vUv,0.).rgb;gl_FragColor=vec4(mix(c,o.rgb/o.w,.86),1.);}`,{tSrc:{value:null},uPx:e,uAmt:{value:1}}),this.mb=new Ke(`${uh}${fh}uniform sampler2D tSrc;uniform mat4 uCamW,uPrevVP,uHeroI;uniform float uK;uniform vec2 uPx;uniform sampler2D tH;uniform vec4 uHR;
      void main(){float d=textureLod(tDepth,vUv,0.).r;vec3 w=(uCamW*vec4(vp(vUv,d),1.)).xyz;vec4 p=uPrevVP*vec4(w,1.);vec2 v=vUv-(p.xy/p.w*.5+.5);if(p.w<=0.)v=vec2(0.);
        vec3 h=(uHeroI*vec4(w,1.)).xyz;float hero=1.-smoothstep(.85,1.1,length((h-vec3(0.,.55,0.))/vec3(3.3,2.7,3.6)));vec2 q=vUv-.5;float e=smoothstep(.05,.42,length(q*vec2(1.,.9)));
        float bird=step(225.,w.z)*step(w.z,400.)*step(textureLod(tH,(w.xz-uHR.xy)*uHR.zw,0.).r+2.8,w.y);v*=uK*(.25+.75*e)*(1.-hero)*(1.-.85*bird);float l=length(v/vec2(uPx.x/uPx.y,1.));v*=min(1.,.045/max(l,1e-5));vec3 c=vec3(0.);
        if(l<.0012)c=textureLod(tSrc,vUv,0.).rgb;else{float j=ign(gl_FragCoord.xy)-.5,W=0.;for(int i=0;i<11;i++){vec2 u=vUv+v*((float(i)+j)/10.-.5);float dd=textureLod(tDepth,u,0.).r;vec3 g=(uHeroI*vec4((uCamW*vec4(vp(u,dd),1.)).xyz,1.)).xyz;float k=length((g-vec3(0.,.55,0.))/vec3(3.2,2.6,3.5))<1.?.02:1.;c+=textureLod(tSrc,u,0.).rgb*k;W+=k;}c/=W;}
        gl_FragColor=vec4(c,1.);}`,{tH:zt.tH,uHR:zt.uHR,tSrc:{value:null},tDepth:{value:null},uInvP:{value:new Ft},uCamW:{value:new Ft},uPrevVP:{value:new Ft},uHeroI:{value:new Ft},uK:{value:1},uPx:e}),this.final=new Ke(`uniform sampler2D tSrc;uniform vec2 uPx;float L(vec3 c){return dot(c,vec3(0.299,0.587,0.114));}
      void main(){vec3 m=texture2D(tSrc,vUv).rgb,A=texture2D(tSrc,vUv+vec2(-1,-1)*uPx).rgb,B=texture2D(tSrc,vUv+vec2(1,-1)*uPx).rgb,C=texture2D(tSrc,vUv+vec2(-1,1)*uPx).rgb,D=texture2D(tSrc,vUv+vec2(1,1)*uPx).rgb;
        float nw=L(A),ne=L(B),sw=L(C),se=L(D),c=L(m),lo=min(c,min(min(nw,ne),min(sw,se))),hi=max(c,max(max(nw,ne),max(sw,se)));vec3 o=m;
        if(hi-lo>max(0.05,hi*0.12)){vec2 d=vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));float k=max((nw+ne+sw+se)*0.03125,0.0078125);d=clamp(d/(min(abs(d.x),abs(d.y))+k),-8.0,8.0)*uPx;
          vec3 a=0.5*(texture2D(tSrc,vUv-d/6.0).rgb+texture2D(tSrc,vUv+d/6.0).rgb),b=a*0.5+0.25*(texture2D(tSrc,vUv-d*0.5).rgb+texture2D(tSrc,vUv+d*0.5).rgb);float lb=L(b);o=(lb<lo||lb>hi)?a:b;}
        vec3 s=o-(A+B+C+D)*0.25;o+=clamp(s*0.35*(1.0-smoothstep(0.10,0.45,hi-lo)),-0.05,0.05);o+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(o,1.0);}`,{tSrc:{value:null},uPx:e}),this.prev=new Ft,this.vp=new Ft}setSize(t,e){for(let s of["hdr","a","b"])this[s]?.dispose();this.hdr=dn(t,e,{samples:4,depthBuffer:!0,depthTexture:new qi(t,e,Rn)});let n={type:un};this.a=dn(t,e,n),this.b=dn(t,e,n),this.px.value.set(1/t,1/e),this.paint.u.uAmt.value=Math.max(1,e/1080),this.w=t,this.h=e;for(let s of[this.ao,this.shafts,this.bloom])s.size(t,e)}cut(){this.first=!0}render(t,e,n,s){let r=this.r,o=this.hdr.depthTexture;r.setRenderTarget(this.hdr),r.clear(),r.render(t,e);let a=this.comp.u;a.tAO.value=this.ao.render(o,e),a.tShaft.value=this.shafts.render(o,e),a.tBloom.value=this.bloom.render(this.hdr.texture,this.w,this.h),a.tSrc.value=this.hdr.texture,a.uExp.value=this.exposure,a.uWhite.value=this.white,this.comp.render(r,this.a),this.paint.u.tSrc.value=this.a.texture,this.paint.render(r,this.b);let c=this.mb.u;this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.first&&(this.prev.copy(this.vp),this.first=!1),c.tSrc.value=this.b.texture,c.tDepth.value=o,c.uInvP.value.copy(e.projectionMatrixInverse),c.uCamW.value.copy(e.matrixWorld),c.uPrevVP.value.copy(this.prev),c.uHeroI.value.copy(n),c.uK.value=this.blur*(s>0?.8*(1/60)/Math.max(s,1/240):0),this.mb.render(r,this.a),this.prev.copy(this.vp),zt.tSceneD.value=o,zt.uPxS.value.set(1/this.w,1/this.h);let l=e.layers.mask;e.layers.set(6),r.setRenderTarget(this.a),r.render(t,e),e.layers.mask=l,this.final.u.tSrc.value=this.a.texture,this.final.render(r,null),r.setRenderTarget(null)}};var da=class{constructor(t){this.gl=t,this.x=t.getExtension("EXT_disjoint_timer_query_webgl2"),this.q=[],this.v=[],this.cpu=[]}begin(){!this.x||this.cur||(this.cur=this.gl.createQuery(),this.gl.beginQuery(this.x.TIME_ELAPSED_EXT,this.cur),this.t=performance.now())}end(){if(this.cur)for(this.cpu.push(performance.now()-this.t),this.gl.endQuery(this.x.TIME_ELAPSED_EXT),this.q.push(this.cur),this.cur=null;this.q.length&&this.gl.getQueryParameter(this.q[0],this.gl.QUERY_RESULT_AVAILABLE);){let t=this.q.shift();this.v.push(this.gl.getQueryParameter(t,this.gl.QUERY_RESULT)/1e6),this.gl.deleteQuery(t)}}report(){let t=n=>{let s=[...n].sort((r,o)=>r-o);return s.length?`median ${s[s.length>>1].toFixed(1)} p95 ${s[Math.floor(s.length*.95)].toFixed(1)}`:"n/a"},e=`gpu ms ${t(this.v)} | cpu ms ${t(this.cpu)} | ${this.v.length} frames`;return this.v=[],this.cpu=[],e}};var Zv=new Ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Wr=class{constructor(t,e,n,s,r){let o=new qi(t,t,Mi);o.compareFunction=aa,o.minFilter=o.magFilter=Re,this.rt=new Ge(t,t,{depthTexture:o,depthBuffer:!0,stencilBuffer:!1,format:ra,type:un}),this.cam=new Si(-e,e,e,-e,0,n),this.cam.layers.set(s),this.n=t,this.half=e,this.depth=n,this.key=r,this.X=new L,this.Y=new L,zt[`uSM${r}`].value=o}render(t,e,n){let s=this.cam,r=this.depth*.62;s.position.copy(n).addScaledVector(Ms,r),s.up.set(0,1,0),s.lookAt(n),s.updateMatrixWorld(!0);let o=2*this.half/this.n;this.X.setFromMatrixColumn(s.matrixWorld,0),this.Y.setFromMatrixColumn(s.matrixWorld,1);let a=s.position.dot(this.X),c=s.position.dot(this.Y);s.position.addScaledVector(this.X,Math.round(a/o)*o-a).addScaledVector(this.Y,Math.round(c/o)*o-c),s.updateMatrixWorld(!0),s.updateProjectionMatrix(),zt[`uM${this.key}`].value.copy(Zv).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let l=t.getRenderTarget();t.setRenderTarget(this.rt),t.clear(),t.render(e,s),t.setRenderTarget(l)}},pa=class{constructor(t){this.r=t,this.hero=new Wr(1024,4.6,30,5,0),this.near=new Wr(2048,78,620,3,1),this.all=new Wr(4096,620,1900,4,2),this.c=new L}bake(t){zt.uShOn.value=0,this.all.render(this.r,t,this.c.set(30,20,160)),zt.uShOn.value=1}render(t,e,n){this.hero.render(this.r,t,e),this.near.render(this.r,t,this.c.copy(e).addScaledVector(n,50).setY(Math.max(6,e.y*.55)))}},$i=(i,t,e="void main(){}",n=Ut)=>new yt({vertexShader:i,fragmentShader:e,uniforms:t,side:n,colorWrite:!1});var Z=(i,t,e)=>new L(i,t,e),Gr=Z(),ma=Z(),Kv=Z(),dh=new Map,Ss=i=>typeof i=="string"?(dh.has(i)||dh.set(i,bs(i).toArray()),dh.get(i)):i,kt=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.u=[],this.i=[],this.M=new Ft,this.N=new Ht,this.st=[],this.ao=1,this.aoY=null}push(t=0,e=0,n=0,s=0,r=0,o=0,a=1){return this.st.push(this.M.clone()),this.M.multiply(new Ft().compose(Z(t,e,n),new fn().setFromEuler(new sn(r,s,o,"YXZ")),Array.isArray(a)?Z(...a):Z(a,a,a))),this.N.getNormalMatrix(this.M),this}pop(){return this.M=this.st.pop(),this.N.getNormalMatrix(this.M),this}in(t,e){return this.push(...t),e(),this.pop(),this}v(t,e,n,s,r=0,o=0,a=1){Gr.copy(t).applyMatrix4(this.M),ma.copy(e).applyMatrix3(this.N).normalize();let c=a*this.ao;if(this.aoY){let l=Math.min(1,Math.max(0,(Gr.y-this.aoY[0])/this.aoY[1]));c*=.55+.45*l}return this.p.push(Gr.x,Gr.y,Gr.z),this.n.push(ma.x,ma.y,ma.z),this.c.push(n[0],n[1],n[2]),this.m.push(s,c),this.u.push(r,o),this.p.length/3-1}tri(t,e,n){this.i.push(t,e,n)}quad(t,e,n,s,r,o=0,a=null,c=null){r=Ss(r);let l=Z().crossVectors(Kv.subVectors(e,t),Z().subVectors(s,t)).normalize(),h=t.distanceTo(e),u=t.distanceTo(s),d=a||[0,0,h,u],f=[[d[0],d[1]],[d[2],d[1]],[d[2],d[3]],[d[0],d[3]]],g=[t,e,n,s].map((v,m)=>this.v(v,l,r,o,f[m][0],f[m][1],c?c[m]:1));this.i.push(g[0],g[1],g[2],g[0],g[2],g[3])}box(t,e,n,s,r,o,a,c=1,l=.04,h=0){a=Ss(a),h&&(this.push(s,r,o,h),s=r=o=0);let u=t/2,d=e/2,f=n/2,g=r+d;l=Math.min(l,u*.8,d*.8,f*.8);let v=(m,p)=>{let x=Z();x.setComponent(m,p);let _=[[-1,-1],[1,-1],[1,1],[-1,1]];p<0!=(m===1)&&_.reverse();let y=[u,d,f],S=[(m+1)%3,(m+2)%3];m===1&&S.reverse();let E=_.map(([w,A])=>{let M=Z();return M.setComponent(m,p*y[m]),M.setComponent(S[0],w*(y[S[0]]-l)),M.setComponent(S[1],A*(y[S[1]]-l)),M.x+=s,M.y+=g,M.z+=o,this.v(M,x,a,c,m===0?M.z:M.x,m===1?M.z:M.y)});this.i.push(E[0],E[1],E[2],E[0],E[2],E[3])};if(l<.012){l=0;for(let m=0;m<3;m++)v(m,1),v(m,-1)}else{for(let p=0;p<3;p++)v(p,1),v(p,-1);let m=[u,d,f];for(let p=0;p<3;p++){let x=(p+1)%3,_=(p+2)%3;for(let y of[1,-1])for(let S of[1,-1]){let E=(b,C)=>{let U=Z();return U.setComponent(p,b*(m[p]-l)),U.setComponent(x,y*(m[x]-(C?0:l))),U.setComponent(_,S*(m[_]-(C?l:0))),U.x+=s,U.y+=g,U.z+=o,U},w=Z();w.setComponent(x,y),w.setComponent(_,S),w.normalize();let A=[E(-1,1),E(1,1),E(1,0),E(-1,0)];y*S<0&&A.reverse();let M=A.map(b=>this.v(b,w,a,c,b.x+b.z,b.y));this.i.push(M[0],M[1],M[2],M[0],M[2],M[3])}}}return h&&this.pop(),this}cyl(t,e,n,s,r,o,a,c=1,l=10,h=3,u=1){a=Ss(a);let d=this.p.length/3,f=(t-e)/Math.max(n,1e-4),g=Z(),v=Z();for(let m=0;m<=1;m++)for(let p=0;p<=l;p++){let x=p/l*Math.PI*2,_=m?e:t;g.set(Math.cos(x),f,Math.sin(x)).normalize(),v.set(s+Math.cos(x)*_*u,r+m*n,o+Math.sin(x)*_),this.v(v,g,a,c,x*Math.max(t,e),m*n)}for(let m=0;m<l;m++){let p=d+m,x=p+1,_=p+l+1,y=_+1;this.i.push(p,_,x,x,_,y)}for(let m of[1,2])if(h&m){let p=m===1,x=p?e:t;if(x<.003)continue;g.set(0,p?1:-1,0);let _=this.v(v.set(s,r+(p?n:0),o),g,a,c),y=[];for(let S=0;S<=l;S++){let E=S/l*Math.PI*2;y.push(this.v(v.set(s+Math.cos(E)*x*u,r+(p?n:0),o+Math.sin(E)*x),g,a,c,Math.cos(E)*x,Math.sin(E)*x))}for(let S=0;S<l;S++)p?this.i.push(_,y[S+1],y[S]):this.i.push(_,y[S],y[S+1])}return this}bar(t,e,n,s,r=1,o=6,a=n){t=Array.isArray(t)?Z(...t):t,e=Array.isArray(e)?Z(...e):e;let c=Z().subVectors(e,t),l=c.length(),h=new fn().setFromUnitVectors(Z(0,1,0),c.normalize()),u=new sn().setFromQuaternion(h,"YXZ");return this.push(t.x,t.y,t.z,u.y,u.x,u.z),this.cyl(n,a,l,0,0,0,s,r,o,3),this.pop()}surf(t,e,n,s,r=0,{flip:o=!1,uv:a=null,ao:c=null,close:l=!1,cf:h=null}={}){s=Ss(s);let u=this.p.length/3,d=.001,f=Z();for(let g=0;g<=n;g++)for(let v=0;v<=e;v++){let m=v/e,p=g/n,x=t(m,p),_=M=>l?M-Math.floor(M):M,y=l?_(m-d):Math.max(0,m-d),S=l?_(m+d):Math.min(1,m+d),E=Z().subVectors(t(S,p),t(y,p)),w=Z().subVectors(t(m,Math.min(1,p+d)),t(m,Math.max(0,p-d)));f.crossVectors(E,w),f.lengthSq()<1e-16&&f.set(0,1,0),f.normalize(),o&&f.negate();let A=a?a(m,p,x):[m,p];this.v(x,f,h?Ss(h(m,p)):s,r,A[0],A[1],c?c(m,p):1)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let m=u+g*(e+1)+v,p=m+1,x=m+e+1,_=x+1;o?this.i.push(m,x,p,p,x,_):this.i.push(m,p,x,p,_,x)}return this}lathe(t,e,n,s,r,o=0,a=14,c=1){return this.surf((l,h)=>{let u=h*(t.length-1),d=Math.min(t.length-2,Math.floor(u)),f=u-d,g=t[d][0]+(t[d+1][0]-t[d][0])*f,v=t[d][1]+(t[d+1][1]-t[d][1])*f,m=-l*Math.PI*2;return Z(e+Math.cos(m)*g*c,n+v,s+Math.sin(m)*g)},a,(t.length-1)*2,r,o,{flip:!1,close:!0,uv:(l,h,u)=>[l*6,u.y]})}ball(t,e,n,s,r,o=0,a=12,c=1,l=1,h=1){r=Ss(r);let u=this.p.length/3,d=Z(),f=Z(),g=Math.max(4,a>>1);for(let v=0;v<=g;v++)for(let m=0;m<=a;m++){let p=m/a*6.28319,x=v/g*Math.PI,_=Math.sin(x);d.set(Math.cos(p)*_,Math.cos(x),Math.sin(p)*_),f.set(e+d.x*t*l,n+d.y*t*c,s+d.z*t*h),d.set(d.x/l,d.y/c,d.z/h).normalize(),this.v(f,d,r,o,m/a,v/g)}for(let v=0;v<g;v++)for(let m=0;m<a;m++){let p=u+v*(a+1)+m,x=p+1,_=p+a+1,y=_+1;this.i.push(p,x,_,x,y,_)}return this}tube(t,e,n,s=1,r=6,o=24,a=!1){let c=new Xi(t.map(f=>Array.isArray(f)?Z(...f):f),a),l=c.computeFrenetFrames(o,a);n=Ss(n);let h=this.p.length/3,u=Z(),d=Z();for(let f=0;f<=o;f++){let g=f/o,v=c.getPointAt(g),m=typeof e=="function"?e(g):e;for(let p=0;p<=r;p++){let x=p/r*6.28319;d.copy(l.normals[f]).multiplyScalar(Math.cos(x)).addScaledVector(l.binormals[f],Math.sin(x)),this.v(u.copy(v).addScaledVector(d,m),d,n,s,p/r,g*c.getLength())}}for(let f=0;f<o;f++)for(let g=0;g<r;g++){let v=h+f*(r+1)+g,m=v+1,p=v+r+1,x=p+1;this.i.push(v,m,p,m,x,p)}return this}geo(){let t=new ie,e=(n,s)=>new Zt(new Float32Array(n),s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("color",e(this.c,3)),t.setAttribute("aM",e(this.m,2)),t.setAttribute("uv",e(this.u,2)),t.setIndex(this.p.length/3>65535?new Zt(new Uint32Array(this.i),1):new Zt(new Uint16Array(this.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}};var va="#d22a22",qr="#f6e6c4",Xr="#b9743a",ph="#6d6f7c",yf="#3a3440",Jv="#8a4a26",ga="#e0ab4a",_f=(i,t,e,n,s,r,o,a,{tip:c=.55,th:l=.115}={})=>{let h=(u,d)=>{let f=u*2-1,g=f*t,v=Math.abs(f),m=Math.max(0,(v-(1-c/t))/(c/t)),p=Math.sqrt(Math.max(0,1-m*m)),x=d*2*Math.PI,_=e*(.3+.7*p),S=(-Math.cos(x)+1)/2,E=n+(S-.42)*_,w=S>.9?.045*Math.abs(Math.sin(g*5.2))*(1-m):0;E-=w*(S-.9)*10;let A=l*(.25+.75*p)*2.4*Math.sqrt(Math.max(0,S+.004))*(1-S)*1.6+.012,M=.1*e*1.1*S*(1-S)*2,C=-.016*(1-(.5+.5*Math.cos(g*5.2*2))**6)*(S>.08?1:0)*(1-S);return Z(g,s+r*Math.abs(g)+M+(Math.sin(x)>0?-1:1)*A*.55+(Math.sin(x)>0?0:C),E)};i.surf(h,96,22,va,o,{flip:!0,uv:(u,d,f)=>[f.x,(f.z-n)/e]})};function jv(){let i=new kt,t={};_f(i,2.65,1.3,-.8,1.36,.045,10),_f(i,2.25,1.18,-.42,-.06,.075,11);let e=[[-1.62,.6,.58,.16],[-1.45,.7,.68,.15],[-1,.74,.74,.14],[-.4,.74,.76,.16],[.2,.72,.74,.18],[.8,.64,.68,.2],[1.4,.46,.5,.26],[2,.27,.32,.34],[2.45,.12,.18,.42]],n=l=>{let h=0;for(;h<e.length-2&&l>e[h+1][0];)h++;let u=(l-e[h][0])/(e[h+1][0]-e[h][0]),d=f=>{let g=e[Math.max(0,h-1)][f],v=e[h][f],m=e[h+1][f],p=e[Math.min(e.length-1,h+2)][f];return v+.5*u*(m-g+u*(2*g-5*v+4*m-p+u*(3*(v-m)+p-g)))};return[d(1),d(2),d(3)]};t.sec=n,i.surf((l,h)=>{let u=-1.62+h*4.07,[d,f,g]=n(u),v=l*2*Math.PI,m=Math.cos(v),p=Math.sin(v),x=Math.pow(Math.abs(m)**2.5+Math.abs(p)**2.5,-1/2.5);return Z(m*x*d,g+p*x*f,u)},40,44,va,12,{flip:!0,close:!0,uv:(l,h,u)=>[l,u.z]}),i.ball(.17,0,.42,2.44,va,12,12,1,.6,.6);let s=[];for(let l=0;l<20;l++){let h=l/20*6.283,u=.55+Math.sin(h)*.62,d=Math.cos(h)*.52,[f,g,v]=n(u),m=Math.min(.96,Math.abs(d)/f);s.push([d,v+g*Math.pow(1-m**2.5,1/2.5)+.02,u])}i.tube(s,.075,Jv,4,8,44,!0),i.push(0,.8,.55),i.cyl(.52,.52,.06,0,0,0,"#4a2a24",4,24,1,1),i.pop(),i.surf((l,h)=>{let u=(l-.5)*2.1,d=.5-.05*h;return Z(Math.sin(u)*d,.86+h*.3-.1*Math.abs(Math.sin(u)),-.02-Math.cos(u)*d*.55+.42-.3*(1-h))},14,4,"#d9f2f4",6),i.tube([[-.42,.98,.16],[-.28,1.14,.02],[0,1.18,-.04],[.28,1.14,.02],[.42,.98,.16]],.018,ga,5,5,20),i.surf((l,h)=>{let u=l*6.28319,d=h*3.14159,f=.7+.075*Math.sin(d)+(h>.5?-.02:0);return Z(Math.cos(u)*f,.16+Math.sin(u)*f,-1.6-.1*Math.cos(d)*1.6-.12)},36,10,qr,0,{close:!0}),i.push(0,.16,-1.62,0,-Math.PI/2),i.cyl(.62,.6,.06,0,-.04,0,"#4b4450",2,28,1),i.lathe([[.3,0],[.3,.1],[.24,.22],[.12,.28],[0,.29]],0,0,0,ph,2,20),i.pop();for(let l=0;l<7;l++){let h=l/7*6.28319+.4489;i.push(0,.16,-1.78,0,0,h);for(let u=0;u<6;u++)i.cyl(.125-.006*u,.125-.006*u,.03,0,.24+u*.052,0,u%2?"#575869":ph,2,12);i.cyl(.085,.075,.32,0,.22,0,"#8d8d9a",2,10),i.ball(.085,0,.57,0,"#8d8d9a",2,8,.7),i.bar([.06,.5,-.05],[.06,.12,-.14],.012,ga,5,5),i.bar([-.06,.5,-.05],[-.06,.12,-.14],.012,ga,5,5),i.pop()}for(let l of[1,-1])for(let h=0;h<3;h++)i.tube([[l*.5,-.22-h*.1,-1.45],[l*.7,-.3-h*.09,-1.25],[l*.74,-.34-h*.08,-1+h*.08]],.052,"#9a6a4c",2,7,10);let r=l=>1.33+.045*Math.abs(l),o=l=>0+.075*Math.abs(l);for(let l of[1,-1]){for(let[u,d]of[[-.82,-1.12],[-.12,-.42]]){let f=Z(l*1.78,o(1.78),u),g=Z(l*1.92,r(1.92),d);for(let v of[-.03,.03])i.bar(f.clone().add(Z(0,0,v)),g.clone().add(Z(0,0,v)),.034,Xr,1,7)}for(let u of[-1.02,-.45])i.bar([l*.38,.78,u+.05],[l*.52,r(.5),u],.032,Xr,1,7);let h=(u,d)=>i.bar(u,d,.0085,"#e9dfc8",2,4);h([l*.55,.15,-.8],[l*1.9,r(1.9),-1.1]),h([l*.55,.15,-.2],[l*1.9,r(1.9),-.42]),h([l*.5,r(.5),-1.02],[l*1.78,o(1.78),-.82]),h([l*.5,r(.5),-.45],[l*1.78,o(1.78),-.12]),i.bar([l*.42,-.4,-.95],[l*.72,-1.02,-.78],.042,Xr,1,7),i.bar([l*.42,-.42,-.25],[l*.72,-1.02,-.78],.042,Xr,1,7),i.push(l*.84,-1.04,-.78,0,0,Math.PI/2),i.lathe([[.1,-.1],[.24,-.115],[.33,-.1],[.385,-.04],[.385,.04],[.33,.1],[.24,.115],[.1,.1]],0,0,0,yf,3,24),i.lathe([[0,-.13],[.14,-.125],[.22,-.1],[.22,.1],[.14,.125],[0,.13]],0,0,0,qr,0,20),i.pop()}i.bar([-.8,-1.04,-.78],[.8,-1.04,-.78],.034,ph,2,7),i.bar([0,.25,2.15],[0,-.08,2.5],.03,Xr,1,6),i.ball(.07,0,-.09,2.52,yf,3,8);let a=(l,h,u=va)=>{for(let d of[1,-1])i.surf((f,g)=>{let[v,m,p]=l(f,g);return h===13?Z(d*p,v,m):Z(v,d*p+.4,m)},16,10,u,h,{flip:h===13?d>0:d<0,uv:(f,g,v)=>h===13?[v.z,v.y]:[v.x,v.z]})};a((l,h)=>{let u=(l*2-1)*1.12,d=Math.sqrt(Math.max(0,1-Math.abs(l*2-1)**3));return[u,2.18-.62*d*(1-h),.035*Math.sin(Math.PI*Math.min(1,h+.12))*d+.006]},14),a((l,h)=>{let u=.42+l*.95,d=Math.sqrt(Math.max(0,1-l**3));return[u,2.22-.7*(1-h)*d*(1-.25*l),.04*Math.sin(Math.PI*Math.min(1,h+.12))*d+.006]},13);let c=l=>{let h=new kt;return l(h),h.geo()};return t.body=i.geo(),t.rudder=c(l=>{for(let h of[1,-1])l.surf((u,d)=>{let f=-.02+u*1.02,g=Math.sqrt(Math.max(0,1-Math.max(0,u-.25)**2.2/.53));return Z(h*(.036*(1-d)*(1-.4*u)+.006),f,d*.56*Math.max(.02,g)*(1-.12*u))},14,8,qr,15,{flip:h<0,uv:(u,d,f)=>[f.z,f.y]})}),t.elev=c(l=>{for(let h of[1,-1])l.surf((u,d)=>{let f=u*2-1,g=Math.sqrt(Math.max(0,1-Math.abs(f)**3.5))*(Math.abs(f)<.12?.55:1);return Z(f*1.16,h*(.032*(1-d)+.006),d*.4*Math.max(.03,g))},36,6,qr,0,{flip:h>0,uv:(u,d,f)=>[f.x,f.z]})}),t.ail=c(l=>{for(let h of[1,-1])l.surf((u,d)=>Z((u-.5)*1.15,h*(.03*(1-d)+.006),d*.3*(1-.25*Math.abs(u*2-1)**4)),16,5,qr,0,{flip:h>0,uv:(u,d,f)=>[f.x,f.z]})}),t.prop=c(l=>{l.push(0,0,0,0,-Math.PI/2),l.lathe([[.15,0],[.15,.08],[.1,.17],[0,.22]],0,0,0,ga,5,18),l.pop();for(let h of[1,-1])for(let u of[1,-1])l.surf((d,f)=>{let g=.08+d*.98,v=.105*Math.sin(Math.PI*Math.min(.97,.16+d*.84))+.02,m=.9-.6*d,p=(f-.5)*2;return Z(h*g,p*v*Math.cos(m)*h+u*.016*(1-p*p)*Math.sin(m),-p*v*Math.sin(m)+u*.018*(1-p*p)*Math.cos(m)-.05)},16,6,Qv,1,{flip:h*u<0})}),t}var Qv="#a8622c";function tx(){let[i,t]=ua(256);return t.fillStyle="#000",t.fillRect(0,0,256,256),t.fillStyle="#fff",t.font="900 250px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText("5",128,140),ah(i)}var ex=`${Yt}uniform sampler2D t5;varying vec3 vW,vN,vC,vP;varying vec2 vM,vU;
float line(float x,float w){return 1.-smoothstep(w*.5,w,abs(x));}
void main(){vec3 n=normalize(vN),V=normalize(uCam-vW);if(dot(n,V)<0.)n=-n;int m=int(vM.x+.5);vec3 c=vC;float gloss=.35,rib=0.;vec3 red=vec3(.64,.030,.022),cream=vec3(.91,.76,.50);
 if(m==10||m==11){float a=abs(vP.x),H=m==10?2.65:2.25;c=red;float s=smoothstep(H-.50,H-.485,a);c=mix(c,cream,clamp(s,0.,1.));float lead=smoothstep(.10,.085,vU.y+.42-.02);c=mix(c,cream,lead*float(m==10));
   float rx=abs(fract(vP.x*1.655)-.5);rib=smoothstep(.10,.0,.5-rx)-smoothstep(.20,.10,.5-rx)*.5;c*=1.+.16*rib;c*=mix(.80,1.06,smoothstep(0.,.30,.5-rx));if(m==11||n.y<0.)c*=1.;
   vec2 pq=vec2(vP.x-1.15,vU.y-.12);float pt=step(abs(pq.x),.15)*step(abs(pq.y),.12);if(m==10){c=mix(c,vec3(.78,.10,.05),pt);float st=step(.5,fract((pq.x+pq.y)*22.))*(smoothstep(.15,.14,abs(pq.x))*smoothstep(.12,.11,abs(pq.y)))*(1.-step(abs(pq.x),.128)*step(abs(pq.y),.10));c=mix(c,cream,st*.9);}}
 else if(m==12){c=red;float y=vP.y-(.16+.10*smoothstep(.4,2.4,vP.z));float w=.085*(1.-.35*smoothstep(0.,2.4,vP.z));c=mix(c,cream,smoothstep(.012,0.,abs(y-.03)-w));c=mix(c,vec3(.80,.50,.16),smoothstep(.008,0.,abs(abs(y-.03)-w-.045)-.012));
   float seam=line(fract(vP.z*1.6)-.5,.012)*smoothstep(.2,.4,vP.z+1.2);c*=1.-.22*seam;float nose=smoothstep(-1.18,-1.20,vP.z);c=mix(c,cream,nose);}
 else if(m==13){c=mix(red,cream,smoothstep(.01,0.,abs(vP.y-1.02)-.05));}
 else if(m==14){c=mix(red,cream,smoothstep(.01,0.,abs(abs(vP.x)-.84)-.06));float rx=abs(fract(vP.x*2.2)-.5);c*=mix(.84,1.05,smoothstep(0.,.3,.5-rx));}
 else if(m==15){c=cream;vec2 q=(vec2((vP.x>0.?1.:-1.)*(vU.x-.27),vU.y-.42))/.62+.5;float k=texture(t5,q).r*step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);c=mix(c,red,k);c=mix(c,red,smoothstep(.86,.87,vU.y));}
 else if(m==1){float g=texture(tN,vec2(vU.x*1.5,vU.y*.35)).r;c*=.75+.5*g;gloss=.5;}
 else if(m==2){gloss=.8;}else if(m==3){gloss=.08;}else if(m==4){c*=.8+.4*texture(tN,vP.xz*1.3).g;gloss=.25;}else if(m==5){gloss=1.;}
 // brushwork, wear and dust
 float b1=texture(tBrush,vP.xz*.33+vP.y*.21).r,b2=texture(tBrush,vP.zx*.12+vP.yy*.17).g;c*=.88+.24*b1;c=mix(c,c*vec3(1.10,.90,.84),(b2-.5)*.9);
 if(m>=10||m==0){float sc=smoothstep(.70,.76,texture(tN,vP.xz*.9+vP.y*.7).b)*smoothstep(.55,.65,texture(tN,vP.zx*.23).r);c=mix(c,vec3(.80,.62,.42),sc*.5);}
 float vis=sunVis(vW,n);float ao=vM.y*mix(.55,1.,smoothstep(-.9,.5,vP.y+.2*n.y));vec3 o=paint(c,n,vis,ao);
 vec3 H=normalize(V+uSun),R=reflect(-V,n);float sp=pow(max(dot(n,H),0.),mix(18.,90.,gloss));o+=uSunCol*vis*smoothstep(.25,.75,sp)*.55*gloss;float fr=pow(1.-max(dot(n,V),0.),4.);o+=skyGrad(vec3(R.x,abs(R.y),R.z))*(fr*.45+.05)*gloss;
 float rim=pow(1.-max(dot(n,V),0.),3.)*smoothstep(-.2,.5,dot(n,uSun))*vis;o+=uSunCol*rim*.35*(c+.12);
 gl_FragColor=vec4(air(o,vW),m==6?.32:1.);}`,Yr="attribute vec3 color;attribute vec2 aM;varying vec3 vW,vN,vC,vP;varying vec2 vM,vU;void main(){vP=position;vC=color;vM=aM;vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",xa=class{constructor(){let t=jv(),e=this.group=new Ie,n=this.mat=new yt({vertexShader:Yr,fragmentShader:ex,uniforms:Vt({t5:{value:tx()}}),side:Ut});this.sec=t.sec;let s=(r,o,a,c,l=0,h=0)=>{let u=new Ie;u.position.set(o,a,c),u.rotation.set(0,l,h);let d=new pt(r,n);return d.frustumCulled=!1,u.add(d),e.add(u),d};this.body=s(t.body,0,0,0),this.rud=s(t.rudder,0,.4,2.24),this.elev=s(t.elev,0,.4,2.2),this.prop=s(t.prop,0,.16,-1.94),this.ails=[];for(let r of[1,-1])this.ails.push([s(t.ail,r*1.55,1.44,-.1,0,r*.045),r]),this.ails.push([s(t.ail,r*1.35,.06,.22,0,r*.075),r]);this.disc=new pt(new na(1.08,40),new yt({transparent:!0,depthWrite:!1,side:Ut,uniforms:Vt({uA:{value:0}}),vertexShader:"varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uA,uTime;varying vec2 vP;void main(){float r=length(vP)/1.08,a=atan(vP.y,vP.x);float s=.5+.5*cos(a*2.-uA*.37);s=mix(s,.5+.5*cos(a*2.-uA*.11+1.),.5);float e=smoothstep(1.,.93,r)*smoothstep(.10,.22,r);vec3 c=mix(vec3(.45,.22,.08),vec3(.95,.72,.35),smoothstep(.80,.86,r));gl_FragColor=vec4(c,e*(.10+.20*s*s+.16*smoothstep(.80,.88,r)));}"})),this.disc.position.set(0,.16,-2),this.disc.renderOrder=6,this.disc.layers.set(2),e.add(this.disc),this.a=0}update(t,{roll:e=0,pitch:n=0,yaw:s=0,thr:r=1}){this.a+=t*(9+42*r),this.prop.rotation.z=this.a,this.prop.visible=!0,this.disc.material.uniforms.uA.value=this.a,this.rud.rotation.y=-s*.55,this.elev.rotation.x=-n*.5;for(let[o,a]of this.ails)o.rotation.x=e*a*.5}};var Es=Math.hypot,wi=Math.max,Ki=Math.min,mr=Math.abs;var gr=12,ya=[[.3,.26,.34],[.62,.25,.66],[1,.26,.94],[1.36,.32,1.2],[1.66,.46,1.42],[1.84,.68,1.58],[1.86,.92,1.7]],bf=[[0,0,0],[0,.98,.04],[-.4,1.8,.04],[.4,1.8,.04],[-.4,.86,-.02],[.4,.86,-.02],...ya.slice(0,6)],pn=(i,t,e)=>{let n=wi(e-mr(i-t),0)/e;return Ki(i,t)-n*n*e*.25},nx=(i,t,e)=>-pn(-i,-t,e),Ei=(i,t,e,n,s,r,o,a,c)=>{let l=(i-n)/o,h=(t-s)/a,u=(e-r)/c,d=Es(l,h,u),f=Es(l/o,h/a,u/c);return f<1e-6?-Ki(o,a,c):d*(d-1)/f},_a=(i,t,e,n,s,r,o)=>{let a=i-n[0],c=t-n[1],l=e-n[2],h=s[0]-n[0],u=s[1]-n[1],d=s[2]-n[2],f=Ki(1,wi(0,(a*h+c*u+l*d)/(h*h+u*u+d*d)));return Es(a-h*f,c-u*f,l-d*f)-(r+(o-r)*f)},Sf=(i,t,e)=>{let n=Ei(i,t,e,0,.46,.06,.48,.62,.44);return n=pn(n,Ei(i,t,e,0,.8,-.1,.36,.34,.3),.22),pn(n,_a(i,t,e,[0,.85,0],[0,1.12,-.02],.3,.3),.12)},mh=(i,t,e)=>{let n=mr(i),s=Ei(i,t,e,0,1.47,0,.7,.575,.6);return s=pn(s,Ei(n,t,e,.36,1.28,-.2,.33,.29,.33),.2),s=pn(s,Ei(n,t,e,.105,1.235,-.575,.155,.125,.13),.07),s=pn(s,Ei(i,t,e,0,1.12,-.5,.13,.09,.12),.07),s=pn(s,Ei(i,t,e,0,1.36,-.56,.1,.14,.1),.1),s=pn(s,Ei(n,t,e,.56,1.18,-.02,.16,.13,.2),.12),s},Ef=(i,t,e)=>{let s=mr(i)-.4,r=t-1.8,o=(e-.04)*1.75,a=Ki(1,wi(0,(s*.23+r*.62)/.437)),c=.355*(1-a)**.8+.045,l=(Es(s-.23*a,r-.62*a,o)-c)*.8,h=Ki(1,wi(0,a*1.06)),u=.25*(1-h)**.9+.004,d=(Es(s-.23*a+.012,r-.62*a-.035,o+.33*(1-.45*a))-u-.055)*.8;return nx(l,-d,.05)},wf=(i,t,e)=>{let n=mr(i),s=_a(n,t,e,[.34,.8,-.02],[.54,.55,-.32],.15,.13);return s=pn(s,_a(n,t,e,[.54,.55,-.32],[.45,.645,-.58],.125,.12),.06),pn(s,Ei(n,t,e,.445,.66,-.63,.15,.12,.155),.06)},Tf=ya.length-1,Mf=[.11,.12,.135,.15,.155,.145,.1],Af=(i,t,e,n)=>_a(i,t,e,ya[n],ya[n+1],Mf[n],Mf[n+1]),Zi=(i,t,e)=>{let n=Sf(i,t,e);if(n=pn(n,mh(i,t,e),.1),t>1.4&&(n=pn(n,Ef(i,t,e),.07)),t<1.2&&t>.3&&(n=pn(n,wf(i,t,e),.09)),e>.1){let s=9;for(let r=0;r<Tf;r++)s=pn(s,Af(i,t,e,r),.05);n=pn(n,s,.08)}return n},Rf=mh;function ix(i,t,e,n){let s=t.map((f,g)=>Math.ceil((e[g]-f)/n)+1),[r,o,a]=s,c=new Float32Array(r*o*a),l=(f,g,v)=>f+r*(g+o*v);for(let f=0;f<a;f++)for(let g=0;g<o;g++)for(let v=0;v<r;v++)c[l(v,g,f)]=i(t[0]+v*n,t[1]+g*n,t[2]+f*n);let h=new Int32Array(r*o*a).fill(-1),u=[],d=[];for(let f=0;f<a-1;f++)for(let g=0;g<o-1;g++)for(let v=0;v<r-1;v++){let m=0,p=0,x=0,_=0,y=0,S=[];for(let E=0;E<8;E++){let w=c[l(v+(E&1),g+(E>>1&1),f+(E>>2))];S.push(w),w<0&&(m|=1<<E)}if(!(m===0||m===255)){for(let E=0;E<8;E++)for(let w of[1,2,4]){if(E&w)continue;let A=E|w,M=S[E],b=S[A];if(M<0==b<0)continue;let C=M/(M-b);x+=(E&1)+(w===1?C:0),_+=(E>>1&1)+(w===2?C:0),y+=(E>>2)+(w===4?C:0),p++}h[l(v,g,f)]=u.length/3,u.push(t[0]+(v+x/p)*n,t[1]+(g+_/p)*n,t[2]+(f+y/p)*n)}}for(let f=1;f<a-1;f++)for(let g=1;g<o-1;g++)for(let v=1;v<r-1;v++){let m=c[l(v,g,f)]<0,p=(x,_,y,S,E)=>{let w=h[x],A=h[_],M=h[y],b=h[S];w<0||A<0||M<0||b<0||(E?d.push(w,A,M,w,M,b):d.push(w,M,A,w,b,M))};m!==c[l(v+1,g,f)]<0&&p(l(v,g-1,f-1),l(v,g,f-1),l(v,g,f),l(v,g-1,f),m),m!==c[l(v,g+1,f)]<0&&p(l(v-1,g,f-1),l(v-1,g,f),l(v,g,f),l(v,g,f-1),m),m!==c[l(v,g,f+1)]<0&&p(l(v-1,g-1,f),l(v,g-1,f),l(v,g,f),l(v-1,g,f),m)}return{P:u,I:d}}function Cf(i=.036){let{P:t,I:e}=ix(Zi,[-.95,.1,-.9],[2.1,2.62,1.98],i),n=new Float32Array(t.length),s=.004,r=t.length/3,o=new Float32Array(r*4),a=new Float32Array(r*4),c=new Float32Array(r);for(let u=0;u<r;u++){let d=t[u*3],f=t[u*3+1],g=t[u*3+2],v,m,p;for(let A=0;A<3;A++){let M=Zi(d,f,g);v=Zi(d+s,f,g)-Zi(d-s,f,g),m=Zi(d,f+s,g)-Zi(d,f-s,g),p=Zi(d,f,g+s)-Zi(d,f,g-s);let b=Es(v,m,p)||1;v/=b,m/=b,p/=b,A<2&&(d-=v*M*.8,f-=m*M*.8,g-=p*M*.8)}t[u*3]=d,t[u*3+1]=f,t[u*3+2]=g,n[u*3]=v,n[u*3+1]=m,n[u*3+2]=p;let x=new Array(gr).fill(9);if(x[0]=Sf(d,f,g),x[1]=mh(d,f,g)+wi(0,(1.02-f)*.6),f>1.55&&(x[d<0?2:3]=Ef(d,f,g)+wi(0,(1.95-f)*.5)),f<1.2&&(x[d<0?4:5]=wf(d,f,g)),g>.2)for(let A=0;A<Tf;A++)x[6+A]=Af(d,f,g,A);let _=x.map((A,M)=>[Math.exp(-wi(A,0)*(M>5?22:26))*(M>5&&x[M]>.2?.01:1),M]).sort((A,M)=>M[0]-A[0]).slice(0,4),y=_.reduce((A,M)=>A+M[0],0);_.forEach(([A,M],b)=>{o[u*4+b]=M,a[u*4+b]=A/y});let S=wi(0,1-Es(d/.46,(f-1.36)/.38,(g+.55)/.34)),E=Ki(...x.slice(6)),w=.062;x[1]<.05&&(w=.058+.05*Ki(1,wi(0,(mr(d)-.42)*5))*(f<1.42?1:0)),f<1.1&&f>.6&&g<-.1&&mr(d)<.34&&(w=.085),E<.06&&(w=.1),f>1.95&&x[1]>.06&&(w=.03),w*=1-.72*Ki(1,S*1.9),(x[4]<.04||x[5]<.04)&&(w=.038),c[u]=w}let l=new ie,h=(u,d)=>new Zt(u instanceof Float32Array?u:new Float32Array(u),d);return l.setAttribute("position",h(t,3)),l.setAttribute("normal",h(n,3)),l.setAttribute("aBI",h(o,4)),l.setAttribute("aBW",h(a,4)),l.setAttribute("aLen",h(c,1)),l.setIndex(e),l}var gh=18,sx=`attribute vec4 aBI,aBW;uniform mat4 uB[${gr}];mat4 skin(){return uB[int(aBI.x+.5)]*aBW.x+uB[int(aBI.y+.5)]*aBW.y+uB[int(aBI.z+.5)]*aBW.z+uB[int(aBI.w+.5)]*aBW.w;}`,rx=`${Be}${sx}attribute float aLen,aS;varying vec3 vW,vN,vR,vRN;varying float vS,vL;uniform float uWind;
void main(){float s=aS/${(gh-1).toFixed(1)};vS=s;vL=aLen;vR=position;vRN=normal;mat4 K=modelMatrix*skin();vec3 n=normalize(mat3(K)*normal);vec4 w=K*vec4(position,1.);
 vec3 back=normalize(mat3(modelMatrix)*vec3(.0,-.35,1.));vec3 fl=back-n*dot(back,n);float rip=sin(dot(position,vec3(9.,13.,7.))-uTime*17.)*.5+.5;w.xyz+=n*aLen*s*(1.-.25*s*s)+fl*aLen*s*s*(.55+.45*uWind*(.6+.8*rip));vW=w.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*w;}`,ox=`
// calico: white, orange and near-black patches painted in the cat's own space
vec3 coat(vec3 p,out float dark){float wb=fb3(p*3.2,3)-.5,w2=fb3(p*9.+4.,2)-.5;vec3 q=p+vec3(wb,fb3(p*3.2+9.,3)-.5,wb)*.26+w2*.06;vec3 white=vec3(.985,.93,.82),org=vec3(.90,.36,.055),blk=vec3(.070,.046,.062);vec3 c=white;dark=0.;
 float e=.020;float o=0.,k=0.;
 o=max(o,smoothstep(e,-e,length((q-vec3(.50,1.80,.22))/vec3(.50,.58,.62))*.5-.5));          // right half of the crown, right ear
 o=max(o,smoothstep(e,-e,length((q-vec3(.48,2.2,.05))/vec3(.42,.5,.4))*.4-.4));
 k=max(k,smoothstep(e,-e,length((q-vec3(-.52,1.80,.26))/vec3(.47,.55,.58))*.5-.5));         // left half, left ear
 k=max(k,smoothstep(e,-e,length((q-vec3(-.50,2.25,.05))/vec3(.40,.5,.4))*.4-.4));
 k=max(k,smoothstep(e,-e,length((q-vec3(.18,1.30,.60))/vec3(.21,.20,.3))*.2-.2));
 o=max(o,smoothstep(e,-e,length((q-vec3(-.20,.72,.46))/vec3(.32,.34,.34))*.3-.3));k=max(k,smoothstep(e,-e,length((q-vec3(.34,.46,.32))/vec3(.30,.32,.3))*.3-.3));
 o=max(o,smoothstep(e,-e,length((q-vec3(-.50,.66,-.26))/vec3(.2,.17,.17))*.2-.2));
 if(p.z>.36&&p.x>.22&&p.y<1.75&&(p.x>.75||(p.z>.62&&p.y<1.1))){float t=p.z*.55+p.y*.80+p.x*.5+w2*.25;float b=sin(t*8.6);c=org;o=0.;k=smoothstep(-.15,.15,b-.25);k=max(k,smoothstep(.76,.82,p.y+w2*.2));}
 float tb=smoothstep(.1,.5,sin(q.y*26.+sin(q.x*7.)*1.6));org*=1.-.20*tb;c=mix(c,org,o);c=mix(c,blk,k);dark=k;return c;}
`,ax=`${Yt}${ox}varying vec3 vW,vN,vR,vRN;varying float vS,vL;uniform float uWet;
void main(){vec3 V=normalize(uCam-vW),n=normalize(vN);float d=length(uCam-vW);
 // strands: cells in rest space that thin out toward the tip; neighbours share a lean so the coat breaks into small locks
 vec3 g=vR*112.+vRN*vS*vL*-92.;vec3 i=floor(g),f=fract(g)-.5;vec3 h=h33(i);float clump=fb3(vR*15.,2);float len=.42+.58*h.x*(.6+.8*clump);float r=length(f+(h-.5)*.5);float w=mix(.78,.16,pow(vS/max(len,.05),1.2));if(vS>.02&&(vS>len||r>w))discard;
 float dk;vec3 c=coat(vR,dk);float inner=smoothstep(.02,-.10,vRN.z+.35)*smoothstep(1.90,1.98,vR.y)*smoothstep(.30,.16,abs(abs(vR.x)-.40-.24*clamp((vR.y-1.8)/.72,0.,1.)))*step(vR.z,.06);c=mix(c,vec3(1.,.50,.40),inner*.95);
 {vec3 k=vRN.z<0.?vec3(abs(vR.x)-.455,vR.y-1.255,0.):vec3(1.);c=mix(c,vec3(1.,.47,.44),.42*smoothstep(.17,.03,length(k.xy*vec2(.8,1.1))));}float pad=0.;c*=.94+.13*h.y*mix(1.,.5,dk);c=mix(c,c*c*1.1,.30*(1.-vS)*(1.-dk));
 float root=mix(.66,1.03,smoothstep(0.,.75,vS))*(.90+.20*clump);c*=root;
 float vis=sunVis(vW,n);float under=smoothstep(-.9,.2,n.y);vec3 sn=normalize(n+uSun*.22);vec3 o=paint(c,sn,vis,mix(.55,1.,under)*1.12);o+=c*vec3(.11,.075,.035);
 float rim=pow(1.-max(dot(n,V),0.),2.2);float back=smoothstep(-.35,.6,dot(n,uSun));o+=uSunCol*rim*back*vis*(.46*c+.16)*smoothstep(.2,1.,vS);o+=vec3(.35,.55,.95)*rim*(1.-back)*.16*(c+.22);
 o=mix(o,o*vec3(.72,.78,.86),uWet*.5);gl_FragColor=vec4(air(o,vW),1.);}`,cx=`${Yt}varying vec3 vW,vN,vL;uniform vec2 uLook;uniform float uPup;
void main(){vec3 n=normalize(vN),V=normalize(uCam-vW),l=normalize(vL);vec2 p=l.xy/max(-l.z,.12);p-=uLook*.42;float r=length(p*vec2(1.,.96));float an=atan(p.y,p.x);
 vec3 iris=mix(vec3(.98,.72,.14),vec3(.35,.68,.16),smoothstep(.22,.62,r+.05*sin(an*23.)+.03*sin(an*41.)));iris=mix(iris,vec3(.10,.20,.06),smoothstep(.60,.80,r));iris*=.70+.7*smoothstep(.5,-.6,p.y);
 float pu=length(p*vec2(1./max(uPup,.2),1.)*vec2(1.,.92));vec3 c=mix(iris,vec3(.018,.012,.022),smoothstep(.45,.40,pu));c=mix(c,vec3(.07,.045,.06),smoothstep(.74,.84,r));
 float vis=sunVis(vW,n);vec3 o=c*(uFill*.85+uSunCol*.62*(.35+.65*vis));vec3 R=reflect(-V,n);o+=skyGrad(vec3(R.x,abs(R.y),R.z))*(.05+.5*pow(1.-max(dot(n,V),0.),4.));
 vec2 q=l.xy/max(-l.z,.12);float hi=smoothstep(.20,.15,length((q-vec2(-.26,.34))*vec2(1.,1.1)))+.75*smoothstep(.10,.06,length(q-vec2(.26,-.26)));o=mix(o,vec3(1.5,1.46,1.4),clamp(hi,0.,1.));gl_FragColor=vec4(air(o,vW),1.);}`,lx="varying vec3 vW,vN,vL;void main(){vL=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}",hx=`${Yt}varying vec3 vW,vN,vC,vP;varying vec2 vM,vU;void main(){vec3 n=normalize(vN),V=normalize(uCam-vW);if(dot(n,V)<0.)n=-n;int m=int(vM.x+.5);vec3 c=vC;float gl=.2;if(m==4){c*=.78+.44*texture(tN,vP.xy*1.2+vP.z).g;gl=.35;}if(m==5)gl=1.;if(m==7){gl=.9;}if(m==8){gl=1.;c=mix(c,vec3(.95,.97,1.),smoothstep(.03,0.,abs(fract((vP.x+vP.y)*2.6)-.5)-.10)*.55);}
 float vis=sunVis(vW,n);vec3 o=paint(c,n,vis,vM.y);vec3 H=normalize(V+uSun);float sp=pow(max(dot(n,H),0.),mix(14.,70.,gl));o+=uSunCol*vis*smoothstep(.25,.8,sp)*.7*gl;vec3 R=reflect(-V,n);o+=skyGrad(vec3(R.x,abs(R.y),R.z))*(m==5?c*.35:vec3(.05))*gl;float rim=pow(1.-max(dot(n,V),0.),3.);o+=uSunCol*rim*smoothstep(-.2,.5,dot(n,uSun))*vis*(c*.3+.05);gl_FragColor=vec4(air(o,vW),1.);}`,ux=(i,t,e=.03)=>{let n=Math.sin(i),s=-Math.cos(i),r=.2;for(let o=0;o<40;o++)r+=Math.max(.002,-Rf(n*r,t,s*r))*.8;return Z(n*(r+e),t,s*(r+e))},fx=[[-.268,1.425,-.412],[.268,1.425,-.412]],Ma=class{constructor(){let t=this.group=new Ie,e=Cf();this.base=e;let n=new De;for(let d in e.attributes)n.setAttribute(d,e.attributes[d]);n.setIndex(e.index),n.setAttribute("aS",new rn(new Float32Array([...Array(gh).keys()]),1)),n.instanceCount=gh,this.bones=Array.from({length:gr},()=>new Ft),this.u=Vt({uB:{value:this.bones},uWind:{value:.6},uWet:{value:0}}),this.fur=new pt(n,new yt({vertexShader:rx,fragmentShader:ax,uniforms:this.u})),this.fur.frustumCulled=!1,t.add(this.fur);let s=this.head=new Ie;s.matrixAutoUpdate=!1,t.add(s);let r=this.hg=new Ie;s.add(r),this.eu=Vt({uLook:{value:new Nt},uPup:{value:.8}});let o=new yt({vertexShader:lx,fragmentShader:cx,uniforms:this.eu}),a=this.gear=new yt({vertexShader:Yr,fragmentShader:hx,uniforms:Vt(),side:Ut});this.lids=[];for(let[d,f]of fx.entries()){let g=d?1:-1,v=new Ie;v.position.set(...f),v.rotation.set(.04,-g*.26,0),r.add(v);let m=new pt(new fr(.236,36,28),o);m.scale.set(1,1.04,.86),v.add(m);for(let p of[1,-1]){let x=new kt;x.surf((y,S)=>{let E=(y-.5)*Math.PI*1.06,w=S*1.5;return Z(Math.sin(E)*Math.cos(w)*.249,Math.sin(w)*.257*p,-Math.cos(E)*Math.cos(w)*.217)},20,8,p>0?"#f3dcc6":"#fff0de",4,{flip:p>0}),p>0&&x.tube(Array.from({length:13},(y,S)=>{let E=(S/12-.5)*2.7;return[Math.sin(E)*.256,.006,-Math.cos(E)*.224]}),y=>.004+.0075*Math.sin(y*3.14),"#5a3a40",4,6,24);let _=new pt(x.geo(),a);v.add(_),this.lids.push([_,p])}}let c=new kt;c.surf((d,f)=>{let g=d*6.2832,v=Math.sin(f*Math.PI),m=Math.cos(f*Math.PI);return Z(Math.cos(g)*v*.062*(1+.45*m),1.318+m*.038,-.7+Math.sin(g)*v*.036-.01*m)},16,10,"#f0776f",7,{close:!0,flip:!0}),c.tube([[0,1.29,-.722],[0,1.258,-.73],[0,1.228,-.724]],.0095,"#7a3438",4,6,6);for(let d of[1,-1]){c.tube([[0,1.23,-.724],[d*.045,1.196,-.722],[d*.105,1.194,-.722],[d*.16,1.228,-.712],[d*.192,1.272,-.69]],f=>.0125*(1-.55*f),"#7a3438",4,6,16);for(let[f,g]of[[.125,1.262],[.165,1.3],[.1,1.305]])c.ball(.0075,d*f,g,-.722+.12*(f-.1),"#b98a78",4,6)}c.surf((d,f)=>{let g=Math.PI+d*Math.PI,v=f;return Z(Math.cos(g)*.058*v,1.2+Math.sin(g)*.04*v,-.712-.006*(1-f))},12,3,"#e0605c",7);for(let d of[1,-1])c.push(d*.212,1.795,-.535,-d*.36,.62,0,.7),c.surf((f,g)=>{let v=f*6.2832,m=g*6.2832,p=.272+.04*Math.cos(m);return Z(Math.cos(v)*p,Math.sin(v)*p*1.02,-.1+.062*Math.sin(m))},34,10,"#e2a844",5,{close:!0}),c.surf((f,g)=>{let v=f*6.2832,m=g*6.2832,p=.292+.052*Math.cos(m);return Z(Math.cos(v)*p,Math.sin(v)*p*1.02,-.015+.075*Math.sin(m))},34,10,"#7c3f22",4,{close:!0}),c.surf((f,g)=>{let v=f*6.2832,m=g*.262;return Z(Math.cos(v)*m,Math.sin(v)*m,-.085-.1*(1-g*g))},26,6,"#5f9fb0",8,{close:!0}),c.pop();c.tube([[-.06,1.8,-.66],[0,1.83,-.67],[.06,1.8,-.66]],.024,"#e2a844",5,8,8);let l=[];for(let d=0;d<=60;d++){let f=.7+d/60*4.8832,g=1.755-.235*Math.sin(d/60*Math.PI)**.8;l.push(ux(f,g,.06))}let h=new Xi(l);c.surf((d,f)=>{let g=h.getPoint(d),v=Z(g.x,0,g.z).normalize();return g.y+=(f-.5)*.125,g.addScaledVector(v,.012*Math.sin(f*Math.PI)),g},70,6,"#7c3f22",4);for(let d of[.46]){let f=h.getPoint(d),g=Z(f.x,0,f.z).normalize();c.push(f.x+g.x*.02,f.y,f.z+g.z*.02,Math.atan2(g.x,g.z)),c.box(.15,.15,.03,0,-.075,0,"#e2a844",5,.02),c.pop()}for(let d of[1,-1])for(let f=0;f<4;f++)c.tube([[d*.17,1.255-f*.028,-.64],[d*.52,1.295-f*.075,-.62],[d*.9,1.24-f*.13,-.44]],g=>.006*(1-.85*g),"#fffaf0",4,4,10);let u=new pt(c.geo(),a);u.frustumCulled=!1,r.add(u),this.s={yaw:0,pitch:0,roll:0,ear:0,blink:0},this.e=new sn,this.q=new fn,this.t=new Ft,this.tb=1.5}bone(t,e,n,s,r){let[o,a,c]=bf[t],l=this.bones[t];l.makeRotationFromEuler(this.e.set(e,n,s,"YXZ")),l.setPosition(o,a,c),this.t.makeTranslation(-o,-a,-c),l.multiply(this.t),r!=null&&l.premultiply(this.bones[r])}pose(t,e){let n=Math.sin,s=.012*n(t*2.3);this.bone(0,e.lean*0+.1*e.duck+s,e.yaw*.1+dx(Math.abs(e.yaw)-.8)*Math.sign(e.yaw)*.7,-e.roll*.22),this.bones[0].premultiply(this.t.makeTranslation(e.roll*.05,-.3*e.duck,-.05*e.duck));let r=h=>Math.max(0,n(t*.9+h)*12-11)*n(t*38);this.bone(1,e.pitch-.25*e.duck,e.yaw*.92,e.headRoll,0);let o=e.ear;this.bone(2,o*.62+.1*r(0)+.03*n(t*23)*o,-.2*o,.16*o,1),this.bone(3,o*.62+.1*r(2)+.03*n(t*25+1)*o,.2*o,-.16*o,1);let a=e.hold;this.bone(4,-.02*n(t*3),0,0,0),this.bone(5,-1.45*a,.3*a,.5*a,0);for(let h=0;h<6;h++)this.bone(6+h,.05*n(t*2.1-h*.7)+.05*n(t*7.3-h),.1*e.tail+.06*n(t*1.7-h*.6),.05*n(t*2.7-h*.5)-.06*e.tail,h?5+h:0);this.head.matrix.copy(this.bones[1]),this.head.matrixWorldNeedsUpdate=!0,this.tb-=e.dt,this.tb<-.16&&(this.tb=1.6+2.2*Math.abs(n(t*7.7)));let c=this.tb<0?Math.sin(Math.min(1,-this.tb/.16)*Math.PI):0,l=Math.max(c,e.squint);for(let[h,u]of this.lids)h.rotation.x=u>0?Pf(1,-.04,l):Pf(-1.2,-.1,l);this.eu.uLook.value.set(e.ex,e.ey),this.eu.uPup.value=.62+.5*e.joy,this.u.uWind.value=e.wind,this.u.uWet.value=e.wet}},dx=i=>Math.max(0,i),Pf=(i,t,e)=>i+(t-i)*e;var _n=24,Un=6,px=[{len:3.7,at:Z(-.3,1.02,.28),w:.46,side:-.95},{len:2.5,at:Z(-.2,.98,.34),w:.4,side:-.7}],mx=`${Yt}varying vec3 vW,vN,vC,vP;varying vec2 vM,vU;void main(){vec3 n=normalize(vN),V=normalize(uCam-vW);if(dot(n,V)<0.)n=-n;vec3 c=vec3(.74,.035,.028);float y=vU.y;float s=smoothstep(.02,.0,abs(abs(y-.86)-.035)-.015);c=mix(c,vec3(.95,.82,.58),s);float kn=.5+.5*sin(vU.x*70.+sin(vU.y*160.)*.8);c*=.86+.18*kn;c*=.90+.22*texture(tBrush,vU*vec2(.3,.9)).r;if(y>.94&&fract(vU.x*9.)<.42)discard;
 float vis=sunVis(vW,n);vec3 o=paint(c,n,vis,vM.y);float tr=pow(max(dot(-V,uSun),0.),2.)*.5+.5*max(dot(-n,uSun),0.);o+=c*vec3(1.6,.7,.5)*tr*vis*.55;float rim=pow(1.-max(dot(n,V),0.),3.);o+=uSunCol*rim*vis*.10;gl_FragColor=vec4(air(o,vW),1.);}`,ba=class{constructor(t){this.g=new Ie;let e=new yt({vertexShader:Yr,fragmentShader:mx,uniforms:Vt(),side:Ut}),n=new kt;for(let r=0;r<3;r++)n.surf((o,a)=>{let c=o*6.2832,l=a*6.2832,h=.455+.035*Math.sin(c*2+r*2),u=.115+.018*Math.sin(c*5+r*1.7);return Z(Math.sin(c)*(h+Math.cos(l)*u),.9+r*.066-.05*Math.cos(c)*(r-1)+Math.sin(l)*u*.72+.025*Math.sin(c*3+r),.02-Math.cos(c)*(h*.92+Math.cos(l)*u))},40,10,"#c02a22",0,{close:!0,uv:(o,a)=>[a*.5+r*.3,o*.6]});n.ball(.16,-.24,1.02,.34,"#c02a22",0,14,.8,1.1,.8);let s=new pt(n.geo(),e);s.frustumCulled=!1,this.g.add(s),this.wrap=s,this.ends=px.map(r=>{let o=new ie,a=_n*Un,c=new Float32Array(a*3),l=new Float32Array(a*3),h=new Float32Array(a*3).fill(.5),u=new Float32Array(a*2).fill(1),d=new Float32Array(a*2),f=[];for(let m=0;m<_n;m++)for(let p=0;p<Un;p++)if(d[(m*Un+p)*2]=p/(Un-1),d[(m*Un+p)*2+1]=m/(_n-1),m&&p){let x=(m-1)*Un+p-1;f.push(x,x+1,x+Un,x+1,x+Un+1,x+Un)}for(let[m,p,x]of[["position",c,3],["normal",l,3],["color",h,3],["aM",u,2],["uv",d,2]])o.setAttribute(m,new Zt(p,x));o.setIndex(f);let g=new pt(o,e);g.frustumCulled=!1,this.g.add(g);let v=Array.from({length:_n},(m,p)=>r.at.clone().add(Z(r.side*p*.05,.02*p,p*r.len/(_n-1))));return{...r,g:o,m:g,p:v,q:v.map(m=>m.clone()),seg:r.len/(_n-1)}}),this.t=0,this.a=Z(),this.acc=0}step(t,e,n,s){n=Math.max(-9,Math.min(5,n)),s=Math.max(-9,Math.min(5,s)),this.acc=Math.min(this.acc+t,.05);let r=1/120,o=Z();for(;this.acc>=r;){this.acc-=r,this.t+=r;let a=this.t;for(let[c,l]of this.ends.entries()){for(let h=1;h<_n;h++){let u=l.p[h],d=l.q[h],f=h/(_n-1);o.subVectors(u,d).multiplyScalar(.972),d.copy(u);let g=a*(8.5+c)-f*8.5+c*2;u.add(o),u.x+=r*r*(e*(l.side*.58+.6*Math.sin(g)*(.25+f)+.26*Math.sin(g*2.3+1))+n),u.y+=r*r*(e*(.16+.44*Math.sin(g*.83+1.3)*(.2+f))-5+s),u.z+=r*r*e*(1+.2*Math.sin(g*1.7))}for(let h=0;h<7;h++){l.p[0].copy(l.at);for(let u=1;u<_n;u++){let d=l.p[u-1],f=l.p[u];o.subVectors(f,d);let g=o.length()||1e-5,v=(g-l.seg)/g;u===1?f.addScaledVector(o,-v):(d.addScaledVector(o,v*.5),f.addScaledVector(o,-v*.5))}for(let u=1;u<_n;u++){let d=l.p[u],f=u/(_n-1),g=d.x,v=d.y,m=d.z,p=l.at.y+.1-.3*f+(u>3?0:.05),x=-.34-.34*f-.1*c;d.y>p&&(d.y+=(p-d.y)*.6),d.x>x&&(d.x+=(x-d.x)*.35);let _=l.at.z+f*l.len*.5;d.z<_&&(d.z+=(_-d.z)*.5);let y=d.x,S=d.y-1.47,E=d.z-.02,w=Math.hypot(y,S,E);if(u>2&&w<.98){let M=(.98-w)/w*.7;d.x+=y*M,d.y+=S*M*.5,d.z+=E*M}d.z<1.6&&d.y<.86&&Math.abs(d.x)<.55&&(d.y+=(.86-d.y)*.4);let A=l.q[u];A.x+=d.x-g,A.y+=d.y-v,A.z+=d.z-m}}}}for(let[a,c]of this.ends.entries()){let l=c.g.attributes.position.array,h=c.g.attributes.normal.array,u=Z(),d=Z(),f=Z(),g=Z();for(let v=0;v<_n;v++){u.subVectors(c.p[Math.min(_n-1,v+1)],c.p[Math.max(0,v-1)]).normalize();let m=v/(_n-1),p=.5+.9*Math.sin(this.t*4.1-m*4.6+a*2)*m+(a?.5:-.3);d.set(Math.cos(p),Math.sin(p),0).addScaledVector(u,-u.x*Math.cos(p)-u.y*Math.sin(p)).normalize(),f.crossVectors(d,u);for(let x=0;x<Un;x++){let _=x/(Un-1)-.5,y=c.w*(.55+.45*Math.min(1,m*4)),S=.05*Math.sin(_*9+m*9-this.t*11)*(.4+m),E=.05*9/y*Math.cos(_*9+m*9-this.t*11)*(.4+m);g.copy(c.p[v]).addScaledVector(d,_*y).addScaledVector(f,S);let w=(v*Un+x)*3;l[w]=g.x,l[w+1]=g.y,l[w+2]=g.z,g.copy(f).addScaledVector(d,-E).normalize(),h[w]=g.x,h[w+1]=g.y,h[w+2]=g.z}}c.g.attributes.position.needsUpdate=c.g.attributes.normal.needsUpdate=!0}}};var le={x:125,z:-278,y:26},mn=2.2,Ti=-4,Ji=34,If=12.75,gx=9,vx=.49,ji=[[-5,58,123.2,878],[-4,57,123.2,862],[-3,53,123.3,843],[-2,48,125,815],[-1,41,130,783],[0,34,134.5,746],[1,22,135.5,708],[2,6,137.5,668],[3,-2,143,626],[4,0,142,582],[5,-7,119,545],[6,-13,76,508],[7,-12,34,462],[7.6,-6,21.5,427],[8.1,2,17.6,402],[9,12,14.4,368],[9.6,15,11.8,340],[10.1,15,9.6,320],[10.5,14,7.95,303],[11,13,7.92,282],[11.45,12,8.15,262],[11.9,10,6.6,240]];for(let i=12.25;i<=16.8;i+=.25){let t=(i-12.2)/4.7,e=it(12.1,12.9,i)*(1-it(16.2,17.2,i));ji.push([i,6+24*Math.sin(Math.PI*t*.92)-44*t+10.5*e*Math.sin((i-12.25)/2.15*Math.PI*2),4+1.1*Math.sin((i-12.2)*2.6)+(i>16.4?1.2:0),224-212*t])}ji.push([17.1,-40,9,1],[17.6,-43,13,-22],[18.2,-43,15.5,-49],[19,-37,15.2,-86],[19.5,-30,15.1,-109],[19.95,-25,15.9,-129],[20.4,-23,15.6,-149],[21,-23,15.4,-175],[21.5,-18,16,-197],[21.95,-4,16.6,-215],[22.4,15,16.6,-225],[23,41,17.2,-230],[23.6,68,18.6,-231]);for(let i=0;i<=10;i++){let t=i/10,e=24.35+t*4.95,n=(-22+332*t)*Math.PI/180,s=Rt(52,50,t);ji.push([e,le.x+s*Math.sin(n),Rt(22,98,t*t*(3-2*t)*.45+t*.55),le.z+s*Math.cos(n)])}ji.push([30,126,102,-214],[31,168,102,-190],[32,210,101,-176],[33,254,101,-168],[34,298,102,-164],[35,342,103,-162],[36,386,105,-162]);function yh(i,t){let e=i.length,n=new Float64Array(e),s=new Float64Array(e),r=new Float64Array(e),o=new Float64Array(e);for(let a=1;a<e-1;a++){let c=i[a]-i[a-1],l=i[a+1]-i[a],h=2*(c+l)-c*r[a-1];s[a]=c,r[a]=l/h,o[a]=(6*((t[a+1]-t[a])/l-(t[a]-t[a-1])/c)-c*o[a-1])/h}for(let a=e-2;a>0;a--)n[a]=o[a]-r[a]*n[a+1];return(a,c=0)=>{let l=0,h=e-2;for(;l<h;){let g=l+h+1>>1;i[g]<=a?l=g:h=g-1}let u=i[l+1]-i[l],d=(i[l+1]-a)/u,f=(a-i[l])/u;return c===0?d*t[l]+f*t[l+1]+((d**3-d)*n[l]+(f**3-f)*n[l+1])*u*u/6:c===1?(t[l+1]-t[l])/u+(-(3*d*d-1)*n[l]+(3*f*f-1)*n[l+1])*u/6:d*n[l]+f*n[l+1]}}var _h=ji.map(i=>i[0]),vr=yh(_h,ji.map(i=>i[1])),Mh=yh(_h,ji.map(i=>i[2])),xr=yh(_h,ji.map(i=>i[3])),Le=(i,t=new L)=>t.set(vr(i),Mh(i),xr(i)),ws=(i,t=new L)=>t.set(vr(i,1),Mh(i,1),xr(i,1)),ke=i=>t=>{if(t<=i[0][0])return i[0][1];for(let e=1;e<i.length;e++)if(t<i[e][0])return Rt(i[e-1][1],i[e][1],it(i[e-1][0],i[e][0],t));return i[i.length-1][1]},xx=i=>{let t=vr(i,1),e=xr(i,1),n=vr(i,2),s=xr(i,2),r=Math.hypot(t,e)||1;return(n*e-s*t)/r},vh=new Float32Array(1e3);for(let i=0;i<1e3;i++){let t=Ti+i/25,e=0,n=0;for(let s=-5;s<=5;s++){let r=Math.exp(-s*s/9);e+=r*xx(Tt(t+.1+s*.05,Ti,Ji+1.5)),n+=r}vh[i]=Math.atan(e/n/42)*.98}var Zr=i=>{let t=Tt((i-Ti)*25,0,998),e=Math.floor(t);return Rt(vh[e],vh[e+1],t-e)*(1+.3*Math.exp(-(((i-21.8)/.7)**2)))*(1-.62*Math.exp(-(((i-17.05)/.26)**2)))*(1-.52*it(24.4,25.2,i)*it(29.4,28.6,i))},gn=i=>Math.atan2(-vr(i,1),-xr(i,1)),Ts=i=>Math.atan2(Mh(i,1),Math.hypot(vr(i,1),xr(i,1))),Qi=Array.from({length:gx},(i,t)=>{let e=If+t*vx,n=Le(e);return{u:e,x:n.x,z:n.z,y:n.y,yaw:gn(e)}}),si=(()=>{let i=Le(8.1);return{x:i.x,y:17.2,z:i.z,yaw:gn(8.1),r:9.5}})(),ri=[];for(let i=17.05;i<=23.65;i+=.1){let t=Le(i),e=gn(i);ri.push({u:i,x:t.x,z:t.z,y:t.y,yaw:e})}var As=(()=>{let t=Le(19.95);return{x:t.x,z:t.z,yaw:gn(19.95)}})(),$r=[];for(let i=Ti-.9;i<=Ji+1;i+=.05){let t=Le(Math.max(i,Ti-.9));$r.push([t.x,t.y,t.z,i])}var xh=new Map,Sa=40;$r.forEach((i,t)=>{let e=`${Math.floor(i[0]/Sa)},${Math.floor(i[2]/Sa)}`;(xh.get(e)||xh.set(e,[]).get(e)).push(t)});function Ue(i,t,e=null){let n=1e9,s=0,r=Math.floor(i/Sa),o=Math.floor(t/Sa);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)for(let l of xh.get(`${a},${c}`)||[]){let h=$r[l],u=e==null?Math.hypot(h[0]-i,h[2]-t):Math.hypot(h[0]-i,h[1]-e,h[2]-t);u<n&&(n=u,s=l)}return{d:n,u:$r[s][3],y:$r[s][1]}}var yx=ke([[0,0],[.7,.5],[1.4,-.45],[2.6,-.1],[3.4,.35],[4.2,0],[5.3,.75],[6.3,.7],[7.2,0],[8.6,-.5],[9.3,.4],[10.2,-.65],[11,.65],[11.8,0],[13,.35],[14,-.35],[15,.35],[16,-.3],[16.6,.1],[17.1,1.1],[17.7,.85],[18.5,.8],[18.9,.1],[19.4,-.4],[20.4,.7],[21.1,-.3],[22.1,-.5],[23,.6],[23.8,.2],[25,.6],[25.7,.2],[26.3,.3],[26.9,1.1],[27.9,1],[28.5,.15],[29.1,.2],[29.6,.45],[30.2,-.05],[30.7,-.7],[31.1,-1.15],[32.9,-1.32],[33.5,-.15],[34,0]]),_x=ke([[0,0],[5,.1],[6,0],[10,.12],[11,-.12],[18,.14],[19,-.12],[25,.1],[30.5,0],[31.2,.2],[32.4,.16],[33,0]]),Mx=ke([[0,0],[3,.05],[4.4,-.14],[6.5,-.1],[8,0],[10.5,-.16],[12,0],[17.5,.12],[19,0],[25,.28],[28,.2],[30,0],[34,0]]),bh=ke([[7.6,0],[7.95,1],[8.2,1],[8.6,0],[13.9,0],[14.15,.5],[14.5,0],[16.5,0],[16.75,.6],[17.1,0],[17.9,0],[18.15,.6],[18.5,0]]),bx=ke([[4.1,0],[4.7,1],[7.1,1],[7.7,0],[29.2,0]]),Lf=ke([[11.7,0],[11.9,1],[12.35,1],[12.6,0]]),Sx=ke([[10.6,0],[11.4,1],[12.6,.5],[14,0]]),Ea=class{constructor(t){let e=this.group=new Ie,n=this.plane=new xa,s=this.cat=new Ma,r=this.scarf=new ba;this.rig=new Ie,e.add(this.rig),this.rig.add(n.group);let o=this.seat=new Ie;o.position.set(0,.3,.58),this.rig.add(o),o.add(s.group),this.sg=r.g,o.add(r.g),t.add(e),e.traverse(u=>{u.isMesh&&u.layers.mask===1&&u.layers.enable(1)});let a="void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",c=$i(a,{}),l=$i(`attribute vec4 aBI,aBW;uniform mat4 uB[${gr}];void main(){mat4 k=uB[int(aBI.x+.5)]*aBW.x+uB[int(aBI.y+.5)]*aBW.y+uB[int(aBI.z+.5)]*aBW.z+uB[int(aBI.w+.5)]*aBW.w;gl_Position=projectionMatrix*modelViewMatrix*(k*vec4(position,1.));}`,{uB:s.u.uB}),h=(u,d,f)=>{let g=new pt(d,f);g.frustumCulled=!1,g.layers.set(5),u.add(g)};n.group.traverse(u=>{u.isMesh&&u.material===n.mat&&!u.userData.c&&(u.userData.c=1,(this._l||=[]).push(u))});for(let u of this._l)h(u,u.geometry,c);h(s.group,s.base,l);for(let u of r.ends)h(r.g,u.g,c);this.inv=new Ft,this.shake=0,this.pv=null,this.tail=0,this.sh=new L}update(t,e){let n=zt.uTime.value,s=this.group,r=Math.sin,o=.075*r(n*2.9)+.04*r(n*5.3+1);s.position.copy(e.p),s.rotation.set(e.pitch,e.yaw,e.roll,"YXZ");let a=.01+.02*e.boost;this.rig.position.set(.03*r(n*2.2),o*(e.hover?.3:1),0),this.rig.rotation.set(.018*r(n*3.1)+a*.5*r(n*47),.012*r(n*1.9),.035*r(n*2.4)+a*r(n*53),"YXZ"),s.updateMatrixWorld(!0),this.inv.copy(s.matrixWorld).invert();let c=Tt(e.wind,0,1.4);this.tail+=(Tt(e.roll*1.3,-1,1)-this.tail)*(1-Math.exp(-t*5));let l=e.u,h=e.play?0:1,u=Lf(l)*r(n*34)*.55;this.plane.update(t,{roll:Tt(e.turn*1.2,-1,1),pitch:Tt(e.climb||0,-1,1),yaw:Tt(e.turn,-1,1),thr:e.thr??1});let d=e.play?it(31,32,l):0,f=Rt(yx(l)*(e.play?.75:1)*(1-e.boost*.7),-1.22+.25*r(n*.45),d)+(e.lookX||0)*(1-d),g=Math.max(bx(l)*h,e.boost>.4?1:0);this.hold=(this.hold||0)+(g-(this.hold||0))*(1-Math.exp(-t*9)),this.cat.pose(n,{dt:t,yaw:f+u,pitch:Mx(l)+.03*r(n*1.3),headRoll:_x(l)-e.roll*.42+u*.4,roll:Tt(e.roll,-1,1),lean:0,ear:Tt(.25+.6*c+.35*e.boost+bh(l)*.4,0,1.25)*(e.hover?.12:1),duck:bh(l),hold:this.hold,tail:this.tail+.25*r(n*1.1),ex:Tt(f*.5,-.5,.5)*.6,ey:.08*r(n*.8),joy:.45+.4*r(n*.6),squint:.1+.35*e.boost+.25*Lf(l)+h*Math.exp(-(((l-32.45)/.16)**10)),wind:c,wet:Sx(l)}),this.scarf.g.position.set(0,-.3*bh(l),0),t>0&&(e.v&&(this.pv&&(this.sh.subVectors(e.v,this.pv).divideScalar(Math.max(t,.004)),this.sh.applyQuaternion(s.quaternion.clone().invert())),(this.pv||=new L).copy(e.v)),this.scarf.step(t,Rt(6,40,c),Tt(-this.sh.x*.07,-9,3),Tt(-this.sh.y*.04,-4,2)))}};var Uf=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Df=(i,t,e)=>-Uf(-i,-t,e),Ex=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=Tt(((i-e[0])*s+(t-e[1])*r)/(s*s+r*r));return Math.hypot(i-e[0]-s*o,t-e[1]-r*o)},Ai=(i,t,e)=>{let n=1e9;for(let s=1;s<e.length;s++)n=Math.min(n,Ex(i,t,e[s-1],e[s]));return n},Nf=[[-250,20],[-185,-50],[-120,-104],[-70,-126],[-25,-129],[30,-132],[75,-160],[130,-186],[190,-190],[250,-225],[330,-300],[380,-420]],Jr=[[-26,470],[-30,440],[-34,410],[-46,380],[-62,340],[-70,300],[-66,262],[-60,225],[-58,205]],Ne={x:-22,z:488,r:30,y:13.4},Fe={x:-41,z:492,top:108,yaw:0},Sh=[[-240,640],[-170,560],[-110,510],[-70,496],[-40,492]],Eh=[ri.filter((i,t)=>t%3===0).map(i=>[i.x,i.z]),[[-43,-44],[-95,-40],[-150,-25]],[[-43,-44],[10,-36],[70,-22],[140,0]],[[-36,-88],[-90,-84],[-130,-60]],[[-36,-88],[30,-84],[90,-95],[150,-120]],[[-23,-170],[-80,-175],[-140,-160]],[[-15,-202],[-60,-232],[-110,-262]],[[41,-230],[40,-180],[60,-120],[70,-22]],[[90,-232],[98,-262]],[[60,880],[54,840],[40,780],[18,700],[-30,660],[-100,640]],[[150,-120],[240,-100],[330,-60]],[[130,250],[170,300],[190,360],[150,420]],[[-110,-262],[-170,-330],[-260,-380]]],Mn=(i,t)=>{let e=_e(i*.011+3,t*.011,3)*56-26,n=Math.hypot((i-4)/225,(t-106)/110);return(n-1)*112+e*it(.4,.9,n)-6*it(60,0,Math.hypot(i+40,t-2))},Rs=[[214,0],[224,2.2],[236,4.4],[250,6.6],[322,8.8],[352,11],[384,13.2],[420,17]],Nn=(i,t)=>{let e=t+(_e(i*.018,4.2,2)-.44)*34*it(8,50,Math.abs(i-12)),n=0;for(;n<Rs.length-2&&e>Rs[n+1][0];)n++;let s=(e-Rs[n][0])/(Rs[n+1][0]-Rs[n][0]),r=Rt(Rs[n][1],Rs[n+1][1],s),o=Math.abs(i-12);return r+=Math.max(0,o-22-12*_e(i*.02,t*.02,2))*.135+Math.max(0,o-90)*.1+(_e(i*.017+5,t*.017,2)-.44)*5.6*it(15,60,o),r},Ri=(i,t)=>{let e=it(0,14,t-221-10*(_e(i*.02,1,2)-.4))*it(0,12,388-t-26*_e(i*.025,7,2)*it(20,70,Math.abs(i-10))),n=i<12?it(-172,-150,i+20*_e(t*.03,2,2))*it(6,14,Ai(i,t,Jr)):it(208,184,i-20*_e(t*.03,2,2));return e*n};function Ci(i,t){let e=_e(i*.006+11,t*.006,4),n=_e(i*.022,t*.022+5,3),s=8+30*Math.sin(t*.005),r=205+60*(e-.4)+55*it(250,0,t)*it(-420,-200,t),o=Math.abs(i-s)-r,a=4.2+3*(n-.45)+it(-40,-330,t)*4,c=Math.max(0,o+14*(n-.5));a+=118*(1-Math.exp(-c*c/26e3))*(.62+.9*e)+c*.05;let l=Math.max(0,-(t+365)+50*(e-.5));a+=95*(1-Math.exp(-l*l/42e3))*(.5+e),a=Df(a,4+80*Math.exp(-(((i-300)/115)**2+((t+215)/120)**2))*(.78+.5*e),14);let h=Ri(i,t),u=Nn(i,t);t>190&&t<440&&(a=Rt(a,Uf(a,u+1.2,8),it(205,235,t)*it(430,385,t))),h>.3&&(a=Rt(a,u-2.8,it(.36,.8,h)));let d=600+16*(_e(i*.02,3,3)-.45)*2,f=it(-30,-44,i+9*(_e(t*.035,9,3)-.45))*it(440,466,t+.25*i+12*n),g=it(60,190,i+30*n),v=it(-64,0,t-d)**2.2;v=Math.max(v,f);let m=119+9*(e-.45)+2.2*(n-.45),p=m-Math.max(0,d+10-t)*.6+16*(n-.5),x=Rt(Math.min(a,60),m-f*6*it(590,500,t),Tt(v));if(x=Rt(x,Math.max(x,p),g),t>395&&(a=Rt(a,Math.max(x,Df(a,13.5,4)*(1-v)),it(395,440,t)+f>0?Math.max(it(395,470,t),f):0)),i<-44){let A=Ai(i,t,Sh);a=Rt(a,Math.min(a,106.5),it(16,7,A)*it(440,470,t))}let _=Math.hypot(i-Ne.x,(t-Ne.z)*.62)-Ne.r;f<.5&&t>400&&t<575&&(a=Rt(a,Math.min(a,Ne.y-3),it(8,-4,_)));let y=Ai(i,t,Jr);if(t>195&&t<480){let A=Rt(-1.5,Ne.y-2,it(215,450,t));a=Rt(a,Math.min(a,A),it(9,4,y))}let S=Mn(i,t);S<34&&t<232&&(a=S<0?Math.max(-7,S*.3):Math.min(a,Math.max(S*.2,a*it(0,34,S))+.02));let E=Math.max(1-Math.hypot(i+118,t-78)/22,1-Math.hypot(i-128,t-128)/27,1-Math.hypot(i-78,t-42)/14,1-Math.hypot(i+150,t-150)/13);if(E>-.5&&(a=Math.max(a,E*9+3*(n-.5))),t<30){let A=Ai(i,t,Nf);A<16&&(a=Rt(a,-2.4,it(7.6,6.2,A)))}let w=Math.hypot(i-le.x,t-le.z);return a=Rt(a,le.y,it(47,30,w+5*(n-.5))),a}var Cs=(i,t)=>{let e=1e9;return Eh.forEach((n,s)=>{e=Math.min(e,Ai(i,t,n)-(s===0?5.2:s<9?3.2:1.6))}),e},vn=(i,t)=>Ai(i,t,Nf),Ff=(i,t)=>Ai(i,t,Jr),Xn=(i,t)=>it(12,-14,Math.hypot((i-18)/1.28,t+122)-118)*it(6,-8,t),zf=i=>i>450?Ne.y:Rt(0,Ne.y,it(215,450,i)),ve=1024,wa=1800,Kr=-900;function Bf(){let i=new Float32Array(ve*ve*4),t=new Float32Array(ve*ve*4),e=new Float32Array(ve*ve),n=o=>Kr+(o+.5)/ve*wa;for(let o=0;o<ve;o++)for(let a=0;a<ve;a++)e[o*ve+a]=Ci(n(a),n(o));let s=wa/ve;for(let o=0;o<ve;o++)for(let a=0;a<ve;a++){let c=(o*ve+a)*4,l=n(a),h=n(o),u=e[o*ve+Math.max(0,a-1)],d=e[o*ve+Math.min(ve-1,a+1)],f=e[Math.max(0,o-1)*ve+a],g=e[Math.min(ve-1,o+1)*ve+a];i[c]=e[o*ve+a],i[c+1]=(u-d)/(2*s),i[c+2]=(f-g)/(2*s),i[c+3]=1;let v=l>-300&&l<420&&h>-440&&h<900;t[c]=v?Tt(Cs(l,h),-8,40):40,t[c+1]=h<260?Tt(Math.min(Mn(l,h),vn(l,h)-6.6),-60,60):60,t[c+2]=it(.5,.66,_e(l*.016+40,h*.016+9,4)),t[c+3]=Math.max(Xn(l,h)*it(50,46,0),0)}let r=o=>{let a=new ur(o,ve,ve,hn,Rn);return a.minFilter=a.magFilter=Re,a.needsUpdate=!0,a};return zt.tH.value=r(i),zt.tMask.value=r(t),zt.uHR.value.set(Kr,Kr,1/wa,1/wa),(o,a)=>{let c=Tt((o-Kr)/s-.5,0,ve-1.001),l=Tt((a-Kr)/s-.5,0,ve-1.001),h=Math.floor(c),u=Math.floor(l),d=c-h,f=l-u,g=u*ve+h;return Rt(Rt(e[g],e[g+1],d),Rt(e[g+ve],e[g+ve+1],d),f)}}function wx(i){let n=oe(8),s=[],r=(m,p,x,_,y=1)=>{let S=Math.round(50+x*5);for(let E=0;E<S;E++){let w=(n()*2-1)*(.35+.65*n()),A=Math.pow(1-w*w,.55)*(.55+.45*Math.sin(w*5+m)**2*.6+.25),M=Math.pow(n(),.8)*A,b=_*(.2+.2*n())*(1.05-.55*Math.abs(w))*(1-.35*M);s.push(m+w*x,p+M*_,(n()-.5)*_*.9*(1-M*.5),b*y,p)}};for(let[m,p,x,_]of[[-42,9,17,12],[-8,13,11,7],[22,8,15,10],[48,15,12,8],[78,7,16,9],[-75,12,20,14],[-108,8,15,10],[-140,11,22,15],[-172,8,14,9],[108,10,18,12],[140,9,20,13],[165,15,12,7],[5,27,8,4],[-60,31,10,4.5],[60,33,9,4],[-20,5,14,5],[38,4.5,12,4],[-120,30,9,4.4],[120,31,11,5]])r(m,p,x,_),r(m+x*.7,p+.4,x*.55,_*.5),r(m-x*.8,p+.2,x*.5,_*.42);let o=new De;o.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let a=[];for(let m=0;m<s.length;m+=5)for(let p of[0,s[m]>100?-360:s[m]<-100?360:null])p!==null&&a.push(s[m]+p,s[m+1],s[m+2],s[m+3],s[m+4]);let c=new Dn(new Float32Array(a),5);o.setAttribute("a",new Ze(c,4,0)),o.setAttribute("b",new Ze(c,1,4)),o.instanceCount=a.length/5;let l=new pt(o,new yt({vertexShader:"attribute vec4 a;attribute float b;varying vec2 p;varying vec4 A;varying float B,E;void main(){p=position.xy;A=a;B=b;vec2 q=a.xy+p*a.w;E=q.y;gl_Position=vec4(q.x/180.,q.y/33.75-1.,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 A;varying float B,E;void main(){float r=dot(p,p);if(r>1.||E<B-.35)discard;float z=sqrt(1.-r);float d=A.z+z*A.w;gl_FragDepth=.5-d/60.;gl_FragColor=vec4(p.x,p.y,(E-B),1.);}",depthTest:!0}));l.frustumCulled=!1;let h=new ei;h.add(l);let u=dn(4096,768,{depthBuffer:!0,wrapS:ti}),d=new Ge(4096,768,{depthBuffer:!1,generateMipmaps:!0,minFilter:We,magFilter:Re,wrapS:ti,anisotropy:4}),f=i.getClearAlpha();i.setClearAlpha(0),i.setRenderTarget(u),i.clear(),i.render(h,new lr),i.setRenderTarget(null),i.setClearAlpha(f);let g=Math.atan2(Ms.x,-Ms.z)*57.2958,v=Math.asin(Ms.y)*57.2958;return new Ke(`uniform sampler2D tA,tN;uniform vec2 uS;void main(){vec2 px=vec2(1./4096.,1./768.);vec2 q=vUv*vec2(4096.,768.)/1024.;vec2 w=vec2(texture2D(tN,q*1.7).r-.5,texture2D(tN,q*1.7+.4).r-.5)*70.+vec2(texture2D(tN,q*6.).g-.5,texture2D(tN,q*6.+.3).g-.5)*34.;vec2 u=vUv+w*px;
    vec4 s=vec4(0.);float k=0.;for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){float g=exp(-.12*float(x*x+y*y));s+=texture2D(tA,u+vec2(x,y)*px*2.6)*g;k+=g;}s/=k;vec4 b=vec4(0.);k=0.;for(int y=-3;y<=3;y++)for(int x=-3;x<=3;x++){b+=texture2D(tA,u+vec2(x,y)*px*9.);k+=1.;}b/=k;
    float a=smoothstep(.30,.75,s.a);vec2 n2=(s.xy*.62+b.xy*.6)/max(s.a,.2);vec3 n=normalize(vec3(n2,.55));float A=(vUv.x-.5)*360.,E=vUv.y*67.5;float da=radians(uS.x-A);vec3 l=normalize(vec3(sin(da)*cos(radians(uS.y)),sin(radians(uS.y-E))+.22,-cos(da)*.75+.15));
    float d=dot(n,l);float t=.52*smoothstep(-.22,.12,d)+.48*smoothstep(.25,.62,d);t*=.72+.28*smoothstep(0.,5.,b.z/max(b.a,.2));float thin=1.-smoothstep(.55,1.,b.a);gl_FragColor=vec4(t,thin,clamp(b.z/max(b.a,.2)/14.,0.,1.),a);}`,{tA:{value:u.texture},tN:zt.tN,uS:{value:new Nt(g,v)}}).render(i,d),u.dispose(),d.texture}var wh=`uniform sampler2D tCloud;
vec3 skyFull(vec3 d){vec3 c=skyGrad(d);if(d.y>-.02){vec2 u=vec2(atan(d.x,-d.z)/6.28319+.5+uTime*.00022,asin(clamp(d.y,0.,1.))*57.2958/67.5);vec4 k=texture(tCloud,u);if(abs(dFdx(u.x))>.4)k=textureLod(tCloud,u,0.);float m=pow(max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),uSun),0.),5.);
 vec3 sh=mix(vec3(.56,.60,.90),vec3(.78,.76,.96),k.b),li=mix(vec3(1.20,1.00,.80),vec3(1.40,1.04,.62),m);vec3 q=mix(sh,li,k.r);q+=vec3(1.,.82,.5)*k.g*m*.7;q=mix(q,c,.30*(1.-smoothstep(.0,.22,d.y)));c=mix(c,q,k.a*.97);}return c;}
`;function Of(i){zt.tCloud.value=wx(i);let t=new pt(new fr(1,48,24),new yt({side:nn,depthWrite:!1,depthTest:!0,uniforms:Vt(),vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;}",fragmentShader:`${Yt}${wh}varying vec3 vD;void main(){vec3 d=normalize(vD);gl_FragColor=vec4(skyFull(d),1.);}`}));return t.frustumCulled=!1,t.renderOrder=5,t.layers.enable(1),t.name="sky",t}var Tx=[[-30,1500,620,330],[-8,1750,760,360],[14,1450,560,300],[33,1800,690,340],[-52,1700,640,340],[-78,1500,560,330],[-104,1700,600,360],[-132,1500,470,330],[-160,1650,500,360],[56,1900,480,340],[82,2e3,400,360],[108,1800,430,360],[134,1600,480,340],[160,1700,520,360],[2,2250,880,420],[-65,2200,800,430],[44,2300,760,420]].map(([i,t,e,n])=>[Math.sin(i/57.3)*t,-Math.cos(i/57.3)*t,e,n]),Ax=(i,t,e)=>{let n=.5,s=0;for(let r=0;r<e;r++){let o=1-Math.abs(ii(i,t)*2-1);s+=n*o*o;let a=i*1.6+t*1.2+7.3;t=t*1.6-i*1.2+3.1,i=a,n*=.5}return s};function Rx(i,t){let e=Math.hypot(i,t),n=i+(_e(i*.0035,t*.0035,3)-.45)*190,s=t+(_e(i*.0035+9,t*.0035,3)-.45)*190,r=0;for(let[l,h,u,d]of Tx){let f=Math.hypot(n-l,s-h)/d;f<1.6&&(r=Math.max(r,u*Math.max(0,1-Math.pow(f,.82))*1.06+u*.12*Math.max(0,1-f*.65)))}let o=Ax(i*.0042,t*.0042,5),a=60*it(820,1100,e)+r*(.66+.62*o)+190*o*it(950,1500,e)*.9,c=Math.atan2(i,t);return a-=it(90,420,a)*46*(1-Math.abs(ii(c*52+o*5,e*.0035)*2-1))**2*1.2,a-40*it(900,780,e)}function Hf(){let e=new Float32Array(262191),n=[];for(let o=0;o<=96;o++){let a=780+1900*Math.pow(o/96,1.25);for(let c=0;c<=900;c++){let l=c/900*6.28318,h=Math.sin(l)*a,u=-Math.cos(l)*a,d=(o*901+c)*3;e[d]=h,e[d+1]=Rx(h,u),e[d+2]=u}}for(let o=0;o<96;o++)for(let a=0;a<900;a++){let c=o*901+a,l=c+1,h=c+900+1,u=h+1;n.push(c,l,h,l,u,h)}let s=new ie;s.setAttribute("position",new Zt(e,3)),s.setIndex(n),s.computeVertexNormals();let r=new pt(s,new yt({uniforms:Vt(),side:Ut,vertexShader:"varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${Yt}varying vec3 vW,vN;
    void main(){vec3 n=normalize(vN);if(n.y<0.)n=-n;vec2 side=vec2(dot(vW.xz,normalize(vec2(-vW.z,vW.x)+1e-4)),vW.y);float az=atan(vW.x,-vW.z)*1500.;vec2 q=vec2(az,vW.y);
     float b1=texture(tBrush,q*.0032*vec2(1.6,.7)).g,b2=texture(tBrush,q.yx*.0085*vec2(.5,1.5)).r,nz=texture(tN,q*.0014).b;
     // facets: the normal is pushed around in broad strokes
     n=normalize(n+vec3(b1-.5,.0,b2-.5)*.75);float sl=n.y;float snow=smoothstep(.34,.50,sl+.34*(b1-.5)+.20*(nz-.4)+.0007*(vW.y-260.));snow*=smoothstep(70.,190.,vW.y+90.*(b2-.5));
     vec3 rock=mix(vec3(.20,.30,.56),vec3(.40,.50,.74),b1);rock=mix(rock,vec3(.52,.50,.66),smoothstep(.5,.9,nz)*.5);vec3 forest=mix(vec3(.030,.17,.15),vec3(.07,.30,.17),b2);float fo=smoothstep(190.,60.,vW.y+110.*(b1-.5)+40.*(nz-.5));
     vec3 a=mix(rock,vec3(.92,.96,1.),snow);a=mix(a,forest,fo);float l=tone3(dot(n,uSun)+.05);vec3 c=a*(uSunCol*l*.80+mix(vec3(.34,.40,.84),vec3(.46,.52,.94),n.y)*(1.-.2*l));
     c=air(c,vW);c=mix(c,skyGrad(normalize(vec3(vW.x,40.,vW.z)-uCam)),.10+.16*smoothstep(1500.,2500.,length(vW.xz))+.30*smoothstep(150.,20.,vW.y));gl_FragColor=vec4(c,1.);}`}));return r.frustumCulled=!1,r.layers.enable(1),r.name="mountains",r}var Ta=`
vec3 grassCol(vec2 p,float h){float a=texture(tN,p*.0031).r,b=texture(tN,p*.011+.3).r,s=texture(tBrush,p*.021).g,s2=texture(tBrush,p.yx*.085).r;float t=(a-.5)*1.7+(b-.5)*.9+.5+(s-.5)*.55+(s2-.5)*.22;
 vec3 c=mix(vec3(.022,.235,.115),vec3(.105,.43,.055),smoothstep(.10,.52,t));c=mix(c,vec3(.37,.62,.065),smoothstep(.46,.86,t));c=mix(c,vec3(.62,.70,.12),smoothstep(.86,1.15,t)*.7);return c;}
float gLedge;
vec3 rockCol(vec3 w,vec3 n){vec2 q=abs(n.x)>abs(n.z)?w.zy:w.xy;float wp=texture(tN,q*.0042).r-.5,w2=texture(tN,q*.03).r-.5,b1=texture(tBrush,vec2(q.x*.028,q.y*.05)).g-.5,b2=texture(tBrush,q.yx*vec2(.08,.11)).r-.5;float bed=q.y*.15+q.x*.018+wp*3.4+w2*.5+b2*.10,id=floor(bed),f=fract(bed),bx=q.x*(.07+.05*h11(id*3.1+50.))+h11(id+70.)*9.+wp*1.6+w2*.3,g=fract(bx),tn=h12(vec2(floor(bx)+37.,id+91.));
 float t=.5+(tn-.5)*.55+b1*.6+b2*.28,top=smoothstep(.78,.90,f),und=smoothstep(.17,.02,f);vec3 c=mix(vec3(.17,.135,.28),vec3(.42,.28,.31),smoothstep(.05,.36,t));c=mix(c,vec3(.74,.49,.34),smoothstep(.34,.68,t));c=mix(c,vec3(.97,.77,.53),smoothstep(.68,1.02,t));c=mix(c,vec3(.15,.11,.25),und*.7+smoothstep(.05,0.,min(g,1.-g)-.01)*.7*(1.-top));c=mix(c,vec3(.22,.46,.10),top*smoothstep(-.2,.05,w2+(tn-.5)*.4)*.85);gLedge=top-und;return c;}
vec3 flowers(vec3 c,vec2 p,float m,float d){float fd=1.-smoothstep(60.,170.,d);float k=texture(tBrush,p*.16).b,k2=texture(tBrush,p.yx*.23+.4).b;float h=texture(tN,p*.0045+.7).r;vec3 f=h>.54?vec3(.95,.42,.58):h>.47?vec3(.98,.93,.82):vec3(.98,.74,.12);float s=max(step(.70,k),step(.74,k2));return mix(c,f,m*mix(.22,s*.95,fd));}
`,Cx=`${Yt}${Ta}varying vec3 vW,vN;
void main(){vec3 n=normalize(vN);vec2 p=vW.xz;float d=length(uCam-vW);vec4 M=textureLod(tMask,(p-uHR.xy)*uHR.zw,0.);float nz=texture(tN,p*.045).r-.5,bz=texture(tBrush,p*.09).r-.5;
 float cg=smoothstep(102.,72.,distance(p,vec2(125.,-278.)));M.a*=1.-cg;vec3 c=grassCol(p,vW.y);c=mix(c,c*vec3(1.25,1.15,.8),cg*.5);c=flowers(c,p,max(M.b,cg*.8*smoothstep(.44,.52,texture(tN,p*.013).g))*smoothstep(.86,.95,n.y)*smoothstep(1.5,4.,M.r),d);float g=gust(p);c*=1.+.16*smoothstep(.62,1.,g)*smoothstep(.8,.95,n.y);
 // rock where it is steep, with moss and grass hanging over the edge
 float sl=n.y+nz*.20+bz*.10;float rk=(1.-smoothstep(.66,.78,sl))*(1.-.94*cg);vec3 r=rockCol(vW,n);float moss=smoothstep(.40,.60,n.y+nz*.5)*.75;r=mix(r,vec3(.16,.36,.10),moss*.8);c=mix(c,r,rk);
 // roads: packed sand outside, paving in the village
 float rd=M.r+nz*1.6+bz*.6;float road=(1.-smoothstep(-.1,.35,rd))*(1.-cg);vec3 sand=mix(vec3(.62,.44,.25),vec3(.84,.67,.42),.5+nz*1.2+bz*.8);vec2 sp=p*1.05+vec2(nz,bz)*.5;sp.x+=.5*mod(floor(sp.y),2.);vec2 sf=abs(fract(sp)-.5);float sh=h12(floor(sp));float gap=smoothstep(.40,.47,max(sf.x,sf.y));vec3 pav=mix(vec3(.52,.36,.30),vec3(.92,.74,.52),sh);pav=mix(pav,vec3(.62,.60,.66),step(.74,sh)*.7);pav=mix(pav,vec3(.86,.55,.42),step(sh,.14)*.7);pav*=1.+bz*.5+(texture(tN,p*.012).r-.5)*.9;pav=mix(pav,vec3(.28,.42,.14),smoothstep(.10,.26,nz+bz*.4)*.45);pav=mix(pav,vec3(.36,.30,.33),gap*(1.-smoothstep(50.,130.,d)));
 vec3 vg=mix(mix(vec3(.66,.52,.33),vec3(.82,.69,.46),.5+bz+nz),c,smoothstep(.30,.75,.5+nz*1.5+bz)*.55);c=mix(c,vg,M.a*(1.-rk)*.8);c=mix(c,mix(sand,pav,M.a),road*(1.-rk*.8));c=mix(c,vec3(.10,.30,.07),smoothstep(1.4,.2,abs(rd-.5))*.35*(1.-M.a));
 // shore: pale sand, darker where it is wet, pebbles under the water
 float so=M.g+nz*3.;float sn=1.-smoothstep(1.2,4.2,so);sn*=1.-smoothstep(1.3,2.6,vW.y);vec3 bs=mix(vec3(.80,.66,.42),vec3(.94,.83,.60),.5+bz+nz);bs*=mix(.62,1.,smoothstep(.02,.45,vW.y));c=mix(c,bs,sn*(1.-rk));
 float vis=sunVis(vW,n);vec3 nn=normalize(n+vec3(bz,0.,nz)*.35+vec3(0.,gLedge*.7,0.)*rk);vec3 o=paint(c,nn,vis,.92);
 // low sun through the grass: bright where we look toward it
 vec3 V=normalize(vW-uCam);float th=pow(max(dot(normalize(vec3(V.x,0.,V.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),3.);o+=c*uSunCol*vis*th*.38*(1.-rk)*(1.-road);
 gl_FragColor=vec4(air(o,vW),1.);}`,Px="varying vec3 vW,vN;void main(){vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}";function kf(i){let t=new yt({vertexShader:Px,fragmentShader:Cx,uniforms:Vt()}),e=$i("void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{}),n=90,s=[];for(let r=-10;r<10;r++)for(let o=-10;o<10;o++){let a=r*n,c=o*n,l=a+n/2,h=c+n/2,u=1e9;for(let[A,M]of[[0,0],[-45,-45],[45,-45],[-45,45],[45,45]])u=Math.min(u,Ue(l+A,h+M).d);let d=Math.hypot(l,h);if(d>1120)continue;let f=u<45?60:u<1e8?36:d<620?22:12,g=n/f,v=f+3,m=[],p=[],x=[],_=new Float32Array((f+5)*(f+5));for(let A=-2;A<=f+2;A++)for(let M=-2;M<=f+2;M++)_[(A+2)*(f+5)+M+2]=Ci(a+M*g,c+A*g);let y=(A,M)=>_[(M+2)*(f+5)+A+2];for(let A=-1;A<=f+1;A++)for(let M=-1;M<=f+1;M++){let b=M<0||A<0||M>f||A>f,C=Math.min(f,Math.max(0,M)),U=Math.min(f,Math.max(0,A));m.push(a+C*g,y(C,U)-(b?3+g:0),c+U*g);let D=y(C-1,U)-y(C+1,U),N=y(C,U-1)-y(C,U+1),$=Math.hypot(D,2*g,N);p.push(D/$,2*g/$,N/$)}for(let A=0;A<v-1;A++)for(let M=0;M<v-1;M++){let b=A*v+M;x.push(b,b+v,b+1,b+1,b+v,b+v+1)}let S=new ie;S.setAttribute("position",new jt(m,3)),S.setAttribute("normal",new jt(p,3)),S.setIndex(x),S.computeBoundingSphere();let E=new pt(S,t);E.layers.enable(1),E.name="land",i.add(E);let w=new pt(S,e);w.layers.set(3),w.layers.enable(4),i.add(w),s.push(E)}return{mat:t,tiles:s}}function Vf(i,t){let a=Math.ceil(240),c=Math.ceil(198/1.7),l=a+1,h=new Float32Array(l*(c+1)),u=new Float32Array(l*(c+1));for(let U=0;U<=c;U++)for(let D=0;D<=a;D++){let N=-186+D*1.7,$=214+U*1.7;u[U*l+D]=Ri(N,$),h[U*l+D]=Nn(N,$)/mn}let d=[],f=[],g=new Map,v=(U,D,N)=>{let $=[];for(let k=0;k<U.length;k++){let H=U[k],I=U[(k+1)%U.length],W=N?H[2]-D:D-H[2],Y=N?I[2]-D:D-I[2];if(W>=0&&$.push(H),W>=0!=Y>=0){let J=W/(W-Y);$.push([H[0]+(I[0]-H[0])*J,H[1]+(I[1]-H[1])*J,D])}}return $};for(let U=0;U<c;U++)for(let D=0;D<a;D++){let N=U*l+D;if(Math.min(u[N],u[N+1],u[N+l],u[N+l+1])<.35)continue;let k=-186+D*1.7,H=214+U*1.7,I=[[k,H,h[N]],[k,H+1.7,h[N+l]],[k+1.7,H+1.7,h[N+l+1]],[k+1.7,H,h[N+1]]],W=Math.floor(Math.min(...I.map(J=>J[2]))),Y=Math.floor(Math.max(...I.map(J=>J[2])));for(let J=W;J<=Y;J++){if(J<1||J>13)continue;let mt=v(I,J,!0);if(mt=v(mt,J+1,!1),!(mt.length<3))for(let At=1;At<mt.length-1;At++)for(let G of[mt[0],mt[At],mt[At+1]])d.push(G[0],J*mn,G[1]),f.push(J+.5*0,G[2]-J)}for(let J=W+1;J<=Y;J++){if(J<1||J>13)continue;let mt=[];for(let At=0;At<4;At++){let G=I[At],et=I[(At+1)%4];if(G[2]>=J!=et[2]>=J){let dt=(J-G[2])/(et[2]-G[2]);mt.push([G[0]+(et[0]-G[0])*dt,G[1]+(et[1]-G[1])*dt])}}mt.length===2&&(g.get(J)||g.set(J,[]).get(J)).push(mt)}}let m=[],p=[],x=[],_=[],y=[[2.5,-.5,0],[1.95,.02,.2],[1.45,.38,.9],[.7,.54,1],[-.4,.5,1],[-1,.22,.85],[-1.35,-.45,.5],[-1.75,-1.3,.25],[-2.2,-2.5,.1]],S=U=>`${Math.round(U[0]*50)},${Math.round(U[1]*50)}`,E=[];for(let[U,D]of g){let N=new Map;D.forEach((k,H)=>k.forEach(I=>{let W=S(I);(N.get(W)||N.set(W,[]).get(W)).push(H)}));let $=new Uint8Array(D.length);for(let k=0;k<D.length;k++){if($[k])continue;$[k]=1;let H=[...D[k]];for(let I of[1,0])for(;;){let W=I?H[H.length-1]:H[0],Y=(N.get(S(W))||[]).find(At=>!$[At]);if(Y==null)break;$[Y]=1;let J=D[Y],mt=S(J[0])===S(W)?J[1]:J[0];I?H.push(mt):H.unshift(mt)}H.length>8&&E.push([U,H])}}for(let[U,D]of E){let N=D;for(let W=0;W<14;W++)N=N.map((Y,J)=>J&&J<N.length-1?[(N[J-1][0]+2*Y[0]+N[J+1][0])/4,(N[J-1][1]+2*Y[1]+N[J+1][1])/4]:Y);let $=m.length/3,k=U*mn,H=y.length,I=0;{let W=N.length>>1,Y=[N[W+1][0]-N[W-1][0],N[W+1][1]-N[W-1][1]],J=Math.hypot(...Y);I=Nn(N[W][0]-Y[1]/J*2,N[W][1]+Y[0]/J*2)>Nn(N[W][0]+Y[1]/J*2,N[W][1]-Y[0]/J*2)?1:-1}N.forEach((W,Y)=>{let J=N[Math.max(0,Y-1)],mt=N[Math.min(N.length-1,Y+1)],At=Math.hypot(mt[0]-J[0],mt[1]-J[1])||1,G=-(mt[1]-J[1])/At*I,et=(mt[0]-J[0])/At*I,dt=1+.45*(ii(W[0]*.4,W[1]*.4)-.5),at=.18*(ii(W[0]*.25+9,W[1]*.25)-.5),Ct=Math.min(1,Math.min(Y,N.length-1-Y)/4);if(y.forEach(([It,wt,Me],te)=>{m.push(W[0]+G*It*dt,k+(wt>0?wt+at:wt)*(.3+.7*Ct)-(1-Ct)*.3,W[1]+et*It*dt);let Te=y[Math.max(0,te-1)],B=y[Math.min(H-1,te+1)],an=Te[0]-B[0],Kt=Te[1]-B[1],Jt=Math.hypot(an,Kt);p.push(G*-Kt/Jt,an/Jt,et*-Kt/Jt),x.push(Me,U)}),Y)for(let It=0;It<H-1;It++){let wt=$+(Y-1)*H+It;I>0?_.push(wt,wt+H,wt+1,wt+1,wt+H,wt+H+1):_.push(wt,wt+1,wt+H,wt+1,wt+H+1,wt+H)}})}let w=new ie;w.setAttribute("position",new jt(m,3)),w.setAttribute("normal",new jt(p,3)),w.setAttribute("aG",new jt(x,2)),w.setIndex(_);let A=new pt(w,new yt({side:Ut,uniforms:Vt(),vertexShader:"attribute vec2 aG;varying vec3 vW,vN;varying vec2 vG;void main(){vW=position;vN=normal;vG=aG;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${Yt}${Ta}varying vec3 vW,vN;varying vec2 vG;void main(){vec3 n=normalize(vN);vec2 p=vW.xz;float d=length(uCam-vW);float nz=texture(tN,p*.06+vW.y*.05).r-.5,bz=texture(tBrush,vec2(p.x+p.y,vW.y)*.14).r-.5;float g=smoothstep(.22,.55,vG.x+nz*.7+bz*.5);vec3 e=mix(vec3(.20,.12,.10),vec3(.50,.33,.19),.5+nz+bz*1.2);e=mix(e,vec3(.12,.30,.07),smoothstep(.0,.35,nz+.5*bz+.12));vec3 c=mix(e,grassCol(p*1.7,vW.y)*1.05,g);c=flowers(c,p*1.3,.55*g*smoothstep(.45,.6,texture(tN,p*.02).r),d);float vis=sunVis(vW,n);vec3 o=paint(c,n,vis,.6+.4*smoothstep(-.1,.6,vG.x));vec3 V=normalize(vW-uCam);o+=c*uSunCol*vis*g*.35*pow(max(dot(normalize(vec3(V.x,0.,V.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),3.);gl_FragColor=vec4(air(o,vW),1.);}`}));A.layers.enable(1),i.add(A);let M=new pt(w,$i("void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{}));M.layers.set(3),i.add(M);let b=new ie;b.setAttribute("position",new jt(d,3)),b.setAttribute("aF",new jt(f,2));let C=new pt(b,t);return C.renderOrder=8,C.name="rice",i.add(C),{lines:E,bank:A,water:C}}var Aa=class{constructor(t,e,n){this.r=t,this.cam=new $e,this.cam.layers.set(1),this.plane=new Vn,this.v=new me,this.q=new me,this.f=new L,this.u=new L,this.size(e,n)}size(t,e){this.rt?.dispose(),this.rt=dn(t,e,{depthBuffer:!0,generateMipmaps:!0,minFilter:We}),zt.tMir.value=this.rt.texture}render(t,e,n){let s=this.cam,r=this.f.set(0,0,-1).applyQuaternion(e.quaternion),o=this.u.set(0,1,0).applyQuaternion(e.quaternion);s.position.set(e.position.x,2*n-e.position.y,e.position.z),r.y*=-1,o.y*=-1,s.up.copy(o),s.lookAt(s.position.x+r.x,s.position.y+r.y,s.position.z+r.z),s.fov=e.fov,s.aspect=e.aspect,s.near=e.near,s.far=e.far,s.updateProjectionMatrix(),s.updateMatrixWorld(),zt.uMirY.value=n,zt.uMirMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse),this.plane.setFromNormalAndCoplanarPoint(new L(0,1,0),new L(0,n-.1,0)).applyMatrix4(s.matrixWorldInverse);let a=this.v.set(this.plane.normal.x,this.plane.normal.y,this.plane.normal.z,this.plane.constant),c=s.projectionMatrix.elements,l=this.q;l.set((Math.sign(a.x)+c[8])/c[0],(Math.sign(a.y)+c[9])/c[5],-1,(1+c[10])/c[14]),a.multiplyScalar(2/a.dot(l)),c[2]=a.x,c[6]=a.y,c[10]=a.z+1,c[14]=a.w,s.projectionMatrixInverse.copy(s.projectionMatrix).invert();let h=this.r;zt.tMir.value=null,h.setRenderTarget(this.rt),h.clear(),h.render(t,s),h.setRenderTarget(null),zt.tMir.value=this.rt.texture}},Ix=`${Yt}${wh}uniform sampler2D tMir;uniform mat4 uMirMat;uniform float uMirY;uniform vec2 uPosts[18];uniform vec4 uSkim;varying vec3 vW;varying vec2 vF;
void main(){vec2 p=vW.xz;vec3 V=uCam-vW;float d=length(V);V/=d;bool rice=vF.x>0.;float flow=vF.x<-1.5?1.:0.;vec4 M=textureLod(tMask,(p-uHR.xy)*uHR.zw,0.);float depth=rice?.5:vW.y-hAt(p).x;float t=uTime;
 vec2 fl=flow>0.?vec2(vF.y*.6-t*5.,0.):vec2(0.);vec2 q=flow>0.?vec2(vF.y-t*6.,dot(p,vec2(.8,.6))):p;
 // two sizes of ripples plus gusts that darken and lighten the surface
 float gs=gust(p);vec2 a=texture(tN,q*.021+vec2(t*.010,t*.006)).rg-.5,b=texture(tN,q.yx*.073+vec2(-t*.019,t*.013)).gr-.5,e=texture(tN,q*.21+vec2(t*.05,-t*.035)).gr-.5;float fd=1./(1.+d*.012);vec2 sl=(a*.16+b*.26*fd+e*.26*fd*fd)*(rice?.34:1.)*(.55+.75*gs);
 // the furrows drawn by the wheels
 float wk=0.;if(uSkim.w>.01){vec2 r=p-uHero.xy*0.-uSkim.xy;vec2 f=uHeroF.xz;float al=-dot(r,f),ac=dot(r,vec2(-f.y,f.x));float w=.35+al*.045;float y1=abs(abs(ac)-.84-al*.03)-w;wk=smoothstep(.35,-.15,y1)*smoothstep(-1.,.5,al)*smoothstep(34.,6.,al)*uSkim.w;sl+=vec2(-f.y,f.x)*sin(ac*5.-t*9.)*.10*wk;}
 vec3 n=normalize(vec3(-sl.x,1.,-sl.y));float nv=max(dot(n,V),.02);
 float turb=texture(tN,p*.006+.2).r-.5,st=texture(tBrush,p*.019+a*.12).g-.5;float dd=depth*(1.+turb*1.2)+st*1.0+turb*1.2;
 vec3 sh=vec3(.16,.66,.56),md=vec3(.022,.42,.50),dp=vec3(.010,.20,.42);vec3 c=mix(sh,md,smoothstep(.2,2.6,dd));c=mix(c,dp,smoothstep(2.4,6.4,dd));float pl=0.;if(rice){float l=floor(vF.x+.5),i=floor(p.x/27.+l*.37),h=(i*i*7.13+i*3.77+l*5.31+l*i*1.93)*.731;pl=step(15.,abs(p.x-12.))*step(.46,fract(h));c=mix(vec3(.16,.40,.36),vec3(.34,.46,.28),.5+st);float rw=.5+.5*sin(p.y*6.283);vec3 gr=mix(vec3(.16,.44,.07),vec3(.48,.68,.12),.5+st+turb);c=mix(c,gr,pl*mix(.72,.35+.5*rw,smoothstep(110.,50.,d)));}
 float vis=sunVis(vW,vec3(0.,1.,0.));vec3 o=c*(uSunCol*.58*vis*(.75+.5*gs)+uFill*.62);
 // painted light lines: edges of slow cells, stretched along the wind
 vec2 lq=p*mat2(.9,-.35,.35,.9)*vec2(.085,.19)+a*.9+t*vec2(.04,.10);float l1=texture(tN,lq*.36).b;float ln=smoothstep(.66,.80,l1)*(1.-smoothstep(40.,260.,d));o+=vec3(.50,.82,.80)*ln*.22*(rice?.15:1.)*(.35+.65*vis);
 // reflection
 vec4 mq=uMirMat*vec4(vW.x,uMirY,vW.z,1.);vec2 mu=mq.xy/mq.w;vec3 vx=normalize(vec3(V.z,0.,-V.x));mu+=vec2(-dot(sl,vx.xz)*.20,dot(sl,normalize(V.xz))*.30)*mix(1.,.45,smoothstep(20.,200.,d));
 vec3 R=reflect(-V,n);R.y=abs(R.y);vec3 sk=skyFull(normalize(R));vec3 rf=sk;if(all(greaterThan(mu,vec2(.002)))&&all(lessThan(mu,vec2(.998)))&&mq.w>0.){float lod=rice?.6:1.+smoothstep(40.,300.,d);rf=textureLod(tMir,mu,lod).rgb*.6+textureLod(tMir,mu+vec2(0.,.006),lod+.7).rgb*.2+textureLod(tMir,mu-vec2(0.,.006),lod+.7).rgb*.2;}
 float F=(rice?.34:.10)+(rice?.60:.74)*pow(1.-nv,rice?2.2:3.2);F*=1.-.35*smoothstep(150.,700.,d);F*=1.-.72*pl;o=mix(o,rf*vec3(.95,1.,1.02),clamp(F,0.,.92));
 // sparkles toward the sun
 vec3 H=normalize(V+uSun);vec2 gq=p*(d<60.?.9:d<180.?.42:.16);float sp=texture(tN,gq*.31+vec2(t*.10,t*.03)).g*texture(tN,gq.yx*.27-vec2(t*.07,t*.02)).a;float gl=pow(max(dot(normalize(vec3(-sl.x*1.4,1.,-sl.y*1.4)),H),0.),60.);o+=uSunCol*vis*(gl*.35+smoothstep(.02,.35,gl)*smoothstep(.36,.43,sp)*2.4);
 // foam: along banks, around posts, in fast water and behind the wheels
 float ft=texture(tN,p*.10+vec2(t*.02,-t*.015)).b,fc=texture(tBrush,q*.12+a*.2).r;float ed=rice?9.:vW.y>1.?depth*2.0+.15:min(depth*2.4,max(M.g*-1.,-.2)*.9+.2);float wv=.5+.5*sin(ed*3.4-t*1.5+turb*14.);float fo=smoothstep(.95,.35,ed+ft*.8-.15)+smoothstep(.80,.92,wv)*smoothstep(3.2,.8,ed)*.55*smoothstep(.35,.55,ft+.15);
 if(!rice&&vW.y<1.){float pd=1e4;for(int i=0;i<18;i++)pd=min(pd,distance(p,uPosts[i]));float pf=pd-.95;fo+=smoothstep(.42,.10,pf+ft*.35)+smoothstep(.75,.95,.5+.5*sin(pf*3.2-t*2.6))*smoothstep(4.2,.5,pf)*.42;}
 fo+=flow*smoothstep(.74,.92,fc*.62+ft*.62)*.8;float pool=smoothstep(26.,4.,distance(p,vec2(-29.,492.)))*step(10.,vW.y)*float(!rice);fo+=pool*smoothstep(.25,.65,fc+ft*.5+pool*.35-.25);fo+=wk*smoothstep(.2,.6,fc+ft*.4);
 fo=clamp(fo,0.,1.);o=mix(o,vec3(.74,.95,1.22)*(uSunCol*.52*vis+uFill*.72),fo*.88);
 float al=rice?1.:clamp(smoothstep(.0,.9,depth)*.86+.14+fo,0.,1.)*smoothstep(-.03,.05,depth);gl_FragColor=vec4(air(o,vW),al);}`;function Wf(i){let t=new yt({transparent:!0,depthWrite:!0,side:Ut,uniforms:Vt(),vertexShader:"attribute vec2 aF;varying vec3 vW;varying vec2 vF;void main(){vW=position;vF=aF;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ix}),e=(n,s,r,o=9)=>{let a=new ie;a.setAttribute("position",new jt(n,3)),a.setAttribute("aF",new jt(s,2)),a.setIndex(r);let c=new pt(a,t);return c.renderOrder=o,c.name="water",i.add(c),c};{let n=[],s=[],r=[];for(let c=0;c<=12;c++)for(let l=0;l<=12;l++)n.push(-290+l*60,0,-480+c*60),s.push(-1,0);for(let c=0;c<12;c++)for(let l=0;l<12;l++){let h=c*13+l;r.push(h,h+12+1,h+1,h+1,h+12+1,h+12+2)}e(n,s,r)}{let n=[Ne.x,Ne.y,Ne.z],s=[-1,0],r=[];for(let o=0;o<=40;o++){let a=o/40*6.2832;n.push(Ne.x+Math.cos(a)*42,Ne.y,Ne.z+Math.sin(a)*62),s.push(-1,0),o&&r.push(0,o+1,o)}e(n,s,r)}{let n=new Xi(Jr.map(([l,h])=>new L(l,0,h))),s=[],r=[],o=[],a=80,c=n.getLength();for(let l=0;l<=a;l++){let h=n.getPointAt(l/a),u=n.getTangentAt(l/a);for(let d=0;d<5;d++){let f=(d/2-1)*8.5;s.push(h.x-u.z*f,zf(h.z)-.55,h.z+u.x*f),r.push(-2,l/a*c)}if(l)for(let d=0;d<4;d++){let f=(l-1)*5+d;o.push(f,f+5,f+1,f+1,f+5,f+6)}}e(s,r,o)}return t}var Gf=`${Be}attribute vec4 iA,iB;attribute vec3 color;attribute vec2 aM;varying vec3 vW,vN,vC;varying vec2 vU,vM;varying vec4 vI;
void main(){vec2 hit=vec2(0.);float c=cos(iB.x),s=sin(iB.x);mat2 R=mat2(c,-s,s,c);vec3 p=position*iA.w;
 #ifdef SWING
 {float g=gust(iA.xz),t=uTime*2.1+iB.w*40.;float a=(.10+.22*g)*sin(t+iA.x*.3)+.10*g,b=.10*sin(t*.8+iA.z);p.x+=-p.y*a;p.z+=-p.y*b;vec2 r=iA.xz-uHero.xz,F=uHeroF.xz;float al=dot(r,F),ac=dot(r,vec2(-F.y,F.x)),sw=1.5*exp(-ac*ac/26.)*smoothstep(3.5,-.5,al)*exp(min(al,0.)*.030)*cos(min(al,0.)*.14)*smoothstep(7.,3.,abs(iA.y-uHero.y));float L=-p.y;p.y=mix(p.y,-L*cos(sw),step(.001,abs(sw)));hit=F*L*sin(sw);}
 #endif
 #ifdef BOB
 {float t=uTime*1.3+iB.w*40.;p.y+=.14*sin(t)+p.x*.05*sin(t*.9+1.)+p.z*.03*sin(t*1.2);}
 #endif
 p.xz=R*p.xz+hit;vec4 w=vec4(p+iA.xyz,1.);vW=w.xyz;vN=normal;vN.xz=R*vN.xz;vC=color;vU=uv;vM=aM;vI=iB;gl_Position=projectionMatrix*viewMatrix*w;}`,Lx=`${Yt}varying vec3 vW,vN,vC;varying vec2 vU,vM;varying vec4 vI;
void main(){vec3 V=uCam-vW;float d=length(V);V/=d;vec3 n=normalize(vN);if(dot(n,V)<0.)n=-n;int m=int(vM.x+.5);vec3 c=vC;float gl=.0,em=0.,nr=1.-smoothstep(50.,150.,d);vec3 px=dFdx(vW),py=dFdy(vW);vec2 ux=dFdx(vU),uy=dFdy(vU);float dt=ux.x*uy.y-ux.y*uy.x;vec3 T=(px*uy.y-py*ux.y)*sign(dt);T=normalize(T+1e-6);
 vec2 wq=abs(n.y)>.7?vW.xz:abs(n.x)>abs(n.z)?vW.zy:vW.xy;float b1=texture(tBrush,wq*.16).r-.5,b2=texture(tBrush,wq.yx*.05+vI.w).g-.5,nz=texture(tN,wq*.06+vI.w).r-.5;
 if(m==0){if(c.b<.79){float w=floor(vI.z*6.);c*=w<1.?vec3(1.):w<2.?vec3(1.,.80,.58):w<3.?vec3(1.,.78,.74):w<4.?vec3(.80,.90,1.02):w<5.?vec3(1.,.90,.62):vec3(.86,.95,.80);}c*=mix(vec3(1.02,1.,.94),vec3(.92,.96,1.04),smoothstep(-.2,.2,b2));c*=1.+b1*.12;float st=smoothstep(.1,.45,nz+b2*.5+.15);c=mix(c,c*vec3(.86,.74,.60),st*.35);}
 else if(m==1){float g=texture(tN,vec2(vU.x*.9,vU.y*.10)+vI.w).g-.5,g2=texture(tBrush,vec2(vU.y*.05,vU.x*.5)).r-.5;c*=1.+g*.9+g2*.45;float pl=abs(fract(vU.x*2.2)-.5);c*=mix(1.,.80+.2*smoothstep(0.,.06,pl),nr*.7);}
 else if(m==2){ // tiles: round ribs running down, lapped rows, every tile its own tone
   float k=fract(vI.y*3.7);vec3 sl=vec3(.135,.215,.345),or=vec3(.74,.235,.065),gr=vec3(.11,.30,.30),br=vec3(.34,.165,.10);vec3 rc=vC.r>.5?c:k<.40?sl:k<.72?or:k<.88?gr:br;vec2 u=vU*vec2(2.35,1.9);float rw=floor(u.y);vec2 f=fract(u);float id=h12(vec2(floor(u.x),rw)+vI.w*50.);float rib=sin(f.x*6.2832);
   n=normalize(n+T*cos(f.x*6.2832)*.55*nr);float lap=smoothstep(.0,.22,f.y)*(1.-smoothstep(.86,1.,f.y)*.5);c=rc*(1.+(id-.5)*.46*mix(.35,1.,nr))*mix(1.,(.62+.46*lap)*(.80+.24*rib),mix(.35,1.,nr));c*=1.+b2*.55;c=mix(c,mix(c,vec3(.36,.46,.20),.6),smoothstep(.18,.36,nz+b1*.3)*.45);gl=.22;}
 else if(m==3){vec2 u=vU*vec2(.62,.95);u.x+=.5*mod(floor(u.y),2.)+h11(floor(u.y))*.3;vec2 f=abs(fract(u)-.5);float id=h12(floor(u));float e=smoothstep(.36,.49,max(f.x,f.y)+b1*.08);c*=mix(.74,1.18,id)*(1.+b1*.35);c=mix(c,c*vec3(1.08,.98,.86),step(.5,fract(id*7.)));c=mix(c,vec3(.20,.17,.25),e*.75*mix(.3,1.,nr));c=mix(c,vec3(.20,.38,.11),smoothstep(.12,.40,nz+n.y*.35+b1*.35-.02)*.8);}
 else if(m==4){em=.55;c*=1.+b1*.12;vec2 f=abs(fract(vU*vec2(2.6,2.2))-.5);c=mix(c,vec3(.30,.15,.07),smoothstep(.43,.47,max(f.x,f.y))*nr);}
 else if(m==5){c*=1.+b1*.22;c*=.92+.16*sin(vU.x*9.);}
 else if(m==6){c*=1.+b1*.22+b2*.28;float wr=smoothstep(.14,.30,nz*.9+b1*.35)*.35;c=mix(c,vec3(.80,.27,.14),wr*step(.3,vC.r));gl=.55;}
 else if(m==7){gl=1.1;c*=1.+b1*.2;}
 else if(m==8){float g=texture(tN,vec2(vU.x*1.7,vU.y*.13)).g-.5,g2=texture(tBrush,vec2(vU.y*.09,vU.x*.33)).r-.5;c*=1.+g*.95+g2*.7;c=mix(c,vec3(.30,.42,.12),smoothstep(.16,.34,nz+b2*.35)*.6);float rr=fract(vU.y*.62);c*=.82+.2*smoothstep(0.,.35,rr);}
 else if(m==9){float f=texture(tN,wq*.9).a;c*=.6+.9*smoothstep(.75,.1,f)+b1*.3;n=normalize(n+vec3(b1,b1,nz)*1.2);}
 else if(m==10){c=mix(vec3(.05,.07,.13),skyGrad(reflect(-V,n)*vec3(1,0,1)+vec3(0,.2,0))*.4,.3);}
 float vis=sunVis(vW,n);vec3 o=paint(c,n,vis,vM.y);if(m==0)o+=c*vec3(.05,.03,.075)*(1.-vis);vec3 H=normalize(V+uSun);o+=uSunCol*vis*smoothstep(.2,.9,pow(max(dot(n,H),0.),26.))*gl*.5*(m==7?c:vec3(.6));if(m==7){vec3 R=reflect(-V,n);o+=c*skyGrad(vec3(R.x,abs(R.y),R.z))*.45;}
 o+=c*em*vec3(1.,.72,.40);o+=uSunCol*(c*.35+.03)*pow(1.-max(dot(n,V),0.),3.)*smoothstep(0.,.5,dot(n,uSun))*vis*.45;gl_FragColor=vec4(air(o,vW),1.);}`,Dx=(i={})=>new yt({vertexShader:Gf,fragmentShader:Lx,uniforms:Vt(),side:Ut,defines:i}),Ux=(i={})=>new yt({vertexShader:Gf,fragmentShader:"void main(){}",uniforms:Vt(),side:Ut,colorWrite:!1,defines:i}),Nx={},Fx=i=>Nx[i]||={c:Dx(i?{[i]:1}:{}),d:Ux(i?{[i]:1}:{})},Ra=class{constructor(t){this.s=t,this.k=[],this.baked=[],this.fr=new Gi,this.pm=new Ft,this.sp=new bi}mesh(t,e,n,s){let r=new De;for(let c in t.attributes)r.setAttribute(c,t.attributes[c]);r.setIndex(t.index);let o=new Dn(new Float32Array(n*8),8);o.setUsage(ni),r.setAttribute("iA",new Ze(o,4,0)),r.setAttribute("iB",new Ze(o,4,4)),r.instanceCount=0;let a=new pt(r,e);if(a.frustumCulled=!1,s){a.layers.disableAll();for(let c of s)a.layers.enable(c)}return this.s.add(a),{m:a,g:r,b:o,n:0}}add(t,e,n,{near:s=110,far:r=1e9,anim:o="",mirror:a=!0,shadow:c=!0,castGeo:l=e||t}={}){if(!n.length)return null;let h=n.length,u=Fx(o),d={list:n,near:e?s:1e9,far:r,r:t.boundingSphere.radius+t.boundingSphere.center.length(),a:this.mesh(t,u.c,h),b:e?this.mesh(e,u.c,h):null,s:c?this.mesh(l,u.d,h,[3]):null};if(a&&this.fill(this.mesh(e||t,u.c,h,[1]),n),c){let f=this.mesh(l,u.d,h,[4]);this.fill(f,n),this.baked.push(f.m)}return this.k.push(d),d}put(t,e){let n=t.b.array,s=t.n++*8;n[s]=e.x,n[s+1]=e.y,n[s+2]=e.z,n[s+3]=e.s||1,n[s+4]=e.rot||0,n[s+5]=e.hue||0,n[s+6]=e.tint||0,n[s+7]=e.seed||0}flush(t){t.g.instanceCount=t.n,t.b.clearUpdateRanges(),t.b.addUpdateRange(0,t.n*8),t.b.needsUpdate=!0}fill(t,e){t.n=0;for(let n of e)this.put(t,n);this.flush(t)}update(t,e){this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let n=t.position,s=this.sp;for(let r of this.k){r.a.n=0,r.b&&(r.b.n=0),r.s&&(r.s.n=0);for(let o of r.list){let a=r.r*(o.s||1),c=Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z);c>r.far||(r.s&&Math.hypot(o.x-e.x,o.z-e.z)<145+a&&this.put(r.s,o),s.center.set(o.x,o.y,o.z),s.radius=a,this.fr.intersectsSphere(s)&&this.put(c<r.near||!r.b?r.a:r.b,o))}this.flush(r.a),r.b&&this.flush(r.b),r.s&&this.flush(r.s)}}};var ts="#f4e5c8",yr="#f8efe0",Th="#e9c99a",Je="#a9683a",$t="#7c4a2e",on="#c98a4e",qe="#a9a3ab",qf="#000000",Ca="#ffdf9c",Qt="#cf3426",_r="#2c4a78",Xe="#e8b040";function we(i,t,e,n,s,r,o,a=1,{ridge:c=null,lift:l=.45,pow:h=1.45,mat:u=2,color:d=qf,d:f=1,trim:g=Je,inner:v=0}={}){let m=s/2+a,p=r/2+a,x=c==null?m:c/2,_=f?14:6,y=f?7:3,S=H=>o*Math.pow(1-H,h),E=Math.hypot(p,o),w=(H,I)=>l*Math.pow(Math.abs(2*H-1),4)*I*I,A=v;i.push(t,e,n);let M=H=>(I,W)=>{let Y=A+(1-A)*W,J=(I-.5)*2;return Z(J*(x+(m-x)*Y),S(Y)+w(I,Y),H*p*Y)},b=H=>(I,W)=>{let Y=A+(1-A)*W,J=(I-.5)*2;return Z(H*(x+(m-x)*Y),S(Y)+w(I,Y),J*p*Y)},C=(H,I,W)=>[W.x,I*E],U=(H,I,W)=>[W.z,I*E],D=x<m-.05,N=u===8?.55:.2,$=u===8?8:1,k=u===8?"#b58a4c":g;for(let H of[1,-1]){if(i.surf(M(H),_,y,d,u,{uv:C}),D&&i.surf(b(H),_,y,d,u,{uv:U}),i.surf((I,W)=>M(H)(I,1).add(Z(0,-W*N,-H*W*.05)),_,1,k,$,{uv:(I,W,Y)=>[W,Y.x]}),D)i.surf((I,W)=>b(H)(I,1).add(Z(-H*W*.05,-W*N,0)),_,1,k,$,{uv:(I,W,Y)=>[W,Y.z]});else for(let I of[1,-1])i.surf((W,Y)=>{let J=M(I)(H>0?1:0,W);return Z(J.x,J.y-Y*(N+.12),J.z)},y,1,g,1);i.surf((I,W)=>{let Y=M(H)(I,W);return Y.y-=N+(1-W)*.05,Y},f?8:3,f?4:2,"#8a5a38",1,{uv:(I,W,Y)=>[Y.x,W*E],ao:()=>.62})}if(!A){let H=u===8?"#8d6a3c":d;if(i.surf((I,W)=>{let Y=W*Math.PI,J=(I-.5)*2*(x+(D?0:.1));return Z(J,S(0)+Math.sin(Y)*.26-.02+.22*Math.pow(Math.abs(I*2-1),6),-Math.cos(Y)*.24)},f?10:2,f?5:3,H,u,{uv:(I,W,Y)=>[Y.x*.5,W*.4]}),f&&u===2)for(let I of[1,-1])i.ball(.27,I*(x+.08),S(0)+.16,0,d,2,8,1.1,.5,1);if(D&&f)for(let I of[1,-1])for(let W of[1,-1])i.tube([0,.25,.5,.75,1].map(Y=>{let J=M(W)(I>0?1:0,Y);return J.y+=.07,J}),.13,H,u,5,8)}i.pop()}var Yn=(i,t,e,n,s,r,o=$t)=>{for(let c of[1,-1])for(let l of[1,-1])i.box(.17,e,.17,c*t/2,s,l*n/2,o,1,r?.03:0);for(let c of[1,-1])i.box(t+.17,.17,.17,0,s+e-.17,c*n/2,o,1,0),i.box(t+.17,.17*.8,.17,0,s,c*n/2,o,1,0);for(let c of[1,-1])i.box(.17,.17,n,c*t/2,s+e-.17,0,o,1,0)},oi=(i,t,e,n,s,r=ts)=>i.box(t,e,n,0,s,0,r,0,0),Ps=(i,t,e,n,s,r,o=$t,a=.5)=>{if(i.box(s,.09,a+.2,t,e,n-a/2+.1,Je,1,0),i.box(s,.09,.09,t,e+.75,n,o,1,0),r){i.box(s,.06,.06,t,e+.4,n,o,1,0);let c=Math.round(s/.42);for(let l=0;l<=c;l++)i.box(.055,.75,.055,t-s/2+l*s/c,e,n,o,1,0)}for(let c of[1,-1])i.box(.09,.75,a,t+c*s/2,e,n-a/2,o,1,0)},Pn=(i,t,e,n,s,r,o,{lat:a=5,c=$t,lit:l=Ca,bal:h=0}={})=>{i.box(s,r,.08,t,e,n,l,4,0),i.box(s+.22,.13,.2,t,e-.12,n,c,1,0),i.box(s+.22,.13,.2,t,e+r,n,c,1,0);for(let u of[1,-1])i.box(.11,r,.18,t+u*s/2,e,n,c,1,0);if(o)for(let u=1;u<a;u++)i.box(.05,r,.05,t-s/2+u*s/a,e,n+.08,c,1,0);h&&Ps(i,t,e-.35,n+.45,s+.7,o,c)},Ah=(i,t,e,n,s,r,o)=>{let a=o?4:1;i.box(s+.3,.07,.07,t,e,n,$t,1,0);for(let c=0;c<a;c++)i.surf((l,h)=>Z(t-s/2+(c+l*.95)*s/a,e-h*.95,n+.05*Math.sin(l*3+c)*h+.1*h),o?3:1,o?3:1,r,5);o&&i.ball(.2,t,e-.5,n+.12,"#fff4dc",5,8,1,1,.2)},zx=(i,t,e,n,s,r,o,a,c)=>{let l=Math.round(s/.55);for(let h=0;h<l;h++)i.surf((u,d)=>Z(t-s/2+(h+u)*s/l,e-d*.62-.1*Math.sin(d*3.14),n+d*r),1,c?4:1,h%2?o:a,5);if(c)for(let h of[1,-1])i.bar([t+h*s*.48,e-.62,n+r],[t+h*s*.48,e-2.5,n+r],.05,Je,1,5)},Fn=(i,t,e,n,s="#ffb45c",r=1)=>{i.ball(.26*r,t,e,n,s,4,8,1.25),i.cyl(.12*r,.12*r,.06*r,t,e+.3*r,n,"#4a2c20",1,6),i.cyl(.12*r,.12*r,.06*r,t,e-.36*r,n,"#4a2c20",1,6)},Bx=(i,t,e,n,s,r,o)=>{if(i.bar([t,e+s*.5+.2,n-.1],[t,e+s*.5+.2,n+.85],.045,$t,1,5),i.box(.12,s,.66,t,e-s*.5,n+.45,on,1,.03),o)for(let a of[1,-1])i.box(.02,s*.8,.48,t+a*.065,e-s*.4,n+.45,r,5,0),i.ball(.14,t+a*.08,e+s*.15,n+.45,"#fff2d0",5,8,1,.25)},Mr=(i,t,e,n,s=1)=>{i.cyl(.2*s,.28*s,.4*s,t,0,e,"#b5623a",3,8,1),i.ball(.36*s,t,.68*s,e,n,9,8,.9)},Is=(i,t,e,n)=>{for(let s=0;s<3;s++)i.box(e,.18*(3-s),.42,0,-.02,t+s*.42,qe,3,n?.03:0)},ai=(i,t,e,n,s,r,o,a=1.45)=>i.surf((c,l)=>{let h=(c-.5)*2;return Z(r,s+l*n*Math.pow(1-Math.abs(h),a)*.98,h*e/2)},10,2,o,0),es=(i,t,e,n,s,r,o={})=>{for(let a of[1,-1]){i.push(0,0,0,a*Math.PI/2);for(let c=0;c<s;c++)Pn(i,(c-(s-1)/2)*e/s,n,t/2+.02,Math.min(1.9,e/s*.62),1.25,r,{lat:5,...o});i.pop()}},ns=(i,t,e,n,s,r,o={})=>{i.push(0,0,0,Math.PI);for(let a=0;a<s;a++)Pn(i,(a-(s-1)/2)*t/s,n,e/2+.02,Math.min(2.1,t/s*.62),1.25,r,{lat:5,...o});i.pop()},ci=(i=2.2)=>{let t=new kt;return t.aoY=[0,i],t},$n={};$n.shop=i=>{let t=ci(),e=9,n=8;t.box(e+.4,.5,n+.4,0,-.25,0,qe,3,0),oi(t,e,3,n,.25,ts),Yn(t,e,3,n,.25,i),t.box(6.6,2.35,.3,-.6,.3,n/2-.08,"#3a2420",10,0);for(let s=0;s<4;s++)t.box(.13,2.5,.2,-3.9+s*2.2,.3,n/2+.06,$t,1,0);if(t.box(5.6,.8,.9,-.6,.3,n/2+.1,on,1,.03),i)for(let s=0;s<9;s++)t.ball(.16,-3+s*.6,1.2,n/2+.27+.12*(s%2),["#e8632c","#f2c033","#7fb43a","#d63a3a"][s%4],9,6);Ah(t,-.6,2.75,n/2+.3,5.6,_r,i),we(t,0,3.15,0,e,n,1.1,1.25,{d:i,lift:.2,inner:.55,pow:1.1,ridge:e-4}),oi(t,e-.6,2.7,n-1,3.3,yr),Yn(t,e-.6,2.7,n-1,3.3,i);for(let s of[-2.6,0,2.6])Pn(t,s,3.95,n/2-.48,1.8,1.35,i);Ps(t,0,3.62,n/2+.28,e-1,i,Je,.7),we(t,0,5.95,0,e-.6,n-1,3,1.15,{d:i});for(let s of[1,-1])ai(t,e,n-1,2.9,5.9,s*(e/2-.34),ts);return ns(t,e,n,1.1,3,i),ns(t,e-.6,n-1,4,2,i,{bal:1}),es(t,e,n,1.1,2,i),es(t,e-.6,n-1,4,2,i),Bx(t,e/2-.3,3.9,n/2+.5,1.9,Qt,i),Fn(t,-4.1,2.5,n/2+.9),Fn(t,3.2,2.5,n/2+.9),Mr(t,4.1,n/2+.7,"#5aa53c"),t.geo()};$n.town=i=>{let t=ci(),e=6.4,n=9;t.box(e+.4,.5,n+.4,0,-.25,0,qe,3,0),oi(t,e,5.6,n,.25,Th),Yn(t,e,2.8,n,.25,i),Yn(t,e,2.8,n,3.05,i);for(let s of[1,-1])if(i)for(let r=0;r<4;r++)t.box(.1,2.5,.14,-2.3+r*1.55,3.2,s*n/2,$t,1,0);t.box(1.5,2.2,.18,-1.6,.3,n/2,on,1,.02),Pn(t,1.2,1,n/2+.02,2.4,1.3,i,{lat:8}),Pn(t,0,3.8,n/2+.02,3.4,1.3,i,{bal:1,lat:7}),t.push(0,0,0,Math.PI/2),we(t,0,5.8,0,n,e,3.6,1,{d:i,pow:1.25});for(let s of[1,-1])ai(t,n,e,3.5,5.8,s*n/2,ts,1.25),t.box(.16,.16,e,s*(n/2+.05),5.75,0,$t,1,0),t.box(.16,2.8,.16,s*(n/2+.05),5.8,0,$t,1,0);t.pop(),ns(t,e,n,1.1,2,i),ns(t,e,n,3.9,2,i,{c:Qt}),es(t,e,n,1.1,3,i),es(t,e,n,3.9,3,i);for(let s of[1,-1])t.box(.1,.9,n+.1,s*(e/2+.01),.28,0,$t,1,0);return zx(t,0,3,n/2+.05,5.6,1.5,"#e8d9b8","#3f7f8f",i),Is(t,n/2+.3,1.6,i),Mr(t,2.6,n/2+.8,"#e06a8a",.9),Fn(t,-2.9,2.7,n/2+.5,"#ff9a4a",.9),t.geo()};$n.farm=i=>{let t=ci(2),e=10.5,n=8;t.box(e+1.6,.6,n+1.6,0,-.25,0,qe,3,0),oi(t,e,2.7,n,.35,Th),Yn(t,e,2.7,n,.35,i);for(let s of[-3.4,0,3.4])Pn(t,s,.7,n/2+.02,2.5,1.8,i,{lat:7});t.box(e+1,.14,1.4,0,.55,n/2+.7,on,1,0);for(let s=0;s<5;s++)t.box(.15,2.6,.15,-e/2-.2+s*(e+.4)/4,.4,n/2+1.2,$t,1,0);if(we(t,0,2.9,0,e,n,6.2,1.6,{d:i,mat:8,color:"#b58d50",ridge:5.2,lift:0,pow:.92}),i)for(let s=0;s<6;s++){let r=-2.3+s*.92;t.bar([r,9,-.75],[r,9.75,.1],.09,$t,1,5),t.bar([r,9,.75],[r,9.75,-.1],.09,$t,1,5)}return Is(t,n/2+1.5,1.8,i),Mr(t,-5.4,n/2+1.6,"#62a53e",1.2),t.geo()};$n.kura=i=>{let t=ci(2),e=7,n=6.2,s="#fbf5ea";t.box(e+.5,.6,n+.5,0,-.25,0,qe,3,0),oi(t,e,5.2,n,.3,s);for(let r of[1,-1])if(t.box(e+.1,1.7,.08,0,.3,r*(n/2+.02),_r,0,0),t.box(.08,1.7,n+.1,r*(e/2+.02),.3,0,_r,0,0),i)for(let o=0;o<9;o++)for(let a of[1,-1])t.bar([-e/2+o*.78,a>0?.35:1.95,r*(n/2+.07)],[-e/2+(o+1)*.78,a>0?1.95:.35,r*(n/2+.07)],.045,"#ffffff",0,4);t.box(2,2.4,.35,0,.3,n/2+.08,$t,1,.05),t.box(2.5,.3,.6,0,2.7,n/2+.1,s,0,.05);for(let r of[-1.7,1.7]){t.box(.95,1.1,.3,r,3.6,n/2+.05,"#33425c",10,.03);for(let o of[1,-1])t.box(.5,1.1,.14,r+o*.78,3.6,n/2+.12,s,0,.03,o*.5)}t.box(e+.3,.35,n+.3,0,5.3,0,s,0,.1),we(t,0,5.75,0,e,n,2.6,.9,{d:i,lift:.15,pow:1.2});for(let r of[1,-1])ai(t,e,n,2.5,5.6,r*e/2,s,1.2);return Is(t,n/2+.4,2.2,i),t.geo()};$n.inn=i=>{let t=ci(2.5),e=11,n=9;t.box(e+.6,.7,n+.6,0,-.3,0,qe,3,0);let s=.4;for(let r=0;r<3;r++){let o=1-r*.1,a=e*o,c=n*o;oi(t,a,2.75,c,s,r?yr:Th),Yn(t,a,2.75,c,s,i,Qt);for(let l of[1,-1]){t.push(0,0,0,l<0?Math.PI:0);for(let h=-1;h<=1;h++)(r||h)&&Pn(t,h*a*.31,s+.75,c/2+.02,a*.24,1.4,i,{c:r===1?Qt:$t,lat:6});t.pop()}if(r&&(Ps(t,0,s+.25,c/2+.75,a+.6,i,Qt,.8),i))for(let l=0;l<5;l++)Fn(t,-a/2+l*a/4,s+2.1,c/2+.9,l%2?"#ff8a3c":"#ffd27a",.95);s+=2.75,r<2&&(we(t,0,s,0,a,c,1.2,1.35,{d:i,lift:.4,inner:.5,pow:1.1,ridge:a-4.4}),s+=.55)}we(t,0,s,0,e*.8,n*.8,3.2,1.5,{d:i,lift:.7,ridge:4.6}),t.box(2.2,2.3,.2,0,.45,n/2+.03,"#402820",10,0),Ah(t,0,2.8,n/2+.25,2.4,Qt,i),Is(t,n/2+.4,3,i);for(let r of[1,-1])Fn(t,r*1.9,2.3,n/2+.7,"#ff8a3c",1.4),Mr(t,r*4.6,n/2+.9,"#4f9c40",1.3);return t.geo()};$n.tea=i=>{let t=ci(2),e=7.5;t.box(e+1.6,.7,e+1.6,0,-.3,0,qe,3,0),t.box(e+1.2,.14,e+1.2,0,.5,0,on,1,0),oi(t,e-1.6,2.9,e-1.6,.6,yr),Yn(t,e-1.6,2.9,e-1.6,.6,i);for(let n of[0,1,2,3]){t.push(0,0,0,n*Math.PI/2),n%2?(t.surf((s,r)=>{let o=s*6.2832;return Z(Math.cos(o)*r*.95,2.1+Math.sin(o)*r*.95,e/2-.77)},18,1,Ca,4,{uv:(s,r,o)=>[o.x,o.y]}),t.tube(Array.from({length:12},(s,r)=>[Math.cos(r*.5236)*.98,2.1+Math.sin(r*.5236)*.98,e/2-.76]),.08,$t,1,5,24,!0)):Pn(t,0,1,e/2-.78,3.2,1.8,i,{lat:8});for(let s of[-1,1])t.cyl(.12,.12,3,s*(e/2+.1),.5,e/2+.1,Qt,6,7,0);i&&Ps(t,0,.55,e/2+.45,e+.7,i,Qt,.1),t.pop()}we(t,0,3.5,0,e,e,3.6,1.5,{d:i,ridge:.3,lift:.9,pow:1.7}),t.ball(.34,0,7.35,0,Xe,7,10,1.4),Is(t,e/2+.8,2,i);for(let n of[-1,1])Fn(t,n*3.2,2.9,e/2+.9);return t.geo()};$n.work=i=>{let t=ci(2),e=9.5,n=8.5;t.box(e+.4,.5,n+.4,0,-.25,0,qe,3,0),t.box(e,3.8,n,0,.25,0,Je,1,0),Yn(t,e,3.8,n,.25,i),t.box(4.4,3,.25,-1.4,.3,n/2,"#33211c",10,0),t.box(4.8,.25,.5,-1.4,3.3,n/2+.1,$t,1,.02),Pn(t,3,1.2,n/2+.02,2,1.4,i),we(t,0,4,0,e,n,2.9,1.1,{d:i});for(let s of[1,-1])ai(t,e,n,2.8,3.95,s*e/2,on);t.box(3.6,1.2,2,0,6.2,0,Je,1,0),we(t,0,7.3,0,3.6,2,1.1,.7,{d:i,lift:.1}),t.push(2.9,5.1,n/2+.55,0,Math.PI/2),t.cyl(1,1,.14,0,0,0,on,1,16),t.ball(.3,0,.14,0,Qt,6,8,.4);for(let s=0;s<8;s++){let r=s*.785;t.box(.16,.2,.9,Math.cos(r)*.55,0,Math.sin(r)*.55,$t,1,0,-r+1.57)}t.pop(),ns(t,e,n,1.3,3,i),es(t,e,n,1.3,3,i);for(let s=0;s<5;s++)t.bar([-4.3+s*.13,.2,n/2+.3+s*.1],[-4.2+s*.14,3,n/2+.1],.07,on,1,5);return t.cyl(.42,.36,.9,4.2,.1,n/2+.9,$t,1,10,1),t.geo()};$n.ell=i=>{let t=ci(),e=9.5,n=7;t.box(e+.5,.5,n+.5,0,-.25,0,qe,3,0),t.box(4.6,.5,4.2,-2.4,-.25,n/2+1.4,qe,3,0),oi(t,e,4.4,n,.25,ts),Yn(t,e,4.4,n,.25,i),we(t,0,4.65,0,e,n,3,1.1,{d:i});for(let s of[1,-1])ai(t,e,n,2.9,4.6,s*e/2,yr);return t.push(-2.4,0,n/2+1.2,0),oi(t,4.2,3.6,3.6,.25,yr),Yn(t,4.2,3.6,3.6,.25,i,Qt),Pn(t,0,1.1,1.82,2.8,1.7,i,{lat:7}),t.push(0,0,0,Math.PI/2),we(t,0,3.8,-0,5.4,4.2,2.3,.9,{d:i,lift:.3}),ai(t,1,4.2,2.2,3.78,-1.85,ts,1.45),t.pop(),t.pop(),ns(t,e,n,1.1,3,i),ns(t,e,n,3.15,3,i),es(t,e,n,1.1,2,i),es(t,e,n,3.1,2,i),t.box(1.5,2.3,.2,2.2,.3,n/2+.03,on,1,.02),Pn(t,3.9,1.3,n/2+.02,.9,1.2,i),Pn(t,2.6,3.2,n/2+.02,2.6,.9,i,{lat:8}),Is(t,n/2+.3,1.4,i),Mr(t,4.2,n/2+.8,"#e57c9a",1),Mr(t,3.4,n/2+.9,"#f1b33b",.8),t.geo()};$n.tower=i=>{let t=ci(3),e=2.3,n=1.5,s=9.5;t.box(6,.9,6,0,-.4,0,qe,3,.1);for(let r of[1,-1])for(let o of[1,-1])t.bar([r*e,.4,o*e],[r*n,s,o*n],.19,Qt,6,7);for(let r=0;r<4;r++){let o=.8+r*2.1,a=h=>e+(n-e)*(h-.4)/(s-.4),c=a(o),l=a(o+2.1);for(let h of[1,-1])t.bar([-c,o,h*c],[c,o,h*c],.08,$t,1,5),t.bar([h*c,o,-c],[h*c,o,c],.08,$t,1,5),i&&(t.bar([-c,o,h*c],[l,o+2.1,h*l],.06,$t,1,4),t.bar([h*c,o,-c],[h*l,o+2.1,l],.06,$t,1,4))}t.box(4.6,.2,4.6,0,s,0,on,1,.03);for(let r of[0,1,2,3])t.push(0,0,0,r*Math.PI/2),Ps(t,0,s+.2,2.2,4.4,i,Qt,.05),t.box(.16,2.7,.16,1.7,s+.2,1.7,Qt,6,.02),t.pop();return t.lathe([[.15,1],[.42,.86],[.5,.4],[.62,0]],0,s+1.2,0,Xe,7,14),we(t,0,s+2.8,0,3.8,3.8,2.5,1.2,{d:i,ridge:.2,lift:.7,pow:1.6}),t.ball(.26,0,s+5.5,0,Xe,7,8,1.6),t.geo()};$n.bath=i=>{let t=ci(),e=10.5,n=9;t.box(e+.5,.6,n+.5,0,-.25,0,qe,3,0),oi(t,e,4.2,n,.3,yr),Yn(t,e,4.2,n,.3,i),we(t,0,4.6,0,e,n,3.6,1.2,{d:i,ridge:6,lift:.5}),t.push(0,0,n/2+1.2);for(let r of[1,-1])t.cyl(.17,.17,3.1,r*2.2,.2,.8,Qt,6,8,0);let s=r=>3.2+1.35*(Math.cos(r*Math.PI)*.5+.5)+.22*Math.abs(r)**4;t.surf((r,o)=>{let a=(r-.5)*2;return Z(a*3.2,s(a),1.5-o*3.6)},20,3,qf,2,{uv:(r,o,a)=>[a.z,a.x]}),t.surf((r,o)=>{let a=(r-.5)*2;return Z(a*3.2,s(a)-.05-o*.32,1.52)},20,1,Xe,7),t.box(4.6,.35,.3,0,2.95,.85,$t,1,.04),t.pop(),t.box(3.2,2.6,.2,0,.4,n/2+.03,"#3a2420",10,0),Ah(t,0,2.95,n/2+.3,3.2,_r,i);for(let r of[1,-1])Pn(t,r*3.7,1.2,n/2+.02,2.2,1.6,i,{lat:6}),Fn(t,r*2.2,2.6,n/2+2.2,"#ff9a4a",1.3);return ns(t,e,n,1.4,4,i),es(t,e,n,1.4,3,i),Is(t,n/2+.4,3,i),t.cyl(.75,.52,12.5,3.6,.2,-3,"#b5603c",3,12,1),t.cyl(.7,.7,.5,3.6,11.9,-3,qe,3,12,3),t.geo()};var br=[["shop",9.6,8.6],["town",7,9.6],["farm",12.6,10.4],["kura",7.8,7.2],["inn",12,10],["tea",9.4,9.4],["work",10.2,9.2],["ell",10.2,9],["tower",6.4,6.4],["bath",11.2,10]].map(([i,t,e])=>({n:i,w:t,d:e,f:$n[i]}));var jr="#fbf3e4",Sr="#30343f";function Xf(){let i=new kt,t=(o,a,c,l=1.28)=>{for(let h=0;h<4;h++)i.push(0,c,0,h*Math.PI/2),i.surf((u,d)=>{let f=o/2*(1+(l-1)*(1-d)**1.9);return Z((u-.5)*2*f,d*a,f)},10,8,"#b3a697",3,{uv:(u,d,f)=>[f.x*.62,f.y*.62],ao:(u,d)=>.6+.4*d}),i.pop()},e=(o,a,c,l=.9,h=1.5)=>{i.box(l,h,.16,o,a,c,"#30405f",10,0);for(let u=0;u<3;u++)i.box(.1,h,.1,o-l*.32+u*l*.32,a,c+.08,$t,1,0);i.box(l+.3,.16,.3,o,a+h,c+.05,Je,1,0),i.box(l+.3,.12,.24,o,a-.12,c+.05,Je,1,0)},n=(o,a,c,l,h,u,d)=>{i.box(o,c,a,0,l,0,jr,0,0),d&&i.box(o+.25,.9,a+.25,0,l,0,"#5d4232",1,0),i.box(o+.22,.24,a+.22,0,l+c*.62,0,"#d9cdb8",0,0);for(let f=0;f<4;f++){let g=f%2?a:o,v=f%2?o:a;i.push(0,0,0,f*Math.PI/2);for(let m=0;m<h;m++)e((m-(h-1)/2)*g/h,l+c*.3,v/2+.02);if(u&&u===1==(f%2===0)){let m=g*.44,p=l+c+.5;i.push(0,0,v/2+.1),i.push(0,0,0,Math.PI/2),we(i,-.4,p,0,5.4,m,m*.62,.9,{lift:.5,pow:1.5}),ai(i,1,m,m*.6,p,-2.6,jr,1.5),i.pop(),i.ball(.42,0,p+m*.28,2.72,Xe,7,10,1,1,.4),i.box(m*.9,.2,.2,0,p+.1,2.7,$t,1,0),i.pop()}i.pop()}};t(38,13,-2),i.box(39,.5,39,0,10.8,0,"#8d8390",3,.1);let s=11;[[29,26,9.5,5,1],[24,21.5,8.6,4,2],[19.5,17,8,4,1],[15,13,7.4,3,2],[11,9.6,6.6,3,0]].forEach(([o,a,c,l,h],u)=>{if(n(o,a,c,s,l,h,u<4),s+=c,u<4)we(i,0,s-.3,0,o,a,3.2,2.5,{lift:1.5,inner:.34,pow:1.25,ridge:o*.35}),s+=1.3;else for(let d of[0,1,2,3])i.push(0,0,0,d*Math.PI/2),Ps(i,0,s-c+.5,(d%2?o:a)/2+1.1,(d%2?a:o)+1.8,1,Qt,1.2),i.pop()}),we(i,0,s-.2,0,11,9.6,6.4,2.6,{lift:1.5,ridge:8.4,pow:1.55});for(let o of[1,-1]){i.tube([[o*4,s+6.2,0],[o*4.6,s+7.2,0],[o*4.5,s+8.4,0],[o*3.7,s+9.3,0]],a=>.52*(1-.55*a),Xe,7,8,12),i.ball(.62,o*4.15,s+6.4,0,Xe,7,10,1,1.1,.9);for(let a of[1,-1])i.surf((c,l)=>Z(o*(3.7-c*1.2*l),s+9.2+l*1.3*(1-c*.3),a*c*l*.8),3,3,Xe,7)}i.ball(.4,0,s+6.7,0,Xe,7,8,2.4);for(let[o,a,c]of[[1,1,1],[-1,1,1],[-1,-1,1.15],[1,-1,1]]){i.push(o*16.4,11,a*16.4);let l=0;for(let h=0;h<2;h++){let u=6.6-h*1.5;i.box(u,4.2*c,u,0,l,0,jr,0,0),i.box(u+.2,.7,u+.2,0,l,0,"#5d4232",1,0);for(let d=0;d<4;d++)i.push(0,0,0,d*1.5708),e(0,l+1.5,u/2+.02,.8,1.2),i.pop();l+=4.2*c,h||(we(i,0,l-.1,0,u,u,1.7,1.4,{lift:.8,inner:.36,pow:1.2,ridge:u*.3,d:0}),l+=.7)}we(i,0,l,0,5.1,5.1,3.2,1.5,{lift:.9,ridge:1.6}),i.ball(.28,0,l+3.5,0,Xe,7,8,1.8),i.pop()}for(let o=0;o<4;o++)i.push(0,11,0,o*1.5708),i.box(26,2.3,.7,0,0,18.2,jr,0,0),we(i,0,2.2,18.2,25,.8,.9,.55,{lift:.05,d:0,pow:1}),i.pop();for(let o=0;o<22;o++){let a=o/22*6.2832,c=33.2;if(i.push(Math.sin(a)*c,-1.2,Math.cos(a)*c,a),i.box(9.7,3.4,1.4,0,-1.8,0,"#b3a697",3,.05),i.box(9.6,2.2,.7,0,1.6,0,jr,0,0),o%2)for(let l of[-2.4,0,2.4])i.box(.5,.6,.76,l,2.4,0,"#30405f",10,0);we(i,0,3.7,0,9,.8,.85,.55,{lift:.05,d:0,pow:1}),i.pop()}return i.geo()}function Qr(i=1){let t=new kt;for(let n of[1,-1]){t.push(n*7.1,0,0,0,0,n*.03),t.cyl(.95,.9,4.2,0,-3.2,0,"#8f8790",3,14,1),t.lathe([[.86,.9],[.98,1.2],[.98,2.1],[.8,2.35]],0,0,0,Sr,6,16),t.lathe([[.74,2.2],[.72,7],[.66,13.2]],0,0,0,Qt,6,16),t.lathe([[.7,12.6],[.95,12.8],[.95,13.15],[.7,13.2]],0,0,0,Sr,6,14);for(let s of[1,-1])t.bar([0,1.5,s*2.3],[0,6.6,s*1.9],.34,Qt,6,10,.3),t.bar([0,-3,s*2.35],[0,1.6,s*2.3],.42,Sr,6,10);for(let s of[2.9,4.9])t.box(.4,.55,4.6,0,s,0,Qt,6,.06);t.pop()}let e=(n,s,r,o,a,c)=>t.surf((l,h)=>{let u=(l-.5)*2,d=h*4,f=Math.floor(d)%4,g=d-Math.floor(d),v=[[-1,-1],[1,-1],[1,1],[-1,1]],m=v[f],p=v[(f+1)%4],x=m[1]+(p[1]-m[1])*g;return Z(u*o*(1+.03*(x+1)),n+c*Math.abs(u)**2.6+x*s/2,(m[0]+(p[0]-m[0])*g)*r/2)},28,16,a,6);t.box(17.4,1.05,.8,0,10.6,0,Qt,6,.1);for(let n of[1,-1])for(let s of[1,-1])t.box(.5,.35,.35,n*7.95,10.95,s*.5,Sr,6,.04);if(e(13.55,.95,1.25,9.7,Qt,.85),e(14.35,.62,1.75,10.6,Sr,1.05),t.box(1.9,2.3,.34,0,11.35,.2,Sr,6,.08),t.box(1.5,1.9,.4,0,11.55,.2,Xe,7,.05),t.box(1.25,1.65,.44,0,11.67,.2,"#2e5a50",6,.03),t.tube(Array.from({length:11},(n,s)=>{let r=(s-5)/5;return[r*6.4,9.55-.9*(1-r*r),.55]}),n=>.13+.16*Math.sin(Math.PI*n),"#d8b468",8,8,40),i)for(let n=1;n<6;n++){let s=-6.4+n*2.13,r=9.3-.9*(1-(s/6.4)**2);for(let o=0;o<3;o++)t.box(.42,.46,.03,s+(o%2?.18:-.05),r-.5-o*.42,.58,"#fffaf0",5,0)}return t.geo()}function Yf(){let i=new kt,t=oe(3),e=30;for(let n=0;n<e;n++){let s=n/e*6.2832-.004,r=(n+1)/e*6.2832+.004,o=9.5+(t()-.5)*.22,a=12.8+(t()-.5)*.8,c=2.2+t()*.4;i.surf((l,h)=>{let u=s+(r-s)*l,d=h*4,f=Math.floor(d)%4,g=d-Math.floor(d),v=[[0,-1],[1,-1],[1,1],[0,1]],m=v[f],p=v[(f+1)%4],x=.22*(Math.abs(l-.5)*2)**8,_=o+(a-o)*(m[0]+(p[0]-m[0])*g);return Z(Math.cos(u)*(_-x),Math.sin(u)*(_-x),(m[1]+(p[1]-m[1])*g)*(c-x))},6,16,n%3?"#b8ab9e":"#a39aa5",3,{uv:(l,h,u)=>[u.z*.55+.3,u.x*.05+n],ao:()=>.9})}for(let n of[1,-1])for(let s=0;s<7;s++)for(let r=0;r<4;r++){let o=n*(12.2+r*3.1+s%2*1.2),a=2.5-r*3.2;-13.5+s*2.6>a||(i.push(o,-14+s*2.6,(t()-.5)*.5,(t()-.5)*.08),i.box(3,2.5,3.6+t()*.6,0,0,0,r%2?"#b0a496":"#9f97a2",3,.24),i.pop())}for(let n=0;n<64;n++){let s=.1+t()*2.95,r=t(),o=r<.35?9.5+t()*.3:12.6+t()*.9,a=.35+.75*t()*t(),c=(t()-.5)*4.6,l=r<.35?1+t()*2.2:1;i.ball(a,Math.cos(s)*o,Math.sin(s)*o-(l-1)*.6,c,["#5f9e34","#3f8a3a","#7db43c","#e884a4"][t()<.12?3:Math.floor(t()*3)],9,8,l*.75,1.1,1.1)}return i.ball(1.1,0,14,0,"#b8ab9e",3,12,.9),i.cyl(1.6,1.2,.8,0,12.8,0,"#a39aa5",3,12),i.geo()}function $f(){let i=new kt,t=30,e=n=>4*(1-(n/(t/2))**2);i.surf((n,s)=>Z((n-.5)*9,e((s-.5)*t),(s-.5)*t),4,26,"#c08a52",1,{flip:!0,uv:(n,s,r)=>[r.z,r.x*.5]}),i.surf((n,s)=>Z((n-.5)*9,e((s-.5)*t)-.5,(s-.5)*t),2,20,"#7a4a30",1,{ao:()=>.6});for(let n of[1,-1]){i.surf((s,r)=>{let o=(r-.5)*t;return Z(n*4.55,e(o)+.15-s*.85,o)},2,26,Qt,6);for(let[s,r]of[[1.35,.13],[.75,.08]])i.tube(Array.from({length:15},(o,a)=>{let c=(a/14-.5)*t;return[n*4.4,e(c)+s,c]}),r,Qt,6,7,40);for(let s=0;s<=12;s++){let r=(s/12-.5)*t,o=s%3===0;i.cyl(o?.17:.09,o?.17:.09,o?1.7:1.35,n*4.4,e(r),r,Qt,6,8,1),o&&i.ball(.22,n*4.4,e(r)+1.85,r,Xe,7,8,1.3)}for(let s of[-7,0,7])i.cyl(.36,.32,e(s)+5,n*3.4,-5,s,Qt,6,9,0)}for(let n of[-7,0,7])i.box(8.4,.4,.4,0,e(n)-1.5,n,Qt,6,.04);return i.geo()}var bn={};bn.stall=()=>{let i=new kt;i.box(3.2,.9,1.3,0,0,0,on,1,.04);for(let e of[1,-1])for(let n of[1,-1])i.cyl(.06,.06,2.6,e*1.5,0,n*.7,$t,1,6);for(let e=0;e<7;e++)i.surf((n,s)=>{let r=(s-.5)*2;return Z(-1.9+(e+n)*3.8/7,2.95-Math.abs(r)*.55,r*1.25)},1,6,e%2?"#fff0d4":Qt,5);let t=["#e8632c","#f2c033","#7fb43a","#d63a3a","#e88aa0","#8a5fb0"];for(let e=0;e<18;e++)i.ball(.15,-1.35+e%6*.54,1+.05*(e%2),-.4+Math.floor(e/6)*.4,t[e%6],9,6);return i.geo()};bn.stall2=()=>{let i=new kt;i.box(2.6,1,1.2,0,0,0,Je,1,.04);for(let t of[1,-1])i.cyl(.07,.07,2.9,t*1.25,0,-.5,$t,1,6);for(let t=0;t<5;t++)i.surf((e,n)=>Z(-1.5+(t+e)*.6,2.9-n*.9,-.6+n*2.1),1,3,t%2?"#f4e4bc":_r,5);for(let t=0;t<4;t++)i.cyl(.17,.2,.32,-.9+t*.6,1,0,["#3f7f8f","#d9b25c","#b5523a","#6f9c4a"][t],3,8);return Fn(i,-1.3,2.3,.9),Fn(i,1.3,2.3,.9,"#ff8a3c"),i.geo()};bn.cart=()=>{let i=new kt;i.box(1.5,.5,2.4,0,.75,0,Je,1,.04);for(let t of[1,-1]){i.push(t*.9,.62,.2,0,0,1.5708),i.tube(Array.from({length:14},(e,n)=>[Math.cos(n*.4488)*.58,0,Math.sin(n*.4488)*.58]),.07,$t,1,6,28,!0);for(let e=0;e<4;e++)i.bar([Math.cos(e*.785)*.55,0,Math.sin(e*.785)*.55],[-Math.cos(e*.785)*.55,0,-Math.sin(e*.785)*.55],.035,$t,1,4);i.pop(),i.bar([t*.5,.9,-1.1],[t*.4,.5,-2.6],.05,$t,1,5)}for(let t=0;t<12;t++)i.ball(.26,-.45+t%3*.45,1.35+.1*(t%2),-.9+(t>>2)*.6,["#f0a132","#e8d27a","#7fb43a"][t%3],9,7);return i.geo()};bn.lantern=()=>{let i=new kt;return i.cyl(.45,.4,.3,0,0,0,qe,3,8),i.cyl(.17,.17,1.2,0,.3,0,qe,3,8),i.cyl(.25,.42,.25,0,1.45,0,qe,3,6),i.box(.5,.5,.5,0,1.7,0,Ca,4,.03),i.lathe([[.72,0],[.45,.2],[.1,.38],[0,.55]],0,2.18,0,"#8f8790",3,6),i.geo()};bn.crates=()=>{let i=new kt;return i.box(.9,.8,.9,0,0,0,on,1,.05,.2),i.box(.8,.7,.8,.9,0,.2,Je,1,.05,-.3),i.box(.7,.65,.7,.35,.8,.1,on,1,.05,.5),i.lathe([[.32,0],[.42,.35],[.42,.65],[.32,1],[0,1]],-.95,0,.2,$t,1,12),i.geo()};bn.fence=()=>{let i=new kt;for(let t=0;t<9;t++)i.cyl(.055,.055,1.25+.1*(t%2),-1.8+t*.45,0,0,"#c9a65c",1,5);for(let t of[.45,.95])i.bar([-2,t,0],[2,t,0],.045,"#a8844a",1,5);return i.geo()};bn.pole=()=>{let i=new kt;return i.cyl(.12,.07,12,0,0,0,on,1,7),i.ball(.22,0,12.1,0,Xe,7,8),i.bar([0,11.6,0],[1.4,11.6,0],.05,$t,1,5),i.geo()};var Zf=(i,t)=>()=>{let e=new kt;return e.bar([0,0,0],[0,-.35,0],.015,$t,1,4),Fn(e,0,-.82,0,i,t),e.geo()};bn.lamp=Zf("#ff9a48",1.35);bn.lampR=Zf("#ff5a3a",1.5);bn.boat=()=>{let i=new kt,t=(e,n)=>{let s=(n-.5)*5.6,r=.85*Math.pow(Math.max(0,1-Math.abs(s/2.8)**3),.6),o=(e-.5)*Math.PI;return Z(Math.sin(o)*r,.42-Math.cos(o)*.62*(.55+.45*r)+.5*Math.abs(s/2.8)**3,s)};i.surf(t,12,18,Je,1,{uv:(e,n,s)=>[e*3,s.z]}),i.surf((e,n)=>t(e,n).multiplyScalar(.93).add(Z(0,.06,0)),10,14,on,1,{uv:(e,n,s)=>[e*3,s.z]});for(let e of[-1.2,.6])i.box(1.5,.07,.35,0,.35,e,$t,1,0);return i.surf((e,n)=>{let s=(e-.5)*2.9;return Z(Math.sin(s)*.92,.45+Math.cos(s)*1,-.2+n*2.2)},10,3,"#d9b26a",8,{uv:(e,n,s)=>[s.z,e*3]}),i.bar([.3,.4,-2.2],[.9,1.2,-4],.04,$t,1,5),Fn(i,0,1.1,2.4,"#ffb45c",.8),i.geo()};bn.shrine=()=>{let i=new kt;i.box(3,.6,3,0,0,0,qe,3,.05),i.box(1.6,1.6,1.4,0,.6,0,ts,0,0),i.box(.8,1.1,.1,0,.7,.72,Qt,6,.02),i.push(0,2.1,0),i.surf((t,e)=>{let n=(e-.5)*2;return Z((t-.5)*2.8,1.2*(1-Math.abs(n))**1.5,n*1.5)},4,8,"#000000",2,{uv:(t,e,n)=>[n.x,e*4]}),i.pop();for(let t of[1,-1])i.cyl(.12,.12,2.8,t*1.3,0,3,Qt,6,7);return i.box(3.4,.22,.25,0,2.8,3,Qt,6,.04),i.box(2.9,.16,.18,0,2.3,3,Qt,6,.02),i.geo()};bn.rope=()=>{let i=new kt;return i.surf((t,e)=>{let n=(t-.5)*2,s=e*6.283;return Z(n*8,-1.1*(1-n*n)+.03*Math.sin(s),.03*Math.cos(s))},16,4,"#6b4630",1),i.geo()};bn.rock=()=>{let i=new kt;return i.surf((t,e)=>{let n=t*6.2832,s=e*Math.PI,r=Z(Math.cos(n)*Math.sin(s),Math.cos(s),Math.sin(n)*Math.sin(s)),o=1+.22*Math.sin(r.x*4+1)*Math.cos(r.z*5)+.14*Math.sin(r.y*7+r.x*3);return r.multiplyScalar(o),r.y*=.72,r},14,9,"#a99f9c",3,{close:!0,flip:!0,uv:(t,e,n)=>[n.x*.35+.2,n.y*.3+.2]}),i.geo()};function Kf(i,t){let e=oe(91),n=new Ra(i),s=[],r=br.map(()=>[]),o=()=>r.reduce((y,S)=>y+S.length,0),a=(y,S,E)=>s.some(w=>Math.hypot(w[0]-y,w[1]-S)<w[2]+E),c=(y,S,E,w,A)=>[[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,-1]].map(([M,b])=>{let C=M*E/2,U=b*w/2,D=Math.cos(A),N=Math.sin(A);return[y+C*D+U*N,S-C*N+U*D]}),l=(y,S,E,w,A)=>{let M=br[w],b=Math.min(M.w,M.d)*.5,C=c(y,S,M.w,M.d,E);for(let[H,I]of C)if(Cs(H,I)<(A?.9:.5)||vn(H,I)<9.5||Mn(H,I)<4.5||Math.hypot(H-le.x,I-le.z)<60||Ue(H,I).d<8.2)return!1;let U=Math.max(1,Math.round(Math.max(M.w,M.d)/b/1.6)),D=[];for(let H=0;H<U;H++){let I=U>1?(H/(U-1)-.5)*(Math.max(M.w,M.d)-2*b):0,W=M.w>M.d,Y=W?I:0,J=W?0:I;D.push([y+Y*Math.cos(E)+J*Math.sin(E),S-Y*Math.sin(E)+J*Math.cos(E),b*.97])}if(D.some(H=>a(...H)))return!1;let N=C.map(([H,I])=>t(H,I)),$=Math.min(...N),k=Math.max(...N);return k-$>2.6?!1:(s.push(...D),r[w].push({x:y,y:($+k)/2+.12,z:S,s:.96+.1*e(),rot:E,hue:e(),tint:e(),seed:e(),main:A}),!0)},h=[0,4,1,0,5,1,0,9,1,4,0,7,6,1,0,4],u=[1,7,0,3,6,1,7,2,3,0,1,5],d=0;{let y=[4,9,5,6,4,5,9,4,6,5,4,9],S=ri,E=0;for(let w=6;w<S.length;w+=5)for(let A of[1,-1]){if((w/5|0)%2===(A>0?0:1))continue;let M=S[w],b=br[y[E%y.length]];for(let C of[9,10.2,11.6]){let[U,D]=[M.x+Math.cos(M.yaw)*A*(C+b.d/2),M.z-Math.sin(M.yaw)*A*(C+b.d/2)];if(l(U,D,M.yaw-A*1.5708,y[E%y.length],!0)){E++;break}}}}Eh.slice(0,9).forEach((y,S)=>{let E=S?3.2:5.2;for(let w of[1,-1])for(let A=1;A<y.length;A++){let[M,b]=y[A-1],[C,U]=y[A],D=Math.hypot(C-M,U-b),N=(C-M)/D,$=(U-b)/D;for(let k=0;k<D;k+=1.2){let H=M+N*k,I=b+$*k;if(Xn(H,I)<.15)continue;let W=-$*w,Y=N*w,J=Math.atan2(-W,-Y);for(let mt=0;mt<3;mt++){let At=S?u[Math.floor(e()*u.length)]:h[(d+mt)%h.length],G=(S?E+.9:9)+br[At].d/2+e()*.5;if(l(H+W*G,I+Y*G,J+(e()-.5)*.04,At,!S)){d++;break}}}}});for(let y=0;y<9e3&&o()<330;y++){let S=18+(e()-.5)*360,E=-122+(e()-.5)*290;Xn(S,E)<.3||l(S,E,Math.round(e()*4)*1.5708+.12*Math.sin(S*.02)+(e()-.5)*.3,e()<.04?8:u[Math.floor(e()*u.length)],!1)}for(let[y,S]of[[190,40],[205,72],[186,100],[-196,20],[-214,52],[225,300],[232,330],[-200,300],[-212,336],[120,420],[95,405]]){let E=t(y,S);E>1&&(r[2].push({x:y,y:E,z:S,s:1,rot:e()*6,hue:e(),tint:e(),seed:e()}),s.push([y,S,8]))}br.forEach((y,S)=>n.add(y.f(1),y.f(0),r[S],{near:95}));let f={},g=(y,S,E,w,A=1,M=null)=>{M==null&&(M=t(S,E)),(f[y]||=[]).push({x:S,y:M,z:E,rot:w,s:A,hue:e(),tint:e(),seed:e()})},v=(y,S)=>[y.x+Math.cos(y.yaw)*S,y.z-Math.sin(y.yaw)*S];ri.forEach((y,S)=>{if(!(vn(y.x,y.z)<22||y.u>23.2)){for(let E of[1,-1]){let w=e();if(S%2===(E>0?0:1)){let[A,M]=v(y,E*(6.6+e()*.7));w<.34?g("stall",A,M,y.yaw-E*1.57):w<.52?g("stall2",A,M,y.yaw-E*1.57):w<.62?g("cart",A,M,y.yaw+e()):w<.76?g("crates",A,M,e()*6,1.1):w<.86&&g("lantern",A,M,y.yaw,1.15)}}if(S%5===2){let E=t(y.x,y.z);g("rope",y.x,y.z,y.yaw,1.12,E+10.2);for(let w=-3;w<=3;w++){let A=w*2.2,[M,b]=v(y,A),C=A/8.96;g(w%2?"lamp":"lampR",M,b,y.yaw,1,E+10.2-1.23*(1-C*C))}}}});for(let y=0;y<400;y++){let S=18+(e()-.5)*360,E=-122+(e()-.5)*290,w=Cs(S,E);Xn(S,E)<.3||w<.6||w>4||a(S,E,1.4)||Ue(S,E).d<7.5||vn(S,E)<9||(g(["lantern","fence","crates","fence","cart"][Math.floor(e()*5)],S,E,e()*6.28),s.push([S,E,1.2]))}let m=[];ri.forEach((y,S)=>{if(S%12===8&&vn(y.x,y.z)>14&&y.u<23){let E=t(y.x,y.z)+14.2;g("rope",y.x,y.z,y.yaw,1.2,E);for(let w of[-6.4,-2.2,2.2,6.4]){let[A,M]=v(y,w);m.push({x:A,z:M,y:E-1.32*(1-(w/9.6)**2)})}}});let p=[],x=(y,S,E)=>{g("pole",y,S,E),p.push({x:y,z:S,y:t(y,S)+11.6})};ri.forEach((y,S)=>{if(S%7===3&&vn(y.x,y.z)>20&&y.u<23){let E=S%2?1:-1,[w,A]=v(y,E*8);x(w,A,y.yaw)}});for(let[y,S]of[[-20,6],[-58,8],[20,12],[60,4],[100,-30],[-100,-20]])x(y,S,e()*6);let _=[];for(let[y,S]of[[34,28],[48,52],[22,14],[-78,40],[-96,24],[-70,120],[66,150],[92,88],[110,60],[-110,110],[5,10],[-4,-130],[30,-132],[-62,-126],[56,-146],[-95,-116],[-30,190],[60,196]])t(y,S)<-.4&&((f.boat||=[]).push({x:y,y:0,z:S,rot:e()*6,s:1.1,hue:e(),seed:e()}),_.push([y,S]));for(let[y,S]of[[40,400],[-96,300],[150,210],[160,20],[-140,-190],[200,-150],[70,700],[-40,690],[30,790]])t(y,S)>1&&g("shrine",y,S,e()*6,1.15);for(let y=0;y<2200;y++){let S=(e()-.5)*520,E=-330+e()*1150,w=t(S,E),A=E<240?Mn(S,E):99,M=Ue(S,E).d;if(M<6||M>90)continue;let b=Math.hypot(t(S+2,E)-t(S-2,E),t(S,E+2)-t(S,E-2))/4;!(Math.abs(A)<5&&e()<.5||b>.55&&e()<.6||e()<.03)||Cs(S,E)<1||w<-2||Xn(S,E)>.3||g("rock",S,E,e()*6,.7+2.2*e()*e(),w-.2)}for(let y in f){let S=y.startsWith("lamp");n.add(bn[y](),null,f[y],{far:["boat","pole","shrine"].includes(y)?1e9:S||y==="rope"?420:300,anim:S?"SWING":y==="boat"?"BOB":"",mirror:["boat","pole","rock"].includes(y)})}return n.add(Xf(),null,[{x:le.x,y:le.y,z:le.z,s:1,rot:.12,hue:.01,seed:.3}]),n.add(Qr(1),Qr(0),Qi.map((y,S)=>({x:y.x,y:-.4,z:y.z,s:1,rot:y.yaw,hue:.5,seed:S*.13})),{near:200}),n.add(Yf(),null,[{x:si.x,y:si.y,z:si.z,s:1,rot:si.yaw,hue:.5,seed:.4}]),n.add($f(),null,[{x:As.x,y:7.5,z:As.z,s:1,rot:As.yaw,hue:.5,seed:.2}]),console.log("houses",o(),r.map(y=>y.length).join(" ")),{I:n,placed:s,poles:p,ropes:m,houses:r,boats:_,block:(y,S,E)=>s.some(w=>Math.hypot(w[0]-y,w[1]-S)<w[2]+E+1.5)}}var Rh=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Jf(i){let a=[],c=[],l=[],h=[],u=oe(44),d=[[Fe.z,18],[Fe.z+27,6],[Fe.z-27,5]];for(let p=0;p<=150;p++){let x=Rt(438,600,p/150),_=-70,y=[];for(let S=84;S>=0;S--){let E=Rt(8,121,S/84),w=_,A=4,M=Ci(w,x)>=E;if(M){let b=w;for(;b<A&&Ci(b+3,x)>=E;)b+=3;w=b,A=b+3;for(let C=0;C<4;C++){let U=(w+A)/2;Ci(U,x)>=E?w=U:A=U}_=w}y[S]=[_,E,M]}for(let S=0;S<=84;S++){let[E,w,A]=y[S],M=_e(x*.018+3,w*.016,3)-.45,b=ii(x*.16,w*.16)-.5,C=w*.118+x*.016+M*2.6+b*.22,U=Math.floor(C),D=C-U,N=x*(.062+.05*Rh(U,3))+Rh(U,1)*9+M*1.2+b*.18,$=Math.floor(N),k=Rh($,U),H=1;for(let[J,mt]of d)H=Math.min(H,it(mt-3,mt+4,Math.abs(x-J)));let I=it(438,452,x)*it(600,588,x),W=it(0,.25,D)*.9+it(.72,.9,D)*.9,Y=(.35+k*3.2+W+1.2*(ii(x*.5,w*.5)-.4))*H*I+.15+(1-I)*-2;a.push(A?E+Y:E-1.5,w-0,x),c.push(C,N,H,A?1:0),A&&H>.9&&I>.8&&D>.86&&w>16&&w<116&&u()<.2&&h.push({x:E+Y+.1,y:w-.1,z:x,s:.55+.75*u(),big:u()<.16})}}let f=85;for(let p=0;p<150;p++)for(let x=0;x<84;x++){let _=p*f+x;c[_*4+3]+c[(_+1)*4+3]+c[(_+f)*4+3]+c[(_+f+1)*4+3]<3||l.push(_,_+1,_+f,_+f,_+1,_+f+1)}let g=new ie;g.setAttribute("position",new jt(a,3)),g.setAttribute("aB",new jt(c,4)),g.setIndex(l),g.computeVertexNormals();let v=new pt(g,new yt({side:Ut,uniforms:Vt(),vertexShader:"attribute vec4 aB;varying vec4 vB;varying vec3 vW,vN;void main(){vB=aB;vW=position;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`${Yt}varying vec4 vB;varying vec3 vW,vN;void main(){vec3 n=normalize(vN);if(n.x<0.)n=-n;vec2 q=vW.zy;float b1=texture(tBrush,vec2(q.x*.030,q.y*.052)).g-.5,b2=texture(tBrush,q.yx*vec2(.075,.11)).r-.5,nz=texture(tN,q*.030).r-.5,nf=texture(tN,q*.09).g-.5;
   float bed=vB.x+b2*.10+nf*.10,id=floor(bed),f=fract(bed),bx=vB.y+b2*.06+nf*.08,jd=floor(bx),g=fract(bx),tn=h12(vec2(jd+37.,id+11.)),sb=h12(vec2(floor(bx*2.+id),floor(bed*2.)));float t=.50+(tn-.5)*.62+(sb-.5)*.16+b1*.60+b2*.26;
   vec3 c=mix(vec3(.17,.135,.28),vec3(.42,.28,.31),smoothstep(.05,.36,t));c=mix(c,vec3(.74,.49,.34),smoothstep(.34,.68,t));c=mix(c,vec3(.97,.77,.53),smoothstep(.68,1.02,t));
   float und=smoothstep(.17,.02,f),top=smoothstep(.80,.90,f),cr=smoothstep(.055,.0,min(g,1.-g)-.01)*(1.-top);c=mix(c,vec3(.15,.11,.25),und*.75+cr*.8);c=mix(c,vec3(1.,.84,.60),smoothstep(.66,.80,f)*(1.-top)*.45);
   float ms=top*smoothstep(-.20,.02,nz+nf*.5+(tn-.5)*.4)+smoothstep(.12,.26,nz+b1*.35)*.65*smoothstep(.15,.5,f);ms=max(ms,smoothstep(.50,.75,n.y+nf*.4));vec3 gr=mix(vec3(.07,.26,.07),vec3(.36,.58,.11),smoothstep(-.35,.45,b2+b1+(f-.9)*3.));c=mix(c,gr,clamp(ms,0.,1.)*.92);
   float wet=1.-vB.z;c=mix(c,c*vec3(.34,.42,.52),wet*.85);vec3 nn=normalize(n+vec3(0.,top*.8-und*.9,(g-.5)*.35+b1*.5)+vec3(0.,b2,b1)*.35);float vis=sunVis(vW,n);vec3 o=paint(c,nn,vis,.62+.38*smoothstep(0.,.35,f));float rim=pow(1.-max(dot(n,normalize(uCam-vW)),0.),3.);o+=uSunCol*rim*vis*c*.25;gl_FragColor=vec4(air(o,vW),1.);}`}));v.layers.enable(1),v.name="cliff",i.add(v);let m=new pt(g,$i("void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",{}));return m.layers.set(3),m.layers.enable(4),i.add(m),h}var jf=[[47.4,13.9,43],[43,18,39],[39,22.1,35.6]],Pa=Math.PI/180,Pi=-43*Pa,Er="#b6a898",eo="#a1969c",Qf=[-63*Pa,55],to=(i,t)=>[le.x+Math.sin(i)*t,le.z+Math.cos(i)*t];function td(i,t,e,n=0){let s=i-le.x,r=t-le.z,o=Math.hypot(s,r);if(o>64)return!1;let a=Math.atan2(s,r);if(Math.abs(a-Pi)*o<4.6+n&&o<61)return!0;let c=to(...Qf);if(Math.hypot(i-c[0],t-c[1])<5.5+n)return!0;for(let[l,h,u]of jf)if(o<l+1.2+n&&o>u-.5&&h>e-.4)return!0;return!1}function Ch(i,t,e,n,s=0,r=1){i.push(t,e,n,s,0,0,r),i.box(1.1,.35,1.1,0,0,0,eo,3,.06),i.cyl(.26,.22,1.35,0,.35,0,Er,3,8,0),i.box(.86,.22,.86,0,1.7,0,eo,3,.05),i.box(.62,.62,.62,0,1.92,0,"#ffd27a",10,.03);for(let o of[1,-1])for(let a of[1,-1])i.box(.13,.62,.13,o*.31,1.92,a*.31,Er,3,0);i.lathe([[.86,0],[.7,.18],[.3,.5],[.1,.62]],0,2.54,0,eo,3,6),i.ball(.15,0,3.22,0,Er,3,8,1.3),i.pop()}function ed(i,t,e){let n=oe(91),s=new kt,r=(x,_)=>t(...to(x,_));jf.forEach(([x,_,y],S)=>{let E=_-4.6,w=A=>x+.12*Math.sin(A*23+S)+.08*Math.sin(A*51);for(let A=0;A<12;A++){let M=b=>(A+b)*30*Pa;s.surf((b,C)=>{let U=M(b),D=w(U)+.55*(1-C)**1.6;return Z(Math.sin(U)*D,E+C*(_-E),Math.cos(U)*D)},14,5,S%2?"#b09fa0":Er,3,{uv:(b,C,U)=>[M(b)*x*.62,U.y*.62],ao:(b,C)=>.62+.38*C}),s.surf((b,C)=>{let U=M(b),D=C*3,N=Math.min(2,Math.floor(D)),$=D-N,k=[[.18,-.34],[.18,.1],[-.62,.12],[-.62,-.05]],H=w(U)+k[N][0]+(k[N+1][0]-k[N][0])*$;return Z(Math.sin(U)*H,_+k[N][1]+(k[N+1][1]-k[N][1])*$,Math.cos(U)*H)},14,3,"#cbbca6",3,{uv:(b,C)=>[M(b)*x*.5,C*.4]}),s.surf((b,C)=>{let U=M(b),D=w(U)-.5-C*(x-y+.6);return Z(Math.sin(U)*D,_+.02+.15*Math.sin(C*3.1),Math.cos(U)*D)},14,3,"#6da83a",9)}for(let A=-180;A<180;A+=1.9+1.1*n()){let M=A*Pa;if(!(Math.abs(M-Pi)*x<4.2)){for(let[b,C]of[[1.5+.5*n(),0],[3+.5*n(),0]]){let[U,D]=to(M+.01*n(),x-b);t(U,D)>_+.3||b>2&&n()<.45||e.push({x:U,y:_-.05,z:D,s:b>2?.62+.3*n():.5+.22*n(),big:C,garden:1})}if(n()<.13){let[b,C]=to(M,x-2.4);t(b,C)<_&&e.push({x:b,y:_-.1,z:C,s:1.35+.35*n(),big:1,garden:1})}}}}),s.push(0,0,0,Pi);let o=33,a=52.2,c=34.4,l=r(Pi,a),h=24.9,u=x=>l+(h-l)*x;for(let x=0;x<o;x++){let _=x/(o-1),y=a+(c-a)*_;s.box(5.6,3.2,.62,0,u(_)-3,y,x%2?"#d2c4ae":"#c3b4a4",3,.05)}for(let x of[1,-1]){s.surf((_,y)=>{let S=_*3,E=Math.min(2,Math.floor(S)),w=S-E,A=[[2.75,-3.4],[2.75,.65],[3.5,.65],[3.5,-3.4]],M=A[E][0]+(A[E+1][0]-A[E][0])*w,b=A[E][1]+(A[E+1][1]-A[E][1])*w;return Z(x*M,u(y)+b,a+.3+(c-a)*y)},3,18,eo,3,{flip:x<0,uv:(_,y,S)=>[S.z*.5,S.y*.5+_]});for(let _ of[0,.27,.53,.8]){let y=a+(c-a)*_;s.box(1.5,3.8,1.5,x*3.3,u(_)-2.9,y,Er,3,.07),Ch(s,x*3.3,u(_)+.9,y,0,.95)}for(let _ of[55.5,59.5])Ch(s,x*3.6,r(Pi,_)-.1,_,0,1.1)}for(let x=0;x<9;x++)s.box(3.4+.5*n(),.5,.95,(n()-.5)*.4,r(Pi,53.4+x*1.15)-.4,53.4+x*1.15,x%2?"#cdbfae":"#b9acab",3,.08,(n()-.5)*.1);s.push(0,24.3,33.4),s.box(7.4,4.4,2.2,0,0,0,"#fbf3e4",0,0),s.box(4.3,3.5,2.4,0,.1,0,$t,1,.04);for(let x of[-1,1]){s.box(.5,4.3,2.6,x*2.4,0,0,Je,1,.04);for(let _ of[.9,2.4])s.ball(.16,x*.5,_,1.25,Xe,7,8)}s.box(5.6,.55,2.6,0,3.6,0,Je,1,.04),we(s,0,4.3,0,7.8,2.6,1.9,1.1,{lift:.5});for(let x of[1,-1])ai(s,x,7.8,2.6,1.8,4.3,"#fbf3e4",1.45);s.pop(),s.pop();let[d,f]=Qf,g=r(d,f)+.35;s.push(Math.sin(d)*f,g,Math.cos(d)*f,d+.55),s.box(7.4,1.6,6.8,0,-1.2,0,Er,3,.06);for(let x=0;x<3;x++)s.box(3,.3,.6,0,-.2-x*.28,3.7+x*.5,eo,3,.03);s.box(4.6,3,3.8,0,.4,-.3,"#fbf0dc",0,0),s.box(2.2,2.3,.2,0,.5,1.66,"#ffcf78",10,0);for(let x=0;x<5;x++)s.box(.1,2.3,.16,-1+x*.5,.5,1.74,Qt,6,0);for(let x of[-2.9,-1.3,1.3,2.9])for(let _ of[2.5,-2.6])s.cyl(.17,.16,3.4,x,.4,_,Qt,6,10,0);for(let x of[2.5,-2.6])s.box(6.6,.32,.32,0,3.5,x,Qt,6,.03);for(let x of[-3,3])s.box(.32,.32,5.6,x,3.5,0,Qt,6,.03);we(s,0,3.75,0,6.6,5.8,3,1.3,{lift:.9,ridge:2.6}),s.tube([[-2.6,3.2,2.75],[-1.3,2.75,2.8],[0,2.6,2.8],[1.3,2.75,2.8],[2.6,3.2,2.75]],.16,"#d8b468",8,8,20),s.ball(.3,0,7,0,Xe,7,8,1.4);for(let x of[1,-1])Ch(s,x*4.6,-.4,4.6,0,1);s.pop(),i.add(s.geo(),null,[{x:le.x,y:0,z:le.z,s:1,rot:0,seed:.3}]);let v=Qr(0),[m,p]=to(Pi,57.4);i.add(v,null,[{x:m,y:r(Pi,57.4)+.4,z:p,s:.4,rot:Pi,seed:.6}])}var nd="vec2 bend(vec2 b,float y,float k){float g=gust(b);vec2 o=vec2(.83,.55)*(.12+.55*g*g)+vec2(sin(uTime*3.1+k*40.),cos(uTime*2.6+k*31.))*.07;vec2 r=b-uHero.xz;float d=dot(r,r),h=uHero.y-y,al=dot(r,uHeroF.xz);float w=exp(-d/(16.+h*3.))*smoothstep(15.,2.,h)+.6*exp(-pow(dot(r,vec2(-uHeroF.z,uHeroF.x)),2.)/12.)*smoothstep(1.,-4.,al)*exp(min(al,0.)*.07)*smoothstep(12.,2.,h);o+=normalize(r+1e-3)*w*1.5-uHeroF.xz*w*.9;return o;}",id=i=>{let t=[],e=[],n=[];for(let r=0;r<i;r++){let o=r/i*Math.PI,a=Math.cos(o)*.5,c=Math.sin(o)*.5,l=t.length/3;t.push(-a,0,-c,a,0,c,a,1,c,-a,1,-c),e.push(0,0,1,0,1,1,0,1),n.push(l,l+1,l+2,l,l+2,l+3)}let s=new De;return s.setAttribute("position",new jt(t,3)),s.setAttribute("uv",new jt(e,2)),s.setIndex(n),s};function sd(i,t){let s=Math.floor(117.94871794871794),r=id(2),o=new Float32Array(s*s*2);for(let l=0;l<s;l++)for(let h=0;h<s;h++)o[(l*s+h)*2]=h,o[(l*s+h)*2+1]=l;r.setAttribute("iA",new rn(o,2)),r.instanceCount=s*s;let a={value:t},c=new pt(r,new yt({side:Ut,uniforms:Vt({tLeaf:a}),vertexShader:`${Be}${nd}attribute vec2 iA;varying vec3 vW;varying vec2 vU;varying vec4 vI;void main(){vec2 c0=floor(uCam.xz/${.78}),c=c0+mod(iA-c0,${s.toFixed(1)});c-=${s.toFixed(1)}*step(${(s/2).toFixed(1)},c-c0);vec2 h=h22(c+400.),b=(c+h)*${.78};float k=h12(c*1.7+90.);vec4 H=hAt(b),M=textureLod(tMask,(b-uHR.xy)*uHR.zw,0.);float d=distance(b,uCam.xz);float s=smoothstep(${46 .toFixed(1)},${(46*.62).toFixed(1)},d)*smoothstep(.75,.35,length(H.yz))*smoothstep(.9,2.2,M.r)*smoothstep(2.4,4.6,M.g)*step(M.a,.35)*step(1.2,H.x);float cl=textureLod(tN,b*.03,0.).g;s*=smoothstep(.30,.60,cl+k*.25);float rz=step(221.,b.y)*step(b.y,395.)*step(-178.,b.x)*step(b.x,210.);s*=1.-rz*step(abs(b.x-12.),400.)*step(7.,abs(b.x-12.)+200.);if(s<.05){gl_Position=vec4(2.);return;}
   float fl=step(.50,M.b)*step(.80,k);float ht=(fl>.5?.85:.55+.55*k)*s;vec3 p=vec3(position.x*(.95+.5*k),position.y*ht,position.z*(.95+.5*k));float a=k*6.28;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;vec2 o=bend(b,H.x,k)*position.y*position.y*ht;p.xz+=o;p.y-=dot(o,o)*.45/max(ht,.2);p+=vec3(b.x,H.x-.07,b.y);vW=p;vU=uv;vI=vec4(b,fl,k);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${Yt}${Ta}uniform sampler2D tLeaf;varying vec3 vW;varying vec2 vU;varying vec4 vI;void main(){vec2 u=vec2((vI.z>.5?2.:3.)+vU.x,1.-vU.y*.97+0.)*vec2(.25,.5);u.y+=.5;u.y=min(u.y,.997);vec4 t=texture(tLeaf,u);if(t.a<.45)discard;vec3 c=grassCol(vI.xy,vW.y);c*=(.62+.62*vU.y)*(.78+.5*t.r);if(vI.z>.5&&t.b>.25){float h=texture(tN,vI.xy*.0045+.7).r;c=(h>.54?vec3(.98,.46,.62):h>.47?vec3(1.,.95,.85):vec3(1.,.78,.16))*(.5+.7*t.r);}vec3 n=normalize(vec3(0.,1.,0.)+.25*uSun);float vis=sunVis(vW,n);vec3 V=normalize(vW-uCam);vec3 o=paint(c,n,vis,.6+.4*vU.y);o+=c*uSunCol*vis*vU.y*(.10+.75*pow(max(dot(normalize(vec3(V.x,0.,V.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),3.));gl_FragColor=vec4(air(o,vW),1.);}`}));return c.frustumCulled=!1,c.name="grass",i.add(c),c}var Ox=(i,t)=>{let e=Math.floor(i/27+t*.37),n=(e*e*7.13+e*3.77+t*5.31+t*e*1.93)*.731;return Math.abs(i-12)>15&&n-Math.floor(n)>.46};function rd(i,t,e){let n=oe(71),s=[];for(let a=224;a<392;a+=1)for(let c=-90;c<120;c+=1.25){let l=c+(n()-.5)*.3,h=a+(n()-.5)*.25,u=Math.floor(Nn(l,h)/mn),d=Nn(l,h)/mn-u;if(!Ox(l,u)||d<.1||d>.93)continue;let f=Ue(l,h).d;f>64||f>34&&n()<.5||Ri(l,h)<.7||s.push(l,u*mn-.06,h,n())}for(let[a,c]of e)for(let l=1;l<c.length;l++){let[h,u]=c[l-1],[d,f]=c[l],g=Ue(h,u).d;if(g>48)continue;let v=Math.hypot(d-h,f-u)*(g<22?4.5:2);for(let m=v-(n()<v%1?0:1);m>0;m--){let p=n(),x=(n()+n()-1)*1.5,_=(n()+n()-1)*1.5;s.push(h+(d-h)*p+x,a*mn+.38-.16*(x*x+_*_),u+(f-u)*p+_,n())}}let r=id(2);r.setAttribute("iA",new rn(new Float32Array(s),4)),r.instanceCount=s.length/4,console.log("rice",s.length/4);let o=new pt(r,new yt({side:Ut,uniforms:Vt({tLeaf:{value:t}}),vertexShader:`${Be}${nd}attribute vec4 iA;varying vec3 vW;varying vec2 vU;varying float vK;void main(){float k=iA.w,h=.75+.35*k;vec3 p=position*vec3(.95,h,.95);float a=k*6.28;p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;vec2 o=bend(iA.xz,iA.y,k)*position.y*position.y*h;p.xz+=o;p+=iA.xyz;vW=p;vU=uv;vK=k;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`${Yt}uniform sampler2D tLeaf;varying vec3 vW;varying vec2 vU;varying float vK;void main(){vec2 u=vec2(3.+vU.x,1.-vU.y*.97)*vec2(.25,.5);u.y=min(u.y+.5,.997);vec4 t=texture(tLeaf,u);if(t.a<.42)discard;vec3 c=mix(vec3(.16,.46,.05),vec3(.50,.74,.10),vU.y*.7+.3*vK)*(.7+.6*t.r);vec3 n=normalize(vec3(0.,1.,0.)+.2*uSun);float vis=sunVis(vW,n);vec3 V=normalize(vW-uCam);vec3 o=paint(c,n,vis,.55+.45*vU.y);o+=c*uSunCol*vis*vU.y*(.12+.7*pow(max(dot(normalize(vec3(V.x,0.,V.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),3.));gl_FragColor=vec4(air(o,vW),1.);}`}));return o.frustumCulled=!1,o.name="shoots",o.layers.enable(1),i.add(o),o}var Hx=`${Yt}varying vec3 vW,vN;varying vec3 vF;uniform float uL;void main(){vec3 V=normalize(uCam-vW),n=normalize(vN);if(n.x<0.)n=-n;float t=uTime,x=vF.x,s=vF.y;float y=s*(.4+.6*s)*1.0;float a=texture(tBrush,vec2(s*.62-t*.34,x*.060+uL*.37)).g,b=texture(tBrush,vec2(s*1.15-t*.52,x*.15+uL*.2)).r,w=texture(tN,vec2(x*.045+uL*.2,s*.22-t*.16)).r,f=texture(tN,vec2(x*.13,s*.55-t*.50)).b;
 float th=.44+(w-.5)*2.1+(a-.5)*1.5+(b-.5)*.95;float ed=min(vF.z,1.-vF.z);float cut=smoothstep(0.,.16,ed+(w-.5)*.30+(b-.5)*.10)*smoothstep(-.02,.04,s)*smoothstep(1.,.94,s);float al=cut*(uL<.5?1.:smoothstep(.30,.62,th+.15*s));if(al<.02)discard;
 vec3 c=mix(vec3(.13,.40,.60),vec3(.36,.70,.84),smoothstep(.05,.42,th));c=mix(c,vec3(.62,.82,.90),smoothstep(.38,.60,th));c=mix(c,vec3(.98),smoothstep(.62,.92,th+f*.2));c=mix(c,vec3(.92,.97,1.),smoothstep(.10,.0,s)*.4+smoothstep(.78,1.10,s+f*.2)*.7);c*=vec3(.60,.66,.74);
 n=normalize(n+vec3(0.,0.,(w-.5)*2.4+(a-.5)*1.2));float vis=sunVis(vW+vec3(1.,0.,0.),vec3(1.,0.,0.));vis=mix(.35,1.,vis);vec3 o=paint(c,n,vis,1.);gl_FragColor=vec4(air(o,vW),al*(uL<.5?1.:.92));}`;function no(i,t,e,n,s,r){let c=[],l=[],h=[],u=[],d=oe(r);for(let v=0;v<=22;v++){let m=v/22,p=i+(m-.5)*2*t,x=.55*Math.sin(m*19+r)+.4*Math.sin(m*43+r*2),_=-60,y=null,S=[];for(let E=0;E<=46;E++){let w=E/46,A=e+.5-(e+.5-n)*w*(.35+.65*w),M=-70;for(let C=-66;C<4;C+=1)Ci(C,p)>=A-.4&&(M=C);E===0&&(M=Math.max(M,-50));let b=_+(E?.2*Math.sqrt(w+.02):0);_=Math.max(M+1.1,E?b:M-1),S.push([_+s*Math.sqrt(w)+x*Tt(w*3),A,w])}y=S;for(let[E,w,A]of y)c.push(E,w,p+(m-.5)*2.5*A),l.push(p,A,m)}let f=47;for(let v=0;v<22;v++)for(let m=0;m<46;m++){let p=v*f+m;u.push(p,p+1,p+f,p+f,p+1,p+f+1)}let g=new ie;return g.setAttribute("position",new jt(c,3)),g.setAttribute("aF",new jt(l,3)),g.setIndex(u),g.computeVertexNormals(),g}var kx=`${Be}attribute vec4 iA,iB;varying vec2 vQ;varying vec3 vW;varying vec4 vI;varying float vAl;uniform float uKind;
 void main(){vec2 q=position.xy;float life=fract(uTime*iB.x+iB.y);vec3 p=iA.xyz;float sz=iA.w;float g=gust(p.xz);vec2 wd=vec2(.83,.55);
  if(uKind<.5){sz*=.55+.75*life;p.y+=life*iB.z;p.xz+=wd*life*(2.+3.*g)+vec2(sin(iB.y*40.+uTime*.3),cos(iB.y*50.+uTime*.27))*1.6;vAl=sin(life*3.1416)*iB.w;}
  else{sz*=.35+1.5*pow(life,.8);p.y+=12.*pow(life,.75);p.xz+=wd*life*life*(9.+9.*g)+vec2(sin(life*5.+iB.y*40.),cos(life*4.+iB.y*30.))*.5*life;vAl=smoothstep(0.,.08,life)*pow(1.-life,1.3)*iB.w;}
  float a=iB.y*6.28+uTime*.06*(iB.y-.5);vec2 r=mat2(cos(a),sin(a),-sin(a),cos(a))*q;vQ=q;vI=iB;vec4 v=viewMatrix*vec4(p,1.);v.xy+=r*sz;vW=p+vec3(0.,r.y*sz*.6,0.);vAl*=smoothstep(2.,12.,-v.z);gl_Position=projectionMatrix*v;}`,Vx=`${Yt}varying vec2 vQ;varying vec3 vW;varying vec4 vI;varying float vAl;uniform float uKind;void main(){float r=length(vQ);if(r>1.)discard;float n=texture(tN,vQ*.13+vI.y*7.+uTime*.006).r,b=texture(tBrush,vQ*.16+vI.y*3.).g;float a=smoothstep(1.,.15,r+(n-.5)*.9+(b-.5)*.35);a*=vAl;vec2 sd=normalize((viewMatrix*vec4(uSun,0.)).xy+1e-4);float l=smoothstep(-.7,.8,dot(vQ,sd)+(n-.5));vec3 c=uKind<.5?mix(vec3(.62,.74,.93),vec3(1.14,1.02,.86),l):mix(vec3(.62,.62,.80),vec3(1.10,.98,.84),l);float vis=mix(.55,1.,sunVisFar(vW,vec3(0.,1.,0.)));gl_FragColor=vec4(air(c*vis,vW),clamp(a,0.,1.));}`;function od(i,t,e){let n=new De;n.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let s=[],r=[];for(let a of t)s.push(...a.slice(0,4)),r.push(...a.slice(4));n.setAttribute("iA",new rn(new Float32Array(s),4)),n.setAttribute("iB",new rn(new Float32Array(r),4)),n.instanceCount=t.length;let o=new pt(n,new yt({transparent:!0,depthWrite:!1,uniforms:Vt({uKind:{value:e}}),vertexShader:kx,fragmentShader:Vx}));return o.frustumCulled=!1,o.layers.set(2),o.renderOrder=22,i.add(o),o}function ad(i){let t=oe(12),e=new Ie;i.add(e);let n=(a,c,l)=>{let h=new pt(a,new yt({transparent:!0,side:Ut,uniforms:Vt({uL:{value:c}}),vertexShader:"attribute vec3 aF;varying vec3 vW,vN,vF;void main(){vW=position;vN=normal;vF=aF;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Hx}));return h.layers.enable(1),h.renderOrder=l,h.frustumCulled=!1,i.add(h),h};n(no(Fe.z,15,Fe.top,Ne.y-1,0,1),0,9),n(no(Fe.z+1,12.5,Fe.top,Ne.y-1,2.2,5),1,10),n(no(Fe.z-2,8,Fe.top,Ne.y-1,4,9),2,11),n(no(Fe.z+27,3.4,Fe.top-3,Ne.y-2,.5,4),1,9),n(no(Fe.z-27,2.6,Fe.top-12,Ne.y-2,.5,7),1,9);let s=[];for(let a=0;a<64;a++){let c=a<46,l=t();s.push(-24+(t()-.35)*(c?22:10),Ne.y+(c?t()*7:10+t()*34),Fe.z+(t()-.5)*(c?44:26),c?7+9*t():5+5*t()),s.push(.07+.06*t(),l,9+8*t(),c?.34:.2)}let r=[];for(let a=0;a<s.length;a+=8)r.push(s.slice(a,a+8));od(i,r,0);let o=new pt(new hr(2,2),new yt({transparent:!0,depthWrite:!1,blending:Vo,uniforms:Vt(),vertexShader:"varying vec2 q;varying vec3 vW;void main(){q=position.xy;vec3 c=vec3(-20.,10.,474.);vec3 d=normalize(vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z));vec3 r=vec3(d.z,0.,-d.x);vW=c+r*q.x*46.+vec3(0.,q.y*46.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`${Yt}varying vec2 q;varying vec3 vW;void main(){float r=length(q),x=(r-.80)/.13;if(x<-.4||x>1.4||q.y<-.1)discard;vec3 c=clamp(abs(fract(vec3(x*.80+.0,x*.80+.66,x*.80+.33)+.02)*6.-3.)-1.,0.,1.);c=mix(vec3(1.),c,.82);float a=smoothstep(-.25,.2,x)*smoothstep(1.25,.8,x);float n=texture(tN,q*.5+uTime*.01).r;float an=atan(q.y,q.x);a*=smoothstep(.15,.8,an)*smoothstep(3.0,2.3,an)*(.35+1.2*n);a*=smoothstep(16.,60.,distance(uCam,vW))*smoothstep(330.,120.,distance(uCam,vW));gl_FragColor=vec4(c*a*.40,1.);}`}));o.frustumCulled=!1,o.layers.set(2),o.renderOrder=23,i.add(o)}function cd(i,t){let e=oe(6),n=[],s=(o,a,c,l=1)=>{let h=.1+.04*e(),u=e();for(let d=0;d<11;d++)n.push([o,a,c,1.5*l,h,(u+d/11)%1,0,.55])},r=(o,a,c,l)=>[o.x+(a*Math.cos(o.rot)+l*Math.sin(o.rot))*o.s,o.y+c*o.s,o.z+(-a*Math.sin(o.rot)+l*Math.cos(o.rot))*o.s];for(let o of t.houses[9])s(...r(o,3.6,12.4,-3),1.7);t.houses[2].forEach(o=>s(...r(o,1,9.4,0),1.3)),t.houses[6].forEach((o,a)=>a%2||s(...r(o,0,8.3,0),1.1)),t.houses[7].forEach((o,a)=>a%3||s(...r(o,2,7.6,0),1)),n.length&&od(i,n,1)}var Ua=0,ld=1,hd=2,Ia=3,ud=4,wr=6e3,Wx=`${Be}attribute vec4 iA,iB,iC;varying vec2 vQ;varying vec3 vW,vN;varying vec4 vI;varying float vAl;
void main(){float a=uTime-iA.w,l=a/iB.w;if(a<0.||l>=1.||iB.w<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}float ty=iC.x,sz=iC.y,sd=iC.z;vec3 v=iB.xyz,p=iA.xyz;float k=ty==1.?.9:ty==4.?2.6:2.2,g=ty==1.?-13.:ty==2.?.5:ty==4.?.0:-1.5;float e=(1.-exp(-k*a))/k;p+=v*e;p.y+=g*(ty==1.?.5*a*a:(a-e)/k*1.6);vec2 wd=vec2(.83,.55);if(ty!=1.&&ty!=4.){float gs=gust(p.xz);p.xz+=wd*(a-e)*(1.6+3.*gs);p+=vec3(sin(a*2.6+sd*40.),.5*sin(a*3.3+sd*50.),cos(a*2.2+sd*30.))*.34*min(a,1.);}
 vec2 q=position.xy;vQ=q;vI=iC;vAl=1.;vec4 c;if(ty==0.||ty==3.){float w=a*(3.5+5.*fract(sd*17.))+sd*40.,u=a*(2.+4.*fract(sd*31.))+sd*70.;vec3 X=vec3(cos(w),sin(w)*cos(u),sin(w)*sin(u)),Y=vec3(-sin(w),cos(w)*cos(u),cos(w)*sin(u));vAl=smoothstep(0.,.04,l)*smoothstep(1.,.85,l);vec3 o=(X*q.x*.72+Y*q.y)*sz*vAl;vN=normalize(cross(X,Y));vW=p+o;c=viewMatrix*vec4(vW,1.);}
 else{c=viewMatrix*vec4(p,1.);float s=sz;vec2 o=q;if(ty==1.){vec3 vv=v*exp(-k*a);vv.y+=g*a;vec2 d=(viewMatrix*vec4(vv,0.)).xy;float L=length(d);d=L>.01?d/L:vec2(0.,1.);o=d*q.y*(1.+min(L*.09,2.2))+vec2(-d.y,d.x)*q.x;s*=1.-.45*l;vAl=smoothstep(1.,.5,l);}else if(ty==2.){s*=.5+1.6*sqrt(l);float r=sd*40.+a;o=mat2(cos(r),sin(r),-sin(r),cos(r))*q;vAl=smoothstep(0.,.10,l)*pow(1.-l,1.4)*iC.w;}else{s*=sin(min(1.,l*1.1)*3.1416)*(1.-.3*l);float r=a*3.+sd*9.;o=mat2(cos(r),sin(r),-sin(r),cos(r))*q;}c.xy+=o*s;vW=p;vN=vec3(0.,1.,0.);}
 vAl*=ty==2.?smoothstep(3.5,10.,-c.z):ty==1.?smoothstep(2.2,6.5,-c.z):smoothstep(.35,1.3,-c.z);gl_Position=projectionMatrix*c;}`,fd=`${Yt}${ha}varying vec2 vQ;varying vec3 vW,vN;varying vec4 vI;varying float vAl;void main(){float ty=vI.x,sd=vI.z,r=length(vQ);vec3 c;float a=1.;
 if(ty==0.||ty==3.){vec2 q=vQ;float w=.62*sqrt(max(0.,1.-q.y*q.y))*(1.+.25*q.y);if(abs(q.x)>w)discard;if(ty==0.&&q.y>.72&&abs(q.x)<(q.y-.72)*.75)discard;vec3 b=ty==0.?mix(vec3(1.,.50,.66),vec3(1.,.86,.90),fract(sd*7.)):fract(sd*7.)<.5?vec3(.30,.60,.10):vec3(.93,.45,.10);b*=.86+.24*smoothstep(-.8,.8,q.y);vec3 n=normalize(vN),V=normalize(uCam-vW);if(dot(n,V)<0.)n=-n;float vis=sunVisFar(vW,n);c=paint(b,n,vis,1.)+b*uSunCol*vis*(.22+.5*pow(max(dot(-V,uSun),0.),2.));}
 else if(ty==1.){a=smoothstep(1.,.55,r);c=mix(vec3(.72,.86,1.),vec3(1.22,1.14,1.),smoothstep(-.6,.7,vQ.y+fract(sd*9.)-.5));a*=.92;}
 else if(ty==2.){float n=texture(tN,vQ*.16+sd*9.).r,b=texture(tBrush,vQ*.2+sd*5.).g;a=smoothstep(1.,.25,r+(n-.5)*1.1+(b-.5)*.5);c=mix(vec3(.74,.84,1.),vec3(1.16,1.08,.95),smoothstep(-.6,.6,vQ.y+(n-.5)));}
 else{float s=max(0.,1.-abs(vQ.x*vQ.y)*22.-r*.9);a=s;c=mix(vec3(1.9,1.35,.45),vec3(2.2,2.1,1.8),s);}
 a*=vAl*seen();if(a<.01)discard;gl_FragColor=vec4(grade(air(c,vW)),a);}`,La=class{constructor(t){let e=new De;e.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),this.d=new Float32Array(wr*12);let n=this.b=new Dn(this.d,12);n.setUsage(ni),["iA","iB","iC"].forEach((r,o)=>e.setAttribute(r,new Ze(n,4,o*4))),e.instanceCount=wr;let s=new pt(e,new yt({transparent:!0,depthWrite:!1,side:Ut,uniforms:Vt(),vertexShader:Wx,fragmentShader:fd}));s.frustumCulled=!1,s.layers.set(6),s.renderOrder=26,t.add(s),this.i=0,this.lo=wr,this.hi=-1}add(t,e,n,s,r,o,a,c,l,h,u=1,d=zt.uTime.value){let f=this.i;this.d.set([e,n,s,d,r,o,a,c,t,l,h,u],f*12),this.lo=Math.min(this.lo,f),this.hi=Math.max(this.hi,f),this.i=(f+1)%wr}flush(){this.hi<0||(this.b.clearUpdateRanges(),this.b.addUpdateRange(this.lo*12,(this.hi-this.lo+1)*12),this.b.needsUpdate=!0,this.lo=wr,this.hi=-1)}clear(){this.d.fill(0),this.lo=0,this.hi=wr-1,this.i=0}};function dd(i,t=900){let e=oe(3),n=new De;n.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]);let s=new Float32Array(t*4);for(let o=0;o<t*4;o++)s[o]=e();n.setAttribute("iA",new rn(s,4)),n.instanceCount=t;let r=new pt(n,new yt({side:Ut,transparent:!0,depthWrite:!1,uniforms:Vt(),vertexShader:`${Be}attribute vec4 iA;varying vec2 vQ;varying vec3 vW,vN;varying vec4 vI;varying float vAl;void main(){vec3 B=vec3(90.,46.,90.);float t=uTime;vec3 o=iA.xyz*B+vec3(.83,0.,.55)*t*(3.+2.*iA.w)-vec3(0.,t*(.5+.8*iA.w),0.);o+=vec3(sin(t*1.3+iA.w*60.),.6*sin(t*1.9+iA.x*50.),cos(t*1.1+iA.y*40.))*.9;vec3 p=uCam+mod(o-uCam,B)-.5*B;float w=t*(2.5+4.*iA.w)+iA.x*40.,u=t*(1.5+3.*iA.y)+iA.z*70.;vec3 X=vec3(cos(w),sin(w)*cos(u),sin(w)*sin(u)),Y=vec3(-sin(w),cos(w)*cos(u),cos(w)*sin(u));vec2 q=position.xy;vec3 e=abs(p-uCam)/(.5*B);float fa=smoothstep(1.,.7,max(e.x,max(e.y,e.z)))*smoothstep(1.2,3.2,distance(p,uCam));float ridge=smoothstep(560.,620.,uCam.z),lake=smoothstep(230.,190.,uCam.z)*smoothstep(0.,30.,uCam.z);fa*=step(iA.w,.30+.70*ridge+.0*lake);vec3 W=p+(X*q.x*.72+Y*q.y)*(.11+.08*iA.z)*fa;vQ=q;vW=W;vN=normalize(cross(X,Y));vI=vec4(iA.y<.78?0.:3.,0.,iA.w,0.);vAl=1.;gl_Position=fa<.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(W,1.);}`,fragmentShader:fd}));r.frustumCulled=!1,r.layers.set(6),r.renderOrder=24,i.add(r)}var Da=class{constructor(t){this.P=t,this.r=oe(99),this.F=new L,this.q=0}run(t,e,n){let s=this.r,r=this.P,o=this.F.copy(t.v).normalize(),a=Math.cos(t.yaw),c=-Math.sin(t.yaw),l=_=>{let y=_*e;return Math.floor(y)+(s()<y%1?1:0)},h=_=>(s()-.5)*2*_,u=t.u,d=t.p,f=t.v.length(),g=it(.2,.8,u)*it(3.3,2.7,u)+.8*it(8.2,8.5,u)*it(9.3,8.8,u)*.6,v=it(29.4,29.8,u)*it(31,30.4,u);if(g>.01)for(let _=l(680*g*(.35+.65*Math.sin(u*5.2)**2));_>0;_--){let y=3+13*s(),S=h(8.5);r.add(s()<.9?Ua:Ia,d.x+o.x*y+a*S,d.y-2.2+4.4*s()-.02*S*S,d.z+o.z*y+c*S,o.x*f*.25*s()+a*S*.5+h(2),1+6*s(),o.z*f*.25*s()+c*S*.5+h(2),1.8+1.8*s(),.11+.12*s(),s(),1,n)}if(v>.01)for(let _=l(90*v);_>0;_--){let y=2+12*s(),S=h(8);r.add(Ia,d.x+o.x*y+a*S,d.y-3+2.5*s(),d.z+o.z*y+c*S,h(3),3+4*s(),h(3),2.4,.12+.07*s(),s(),1,n)}let m=d.y-1.42-t.level,p=t.level>-50?Tt((.42-m)/.4):0;if(this.sk=p,p>0)for(let _ of[1,-1]){let y=d.x+a*_*.84+o.x*.25,S=d.z+c*_*.84+o.z*.25,E=t.level+.03;for(let w=l(700*p);w>0;w--){let A=_*(.8+3.4*s()*s()),M=2.6+7.6*s(),b=.3+.34*s(),C=s()*e*f;r.add(ld,y-o.x*C,E,S-o.z*C,o.x*f*b+a*A+h(.7),M,o.z*f*b+c*A+h(.7),.7+.7*s(),.035+.085*s()*s(),s(),1,n)}for(let w=l(95*p);w>0;w--){let A=_*(.5+1.8*s()),M=s()*e*f;r.add(hd,y-o.x*M,E+.15,S-o.z*M,o.x*f*.3+a*A,2.6+5*s(),o.z*f*.3+c*A,.9+.7*s(),.5+.7*s(),s(),.72,n)}}let x=t.level>-50?Tt((5.6-m)/3)*(1-p):0;if(x>0&&t.level<1){for(let _=l(46*x);_>0;_--){let y=h(2.6),S=1+3*s();r.add(hd,d.x-o.x*S+a*y,t.level+.12,d.z-o.z*S+c*y,a*y*1.6,.7,c*y*1.6,.8+.6*s(),.4+.5*s(),s(),.3,n)}for(let _=l(60*x);_>0;_--){let y=h(2.6),S=1+4*s();r.add(ld,d.x-o.x*S+a*y,t.level+.05,d.z-o.z*S+c*y,a*y+o.x*4,1.6+2.6*s(),c*y+o.z*4,.5+.3*s(),.03+.035*s(),s(),1,n)}}}};var Tr=84,pd=1,Gx=[new L(-2.6,1.44,-.1),new L(2.6,1.44,-.1),new L(-2.2,.06,.2),new L(2.2,.06,.2)],Na=class{constructor(t){this.R=Gx.map((e,n)=>{let s=new ie,r=new Float32Array(Tr*6),o=new Float32Array(Tr*6),a=new Float32Array(Tr*4),c=[];for(let h=0;h<Tr-1;h++)c.push(h*2,h*2+1,h*2+2,h*2+2,h*2+1,h*2+3);s.setAttribute("position",new Zt(r,3)),s.setAttribute("aD",new Zt(o,3)),s.setAttribute("aA",new Zt(a,2)),s.setIndex(c);for(let h of["position","aD","aA"])s.attributes[h].setUsage(ni);let l=new pt(s,new yt({transparent:!0,depthWrite:!1,side:Ut,uniforms:Vt({uS:{value:n<2?1:.55},uK:{value:n}}),vertexShader:"attribute vec3 aD;attribute vec2 aA;varying vec2 vA;varying vec3 vW;varying float vF;uniform float uS;uniform vec4 uHero;void main(){vec3 V=normalize(cameraPosition-position),s=cross(aD,V);float l=length(s);s=l>1e-4?s/l:vec3(0.,1.,0.);float a=aA.x;float w=uS*(.016+.050*smoothstep(0.,.25,a)*(1.-.5*a));float cd=distance(cameraPosition,position);w*=min(1.+.012*cd,.018+cd*.16);vec3 ax=uHero.xyz+vec3(0.,.8,0.)-cameraPosition;float al=length(ax);ax/=al;vec3 rp=position-cameraPosition;float tt=dot(rp,ax);float od=length(rp-ax*tt);vF=smoothstep(3.5,8.,cd)*mix(1.,smoothstep(1.9,2.7,od*al/max(tt,.5)),step(tt,al+1.5));vec3 p=position+s*w*aA.y;vA=aA;vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`${Yt}${ha}varying vec2 vA;varying vec3 vW;varying float vF;uniform float uS,uK;void main(){float a=vA.x;float n=texture(tN,vec2(a*.9+uK*.3,uK*.21)).g;float al=smoothstep(0.,.05,a)*smoothstep(1.,.35,a+(n-.5)*.35)*smoothstep(1.,.55,abs(vA.y));gl_FragColor=vec4(vec3(1.,.985,.95),al*.60*uS*vF*seen());}`}));return l.frustumCulled=!1,l.layers.set(6),l.renderOrder=25,t.add(l),{tip:e,k:n,g:s,m:l,h:[]}}),this.t=0,this.v=new L,this.d=new L,this.q=new fn,this.e=new sn}reset(){for(let t of this.R)t.h.length=0}push(t,e,n){this.t+=e,this.q.setFromEuler(this.e.set(t.pitch,t.yaw,t.roll,"YXZ"));for(let s of this.R){let r=s.tip.clone().applyQuaternion(this.q).add(t.p);for(s.h.unshift([r.x,r.y,r.z,this.t,n]);s.h.length>Tr||s.h.length&&this.t-s.h[s.h.length-1][3]>pd;)s.h.pop()}}draw(){for(let t of this.R){let e=t.g.attributes.position.array,n=t.g.attributes.aD.array,s=t.g.attributes.aA.array,r=t.h,o=r.length;if(o<3){t.m.visible=!1;continue}t.m.visible=!0;for(let a=0;a<Tr;a++){let c=Math.min(a,o-1),l=r[c],h=(this.t-l[3])/pd,u=r[Math.min(o-1,c+1)],d=r[Math.max(0,c-1)],f=h*h*.7,g=l[3]*5+t.k*2,v=l[0]+f*Math.sin(g),m=l[1]+f*Math.cos(g*.8)+h*.35,p=l[2]+f*Math.cos(g*1.1);this.d.set(d[0]-u[0],d[1]-u[1],d[2]-u[2]).normalize();for(let x of[0,1]){let _=(a*2+x)*3;e[_]=v,e[_+1]=m,e[_+2]=p,n[_]=this.d.x,n[_+1]=this.d.y,n[_+2]=this.d.z,s[(a*2+x)*2]=Math.min(1,Math.max(h,1-l[4])),s[(a*2+x)*2+1]=x?1:-1}}t.g.attributes.position.needsUpdate=t.g.attributes.aD.needsUpdate=t.g.attributes.aA.needsUpdate=!0}}};var Fa=(i,t)=>t>222&&t<392&&Ri(i,t)>.5?Math.floor(Nn(i,t)/mn)*mn:t<232&&Math.min(Mn(i,t),vn(i,t)-6.6)<-1?0:-99,za=class{constructor(t){this.P=new La(t),this.E=new Da(this.P),this.R=new Na(t),dd(t),this.s={u:0,p:new L,v:new L,yaw:0,pitch:0,roll:0,level:-99},this.need=!0,this.sk=0}reset(){this.need=!0}fill(t){let e=this.s,n=90,s=1/60;this.P.clear(),this.R.reset();for(let r=n;r>0;r--){let o=Math.max(Ti,t.u-r*s);e.u=o,Le(o,e.p),ws(o,e.v),e.yaw=gn(o),e.pitch=Ts(o)*.85,e.roll=Zr(o),e.level=Fa(e.p.x,e.p.z),t.hover||(this.E.run(e,s,zt.uTime.value-r*s),this.R.push(e,s,this.str(e)))}}str(t){return Math.min(1,it(.42,.8,Math.abs(t.roll))+it(-.42,-.75,t.pitch))}update(t,e,n){if(this.need&&(this.need=!1,this.fill(e)),!n&&!e.hover){e.level=Fa(e.p.x,e.p.z),this.E.run(e,t,zt.uTime.value),this.R.push(e,t,Math.min(1,this.str(e)+e.boost*.8)),this.sk+=(this.E.sk-this.sk)*(1-Math.exp(-t*14));let s=this.s.v.copy(e.v).setY(0).normalize();zt.uSkim.value.set(e.p.x+s.x*.3,e.p.z+s.z*.3,0,this.sk)}e.skim=this.sk,this.P.flush(),this.R.draw()}leaves(t,e,n){for(let s=0;s<9;s++){let r=s*2.4+t.x,o=2+s%4;this.P.add(n?Ua:Ia,t.x+Math.cos(r)*1.8,t.y+Math.sin(s*1.7)*1.1,t.z+Math.sin(r)*1.8,e.x*.35+Math.cos(r)*o,2+2*Math.sin(s),e.z*.35+Math.sin(r)*o,1.2+.6*(s%3),.16,(s*.37+t.z)%1)}}burst(t,e,n){for(let s=0;s<26;s++){let r=s*2.4,o=Math.sin(s*1.7),a=5+5*(s%3);this.P.add(s%2?ud:Ua,t,e,n,Math.cos(r)*a*Math.cos(o),Math.sin(o)*a+2,Math.sin(r)*a*Math.cos(o),.8+.5*(s%4)/4,s%2?.4:.14,s/26)}}};function Ii(i,t="",{side:e=Ut}={}){return new yt({side:e,uniforms:Vt(),vertexShader:`${Be}attribute vec3 color;attribute vec2 aM;attribute vec4 iA,iB,iC;varying vec3 vW,vN,vC,vP;varying vec2 vU;varying vec4 vI;varying float vPart,vAO;
   mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
   void main(){float t=uTime,part=aM.x;vec3 p=position,n=normal;vP=position;vC=color;vU=uv;vI=iB;vPart=part;vAO=aM.y;${i}
    float c=cos(iB.x),s=sin(iB.x);mat2 R=mat2(c,-s,s,c);p.xz=R*p.xz;n.xz=R*n.xz;vec4 w=vec4(p*iA.w+iA.xyz,1.);vW=w.xyz;vN=n;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${Yt}varying vec3 vW,vN,vC,vP;varying vec2 vU;varying vec4 vI;varying float vPart,vAO;void main(){vec3 V=normalize(uCam-vW),n=normalize(vN);if(dot(n,V)<0.)n=-n;vec3 c=vC;float part=vPart,gl=0.;float tr=0.;${t}
   c*=.92+.16*texture(tBrush,vP.xy*.4+vP.z*.3).r;float vis=sunVis(vW,n);vec3 o=paint(c,n,vis,vAO);o+=c*uSunCol*vis*tr*(.25+.75*pow(max(dot(-V,uSun),0.),2.));float rim=pow(1.-max(dot(n,V),0.),2.4);o+=uSunCol*rim*smoothstep(-.2,.6,dot(n,uSun))*vis*(c*.4+.08);o+=gl;gl_FragColor=vec4(air(o,vW),1.);}`})}var Zn=class{constructor(t,e,n,s,{mirror:r=!1}={}){let o=new De;for(let l in e.attributes)o.setAttribute(l,e.attributes[l]);o.setIndex(e.index),this.d=new Float32Array(s*12);let a=this.b=new Dn(this.d,12);a.setUsage(ni),o.setAttribute("iA",new Ze(a,4,0)),o.setAttribute("iB",new Ze(a,4,4)),o.setAttribute("iC",new Ze(a,4,8)),o.instanceCount=s;let c=this.m=new pt(o,n);c.frustumCulled=!1,r&&c.layers.enable(1),t.add(c),this.n=s}set(t,e){this.d.set(e,t*12)}flush(){this.b.needsUpdate=!0}};var io="#fffaf2",Ba="#2c2a38",qx="#d83a2c",Ph="#4a4652";function Xx(){let i=new kt,t=(n,s)=>{let r=n*6.2832,o=s*1.5-.62,a=.25*Math.pow(Math.sin(Math.min(1,s*1.02+.02)*Math.PI),.62)*(1-.35*s);return Z(Math.cos(r)*a*.9,Math.sin(r)*a+.05*s,o)};i.surf(t,14,12,io,0,{close:!0,flip:!0}),i.surf((n,s)=>Z((n-.5)*(.2+.34*s),.06-.03*s-.12*Math.abs(n-.5),.62+s*.62),6,4,Ba,0);let e=[[0,.06,-.5],[0,.2,-.8],[0,.34,-1.02],[0,.42,-1.3],[0,.42,-1.52]];i.tube(e,n=>.115-.055*n,io,6,8,14),i.ball(.095,0,.44,-1.58,io,6,10,.9,.85,1.3),i.ball(.06,0,.5,-1.57,qx,6,8,.6,.9,1.3),i.bar([0,.42,-1.66],[0,.38,-2.02],.026,"#8a8a6a",6,6,.006),i.tube([[0,.1,-.62],[0,.24,-.9],[0,.35,-1.1]],.085,Ba,6,6,6);for(let n of[-1,1]){let s=n<0?1:3,r=c=>-.46+.05*c+.1*Math.max(0,c-1.1)**2,o=c=>c<1.1?1.02+.08*Math.sin(c*2.8):1.05*Math.pow(Math.max(0,1-(c-1.1)/1.75),.55)+.04,a=(c,l)=>Z(n*(.1+c),.13+.07*Math.sin(l*3.1)*(1-c*.25),r(c)+l*o(c));for(let[c,l,h,u]of[[0,1.1,s,6],[1.1,2.78,s+1,9]])i.surf((d,f)=>a(c+(l-c)*d,f*.72),u,5,io,h),i.surf((d,f)=>a(c+(l-c)*d,.7+f*(.3+.05*Math.abs(Math.sin((c+(l-c)*d)*11)))),u*2,2,Ba,h);for(let c=0;c<5;c++){let l=2+c*.18;i.surf((h,u)=>{let d=a(l,.25+.12*c);return Z(d.x+n*(u*(.62-.04*c)-h*.02),d.y-.01,d.z+(h-.5)*.15*(1-u*.6)+u*.1*c)},1,3,c>1?Ba:io,s+1)}}for(let n of[-1,1])i.bar([n*.07,-.16,.2],[n*.07,-.66,.24],.026,Ph,5,5),i.bar([n*.07,-.66,.24],[n*.07,-1.22,.18],.02,Ph,5,5),i.bar([n*.07,-1.22,.18],[n*.07,-1.24,.02],.018,Ph,5,4);return i.geo()}var Yx=`float f=iC.x,ph=t*5.4+iB.y*.9;float fl=iC.y*(.10+.50*sin(ph)),fl2=iC.y*(.10+.62*sin(ph-.75));
 if(part>.5&&part<4.5){float sd=part<2.5?-1.:1.;if(part>1.5&&part<2.5||part>3.5){vec3 q=p-vec3(sd*1.2,.12,0.);q.xz=rot(sd*f*2.75)*q.xz;p=q+vec3(sd*1.2,.12,0.);}
  float x=abs(p.x)-.10,a=fl,b=(fl2-fl)*.40;b+=b<0.?-1e-3:1e-3;float th=a+b*x;float h=p.y-.13;float X=(sin(th)-sin(a))/b,Y=(cos(a)-cos(th))/b;p.x=sd*(.10+X-h*sin(th));p.y=.13+Y+h*cos(th);n.xy=rot(sd*th)*n.xy;vec3 q=p-vec3(sd*.10,.10,-.1);q.xz=rot(sd*f*-1.15)*q.xz;q.y-=f*abs(q.x)*.45;p=q+vec3(sd*.10,.10,-.1);}
 if(part>4.5&&part<5.5){vec3 q=p-vec3(0.,-.16,.20);q.yz=rot((1.-f)*1.45)*q.yz;p=q+vec3(0.,-.16,.20);}
 if(part>5.5){vec3 q=p-vec3(0.,.05,-.5);float b=f*(1.05+.12*sin(t*1.1+iB.y*30.));q.yz=rot(b)*q.yz;if(q.y>.75&&f>.1){q.z-=(q.y-.75)*.9*f;}p=q+vec3(0.,.05,-.5);}
 p.yz=rot(-iB.z)*p.yz;n.yz=rot(-iB.z)*n.yz;p.xy=rot(iB.w)*p.xy;n.xy=rot(iB.w)*n.xy;p.y+=f*.0;`,Oa=class{constructor(t){let e=oe(17),n=[];for(let s of[-1,1])for(let r=0;r<6;r++){let o=(s>0?10:10.35)+r*.27,a=Le(o),c=gn(o),l=(s>0?25:11.5)+(s>0?7:4.5)*(r*2%3)+2*e(),h=a.x+Math.cos(c)*s*l,u=a.z-Math.sin(c)*s*l;n.push({x:h,z:u,u:o,side:s,y:Math.max(Math.floor(Nn(h,u)/mn)*mn-.12,0)+1.24*2})}this.S=n.map((s,r)=>({...s,t0:s.u-1.45-.12*(r%3),yaw:s.side*-.9+e()-.5,sp:24+3*e(),out:(s.side>0?.46:.2)+.1*e(),up:6.5+2.2*(r*2%3),sc:1.95+.25*e(),ph:s.side>0?1.2+.25*e():.25*e()})),this.W=Array.from({length:9},(s,r)=>({i:r,ph:e()})),this.W2=Array.from({length:7},(s,r)=>({i:r,ph:e()})),this.h=new Zn(t,Xx(),Ii(Yx,"tr=.5*step(.5,part)*step(part,4.5);gl=smoothstep(.4,.9,c.r)*.24;"),this.S.length+16,{mirror:!0})}update(t,e){let n=0;for(let r of this.S){let o=Tt(t-r.t0,0,9),a=it(0,.55,o),c=r.sp*(o*o/(o+.6)),l=r.side*r.out,h=-1,u=Math.hypot(l,h),d=Math.atan2(-l,-h),f=r.up*o*o/(o+.8);this.h.set(n++,[r.x+l/u*c,r.y+f,r.z+h/u*c,r.sc,a>0?r.yaw+Math.atan2(Math.sin(d-r.yaw),Math.cos(d-r.yaw))*a:r.yaw,r.ph,.45*a*(1-it(.8,2.4,o)),r.side*-.25*a,1-a,a*(1+.25*(1-it(.3,1.6,o))),0,0])}let s=(r,o,a,c,l,h,u)=>{let d=Math.atan2(-l,-h),f=Math.hypot(l,h);for(let g of r){let v=Math.ceil(g.i/2)*(g.i%2?1:-1),m=Math.abs(v)*3.4,p=v*2.9;this.h.set(n++,[o+l*t-l/f*m+h/f*p,a+.8*Math.sin(e*.7+g.ph*6),c+h*t-h/f*m-l/f*p,u,d,g.ph,.04,.05*Math.sin(e*.5+g.ph*9),0,.55+.35*Math.sin(e*.4+g.ph*12),0,0])}};s(this.W,-6,98,470,7,-13,1.7),s(this.W2,128,58,150,-7,-6.5,1.5),this.h.flush()}};var Ce="#ffffff";function $x(){let i=new kt;i.ball(.34,0,.36,.06,Ce,0,16,1.12,1,1.05),i.ball(.25,0,.66,-.08,Ce,0,14,1.15,.95,.9),i.ball(.31,0,1.06,-.14,Ce,1,18,.86,1.08,.95);for(let t of[1,-1])i.ball(.085,t*.07,.98,-.4,Ce,1,8,.8),i.cyl(.12,.012,.26,t*.19,1.22,-.1,Ce,1,8,0),i.ball(.055,t*.125,1.1,-.405,"#203018",2,8,1.2,1,.5),i.cyl(.075,.085,.46,t*.12,0,-.24,Ce,0,8),i.ball(.09,t*.12,.05,-.3,Ce,0,8,.7),i.ball(.18,t*.22,.16,.14,Ce,0,10,.9,.9,1.3);return i.ball(.026,0,1.03,-.46,"#e0705c",2,6),i.tube([[.1,.1,.34],[.4,.08,.42],[.56,.1,.2],[.5,.12,-.06]],t=>.07-.01*t,Ce,3,7,14),i.geo()}var Zx=`if(part>.5&&part<2.5){vec2 d=uHero.xz-iA.xz;float w=atan(-d.x,-d.y)-iB.x;w=atan(sin(w),cos(w));w=clamp(w,-1.9,1.9)*smoothstep(110.,60.,length(d));w+=.35*sin(t*.5+iB.y*30.)*smoothstep(50.,110.,length(d));vec3 q=p-vec3(0.,.85,-.10);q.yz=rot(-.35*smoothstep(90.,20.,length(d)))*q.yz;q.xz=rot(-w)*q.xz;n.xz=rot(-w)*n.xz;p=q+vec3(0.,.85,-.10);}
 if(part>2.5)p.y+=.10*max(0.,sin(t*1.7+iB.y*20.))*smoothstep(.3,.6,p.x);`,Kx="if(part<1.5||part>2.5){float v=floor(vI.z*5.);float a=fb3(vP*4.+vI.y*30.,2),b=sin(vP.y*30.+sin(vP.x*9.)*1.5);vec3 o=vec3(.90,.42,.09),k=vec3(.085,.07,.09),g=vec3(.42,.40,.43),w=vec3(1.,.95,.86);if(v<1.)c=mix(o,o*.62,smoothstep(.1,.6,b)*.8);else if(v<2.)c=k;else if(v<3.)c=mix(w,mix(o,k,step(.52,fract(a*7.))),smoothstep(.50,.54,a));else if(v<4.)c=mix(g,g*.55,smoothstep(.1,.6,b));else c=w;if(vP.z<-.22&&vP.y<.95)c=mix(c,w,step(.5,fract(vI.y*9.)));}";function Jx(){let i=new kt;i.surf((t,e)=>{let n=t*6.2832,s=e*1-.48,r=.23*Math.pow(Math.sin(Math.min(1,e*.98+.02)*Math.PI),.6);return Z(Math.cos(n)*r,Math.sin(n)*r*.72+.1+.16*e**4,s)},14,12,Ce,0,{close:!0,flip:!0}),i.tube([[0,.16,-.34],[0,.34,-.4],[0,.46,-.42]],.085,Ce,1,8,8),i.ball(.125,0,.52,-.45,Ce,1,12,.95,.95,1.1),i.ball(.075,0,.49,-.62,"#e8a030",2,8,.35,.9,1.4);for(let t of[1,-1])i.ball(.02,t*.1,.55,-.5,"#101014",2,6),i.surf((e,n)=>Z(t*(.17+.06*Math.sin(n*3.1)),.22-e*.2,-.22+n*.62-.1*e),3,6,Ce,t>0?3:4);return i.geo()}var jx="float near=smoothstep(26.,9.,distance(uHero.xz,iA.xz)),ph=t*1.6+iB.y*40.;if(part>2.5){float s=part<3.5?1.:-1.;vec3 q=p-vec3(s*.17,.22,0.);q.xy=rot(s*near*(1.2+.7*sin(t*26.)))*q.xy*(1.+near*1.6);p=q+vec3(s*.17,.22,0.);}if(part>.5&&part<2.5){vec3 q=p-vec3(0.,.16,-.34);q.xz=rot(.5*sin(t*.6+iB.y*20.))*q.xz;p=q+vec3(0.,.16,-.34);}p.yz=rot(-.35*near+.03*sin(ph))*p.yz;p.y+=.03*sin(ph*1.3)+.22*near;",Qx="if(part<1.5||part>2.5){float v=vI.z;vec3 br=vec3(.50,.34,.20)*(.75+.5*step(.5,fract(vP.z*9.+vP.x*3.)));if(v<.45){c=part>.5&&part<1.5?vec3(.03,.28,.17):mix(vec3(.62,.60,.58),vec3(.32,.17,.10),smoothstep(-.18,-.30,vP.z));if(part>.5&&part<1.5&&vP.y<.30)c=vec3(1.);}else if(v<.75)c=br;else c=vec3(1.,.97,.90);}";function t2(){let i=new kt;i.ball(.42,0,.3,.14,Ce,0,18,.7,1,1.5),i.ball(.27,.12,.26,-.52,Ce,1,16,.8,1,1.05),i.ball(.13,.16,.19,-.8,Ce,1,12,.75,1,1.2),i.ball(.045,.16,.24,-.94,"#201818",2,8);for(let t of[1,-1])i.ball(.1,.12+t*.2,.34,-.46,Ce,3,10,1.3,.5,.8),i.cyl(.075,.075,.02,.12+t*.15,.3,-.7,"#201818",2,6),i.bar([t*.2,.1,-.25],[t*.16,.08,-.92],.075,Ce,0,7,.07),i.ball(.15,t*.28,.12,.48,Ce,0,10,.7,.9,1.6);return i.tube([[0,.3,.72],[-.22,.22,.92],[-.48,.12,.8],[-.52,.12,.56]],t=>.09+.03*Math.sin(t*3),Ce,4,8,14),i.geo()}var e2="if(part<.5)p.xy*=1.+.035*sin(t*1.5+iB.y*20.)*smoothstep(.0,.4,p.y);if(part>2.5&&part<3.5)p.y+=.05*max(0.,sin(t*.9)*8.-7.)*sin(t*40.);",n2="if(part<1.5||part>2.5){c=vI.z<.5?vec3(.86,.50,.20):vec3(.96,.90,.80);float b=smoothstep(.22,.06,vP.y+.10*sin(vP.z*6.));c=mix(c,vec3(1.,.96,.88),b);if(part>.5&&part<1.5)c=mix(c,vec3(1.,.96,.88),smoothstep(-.62,-.74,vP.z));}";function i2(){let i=new kt,t=e=>.17*Math.pow(Math.max(0,1-Math.pow(e*1.02,1.6)*.72),.8)*(e<.06?.82+3*e:1);i.surf((e,n)=>{let s=e*6.2832;return Z(Math.cos(s)*t(n)*.72,Math.sin(s)*t(n)*1.2,n)},18,26,Ce,0,{close:!0,flip:!0,uv:(e,n)=>[e,n]});for(let e of[1,-1])i.surf((n,s)=>Z(e*.012*(1-s),e*(t(1)*.8+s*.2)*(.4+n),.98+s*.24+.05*n),3,4,Ce,1,{uv:(n,s)=>[n,s]});i.surf((e,n)=>Z(0,t(.28+e*.4)*1.15+n*.13*Math.sin(e*3.1+.3),.28+e*.4+n*.06),8,2,Ce,1,{uv:(e,n)=>[e,n]});for(let e of[1,-1])i.surf((n,s)=>Z(e*(t(.3)*.68+s*.13),-.05-s*.06-n*.03,.26+n*.14+s*.12),3,3,Ce,1,{uv:(n,s)=>[n,s]});i.surf((e,n)=>{let s=e*6.2832;return Z(Math.cos(s)*.142*.72,Math.sin(s)*.142*1.2,-.02+n*.04)},16,1,"#fff4e0",2,{close:!0});for(let e of[1,-1])i.bar([0,e*.165,0],[0,0,-.22],.006,"#6a4a38",2,3);return i.geo()}var s2="{float z=max(p.z,0.),g=gust(iA.xz);float w=t*(5.2+1.4*g)+iB.y*30.;float dr=mix(.85,.10,g);p.x+=z*(.10+.16*z)*sin(w-z*6.5)*1.1;p.y+=z*.07*sin(w*.8-z*5.+1.)-z*z*dr*.55-z*dr*.25;n.x+=.35*cos(w-z*6.5)*z;p.xy*=1.+.06*sin(w*1.3-z*11.);}",r2="{float v=floor(vI.z*5.);vec3 A=v<1.?vec3(.045,.06,.14):v<2.?vec3(.86,.085,.055):v<3.?vec3(.04,.23,.56):v<4.?vec3(.96,.45,.06):vec3(.10,.46,.30);vec3 B=vec3(1.,.95,.84);if(part<.5){float a=abs(fract(vU.x+.25)-.5)*2.;vec2 s=vec2(vU.x*13.,vU.y*15.);s.x+=.5*mod(floor(s.y),2.);vec2 f=fract(s)-vec2(.5,0.);float sc=length(vec2(f.x,f.y))-.62;c=mix(A,mix(B,A,.30),smoothstep(.0,.10,abs(sc))*.0+smoothstep(.10,.02,abs(sc))*.75);c=mix(c,B,smoothstep(.36,.24,a)*.92);if(vU.y<.20){c=mix(A*1.15,B,smoothstep(.40,.30,a));vec2 e=vec2((a-.56)*1.5,(vU.y-.115)*3.1);float r=length(e);c=mix(c,B,smoothstep(.16,.14,r));c=mix(c,vec3(.02),smoothstep(.095,.08,r));}c=mix(c,vec3(.98,.74,.18),smoothstep(.012,.004,abs(vU.y-.20)-.008));}else if(part<1.5)c=mix(A,B,.5*step(.5,fract(vU.x*4.)));tr=.8;}",md={0:8.95,1:9.35,3:8.35,6:6.9,7:7.65},Ha=class{constructor(t,e,n){let s=oe(55),r=[];for(let h in md)for(let u of e.houses[h]){if(Ue(u.x,u.z).d>34||s()>.42)continue;let f=h==="1",g=(s()-.5)*4.5,v=u.rot,m=f?0:g,p=f?g:0;r.push([u.x+m*Math.cos(v)+p*Math.sin(v),u.y+md[h]*u.s+.22,u.z-m*Math.sin(v)+p*Math.cos(v),1.25+.3*s(),s()*6.28,s(),s(),0,0,0,0,0])}this.cats=new Zn(t,$x(),Ii(Zx,Kx),r.length),r.forEach((h,u)=>this.cats.set(u,h)),this.cats.flush();let o=[];for(let h=0;h<4e3&&o.length<46;h++){let u=-120+s()*220,d=-145+s()*350,f=Ue(u,d).d,g=Math.min(Mn(u,d),vn(u,d)-6.6);if(f<7||f>46||g>-2.2||n(u,d)>-.9)continue;let v=2+Math.floor(s()*4),m=s()*6.28;for(let p=0;p<v;p++)o.push([u+p*1.1*Math.sin(m)+s()*.6,0,d+p*1.1*Math.cos(m)+s()*.6,.95+.3*s(),m+(s()-.5)*.5,s(),s(),0,0,0,0,0])}this.ducks=new Zn(t,Jx(),Ii(jx,Qx),o.length,{mirror:!0}),o.forEach((h,u)=>this.ducks.set(u,h)),this.ducks.flush();let a=[];for(let h of e.houses[0].concat(e.houses[5],e.houses[4])){if(Ue(h.x,h.z).d>22||a.length>5||s()<.5)continue;let u=7.2,d=-3.1,f=h.rot,g=h.x+d*Math.cos(f)+u*Math.sin(f),v=h.z-d*Math.sin(f)+u*Math.cos(f);a.push([g,n(g,v)+.04,v,1.5,f+1.2+s(),s(),s(),0,0,0,0,0])}a.length&&(this.dogs=new Zn(t,t2(),Ii(e2,n2),a.length),a.forEach((h,u)=>this.dogs.set(u,h)),this.dogs.flush());let c=[],l=Math.atan2(.83,.55);for(let h of e.poles)[4.4,3.6,2.9].forEach((u,d)=>c.push([h.x+.9*Math.sin(l)*.3,h.y-.2-d*1.65,h.z+.3*Math.cos(l),u,l,s(),[.1,.3,.5,.7,.9][(d+Math.floor(s()*2))%5],0,0,0,0,0]));for(let h of e.ropes)c.push([h.x,h.y-.25,h.z,3+s(),l+.2*(s()-.5),s(),s(),0,0,0,0,0]);this.carps=new Zn(t,i2(),Ii(s2,r2),c.length,{mirror:!0}),c.forEach((h,u)=>this.carps.set(u,h)),this.carps.flush(),console.log("cats",r.length,"ducks",o.length,"dogs",a.length,"carps",c.length)}};var Li=(i,t,e)=>[bs(i),bs(t),bs(e)],so=[{name:"oak",leaf:0,h:11,trunk:.48,size:1.75,n:300,pal:Li("#12533f","#4fa336","#bfdc4e"),bark:"#7a5438",balls:[[0,7.6,0,3.4,2.5],[2.5,6.4,.6,2.3,1.8],[-2.6,6.2,.4,2.4,1.8],[.4,6,2.6,2.2,1.6],[-.4,6.1,-2.6,2.3,1.7],[.8,9.2,-.4,2.1,1.6]]},{name:"elm",leaf:0,h:14,trunk:.44,size:1.65,n:330,pal:Li("#0e4a48","#2f8a4d","#8fcf52"),bark:"#6a4c40",balls:[[0,6.6,0,2.7,2],[.6,9,.5,2.9,2.2],[-.9,11.2,-.2,2.3,1.9],[1.9,7.2,1.4,1.8,1.4],[-2,8,-1,1.9,1.5],[.4,12.9,0,1.4,1.2]]},{name:"cherry",leaf:1,h:9,trunk:.46,size:1.8,n:330,pal:Li("#c0608f","#f7a8c0","#fff0f0"),bark:"#5b3d43",balls:[[0,6.5,0,3,1.9],[3,5.5,.8,2.3,1.5],[-3.1,5.3,-.5,2.4,1.5],[.5,5,3.1,2.2,1.4],[-.8,5.2,-3.1,2.3,1.5],[1.7,7.4,-1.6,1.9,1.3],[-1.7,7.2,1.5,1.9,1.3]]},{name:"pine",leaf:2,h:14,trunk:.4,size:1.55,n:300,pal:Li("#0d3f45","#1f7050","#7db554"),bark:"#8c5a40",balls:[[.2,13,0,1.3,.9],[1.2,11.4,.5,1.9,.75],[-1.4,10.4,-.5,2.1,.8],[.9,8.9,-1.5,2.3,.8],[-1,8.2,1.6,2.4,.8],[2.1,6.9,.6,2.1,.7],[-2.2,6.2,-.6,2.1,.7]]},{name:"bamboo",leaf:3,h:12,trunk:.1,size:1.8,n:230,pal:Li("#2a7040","#7fb83f","#d9e66a"),bark:"#7fa548",balls:[[0,9.4,0,2,2.6],[1.5,8,.9,1.4,2.4],[-1.5,8.2,-.7,1.4,2.4],[.4,11.4,-.5,1.3,1.5],[-.6,6.2,1.2,1.3,1.5]]},{name:"willow",leaf:4,h:10,trunk:.5,size:2.7,n:220,hang:1,pal:Li("#2b6b3c","#86b83c","#e2e878"),bark:"#7a5a44",balls:[[0,7.4,0,3.2,1.7],[2.8,6.2,0,1.8,1.6],[-2.8,6.2,.5,1.8,1.6],[0,6.2,2.8,1.8,1.6],[.4,6.1,-2.8,1.8,1.6]]},{name:"maple",leaf:5,h:10,trunk:.42,size:1.65,n:310,pal:Li("#a3352c","#ee7a2c","#ffd067"),bark:"#5e4339",balls:[[0,7.2,0,3,2],[2.5,6,.9,2.1,1.5],[-2.6,5.9,-.4,2.2,1.5],[.3,5.6,2.7,2,1.4],[-.6,8.7,-1,2,1.5]]},{name:"bush",leaf:0,h:2.4,trunk:0,size:.95,n:80,pal:Li("#17604a","#57a83c","#c6de58"),bark:"#5b4436",balls:[[0,.9,0,1.3,1],[1,.7,.4,.9,.8],[-.9,.7,-.3,1,.8]]},{name:"azalea",leaf:6,h:1.6,trunk:0,size:1,n:54,pal:Li("#b5406f","#f2789a","#ffd9dd"),bark:"#5b4436",balls:[[0,.55,0,1,.7],[.8,.4,.3,.7,.6],[-.7,.45,-.3,.7,.6]]}];function gd(i,t,e,n){let s=oe(n),r=[],o=[],a=[],c=[],l=[],h=i.balls.reduce((p,x)=>p+x[3]*x[3],0),u=Math.max(...i.balls.map(p=>p[1]+p[4])),d=Math.min(...i.balls.map(p=>p[1]-p[4])),f=i.leaf%4/4,g=(i.leaf>>2)/2,v=0;for(let[p,x]of i.balls.entries()){let _=Math.max(3,Math.round(t*x[3]*x[3]/h));for(let y=0;y<_;y++){let S=(y+.5)/_,E=1-2*S*(i.hang?.8:.93),w=y*2.39996+p,A=Math.sqrt(1-E*E),M=Z(Math.cos(w)*A,E,Math.sin(w)*A),b=.7+.34*s(),C=Z(x[0]+M.x*x[3]*b,x[1]+M.y*x[4]*b,x[2]+M.z*x[3]*b),U=0;for(let G of i.balls)if(G!==x){let et=Math.hypot((C.x-G[0])/G[3],(C.y-G[1])/G[4],(C.z-G[2])/G[3]);U=Math.max(U,1-et)}if(U>.3)continue;let D=i.size*e*(.75+.5*s()),N=M.clone().add(Z((s()-.5)*1.1,(s()-.5)*.9+(i.hang?0:.25),(s()-.5)*1.1)).normalize(),$=Z(s()-.5,1,s()-.5);i.hang?N.setY(N.y*.15).normalize():$.set(s()-.5,s()-.5,s()-.5);let k=Z().crossVectors($,N).normalize(),H=Z().crossVectors(N,k),I=Z(M.x,M.y*1.1+.12,M.z).multiplyScalar(.75).add(Z(C.x/5,(C.y-(u+d)/2)/5,C.z/5)).normalize(),W=(C.y-d)/(u-d),Y=b<.82?(.82-b)*3.2:0,J=W*.55+.3*Math.max(0,M.y)-Y-U*.6+(s()-.5)*.24,mt=s(),At=r.length/3;for(let[G,et]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let dt=Z().copy(C).addScaledVector(k,G*D).addScaledVector(H,(i.hang?et-.28:et)*D).addScaledVector(N,-Math.abs(G*et)*D*.5);r.push(dt.x,dt.y,dt.z),o.push(I.x,I.y,I.z),a.push(f+(G+.5)*.25*.98+.0025,g+(.5-et)*.5*.98+.005),c.push(J,mt,i.hang?.3-et:.6+.4*Math.abs(G+et))}l.push(At,At+1,At+2,At,At+2,At+3),v++}}let m=new ie;for(let[p,x,_]of[["position",r,3],["normal",o,3],["uv",a,2],["aT",c,3]])m.setAttribute(p,new jt(x,_));return m.setIndex(l),m.userData.n=v,m}function vd(i,t,e){let n=new kt,s=oe(e);if(i.trunk)if(i.name==="bamboo")for(let r=0;r<(t?5:11);r++){let o=s()*6.28,a=s()*1.5,c=Math.cos(o)*a,l=Math.sin(o)*a,h=8+s()*4;n.tube([[c,0,l],[c*1.1,h*.5,l*1.1],[c*1.6,h,l*1.6]],u=>.11*(1-.6*u),i.bark,1,t?4:6,4)}else{let r=i.balls,o=r.reduce((u,d)=>d[1]>u[1]?d:u),a=i.trunk,c=(s()-.5)*1.2,l=Math.min(...r.map(u=>u[1]-u[4])),h=Z(c*.7,l*.75,(s()-.5)*.8);if(n.tube([[0,-1.2,0],[c*.25,l*.3,0],h,[o[0]*.6,(l+o[1])/2,o[2]*.6],[o[0],o[1],o[2]]],u=>a*(1.25-1.12*u)*(1+.9*Math.max(0,1-u*9)),i.bark,1,t?5:9,t?6:14),!t)for(let u=0;u<5;u++){let d=u*1.256+s();n.tube([[0,.55,0],[Math.cos(d)*a*1.4,.12,Math.sin(d)*a*1.4],[Math.cos(d)*a*3,-.35,Math.sin(d)*a*3]],f=>a*.42*(1-.75*f),i.bark,1,5,4)}for(let u of r)if(u!==o){let d=i.name==="pine"?u[1]-.5:Rt(h.y,u[1],.12+.2*s()),f=i.name==="pine"?Z(h.x*.8,d,h.z*.8):h.clone().setY(d);if(n.tube([f,[(f.x+u[0])*.55,Rt(d,u[1],.35),(f.z+u[2])*.55],[u[0],u[1]-.1,u[2]]],g=>a*.46*(1-.72*g),i.bark,1,t?3:6,t?3:7),!t)for(let g=0;g<3;g++){let v=s()*6.28;n.tube([[u[0]*.8,u[1]-.4,u[2]*.8],[u[0]+Math.cos(v)*u[3]*.8,u[1]+(s()-.2)*u[4]*.6,u[2]+Math.sin(v)*u[3]*.8]],m=>a*.15*(1-.6*m),i.bark,1,4,3)}}}return n.p.length||n.box(.02,.02,.02,0,-2,0,i.bark,1,0),n.geo()}var _d=`attribute vec4 iA,iB;vec3 place(vec3 p,out mat2 R){float c=cos(iB.x),s=sin(iB.x);R=mat2(c,s,-s,c);p*=iA.w;p.xz=R*p.xz;return p+iA.xyz;}
vec3 sway(vec3 w,float k,float ph,float fl){vec2 d=vec2(.83,.55);float g=gust(iA.xz),t=uTime;float h=max(w.y-iA.y,0.);float b=h*h*.0032*(g*.9+.12*sin(t*1.7+iB.w*6.28))*k;w.xz+=d*b;w.xz+=vec2(sin(t*5.1+ph*40.),cos(t*4.3+ph*31.))*(.03+.07*g)*fl;w.y+=sin(t*6.3+ph*23.)*(.02+.06*g)*fl;
 vec3 hv=w-uHero.xyz;float hd=dot(hv,hv);w+=normalize(hv+1e-3)*1.1*exp(-hd*.045)*fl*uHero.w;return w;}`,xd=`${Be}${_d}attribute vec3 aT;varying vec3 vW,vN;varying vec2 vU;varying vec4 vT;uniform vec2 uFade;void main(){mat2 R;vec3 w=place(position,R);w=sway(w,1.,aT.y,aT.z);vW=w;vN=vec3(normal.x,normal.y,normal.z);vN.xz=R*vN.xz;vU=uv;vT=vec4(aT.x,iB.y,iB.z,aT.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,o2=`uniform vec3 uPal[3];
vec3 leafCol(float t,vec2 hue,float tone2){t=t+(tone2-.5)*.42;vec3 c=mix(uPal[0],uPal[1],smoothstep(.02,.50,t));c=mix(c,uPal[2],smoothstep(.50,1.02,t));c*=mix(vec3(.90,1.02,1.12),vec3(1.14,1.0,.80),clamp(hue.x*.45+hue.y*.65,0.,1.));return c;}
vec3 leafLight(vec3 c,vec3 n,vec3 V,float vis,float ao,float bl){vec3 o=paint(c,n,vis,ao);float nd=dot(n,uSun);float tr=pow(max(dot(-V,uSun),0.),2.5);o+=c*uSunCol*vis*(tr*.85+.16*smoothstep(.2,-.6,nd));float rim=pow(1.-max(dot(n,V),0.),2.5)*smoothstep(-.1,.6,nd);o+=uSunCol*(c*.45+.05)*rim*vis*.6;return o;}
`,a2=`${Yt}${o2}uniform sampler2D tLeaf;uniform vec2 uFade;uniform float uBl;varying vec3 vW,vN;varying vec2 vU;varying vec4 vT;void main(){vec4 x=texture(tLeaf,vU);vec2 sz=vec2(2048.,1024.);float lod=.5*log2(max(dot(dFdx(vU*sz),dFdx(vU*sz)),dot(dFdy(vU*sz),dFdy(vU*sz)))+1e-6);float a=x.a*(1.+max(lod,0.)*.28);vec3 V=uCam-vW;float d=length(V);V/=d;
 float nr=smoothstep(1.2,5.5,d);float dz=h12(floor(gl_FragCoord.xy)+3.);if(dz>nr)discard;if(uFade.y>0.&&dz<smoothstep(uFade.x,uFade.y,d))discard;a=(a-.5)/max(fwidth(a),.08)+.5;if(a<.06)discard;
 vec3 n=normalize(vN);float t=x.r*.72+vT.x*.62;vec3 c=leafCol(t,vec2(x.g,vT.z),vT.y);if(uBl<.5)c=mix(c,vec3(.16,.09,.07),x.b*.85);else c=mix(c,mix(vec3(.16,.09,.09),c,smoothstep(.95,.55,x.b)),1.);float vis=sunVis(vW,n);float ao=.48+.62*clamp(vT.x+.25,0.,1.);vec3 o=leafLight(c,n,V,vis*mix(.55,1.,smoothstep(-.1,.45,vT.x)),ao,uBl);gl_FragColor=vec4(air(o,vW),clamp(a,0.,1.));}`,yd=`${Be}${_d}attribute vec3 color;varying vec3 vW,vN,vC,vP;void main(){mat2 R;vec3 w=place(position,R);w=sway(w,1.,0.,0.);vP=position;vW=w;vN=normal;vN.xz=R*vN.xz;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,c2=`${Yt}varying vec3 vW,vN,vC,vP;void main(){vec3 n=normalize(vN);float d=length(uCam-vW);if(h12(floor(gl_FragCoord.xy)+3.)>smoothstep(1.2,4.5,d))discard;float b=texture(tBrush,vec2(vP.y*.10,atan(vP.x,vP.z)*.32)).r,b2=texture(tN,vec2(atan(vP.x,vP.z)*.6,vP.y*.12)).b;vec3 c=vC*(.55+.75*b)*(1.-.35*smoothstep(.5,.8,b2));c=mix(c,vec3(.20,.36,.10),smoothstep(.25,.6,-n.x*.6+b-.35)*smoothstep(4.5,.5,vP.y)*.7);float vis=sunVis(vW,n);gl_FragColor=vec4(air(paint(c,n,vis,.8),vW),1.);}`,l2="uniform sampler2D tLeaf;varying vec2 vU;void main(){if(textureLod(tLeaf,vU,1.5).a<.42)discard;}";function Md(i,t){let e=so.map((g,v)=>{let m=Vt({tLeaf:{value:t},uPal:{value:g.pal},uFade:{value:new Nt(0,0)},uBl:{value:g.leaf===1||g.leaf===6?1:0}}),p={...m,uFade:{value:new Nt(205,235)}},x=_=>new yt({vertexShader:xd,fragmentShader:a2,uniforms:_,side:Ut,alphaToCoverage:!0});return{...g,leaf0:gd(g,g.n,1,11+v),leaf1:gd(g,Math.round(g.n*.27),1.75,40+v),wood0:vd(g,0,7+v),wood1:vd(g,1,7+v),lm0:x(m),lm1:x(p),wm:new yt({vertexShader:yd,fragmentShader:c2,uniforms:Vt()}),dm:new yt({vertexShader:xd,fragmentShader:l2,uniforms:m,side:Ut,colorWrite:!1}),dw:new yt({vertexShader:yd,fragmentShader:"void main(){}",uniforms:m,side:Ut,colorWrite:!1})}}),n=144,s=8,r=7,o=new Ge(n*s,n*r*2,{count:2,depthBuffer:!0,samples:4,generateMipmaps:!0,minFilter:We,magFilter:Re}),a=new Si(-1,1,1,-1,0,100),c=new ei;i.setRenderTarget(o);let l=i.getClearAlpha();i.setClearColor(0,0),i.clear();let h="attribute vec3 aT;varying vec3 vN;varying vec2 vU;varying float vT;void main(){vN=normal;vU=uv;vT=aT.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";o.scissorTest=!0;for(let g=0;g<r;g++){let v=e[g],m=new yt({glslVersion:Hr,side:Ut,uniforms:{tLeaf:{value:t}},vertexShader:h.replace(/varying/g,"out").replace("attribute","in"),fragmentShader:"precision highp float;uniform sampler2D tLeaf;in vec3 vN;in vec2 vU;in float vT;layout(location=0) out vec4 a;layout(location=1) out vec4 b;void main(){vec4 x=texture(tLeaf,vU);if(x.a<.35)discard;a=vec4(clamp((x.r*.72+vT*.62)*.6+.2,0.,1.),x.g,0.,1.);b=vec4(normalize(vN)*.5+.5,1.);}"}),p=new yt({glslVersion:Hr,vertexShader:"out vec3 vN;void main(){vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec3 vN;layout(location=0) out vec4 a;layout(location=1) out vec4 b;void main(){a=vec4(.35,.5,1.,1.);b=vec4(normalize(vN)*.5+.5,1.);}"}),x=new pt(v.leaf0,m),_=new pt(v.wood0,p);x.frustumCulled=_.frustumCulled=!1,c.add(x,_);let y=v.half=v.h*.58+1,S=v.cy=v.h*.52;for(let E=0;E<2;E++)for(let w=0;w<s;w++){let A=w/s*6.28318,M=E?.85:.16;a.left=-y,a.right=y,a.top=y,a.bottom=-y,a.position.set(Math.sin(A)*Math.cos(M)*40,S+Math.sin(M)*40,Math.cos(A)*Math.cos(M)*40),a.lookAt(0,S,0),a.updateProjectionMatrix(),o.viewport.set(w*n,(g*2+E)*n,n,n),o.scissor.set(w*n,(g*2+E)*n,n,n),i.setRenderTarget(o),i.render(c,a)}c.remove(x,_)}o.scissorTest=!1,i.setRenderTarget(null),i.setClearColor(0,l);for(let g of o.textures)g.anisotropy=2;let u=`${Be}attribute vec4 iA,iB;attribute vec2 iC;varying vec3 vW,vB;varying vec2 vU;varying vec4 vT;varying float vR;uniform vec2 uHalf[${r}];uniform float uNear;void main(){int k=int(iC.x+.5);vec2 hf=uHalf[k];vec3 c=iA.xyz+vec3(0.,hf.y*iA.w,0.);vec3 V=uCam-c;float d=length(V);V/=d;float H=hf.x*iA.w;vec3 X=normalize(vec3(V.z,0.,-V.x));float el=asin(clamp(V.y,-1.,1.));float e=step(.5,el);vec3 Y=normalize(cross(V,X));Y=normalize(mix(vec3(0.,1.,0.),Y,.35+.65*e));
   float az=atan(V.x,V.z)+iB.x;float v=floor(mod(az/6.28318*8.+.5,8.));vec3 w=c+(X*position.x+Y*position.y)*H;float g=gust(iA.xz);w.xz+=vec2(.83,.55)*g*.35*(position.y*.5+.5);vW=w+V*H*.35;vB=c;vR=iB.x;vU=vec2((v+position.x*.485+.5)/8.,(float(k)*2.+e+position.y*.485+.5)/${(r*2).toFixed(1)});vT=vec4(iC.x,iB.y,iB.z,position.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(d<uNear-34.)gl_Position=vec4(2.,2.,2.,1.);}`,d=`${Yt}uniform sampler2D tA,tB;uniform vec3 uPals[${r*3}],uBark[${r}];uniform float uNear;varying vec3 vW,vB;varying vec2 vU;varying vec4 vT;varying float vR;vec3 uPal[3];void main(){vec4 a=texture(tA,vU);float al=a.a*1.25;if(al<.42)discard;float d=length(uCam-vB);if(uNear>0.&&h12(floor(gl_FragCoord.xy)+3.)>smoothstep(uNear-30.,uNear,d))discard;int k=int(vT.x+.5);a.rgb/=max(a.a,.2);vec3 n=texture(tB,vU).rgb/max(a.a,.2)*2.-1.;float c0=cos(vR),s0=sin(vR);n.xz=mat2(c0,s0,-s0,c0)*n.xz;n=normalize(n);float t=(a.r-.2)/.6+(vT.y-.5)*.42;vec3 p0=uPals[k*3],p1=uPals[k*3+1],p2=uPals[k*3+2];vec3 c=mix(p0,p1,smoothstep(.02,.50,t));c=mix(c,p2,smoothstep(.50,1.02,t));c*=mix(vec3(.90,1.02,1.12),vec3(1.14,1.,.80),clamp(a.g*.45+vT.z*.65,0.,1.));c=mix(c,uBark[k],a.b);
   vec3 V=normalize(uCam-vW);float vis=sunVisFar(vW+vec3(0.,1.5,0.),n);vis=mix(vis,1.,.25);vec3 o=paint(c,n,vis,.62+.4*smoothstep(-.8,.6,vT.w));float nd=dot(n,uSun),tr=pow(max(dot(-V,uSun),0.),2.5);o+=c*uSunCol*vis*(tr*.8+.12*smoothstep(.2,-.6,nd));o+=uSunCol*(c*.45+.05)*pow(1.-max(dot(n,V),0.),2.5)*smoothstep(-.1,.6,nd)*vis*.5;gl_FragColor=vec4(air(o,vW),1.);}`,f=Vt({tA:{value:o.textures[0]},tB:{value:o.textures[1]},uPals:{value:e.slice(0,r).flatMap(g=>g.pal)},uBark:{value:e.slice(0,r).map(g=>bs(g.bark))},uHalf:{value:e.slice(0,r).map(g=>new Nt(g.half,g.cy))},uNear:{value:235}});return{kinds:e,imp:new yt({vertexShader:u,fragmentShader:d,uniforms:f}),impMirror:new yt({vertexShader:u,fragmentShader:d,uniforms:{...f,uNear:{value:0}}})}}var he=Object.fromEntries(so.map((i,t)=>[i.name,t]));function bd(i,t=()=>!1,e=[]){let n=oe(404),s=[],r=(h,u,d,f,g=n()*6.28)=>{let v=so[h],m=i(u,d),p=Math.max(...v.balls.map(_=>Math.hypot(_[0],_[2])+_[3]))*f,x=Ue(u,d);return x.d<p+14&&(Ue(u,d,m+v.h*.62*f).d<p*.82+(v.name==="bush"||v.name==="azalea"?2.4:3.6)||x.d<5.2&&x.y<m+v.h*f+2.5)?!1:(s.push({k:h,x:u,y:m-.15,z:d,s:f,rot:g,tone:Tt(.5+(_e(u*.03,d*.03,2)-.45)*1.3+(n()-.5)*.5),hue:n(),ph:n()}),!0)},o=(h,u,d)=>Cs(h,u)>1.6+d&&(u>235||Math.min(Mn(h,u),vn(h,u)-8)>1.2+d*.3)&&!(u>205&&u<400&&Ri(h,u)>.2)&&(u<190||u>480||Ff(h,u)>7+d*.5)&&Math.hypot(h-le.x,u-le.z)>37+d&&Math.hypot(h-si.x,u-si.z)>13&&!(Math.abs(u-Fe.z)<20&&h>-56&&h<10)&&Ai(h,u,Sh)>9&&!t(h,u,d)&&!td(h,u,i(h,u),d),a=(h,u)=>Math.hypot(i(h+2,u)-i(h-2,u),i(h,u+2)-i(h,u-2))/4,c=(h,u,d)=>{for(let f=u[2];f<u[3];f+=h)for(let g=u[0];g<u[1];g+=h){let v=g+(n()-.5)*h*.95,m=f+(n()-.5)*h*.95,p=Ue(v,m).d;if(d&&p<1e8&&Math.hypot(v,m)<900&&!(v<-520||v>560))continue;let x=i(v,m);if(x<.9||Math.hypot(v,m)>1080)continue;let _=Xn(v,m);if(v>-300&&v<420&&m>-440&&m<900&&!o(v,m,2.5)||a(v,m)>1.15)continue;let S=_e(v*.0105+20,m*.0105+3,4),E=_e(v*.02+70,m*.02,3),w=m>585&&x>90,A=it(.36,.52,S);if(w&&(A=Ue(v,m).d<60?.85:.55+.4*A),_>.02&&(A=.1),v>160&&m<-110&&m>-340&&(A=.92),m<-370&&(A=Math.max(A,.8)),x>60&&!w&&(A=Math.max(A,.62)),m>400&&m<600&&v>20&&(A=Math.max(A,.8)),n()>A*(d?.95:.86)+.03)continue;let M=m<235?Mn(v,m):99,b=n(),C;w?C=b<.66?he.cherry:b<.78?he.maple:b<.9?he.pine:he.oak:M<16&&b<.38?C=he.willow:E>.56?C=b<.75?he.cherry:he.oak:E<.3?C=b<.7?he.pine:he.elm:E>.5&&b<.55?C=he.maple:E>.34&&E<.375&&x<60?C=he.bamboo:C=b<.42?he.oak:b<.72?he.elm:b<.88?he.pine:b<.95?he.cherry:he.maple,r(C,v,m,(.78+.5*n())*(_>.02?.75:1))}};c(8.2,[-520,560,-500,900],!1),c(15,[-1080,1080,-1080,1080],!0);let l=[[3,760,-7.2],[8,735,6.8],[0,712,-6.8],[0,694,6.4],[0,672,-6.6],[0,655,6.6],[0,640,-7.5],[0,628,7.4]];for(let[,h,u]of l){let d=0,f=1e9;for(let p=-40;p<70;p++){let x=Ue(p,h).d;x<f&&(f=x,d=p)}let g=i(d+u,h),v=Ue(d,h).y-.5,m=Math.min(1.75,(v-g)/6);s.push({k:he.cherry,x:d+u,y:g-.2,z:h,s:m,rot:n()*6,tone:.55+.3*n(),hue:n(),ph:n()})}for(let h=-480;h<900;h+=5)for(let u=-220;u<420;u+=5){let d=u+(n()-.5)*5,f=h+(n()-.5)*5;if(Ue(d,f).d>75||!o(d,f,0)||i(d,f)<.7||a(d,f)>1.3)continue;let m=_e(d*.04+9,f*.04,3);n()>it(.4,.62,m)*.75+.03||Xn(d,f)>.25&&n()>.2||r(n()<.26?he.azalea:he.bush,d,f,.7+.9*n())}for(let h=le.z-120;h<le.z+130;h+=5.4)for(let u=le.x-125;u<le.x+125;u+=5.4){let d=u+(n()-.5)*4.6,f=h+(n()-.5)*4.6,g=Math.hypot(d-le.x,f-le.z);if(g>122||!o(d,f,1.2)||t(d,f,3)||i(d,f)<.9||a(d,f)>(g<80?2.4:1.2))continue;let m=_e(d*.022+4,f*.022+40,3),p=n();m>.47&&p<.62?r(n()<.7?he.cherry:he.maple,d,f,.62+.32*n()):p<.8&&r(n()<.62?he.azalea:he.bush,d,f,.8+.9*n())}for(let h of e){let u=h.garden?h.big?n()<.6?he.cherry:he.pine:n()<.42?he.azalea:he.bush:h.big?n()<.5?he.pine:he.maple:n()<.12?he.azalea:he.bush;s.push({k:u,x:h.x,y:h.y,z:h.z,s:h.big?h.s*.42:h.s*1.15,rot:n()*6,tone:.35+.5*n(),hue:n(),ph:n()})}return s}var ka=class{hit(t,e=.6){let n=Math.floor(t.x/this.C),s=Math.floor(t.z/this.C);for(let r=n-1;r<=n+1;r++)for(let o=s-1;o<=s+1;o++)for(let a of this.cells.get(`${r},${o}`)||[]){let c=this.R[a.k],l=t.x-a.x,h=t.z-a.z,u=c.r*a.s+e;if(l*l+h*h<u*u&&Math.abs(t.y-a.y-c.y*a.s)<c.h*a.s+e)return{x:a.x,z:a.z,pink:c.leaf,d:Math.hypot(l,h),r:u}}return null}constructor(t,e,n,s){let{kinds:r,imp:o,impMirror:a}=Md(t,n);this.kinds=r,this.T=s,this.R=so.map(p=>({y:p.balls.reduce((x,_)=>x+_[1],0)/p.balls.length,r:Math.max(...p.balls.map(x=>Math.hypot(x[0],x[2])+x[3]))*.82,h:p.h*.42,leaf:p.name==="cherry"||p.name==="azalea"?1:0}));let c=260,l=2600;this.cells=new Map,this.C=32,s.forEach((p,x)=>{let _=`${Math.floor(p.x/this.C)},${Math.floor(p.z/this.C)}`;(this.cells.get(_)||this.cells.set(_,[]).get(_)).push(p)});let h=(p,x,_,y,S)=>{let E=new De;for(let M in p.attributes)E.setAttribute(M,p.attributes[M]);E.setIndex(p.index);let w=new Dn(new Float32Array(_*8),8);w.setUsage(ni),E.setAttribute("iA",new Ze(w,4,0)),E.setAttribute("iB",new Ze(w,4,4)),E.instanceCount=0;let A=new pt(E,x);if(A.frustumCulled=!1,y){A.layers.disableAll();for(let M of y)A.layers.enable(M)}return e.add(A),{m:A,b:w,g:E,n:0,max:_}},u=(p,x,_,y)=>{let S=new De;for(let w in x.attributes)S.setAttribute(w,x.attributes[w]);S.setIndex(x.index),S.setAttribute("iA",p.g.attributes.iA),S.setAttribute("iB",p.g.attributes.iB),S.instanceCount=0;let E=new pt(S,_);if(E.frustumCulled=!1,y){E.layers.disableAll();for(let w of y)E.layers.enable(w)}return e.add(E),(p.also||=[]).push(S),E};this.L=r.map(p=>{let x=!p.trunk,_=h(p.leaf0,p.lm0,x?900:c),y=h(p.leaf1,p.lm1,x?2600:l),S=h(p.leaf1,p.dm,900,[3]);return u(_,p.wood0,p.wm),u(y,p.wood1,p.wm),x||u(S,p.wood1,p.dw,[3]),{a:_,b:y,s:S,small:x}}),this.bakeMeshes=r.map((p,x)=>{let _=s.filter(S=>S.k===x&&Math.hypot(S.x-30,S.z-160)<760),y=h(p.leaf1,p.dm,Math.max(1,_.length),[4]);return _.forEach(S=>this.put(y,S)),this.flush(y),y.m});let d=s.filter(p=>r[p.k].trunk),f=new De;f.setAttribute("position",new Zt(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),f.setIndex([0,1,2,0,2,3]);let g=new Float32Array(d.length*4),v=new Float32Array(d.length*4),m=new Float32Array(d.length*2);d.forEach((p,x)=>{g.set([p.x,p.y,p.z,p.s],x*4),v.set([p.rot,p.tone,p.hue,p.ph],x*4),m.set([p.k,0],x*2)}),f.setAttribute("iA",new rn(g,4)),f.setAttribute("iB",new rn(v,4)),f.setAttribute("iC",new rn(m,2)),f.instanceCount=d.length,this.far=new pt(f,o),this.far.frustumCulled=!1,e.add(this.far),this.farM=new pt(f,a),this.farM.frustumCulled=!1,this.farM.layers.set(1),e.add(this.farM),this.fr=new Gi,this.pm=new Ft,this.sp=new bi,this.count=d.length}put(t,e){if(t.n>=t.max)return;let n=t.b.array,s=t.n++*8;n[s]=e.x,n[s+1]=e.y,n[s+2]=e.z,n[s+3]=e.s,n[s+4]=e.rot,n[s+5]=e.tone,n[s+6]=e.hue,n[s+7]=e.ph}flush(t){t.g.instanceCount=t.n;for(let e of t.also||[])e.instanceCount=t.n;t.b.clearUpdateRanges(),t.b.addUpdateRange(0,t.n*8),t.b.needsUpdate=!0}baked(){for(let t of this.bakeMeshes)t.parent.remove(t),t.geometry.dispose()}update(t,e){for(let f of this.L)f.a.n=f.b.n=f.s.n=0;let n=236,s=this.C,r=t.position.x,o=t.position.y,a=t.position.z;this.fr.setFromProjectionMatrix(this.pm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let c=this.sp,l=Math.floor((r-n)/s),h=Math.floor((r+n)/s),u=Math.floor((a-n)/s),d=Math.floor((a+n)/s);for(let f=l;f<=h;f++)for(let g=u;g<=d;g++){let v=this.cells.get(`${f},${g}`);if(!v)continue;let m=(f+.5)*s,p=(g+.5)*s;if(Math.hypot(m-r,p-a)>n+24)continue;c.center.set(m,v[0].y+8,p),c.radius=48;let _=this.fr.intersectsSphere(c),y=Math.hypot(m-e.x,p-e.z);if(!(!_&&y>130))for(let S of v){let E=this.L[S.k],w=Math.hypot(S.x-r,S.y+6-o,S.z-a),A=this.kinds[S.k].h*S.s;y<135&&this.put(E.s,S),!(!_||w>n)&&(c.center.set(S.x,S.y+A*.5,S.z),c.radius=A*.75+1,this.fr.intersectsSphere(c)&&(E.small?w<42?this.put(E.a,S):w<190&&this.put(E.b,S):this.put(w<62?E.a:E.b,S)))}}for(let f of this.L)this.flush(f.a),this.flush(f.b),this.flush(f.s)}};async function Sd(i,t,e,n){let s={},r=new pa(i),o=s.mirror=new Aa(i,960,540),a=s.ground=Bf();await e(.2),t.add(Of(i)),t.add(Hf()),await e(.35),kf(t);let c=Jf(t);await e(.55);let l=Wf(t);s.rice=Vf(t,l),await e(.65);let h=s.vil=Kf(t,a);ed(h.I,a,c);for(let[p,x]of Qi.entries())for(let _ of[0,1])zt.uPosts.value[p*2+_].set(x.x+Math.cos(x.yaw)*7.1*(_*2-1),x.z-Math.sin(x.yaw)*7.1*(_*2-1));await e(.72);let u=xf(),d=bd(a,h.block,c),f=s.forest=new ka(i,t,u,d);console.log("trees",d.length),await e(.8),sd(t,u),rd(t,u,s.rice.lines),ad(t),cd(t,h);let g=new Oa(t,s.rice);s.life=new Ha(t,h,a);let v=s.fx=new za(t);s.bake=()=>{r.bake(t),f.baked();for(let p of h.I.baked)t.remove(p)};let m=new L;return s.update=(p,x,_,y)=>{f.update(_,x.p),h.I.update(_,x.p),g.update(x.u,zt.uTime.value),v.update(p,x,x.still),r.render(t,m.copy(x.p).setY(x.p.y+.6),y);let S=_.position.z>205&&_.position.z<420?6.6*it(228,250,_.position.z):0;(_.position.y<90||_.position.z<620)&&o.render(t,_,S)},s.reset=()=>v.reset(),s}var h2=ke([[-4,142],[-3.6,138],[-2.5,30],[0,19],[1.6,-17],[3,-16],[4.2,14],[6.8,24],[8,6],[9.2,-21],[10.6,-24],[11.9,8],[13.2,20],[14.5,-17],[15.7,12],[16.5,-16],[17,-62],[17.45,-116],[17.9,-134],[18.6,-132],[19.2,-98],[19.8,-40],[20.5,-14],[21.2,15],[22.2,-14],[23.5,-18],[24.2,22],[24.9,44],[25.7,38],[26.3,-4],[26.8,-72],[27.3,-118],[27.9,-127],[28.7,-138],[29.5,-163],[30.3,-202],[31.1,-236],[32,-247],[33,-246],[34,-241]]),u2=ke([[28,24],[29.5,22],[30.6,62],[31.6,99],[32.4,108],[36,104]]),f2=ke([[-4,8],[-3.4,8],[-2.2,10],[0,10.2],[3,10.4],[4.4,11.5],[6.5,10.8],[8,10.2],[10.6,9.6],[12.5,10.4],[16,10],[17.2,8.6],[18.6,8.2],[19.8,9.6],[24,10.4],[25.4,11],[27,8.4],[27.8,8.2],[28.8,10],[29.6,10.4],[31.4,6.2],[34,5.3]]),d2=ke([[-4,2.2],[-2.4,2.6],[0,2.1],[3.2,3.4],[4.4,4.2],[5.4,4.4],[7,2.8],[8,1.2],[9.2,2.3],[10.7,1.55],[12,2.4],[14,1.7],[16.2,2.2],[17.4,2.9],[18.1,3.7],[18.9,3.9],[19.9,1.9],[21,1.9],[22,2.2],[24,2.4],[25.2,4],[26.2,3.4],[27,2.6],[27.8,2.6],[28.8,3.6],[29.4,3],[31.2,3],[34,3.4]]),p2=ke([[0,.3],[3.2,.42],[4.4,.3],[8,.28],[12,.3],[15.6,.28],[16.5,0],[17.6,0],[18.8,0],[19.8,.3],[21,.34],[24,.34],[25.6,.1],[26.2,0],[28.2,0],[29.4,.25],[30.8,0]]),m2=ke([[-4,40],[-2.4,52],[0,54],[3,54],[4.6,60],[7,60],[9,54],[12,55],[17,58],[22,58],[24,55],[29.5,54],[31.5,42],[34,40]]),g2=ke([[24.2,0],[25,.3],[25.7,.24],[26.4,0],[29.4,0]]),Ed=new L(le.x,0,le.z),Va=new L,is=new L,ro=new L,wd=new L,Wa=class{constructor(t){this.c=t,this.off=new L,this.bo=0,this.kick=0,this.mode=0,this.ro=0}reset(){this.off.set(0,0,0),this.fresh=!0}update(t,e,n,s){let r=this.c,o=e.u,a=e.play?it(-2.4,-.8,o)*it(31.4,30.4,o):0,c=Rt(f2(o),10.2,a)*[1,1.35,.74][this.mode],l=this.fresh?1:1-Math.exp(-t*4.5);wd.subVectors(e.p,e.base),this.off.lerp(wd,l),this.bo+=(e.boost-this.bo)*(1-Math.exp(-t*3)),this.ro+=(e.roll-this.ro)*(this.fresh?1:1-Math.exp(-t*5)),this.fresh=!1,c*=1+.12*this.bo;let h=h2(o);e.play&&o>-2&&(h=o>28?u2(o):Tt(h,-24,Rt(34,24,it(27,28,o)))),h*=1-a;let u=it(40,100,Math.abs(h)),d=o-c/ws(o,is).length();for(let A=0;A<4;A++)d=o-(o-d)*Tt(c/Math.max(.5,Va.copy(e.base).distanceTo(Le(d,is))),.6,1.6);Le(d,Va),ro.subVectors(e.base,Va);let f=Math.atan2(-ro.x,-ro.z),g=gn(o),v=Math.atan2(Math.sin(g-f),Math.cos(g-f)),m=f+v*u,p=m+h*Math.PI/180,x=Rt(d2(o),2.6,a)+(e.play?.45*it(31,32.4,o):0),_=Math.hypot(ro.x,ro.z);r.position.set(e.base.x+Math.sin(p)*Rt(Math.max(_,c*.62),c,u),Rt(Va.y,e.base.y,Math.max(u,.25))+x,e.base.z+Math.cos(p)*Rt(Math.max(_,c*.62),c,u)).addScaledVector(this.off,.8),s&&(r.position.y=Math.max(r.position.y,s(r.position.x,r.position.z)+1.3));let y=Rt(p2(o),.32,a)*(1-u);Le(o+.55,is).sub(e.base).multiplyScalar(y),is.add(e.base).addScaledVector(this.off,.85),is.y+=Rt(1.25,1.7,u)-1.15*it(-3,-3.9,o);let S=(1-a)*g2(o)*(1-Math.min(1,this.off.length()*.03));S>0&&(Ed.y=is.y-7,is.lerp(Ed,S*.5));let E=.012+.05*this.bo+this.kick;this.kick*=Math.exp(-t*6),r.position.y+=E*.5*Math.sin(n*31),r.position.x+=E*.5*Math.sin(n*27+1);let w=this.ro*Rt(.24,.07,a)*(1-u);r.up.set(-Math.cos(m)*Math.sin(w),Math.cos(w),Math.sin(m)*Math.sin(w)),r.lookAt(is),r.fov=Rt(m2(o),56,a)+9*this.bo,r.updateProjectionMatrix(),r.updateMatrixWorld(!0)}};var Ih=35.2,Td=ke([[-4,2],[-2,9],[0,13],[3,14],[6,13],[7.5,8],[8.7,8],[9.6,17],[12,17],[16.6,15],[17.6,6.2],[23.4,6.2],[24.6,11],[29,11],[30.4,3],[31,0]]),v2=ke([[-4,3],[0,13],[7,12],[8,8],[9,13],[17,12],[23,9],[29,12],[30.6,2],[31,0]]),Lh=class{constructor(t){this.k=new Set,this.any=!1;let e=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];addEventListener("keydown",n=>{e.includes(n.code)&&(n.preventDefault(),this.k.add(n.code),this.any=!0),n.repeat||t(n.code)}),addEventListener("keyup",n=>this.k.delete(n.code)),addEventListener("blur",()=>this.k.clear()),addEventListener("pointerdown",()=>{this.any=!0})}ax(t,e){return(t.some(n=>this.k.has(n))?1:0)-(e.some(n=>this.k.has(n))?1:0)}},Ga=class{constructor(t){Object.assign(this,t),this.m={u:0,p:new L,base:new L,v:new L,yaw:0,pitch:0,roll:0,boost:0,wind:1,turn:0,climb:0,white:0,play:!this.film,hover:!1,lookX:0,thr:1},this.ev=[],this.R=new L,this.film||(this.in=new Lh(e=>{e==="KeyR"&&this.restart(),e==="KeyC"&&(this.rig.mode=(this.rig.mode+1)%3)})),this.restart()}restart(){let t=this.m;t.u=this.from,t.boost=0,t.roll=t.pitch=0,this.x=this.y=this.vx=this.vy=0,this.rate=0,this.slow=0,this.state=this.film?"film":"wait",this.time=0,this.w=0,t.hover=this.state==="wait",this.in&&(this.in.any=!1),this.rig.reset(),this.W?.reset?.(),this.onReset?.()}step(t){return this.film?this.auto(t):this.play(t)}auto(t){let e=this.m;e.still=this.hold,this.hold||(e.u+=t,e.u>Ji&&(this.restart(),e.u=0));let n=e.u;return e.white=this.hold?0:Math.max(Tt(1-(Ji-n)/.45),Tt(1-n/.5))**2,Le(n,e.base),e.p.copy(e.base),ws(n,e.v),e.yaw=gn(n),e.pitch=Ts(n)*.85,e.roll=Zr(n),e.turn=Tt(e.roll*.9,-1,1),e.climb=Tt((Ts(n+.25)-Ts(n))*3,-1,1),e.wind=Tt(e.v.length()/52,.3,1.3),e.boost=0,e.thr=1,this.rate=1,e}play(t){let e=this.m,n=this.in;e.still=!1,this.w+=t,this.state==="wait"&&n.any&&(this.state="fly",this.onStart?.());let s=this.state==="fly",r=e.u,o=it(31,30,e.u),a=n.ax(["KeyD","ArrowRight"],["KeyA","ArrowLeft"])*o*it(-2.6,-1.4,e.u),c=n.ax(["KeyW","ArrowUp"],["KeyS","ArrowDown"])*o*it(-2.6,-1.4,e.u),l=n.k.has("Space")&&s&&e.u>-2.4&&e.u<30?1:0;e.boost+=(l-e.boost)*(1-Math.exp(-t*4)),this.slow=Math.max(0,this.slow-t*1.2);let h=s?Rt(.6,1.06,e.boost)*(1-.45*this.slow)*Rt(1,.5,it(30.6,31.4,e.u))*Rt(1,.1,it(32.4,33.6,e.u))*it(Ih,Ih-.5,e.u):0;this.rate+=(h-this.rate)*(1-Math.exp(-t*(e.u<-2?.75:2))),e.u=Math.min(Ih,e.u+this.rate*t);let u=e.u;s&&u<30.8?this.time+=t:s&&this.state==="fly"&&!this.done&&(this.done=!0,this.onFinish?.()),u<30&&(this.done=!1),Le(u,e.base);let d=gn(u);ws(u,e.v);let f=e.v.length()*Math.max(this.rate,.02);e.v.multiplyScalar(this.rate);let g=this.R.set(Math.cos(d),0,-Math.sin(d)),v=12+9*this.rate;this.vx+=(a*v-this.vx)*(1-Math.exp(-t*(a?3.4:2.2))),this.vy+=(c*v*.72-this.vy)*(1-Math.exp(-t*(c?3.2:2.4)));let m=Rt(Td(u),Math.max(Td(u),14),it(4.5,8,this.y)),p=v2(u);if(Math.abs(this.x)>m&&(this.vx-=(this.x-Math.sign(this.x)*m)*9*t*4),this.y>p&&(this.vy-=(this.y-p)*9*t*4),this.x+=this.vx*t,this.y+=this.vy*t,u>30.2){let S=Math.exp(-t*1.4);this.x*=S,this.y*=S}e.p.copy(e.base).addScaledVector(g,this.x),e.p.y+=this.y,this.touch(u,t,g),e.v.addScaledVector(g,this.vx),e.v.y+=this.vy,e.yaw=d-Math.atan2(this.vx,Math.max(f,14))*.55;let x=Tt(Zr(u)*(.45+.6*this.rate)-this.vx*.05,-1.15,1.15);e.roll+=(x*(s?1:0)-e.roll)*(1-Math.exp(-t*6));let _=Ts(u)*.85*it(.02,.3,this.rate)+Tt(this.vy*.042,-.6,.6);e.pitch+=(_-e.pitch)*(1-Math.exp(-t*7)),e.turn=Tt(e.roll*.7-a*.4,-1,1),e.climb=Tt(c*.7,-1,1),e.wind=Tt(f/46,.12,1.3),e.thr=s?1:.3,e.hover=u<-3.2;let y=it(-3.3,-4,u);return e.lookX=y*(-.75+.35*Math.sin(this.w*.7))+(1-y)*Tt(-this.vx*.02,-.4,.4),e}bump(t){this.slow>.55||(this.slow=Math.min(1,this.slow+.7*t),this.rig.kick=.5*t,this.onBump?.(t))}touch(t,e,n){let s=this.m,r=s.p,o=Fa(r.x,r.z),a=Math.hypot(r.x-As.x,r.z-As.z),c=Math.max(this.W.ground(r.x,r.z),a<15?7.5+4*(1-(a/15)**2):0),l=t<-2.4?c+1.44:o>-50&&a>15?o+1.3:c+2.1;if(r.y<l){let h=l-r.y;r.y=l,this.y+=h,o>-50?(this.vy<-3&&this.onSplash?.(Tt(-this.vy/12)),this.vy=Math.max(this.vy,1.2)):t>-2.4&&(this.vy<-5&&this.bump(.5),this.vy=Math.max(this.vy,3))}if(this.rs=Math.max(0,(this.rs||0)-e),t>-1.5&&t<30&&this.rs<=0){let h=this.W.forest.hit(r);h&&(this.rs=.09,this.W.fx.leaves(r,s.v,h.pink),this.slow=Math.min(.5,this.slow+.1),this.onLeaves?.(1-h.d/h.r))}if(t>12.4&&t<17.2)for(let h of Qi){let u=r.x-h.x,d=r.z-h.z,f=Math.cos(h.yaw),g=Math.sin(h.yaw),v=u*g+d*f,m=u*f-d*g;if(!(Math.abs(v)>2.6||r.y>15))for(let p of[-7.1,7.1]){let x=m-p,_=2.7;if(Math.abs(x)<_){let y=(x<0?-1:1)*(_-Math.abs(x));this.x+=y*Math.min(1,e*14),r.addScaledVector(n,y*Math.min(1,e*14)),this.vx=Math.sign(y)*Math.max(Math.abs(this.vx)*.6,7),this.bump(.8)}}}if(Math.abs(t-x2)<.12){let h=r.y+.3-si.y,u=Math.hypot(this.x,h);if(u>6.9){let d=(u-6.9)/u;this.vx-=this.x*3,this.vy-=h*2.5,this.x-=this.x*d*Math.min(1,e*10),u>7.6&&this.bump(.8)}}}},x2=8.1;var Ad=[[-1.2,0,.5],[-.2,5,1.5],[.8,-7,1],[2,7,2.5],[4.3,-5,2],[5.2,-7,1],[6,-8,3],[6.9,6,-4],[8.1,0,-3],[9.2,9,1],[10.3,-8,.8],[11.2,8,1.5],[12.75,-4,0],[13.73,4,1.2],[14.71,-4,3],[15.69,4,.2],[16.67,-4,2.5],[18.05,4.5,-2],[18.95,-5,3],[19.95,3.5,4.5],[20.9,-5,-2.5],[21.9,5,1.5],[23,-5.5,3.5],[25,-7,3],[26.5,7,4],[28.1,-7,-2]],oo=Ad.length;function y2(){let i=new kt,t="#f2b53a";i.surf((e,n)=>{let s=e*6.2832,r=n*Math.PI,o=.6*(1+.04*Math.cos(r*2));return Z(Math.cos(s)*Math.sin(r)*o,Math.cos(r)*o,Math.sin(s)*Math.sin(r)*o)},26,18,t,0,{close:!0,flip:!0}),i.tube(Array.from({length:22},(e,n)=>{let s=n/22*6.2832;return[Math.cos(s)*.61,0,Math.sin(s)*.61]}),.05,"#d98a20",0,7,44,!0),i.box(.11,.3,1,0,-.6,0,"#5a3010",3,.02);for(let e of[1,-1])i.ball(.11,0,-.3,e*.52,"#5a3010",3,10,1,1,.6);i.tube([[-.14,.56,0],[-.12,.76,0],[0,.84,0],[.12,.76,0],[.14,.56,0]],.045,t,0,7,14);for(let e of[1,-1])i.surf((n,s)=>{let r=n*6.2832;return Z(e*(.1+.34*(1-Math.cos(r))*.5+s*.02),.82+.2*Math.sin(r)*(.5+.5*Math.sin(r*.5)),(s-.5)*.2)},18,2,"#e03a2c",1),i.surf((n,s)=>Z(e*(.05+s*.26)+(n-.5)*.15,.8-s*.55,.12+.05*Math.sin(s*5)),2,6,"#e03a2c",1);return i.ball(.1,0,.82,0,"#c42a20",1,8),i.tube(Array.from({length:40},(e,n)=>{let s=n/40*6.2832;return[Math.cos(s)*1.35,Math.sin(s)*1.35,0]}),.045,"#fff2c4",2,6,80,!0),i.geo()}var qa=class{constructor(t){let e=Le(0),n=Ad.map(([s,r,o])=>{Le(s,e);let a=gn(s);return{u:s,x:e.x+Math.cos(a)*r,y:e.y+o+.4,z:e.z-Math.sin(a)*r,w:a,s:1,got:!1}});this.B=n,this.h=new Zn(t,y2(),Ii("if(part<1.5||part>2.5){float a=t*1.5+iB.y*9.;p.xz=rot(a)*p.xz;n.xz=rot(a)*n.xz;p.xy=rot(.16*sin(t*2.6+iB.y*20.))*p.xy;}else p*=1.+.05*sin(t*3.+iB.y*20.);p.y+=.22*sin(t*1.8+iB.y*30.);","if(part<.5){vec3 R=reflect(-V,n);c=mix(c,c*c*1.2,.4);gl=0.;c+=c*smoothstep(.1,.9,R.y)*.8;vec3 H=normalize(V+uSun);c+=vec3(1.,.85,.5)*smoothstep(.6,.95,pow(max(dot(n,H),0.),18.))*2.;tr=.25;}if(part>1.5&&part<2.5){gl=.85;}"),n.length),this.reset()}reset(){for(let t of this.B)t.got=!1,t.s=1,t.dx=t.dy=t.dz=0;this.n=0}update(t,e,n){let s=null;return this.B.forEach((r,o)=>{if(n&&!r.got){let a=e.p.x-r.x-r.dx,c=e.p.y+.5-r.y-r.dy,l=e.p.z-r.z-r.dz,h=Math.hypot(a,c,l);if(h<6){let u=Math.min(1,t*7*(1-h/6.5));r.dx+=a*u,r.dy+=c*u,r.dz+=l*u}h<2.9&&(r.got=!0,this.n++,s=r)}r.got&&(r.s=Math.max(0,r.s-t*6)),this.h.set(o,[r.x+r.dx,r.y+r.dy,r.z+r.dz,r.s*1.05,r.w,o/26,0,0,0,0,0,0])}),this.h.flush(),s}};var _2=[...Qi.map(i=>[i.u,"pass",1]),[8.1,"pass",1.3],...ri.filter((i,t)=>t%5===2&&vn(i.x,i.z)>22&&i.u<23.2).map(i=>[i.u,"lanterns",1]),[8.9,"crane",.9],[9.1,"wings",1],[9.35,"crane",1.1],[9.7,"crane",1],[9.75,"wings",1],[10.2,"crane",1.2],[10.5,"wings",.8],[10.9,"crane",.95],[.5,"bird",1],[1.3,"bird",1.2],[2.4,"bird",.9],[3.4,"bird",1.1],[7.3,"bird",1],[24.8,"bird",1.15],[30.2,"bird",1],[18.6,"meow",1.15],[20.9,"meow",.9],[22.4,"meow",1.3],[32.15,"meow",1.05],[10.05,"splash",.8]].sort((i,t)=>i[0]-t[0]),Rd=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,Xa=class{constructor(t,e,n,s,r){if(Object.assign(this,{F:e,A:n,fx:s}),this.lu=e.m.u,this.t=0,r)return;this.bells=new qa(t);let o=document.createElement("div");o.id="hud",o.innerHTML='<div class="tr off"></div><div class="mid"><b>Number Five Over the Valley</b><span>W S climb and dive, A D turn, or the arrows. Space boost, C camera, R start again</span></div>',document.body.append(o),this.tr=o.querySelector(".tr"),this.mid=o.querySelector(".mid"),this.b=o.querySelector("b"),this.s=o.querySelector("span"),e.onStart=()=>{n.init(),this.mid.classList.add("off"),this.tr.classList.remove("off")},e.onReset=()=>{this.bells.reset(),this.t=0,this.b.textContent="Number Five Over the Valley",this.s.textContent="W S climb and dive, A D turn, or the arrows. Space boost, C camera, R start again",this.mid.classList.remove("off"),this.tr.classList.add("off")},e.onBump=a=>n.bump(a),e.onLeaves=a=>n.rustle(a),e.onSplash=a=>n.splash(a),e.onFinish=()=>{let a=this.bells.n;n.finish(1),this.b.textContent=a===oo?"Every single bell":a>oo*.7?"A fine morning flight":"Home with the sun",this.s.textContent=`${a} of ${oo} bells in ${Rd(e.time)}. R to fly again`,this.mid.classList.remove("off"),this.tr.classList.add("off")}}update(t,e){let n=this.A,s=e.u,r=this.F;if(this.bells){let h=this.bells.update(t,e,r.state==="fly");h&&(n.collect(this.bells.n-1),this.fx.burst(h.x+h.dx,h.y+h.dy,h.z+h.dz));let u=`${this.bells.n} of ${oo}<br>${Rd(r.time)}`;u!==this.ls&&(this.tr.innerHTML=this.ls=u)}if(!e.still&&s>this.lu&&s-this.lu<.5)for(let[h,u,d]of _2)h>this.lu&&h<=s&&n[u](d);this.lu=s,this.t=r.film?s:this.t+t,n.tick(this.t,s);let o=e.p,a=o.z<232&&o.z>-10?it(6,-10,Mn(o.x,o.z))*it(22,3,o.y):0,c=Math.exp(-Math.hypot(o.x-Fe.x,(o.y-40)*.4,o.z-Fe.z)/48),l=Tt(1-Xn(o.x,o.z))*(1-a)*it(60,4,o.y-8-(o.z>560?112:0));n.flow(e.hover&&!r.film?.12+.5*r.rate:Tt(.66+e.pitch*.55+.1*Math.abs(e.roll),.3,1),Tt(e.v.length()/52),e.boost,Tt(Math.abs(e.roll)),e.skim||0,a,c,l)}};var Ls=i=>440*2**((i-69)/12);var M2={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Pd=i=>M2[i[0]]+(i[1]==="#"?1:0)+12*(+i[i.length-1]+1),b2=i=>i.trim().split(/\s+/).map(t=>t==="."?null:Pd(t)),Cd=[{at:-9,ch:["D2 F#4 A4 D5","G2 G4 B4 D5"],tune:["A5 . . . F#5 . . .","B5 . . . A5 . . ."],lead:2,arp:1,pad:.5},{at:-3.2,ch:["D2 F#4 A4 D5","G2 G4 B4 D5"],tune:["A5 . F#5 A5 B5 . A5 .","D6 . B5 A5 F#5 . E5 F#5"],lead:1,arp:1,pad:.7,shake:1},{at:3.6,ch:["E2 G4 B4 E5","A2 A4 C#5 E5"],tune:["G5 . A5 . B5 . C#6 .","D6 . . C#6 E6 . . ."],lead:1,arp:2,pad:1.5,swell:1,shake:1},{at:7.8,ch:["G2 G4 B4 D5","D2 F#4 A4 D5"],tune:["B5 . D6 . B5 A5 . F#5","A5 . . F#5 E5 . D5 ."],lead:3,arp:1,pad:.8},{at:11.8,ch:["B1 F#4 B4 D5","G2 G4 B4 D5","A2 A4 C#5 E5"],tune:["F#5 F#5 . E5 F#5 . A5 .","B5 . A5 . F#5 . D5 .","E5 . F#5 . A5 . C#6 ."],lead:3,arp:2,pad:.8,drum:1,shake:1},{at:16.9,ch:["D2 F#4 A4 D5","B1 F#4 B4 D5","G2 G4 B4 D5","A2 A4 C#5 E5"],tune:["D6 . A5 F#5 A5 . B5 A5","F#5 . D5 . F#5 G5 A5 .","B5 . D6 B5 A5 . G5 .","A5 . B5 . C#6 . E6 ."],lead:4,arp:2,pad:.7,drum:2,shake:2,bass:2},{at:23.8,ch:["E2 G#4 B4 E5","C#2 G#4 C#5 E5","A2 A4 C#5 E5"],tune:["E6 . B5 G#5 B5 . C#6 B5","E6 . F#6 . G#6 . E6 .","F#6 . E6 . C#6 . E6 ."],lead:4,arp:2,pad:1.3,drum:1,shake:2,bass:2,swell:1},{at:28.9,ch:["A2 A4 C#5 E5","E2 G#4 B4 E5"],tune:["C#6 . E6 . A6 . G#6 F#6","G#6 . B5 . E6 . . ."],lead:1,arp:1,pad:1.6,shake:1,bell:1}].map(i=>({...i,ch:i.ch.map(t=>t.split(" ").map(Pd)),tune:i.tune.map(b2)})),Ya=class{constructor(){this.on=!1,this.next=null,this.sec=-1,this.sb=0,this.lt=0,this.seed=7}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}init(t=null){if(this.on)return;let e=this.c=t||new(window.AudioContext||window.webkitAudioContext);this.on=!0;let n=e.sampleRate,s=(f,g)=>{let v=e.createGain();return v.gain.value=f,g&&v.connect(g),v};this.G=s;let r=e.createDynamicsCompressor();r.threshold.value=-13,r.ratio.value=7,r.attack.value=.004,r.release.value=.18;let o=s(.8,e.destination);r.connect(o),this.out=s(1.2,r),this.mus=s(1.05,this.out),this.fx=s(1,this.out);let a=(f,g,v=1)=>{let m=e.createBuffer(v,Math.floor(f*n),n);for(let p=0;p<v;p++){let x=m.getChannelData(p);for(let _=0;_<x.length;_++)x[_]=g(_/n,_,p)}return m},c=e.createConvolver();c.buffer=a(2.4,f=>(this.rnd()*2-1)*Math.exp(-f*2.6)*Math.min(1,f*80),2),this.rev=s(.42,c),c.connect(this.out),this.noise=a(3,()=>this.rnd()*2-1);let l=Array.from({length:28},()=>.75+.5*this.rnd()),h=28,u=a(1,f=>{let g=Math.floor(f*h),v=f*h-g,m=v/h;return l[g]*(Math.sin(6.283*92*m)*Math.exp(-m*70)*.9+Math.sin(6.283*210*m)*Math.exp(-m*130)*.35)+.06*Math.sin(6.283*56*f)}),d=(f,g,v,m=null)=>{let p=e.createBufferSource();p.buffer=f,p.loop=!0;let x=s(g,v);if(m){let _=e.createBiquadFilter();Object.assign(_,{type:m[0]}),_.frequency.value=m[1],_.Q.value=m[2]||.7,p.connect(_),_.connect(x),p.q=_}else p.connect(x);return p.start(),p.g=x,p};this.eng=d(u,0,this.fx,["lowpass",620]),this.prop=d(this.noise,0,this.fx,["bandpass",260,1.2]),this.windN=d(this.noise,0,this.fx,["bandpass",700,.5]),this.windH=d(this.noise,0,this.fx,["highpass",3800]),this.waterN=d(this.noise,0,this.fx,["bandpass",1500,.4]),this.fallN=d(this.noise,0,this.fx,["lowpass",900]),this.leafN=d(this.noise,0,this.fx,["bandpass",5200,.6]),this.spray=d(this.noise,0,this.fx,["highpass",2400]),e.state==="suspended"&&!e.startRendering&&e.resume()}set(t,e,n=.08){t.setTargetAtTime(e,this.c.currentTime,n)}flow(t,e,n,s,r,o,a,c){if(!this.on)return;let l=t;this.set(this.eng.playbackRate,.4+.42*l+.2*e+.28*n+.05*s,.15),this.set(this.eng.g.gain,.05+.035*l+.045*n),this.set(this.eng.q.frequency,460+520*l+600*n),this.set(this.prop.g.gain,.035*l+.04*n),this.set(this.prop.q.frequency,190+160*l),this.set(this.windN.g.gain,.012+.075*e*e+.05*n+.06*s),this.set(this.windN.q.frequency,420+700*e+500*s),this.set(this.windH.g.gain,.004+.012*e+.02*n),this.set(this.waterN.g.gain,.034*o),this.set(this.fallN.g.gain,.62*a*a),this.set(this.leafN.g.gain,.022*c*(.5+e)),this.set(this.spray.g.gain,.16*r,.04)}env(t,e,n,s,r,o=0){let a=this.c.createGain();if(a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(s,e+n),a.gain.exponentialRampToValueAtTime(1e-4,e+n+r),a.connect(t),o){let c=this.G(o,this.rev);a.connect(c)}return a}osc(t,e,n,s,r){let o=this.c.createOscillator();return o.type=t,o.frequency.setValueAtTime(e,n),o.connect(r),o.start(n),o.stop(n+s+.05),o}nz(t,e,n,s,r,o=.8){let a=this.c.createBufferSource();a.buffer=this.noise,a.loop=!0;let c=this.c.createBiquadFilter();return c.type=s,c.frequency.setValueAtTime(r,t),c.Q.value=o,a.connect(c),c.connect(n),a.start(t,this.rnd()*2),a.stop(t+e+.05),c}pluck(t,e,n,s=.5,r=1){let o=Ls(t),a=this.env(this.mus,e,.003,n,s,.5);this.osc("triangle",o,e,s,a);let c=this.env(this.mus,e,.002,n*.42*r,s*.35,.2);this.osc("sine",o*3.99,e,s,c)}box(t,e,n){let s=Ls(t),r=this.env(this.mus,e,.002,n,1.3,1);this.osc("sine",s,e,1.3,r);let o=this.env(this.mus,e,.001,n*.3,.35,.6);this.osc("sine",s*2.76,e,.4,o),this.osc("sine",s*5.4,e,.2,this.env(this.mus,e,.001,n*.12,.12))}flute(t,e,n,s){let r=Ls(t),o=this.c.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(s,e+.05),o.gain.setValueAtTime(s*.85,e+n*.7),o.gain.linearRampToValueAtTime(0,e+n+.1),o.connect(this.mus),o.connect(this.G(.7,this.rev));let a=this.osc("triangle",r,e,n+.1,o),c=this.osc("sine",r*2,e,n+.1,this.G(.16,o)),l=this.c.createOscillator(),h=this.G(r*.006);l.frequency.value=5.2,l.connect(h),h.connect(a.frequency),h.connect(c.frequency),l.start(e+.12),l.stop(e+n+.2);let u=this.env(this.mus,e,.02,s*.1,n*.5);this.nz(e,n*.5,u,"bandpass",r*2,3)}reed(t,e,n,s){let r=Ls(t),o=this.c.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(900,e),o.frequency.linearRampToValueAtTime(r*4.5,e+.05);let a=this.env(this.mus,e,.018,s,n+.12,.45);o.connect(a),this.osc("square",r,e,n+.15,this.G(.55,o)),this.osc("triangle",r,e,n+.15,this.G(.8,o))}pad(t,e,n,s){let r=this.c.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(700,e),r.frequency.linearRampToValueAtTime(1700,e+n*.6);let o=this.c.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(s,e+n*.35),o.gain.setValueAtTime(s,e+n*.75),o.gain.linearRampToValueAtTime(0,e+n+.5),r.connect(o),o.connect(this.mus),o.connect(this.G(.6,this.rev));for(let a of t)for(let c of[-5,6]){let l=this.osc("sawtooth",Ls(a),e,n+.5,r);l.detune.value=c}}bass(t,e,n){let s=this.env(this.mus,e,.006,n,.36,.05),r=Ls(t);this.osc("triangle",r,e,.4,s),this.osc("sine",r*2,e,.3,this.G(.3,s))}drum(t,e,n=105){let s=this.env(this.mus,t,.003,e,.34,.25);this.osc("sine",n,t,.36,s).frequency.exponentialRampToValueAtTime(n*.5,t+.22),this.nz(t,.05,this.env(this.mus,t,.001,e*.3,.05),"lowpass",1400)}shaker(t,e){this.nz(t,.06,this.env(this.mus,t,.008,e,.05),"highpass",6500)}wood(t,e,n=920){let s=this.env(this.mus,t,.001,e,.07,.3);this.osc("sine",n,t,.08,s),this.osc("triangle",n*1.51,t,.06,this.G(.4,s))}tick(t,e){if(this.on)for((this.next==null||Math.abs(t-this.lt)>.6)&&(this.next=Math.ceil(t/.25),this.sec=-1),this.lt=t;this.next*.25<t+.14;){let n=this.next++,s=(n%8+8)%8,r=this.c.currentTime+Math.max(0,n*.25-t)+.02;if(s===0||this.sec<0){let o=0;Cd.forEach((a,c)=>{e+.15>=a.at&&(o=c)}),o!==this.sec?(this.sec=o,this.sb=0):s===0&&this.sb++}this.play(Cd[this.sec],this.sb,s,r)}}play(t,e,n,s){let r=t.ch[e%t.ch.length],o=t.tune[e%t.tune.length],[a,...c]=r;n===0&&(this.pad(c,s,2,.02*t.pad),t.swell&&this.nz(s,1.9,(()=>{let u=this.c.createGain();return u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(.05,s+1.7),u.gain.linearRampToValueAtTime(0,s+2),u.connect(this.mus),u})(),"highpass",5200)),(t.bass===2?n%2===0:n===0||n===4)&&this.bass(a+12+(n===4?7:0)+(t.bass===2&&n===6?12:0),s,.26);let l=o[n];if(l){let u=1;for(;n+u<8&&!o[n+u];)u++;let d=Math.min(u,4)*.25*.92;t.lead===1?this.flute(l,s,d,.15):t.lead===2?this.box(l,s,.13):t.lead===3?this.pluck(l,s,.24,.7):(this.reed(l-12,s,d,.085),this.pluck(l,s,.13,.5)),t.lead===1&&n===0&&this.box(l,s,.05)}let h=[0,1,2,1,2,0,2,1];this.pluck(c[h[n]],s,.075,.35,.6),t.arp===2&&this.pluck(c[h[(n+3)%8]]+12,s+.25/2,.045,.25,.6),t.shake&&(this.shaker(s,n%2?.035:.018),t.shake===2&&this.shaker(s+.25/2,.014)),t.drum&&((n===0||n===3||n===6&&t.drum===2)&&this.drum(s,.34),n===4&&this.drum(s,.22,150),t.drum===2&&(n===2||n===5)&&this.wood(s,.07,n===2?880:1100)),t.bell&&n%4===0&&this.box(c[(n/4+e)%3]+24,s,.05)}collect(t){if(!this.on)return;let e=this.c.currentTime,n=[74,76,78,81,83,86,88,90],s=n[t%8];for(let[r,o,a]of[[0,0,.2],[.07,7,.15],[.14,12,.12]]){let c=Ls(s+o),l=this.env(this.fx,e+r,.002,a,.7,.8);this.osc("sine",c,e+r,.7,l),this.osc("sine",c*2.76,e+r,.25,this.env(this.fx,e+r,.001,a*.35,.2,.4))}for(let r=0;r<5;r++)this.nz(e+r*.045,.03,this.env(this.fx,e+r*.045,.001,.05,.03),"bandpass",7200+500*r,9)}bump(t){if(!this.on)return;let e=this.c.currentTime,n=this.env(this.fx,e,.002,.5*t,.22,.3);this.osc("sine",150,e,.25,n).frequency.exponentialRampToValueAtTime(60,e+.2),this.nz(e,.12,this.env(this.fx,e,.001,.22*t,.11),"bandpass",900,1.5)}rustle(t){if(!this.on)return;let e=this.c.currentTime;for(let n=0;n<3;n++)this.nz(e+n*.035,.08,this.env(this.fx,e+n*.035,.01,.05+.06*t,.07,.1),"bandpass",3600+900*n,.9)}splash(t){if(!this.on)return;let e=this.c.currentTime;this.nz(e,.9,this.env(this.fx,e,.02,.24*t,.8,.3),"bandpass",2600,.5).frequency.exponentialRampToValueAtTime(700,e+.8);for(let s=0;s<6;s++){let r=e+.1+this.rnd()*.6;this.osc("sine",500+900*this.rnd(),r,.07,this.env(this.fx,r,.002,.05*t,.06,.3)).frequency.exponentialRampToValueAtTime(1600,r+.06)}}pass(t){if(!this.on)return;let e=this.c.currentTime,n=this.nz(e,.42,this.env(this.fx,e,.09,.3*t,.26,.25),"bandpass",420,1.1);n.frequency.linearRampToValueAtTime(1500,e+.1),n.frequency.exponentialRampToValueAtTime(260,e+.4)}lanterns(t){if(!this.on)return;let e=this.c.currentTime;for(let n=0;n<6;n++){let s=e+n*.05+this.rnd()*.04,r=480+260*this.rnd();this.osc("sine",r,s,.06,this.env(this.fx,s,.001,.09*t,.05,.3)),this.nz(s,.05,this.env(this.fx,s,.004,.05*t,.04),"bandpass",2300,2)}}crane(t){if(!this.on)return;let e=this.c.currentTime;for(let n=0;n<2;n++){let s=e+n*.2,r=this.env(this.fx,s,.02,.1,.17,.9),o=this.c.createBiquadFilter();o.type="bandpass",o.frequency.value=1250*t,o.Q.value=3,o.connect(r);let a=this.osc("sawtooth",560*t,s,.18,o);a.frequency.linearRampToValueAtTime(690*t,s+.06),a.frequency.linearRampToValueAtTime(520*t,s+.18)}}wings(t){if(!this.on)return;let e=this.c.currentTime;for(let n=0;n<9;n++)this.nz(e+n*.085,.07,this.env(this.fx,e+n*.085,.025,.055*t*(1-n/11),.05,.2),"bandpass",620+60*(n%3),1.2)}bird(t){if(!this.on)return;let e=this.c.currentTime;for(let n=0;n<3;n++){let s=e+n*.11,r=this.osc("sine",2600*t,s,.08,this.env(this.fx,s,.01,.038,.07,.7));r.frequency.linearRampToValueAtTime((3400+300*n)*t,s+.04),r.frequency.linearRampToValueAtTime(2500*t,s+.08)}}meow(t){if(!this.on)return;let e=this.c.currentTime,n=.42,s=this.env(this.fx,e,.05,.22,n,.5),r=this.c.createBiquadFilter();r.type="bandpass",r.Q.value=2.2,r.frequency.setValueAtTime(900*t,e),r.frequency.linearRampToValueAtTime(1900*t,e+.14),r.frequency.linearRampToValueAtTime(800*t,e+n),r.connect(s);let o=this.osc("sawtooth",480*t,e,n,r);o.frequency.linearRampToValueAtTime(680*t,e+.14),o.frequency.linearRampToValueAtTime(430*t,e+n),this.osc("triangle",480*t,e,n*.8,this.G(.25,r)).frequency.linearRampToValueAtTime(680*t,e+.14)}finish(t){if(!this.on)return;let e=this.c.currentTime;[64,68,71,76,80,83,88].forEach((n,s)=>this.box(n,e+s*.09,.12*t))}};var Ns=new URLSearchParams(location.search),ss=(i,t)=>Ns.has(i)?+Ns.get(i):t,Ar=Ns.get("shot"),ao=Ns.get("auto")==="1"||Ns.has("t")||!!Ar,S2=Ns.get("hold")==="1"||!!Ar,Id=document.getElementById("load"),E2=Id.querySelector("i"),Nh=i=>(E2.style.setProperty("--p",`${i*100}%`),new Promise(t=>setTimeout(t,0))),En=new ta({canvas:document.getElementById("view"),antialias:!1,powerPreference:"high-performance",stencil:!1});En.setPixelRatio(1);En.autoClear=!1;En.toneMapping=Qn;En.outputColorSpace=Yi;En.info.autoReset=!1;var Sn=new $e(54,1,.25,6e3);Sn.layers.enable(2);var Us=new fa(En),rs=null,Ka=ss("scale",1),Dh=0,Uh=0;function ja(){let i=innerWidth,t=innerHeight;En.setSize(i,t,!1),Us.setSize(Math.round(i*Ka),Math.round(t*Ka)),rs?.mirror.size(i>>1,t>>1),Sn.aspect=i/t,Sn.updateProjectionMatrix()}addEventListener("resize",ja);ja();vf(En);await Nh(.05);var lo=new ei,co=new Ea(lo);await Nh(.12);rs=await Sd(En,lo,i=>Nh(.12+i*.88),co);ja();var Fh=new Wa(Sn),ho=new Ga({film:ao,hold:S2,from:Ar==="valley"?3.75:Ar==="cat"?ss("t",31.8):ss("t",ao?0:-4),W:rs,hero:co,rig:Fh}),$a=new L,Ja=Ns.get("perf")?new da(En.getContext()):null,zh=new Ya,Ld=new Xa(lo,ho,zh,rs.fx,ao);if(ao){let i=()=>zh.init();addEventListener("keydown",i,{once:!0}),addEventListener("pointerdown",i,{once:!0})}var Ds={orbit:ss("orbit",118),dist:ss("dist",5.2),high:ss("high",3),y:ss("y",1.35),fov:ss("fov",38)};function Bh(i){zt.uTime.value+=i,En.info.reset();let t=ho.step(i);if(co.update(i,t),Fh.update(i,t,zt.uTime.value,rs.ground),Ar==="cat"){let e=t.yaw+Ds.orbit*Math.PI/180;Sn.position.set(t.p.x+Math.sin(e)*Ds.dist,t.p.y+Ds.high,t.p.z+Math.cos(e)*Ds.dist),Sn.up.set(0,1,0),Sn.lookAt(t.p.x,t.p.y+Ds.y,t.p.z),Sn.fov=Ds.fov,Sn.updateProjectionMatrix(),Sn.updateMatrixWorld(!0)}zt.uCam.value.copy(Sn.position),$a.set(-Math.sin(t.yaw),0,-Math.cos(t.yaw)),zt.uHero.value.set(t.p.x,t.p.y,t.p.z,1),zt.uHeroF.value.set($a.x,0,$a.z,t.u),rs.update(i,t,Sn,$a),Ld.update(i,t),Us.white=t.white||0,Us.blur=Ar?0:1+.5*t.boost,Us.render(lo,Sn,co.inv,i)}rs.bake();for(let i=0;i<3;i++)Bh(1/60);ho.restart();Us.cut();window.__game={audio:zh,story:Ld,F:ho,W:rs,rig:Fh,U:zt,hero:co,camera:Sn,renderer:En,post:Us,scene:lo,pos:Le,T1:Ji,frame:Bh,tune:Ds};Ja&&setInterval(()=>console.warn(`u ${ho.m.u.toFixed(1)} ${Ja.report()} | calls ${En.info.render.calls} tris ${(En.info.render.triangles/1e6).toFixed(2)}M`),2e3);Id.classList.add("off");window.__ready=!0;var Za=performance.now();function w2(i){ao||document.hidden||i>200||(Uh++,i>20.5&&Dh++,Uh>=90&&(Dh>40&&Ka>.55&&(Ka-=.1,ja(),Us.cut()),Uh=Dh=0))}(function i(t){w2(t-Za);let e=Math.min(.05,Math.max(0,(t-Za)/1e3));Za=t,Ja?.begin(),Bh(e),Ja?.end(),requestAnimationFrame(i)})(Za);
