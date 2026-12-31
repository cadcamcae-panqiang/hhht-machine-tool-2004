(()=>{var Ui=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Hm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Nm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=$s("canvas");return i.style.display="block",i}function Uh(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function Mf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Mf(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Mf(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){let e=i.join(" ");e in nd||(nd[e]=!0,nt(...i))}function vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Fh(i,e){return(i%e+e)%e}function Um(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fm(i,e,t){return i!==e?(t-i)/(e-i):0}function Nr(i,e,t){return(1-t)*i+t*e}function Om(i,e,t,n){return Nr(i,e,1-Math.exp(-t*n))}function km(i,e=1){return e-Math.abs(Fh(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wm(i,e){return i+Math.random()*(e-i)}function Xm(i){return i*(.5-Math.random())}function qm(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Ws}function $m(i){return i*Js}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Oh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Km(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wf(i,e){if(e.constructor===Float32Array)return i;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sf(i,e){if(e.constructor===Float32Array)return i;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function jm(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:St,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ic(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}function Hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=n.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function p0(i,e,t,n,s,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===$i,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ra);return c<t.near||c>t.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ta),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);let h=p0(i,e,t,n,ta,na,ia,xd);if(h){let d=new O;vi.getBarycoord(xd,ta,na,ia,d),s&&(h.uv=vi.getInterpolatedAttribute(s,a,l,c,d,new Te)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,d,new Te)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};vi.getNormal(ta,na,ia,u.normal),h.face=u,h.barycoord=d}return h}function ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),Oa.fromBufferAttribute(a,r),t.distanceSqToSegment(Fa,Oa,$c,Ed)>n)return;$c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($c);if(!(c<e.near||c>e.far))return{distance:c,point:Ed.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function wd(i,e,t,n,s,r,o){let a=sh.distanceSqToPoint(i);if(a<t){let l=new O;sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function zh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Rd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function g0(i,e){let t=1-i;return t*t*e}function x0(i,e){return 2*(1-i)*i*e}function y0(i,e){return i*i*e}function Br(i,e,t,n){return g0(i,e)+x0(i,t)+y0(i,n)}function _0(i,e){let t=1-i;return t*t*t*e}function E0(i,e){let t=1-i;return 3*t*t*i*e}function M0(i,e){return 3*(1-i)*i*i*e}function v0(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return _0(i,e)+E0(i,t)+M0(i,n)+v0(i,s)}function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Rf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=A0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return no(r,o,t,a,l,c,0),o}function Rf(i,e,t,n,s){let r;if(s===O0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ad(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ad(o/n|0,i[o],i[o+1],r);return r&&sr(r,r.next)&&(so(r),r=r.next),r}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(sr(t,t.next)||zt(t.prev,t,t.next)===0)){if(so(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function no(i,e,t,n,s,r,o){if(!i)return;!o&&r&&D0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?S0(i,n,s,r):w0(i)){e.push(l.i,i.i,c.i),so(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=T0(hs(i),e),no(i,e,t,n,s,r,2)):o===2&&R0(i,e,t,n,s,r):no(hs(i),e,t,n,s,r,1);break}}}function w0(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Dr(s,a,r,l,o,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function S0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),y=Math.max(a,l,c),p=Math.max(h,d,u),m=oh(f,g,e,t,n),M=oh(y,p,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=m&&_&&_.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Dr(a,h,l,d,c,u,E.x,E.y)&&zt(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Dr(a,h,l,d,c,u,_.x,_.y)&&zt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&Dr(a,h,l,d,c,u,E.x,E.y)&&zt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Dr(a,h,l,d,c,u,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!sr(n,s)&&Cf(n,t,t.next,s)&&io(n,s)&&io(s,n)&&(e.push(n.i,t.i,s.i),so(t),so(t.next),t=i=s),t=t.next}while(t!==i);return hs(t)}function R0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&B0(o,a)){let l=Pf(o,a);o=hs(o,o.next),l=hs(l,l.next),no(o,e,t,n,s,r,0),no(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(N0(c))}s.sort(C0);for(let r=0;r<s.length;r++)t=P0(s[r],t);return t}function C0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function P0(i,e){let t=I0(i,e);if(!t)return e;let n=Pf(t,i);return hs(n,n.next),hs(t,t.next)}function I0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(sr(i,t))return t;do{if(sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Af(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);io(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&L0(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function L0(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function D0(i,e,t,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H0(s)}function H0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function oh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Af(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Af(i,e,t,n,s,r,o,a)}function B0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&(io(i,e)&&io(e,i)&&F0(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||sr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function sr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=ga(zt(i,e,t)),r=ga(zt(i,e,n)),o=ga(zt(t,n,i)),a=ga(zt(t,n,e));return!!(s!==r&&o!==a||s===0&&ma(i,t,e)||r===0&&ma(i,n,e)||o===0&&ma(t,i,n)||a===0&&ma(t,e,n))}function ma(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ga(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function io(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function F0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=ah(i.i,i.x,i.y),n=ah(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ad(i,e,t,n){let s=ah(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Cd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function G0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function z0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Id(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=gs(i[t]);for(let s in n)e[s]=n[s]}return e}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Vh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function q0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Y0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Lf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=q0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Hd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function kd(i,e){return i.distance-e.distance}function uh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)uh(r[o],e,t,!0)}}function qh(i,e,t,n){let s=ng(n);switch(t){case Ph:return i*e;case Lh:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case Ih:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case vo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case bl:return Math.max(i,16)*Math.max(e,8)/4;case El:case vl:return Math.max(i,8)*Math.max(e,8)/2;case wl:case Sl:case Rl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:case To:case Cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ro:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(i){switch(i){case Cn:case Th:return{byteLength:1,components:1};case ur:case Rh:case jn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Jn:case pl:case Kn:return{byteLength:4,components:1};case Ah:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Zn,Tn,Gd,fh,zd,_o,cl,lr,$i,Rn,qt,us,cr,ph,mh,gh,Vd,ds,Wd,Xd,qd,Yd,$d,Zd,Jd,Kd,xh,yh,jd,Qd,ef,tf,nf,sf,rf,of,af,wa,Sa,Ta,qs,Ra,Aa,Ca,Pa,hl,lf,cf,ai,_h,Eh,Mh,Eo,vh,bh,wh,Sh,fs,hr,ul,dl,si,An,Ia,ln,hf,Mo,Sn,fl,Ci,Cn,Th,Rh,ur,pl,Jn,Kn,jn,ml,gl,ps,Ah,Ch,Ph,Ih,Qn,wi,Pi,Lh,xl,Zi,yl,_l,vo,bo,wo,So,El,Ml,vl,bl,wl,Sl,Tl,Rl,Al,To,Cl,Pl,Il,Ll,Dl,Hl,Nl,Bl,Ul,Fl,Ol,kl,Gl,zl,Vl,Wl,Xl,ql,Yl,$l,Ro,Zl,Fr,La,Ma,eh,th,nh,ih,uf,Jl,df,Ii,ft,Or,kr,St,va,ff,pf,mf,gf,Dh,xf,yf,Hh,Nh,_f,Bh,Vn,Ys,nd,Zs,bf,$n,gn,id,Ws,Js,Gh,Yh,Te,Nn,$h,O,Cc,sd,Zh,ot,Pc,rd,od,Et,Ps,Da,Qm,Ks,e0,Lc,yn,Jh,Ot,Ha,Bn,Gr,Na,ll,Pt,Is,Xn,t0,n0,Fi,Xo,Ln,ad,ld,Si,js,i0,cd,Ls,xi,qo,Ar,s0,r0,hd,ud,dd,fd,o0,Ds,Dc,cn,Oe,a0,Qs,Tf,Oi,Yo,Qe,xn,zr,Vr,qn,yi,Nc,_i,Hs,Ns,pd,Bc,Uc,Fc,Oc,kc,Gc,vi,Ti,Ei,Yn,$o,Bs,Us,Fs,ki,Gi,rs,Cr,Zo,Jo,os,Zt,Ko,l0,an,Wr,Xr,Mt,c0,Pr,Vc,Vi,h0,zn,Wc,Os,Dn,Ir,on,Vt,Xc,u0,d0,Hn,f0,ri,Mi,qc,jo,Qo,Ri,Ft,md,as,ea,gd,ta,na,ia,Yc,sa,xd,ra,T,Ba,ls,m0,aa,Wi,yd,Ua,cs,Fa,Oa,_d,Lr,la,$c,Ed,ka,Md,vd,er,tr,bd,sh,ha,ua,qr,Yr,Tt,Ai,$r,Zr,te,pe,Kt,Ga,dn,da,fa,Zc,pa,Jr,Un,nr,za,Sd,Td,Jc,Kc,jc,ir,Kr,Va,jr,Wa,Qr,Xa,eo,rh,qa,to,_n,lh,ii,Fn,k0,It,ro,oo,rt,En,If,W0,X0,oi,Ya,U,$a,Za,Xi,Ja,Ka,ja,Qa,On,qi,el,tl,nl,ao,Yi,il,ba,sl,Df,rr,Gs,rl,lo,co,ho,Qc,Nd,Bd,ol,ya,_a,ni,uo,zi,Ud,Fd,wn,fo,ch,po,zs,Vs,or,al,Wh,$0,Xh,Z0,J0,K0,j0,Q0,eg,tg,hh,Ut,QM,Od,mo,go,ar,Kh,dh,Ea,xo,yo,jh=Ui(()=>{Zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Tn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,fh=1,zd=2,_o=1,cl=2,lr=3,$i=0,Rn=1,qt=2,us=0,cr=1,ph=2,mh=3,gh=4,Vd=5,ds=100,Wd=101,Xd=102,qd=103,Yd=104,$d=200,Zd=201,Jd=202,Kd=203,xh=204,yh=205,jd=206,Qd=207,ef=208,tf=209,nf=210,sf=211,rf=212,of=213,af=214,wa=0,Sa=1,Ta=2,qs=3,Ra=4,Aa=5,Ca=6,Pa=7,hl=0,lf=1,cf=2,ai=0,_h=1,Eh=2,Mh=3,Eo=4,vh=5,bh=6,wh=7,Sh=300,fs=301,hr=302,ul=303,dl=304,si=1e3,An=1001,Ia=1002,ln=1003,hf=1004,Mo=1005,Sn=1006,fl=1007,Ci=1008,Cn=1009,Th=1010,Rh=1011,ur=1012,pl=1013,Jn=1014,Kn=1015,jn=1016,ml=1017,gl=1018,ps=1020,Ah=35902,Ch=35899,Ph=1021,Ih=1022,Qn=1023,wi=1026,Pi=1027,Lh=1028,xl=1029,Zi=1030,yl=1031,_l=1033,vo=33776,bo=33777,wo=33778,So=33779,El=35840,Ml=35841,vl=35842,bl=35843,wl=36196,Sl=37492,Tl=37496,Rl=37488,Al=37489,To=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Hl=37812,Nl=37813,Bl=37814,Ul=37815,Fl=37816,Ol=37817,kl=37818,Gl=37819,zl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,$l=36284,Ro=36285,Zl=36286,Fr=2300,La=2301,Ma=2302,eh=2303,th=2400,nh=2401,ih=2402,uf=3200,Jl=0,df=1,Ii="",ft="srgb",Or="srgb-linear",kr="linear",St="srgb",va=7680,ff=519,pf=512,mf=513,gf=514,Dh=515,xf=516,yf=517,Hh=518,Nh=519,_f=35044,Bh="300 es",Vn=2e3,Ys=2001;nd={},Zs=null;bf={[wa]:wa,[Ta]:Ca,[Ra]:Ra,[qs]:Aa,[Sa]:Sa,[Ca]:Ta,[Pa]:Pa,[Aa]:qs},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Ws=Math.PI/180,Js=180/Math.PI;Gh={DEG2RAD:Ws,RAD2DEG:Js,generateUUID:ms,clamp:dt,euclideanModulo:Fh,mapLinear:Um,inverseLerp:Fm,lerp:Nr,damp:Om,pingpong:km,smoothstep:Gm,smootherstep:zm,randInt:Vm,randFloat:Wm,randFloatSpread:Xm,seededRandom:qm,degToRad:Ym,radToDeg:$m,isPowerOfTwo:Zm,ceilPowerOfTwo:Jm,floorPowerOfTwo:Oh,setQuaternionFromProperEuler:Km,normalize:Sf,denormalize:wf},Yh=class Yh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yh.prototype.isVector2=!0;Te=Yh,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-a;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+y*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$h=class $h{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$h.prototype.isVector3=!0;O=$h,Cc=new O,sd=new Nn,Zh=class Zh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],_=s[7],w=s[2],b=s[5],x=s[8];return r[0]=o*y+a*M+l*w,r[3]=o*p+a*E+l*b,r[6]=o*m+a*_+l*x,r[1]=c*y+h*M+d*w,r[4]=c*p+h*E+d*b,r[7]=c*m+h*_+d*x,r[2]=u*y+f*M+g*w,r[5]=u*p+f*E+g*b,r[8]=u*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zh.prototype.isMatrix3=!0;ot=Zh,Pc=new ot,rd=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=jm();Da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=$s("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,Ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};e0=0,Lc=new O,yn=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Sn,o=Ci,a=Qn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ms(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Sh;yn.DEFAULT_ANISOTROPY=1;Jh=class Jh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,w=(m+1)/2,b=(h+u)/4,x=(d+y)/4,v=(g+p)/4;return E>_&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jh.prototype.isVector4=!0;Ot=Jh,Ha=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ha{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Na=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ll=class ll{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,p)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),Xo.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=Xo.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=Xo.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=Xo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],_=n[11],w=n[15],b=s[0],x=s[4],v=s[8],C=s[12],R=s[1],L=s[5],H=s[9],V=s[13],I=s[2],F=s[6],W=s[10],D=s[14],Z=s[3],N=s[7],B=s[11],q=s[15];return r[0]=o*b+a*R+l*I+c*Z,r[4]=o*x+a*L+l*F+c*N,r[8]=o*v+a*H+l*W+c*B,r[12]=o*C+a*V+l*D+c*q,r[1]=h*b+d*R+u*I+f*Z,r[5]=h*x+d*L+u*F+f*N,r[9]=h*v+d*H+u*W+f*B,r[13]=h*C+d*V+u*D+f*q,r[2]=g*b+y*R+p*I+m*Z,r[6]=g*x+y*L+p*F+m*N,r[10]=g*v+y*H+p*W+m*B,r[14]=g*C+y*V+p*D+m*q,r[3]=M*b+E*R+_*I+w*Z,r[7]=M*x+E*L+_*F+w*N,r[11]=M*v+E*H+_*W+w*B,r[15]=M*C+E*V+_*D+w*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*f-c*u,E=a*f-c*d,_=a*u-l*d,w=o*f-c*h,b=o*u-l*h,x=o*d-a*h;return t*(y*M-p*E+m*_)-n*(g*M-p*w+m*b)+s*(g*E-y*w+m*x)-r*(g*_-y*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*a-n*o,E=t*l-s*o,_=t*c-r*o,w=n*l-s*a,b=n*c-r*a,x=s*c-r*l,v=h*y-d*g,C=h*p-u*g,R=h*m-f*g,L=d*p-u*y,H=d*m-f*y,V=u*m-f*p,I=M*V-E*H+_*L+w*R-b*C+x*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(a*V-l*H+c*L)*F,e[1]=(s*H-n*V-r*L)*F,e[2]=(y*x-p*b+m*w)*F,e[3]=(u*b-d*x-f*w)*F,e[4]=(l*R-o*V-c*C)*F,e[5]=(t*V-s*R+r*C)*F,e[6]=(p*_-g*x-m*E)*F,e[7]=(h*x-u*_+f*E)*F,e[8]=(o*H-a*R+c*v)*F,e[9]=(n*R-t*H-r*v)*F,e[10]=(g*b-y*_+m*M)*F,e[11]=(d*_-h*b-f*M)*F,e[12]=(a*C-o*L-l*v)*F,e[13]=(t*L-n*C+s*v)*F,e[14]=(y*E-g*w-p*M)*F,e[15]=(h*w-d*E+u*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,p=o*d,m=a*d,M=l*c,E=l*h,_=l*d,w=n.x,b=n.y,x=n.z;return s[0]=(1-(y+m))*w,s[1]=(f+_)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(p-M)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ys)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Vn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ys)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ll.prototype.isMatrix4=!0;Pt=ll,Is=new O,Xn=new Pt,t0=new O(0,0,0),n0=new O(1,1,1),Fi=new O,Xo=new O,Ln=new O,ad=new Pt,ld=new Nn,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,cd=new O,Ls=new Nn,xi=new Pt,qo=new O,Ar=new O,s0=new O,r0=new Nn,hd=new O(1,0,0),ud=new O(0,1,0),dd=new O(0,0,1),fd={type:"added"},o0={type:"removed"},Ds={type:"childadded",child:null},Dc={type:"childremoved",child:null},cn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Si,n=new Nn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new ot}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qo.copy(e):qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ar,qo,this.up):xi.lookAt(qo,Ar,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(xi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,s0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,r0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};cn.DEFAULT_UP=new O(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Oe=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Yo={h:0,s:0,l:0};Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Fh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Hc(o,r,e+1/3),this.g=Hc(o,r,e),this.b=Hc(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Et.workingToColorSpace(xn.copy(this),e),Math.round(dt(xn.r*255,0,255))*65536+Math.round(dt(xn.g*255,0,255))*256+Math.round(dt(xn.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=ft){Et.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Yo);let n=Nr(Oi.h,Yo.h,t),s=Nr(Oi.s,Yo.s,t),r=Nr(Oi.l,Yo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Qe;Qe.NAMES=Tf;zr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new O,yi=new O,Nc=new O,_i=new O,Hs=new O,Ns=new O,pd=new O,Bc=new O,Uc=new O,Fc=new O,Oc=new Ot,kc=new Ot,Gc=new Ot,vi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),yi.subVectors(n,t),Nc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(yi),l=qn.dot(Nc),c=yi.dot(yi),h=yi.dot(Nc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Oc.setScalar(0),kc.setScalar(0),Gc.setScalar(0),Oc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,n),Gc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(kc,r.y),o.addScaledVector(Gc,r.z),o}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),yi.subVectors(e,t),qn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ns.subVectors(r,n),Bc.subVectors(e,n);let l=Hs.dot(Bc),c=Ns.dot(Bc);if(l<=0&&c<=0)return t.copy(n);Uc.subVectors(e,s);let h=Hs.dot(Uc),d=Ns.dot(Uc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Hs,o);Fc.subVectors(e,r);let f=Hs.dot(Fc),g=Ns.dot(Fc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ns,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return pd.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(pd,a);let m=1/(p+y+u);return o=y*m,a=u*m,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Zo.subVectors(this.max,Cr),Bs.subVectors(e.a,Cr),Us.subVectors(e.b,Cr),Fs.subVectors(e.c,Cr),ki.subVectors(Us,Bs),Gi.subVectors(Fs,Us),rs.subVectors(Bs,Fs);let t=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-rs.z,rs.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,rs.z,0,-rs.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-rs.y,rs.x,0];return!zc(t,Bs,Us,Fs,Zo)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,Bs,Us,Fs,Zo))?!1:(Jo.crossVectors(ki,Gi),t=[Jo.x,Jo.y,Jo.z],zc(t,Bs,Us,Fs,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,$o=new Ti,Bs=new O,Us=new O,Fs=new O,ki=new O,Gi=new O,rs=new O,Cr=new O,Zo=new O,Jo=new O,os=new O;Zt=new O,Ko=new Te,l0=0,an=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_f,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}},Wr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xr=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},c0=new Ti,Pr=new O,Vc=new O,Vi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Vc)),this.expandByPoint(Pr.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h0=0,zn=new Pt,Wc=new cn,Os=new O,Dn=new Ti,Ir=new Ti,on=new O,Vt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nm(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Dn.min,Ir.min),Dn.expandByPoint(on),on.addVectors(Dn.max,Ir.max),Dn.expandByPoint(on)):(Dn.expandByPoint(Ir.min),Dn.expandByPoint(Ir.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)on.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),on.add(Os)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new O,l[C]=new O;let h=new O,d=new O,u=new O,f=new Te,g=new Te,y=new Te,p=new O,m=new O;function M(C,R,L){c[C]=c[R]=c[L]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,L),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(H),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(H),a[C].add(p),a[R].add(p),a[L].add(p),l[C].add(m),l[R].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,R=E.length;C<R;++C){let L=E[C],H=L.start,V=L.count;for(let I=H,F=H+V;I<F;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new O,w=new O,b=new O,x=new O;function v(C){b.fromBufferAttribute(s,C),x.copy(b);let R=a[C];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(x,R);let H=w.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,H)}for(let C=0,R=n.count;C<R;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new an(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new O,u0=new O,d0=new ot,Hn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xc.subVectors(n,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,ri=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=cr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=yh,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mi=new O,qc=new O,jo=new O,Qo=new O,Ri=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qc.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Qo.dot(this.direction),l=-Qo.dot(jo),c=Qo.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(qc).addScaledVector(jo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,p=t.z-o.z,m=n.x-o.x,M=n.y-o.y,E=n.z-o.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,v,C,R,L,H,V,I,F,W,D,Z;if(_>=w&&_>=b?(C=l,H=d,F=g,Z=m,l>=0?(x=c,v=h,R=u,L=f,V=y,I=p,W=M,D=E):(x=h,v=c,R=f,L=u,V=p,I=y,W=E,D=M)):w>=b?(C=c,H=u,F=y,Z=M,c>=0?(x=h,v=l,R=f,L=d,V=p,I=g,W=E,D=m):(x=l,v=h,R=d,L=f,V=g,I=p,W=m,D=E)):(C=h,H=f,F=p,Z=E,h>=0?(x=l,v=c,R=d,L=u,V=g,I=y,W=m,D=M):(x=c,v=l,R=u,L=d,V=y,I=g,W=M,D=m)),C===0)return null;let N=x/C,B=v/C,q=1/C,J=R-N*H,Ee=L-B*H,G=V-N*F,oe=I-B*F,ge=W-N*Z,Se=D-B*Z,Me=ge*oe-Se*G,Ae=J*Se-Ee*ge,qe=G*Ee-oe*J;if(s){if(Me<0||Ae<0||qe<0)return null}else if((Me<0||Ae<0||qe<0)&&(Me>0||Ae>0||qe>0))return null;let Le=Me+Ae+qe;if(Le===0)return null;let ve=q*(Me*H+Ae*F+qe*Z);return(Le>0?ve<0:ve>0)?null:this.at(ve/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=new Pt,as=new Ri,ea=new Vi,gd=new O,ta=new O,na=new O,ia=new O,Yc=new O,sa=new O,xd=new O,ra=new O,T=class extends cn{constructor(e=new Vt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Yc.fromBufferAttribute(d,e),o?sa.addScaledVector(Yc,h):sa.addScaledVector(Yc.sub(t),h))}t.add(sa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(ea.containsPoint(as.origin)===!1&&(as.intersectSphere(ea,gd)===null||as.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),as.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=E;_<w;_+=3){let b=a.getX(_),x=a.getX(_+1),v=a.getX(_+2);s=oa(this,m,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=a.getX(p),E=a.getX(p+1),_=a.getX(p+2);s=oa(this,o,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=o[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=E;_<w;_+=3){let b=_,x=_+1,v=_+2;s=oa(this,m,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,_=p+2;s=oa(this,o,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Ba=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=ln,h=ln,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ls=new Vi,m0=new Te(.5,.5),aa=new O,Wi=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-g,w-M).normalize(),s[1].setComponents(c+o,f+h,m+g,w+M).normalize(),s[2].setComponents(c+a,f+d,m+y,w+E).normalize(),s[3].setComponents(c-a,f-d,m-y,w-E).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,w-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-_).normalize(),t===Vn)s[5].setComponents(c+l,f+u,m+p,w+_).normalize();else if(t===Ys)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=m0.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Pt,Ua=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},cs=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fa=new O,Oa=new O,_d=new Pt,Lr=new Ri,la=new Vi,$c=new O,Ed=new O,ka=class extends cn{constructor(e=new Vt,t=new cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fa.fromBufferAttribute(t,s-1),Oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(Oa);e.setAttribute("lineDistance",new Mt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;_d.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=ca(this,e,Lr,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=ca(this,e,Lr,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,p=g-1;y<p;y+=c){let m=ca(this,e,Lr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ca(this,e,Lr,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Md=new O,vd=new O,er=class extends ka{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Md.fromBufferAttribute(t,s),vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Md.distanceTo(vd);e.setAttribute("lineDistance",new Mt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tr=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new Pt,sh=new Ri,ha=new Vi,ua=new O,qr=class extends cn{constructor(e=new Vt,t=new tr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,e.ray.intersectsSphere(ha)===!1)return;bd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,y=f;g<y;g++){let p=c.getX(g);ua.fromBufferAttribute(d,p),wd(ua,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,y=f;g<y;g++)ua.fromBufferAttribute(d,g),wd(ua,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Yr=class extends yn{constructor(e=[],t=fs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tt=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class extends yn{constructor(e,t,n=Jn,s,r,o,a=ln,l=ln,c,h=wi,d=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$r=class extends Ai{constructor(e,t=Jn,n=fs,s,r,o=ln,a=ln,l,c=wi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zr=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},te=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,p,m,M,E,_,w,b,x,v,C){let R=_/x,L=w/v,H=_/2,V=w/2,I=b/2,F=x+1,W=v+1,D=0,Z=0,N=new O;for(let B=0;B<W;B++){let q=B*L-V;for(let J=0;J<F;J++){let Ee=J*R-H;N[y]=Ee*M,N[p]=q*E,N[m]=I,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=b>0?1:-1,h.push(N.x,N.y,N.z),d.push(J/x),d.push(1-B/v),D+=1}}for(let B=0;B<v;B++)for(let q=0;q<x;q++){let J=u+q+F*B,Ee=u+q+F*(B+1),G=u+(q+1)+F*(B+1),oe=u+(q+1)+F*B;l.push(J,Ee,oe),l.push(Ee,G,oe),Z+=6}a.addGroup(f,Z,C),f+=Z,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pe=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function M(){let _=new O,w=new O,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let C=[],R=v/r,L=R*(t-e)+e;for(let H=0;H<=s;H++){let V=H/s,I=V*l+a,F=Math.sin(I),W=Math.cos(I);w.x=L*F,w.y=-R*n+p,w.z=L*W,d.push(w.x,w.y,w.z),_.set(F,x,W).normalize(),u.push(_.x,_.y,_.z),f.push(V,1-R),C.push(g++)}y.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let R=y[C][v],L=y[C+1][v],H=y[C+1][v+1],V=y[C][v+1];(e>0||C!==0)&&(h.push(R,L,V),b+=3),(t>0||C!==r-1)&&(h.push(L,H,V),b+=3)}c.addGroup(m,b,0),m+=b}function E(_){let w=g,b=new Te,x=new O,v=0,C=_===!0?e:t,R=_===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let L=g;for(let H=0;H<=s;H++){let I=H/s*l+a,F=Math.cos(I),W=Math.sin(I);x.x=C*W,x.y=p*R,x.z=C*F,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=F*.5+.5,b.y=W*.5*R+.5,f.push(b.x,b.y),g++}for(let H=0;H<s;H++){let V=w+H,I=L+H;_===!0?h.push(I,I+1,V):h.push(I+1,I,V),v+=3}c.addGroup(m,v,_===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kt=class i extends pe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new O,_=new O,w=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],_),f(t[b+2],w),l(E,_,w,M)}function l(M,E,_,w){let b=w+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let C=M.clone().lerp(_,v/b),R=E.clone().lerp(_,v/b),L=b-v;for(let H=0;H<=L;H++)H===0&&v===b?x[v][H]=C:x[v][H]=C.clone().lerp(R,H/L)}for(let v=0;v<b;v++)for(let C=0;C<2*(b-v)-1;C++){let R=Math.floor(C/2);C%2===0?(u(x[v][R+1]),u(x[v+1][R]),u(x[v][R])):(u(x[v][R+1]),u(x[v+1][R+1]),u(x[v+1][R]))}}function c(M){let E=new O;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(M),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let M=new O;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let _=p(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;o.push(_,1-w)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let E=o[M+0],_=o[M+2],w=o[M+4],b=Math.max(E,_,w),x=Math.min(E,_,w);b>.9&&x<.1&&(E<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let _=M*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function g(){let M=new O,E=new O,_=new O,w=new O,b=new Te,x=new Te,v=new Te;for(let C=0,R=0;C<r.length;C+=9,R+=6){M.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),_.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),w.copy(M).add(E).add(_).divideScalar(3);let L=p(w);y(b,R+0,M,L),y(x,R+2,E,L),y(v,R+4,_,L)}}function y(M,E,_,w){w<0&&M.x===1&&(o[E]=M.x-1),_.x===0&&_.z===0&&(o[E]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},dn=class i extends Ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},da=new O,fa=new O,Zc=new O,pa=new vi,Jr=class extends Vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ws*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=pa;if(y.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),pa.getNormal(Zc),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let E=(M+1)%3,_=d[M],w=d[E],b=pa[h[M]],x=pa[h[E]],v=`${_}_${w}`,C=`${w}_${_}`,R=u.get(C);R?(Zc.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),u.set(C,null)):u.has(v)||u.set(v,{index0:c[M],index1:c[E],normal:Zc.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:p}=g;da.fromBufferAttribute(a,y),fa.fromBufferAttribute(a,p),f.push(da.x,da.y,da.z),f.push(fa.x,fa.y,fa.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Pt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(dt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},za=class extends nr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Sd=new O,Td=new O,Jc=new zh,Kc=new zh,jc=new zh,ir=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Td.subVectors(s[0],s[1]).add(s[0]),c=Td);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),Jc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),Kc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),jc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),jc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Kr=class extends Un{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends Un{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y),Ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jr=class extends Un{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Un{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Un{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Un{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(e,s.x,r.x,o.x),Br(e,s.y,r.y,o.y),Br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Rd(a,l.x,c.x,h.x,d.x),Rd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:ir,CubicBezierCurve:Kr,CubicBezierCurve3:Va,EllipseCurve:nr,LineCurve:jr,LineCurve3:Wa,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Xa,SplineCurve:eo}),qa=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new rh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},to=class extends qa{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new jr(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qr(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Kr(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new nr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_n=class extends to{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new to().fromJSON(s))}return this}};lh=class{static triangulate(e,t,n=2){return b0(e,t,n)}},ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cd(e),Pd(n,e);let o=e.length;t.forEach(Cd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Pd(n,t[l]);let a=lh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Fn=class i extends Vt{constructor(e=new _n([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:k0,E,_=!1,w,b,x,v;if(m){E=m.getSpacedPoints(h),_=!0,u=!1;let re=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,re),b=new O,x=new O,v=new O}u||(p=0,f=0,g=0,y=0);let C=a.extractPoints(c),R=C.shape,L=C.holes;if(!ii.isClockWise(R)){R=R.reverse();for(let re=0,ee=L.length;re<ee;re++){let Q=L[re];ii.isClockWise(Q)&&(L[re]=Q.reverse())}}function V(re){let Q=10000000000000001e-36,k=re[0];for(let Y=1;Y<=re.length;Y++){let he=Y%re.length,le=re[he],be=le.x-k.x,Ce=le.y-k.y,Be=be*be+Ce*Ce,X=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(k.x),Math.abs(k.y)),it=Q*X*X;if(Be<=it){re.splice(he,1),Y--;continue}k=le}}V(R),L.forEach(V);let I=L.length,F=R;for(let re=0;re<I;re++){let ee=L[re];R=R.concat(ee)}function W(re,ee,Q){return ee||st("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ee,Q)}let D=R.length;function Z(re,ee,Q){let k,Y,he,le=re.x-ee.x,be=re.y-ee.y,Ce=Q.x-re.x,Be=Q.y-re.y,X=le*le+be*be,it=le*Be-be*Ce;if(Math.abs(it)>Number.EPSILON){let Ve=Math.sqrt(X),et=Math.sqrt(Ce*Ce+Be*Be),we=ee.x-be/Ve,xt=ee.y+le/Ve,Xe=Q.x-Be/et,ne=Q.y+Ce/et,P=((Xe-we)*Be-(ne-xt)*Ce)/(le*Be-be*Ce);k=we+le*P-re.x,Y=xt+be*P-re.y;let S=k*k+Y*Y;if(S<=2)return new Te(k,Y);he=Math.sqrt(S/2)}else{let Ve=!1;le>Number.EPSILON?Ce>Number.EPSILON&&(Ve=!0):le<-Number.EPSILON?Ce<-Number.EPSILON&&(Ve=!0):Math.sign(be)===Math.sign(Be)&&(Ve=!0),Ve?(k=-be,Y=le,he=Math.sqrt(X)):(k=le,Y=be,he=Math.sqrt(X/2))}return new Te(k/he,Y/he)}let N=[];for(let re=0,ee=F.length,Q=ee-1,k=re+1;re<ee;re++,Q++,k++)Q===ee&&(Q=0),k===ee&&(k=0),N[re]=Z(F[re],F[Q],F[k]);let B=[],q,J=N.concat();for(let re=0,ee=I;re<ee;re++){let Q=L[re];q=[];for(let k=0,Y=Q.length,he=Y-1,le=k+1;k<Y;k++,he++,le++)he===Y&&(he=0),le===Y&&(le=0),q[k]=Z(Q[k],Q[he],Q[le]);B.push(q),J=J.concat(q)}let Ee;if(p===0)Ee=ii.triangulateShape(F,L);else{let re=[],ee=[];for(let Q=0;Q<p;Q++){let k=Q/p,Y=f*Math.cos(k*Math.PI/2),he=g*Math.sin(k*Math.PI/2)+y;for(let le=0,be=F.length;le<be;le++){let Ce=W(F[le],N[le],he);Ae(Ce.x,Ce.y,-Y),k===0&&re.push(Ce)}for(let le=0,be=I;le<be;le++){let Ce=L[le];q=B[le];let Be=[];for(let X=0,it=Ce.length;X<it;X++){let Ve=W(Ce[X],q[X],he);Ae(Ve.x,Ve.y,-Y),k===0&&Be.push(Ve)}k===0&&ee.push(Be)}}Ee=ii.triangulateShape(re,ee)}let G=Ee.length,oe=g+y;for(let re=0;re<D;re++){let ee=u?W(R[re],J[re],oe):R[re];_?(x.copy(w.normals[0]).multiplyScalar(ee.x),b.copy(w.binormals[0]).multiplyScalar(ee.y),v.copy(E[0]).add(x).add(b),Ae(v.x,v.y,v.z)):Ae(ee.x,ee.y,0)}for(let re=1;re<=h;re++)for(let ee=0;ee<D;ee++){let Q=u?W(R[ee],J[ee],oe):R[ee];_?(x.copy(w.normals[re]).multiplyScalar(Q.x),b.copy(w.binormals[re]).multiplyScalar(Q.y),v.copy(E[re]).add(x).add(b),Ae(v.x,v.y,v.z)):Ae(Q.x,Q.y,d/h*re)}for(let re=p-1;re>=0;re--){let ee=re/p,Q=f*Math.cos(ee*Math.PI/2),k=g*Math.sin(ee*Math.PI/2)+y;for(let Y=0,he=F.length;Y<he;Y++){let le=W(F[Y],N[Y],k);Ae(le.x,le.y,d+Q)}for(let Y=0,he=L.length;Y<he;Y++){let le=L[Y];q=B[Y];for(let be=0,Ce=le.length;be<Ce;be++){let Be=W(le[be],q[be],k);_?Ae(Be.x,Be.y+E[h-1].y,E[h-1].x+Q):Ae(Be.x,Be.y,d+Q)}}}ge(),Se();function ge(){let re=s.length/3;if(u){let ee=0,Q=D*ee;for(let k=0;k<G;k++){let Y=Ee[k];qe(Y[2]+Q,Y[1]+Q,Y[0]+Q)}ee=h+p*2,Q=D*ee;for(let k=0;k<G;k++){let Y=Ee[k];qe(Y[0]+Q,Y[1]+Q,Y[2]+Q)}}else{for(let ee=0;ee<G;ee++){let Q=Ee[ee];qe(Q[2],Q[1],Q[0])}for(let ee=0;ee<G;ee++){let Q=Ee[ee];qe(Q[0]+D*h,Q[1]+D*h,Q[2]+D*h)}}n.addGroup(re,s.length/3-re,0)}function Se(){let re=s.length/3,ee=0;Me(F,ee),ee+=F.length;for(let Q=0,k=L.length;Q<k;Q++){let Y=L[Q];Me(Y,ee),ee+=Y.length}n.addGroup(re,s.length/3-re,1)}function Me(re,ee){let Q=re.length;for(;--Q>=0;){let k=Q,Y=Q-1;Y<0&&(Y=re.length-1);for(let he=0,le=h+p*2;he<le;he++){let be=D*he,Ce=D*(he+1),Be=ee+k+be,X=ee+Y+be,it=ee+Y+Ce,Ve=ee+k+Ce;Le(Be,X,it,Ve)}}}function Ae(re,ee,Q){l.push(re),l.push(ee),l.push(Q)}function qe(re,ee,Q){ve(re),ve(ee),ve(Q);let k=s.length/3,Y=M.generateTopUV(n,s,k-3,k-2,k-1);Re(Y[0]),Re(Y[1]),Re(Y[2])}function Le(re,ee,Q,k){ve(re),ve(ee),ve(k),ve(ee),ve(Q),ve(k);let Y=s.length/3,he=M.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);Re(he[0]),Re(he[1]),Re(he[3]),Re(he[1]),Re(he[2]),Re(he[3])}function ve(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function Re(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return G0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rh[s.type]().fromJSON(s)),new i(n,e.options)}},k0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,o),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-d),new Te(u,1-g),new Te(y,1-m)]:[new Te(a,1-l),new Te(h,1-d),new Te(f,1-g),new Te(p,1-m)]}};It=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*u-o;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-M,0),y.push(0,0,1),p.push(E/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let E=M+c*m,_=M+c*(m+1),w=M+1+c*(m+1),b=M+1+c*m;f.push(E,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ro=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new O,g=new Te;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,_=M+n+1,w=M+n+2,b=M+1;a.push(E,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oo=class i extends Vt{constructor(e=new _n([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];ii.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=ii.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+d,_=M[1]+d,w=M[2]+d;n.push(E,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};rt=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new O,u=new O,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,_=o+E*a,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let C=v/t,R=s+C*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(C+x,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],_=h[m][M],w=h[m+1][M],b=h[m+1][M+1];(m!==0||o>0)&&f.push(E,_,b),(m!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},En=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,g=new O;for(let y=0;y<=n;y++){let p=o+y/n*a;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,_=(s+1)*y+p;l.push(m,M,_),l.push(M,E,_)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};If={clone:gs,merge:Mn},W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=V0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},U=class extends ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=e,a=2*t-n;break;case ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:o=e,l=2*n-t;break;case ih:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*y+.5*g,_=f*p-f*y;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+M*o[c+w]+E*o[l+w]+_*o[d+w];return r}},Ka=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},ja=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*y+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[c+g],p=o[l+g],m=f*u+g*2,M=d[m],E=d[m+1],_=e*u+g*2,w=h[_],b=h[_+1],x=Y0(n,t,M,w,s);r[g]=Lf(x,y,E,b,p)}return r}};On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case La:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break;case eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=La;qi=class extends On{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;el=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";tl=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="number";nl=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ao=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends On{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Fr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="vector";ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new sl,rr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";Gs=new WeakMap,rl=class extends rr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Gs.get(o);d===void 0&&(d=[],Gs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=$s("img");function l(){h(),t&&t(this);let d=Gs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ba.remove(`image:${e}`);let u=Gs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ba.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},lo=class extends rr{constructor(e){super(e)}load(e,t,n,s){let r=new yn,o=new rl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},co=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ho=class extends co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new Pt,Nd=new O,Bd=new O,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nd),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=new O,_a=new Nn,ni=new O,uo=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,_a,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,_a,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ya,_a,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,_a,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new O,Ud=new Te,Fd=new Te,wn=class extends uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fo=class extends uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends ol{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zs=-90,Vs=1,or=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(zs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new wn(zs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new wn(zs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new wn(zs,Vs,e,t);a.layers=this.layers,this.add(a);let l=new wn(zs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new wn(zs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},al=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Wh="\\[\\]\\.:\\/",$0=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",Z0="[^"+Wh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",Xh),K0=/(WCOD+)?/.source.replace("WCOD",Z0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),eg=new RegExp("^"+J0+K0+j0+Q0+"$"),tg=["material","materials","bones","map"],hh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($0,"")}static parseTrackName(e){let t=eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=hh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];QM=new Float32Array(1),Od=new Pt,mo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ri(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return uh(e,this,n,t),n.sort(kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)uh(e[s],this,n,t);return n.sort(kd),n}};go=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ar=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Kh=class Kh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Kh.prototype.isMatrix2=!0;dh=Kh,Ea=new Ti,xo=class extends er{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Vt;r.setIndex(new an(n,1)),r.setAttribute("position",new an(s,3)),super(r,new cs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ea.setFromObject(this.object),Ea.isEmpty())return;let e=Ea.min,t=Ea.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},yo=class extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function tp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Oy(i,e,t,n,s,r){let o=new Qe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let _=M.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(M){let E=!1,_=f(M);_===null?p(o,a):_&&_.isColor&&(p(_,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new T(new te(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:gs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=Et.getTransfer(_.colorSpace)!==St,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new T(new It(2,2),new oi({name:"BackgroundMaterial",uniforms:gs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(Kl,Vh(i)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(o,a)},render:g,addToRenderList:y,dispose:m}}function ky(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(L,H,V,I,F){let W=!1,D=d(L,I,V,H);r!==D&&(r=D,c(r.object)),W=f(L,I,V,F),W&&g(L,I,V,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(L,H,V,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,H,V,I){let F=I.wireframe===!0,W=n[H.id];W===void 0&&(W={},n[H.id]=W);let D=L.isInstancedMesh===!0?L.id:0,Z=W[D];Z===void 0&&(Z={},W[D]=Z);let N=Z[V.id];N===void 0&&(N={},Z[V.id]=N);let B=N[F];return B===void 0&&(B=u(l()),N[F]=B),B}function u(L){let H=[],V=[],I=[];for(let F=0;F<t;F++)H[F]=0,V[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:V,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,H,V,I){let F=r.attributes,W=H.attributes,D=0,Z=V.getAttributes();for(let N in Z)if(Z[N].location>=0){let q=F[N],J=W[N];if(J===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function g(L,H,V,I){let F={},W=H.attributes,D=0,Z=V.getAttributes();for(let N in Z)if(Z[N].location>=0){let q=W[N];q===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(q=L.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),F[N]=J,D++}r.attributes=F,r.attributesNum=D,r.index=I}function y(){let L=r.newAttributes;for(let H=0,V=L.length;H<V;H++)L[H]=0}function p(L){m(L,0)}function m(L,H){let V=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;V[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),F[L]!==H&&(i.vertexAttribDivisor(L,H),F[L]=H)}function M(){let L=r.newAttributes,H=r.enabledAttributes;for(let V=0,I=H.length;V<I;V++)H[V]!==L[V]&&(i.disableVertexAttribArray(V),H[V]=0)}function E(L,H,V,I,F,W,D){D===!0?i.vertexAttribIPointer(L,H,V,F,W):i.vertexAttribPointer(L,H,V,I,F,W)}function _(L,H,V,I){y();let F=I.attributes,W=V.getAttributes(),D=H.defaultAttributeValues;for(let Z in W){let N=W[Z];if(N.location>=0){let B=F[Z];if(B===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){let q=B.normalized,J=B.itemSize,Ee=e.get(B);if(Ee===void 0)continue;let G=Ee.buffer,oe=Ee.type,ge=Ee.bytesPerElement,Se=oe===i.INT||oe===i.UNSIGNED_INT||B.gpuType===pl;if(B.isInterleavedBufferAttribute){let Me=B.data,Ae=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,qe=B.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Le=0;Le<N.locationSize;Le++)m(N.location+Le,Me.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Le=0;Le<N.locationSize;Le++)p(N.location+Le);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Le=0;Le<N.locationSize;Le++)E(N.location+Le,J/N.locationSize,oe,q,Ae*ge,(qe+J/N.locationSize*Le)*ge,Se)}else{if(B.isInstancedBufferAttribute){for(let Me=0;Me<N.locationSize;Me++)m(N.location+Me,B.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Me=0;Me<N.locationSize;Me++)p(N.location+Me);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Me=0;Me<N.locationSize;Me++)E(N.location+Me,J/N.locationSize,oe,q,J*ge,J/N.locationSize*Me*ge,Se)}}else if(D!==void 0){let q=D[Z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(N.location,q);break;case 3:i.vertexAttrib3fv(N.location,q);break;case 4:i.vertexAttrib4fv(N.location,q);break;default:i.vertexAttrib1fv(N.location,q)}}}}M()}function w(){C();for(let L in n){let H=n[L];for(let V in H){let I=H[V];for(let F in I){let W=I[F];for(let D in W)h(W[D].object),delete W[D];delete I[F]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let V in H){let I=H[V];for(let F in I){let W=I[F];for(let D in W)h(W[D].object),delete W[D];delete I[F]}}delete n[L.id]}function x(L){for(let H in n){let V=n[H];for(let I in V){let F=V[I];if(F[L.id]===void 0)continue;let W=F[L.id];for(let D in W)h(W[D].object),delete W[D];delete F[L.id]}}}function v(L){for(let H in n){let V=n[H],I=L.isInstancedMesh===!0?L.id:0,F=V[I];if(F!==void 0){for(let W in F){let D=F[W];for(let Z in D)h(D[Z].object),delete D[Z];delete F[W]}delete V[I],Object.keys(V).length===0&&delete n[H]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Gy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Kn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Vy(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,_=m.clippingState||null;l.value=_,_=h(g,u,E,f);for(let w=0;w!==E;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==y;++E,_+=4)o.copy(d[E]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Nf(i,e,t){return new Po(i,{minFilter:Ci,generateMipmaps:e,type:jn,colorSpace:Or,depthBuffer:t})}function Lo(i,e,t){return new oi({name:i,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Rn,blending:us,depthTest:!1,depthWrite:!1})}function Zy(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Jy(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function Ky(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xy}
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
	`)}function Bf(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ul||f===dl)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Po(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ul||f===dl,y=f===fs||f===hr;if(g||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ql(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ql(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===ul?u.mapping=fs:f===dl&&(u.mapping=hr),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Qy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("WebGLRenderer: "+n+" extension not supported."),s}}}function e_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?Xr:Wr,_=new E(Math.ceil(M/3)*6,1),w=_.array;if(y!==null){let x=y.array;m=y.version;for(let v=0,C=0;v<M;v+=3){let R=x[v+0],L=x[v+1],H=x[v+2];w[C++]=R,w[C++]=L,w[C++]=L,w[C++]=H,w[C++]=H,w[C++]=R}}else{m=p.version;for(let x=0,v=0;x<M;x+=3){let C=x+0,R=x+1,L=x+2;w[v++]=C,w[v++]=R,w[v++]=R,w[v++]=L,w[v++]=L,w[v++]=C}}_.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function t_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function i_(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let _=a.attributes.position.count*E,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*d),x=new Gr(b,_,w,d);x.type=Kn,x.needsUpdate=!0;let v=E*4;for(let R=0;R<d;R++){let L=p[R],H=m[R],V=M[R],I=_*w*4*R;for(let F=0;F<L.count;F++){let W=F*v;f===!0&&(s.fromBufferAttribute(L,F),b[I+W+0]=s.x,b[I+W+1]=s.y,b[I+W+2]=s.z,b[I+W+3]=0),g===!0&&(s.fromBufferAttribute(H,F),b[I+W+4]=s.x,b[I+W+5]=s.y,b[I+W+6]=s.z,b[I+W+7]=0),y===!0&&(s.fromBufferAttribute(V,F),b[I+W+8]=s.x,b[I+W+9]=s.y,b[I+W+10]=s.z,b[I+W+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Te(_,w)},n.set(a,u),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function s_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function o_(i,e,t,n,s,r){let o=new Bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new T(h,d),f=new fo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],_=!1;this.setSize=function(w,b){o.setSize(w,b),a!==null&&a.setSize(w,b),l!==null&&l.setSize(w,b);for(let x=0;x<E.length;x++){let v=E[x];v.setSize&&v.setSize(w,b)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;let b=o.width,x=o.height;E.length>0&&a===null&&(a=new Bn(b,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(b,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(C=>C.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Ai(b,x),r===!0&&(c.format=Pi,c.type=ps)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let C=0;C<E.length;C++){let R=E[C];R.setSize&&R.setSize(b,x),v&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===ai&&E.length===0)return!1;if(M=b,b!==null){let x=b.width,v=b.height;(o.width!==x||o.height!==v)&&this.setSize(x,v)}return _===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=ai,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=m,p=!0;let x=o,v=a;for(let C=0;C<E.length;C++){let R=E[C];R.enabled!==!1&&(R.render(w,v,x,b),R.needsSwap!==!1&&(x=v,v=v===a?l:a))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},Et.getTransfer(g)===St&&(d.defines.SRGB_TRANSFER="");let C=r_[y];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(M),w.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function u_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Qt(t,n)}}function d_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),Qt(t,n)}}function f_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),Qt(t,n)}}function p_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function v_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tc(op):r=rp,t.setTexture2D(e||r,s)}function b_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function w_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tc(ap):r=hp,t.setTextureCube(e||r,s)}function S_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function T_(i){switch(i){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return d_;case 35676:return f_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return __;case 36295:return E_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return S_}}function R_(i,e){i.uniform1fv(this.addr,e)}function A_(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function C_(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function P_(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function I_(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L_(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function D_(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function H_(i,e){i.uniform1iv(this.addr,e)}function N_(i,e){i.uniform2iv(this.addr,e)}function B_(i,e){i.uniform3iv(this.addr,e)}function U_(i,e){i.uniform4iv(this.addr,e)}function F_(i,e){i.uniform1uiv(this.addr,e)}function O_(i,e){i.uniform2uiv(this.addr,e)}function k_(i,e){i.uniform3uiv(this.addr,e)}function G_(i,e){i.uniform4uiv(this.addr,e)}function z_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=tc(op):o=rp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function V_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function W_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=tc(ap):o=hp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function X_(i,e,t){let n=this.cache,s=e.length,r=ec(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function q_(i){switch(i){case 5126:return R_;case 35664:return A_;case 35665:return C_;case 35666:return P_;case 35674:return I_;case 35675:return L_;case 35676:return D_;case 5124:case 35670:return H_;case 35667:case 35671:return N_;case 35668:case 35672:return B_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return k_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function Y_(i,e,t){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),o=Qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vf(t,c===void 0?new tu(a,i,e):new nu(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new iu(a),Vf(t,d)),t=d}}}function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function J_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function K_(i){Et._getMatrix(Xf,Et.workingColorSpace,i);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case kr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J_(i.getShaderSource(e),a)}else return r}function j_(i,e){let t=K_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function eE(i,e){let t=Q_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function tE(){Et.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),e=jl.y.toFixed(4),t=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function iE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function su(i){return i.replace(rE,oE)}function oE(i,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return su(t)}function Zf(i){return i.replace(aE,lE)}function lE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hE(i){return cE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function dE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fE[i.combine]||"ENVMAP_BLENDING_NONE"}function mE(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dE(t),d=pE(t),u=nE(t),f=iE(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Co).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Co).join(`
`),p.length>0&&(p+=`
`)):(y=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),p=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?pt.tonemapping_pars_fragment:"",t.toneMapping!==ai?eE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,j_("linearToOutputTexel",t.outputColorSpace),tE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=su(o),o=Yf(o,t),o=$f(o,t),a=su(a),a=Yf(a,t),a=$f(a,t),o=Zf(o),a=Zf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+o,E=m+p+a,_=Wf(s,s.VERTEX_SHADER,M),w=Wf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(w)||"",I=L.trim(),F=H.trim(),W=V.trim(),D=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let N=qf(s,_,"vertex"),B=qf(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+N+`
`+B)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(F===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:D,programLog:I,vertexShader:{log:F,prefix:y},fragmentShader:{log:W,prefix:p}})}s.deleteShader(_),s.deleteShader(w),x=new dr(s,g),v=sE(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,$_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}function xE(i){return i===Zi||i===To||i===Ro}function yE(i,e,t,n,s,r){let o=new js,a=new ru,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,C,R,L,H){let V=R.fog,I=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=e.get(x.envMap||F,W),Z=u[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let B=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=B!==void 0?B.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let Ee,G,oe,ge;if(Z){let Ge=ci[Z];Ee=Ge.vertexShader,G=Ge.fragmentShader}else{Ee=x.vertexShader,G=x.fragmentShader;let Ge=a.getVertexShaderStage(x),Rt=a.getFragmentShaderStage(x);a.update(x,Ge,Rt),oe=Ge.id,ge=Rt.id}let Se=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ae=L.isInstancedMesh===!0,qe=L.isBatchedMesh===!0,Le=!!x.map,ve=!!x.matcap,Re=!!D,re=Re&&D.isPMREMTexture===!0,ee=!!x.aoMap,Q=!!x.lightMap,k=!!x.bumpMap&&x.wireframe===!1,Y=!!x.normalMap,he=!!x.displacementMap,le=!!x.emissiveMap,be=!!x.metalnessMap,Ce=!!x.roughnessMap,Be=x.anisotropy>0,X=x.clearcoat>0,it=x.diffuseRoughness>0,Ve=x.dispersion>0,et=x.retroreflectivity>0,we=x.iridescence>0,xt=x.sheen>0,Xe=x.transmission>0,ne=Be&&!!x.anisotropyMap,P=X&&!!x.clearcoatMap,S=X&&!!x.clearcoatNormalMap,K=X&&!!x.clearcoatRoughnessMap,ue=it&&!!x.diffuseRoughnessMap,j=we&&!!x.iridescenceMap,ye=we&&!!x.iridescenceThicknessMap,_e=xt&&!!x.sheenColorMap,ce=xt&&!!x.sheenRoughnessMap,fe=!!x.specularMap,De=!!x.specularColorMap,z=!!x.specularIntensityMap,me=Xe&&!!x.transmissionMap,de=Xe&&!!x.thicknessMap,Ne=!!x.gradientMap,Ie=!!x.alphaMap,He=x.alphaTest>0,je=!!x.alphaHash,ut=!!x.extensions,Pe=ai;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let tt=re?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ct={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:G,defines:x.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:qe,batchingColor:qe&&L._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&L.instanceColor!==null,instancingMorph:Ae&&L.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:ve,envMap:Re,envMapMode:Re&&D.mapping,envMapPMREM:re,envMapMaxLod:re?tt.length-1:null,envMapSize:re?tt[0].width:null,aoMap:ee,lightMap:Q,bumpMap:k,normalMap:Y,displacementMap:he,emissiveMap:le,normalMapObjectSpace:Y&&x.normalMapType===df,normalMapTangentSpace:Y&&x.normalMapType===Jl,packedNormalMap:Y&&x.normalMapType===Jl&&xE(x.normalMap.format),metalnessMap:be,roughnessMap:Ce,anisotropy:Be,anisotropyMap:ne,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:it,diffuseRoughnessMap:ue,dispersion:Ve,retroreflection:et,iridescence:we,iridescenceMap:j,iridescenceThicknessMap:ye,sheen:xt,sheenColorMap:_e,sheenRoughnessMap:ce,specularMap:fe,specularColorMap:De,specularIntensityMap:z,transmission:Xe,transmissionMap:me,thicknessMap:de,gradientMap:Ne,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:Ie,alphaTest:He,alphaHash:je,combine:x.combine,mapUv:Le&&f(x.map.channel),aoMapUv:ee&&f(x.aoMap.channel),lightMapUv:Q&&f(x.lightMap.channel),bumpMapUv:k&&f(x.bumpMap.channel),normalMapUv:Y&&f(x.normalMap.channel),displacementMapUv:he&&f(x.displacementMap.channel),emissiveMapUv:le&&f(x.emissiveMap.channel),metalnessMapUv:be&&f(x.metalnessMap.channel),roughnessMapUv:Ce&&f(x.roughnessMap.channel),anisotropyMapUv:ne&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(x.sheenRoughnessMap.channel),specularMapUv:fe&&f(x.specularMap.channel),specularColorMapUv:De&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:me&&f(x.transmissionMap.channel),thicknessMapUv:de&&f(x.thicknessMap.channel),alphaMapUv:Ie&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Y||Be),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Le||Ie),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Y===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:H.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ut&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&x.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(v,x),m(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function p(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let v=u[x.type],C;if(v){let R=ci[v];C=If.clone(R.uniforms)}else C=x.uniforms;return C}function E(x,v){let C=h.get(v);return C!==void 0?++C.usedTimes:(C=new mE(i,v,x,s),c.push(C),h.set(v,C)),C}function _(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function _E(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function EE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,y,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=a(u,f,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,y,p,m){let M=a(u,f,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||EE),n.length>1&&n.sort(f||Kf),s.length>1&&s.sort(f||Kf)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ME(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function vE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Qe};break;case"SpotLight":t={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function bE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function SE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function TE(i){let e=new vE,t=bE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Pt,o=new Pt;function a(c){let h=0,d=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,M=0,E=0,_=0,w=0,b=0,x=0,v=0,C=0,R=0;c.sort(SE);for(let H=0,V=c.length;H<V;H++){let I=c[H],F=I.color,W=I.intensity,D=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Zi?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*W,d+=F.g*W,u+=F.b*W;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],W);R++}else if(I.isSunLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=Z;let J=B.getViewportCount();for(let Ee=0;Ee<J;Ee++)n.sunShadowMatrix[y+Ee]=B.getMatrix(Ee),n.sunShadowCascade[y+Ee]=B._cascadeData[Ee];y+=J,g++}n.sun[f]=N,f++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(F).multiplyScalar(W),N.distance=D,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[M]=N;let B=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,B.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[M]=B.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=Z,x++}M++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(F).multiplyScalar(W),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=N,E++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let B=I.shadow,q=t.get(I);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(W),N.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[_]=N,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==M||L.rectAreaLength!==E||L.hemiLength!==_||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==v||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=m,L.spotLength=M,L.rectAreaLength=E,L.hemiLength=_,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=v,L.numLightProbes=R,n.version=wE++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let _=c[M];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Qf(i){let e=new TE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function RE(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qf(i),e.set(s,[a])):r>=o.length?(a=new Qf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function LE(i,e,t){let n=new Wi,s=new Te,r=new Te,o=new Ot,a=new $a,l=new Za,c={},h=t.maxTextureSize,d={[$i]:Rn,[Rn]:$i,[qt]:qt},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:AE,fragmentShader:CE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new T(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let m=this.type;this.render=function(b,x,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===cl&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(us),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=m!==this.type;V&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=b.length;I<F;I++){let W=b[I],D=W.shadow;if(D===void 0){nt("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Z=D.getFrameExtents();s.multiply(Z),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,D.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=N,D.map===null||V===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===lr){if(W.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Bn(s.x,s.y,{format:Zi,type:jn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new Ai(s.x,s.y,Kn),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=wi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln}else W.isPointLight?(D.map=new Po(s.x),D.map.depthTexture=new $r(s.x,Jn)):(D.map=new Bn(s.x,s.y),D.map.depthTexture=new Ai(s.x,s.y,Jn)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=wi,this.type===_o?(D.map.depthTexture.compareFunction=N?Hh:Dh,D.map.depthTexture.minFilter=Sn,D.map.depthTexture.magFilter=Sn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=ln,D.map.depthTexture.magFilter=ln);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let B=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,v);let q=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:v.layers;for(let J=0;J<B;J++){let Ee=D.getCamera(J);if(W.isPointLight){let G=D.camera,oe=D.matrix,ge=W.distance||G.far;ge!==G.far&&(G.far=ge,G.updateProjectionMatrix()),Ao.setFromMatrixPosition(W.matrixWorld),G.position.copy(Ao),eu.copy(G.position),eu.add(PE[J]),G.up.copy(IE[J]),G.lookAt(eu),G.updateMatrixWorld(),oe.makeTranslation(-Ao.x,-Ao.y,-Ao.z),ep.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(ep,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,J),i.clear();else{J===0&&(i.setRenderTarget(D.map),i.clear());let G=D.getViewport(J);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),H.viewport(o)}n=D.getFrustum(J),_(x,v,Ee,W,q,this.type)}D.isPointLightShadow!==!0&&this.type===lr&&M(D,v),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,R,L)};function M(b,x){let v=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Zi,type:jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function E(b,x,v,C){let R=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=R.uuid,V=x.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let F=I[V];F===void 0&&(F=R.clone(),I[V]=F,x.addEventListener("dispose",w)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,C===lr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=v}return R}function _(b,x,v,C,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===lr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let I=e.update(b),F=b.material;if(Array.isArray(F)){let W=I.groups;for(let D=0,Z=W.length;D<Z;D++){let N=W[D],B=F[N.materialIndex];if(B&&B.visible){let q=E(b,B,C,L);b.onBeforeShadow(i,b,x,v,I,q,N),i.renderBufferDirect(v,null,I,q,b,N),b.onAfterShadow(i,b,x,v,I,q,N)}}}else if(F.visible){let W=E(b,F,C,L);b.onBeforeShadow(i,b,x,v,I,W,null),i.renderBufferDirect(v,null,I,W,b,null),b.onAfterShadow(i,b,x,v,I,W,null)}}let V=b.children;for(let I=0,F=V.length;I<F;I++)_(V[I],x,v,C,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(let v in c){let C=c[v],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function DE(i,e){function t(){let z=!1,me=new Ot,de=null,Ne=new Ot(0,0,0,0);return{setMask:function(Ie){de!==Ie&&!z&&(i.colorMask(Ie,Ie,Ie,Ie),de=Ie)},setLocked:function(Ie){z=Ie},setClear:function(Ie,He,je,ut,Pe){Pe===!0&&(Ie*=ut,He*=ut,je*=ut),me.set(Ie,He,je,ut),Ne.equals(me)===!1&&(i.clearColor(Ie,He,je,ut),Ne.copy(me))},reset:function(){z=!1,de=null,Ne.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,de=null,Ne=null,Ie=null;return{setReversed:function(He){if(me!==He){let je=e.get("EXT_clip_control");He?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),me=He;let ut=Ie;Ie=null,this.setClear(ut)}},getReversed:function(){return me},setTest:function(He){He?Me(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(He){de!==He&&!z&&(i.depthMask(He),de=He)},setFunc:function(He){if(me&&(He=bf[He]),Ne!==He){switch(He){case wa:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=He}},setLocked:function(He){z=He},setClear:function(He){Ie!==He&&(Ie=He,me&&(He=1-He),i.clearDepth(He))},reset:function(){z=!1,de=null,Ne=null,Ie=null,me=!1}}}function s(){let z=!1,me=null,de=null,Ne=null,Ie=null,He=null,je=null,ut=null,Pe=null;return{setTest:function(tt){z||(tt?Me(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(tt){me!==tt&&!z&&(i.stencilMask(tt),me=tt)},setFunc:function(tt,ct,Ge){(de!==tt||Ne!==ct||Ie!==Ge)&&(i.stencilFunc(tt,ct,Ge),de=tt,Ne=ct,Ie=Ge)},setOp:function(tt,ct,Ge){(He!==tt||je!==ct||ut!==Ge)&&(i.stencilOp(tt,ct,Ge),He=tt,je=ct,ut=Ge)},setLocked:function(tt){z=tt},setClear:function(tt){Pe!==tt&&(i.clearStencil(tt),Pe=tt)},reset:function(){z=!1,me=null,de=null,Ne=null,Ie=null,He=null,je=null,ut=null,Pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,_=null,w=null,b=null,x=null,v=new Qe(0,0,0),C=0,R=!1,L=null,H=null,V=null,I=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Z=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=Z>=1):N.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=Z>=2);let B=null,q={},J=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),G=new Ot().fromArray(J),oe=new Ot().fromArray(Ee);function ge(z,me,de,Ne){let Ie=new Uint8Array(4),He=i.createTexture();i.bindTexture(z,He),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<de;je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(me+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return He}let Se={};Se[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(qs),k(!1),Y(fh),Me(i.CULL_FACE),ee(us);function Me(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ae(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function qe(z,me){return u[z]!==me?(i.bindFramebuffer(z,me),u[z]=me,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Le(z,me){let de=g,Ne=!1;if(z){de=f.get(me),de===void 0&&(de=[],f.set(me,de));let Ie=z.textures;if(de.length!==Ie.length||de[0]!==i.COLOR_ATTACHMENT0){for(let He=0,je=Ie.length;He<je;He++)de[He]=i.COLOR_ATTACHMENT0+He;de.length=Ie.length,Ne=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(de)}function ve(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let Re={[ds]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};Re[qd]=i.MIN,Re[Yd]=i.MAX;let re={[$d]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[of]:i.CONSTANT_ALPHA,[af]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(z,me,de,Ne,Ie,He,je,ut,Pe,tt){if(z===us){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(Me(i.BLEND),p=!0),z!==Vd){if(z!==m||tt!==R){if((M!==ds||w!==ds)&&(i.blendEquation(i.FUNC_ADD),M=ds,w=ds),tt)switch(z){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}E=null,_=null,b=null,x=null,v.set(0,0,0),C=0,m=z,R=tt}return}Ie=Ie||me,He=He||de,je=je||Ne,(me!==M||Ie!==w)&&(i.blendEquationSeparate(Re[me],Re[Ie]),M=me,w=Ie),(de!==E||Ne!==_||He!==b||je!==x)&&(i.blendFuncSeparate(re[de],re[Ne],re[He],re[je]),E=de,_=Ne,b=He,x=je),(ut.equals(v)===!1||Pe!==C)&&(i.blendColor(ut.r,ut.g,ut.b,Pe),v.copy(ut),C=Pe),m=z,R=!1}function Q(z,me){z.side===qt?Ae(i.CULL_FACE):Me(i.CULL_FACE);let de=z.side===Rn;me&&(de=!de),k(de),z.blending===cr&&z.transparent===!1?ee(us):ee(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(z){L!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),L=z)}function Y(z){z!==Gd?(Me(i.CULL_FACE),z!==H&&(z===fh?i.cullFace(i.BACK):z===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),H=z}function he(z){z!==V&&(D&&i.lineWidth(z),V=z)}function le(z,me,de){z?(Me(i.POLYGON_OFFSET_FILL),(I!==me||F!==de)&&(I=me,F=de,o.getReversed()&&(me=-me,de=-de),i.polygonOffset(me,de))):Ae(i.POLYGON_OFFSET_FILL)}function be(z){z?Me(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Ce(z){z===void 0&&(z=i.TEXTURE0+W-1),B!==z&&(i.activeTexture(z),B=z)}function Be(z,me,de){de===void 0&&(B===null?de=i.TEXTURE0+W-1:de=B);let Ne=q[de];Ne===void 0&&(Ne={type:void 0,texture:void 0},q[de]=Ne),(Ne.type!==z||Ne.texture!==me)&&(B!==de&&(i.activeTexture(de),B=de),i.bindTexture(z,me||Se[z]),Ne.type=z,Ne.texture=me)}function X(){let z=q[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function et(){try{i.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function we(){try{i.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function ne(){try{i.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function S(){try{i.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function K(){try{i.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function ue(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function j(z,me){d[z]!==me&&(i.pixelStorei(z,me),d[z]=me)}function ye(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function _e(z){oe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ce(z,me){let de=c.get(me);de===void 0&&(de=new WeakMap,c.set(me,de));let Ne=de.get(z);Ne===void 0&&(Ne=i.getUniformBlockIndex(me,z.name),i.uniformBlockBinding(me,Ne,Ne),de.set(z,Ne))}function fe(z,me,de){let Ie=c.get(me).get(z);l[Ie]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,de),l[Ie]=de)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,q={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,_=null,w=null,b=null,x=null,v=new Qe(0,0,0),C=0,R=!1,L=null,H=null,V=null,I=null,F=null,G.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:Ae,bindFramebuffer:qe,drawBuffers:Le,useProgram:ve,setBlending:ee,setMaterial:Q,setFlipSided:k,setCullFace:Y,setLineWidth:he,setPolygonOffset:le,setScissorTest:be,activeTexture:Ce,bindTexture:Be,unbindTexture:X,compressedTexImage2D:it,compressedTexImage3D:Ve,texImage2D:S,texImage3D:K,pixelStorei:j,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:fe,texStorage2D:ne,texStorage3D:P,texSubImage2D:et,texSubImage3D:we,compressedTexSubImage2D:xt,compressedTexSubImage3D:Xe,scissor:ye,viewport:_e,reset:De}}function HE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return p?new OffscreenCanvas(P,S):$s("canvas")}function M(P,S,K){let ue=1,j=ne(P);if((j.width>K||j.height>K)&&(ue=K/Math.max(j.width,j.height)),ue<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ye=Math.floor(ue*j.width),_e=Math.floor(ue*j.height);u===void 0&&(u=m(ye,_e));let ce=S?m(ye,_e):u;return ce.width=ye,ce.height=_e,ce.getContext("2d").drawImage(P,0,0,ye,_e),nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ye+"x"+_e+")."),ce}else return"data"in P&&nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function E(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,K,ue,j,ye=!1){if(P!==null){if(i[P]!==void 0)return i[P];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;ue&&(_e=e.get("EXT_texture_norm16"),_e||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=S;if(S===i.RED&&(K===i.FLOAT&&(ce=i.R32F),K===i.HALF_FLOAT&&(ce=i.R16F),K===i.UNSIGNED_BYTE&&(ce=i.R8),K===i.UNSIGNED_SHORT&&_e&&(ce=_e.R16_EXT),K===i.SHORT&&_e&&(ce=_e.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.R8UI),K===i.UNSIGNED_SHORT&&(ce=i.R16UI),K===i.UNSIGNED_INT&&(ce=i.R32UI),K===i.BYTE&&(ce=i.R8I),K===i.SHORT&&(ce=i.R16I),K===i.INT&&(ce=i.R32I)),S===i.RG&&(K===i.FLOAT&&(ce=i.RG32F),K===i.HALF_FLOAT&&(ce=i.RG16F),K===i.UNSIGNED_BYTE&&(ce=i.RG8),K===i.UNSIGNED_SHORT&&_e&&(ce=_e.RG16_EXT),K===i.SHORT&&_e&&(ce=_e.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RG8UI),K===i.UNSIGNED_SHORT&&(ce=i.RG16UI),K===i.UNSIGNED_INT&&(ce=i.RG32UI),K===i.BYTE&&(ce=i.RG8I),K===i.SHORT&&(ce=i.RG16I),K===i.INT&&(ce=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),K===i.UNSIGNED_INT&&(ce=i.RGB32UI),K===i.BYTE&&(ce=i.RGB8I),K===i.SHORT&&(ce=i.RGB16I),K===i.INT&&(ce=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),K===i.UNSIGNED_INT&&(ce=i.RGBA32UI),K===i.BYTE&&(ce=i.RGBA8I),K===i.SHORT&&(ce=i.RGBA16I),K===i.INT&&(ce=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&_e&&(ce=_e.RGB16_EXT),K===i.SHORT&&_e&&(ce=_e.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),S===i.RGBA){let fe=ye?kr:Et.getTransfer(j);K===i.FLOAT&&(ce=i.RGBA32F),K===i.HALF_FLOAT&&(ce=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ce=fe===St?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&_e&&(ce=_e.RGBA16_EXT),K===i.SHORT&&_e&&(ce=_e.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(P,S){let K;return P?S===null||S===Jn||S===ps?K=i.DEPTH24_STENCIL8:S===Kn?K=i.DEPTH32F_STENCIL8:S===ur&&(K=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Jn||S===ps?K=i.DEPTH_COMPONENT24:S===Kn?K=i.DEPTH_COMPONENT32F:S===ur&&(K=i.DEPTH_COMPONENT16),K}function v(P,S){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=new WeakRef(P);n.get(P).__ref=S,g.add(S),y.register(P,S,S)}function R(P){let S=n.get(P).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function L(P){V(P.target)}function H(P){I(P.target)}function V(P){P.removeEventListener("dispose",L),R(P),W(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function I(P){P.removeEventListener("dispose",H),R(P),Z(P)}function F(){for(let P of g){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):V(S))}g.clear(),d.clear()}function W(P){let S=n.get(P);if(S.__webglInit===void 0)return;let K=P.source,ue=f.get(K);if(ue){let j=ue[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&D(P),Object.keys(ue).length===0&&f.delete(K)}n.remove(P)}function D(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let K=P.source,ue=f.get(K);delete ue[S.__cacheKey],o.memory.textures--}function Z(P){let S=n.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&V(K),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ye=0;ye<S.__webglFramebuffer[j].length;ye++)i.deleteFramebuffer(S.__webglFramebuffer[j][ye]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=P.textures;for(let j=0,ye=ue.length;j<ye;j++){let _e=n.get(ue[j]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(ue[j])}n.remove(P)}let N=0;function B(){N=0}function q(){return N}function J(P){N=P}function Ee(){let P=N;return P>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function G(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function oe(P,S){let K=n.get(P);if(P.isVideoTexture&&xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let ue=P.image;if(ue===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,P,S);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function ge(P,S){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Q(K,P,S);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function Se(P,S){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Q(K,P,S);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function Me(P,S){let K=n.get(P);if(P.version>0&&K.__version!==P.version){k(K,P,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let Ae={[si]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},qe={[ln]:i.NEAREST,[hf]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[fl]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},Le={[pf]:i.NEVER,[Nh]:i.ALWAYS,[mf]:i.LESS,[Dh]:i.LEQUAL,[gf]:i.EQUAL,[Hh]:i.GEQUAL,[xf]:i.GREATER,[yf]:i.NOTEQUAL};function ve(P,S){if(S.type===Kn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===fl||S.magFilter===Mo||S.magFilter===Ci||S.minFilter===Sn||S.minFilter===fl||S.minFilter===Mo||S.minFilter===Ci)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ae[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ae[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ae[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,qe[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,qe[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Le[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Mo&&S.minFilter!==Ci||S.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Re(P,S){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),C(S));let ue=S.source,j=f.get(ue);j===void 0&&(j={},f.set(ue,j));let ye=G(S);if(ye!==P.__cacheKey){j[ye]===void 0&&(j[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),j[ye].usedTimes++;let _e=j[P.__cacheKey];_e!==void 0&&(j[P.__cacheKey].usedTimes--,_e.usedTimes===0&&D(S)),P.__cacheKey=ye,P.__webglTexture=j[ye].texture}return K}function re(P,S,K){return Math.floor(Math.floor(P/K)/S)}function ee(P,S,K,ue){let ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,ue,S.data);else{ye.sort((z,me)=>z.start-me.start);let _e=0;for(let z=1;z<ye.length;z++){let me=ye[_e],de=ye[z],Ne=me.start+me.count,Ie=re(de.start,S.width,4),He=re(me.start,S.width,4);de.start<=Ne+1&&Ie===He&&re(de.start+de.count-1,S.width,4)===Ie?me.count=Math.max(me.count,de.start+de.count-me.start):(++_e,ye[_e]=de)}ye.length=_e+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let z=0,me=ye.length;z<me;z++){let de=ye[z],Ne=Math.floor(de.start/4),Ie=Math.ceil(de.count/4),He=Ne%S.width,je=Math.floor(Ne/S.width),ut=Ie,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,He,je,ut,Pe,K,ue,S.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function Q(P,S,K){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let j=Re(P,S),ye=S.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+K);let _e=n.get(ye);if(ye.version!==_e.__version||j===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Pe=Et.getPrimaries(Et.workingColorSpace),tt=S.colorSpace===Ii?null:Et.getPrimaries(S.colorSpace),ct=S.colorSpace===Ii||Pe===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let fe=M(S.image,!1,s.maxTextureSize);fe=Xe(S,fe);let De=r.convert(S.format,S.colorSpace),z=r.convert(S.type),me=b(S.internalFormat,De,z,S.normalized,S.colorSpace,S.isVideoTexture);ve(ue,S);let de,Ne=S.mipmaps,Ie=S.isVideoTexture!==!0,He=_e.__version===void 0||j===!0,je=ye.dataReady,ut=v(S,fe);if(S.isDepthTexture)me=x(S.format===Pi,S.type),He&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,me,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,me,fe.width,fe.height,0,De,z,null));else if(S.isDataTexture)if(Ne.length>0){Ie&&He&&t.texStorage2D(i.TEXTURE_2D,ut,me,Ne[0].width,Ne[0].height);for(let Pe=0,tt=Ne.length;Pe<tt;Pe++)de=Ne[Pe],Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,De,z,de.data):t.texImage2D(i.TEXTURE_2D,Pe,me,de.width,de.height,0,De,z,de.data);S.generateMipmaps=!1}else Ie?(He&&t.texStorage2D(i.TEXTURE_2D,ut,me,fe.width,fe.height),je&&ee(S,fe,De,z)):t.texImage2D(i.TEXTURE_2D,0,me,fe.width,fe.height,0,De,z,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ie&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,me,Ne[0].width,Ne[0].height,fe.depth);for(let Pe=0,tt=Ne.length;Pe<tt;Pe++)if(de=Ne[Pe],S.format!==Qn)if(De!==null)if(Ie){if(je)if(S.layerUpdates.size>0){let ct=qh(de.width,de.height,S.format,S.type);for(let Ge of S.layerUpdates){let Rt=de.data.subarray(Ge*ct/de.data.BYTES_PER_ELEMENT,(Ge+1)*ct/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,Ge,de.width,de.height,1,De,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,de.width,de.height,fe.depth,De,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,me,de.width,de.height,fe.depth,0,de.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,de.width,de.height,fe.depth,De,z,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,me,de.width,de.height,fe.depth,0,De,z,de.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ie&&He&&t.texStorage2D(i.TEXTURE_2D,ut,me,Ne[0].width,Ne[0].height);for(let Pe=0,tt=Ne.length;Pe<tt;Pe++)de=Ne[Pe],S.format!==Qn?De!==null?Ie?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,De,de.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,me,de.width,de.height,0,de.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,de.width,de.height,De,z,de.data):t.texImage2D(i.TEXTURE_2D,Pe,me,de.width,de.height,0,De,z,de.data)}else if(S.isDataArrayTexture)if(Ie){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,me,fe.width,fe.height,fe.depth),je)if(S.layerUpdates.size>0){let Pe=qh(fe.width,fe.height,S.format,S.type);for(let tt of S.layerUpdates){let ct=fe.data.subarray(tt*Pe/fe.data.BYTES_PER_ELEMENT,(tt+1)*Pe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,fe.width,fe.height,1,De,z,ct)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,z,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,fe.width,fe.height,fe.depth,0,De,z,fe.data);else if(S.isData3DTexture)Ie?(He&&t.texStorage3D(i.TEXTURE_3D,ut,me,fe.width,fe.height,fe.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,z,fe.data)):t.texImage3D(i.TEXTURE_3D,0,me,fe.width,fe.height,fe.depth,0,De,z,fe.data);else if(S.isFramebufferTexture){if(He)if(Ie)t.texStorage2D(i.TEXTURE_2D,ut,me,fe.width,fe.height);else{let Pe=fe.width,tt=fe.height;for(let ct=0;ct<ut;ct++)t.texImage2D(i.TEXTURE_2D,ct,me,Pe,tt,0,De,z,null),Pe>>=1,tt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Pe=i.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),fe.parentNode!==Pe){Pe.appendChild(fe),d.add(S),Pe.onpaint=tt=>{let ct=tt.changedElements;for(let Ge of d)ct.includes(Ge.image)&&(Ge.needsUpdate=!0)},Pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ct=i.RGBA,Ge=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Ge,Rt,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Ie&&He){let Pe=ne(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ut,me,Pe.width,Pe.height)}for(let Pe=0,tt=Ne.length;Pe<tt;Pe++)de=Ne[Pe],Ie?je&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,De,z,de):t.texImage2D(i.TEXTURE_2D,Pe,me,De,z,de);S.generateMipmaps=!1}else if(Ie){if(He){let Pe=ne(fe);t.texStorage2D(i.TEXTURE_2D,ut,me,Pe.width,Pe.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,z,fe)}else t.texImage2D(i.TEXTURE_2D,0,me,De,z,fe);E(S)&&S.mipmapsAutoUpdate===!0&&_(ue),_e.__version=ye.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function k(P,S,K){if(S.image.length!==6)return;let ue=Re(P,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let ye=n.get(j);if(j.version!==ye.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let _e=Et.getPrimaries(Et.workingColorSpace),ce=S.colorSpace===Ii?null:Et.getPrimaries(S.colorSpace),fe=S.colorSpace===Ii||_e===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,me=[];for(let Ge=0;Ge<6;Ge++)!De&&!z?me[Ge]=M(S.image[Ge],!0,s.maxCubemapSize):me[Ge]=z?S.image[Ge].image:S.image[Ge],me[Ge]=Xe(S,me[Ge]);let de=me[0],Ne=r.convert(S.format,S.colorSpace),Ie=r.convert(S.type),He=b(S.internalFormat,Ne,Ie,S.normalized,S.colorSpace),je=S.isVideoTexture!==!0,ut=ye.__version===void 0||ue===!0,Pe=j.dataReady,tt=v(S,de);ve(i.TEXTURE_CUBE_MAP,S);let ct;if(S.isDepthTexture){if(He=x(S.format===Pi,S.type),ut)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,de.width,de.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,de.width,de.height,0,Ne,Ie,null)}else if(De){je&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,He,de.width,de.height);for(let Ge=0;Ge<6;Ge++){ct=me[Ge].mipmaps;for(let Rt=0;Rt<ct.length;Rt++){let sn=ct[Rt];S.format!==Qn?Ne!==null?je?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt,0,0,sn.width,sn.height,Ne,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt,He,sn.width,sn.height,0,sn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt,0,0,sn.width,sn.height,Ne,Ie,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt,He,sn.width,sn.height,0,Ne,Ie,sn.data)}}}else{if(ct=S.mipmaps,je&&ut){ct.length>0&&tt++;let Ge=ne(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,He,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(z){je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,me[Ge].width,me[Ge].height,Ne,Ie,me[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,me[Ge].width,me[Ge].height,0,Ne,Ie,me[Ge].data);for(let Rt=0;Rt<ct.length;Rt++){let Ni=ct[Rt].image[Ge].image;je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt+1,0,0,Ni.width,Ni.height,Ne,Ie,Ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt+1,He,Ni.width,Ni.height,0,Ne,Ie,Ni.data)}}else{je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ne,Ie,me[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,Ne,Ie,me[Ge]);for(let Rt=0;Rt<ct.length;Rt++){let sn=ct[Rt];je?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt+1,0,0,Ne,Ie,sn.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,Rt+1,He,Ne,Ie,sn.image[Ge])}}}E(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ye.__version=j.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Y(P,S,K,ue,j,ye){let _e=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),fe=b(K.internalFormat,_e,ce,K.normalized,K.colorSpace),De=n.get(S),z=n.get(K);if(z.__renderTarget=S,!De.__hasExternalTextures){let me=Math.max(1,S.width>>ye),de=Math.max(1,S.height>>ye);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ye,fe,me,de,S.depth,0,_e,ce,null):t.texImage2D(j,ye,fe,me,de,0,_e,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,z.__webglTexture,0,et(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,z.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(P,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let ue=S.depthTexture,j=ue&&ue.isDepthTexture?ue.type:null,ye=x(S.stencilBuffer,j),_e=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),ye,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),ye,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ye,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let ue=S.textures;for(let j=0;j<ue.length;j++){let ye=ue[j],_e=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),fe=b(ye.internalFormat,_e,ce,ye.normalized,ye.colorSpace);we(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),fe,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(P,S,K){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let ye=ue?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ye.width!==S.width||ye.height!==S.height)&&(ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0),ue?Me(S.depthTexture,0):oe(S.depthTexture,0);let _e=j.__webglTexture,ce=et(S),fe=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,De=S.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===wi)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,_e,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,_e,0);else if(S.depthTexture.format===Pi)we(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,_e,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(P){let S=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",j)};ue.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=ue}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let ue=0;ue<6;ue++)le(S.__webglFramebuffer[ue],P,ue);else P.texture.mipmaps.length>0?le(S.__webglFramebuffer[0],P,0):le(S.__webglFramebuffer,P,0);else if(K){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),he(S.__webglDepthbuffer[ue],P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),he(S.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,S,K){let ue=n.get(P);S!==void 0&&Y(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&be(P)}function Be(P){let S=P.texture,K=n.get(P),ue=n.get(S);P.addEventListener("dispose",H),C(P);let j=P.textures,ye=P.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,o.memory.textures++),ye){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let fe=0;fe<S.mipmaps.length;fe++)K.__webglFramebuffer[ce][fe]=i.createFramebuffer()}else K.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)K.__webglFramebuffer[ce]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ce=0,fe=j.length;ce<fe;ce++){let De=n.get(j[ce]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){let fe=j[ce];K.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let De=r.convert(fe.format,fe.colorSpace),z=r.convert(fe.type),me=b(fe.internalFormat,De,z,fe.normalized,fe.colorSpace,P.isXRRenderTarget===!0),de=et(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,de,me,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),he(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ve(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Y(K.__webglFramebuffer[ce][fe],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else Y(K.__webglFramebuffer[ce],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ce=0,fe=j.length;ce<fe;ce++){let De=j[ce],z=n.get(De),me=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,z.__webglTexture),ve(me,De),Y(K.__webglFramebuffer,P,De,i.COLOR_ATTACHMENT0+ce,me,0),E(De)&&_(me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ue.__webglTexture),ve(ce,S),S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Y(K.__webglFramebuffer[fe],P,S,i.COLOR_ATTACHMENT0,ce,fe);else Y(K.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ce,0);E(S)?_(ce):S.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&be(P)}function X(P){let S=P.textures;for(let K=0,ue=S.length;K<ue;K++){let j=S[K];if(E(j)&&j.mipmapsAutoUpdate===!0){let ye=w(P),_e=n.get(j).__webglTexture;t.bindTexture(ye,_e),_(ye),t.unbindTexture()}}}let it=[];function Ve(P){if(P.samples>0){if(we(P)===!1){let S=P.textures,K=P.width,ue=P.height,j=i.COLOR_BUFFER_BIT,ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),ce=S.length>1;if(ce)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let De=0;De<S.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[De]);let z=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,K,ue,0,0,K,ue,j,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&it.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,_e.__webglColorRenderbuffer[De]);let z=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(P){return Math.min(s.maxSamples,P.samples)}function we(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xt(P){let S=o.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Xe(P,S){let K=P.colorSpace,ue=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Or&&K!==Ii&&(Et.getTransfer(K)===St?(ue!==Qn||j!==Cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",K)),S}function ne(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=J,this.setTexture2D=oe,this.setTexture2DArray=ge,this.setTexture3D=Se,this.setTextureCube=Me,this.rebindTextures=Ce,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=we,this.dispose=F}function NE(i,e){function t(n,s=Ii){let r,o=Et.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===Rh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===Qn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Lh)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===vo||n===bo||n===wo||n===So)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Ml||n===vl||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Sl||n===Tl||n===Rl||n===Al||n===To||n===Cl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Sl)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Il||n===Ll||n===Dl||n===Hl||n===Nl||n===Bl||n===Ul||n===Fl||n===Ol||n===kl||n===Gl||n===zl||n===Vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===$l||n===Ro||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function OE(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,_=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(FE.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(up),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kE(i,e,t,n){let s={},r={};function o(M,E){let _=E.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,E){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(M,w);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),_=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=_.length;b<x;b++){let v=_[b];if(Array.isArray(v))for(let C=0,R=v.length;C<R;C++)h(v[C],b,C,w);else h(v,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,_,w){if(u(M,E,_,w)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let C=0;C<x.length;C++){let R=x[C],L=y(R,!0);d(R,M.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,_){typeof M=="number"||typeof M=="boolean"?E[_]=M:M.isMatrix3?(E[_]=M.elements[0],E[_+1]=M.elements[1],E[_+2]=M.elements[2],E[_+3]=0,E[_+4]=M.elements[3],E[_+5]=M.elements[4],E[_+6]=M.elements[5],E[_+7]=0,E[_+8]=M.elements[6],E[_+9]=M.elements[7],E[_+10]=M.elements[8],E[_+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-_),_):M.toArray(E,_)}function u(M,E,_,w){let b=M.value,x=E+"_"+_;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let v=w[x],C=!1;for(let R=0;R<b.length;R++)f(b[R],v,R)===!0&&(C=!0);return C}return f(b,w,x)}function f(M,E,_){if(E[_]===void 0)return typeof M=="number"||typeof M=="boolean"?E[_]=M:ArrayBuffer.isView(M)?E[_]=M.slice():E[_]=M.clone(),!0;{let w=E[_];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let E=M.uniforms,_=0,w=16;for(let x=0,v=E.length;x<v;x++){let C=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,L=C.length;R<L;R++){let H=C[R],V=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(E[x])||Array.isArray(H.value),F=_;for(let D=0,Z=V.length;D<Z;D++){let N=V[D],B=y(N,I),q=_%w,J=q%B.boundary,Ee=q+J;_+=J,Ee!==0&&w-Ee<B.storage&&(_+=w-Ee),D===0&&(F=_),_+=B.storage}let W=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new W((_-F)/Float32Array.BYTES_PER_ELEMENT),H.__offset=F}}let b=_%w;return b>0&&(_+=w-b),M.__size=_,M.__cache={},this}function y(M,E){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}function zE(){return li===null&&(li=new Ba(GE,16,16,Zi,jn),li.name="DFG_LUT",li.minFilter=Sn,li.magFilter=Sn,li.wrapS=An,li.wrapT=An,li.generateMipmaps=!1,li.needsUpdate=!0),li}var rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,Eg,Mg,vg,bg,wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Ey,My,vy,by,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,Ny,By,Uy,pt,ze,ci,Kl,Fy,np,Po,Hf,Wy,Xy,ip,sp,qy,Yy,$y,Ql,r_,rp,op,ap,lp,cp,hp,Ff,Of,kf,Gf,zf,tu,nu,iu,Qh,dr,$_,Z_,Xf,Q_,jl,rE,aE,cE,uE,fE,gE,ru,ou,wE,AE,CE,PE,IE,ep,Ao,eu,BE,UE,au,lu,FE,up,GE,li,Io,Do=Ui(()=>{jh();jh();rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,nx=`uniform sampler2D dfgLUT;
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,Ey=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Ly=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:rg,alphahash_pars_fragment:og,alphamap_fragment:ag,alphamap_pars_fragment:lg,alphatest_fragment:cg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:_g,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:vg,clipping_planes_vertex:bg,color_fragment:wg,color_pars_fragment:Sg,color_pars_vertex:Tg,color_vertex:Rg,common:Ag,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Ig,emissivemap_fragment:Lg,emissivemap_pars_fragment:Dg,colorspace_fragment:Hg,colorspace_pars_fragment:Ng,envmap_fragment:Bg,envmap_common_pars_fragment:Ug,envmap_pars_fragment:Fg,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Jg,envmap_vertex:kg,fog_vertex:Gg,fog_pars_vertex:zg,fog_fragment:Vg,fog_pars_fragment:Wg,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:$g,lights_pars_begin:Zg,lights_toon_fragment:Kg,lights_toon_pars_fragment:jg,lights_phong_fragment:Qg,lights_phong_pars_fragment:ex,lights_physical_fragment:tx,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:rx,lightprobes_pars_fragment:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:xx,morphcolor_vertex:yx,morphnormal_vertex:_x,morphtarget_pars_vertex:Ex,morphtarget_vertex:Mx,normal_fragment_begin:vx,normal_fragment_maps:bx,normal_pars_fragment:wx,normal_pars_vertex:Sx,normal_vertex:Tx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Hx,project_vertex:Nx,dithering_fragment:Bx,dithering_pars_fragment:Ux,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Gx,shadowmap_vertex:zx,shadowmask_pars_fragment:Vx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:$x,specularmap_pars_fragment:Zx,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:jx,transmission_pars_fragment:Qx,uv_pars_fragment:ey,uv_pars_vertex:ty,uv_vertex:ny,worldpos_vertex:iy,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:xy,meshbasic_vert:yy,meshbasic_frag:_y,meshlambert_vert:Ey,meshlambert_frag:My,meshmatcap_vert:vy,meshmatcap_frag:by,meshnormal_vert:wy,meshnormal_frag:Sy,meshphong_vert:Ty,meshphong_frag:Ry,meshphysical_vert:Ay,meshphysical_frag:Cy,meshtoon_vert:Py,meshtoon_frag:Iy,points_vert:Ly,points_frag:Dy,shadow_vert:Hy,shadow_frag:Ny,sprite_vert:By,sprite_frag:Uy},ze={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ci={basic:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Mn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Mn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Mn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Qe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Mn([ze.points,ze.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Mn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Mn([ze.common,ze.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Mn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Mn([ze.sprite,ze.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Mn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Mn([ze.lights,ze.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ci.physical={uniforms:Mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};Kl={r:0,b:0,g:0},Fy=new Pt,np=new ot;np.set(-1,0,0,0,1,0,0,0,1);Po=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:us});r.uniforms.tEquirect.value=t;let o=new T(s,r),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=Sn),new or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hf=256,Wy=3,Xy=20,ip=256,sp=16,qy=3,Yy=new O,$y=new Qe,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new or(1,10,null),this._boxMesh=new T(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor($y));let p=new or(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hf,Oh(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===hr?this._setSize(e.image.length===0?Hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nf(e,!1,!1),n=Math.log2(e)-Wy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zy(),this._integrationMaterial=Jy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ky());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};r_={[_h]:"LINEAR_TONE_MAPPING",[Eh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};rp=new yn,op=new Ai(1,1),ap=new $r(1),lp=new Gr,cp=new Na,hp=new Yr,Ff=[],Of=[],kf=new Float32Array(16),Gf=new Float32Array(9),zf=new Float32Array(4);tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T_(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q_(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Y_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};$_=37297,Z_=0;Xf=new ot;Q_={[_h]:"Linear",[Eh]:"Reinhard",[Mh]:"Cineon",[Eo]:"ACESFilmic",[bh]:"AgX",[wh]:"Neutral",[vh]:"Custom"};jl=new O;rE=/^[ \t]*#include +<([\w\d./]+)>/gm;aE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cE={[_o]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};uE={[hr]:"ENVMAP_MODE_REFRACTION"};fE={[hl]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};gE=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ou(e),t.set(e,n)),n}},ou=class{constructor(e){this.id=gE++,this.code=e,this.usedTimes=0}};wE=0;AE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CE=`uniform sampler2D shadow_pass;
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
}`,PE=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],IE=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ep=new Pt,Ao=new O,eu=new O;BE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UE=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:BE,fragmentShader:UE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new T(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new au,m={},M=t.getContextAttributes(),E=null,_=null,w=[],b=[],x=new Te,v=null,C=null,R=new wn;R.viewport=new Ot;let L=new wn;L.viewport=new Ot;let H=[R,L],V=new al,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let oe=w[G];return oe===void 0&&(oe=new Qs,w[G]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(G){let oe=w[G];return oe===void 0&&(oe=new Qs,w[G]=oe),oe.getGripSpace()},this.getHand=function(G){let oe=w[G];return oe===void 0&&(oe=new Qs,w[G]=oe),oe.getHandSpace()};function W(G){let oe=b.indexOf(G.inputSource);if(oe===-1)return;let ge=w[oe];ge!==void 0&&(ge.update(G.inputSource,G.frame,c||o),ge.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<w.length;G++){let oe=b[G];oe!==null&&(b[G]=null,w[G].disconnect(oe))}I=null,F=null,p.reset();for(let G in m)delete m[G];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,_=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Se=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?Pi:wi,Se=M.stencil?ps:Jn);let Ae={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Bn(u.textureWidth,u.textureHeight,{format:Qn,type:Cn,depthTexture:new Ai(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Bn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(G){for(let oe=0;oe<G.removed.length;oe++){let ge=G.removed[oe],Se=b.indexOf(ge);Se>=0&&(b[Se]=null,w[Se].disconnect(ge))}for(let oe=0;oe<G.added.length;oe++){let ge=G.added[oe],Se=b.indexOf(ge);if(Se===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=b.length){b.push(ge),Se=Ae;break}else if(b[Ae]===null){b[Ae]=ge,Se=Ae;break}if(Se===-1)break}let Me=w[Se];Me&&Me.connect(ge)}}function N(G,oe){oe===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(oe.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let oe=G.near,ge=G.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),V.near=L.near=R.near=oe,V.far=L.far=R.far=ge,(I!==V.near||F!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,F=V.far),V.layers.mask=G.layers.mask|6,R.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Se=G.parent,Me=V.cameras;N(V,Se);for(let Ae=0;Ae<Me.length;Ae++)N(Me[Ae],Se);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),B(G,V,Se)};function B(G,oe,ge){ge===null?G.matrix.copy(oe.matrixWorld):(G.matrix.copy(ge.matrixWorld),G.matrix.invert(),G.matrix.multiply(oe.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(oe.projectionMatrix),G.projectionMatrixInverse.copy(oe.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Js*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(G){return m[G]};let q=null;function J(G,oe){if(h=oe.getViewerPose(c||o),g=oe,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Se=!1;ge.length!==V.cameras.length&&(V.cameras.length=0,Se=!0);for(let Le=0;Le<ge.length;Le++){let ve=ge[Le],Re=null;if(f!==null)Re=f.getViewport(ve);else{let ee=d.getViewSubImage(u,ve);Re=ee.viewport,Le===0&&(e.setRenderTargetTextures(_,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(_))}let re=H[Le];re===void 0&&(re=new wn,re.layers.enable(Le),re.viewport=new Ot,H[Le]=re),re.matrix.fromArray(ve.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ve.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Re.x,Re.y,Re.width,Re.height),Le===0&&(V.matrix.copy(re.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Se===!0&&V.cameras.push(re)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Le=d.getDepthInformation(ge[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,s.renderState)}if(Me&&Me.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<ge.length;Le++){let ve=ge[Le].camera;if(ve){let Re=m[ve];Re||(Re=new Zr,m[ve]=Re);let re=d.getCameraImage(ve);Re.sourceTexture=re}}}}for(let ge=0;ge<w.length;ge++){let Se=b[ge],Me=w[ge];Se!==null&&Me!==void 0&&Me.update(Se,oe,c||o)}q&&q(G,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let Ee=new tp;Ee.setAnimationLoop(J),this.setAnimationLoop=function(G){q=G},this.dispose=function(){}}},FE=new Pt,up=new ot;up.set(-1,0,0,0,1,0,0,0,1);GE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;Io=class{constructor(e={}){let{canvas:t=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,p=new Set([_l,yl,xl]),m=new Set([Cn,Jn,ur,ps,ml,gl]),M=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],v=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,H=null,V=null,I=null,F=null;this._outputColorSpace=ft;let W=0,D=0,Z=null,N=-1,B=null,q=new Ot,J=new Ot,Ee=null,G=new Qe(0),oe=0,ge=t.width,Se=t.height,Me=1,Ae=null,qe=null,Le=new Ot(0,0,ge,Se),ve=new Ot(0,0,ge,Se),Re=!1,re=new Wi,ee=new Ua,Q=!1,k=!1,Y=new Pt,he=new O,le=new Ot,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Be(){return Z===null?Me:1}let X=n;function it(A,$){return t.getContext(A,$)}let Ve,et,we,xt,Xe,ne,P,S,K,ue,j,ye,_e,ce,fe,De,z,me,de,Ne,Ie,He,je;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),X===null){let $="webgl2";if(X=it($,A),X===null)throw it($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(A){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),st("WebGLRenderer: "+A.message),A}function ut(){Ve=new Qy(X),Ve.init(),Ie=new NE(X,Ve),et=new zy(X,Ve,e,Ie),we=new DE(X,Ve),et.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),V=X.createFramebuffer(),I=X.createFramebuffer(),F=X.createFramebuffer(),xt=new n_(X),Xe=new _E,ne=new HE(X,Ve,we,Xe,et,Ie,xt),P=new jy(R),S=new sg(X),He=new ky(X,S),K=new e_(X,S,xt,He),ue=new s_(X,K,S,He,xt),me=new i_(X,et,ne),fe=new Vy(Xe),j=new yE(R,P,Ve,et,He,fe),ye=new OE(R,Xe),_e=new ME,ce=new RE(Ve),z=new Oy(R,P,we,ue,g,l),De=new LE(R,ue,et),je=new kE(X,xt,et,we),de=new Gy(X,Ve,xt),Ne=new t_(X,Ve,xt),xt.programs=j.programs,R.capabilities=et,R.extensions=Ve,R.properties=Xe,R.renderLists=_e,R.shadowMap=De,R.state=we,R.info=xt}y!==Cn&&(C=new o_(y,t.width,t.height,a,s,r));let Pe=new lu(R,X);this.xr=Pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(A){A!==void 0&&(Me=A,this.setSize(ge,Se,!1))},this.getSize=function(A){return A.set(ge,Se)},this.setSize=function(A,$,ae=!0){if(Pe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Se=$,t.width=Math.floor(A*Me),t.height=Math.floor($*Me),ae===!0&&(t.style.width=A+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(ge*Me,Se*Me).floor()},this.setDrawingBufferSize=function(A,$,ae){ge=A,Se=$,Me=ae,t.width=Math.floor(A*ae),t.height=Math.floor($*ae),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(y===Cn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Le)},this.setViewport=function(A,$,ae,ie){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,$,ae,ie),we.viewport(q.copy(Le).multiplyScalar(Be()).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,$,ae,ie){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,$,ae,ie),we.scissor(J.copy(ve).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){we.setScissorTest(Re=A)},this.setOpaqueSort=function(A){Ae=A},this.setTransparentSort=function(A){qe=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ae=!0){let ie=0;if(A){let se=!1;if(Z!==null){let Fe=Z.texture.format;se=p.has(Fe)}if(se){let Fe=Z.texture.type,Ye=m.has(Fe),Ue=z.getClearColor(),We=z.getClearAlpha(),Je=Ue.r,lt=Ue.g,yt=Ue.b;Ye?(M[0]=Je,M[1]=lt,M[2]=yt,M[3]=We,X.clearBufferuiv(X.COLOR,0,M)):(E[0]=Je,E[1]=lt,E[2]=yt,E[3]=We,X.clearBufferiv(X.COLOR,0,E))}else ie|=X.COLOR_BUFFER_BIT}$&&(ie|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&X.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),z.dispose(),_e.dispose(),ce.dispose(),ne.dispose(),Xe.dispose(),P.dispose(),ue.dispose(),K.dispose(),He.dispose(),je.dispose(),j.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",qu),Pe.removeEventListener("sessionend",Yu),ns.stop()};function tt(A){A.preventDefault(),Uh("WebGLRenderer: Context Lost."),L=!0}function ct(){Uh("WebGLRenderer: Context Restored."),L=!1;let A=xt.autoReset,$=De.enabled,ae=De.autoUpdate,ie=De.needsUpdate,se=De.type;ut(),xt.autoReset=A,De.enabled=$,De.autoUpdate=ae,De.needsUpdate=ie,De.type=se}function Ge(A){st("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Rt(A){let $=A.target;$.removeEventListener("dispose",Rt),sn($)}function sn(A){Ni(A),Xe.remove(A)}function Ni(A){let $=Xe.get(A).programs;$!==void 0&&($.forEach(function(ae){j.releaseProgram(ae)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ae,ie,se,Fe){$===null&&($=be);let Ye=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ue=Im(A,$,ae,ie,se);we.setMaterial(ie,Ye);let We=ae.index,Je=1;if(ie.wireframe===!0){if(We=K.getWireframeAttribute(ae),We===void 0)return;Je=2}let lt=ae.drawRange,yt=ae.attributes.position,$e=lt.start*Je,_t=(lt.start+lt.count)*Je;Fe!==null&&($e=Math.max($e,Fe.start*Je),_t=Math.min(_t,(Fe.start+Fe.count)*Je)),We!==null?($e=Math.max($e,0),_t=Math.min(_t,We.count)):yt!=null&&($e=Math.max($e,0),_t=Math.min(_t,yt.count));let $t=_t-$e;if($t<0||$t===1/0)return;He.setup(se,ie,Ue,ae,We);let Ht,Lt=de;if(We!==null&&(Ht=S.get(We),Lt=Ne,Lt.setIndex(Ht)),se.isMesh)ie.wireframe===!0?(we.setLineWidth(ie.wireframeLinewidth*Be()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(se.isLine){let pn=ie.linewidth;pn===void 0&&(pn=1),we.setLineWidth(pn*Be()),se.isLineSegments?Lt.setMode(X.LINES):se.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else se.isPoints?Lt.setMode(X.POINTS):se.isSprite&&Lt.setMode(X.TRIANGLES);if(se.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Lt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let pn=se._multiDrawStarts,Ze=se._multiDrawCounts,bn=se._multiDrawCount,bt=We?S.get(We).bytesPerElement:1,is=Xe.get(ie).currentProgram.getUniforms();for(let mn=0;mn<bn;mn++)is.setValue(X,"_gl_DrawID",mn),Lt.render(pn[mn]/bt,Ze[mn])}else if(se.isInstancedMesh)Lt.renderInstances($e,$t,se.count);else if(ae.isInstancedBufferGeometry){let pn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ze=Math.min(ae.instanceCount,pn);Lt.renderInstances($e,$t,Ze)}else Lt.render($e,$t)};function Xu(A,$,ae,ie){H!==null&&A.isNodeMaterial&&H.setObject(ie,A),Q===!0&&fe.setState(A,ae,!1),A.transparent===!0&&A.side===qt&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,Rr(A,$,ie),A.side=$i,A.needsUpdate=!0,Rr(A,$,ie),A.side=qt):Rr(A,$,ie)}this.compile=function(A,$,ae=null){ae===null&&(ae=A),H!==null&&H.renderStart(A,$,ae),b=ce.get(ae),b.init($),v.push(b),ae.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),A!==ae&&A.traverseVisible(function(se){se.isLight&&se.layers.test($.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),k=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,k),Q===!0&&fe.setGlobalState(this.clippingPlanes,$),H!==null&&De.render(b.state.shadowsArray,ae,$);let ie=new Set;return A.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Fe=se.material;if(Fe)if(Array.isArray(Fe))for(let Ye=0;Ye<Fe.length;Ye++){let Ue=Fe[Ye];Xu(Ue,ae,$,se),ie.add(Ue)}else Xu(Fe,ae,$,se),ie.add(Fe)}),b=v.pop(),H!==null&&H.renderEnd(),ie},this.compileAsync=function(A,$,ae=null){let ie=this.compile(A,$,ae);return new Promise(se=>{function Fe(){if(ie.forEach(function(Ye){let We=Xe.get(Ye).currentProgram;(We===void 0||We.isReady())&&ie.delete(Ye)}),ie.size===0){se(A);return}setTimeout(Fe,10)}Ve.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Rc=null;function Cm(A){Rc&&Rc(A)}function qu(){ns.stop()}function Yu(){ns.start()}let ns=new tp;ns.setAnimationLoop(Cm),typeof self!="undefined"&&ns.setContext(self),this.setAnimationLoop=function(A){Rc=A,Pe.setAnimationLoop(A),A===null?ns.stop():ns.start()},Pe.addEventListener("sessionstart",qu),Pe.addEventListener("sessionend",Yu),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(A,$);let ae=Pe.enabled===!0&&Pe.isPresenting===!0,ie=C!==null&&(Z===null||ae)&&C.begin(R,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera($),$=Pe.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,$,Z),b=ce.get(A,v.length),b.init($),b.state.textureUnits=ne.getTextureUnits(),v.push(b),Y.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ee.setFromArrayCamera($):re.setFromProjectionMatrix(Y,Vn,$.reversedDepth),k=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,k),w=_e.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Ye=R.xr.getDepthSensingMesh();Ye!==null&&Ac(Ye,$,-1/0,R.sortObjects)}Ac(A,$,0,R.sortObjects),w.finish(),H!==null&&H.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Ae,qe),Ce=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Ce&&z.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Q===!0&&fe.beginShadows();let se=b.state.shadowsArray;if(De.render(se,A,$),Q===!0&&fe.endShadows(),(ie&&C.hasRenderPass())===!1){let Ye=w.opaque,Ue=w.transmissive;if(b.setupLights(),$.isArrayCamera){let We=$.cameras;if(Ue.length>0)for(let Je=0,lt=We.length;Je<lt;Je++){let yt=We[Je];Zu(Ye,Ue,A,yt)}Ce&&z.render(A);for(let Je=0,lt=We.length;Je<lt;Je++){let yt=We[Je];$u(w,A,yt,yt.viewport)}}else Ue.length>0&&Zu(Ye,Ue,A,$),Ce&&z.render(A),$u(w,A,$)}Z!==null&&D===0&&(ne.updateMultisampleRenderTarget(Z),ne.updateRenderTargetMipmap(Z)),ie&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,$),He.resetDefaultState(),N=-1,B=null,v.pop(),v.length>0?(b=v[v.length-1],ne.setTextureUnits(b.state.textureUnits),Q===!0&&fe.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,H!==null&&H.renderEnd()};function Ac(A,$,ae,ie){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ye=$.isArrayCamera?ee:re;if(!A.frustumCulled||A.intersectsFrustum(Ye)){ie&&le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Y);let Ue=ue.update(A),We=A.material;We.visible&&w.push(A,Ue,We,ae,le.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let Ye=$.isArrayCamera?ee:re;if(!A.frustumCulled||A.intersectsFrustum(Ye)){let Ue=ue.update(A),We=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),le.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),le.copy(Ue.boundingSphere.center)),le.applyMatrix4(A.matrixWorld).applyMatrix4(Y)),Array.isArray(We)){let Je=Ue.groups;for(let lt=0,yt=Je.length;lt<yt;lt++){let $e=Je[lt],_t=We[$e.materialIndex];_t&&_t.visible&&w.push(A,Ue,_t,ae,le.z,$e,$)}}else We.visible&&w.push(A,Ue,We,ae,le.z,null,$)}}}let Fe=A.children;for(let Ye=0,Ue=Fe.length;Ye<Ue;Ye++)Ac(Fe[Ye],$,ae,ie)}function $u(A,$,ae,ie){let{opaque:se,transmissive:Fe,transparent:Ye}=A;b.setupLightsView(ae),Q===!0&&fe.setGlobalState(R.clippingPlanes,ae),ie&&we.viewport(q.copy(ie)),se.length>0&&Vo(se,$,ae),Fe.length>0&&Vo(Fe,$,ae),Ye.length>0&&Vo(Ye,$,ae),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Zu(A,$,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ie.id]===void 0){let $e=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ie.id]=new Bn(1,1,{generateMipmaps:!0,type:$e?jn:Cn,minFilter:Ci,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Fe=b.state.transmissionRenderTarget[ie.id],Ye=ie.viewport||q;Fe.setSize(Ye.z*R.transmissionResolutionScale,Ye.w*R.transmissionResolutionScale);let Ue=R.getRenderTarget(),We=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Fe),R.getClearColor(G),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),Ce&&z.render(ae);let lt=R.toneMapping;R.toneMapping=ai;let yt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),b.setupLightsView(ie),Q===!0&&fe.setGlobalState(R.clippingPlanes,ie),Vo(A,ae,ie),ne.updateMultisampleRenderTarget(Fe),ne.updateRenderTargetMipmap(Fe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let _t=0,$t=$.length;_t<$t;_t++){let Ht=$[_t],{object:Lt,geometry:pn,material:Ze,group:bn}=Ht;if(Ze.side===qt&&Lt.layers.test(ie.layers)){let bt=Ze.side;Ze.side=Rn,Ze.needsUpdate=!0,Ju(Lt,ae,ie,pn,Ze,bn),Ze.side=bt,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(ne.updateMultisampleRenderTarget(Fe),ne.updateRenderTargetMipmap(Fe))}R.setRenderTarget(Ue,We,Je),R.setClearColor(G,oe),yt!==void 0&&(ie.viewport=yt),R.toneMapping=lt}function Vo(A,$,ae){let ie=$.isScene===!0?$.overrideMaterial:null;for(let se=0,Fe=A.length;se<Fe;se++){let Ye=A[se],{object:Ue,geometry:We,group:Je}=Ye,lt=Ye.material;lt.allowOverride===!0&&ie!==null&&(lt=ie),Ue.layers.test(ae.layers)&&Ju(Ue,$,ae,We,lt,Je)}}function Ju(A,$,ae,ie,se,Fe){H!==null&&se.isNodeMaterial&&H.setObject(A,se),A.onBeforeRender(R,$,ae,ie,se,Fe),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),se.onBeforeRender(R,$,ae,ie,A,Fe),se.transparent===!0&&se.side===qt&&se.forceSinglePass===!1?(se.side=Rn,se.needsUpdate=!0,R.renderBufferDirect(ae,$,ie,se,A,Fe),se.side=$i,se.needsUpdate=!0,R.renderBufferDirect(ae,$,ie,se,A,Fe),se.side=qt):R.renderBufferDirect(ae,$,ie,se,A,Fe),A.onAfterRender(R,$,ae,ie,se,Fe)}function Ku(A){let $=0;for(let ae of A)ae.texture!==null&&$++;return $}function Rr(A,$,ae){$.isScene!==!0&&($=be);let ie=Xe.get(A),se=b.state.lights,Fe=b.state.shadowsArray,Ye=se.state.version,Ue=j.getParameters(A,se.state,Fe,$,ae,b.state.lightProbeGridArray),We=j.getProgramCacheKey(Ue),Je=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=P.get(A.envMap||ie.environment,lt),ie.envMapRotation=ie.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",Rt),Je=new Map,ie.programs=Je,ie.programVariants=new Map);let yt=Je.get(We);if(yt!==void 0){if(ie.currentProgram===yt&&ie.lightsStateVersion===Ye)return Qu(A,Ue),yt}else Ue.uniforms=j.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,ae,Ue),A.onBeforeCompile(Ue,R),yt=j.acquireProgram(Ue,We),Je.set(We,yt),ie.uniforms=Ue.uniforms;let $e=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($e.clippingPlanes=fe.uniform),Qu(A,Ue),ie.needsLights=Dm(A),ie.lightsStateVersion=Ye,ie.needsLights&&($e.ambientLightColor.value=se.state.ambient,$e.lightProbe.value=se.state.probe,$e.sunLights.value=se.state.sun,$e.sunLightShadows.value=se.state.sunShadow,$e.directionalLights.value=se.state.directional,$e.directionalLightShadows.value=se.state.directionalShadow,$e.spotLights.value=se.state.spot,$e.spotLightShadows.value=se.state.spotShadow,$e.rectAreaLights.value=se.state.rectArea,$e.ltc_1.value=se.state.rectAreaLTC1,$e.ltc_2.value=se.state.rectAreaLTC2,$e.pointLights.value=se.state.point,$e.pointLightShadows.value=se.state.pointShadow,$e.hemisphereLights.value=se.state.hemi,$e.sunShadowMatrix.value=se.state.sunShadowMatrix,$e.sunShadowCascade.value=se.state.sunShadowCascade,$e.directionalShadowMatrix.value=se.state.directionalShadowMatrix,$e.spotLightMatrix.value=se.state.spotLightMatrix,$e.spotLightMap.value=se.state.spotLightMap,$e.pointShadowMatrix.value=se.state.pointShadowMatrix),ie.numLightProbeGrids=Ku(b.state.lightProbeGridArray),ie.currentProgram=yt,ie.uniformsList=null,yt}function Pm(A,$,ae,ie,se){let Fe=Xe.get(A),Ye=Fe.currentProgram.id+","+ie+","+se,Ue=Fe.programVariants.get(Ye);return Ue===void 0?(Ue=Rr(A,$,ae),Fe.programVariants.set(Ye,Ue)):(Fe.currentProgram=Ue,Fe.uniformsList=null,Fe.outputColorSpace=ie,Fe.toneMapping=se),Ue}function ju(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=dr.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Qu(A,$){let ae=Xe.get(A);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function Im(A,$,ae,ie,se){$.isScene!==!0&&($=be),ne.resetTextureUnits();let Fe=$.fog,Ye=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Ue=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Et.workingColorSpace,We=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Je=P.get(ie.envMap||Ye,We),lt=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,yt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),$e=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,$t=!!ae.morphAttributes.color,Ht=ai;ie.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,pn=Lt!==void 0?Lt.length:0,Ze=Xe.get(ie),bn=b.state.lights;if(Q===!0&&(k===!0||A!==B)){let Gt=A===B&&ie.id===N;fe.setState(ie,A,Gt)}let bt=!1,is=!1;ie.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==bn.state.version||se.isBatchedMesh&&Ze.batching===!1||!se.isBatchedMesh&&Ze.batching===!0||se.isBatchedMesh&&Ze.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Ze.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Ze.instancing===!1||!se.isInstancedMesh&&Ze.instancing===!0||se.isSkinnedMesh&&Ze.skinning===!1||!se.isSkinnedMesh&&Ze.skinning===!0||se.isInstancedMesh&&Ze.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Ze.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Ze.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Ze.instancingMorph===!1&&se.morphTexture!==null||Ze.envMap!==Je||ie.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==fe.numPlanes||Ze.numIntersection!==fe.numIntersection)||Ze.vertexAlphas!==lt||Ze.vertexTangents!==yt||Ze.morphTargets!==$e||Ze.morphNormals!==_t||Ze.morphColors!==$t||Ze.morphTargetsCount!==pn||Ze.numLightProbeGrids!==Ku(b.state.lightProbeGridArray)?bt=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==Ht)&&(is=!0):(bt=!0,Ze.__version=ie.version);let mn=Ze.currentProgram;(bt===!0||is===!0)&&(mn=is===!0?Pm(ie,$,se,Ue,Ht):Rr(ie,$,se),H&&ie.isNodeMaterial&&H.onUpdateProgram(ie,mn,Ze));let Wo=!1,Bi=!1,ss=!1,vt=mn.getUniforms(),un=Ze.uniforms;if(we.useProgram(mn.program)&&(Wo=!0,Bi=!0,ss=!0),ie.id!==N&&(N=ie.id,Bi=!0),Wo||B!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(X,"projectionMatrix",A.projectionMatrix),vt.setValue(X,"viewMatrix",A.matrixWorldInverse);let rn=vt.map.cameraPosition;rn!==void 0&&rn.setValue(X,he.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&vt.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&vt.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),B!==A&&(B=A,Bi=!0,ss=!0)}if(Ze.needsLights&&(bn.state.sunShadowMap.length>0&&vt.setValue(X,"sunShadowMap",bn.state.sunShadowMap,ne),bn.state.directionalShadowMap.length>0&&vt.setValue(X,"directionalShadowMap",bn.state.directionalShadowMap,ne),bn.state.spotShadowMap.length>0&&vt.setValue(X,"spotShadowMap",bn.state.spotShadowMap,ne),bn.state.pointShadowMap.length>0&&vt.setValue(X,"pointShadowMap",bn.state.pointShadowMap,ne)),se.isSkinnedMesh){vt.setOptional(X,se,"bindMatrix"),vt.setOptional(X,se,"bindMatrixInverse");let Gt=se.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),vt.setValue(X,"boneTexture",Gt.boneTexture,ne))}se.isBatchedMesh&&(vt.setOptional(X,se,"batchingTexture"),vt.setValue(X,"batchingTexture",se._matricesTexture,ne),vt.setOptional(X,se,"batchingIdTexture"),vt.setValue(X,"batchingIdTexture",se._indirectTexture,ne),vt.setOptional(X,se,"batchingColorTexture"),se._colorsTexture!==null&&vt.setValue(X,"batchingColorTexture",se._colorsTexture,ne));let Wn=ae.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&me.update(se,ae,mn),(Bi||Ze.receiveShadow!==se.receiveShadow)&&(Ze.receiveShadow=se.receiveShadow,vt.setValue(X,"receiveShadow",se.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=zE()),Bi){if(vt.setValue(X,"toneMappingExposure",R.toneMappingExposure),Ze.needsLights&&Lm(un,ss),Fe&&ie.fog===!0&&ye.refreshFogUniforms(un,Fe),ye.refreshMaterialUniforms(un,ie,Me,Se,b.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Gt=_,rn=0;for(let gi of b.state.lightProbeGridArray)gi.texture!==null&&(Gt.textures[rn]=gi.texture,Gt.min[rn]=gi.boundingBox.min,Gt.max[rn]=gi.boundingBox.max,Gt.resolution[rn]=gi.resolution,rn++);for(let gi in Gt)Gt[gi].length=rn;un.probesSH.value=Gt.textures,un.probesMin.value=Gt.min,un.probesMax.value=Gt.max,un.probesResolution.value=Gt.resolution}dr.upload(X,ju(Ze),un,ne)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(dr.upload(X,ju(Ze),un,ne),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&vt.setValue(X,"center",se.center),vt.setValue(X,"modelViewMatrix",se.modelViewMatrix),vt.setValue(X,"normalMatrix",se.normalMatrix),vt.setValue(X,"modelMatrix",se.matrixWorld),ie.uniformsGroups!==void 0){let Gt=ie.uniformsGroups;for(let rn=0,gi=Gt.length;rn<gi;rn++){let td=Gt[rn];je.update(td,mn),je.bind(td,mn)}}return mn}function Lm(A,$){A.ambientLightColor.needsUpdate=$,A.lightProbe.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Dm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,$,ae){let ie=Xe.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Xe.get(A.texture).__webglTexture=$,Xe.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ae=Xe.get(A);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ae=0){Z=A,W=$,D=ae;let ie=null,se=!1,Fe=!1;if(A){let Ue=Xe.get(A);if(Ue.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(X.FRAMEBUFFER,Ue.__webglFramebuffer),q.copy(A.viewport),J.copy(A.scissor),Ee=A.scissorTest,we.viewport(q),we.scissor(J),we.setScissorTest(Ee),N=-1;return}else if(Ue.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(Ue.__hasExternalTextures)ne.rebindTextures(A,Xe.get(A.texture).__webglTexture,Xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&Xe.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Fe=!0);let Je=Xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ie=Je[$][ae]:ie=Je[$],se=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?ie=Xe.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ie=Je[ae]:ie=Je,q.copy(A.viewport),J.copy(A.scissor),Ee=A.scissorTest}else q.copy(Le).multiplyScalar(Me).floor(),J.copy(ve).multiplyScalar(Me).floor(),Ee=Re;if(ae!==0&&(ie=V),we.bindFramebuffer(X.FRAMEBUFFER,ie)&&we.drawBuffers(A,ie),we.viewport(q),we.scissor(J),we.setScissorTest(Ee),se){let Ue=Xe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ue.__webglTexture,ae)}else if(Fe){let Ue=$;for(let We=0;We<A.textures.length;We++){let Je=Xe.get(A.textures[We]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+We,Je.__webglTexture,ae,Ue)}}else if(A!==null&&ae!==0){let Ue=Xe.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ue.__webglTexture,ae)}N=-1};function ed(A){let $=Xe.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=et.textureFormatReadable(A.format),$.__typeReadable=et.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,ae,ie,se,Fe,Ye,Ue=0){if(!(A&&A.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye],Array.isArray(We)&&(We=We[0])),We){we.bindFramebuffer(X.FRAMEBUFFER,We);try{let Je=A.textures[Ue],lt=Je.format,yt=Je.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue);let $e=ed(Je);if($e.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-ie&&ae>=0&&ae<=A.height-se&&X.readPixels($,ae,ie,se,Ie.convert(lt),Ie.convert(yt),Fe)}finally{let Je=Z!==null?Xe.get(Z).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,$,ae,ie,se,Fe,Ye,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye],Array.isArray(We)&&(We=We[0])),We)if($>=0&&$<=A.width-ie&&ae>=0&&ae<=A.height-se){we.bindFramebuffer(X.FRAMEBUFFER,We);let Je=A.textures[Ue],lt=Je.format,yt=Je.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ue);let $e=ed(Je);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.bufferData(X.PIXEL_PACK_BUFFER,Fe.byteLength,X.STREAM_READ),X.readPixels($,ae,ie,se,Ie.convert(lt),Ie.convert(yt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let $t=Z!==null?Xe.get(Z).__webglFramebuffer:null;we.bindFramebuffer(X.FRAMEBUFFER,$t);let Ht=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await vf(X,Ht,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,_t),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Fe),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(_t),X.deleteSync(Ht),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ae=0){let ie=Math.pow(2,-ae),se=Math.floor(A.image.width*ie),Fe=Math.floor(A.image.height*ie),Ye=$!==null?$.x:0,Ue=$!==null?$.y:0;ne.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,ae,0,0,Ye,Ue,se,Fe),we.unbindTexture()},this.copyTextureToTexture=function(A,$,ae=null,ie=null,se=0,Fe=0){let Ye,Ue,We,Je,lt,yt,$e,_t,$t,Ht=A.isCompressedTexture?A.mipmaps[Fe]:A.image;if(ae!==null)Ye=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,We=ae.isBox3?ae.max.z-ae.min.z:1,Je=ae.min.x,lt=ae.min.y,yt=ae.isBox3?ae.min.z:0;else{let vt=Math.pow(2,-se);Ye=Math.floor(Ht.width*vt),Ue=Math.floor(Ht.height*vt),A.isDataArrayTexture?We=Ht.depth:A.isData3DTexture?We=Math.floor(Ht.depth*vt):We=1,Je=0,lt=0,yt=0}ie!==null?($e=ie.x,_t=ie.y,$t=ie.z):($e=0,_t=0,$t=0);let Lt=Ie.convert($.format),pn=Ie.convert($.type),Ze;$.isData3DTexture?(ne.setTexture3D($,0),Ze=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ne.setTexture2DArray($,0),Ze=X.TEXTURE_2D_ARRAY):(ne.setTexture2D($,0),Ze=X.TEXTURE_2D),we.activeTexture(X.TEXTURE0),we.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),we.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),we.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let bn=we.getParameter(X.UNPACK_ROW_LENGTH),bt=we.getParameter(X.UNPACK_IMAGE_HEIGHT),is=we.getParameter(X.UNPACK_SKIP_PIXELS),mn=we.getParameter(X.UNPACK_SKIP_ROWS),Wo=we.getParameter(X.UNPACK_SKIP_IMAGES);we.pixelStorei(X.UNPACK_ROW_LENGTH,Ht.width),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ht.height),we.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),we.pixelStorei(X.UNPACK_SKIP_ROWS,lt),we.pixelStorei(X.UNPACK_SKIP_IMAGES,yt);let Bi=A.isDataArrayTexture||A.isData3DTexture,ss=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let vt=Xe.get(A),un=Xe.get($),Wn=Xe.get(vt.__renderTarget),Gt=Xe.get(un.__renderTarget);we.bindFramebuffer(X.READ_FRAMEBUFFER,Wn.__webglFramebuffer),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let rn=0;rn<We;rn++)Bi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get(A).__webglTexture,se,yt+rn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Xe.get($).__webglTexture,Fe,$t+rn)),X.blitFramebuffer(Je,lt,Je+Ye,lt+Ue,$e,_t,$e+Ye,_t+Ue,X.DEPTH_BUFFER_BIT,X.NEAREST);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(se!==0||A.isRenderTargetTexture||Xe.has(A)){let vt=Xe.get(A),un=Xe.get($);we.bindFramebuffer(X.READ_FRAMEBUFFER,I),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Wn=0;Wn<We;Wn++)Bi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,vt.__webglTexture,se,yt+Wn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,se),ss?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,un.__webglTexture,Fe,$t+Wn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,un.__webglTexture,Fe),se!==0?X.blitFramebuffer(Je,lt,Je+Ye,lt+Ue,$e,_t,$e+Ye,_t+Ue,X.COLOR_BUFFER_BIT,X.NEAREST):ss?X.copyTexSubImage3D(Ze,Fe,$e,_t,$t+Wn,Je,lt,Ye,Ue):X.copyTexSubImage2D(Ze,Fe,$e,_t,Je,lt,Ye,Ue);we.bindFramebuffer(X.READ_FRAMEBUFFER,null),we.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(Ze,Fe,$e,_t,$t,Ye,Ue,We,Lt,pn,Ht.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(Ze,Fe,$e,_t,$t,Ye,Ue,We,Lt,Ht.data):X.texSubImage3D(Ze,Fe,$e,_t,$t,Ye,Ue,We,Lt,pn,Ht):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Fe,$e,_t,Ye,Ue,Lt,pn,Ht.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Fe,$e,_t,Ht.width,Ht.height,Lt,Ht.data):X.texSubImage2D(X.TEXTURE_2D,Fe,$e,_t,Ye,Ue,Lt,pn,Ht);we.pixelStorei(X.UNPACK_ROW_LENGTH,bn),we.pixelStorei(X.UNPACK_IMAGE_HEIGHT,bt),we.pixelStorei(X.UNPACK_SKIP_PIXELS,is),we.pixelStorei(X.UNPACK_SKIP_ROWS,mn),we.pixelStorei(X.UNPACK_SKIP_IMAGES,Wo),Fe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&X.generateMipmap(Ze),we.unbindTexture()},this.initRenderTarget=function(A){Xe.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){W=0,D=0,Z=null,we.reset(),He.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function WE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function XE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function qE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pp),this.state=wt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function YE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=wt.DOLLY;break;case Zn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}break;case Zn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=wt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=wt.PAN}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(uu)}function $E(i){switch(this.state){case wt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case wt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case wt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ZE(i){this.enabled===!1||this.enableZoom===!1||this.state!==wt.NONE||(i.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pp))}function JE(i){this.enabled!==!1&&this._handleKeyDown(i)}function KE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Tn.ROTATE:if(this.enableRotate===!1){this.state=wt.NONE;break}this._handleTouchStartRotate(i),this.state=wt.TOUCH_ROTATE;break;case Tn.PAN:if(this.enablePan===!1){this.state=wt.NONE;break}this._handleTouchStartPan(i),this.state=wt.TOUCH_PAN;break;default:this.state=wt.NONE}break;case 2:switch(this.touches.TWO){case Tn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=wt.TOUCH_DOLLY_PAN;break;case Tn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=wt.TOUCH_DOLLY_ROTATE;break;default:this.state=wt.NONE}break;default:this.state=wt.NONE}this.state!==wt.NONE&&this.dispatchEvent(uu)}function jE(i){switch(this._trackPointer(i),this.state){case wt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case wt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case wt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case wt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=wt.NONE}}function QE(i){this.enabled!==!1&&i.preventDefault()}function eM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var dp,uu,pp,nc,fp,VE,en,Pn,wt,hu,ic,mp=Ui(()=>{Do();dp={type:"change"},uu={type:"start"},pp={type:"end"},nc=new Ri,fp=new Hn,VE=Math.cos(70*Gh.DEG2RAD),en=new O,Pn=2*Math.PI,wt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hu=1e-6,ic=class extends yo{constructor(e,t=null){super(e,t),this.state=wt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zn.ROTATE,MIDDLE:Zn.DOLLY,RIGHT:Zn.PAN},this.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Nn,this._lastTargetPosition=new O,this._quat=new Nn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ar,this._sphericalDelta=new ar,this._scale=1,this._panOffset=new O,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new O,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=XE.bind(this),this._onPointerDown=WE.bind(this),this._onPointerUp=qE.bind(this),this._onContextMenu=QE.bind(this),this._onMouseWheel=ZE.bind(this),this._onKeyDown=JE.bind(this),this._onTouchStart=KE.bind(this),this._onTouchMove=jE.bind(this),this._onMouseDown=YE.bind(this),this._onMouseMove=$E.bind(this),this._interceptControlDown=eM.bind(this),this._interceptControlUp=tM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=wt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dp),this.update(),this.state=wt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===wt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<VE?this.object.lookAt(this.target):(fp.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(fp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hu||this._lastTargetPosition.distanceToSquared(this.target)>hu?(this.dispatchEvent(dp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let r=en.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function At(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function nM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function gp(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Dt.has(n))return Dt.get(n);let s=256,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),a.fillStyle=e,a.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;a.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",a.fillRect(g,y,3,2)}if(a.fillStyle="rgba(72, 68, 62, 0.28)",a.fillRect(0,r-22,s,22),i==="bungalow"){a.strokeStyle="rgba(92, 50, 38, 0.22)",a.lineWidth=1;for(let y=12;y<r-22;y+=14)a.beginPath(),a.moveTo(0,y),a.lineTo(s,y),a.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let p=y*g;if(y===1)a.fillStyle="#4e6c5a",a.fillRect(p+14,r-108,34,86),a.strokeStyle="#33483b",a.lineWidth=2,a.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,_=48;a.fillStyle="#3e5460",a.fillRect(m,M,E,_),a.strokeStyle="#f2eadb",a.lineWidth=3,a.strokeRect(m,M,E,_),a.lineWidth=1.5,a.beginPath(),a.moveTo(m+E/2,M),a.lineTo(m+E/2,M+_),a.moveTo(m,M+_*.45),a.lineTo(m+E,M+_*.45),a.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,_-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){a.strokeStyle="rgba(235, 224, 206, 0.22)",a.lineWidth=1;for(let m=8;m<r-22;m+=10)a.beginPath(),a.moveTo(0,m),a.lineTo(s,m),a.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,p=s/g;for(let m=0;m<f;m++){let M=10+m*y;a.fillStyle="rgba(80, 75, 65, 0.14)",a.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=E*p,w=E===1,b=Math.round(p*.54),x=_+(p-b)/2,v=M+6,C=y*.58;a.fillStyle="#435c69",a.fillRect(x,v,b,C),a.strokeStyle="#efe9dc",a.lineWidth=2.2,a.strokeRect(x,v,b,C),a.beginPath(),a.moveTo(x+b/2,v),a.lineTo(x+b/2,v+C),a.stroke(),w&&(a.fillStyle=nM(e,-18),a.fillRect(x-4,v+C*.55,b+8,y*.34),a.strokeStyle="rgba(50,55,52,0.35)",a.lineWidth=1.5,a.strokeRect(x-4,v+C*.55,b+8,y*.34));let R=(m*17+E*31+t*13)%10;R<6&&(c.fillStyle=R%2===0?"#ffd07d":"#ffba5c",c.fillRect(x+2,v+2,b-4,w?C*.5:C-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;a.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",a.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;a.fillStyle="rgba(70, 68, 62, 0.16)",a.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,_=82;a.fillStyle="#3d5159",a.fillRect(m,M,E,_),a.strokeStyle="#cdd6d6",a.lineWidth=1.5,a.strokeRect(m,M,E,_);for(let w=1;w<3;w++)a.beginPath(),a.moveTo(m+E*w/3,M),a.lineTo(m+E*w/3,M+_),a.stroke();for(let w=1;w<4;w++)a.beginPath(),a.moveTo(m,M+_*w/4),a.lineTo(m+E,M+_*w/4),a.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,_-4)),(y===2||y===3)&&(a.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",a.fillRect(p+6,r-96,g-8,96),a.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",a.lineWidth=2,a.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){a.fillStyle="#8b3e36",a.fillRect(0,r-28,s,28),a.fillStyle="#c83b2c",a.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,p=s/g;for(let m=0;m<f;m++){let M=14+m*y;for(let E=0;E<g;E++){let _=E*p+6,w=M+10,b=p-12,x=y*.64;a.fillStyle="#475c66",a.fillRect(_,w,b,x),a.strokeStyle="#8e322b",a.lineWidth=2.5,a.strokeRect(_,w,b,x),a.lineWidth=1.4,a.beginPath(),a.moveTo(_+b/2,w),a.lineTo(_+b/2,w+x),a.moveTo(_,w+x*.36),a.lineTo(_+b,w+x*.36),a.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(_+2,w+2,b-4,x-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,p=s/g;a.fillStyle=i==="school"?"#b8533b":"#6b7576",a.fillRect(0,0,s,12);for(let m=0;m<f;m++){let M=16+m*y;a.fillStyle="rgba(80, 75, 65, 0.12)",a.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=Math.round(p*.52),w=E*p+(p-_)/2,b=M+6,x=y*.64;a.fillStyle="#3f5a69",a.fillRect(w,b,_,x),a.strokeStyle="#f5f0e6",a.lineWidth=2.4,a.strokeRect(w,b,_,x),a.lineWidth=1.6,a.beginPath(),a.moveTo(w+_/2,b),a.lineTo(w+_/2,b+x),a.moveTo(w,b+x*.35),a.lineTo(w+_,b+x*.35),a.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(w+2,b+2,_-4,x-4))}}}let h=new Tt(o);h.wrapS=si,h.wrapT=An,h.colorSpace=ft,h.anisotropy=4;let d=new Tt(l);d.wrapS=si,d.wrapT=An;let u={map:h,emissiveMap:d};return Dt.set(n,u),u}function du(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Dt.has(t))return Dt.get(t);let n=(m,M)=>{let E=At(m,M),_=E.getContext("2d");_.fillStyle=i,_.fillRect(0,0,m,M),_.strokeStyle="rgba(92, 50, 38, 0.22)",_.lineWidth=1;for(let w=12;w<M-18;w+=12)_.beginPath(),_.moveTo(0,w),_.lineTo(m,w),_.stroke();return _.fillStyle="#e8e0cf",_.fillRect(0,0,m,10),_.fillStyle="rgba(72, 68, 62, 0.34)",_.fillRect(0,M-18,m,18),{c:E,ctx:_}},s=(m,M,E,_,w,b)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,_+b,w+8,6),m.fillStyle="#38515e",m.fillRect(E,_,w,b),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,_,w,b),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+w/2,_),m.lineTo(E+w/2,_+b),m.moveTo(E,_+b*.36),m.lineTo(E+w,_+b*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,_+3,w-6,b-6))},r=(m,M,E,_,w,b)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,_-4,w+8,b+4),m.fillStyle="#3f6350",m.fillRect(E,_,w,b),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,_,w,b),m.fillStyle="#3a5360",m.fillRect(E+8,_+8,w-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,_+8,w-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,_+9,w-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+w-10,_+b*.54,5,9)},o=256,a=144,{c:l,ctx:c}=n(o,a),h=At(o,a),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,o,a),e==="one_door_one_window"?(r(c,d,34,34,62,a-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,o-22-54,42,54,52),r(c,d,104,38,48,a-18-38));let{c:u}=n(o,a),f=new Tt(l);f.colorSpace=ft;let g=new Tt(h);g.colorSpace=ft;let y=new Tt(u);y.colorSpace=ft;let p={frontMap:f,frontEmissive:g,sideMap:y};return Dt.set(t,p),p}function xp(i="#a54f40"){let e=`exact_school|${i}`;if(Dt.has(e))return Dt.get(e);let t=(D,Z,N)=>{D.fillStyle=i,D.fillRect(0,0,Z,N);let B=8,q=18;D.strokeStyle="rgba(235, 224, 206, 0.24)",D.lineWidth=1;for(let J=0;J<N;J+=B){D.beginPath(),D.moveTo(0,J),D.lineTo(Z,J),D.stroke();let Ee=J/B%2*(q/2);for(let G=Ee;G<Z;G+=q)(G*13+J*7)%11===0?(D.fillStyle="rgba(70, 26, 18, 0.14)",D.fillRect(G+1,J+1,q-2,B-2)):(G*17+J*5)%13===0&&(D.fillStyle="rgba(215, 130, 102, 0.12)",D.fillRect(G+1,J+1,q-2,B-2)),D.beginPath(),D.moveTo(G,J),D.lineTo(G,J+B),D.stroke()}D.fillStyle="rgba(55, 20, 16, 0.28)",D.fillRect(0,0,Z,10),D.fillStyle="rgba(82, 34, 28, 0.36)",D.fillRect(0,N-16,Z,16)},n=(D,Z,N,B,q,J,Ee=!0)=>{D.fillStyle="#d6cfc2",D.fillRect(N-2,B+J,q+4,4),D.fillStyle="#384c57",D.fillRect(N,B,q,J),D.strokeStyle="#7c251d",D.lineWidth=2.6,D.strokeRect(N,B,q,J),D.strokeStyle="#923026",D.lineWidth=1.4;for(let G=1;G<3;G++)D.beginPath(),D.moveTo(N+q*G/3,B),D.lineTo(N+q*G/3,B+J),D.stroke();for(let G=1;G<4;G++)D.beginPath(),D.moveTo(N,B+J*G/4),D.lineTo(N+q,B+J*G/4),D.stroke();Ee&&Z&&(Z.fillStyle="#ffd985",Z.fillRect(N+3,B+3,q-6,J-6))},s=1024,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(a,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(D=>{let Z=h+D*u-5;a.fillStyle="rgba(220, 198, 178, 0.32)",a.fillRect(Z,10,10,r-26),a.strokeStyle="rgba(72, 28, 20, 0.25)",a.lineWidth=1,a.strokeRect(Z,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},_={11:"严",12:"肃",13:"活",14:"泼"};for(let D=0;D<16;D++){let Z=h+(D+.5)*u,N=Z-f/2;if(n(a,c,N,p,f,g,D%3!==1),D===7){let q=u*1.66,J=104,Ee=h+7*u+(u*2-q)/2,G=r-J-4;a.fillStyle="#2d3538",a.fillRect(Ee,G,q,J),a.strokeStyle="#6d2b22",a.lineWidth=3,a.strokeRect(Ee,G,q,J),a.strokeStyle="#8b999e",a.lineWidth=2,a.beginPath(),a.moveTo(Ee+q/2,G),a.lineTo(Ee+q/2,G+J),a.moveTo(Ee,G+28),a.lineTo(Ee+q,G+28),a.stroke(),c.fillStyle="#ffe5a3",c.fillRect(Ee+8,G+8,q-16,J-18)}else D!==8&&n(a,c,N,m,f,y,D%2===0);let B=E[D]||_[D]||null;if(B){let Ee=Z-21,G=100;a.fillStyle="#f8f4ea",a.fillRect(Ee,G,42,42),a.strokeStyle="rgba(130, 118, 102, 0.65)",a.lineWidth=1.6,a.strokeRect(Ee,G,42,42),a.fillStyle="#c82b23",a.font='bold 30px "Microsoft YaHei", "SimHei", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(B,Z,G+42/2+1)}}let w=At(s,r),b=w.getContext("2d");t(b,s,r);for(let D=0;D<16;D++){let N=h+(D+.5)*u-f/2;n(b,null,N,p,f,g,!1),n(b,null,N,m,f,y,!1)}let x=At(256,256),v=x.getContext("2d"),C=At(256,256),R=C.getContext("2d");R.fillStyle="#000000",R.fillRect(0,0,256,256),t(v,256,256),n(v,R,96,24,64,72,!0),n(v,R,96,148,64,76,!0);let L=At(512,256),H=L.getContext("2d"),V=At(512,256),I=V.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(H,512,256);for(let D=0;D<5;D++){let Z=32+D*94;if(n(H,I,Z,24,54,72,D%2===0),D===2){let N=Z-6,B=66,q=104,J=256-q-4;H.fillStyle="#ebe4d6",H.fillRect(N-5,J-5,B+10,q+5),H.fillStyle="#335947",H.fillRect(N,J,B,q),H.strokeStyle="#1f362b",H.lineWidth=3,H.strokeRect(N,J,B,q),H.fillStyle="#2d434e",H.fillRect(N+5,J+5,B-10,20),H.fillRect(N+6,J+30,B/2-9,40),H.fillRect(N+B/2+3,J+30,B/2-9,40),H.strokeStyle="#ece5d6",H.lineWidth=1.8,H.strokeRect(N+5,J+5,B-10,20),H.strokeRect(N+6,J+30,B/2-9,40),H.strokeRect(N+B/2+3,J+30,B/2-9,40),H.strokeStyle="#1c2f26",H.lineWidth=2.4,H.beginPath(),H.moveTo(N+B/2,J+27),H.lineTo(N+B/2,J+q),H.stroke(),H.fillStyle="#e6d8b5",H.fillRect(N+B/2-7,J+64,4,12),H.fillRect(N+B/2+3,J+64,4,12),I.fillStyle="#ffd984",I.fillRect(N+6,J+6,B-12,18),I.fillRect(N+7,J+31,B/2-11,38),I.fillRect(N+B/2+4,J+31,B/2-11,38)}else n(H,I,Z,148,54,76,D%2===1)}let F=(D,Z=!0)=>{let N=new Tt(D);return Z&&(N.colorSpace=ft),N.anisotropy=4,N},W={mainFront:F(o,!0),mainEmissive:F(l,!1),mainBack:F(w,!0),wingFront:F(x,!0),wingFrontEmissive:F(C,!1),wingWest:F(L,!0),wingWestEmissive:F(V,!1)};return Dt.set(e,W),W}function yp(){if(Dt.has("red_brick_fence"))return Dt.get("red_brick_fence");let i=256,e=128,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let a=12;a<e-14;a+=s){n.beginPath(),n.moveTo(0,a),n.lineTo(i,a),n.stroke();let l=Math.floor(a/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,a+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,a+1,r-2,s-2)),n.beginPath(),n.moveTo(h,a),n.lineTo(h,a+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let o=new Tt(t);return o.wrapS=si,o.wrapT=An,o.colorSpace=ft,o.anisotropy=4,Dt.set("red_brick_fence",o),o}function _p(i="#a6493b"){let e=`auditorium|${i}`;if(Dt.has(e))return Dt.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let _=0;_<m;_+=M){y.beginPath(),y.moveTo(0,_),y.lineTo(p,_),y.stroke();let w=_/M%2*(E/2);for(let b=w;b<p;b+=E)(b*11+_*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(b+1,_+1,E-2,M-2)),y.beginPath(),y.moveTo(b,_),y.lineTo(b,_+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=At(512,256),s=n.getContext("2d"),r=At(512,256),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,512,256),t(s,512,256);let a=6,l=512/a;for(let y=0;y<a;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,_=136,w=E/2,b=x=>{x.beginPath(),x.arc(m+w,M+w,w,Math.PI,0,!1),x.lineTo(m+E,M+_),x.lineTo(m,M+_),x.closePath()};s.fillStyle="#32444f",b(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+w,M),s.lineTo(m+w,M+_);for(let x=1;x<=3;x++)s.moveTo(m,M+w+(_-w)*x/4),s.lineTo(m+E,M+w+(_-w)*x/4);s.stroke(),o.fillStyle="#ffd57a",b(o),o.fill()}let c=At(512,256),h=c.getContext("2d"),d=At(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,p=!0)=>{let m=new Tt(y);return p&&(m.colorSpace=ft),m.anisotropy=4,m},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Dt.set(e,g),g}function Ep(){if(Dt.has("red_brick_tower"))return Dt.get("red_brick_tower");let i=256,e=256,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let o=n.createLinearGradient(0,0,0,34);o.addColorStop(0,"rgba(42, 24, 18, 0.32)"),o.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=o,n.fillRect(0,0,i,34);let a=new Tt(t);return a.wrapS=si,a.wrapT=si,a.colorSpace=ft,a.anisotropy=4,Dt.set("red_brick_tower",a),a}function Mp(i="#c9866b"){let e=`old_shop|${i}`;if(Dt.has(e))return Dt.get(e);let t=512,n=256,s=At(t,n),r=s.getContext("2d"),o=At(t,n),a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),a.fillStyle="#ffe091",a.fillRect(y+7,p+10,m/2-11,M*.52),a.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),a.fillStyle="#ffd982",a.fillRect(y+3,p+3,m-6,M-6)}}let h=new Tt(s);h.colorSpace=ft,h.anisotropy=4;let d=new Tt(o),u={map:h,emissiveMap:d};return Dt.set(e,u),u}function vp(){let i=At(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,o=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,o),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,o),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+o),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let a=new Tt(i);return a.colorSpace=ft,a.anisotropy=4,a}function bp(){let t=At(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let o=0;o<1400;o++){let a=o*113%724,l=o*67%476;n.fillStyle=o%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(a,l,4,3)}let s=(o,a,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(o,a,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(o,a,l,c);let h=o+l/2,d=a+c/2;n.beginPath(),n.moveTo(o,d),n.lineTo(o+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,a,u,f),n.beginPath(),n.arc(h,a+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,a+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,a+c-f,u,f),n.beginPath(),n.arc(h,a+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,a+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Tt(t);return r.colorSpace=ft,r.anisotropy=4,r}function wp(){let i=At(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,o=22+n%34;e.fillStyle=`rgba(${o},${o},${o+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Tt(i);return t.colorSpace=ft,t}function xs(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(pr.has(n))return pr.get(n);let s=At(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let o=new Tt(s);return o.colorSpace=ft,pr.set(n,o),o}function iM(i="2004 记忆档案",e="2004.08"){let t=At(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let o=40+r*48;n.lineTo(o+36,175),n.lineTo(o+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let o=0;o<6;o++)n.fillRect(334+o*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Sp(i,e,t,n){let s=At(512,360),r=s.getContext("2d"),o=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,_=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(_=h.width/p,M=(h.height-_)/2),r.drawImage(h,m,M,E,_,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},a=new Tt(s);a.colorSpace=ft;let l=i||iM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{o(c),a.needsUpdate=!0,n&&n(a)},c.src=l,a}function Tp(i="main"){let e=`shaolin_poster|${i}`;if(Dt.has(e))return Dt.get(e);let t=384,n=272,s=At(t,n),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#a82218"),o.addColorStop(.42,"#dc5b28"),o.addColorStop(.75,"#f2b84b"),o.addColorStop(1,"#4b251a"),r.fillStyle=o,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let a=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(a,162,108,64),r.beginPath(),r.moveTo(a-18,164),r.lineTo(a+54,132),r.lineTo(a+126,164),r.closePath(),r.fill(),r.fillRect(a+96,112,18,105),r.beginPath(),r.moveTo(a+90,114),r.lineTo(a+105,92),r.lineTo(a+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Tt(s);return h.colorSpace=ft,h.anisotropy=4,Dt.set(e,h),h}function Rp(){let i="auditorium_ticket_window";if(Dt.has(i))return Dt.get(i);let e=256,t=192,n=At(e,t),s=n.getContext("2d"),r=At(e,t),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let a=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(a,l,c,h),o.fillStyle="#ffd982",o.fillRect(a+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(a,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=a+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(a,l+h-42),s.lineTo(a+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Tt(n);u.colorSpace=ft;let f=new Tt(r);f.colorSpace=ft;let g={map:u,emissiveMap:f};return Dt.set(i,g),g}function Ap(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(pr.has(n))return pr.get(n);let s=128,r=560,o=At(s,r),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,s,r),a.strokeStyle="#9c2c22",a.lineWidth=6,a.strokeRect(5,5,s-10,r-10),a.strokeStyle="#d4c8b4",a.lineWidth=2,a.strokeRect(12,12,s-24,r-24),a.fillStyle="#756f66",[22,r-22].forEach(y=>{a.beginPath(),a.arc(s/2,y,4.5,0,Math.PI*2),a.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));a.fillStyle=t,a.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,a.textAlign="center",a.textBaseline="middle",l.forEach((y,p)=>{a.fillText(y,s/2,c+u*(p+.5))});let g=new Tt(o);return g.colorSpace=ft,g.anisotropy=4,pr.set(n,g),g}var Dt,pr,fu=Ui(()=>{Do();Dt=new Map,pr=new Map});function pu(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],o=0,a=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=o;for(let E=0;E<4;E++){let _=o*3;t[_]=h+m.c[E][0]*f,t[_+1]=d+m.c[E][1]*g,t[_+2]=u+m.c[E][2]*y,n[_]=m.n[0],n[_+1]=m.n[1],n[_+2]=m.n[2],o++}s[a++]=M,s[a++]=M+1,s[a++]=M+2,s[a++]=M,s[a++]=M+2,s[a++]=M+3}}let l=new Vt;return l.setAttribute("position",new an(t,3)),l.setAttribute("normal",new an(n,3)),l.setIndex(new an(s,1)),l}function Ke(i){let e=new Jr(i.geometry,28),t=new er(e,sM);return i.add(t),t}function ke(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function sc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function Cp(i,e,t){let n=new Oe;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let o=i.w,a=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",C=du(i.wallColor||"#c98468",x),R=new U({map:C.frontMap,emissive:new Qe(16763248),emissiveMap:C.frontEmissive,emissiveIntensity:0}),L=new U({map:C.sideMap}),H=new U({color:i.roofColor||"#8d5b49"}),V=new U({color:15130576});t.litMaterials.push(R);let I=new T(new te(o,l,a),[L,L,H,L,R,L]);I.position.y=l/2,I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let F=new T(new te(o+.5,.42,a+.5),H);F.position.y=l+.21,F.castShadow=!0,Ke(F),n.add(F);let W=v?-o*.24:0,D=v?Math.min(1.65,o*.42):Math.min(2.6,o*.36),Z=new T(new te(D,.16,.95),V);Z.position.set(W,Math.min(2.65,l*.76),a/2+.47),Z.castShadow=!0,Ke(Z),n.add(Z);let N=new T(new te(D-.1,.22,.8),V);if(N.position.set(W,.11,a/2+.4),N.receiveShadow=!0,n.add(N),i.signText){let q=xs(i.signText,"#355c4a","#faf3e1"),J=new T(new It(Math.min(2.8,o*.68),.56),new Ft({map:q,side:qt}));J.position.set(0,l+.18,a/2+.3),n.add(J)}let B=new T(new te(o-.2,.24,a-.2),new U({color:16054267}));return B.position.y=l+.46,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="old_shop"){let x=Mp(i.wallColor||"#c9866b"),v=new U({map:x.map,emissive:new Qe(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),C=new U({color:i.wallColor||"#c9866b"}),R=new U({color:i.roofColor||"#8d5b49"}),L=new U({color:"#e6ded0"});t.litMaterials.push(v);let H=new T(new te(o,l,a),[C,C,R,C,v,C]);H.position.y=l/2,H.castShadow=!0,H.receiveShadow=!0,Ke(H),n.add(H);let V=new T(new te(o+.4,.9,.45),L);V.position.set(0,l+.45,a/2-.15),Ke(V),n.add(V);let I=Math.min(2,a*.26),F=new _n;F.moveTo(-a/2-.3,0),F.lineTo(0,I),F.lineTo(a/2+.3,0),F.closePath();let W=new Fn(F,{depth:o+.5,bevelEnabled:!1});W.translate(0,0,-(o+.5)/2),W.rotateY(Math.PI/2);let D=new T(W,R);D.position.y=l,D.castShadow=!0,Ke(D),n.add(D);let Z=new T(new te(o-1.2,.22,1.5),new U({color:"#b44332"}));Z.position.set(0,3.65,a/2+.72),Z.rotation.x=.16,Z.castShadow=!0,n.add(Z);let N=new T(new te(o+.6,.4,1.4),new U({color:"#d4ccbc"}));N.position.set(0,.2,a/2+.7),N.receiveShadow=!0,n.add(N);let B=D.clone();return B.material=new U({color:16054267}),B.position.y=l+.14,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="auditorium"){let x=_p(i.wallColor||"#a6493b"),v=new U({color:i.wallColor||"#a6493b"}),C=new U({color:i.roofColor||"#c54330"}),R=new U({color:"#ece4d2"}),L=new U({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),H=new U({map:x.sideMap,emissive:new Qe(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),V=new U({map:x.frontMap,emissive:new Qe(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(H,V);let I=new T(new te(o,l,a),[H,H,C,v,V,H]);I.position.set(0,l/2,0),I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let F=Math.min(5.6,Math.max(3.6,a*.24)),W=new _n;W.moveTo(-a/2-1,0),W.lineTo(0,F),W.lineTo(a/2+1,0),W.closePath();let D=new Fn(W,{depth:o+1.6,bevelEnabled:!1});D.translate(0,0,-(o+1.6)/2),D.rotateY(Math.PI/2);let Z=new T(D,C);Z.position.y=l,Z.castShadow=!0,Z.receiveShadow=!0,Ke(Z),n.add(Z);let N=new T(new te(o+1.8,.45,.65),R);N.position.set(0,l+F+.1,0),n.add(N);let B=Math.min(o*.62,19),q=4.6,J=l*.84;for(let j=0;j<3;j++){let ye=new T(new te(B+2.6-j*.7,.35,q+2.2-j*.65),R);ye.position.set(0,.175+j*.34,a/2+q/2+.3-j*.15),ye.receiveShadow=!0,n.add(ye)}[-.42,-.16,.16,.42].forEach(j=>{let ye=B*j,_e=new T(new te(.95,J-1,.95),R);_e.position.set(ye,(J-1)/2+.9,a/2+q-.5),_e.castShadow=!0,Ke(_e),n.add(_e)});let G=new T(new te(B+1.4,1.45,q+.6),v);G.position.set(0,J+.45,a/2+q/2),G.castShadow=!0,Ke(G),n.add(G);let oe=3.2,ge=new _n;ge.moveTo(-B/2-.9,0),ge.lineTo(0,oe),ge.lineTo(B/2+.9,0),ge.closePath();let Se=new Fn(ge,{depth:q+.8,bevelEnabled:!1});Se.translate(0,0,-(q+.8)/2);let Me=new T(Se,C);Me.position.set(0,J+1.15,a/2+q/2),Me.castShadow=!0,Ke(Me),n.add(Me);let Ae=new _n;for(let j=0;j<10;j++){let ye=j*Math.PI/5-Math.PI/2,_e=j%2===0?1.15:.48,ce=Math.cos(ye)*_e,fe=-Math.sin(ye)*_e;j===0?Ae.moveTo(ce,fe):Ae.lineTo(ce,fe)}Ae.closePath();let qe=new T(new Fn(Ae,{depth:.25,bevelEnabled:!1}),L);qe.position.set(0,J+2.45,a/2+q+.42),n.add(qe);let Le=i.signText||"职工大礼堂",ve=xs(Le,"#a82b1e","#ffefbf"),Re=new T(new It(Math.min(B-.8,14),1.35),new Ft({map:ve}));Re.position.set(0,J+.45,a/2+q+.34),n.add(Re);let re=(o-B)/2,ee=Math.min(7.2,Math.max(4.6,re*.72)),Q=ee*(272/384),k=new U({color:6039068}),Y=new U({color:3885126});[{x:-(B/2+re/2),variant:"main"},{x:+(B/2+re/2),variant:"schedule"}].forEach(({x:j,variant:ye})=>{let _e=new Oe;_e.position.set(j,3.85,a/2+.14);let ce=new T(new te(ee+.55,Q+.55,.24),k);ce.castShadow=!0,Ke(ce),_e.add(ce);let fe=Tp(ye),De=new U({map:fe,emissive:new Qe(16768928),emissiveMap:fe,emissiveIntensity:0});t.litMaterials.push(De);let z=new T(new It(ee,Q),De);z.position.z=.14,_e.add(z);let me=new T(new te(ee+.9,.16,.72),Y);me.position.set(0,Q/2+.34,.3),me.rotation.x=.16,me.castShadow=!0,_e.add(me),n.add(_e)});let he=new Oe;he.position.set(o/2,0,Math.min(a*.22,3.6)),he.rotation.y=Math.PI/2;let le=Rp(),be=new U({map:le.map,emissive:new Qe(16764784),emissiveMap:le.emissiveMap,emissiveIntensity:0});t.litMaterials.push(be);let Ce=new T(new te(3.6,2.55,.28),R);Ce.position.set(0,2.35,.12),Ce.castShadow=!0,Ke(Ce);let Be=new T(new It(3.25,2.2),be);Be.position.set(0,2.35,.28),he.add(Ce,Be);let X=new T(new te(3.9,.22,.72),R);X.position.set(0,1.15,.38),X.castShadow=!0,Ke(X);let it=new T(new te(3.5,1.05,.32),new U({color:12366754}));it.position.set(0,.525,.16),he.add(X,it);let Ve=xs("售票处 · 少林寺","#b82e20","#fff5d8"),et=new T(new It(3.8,.78),new Ft({map:Ve,side:qt}));et.position.set(0,4.18,.24),he.add(et);let we=new T(new te(4.5,.18,1.85),C);we.position.set(0,3.72,.96),we.rotation.x=.18,we.castShadow=!0,Ke(we),he.add(we);let xt=new T(new te(10.5,.14,2.7),new U({color:13946303}));xt.position.set(-2.6,.07,1.35),xt.receiveShadow=!0,he.add(xt);let Xe=new U({color:3498316}),ne=8.4,P=-7.2,S=new T(new pe(.045,.045,ne,6),Xe);S.rotation.z=Math.PI/2,S.position.set(P+ne/2,1.02,2.38);let K=S.clone();K.position.y=.56,he.add(S,K);for(let j=0;j<=4;j++){let ye=new T(new pe(.055,.055,1.08,6),Xe);ye.position.set(P+ne*j/4,.54,2.38),ye.castShadow=!0,he.add(ye)}n.add(he);let ue=Z.clone();if(ue.material=new U({color:16120060}),ue.scale.set(.99,1.03,.99),ue.position.y=l+.2,ue.visible=!1,n.add(ue),t.snowMeshes.push(ue),i.memory&&i.memory.showBillboard){let j=mu(i);j.position.set(o*.45,0,a/2+6.5),n.add(j),t.billboards.push(j)}return n}if(c==="school"){let x=xp(i.wallColor||"#a54f40"),v=new U({color:i.wallColor||"#a54f40"}),C=new U({color:"#8f2d25"}),R=new U({color:"#8d8881"}),L=new U({map:x.mainFront,emissive:new Qe(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),H=new U({map:x.mainBack}),V=new U({map:x.wingFront,emissive:new Qe(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),I=new U({map:x.wingWest,emissive:new Qe(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(L,V,I);let F=Math.max(6.5,o*.13),W=o-F*2,D=3.2,Z=a+D,N=new T(new te(W,l,a),[v,v,R,v,L,H]);N.position.set(0,l/2,0),N.castShadow=!0,N.receiveShadow=!0,Ke(N),n.add(N);let B=new T(new te(W+.8,.48,a+.9),C);B.position.set(0,l+.24,.05),Ke(B),n.add(B);let q=new T(new te(W-.6,.16,a-.6),R);q.position.set(0,l+.45,.05),n.add(q);let J=new T(new te(F,l+.35,Z),[v,I,R,v,V,v]);J.position.set(-W/2-F/2,(l+.35)/2,D/2),J.castShadow=!0,J.receiveShadow=!0,Ke(J),n.add(J);let Ee=new T(new te(F+.7,.48,Z+.9),C);Ee.position.set(J.position.x,l+.59,D/2),Ke(Ee),n.add(Ee);let G=new T(new te(F-.6,.16,Z-.6),R);G.position.set(J.position.x,l+.8,D/2),n.add(G);let oe=new T(new te(F,l+.35,Z),[I,v,R,v,V,v]);oe.position.set(W/2+F/2,(l+.35)/2,D/2),oe.castShadow=!0,oe.receiveShadow=!0,Ke(oe),n.add(oe);let ge=new T(new te(F+.7,.48,Z+.9),C);ge.position.set(oe.position.x,l+.59,D/2),Ke(ge),n.add(ge);let Se=new T(new te(F-.6,.16,Z-.6),R);Se.position.set(oe.position.x,l+.8,D/2),n.add(Se);let Me=new U({color:14209216});[-1,1].forEach(le=>{let be=new Oe;be.position.set(le*(o/2),0,D/2),be.rotation.y=le>0?Math.PI/2:-Math.PI/2;let Ce=new T(new te(3.2,.24,1.35),C);Ce.position.set(0,3.45,.66),Ce.castShadow=!0,Ke(Ce),be.add(Ce);let Be=new T(new te(3.3,.2,1.45),Me);Be.position.set(0,.1,.72),Be.receiveShadow=!0;let X=new T(new te(2.8,.18,.95),Me);X.position.set(0,.28,.48),X.receiveShadow=!0,be.add(Be,X),n.add(be)});let Ae=new T(new te(5.6,.35,2),C);Ae.position.set(0,3.8,a/2+1),Ae.castShadow=!0,n.add(Ae);let qe=new T(new te(o+1.6,.65,3.2),new U({color:10504765}));qe.position.set(0,.32,a/2+1.6),qe.receiveShadow=!0,n.add(qe);let Le=new T(new te(11.5,.9,3.6),new U({color:9518129}));Le.position.set(1.5,.45,a/2+3.4),Le.receiveShadow=!0,Ke(Le),n.add(Le);let ve=new U({color:13357266}),Re=new T(new pe(.1,.12,1.3,6),new U({color:5593694}));Re.position.set(0,l+1.15,a/2-.8);let re=new T(new Kt(.42,.95,8),ve);re.position.set(-.42,l+1.65,a/2-.5),re.rotation.z=Math.PI/2.6;let ee=re.clone();ee.position.x=.42,ee.rotation.z=-Math.PI/2.6,n.add(Re,re,ee);let Q=new U({color:16185595}),k=new T(new te(W-.4,.3,a-.4),Q);k.position.set(0,l+.68,0),k.visible=!1;let Y=new T(new te(F-.4,.3,Z-.4),Q);Y.position.set(J.position.x,l+1,D/2),Y.visible=!1;let he=Y.clone();if(he.position.x=oe.position.x,n.add(k,Y,he),t.snowMeshes.push(k,Y,he),i.memory&&i.memory.showBillboard){let le=mu(i);le.position.set(-o*.58,0,a/2+6.5),n.add(le),t.billboards.push(le)}return n}let{map:h,emissiveMap:d}=gp(c,i.wallColor,i.floors||1),u=h.clone();u.needsUpdate=!0,u.repeat.set(Math.max(1,Math.round(o/14)),1);let f=d.clone();f.needsUpdate=!0,f.repeat.set(Math.max(1,Math.round(o/14)),1);let g=h.clone();g.needsUpdate=!0,g.repeat.set(Math.max(1,Math.round(a/14)),1);let y=d.clone();y.needsUpdate=!0,y.repeat.set(Math.max(1,Math.round(a/14)),1);let p=new U({map:u,emissive:new Qe(16758876),emissiveMap:f,emissiveIntensity:0}),m=new U({map:g,emissive:new Qe(16758876),emissiveMap:y,emissiveIntensity:0}),M=new U({color:i.wallColor||"#dfd5c3"}),E=new U({color:i.roofColor||"#7d8f8e"});t.litMaterials.push(p,m);let _=new te(o,l,a),w=new T(_,[m,m,E,M,p,p]);w.position.y=l/2,w.castShadow=!0,w.receiveShadow=!0,Ke(w),n.add(w);let b=(x,v,C=0)=>{let R=new U({color:16185595}),L=new T(x,R);return L.position.y=v,L.rotation.x=C,L.visible=!1,n.add(L),t.snowMeshes.push(L),L};if(c==="apt_red"){let x=Math.min(4.2,a*.24),v=new _n;v.moveTo(-a/2-.6,0),v.lineTo(0,x),v.lineTo(a/2+.6,0),v.closePath();let C=new Fn(v,{depth:o+1,bevelEnabled:!1});C.translate(0,0,-(o+1)/2),C.rotateY(Math.PI/2);let R=new T(C,E);R.position.y=l,R.castShadow=!0,R.receiveShadow=!0,Ke(R),n.add(R);let L=R.clone();L.material=new U({color:16120060}),L.scale.set(.99,1.03,.99),L.position.y=l+.18,L.visible=!1,n.add(L),t.snowMeshes.push(L)}else if(c==="school"){let x=new T(new te(o+.6,.95,a+.6),new U({color:15921129}));x.position.y=l+.48,Ke(x),n.add(x);let v=new T(new te(o+1.2,.9,2.2),new U({color:10046015}));v.position.set(0,.45,a/2+1.1),n.add(v),b(new te(o-.4,.35,a-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,a*.22),v=new _n;v.moveTo(-a/2-.3,0),v.lineTo(0,x),v.lineTo(a/2+.3,0),v.closePath();let C=new Fn(v,{depth:o+.5,bevelEnabled:!1});C.translate(0,0,-(o+.5)/2),C.rotateY(Math.PI/2);let R=new T(C,E);R.position.y=l,R.castShadow=!0,Ke(R),n.add(R);let L=new U({color:9261635}),H=Math.max(1,Math.min(3,Math.floor(o/14)));for(let I=0;I<H;I++){let F=-o*.35+(H===1?o*.35:o*.7*I/(H-1)),W=new T(new te(.65,1.5,.65),L);W.position.set(F,l+x*.75,-a*.15),n.add(W)}if(!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let D=a/2,Z=a/2+2.2,N=o>=26?5:o>=14?3:1,B=o/N,q=[],J=[],Ee=[];for(let qe=0;qe<=N;qe++){let Le=-o/2+qe*B;q.push({x:Le,y:1.8/2,z:D+2.2/2,w:.28,h:1.8,d:2.2+.28}),J.push({x:Le,y:1.8+.04,z:D+2.2/2,w:.28+.08,h:.08,d:2.2+.28+.08})}let G=Math.min(2.15,B*.36),oe=1.74;for(let qe=0;qe<N;qe++){let Le=-o/2+qe*B,ve=Le+B,Re=(Le+ve)/2,re=Re-G/2,ee=Re+G/2,Q=re-Le;Q>.15&&(q.push({x:(Le+re)/2,y:1.8/2,z:Z,w:Q,h:1.8,d:.28}),J.push({x:(Le+re)/2,y:1.8+.04,z:Z,w:Q+.06,h:.08,d:.28+.08}));let k=ve-ee;k>.15&&(q.push({x:(ee+ve)/2,y:1.8/2,z:Z,w:k,h:1.8,d:.28}),J.push({x:(ee+ve)/2,y:1.8+.04,z:Z,w:k+.06,h:.08,d:.28+.08})),q.push({x:re,y:(1.8+.14)/2,z:Z,w:.38,h:1.8+.14,d:.4},{x:ee,y:(1.8+.14)/2,z:Z,w:.38,h:1.8+.14,d:.4}),J.push({x:Re,y:1.8+.16,z:Z,w:G+.62,h:.14,d:.48});let Y=(G-.12)/2;Ee.push({x:Re-Y/2-.03,y:oe/2,z:Z,w:Y,h:oe,d:.12},{x:Re+Y/2+.03,y:oe/2,z:Z,w:Y,h:oe,d:.12})}let ge=new T(pu(q),rM);ge.castShadow=!0,ge.receiveShadow=!0;let Se=new T(pu(J),oM);Se.receiveShadow=!0;let Me=new T(pu(Ee),aM);Me.castShadow=!0;let Ae=new T(new te(o,.08,2.2),lM);Ae.position.set(0,.04,D+2.2/2),Ae.receiveShadow=!0,n.add(Ae,ge,Se,Me)}let V=R.clone();V.material=new U({color:16054267}),V.position.y=l+.12,V.visible=!1,n.add(V),t.snowMeshes.push(V)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(a/15))),v=a/x,C=Math.min(4.2,v*.28),R=new U({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(R);for(let L=0;L<x;L++){let H=-a/2+v*(L+.5),V=new _n;V.moveTo(-v/2,0),V.lineTo(-v/2+v*.18,C),V.lineTo(v/2,0),V.closePath();let I=new Fn(V,{depth:o-.6,bevelEnabled:!1});I.translate(0,0,-(o-.6)/2),I.rotateY(Math.PI/2);let F=new T(I,E);F.position.set(0,l,H),F.castShadow=!0,Ke(F),n.add(F);let W=new T(new te(o-2.4,C*.72,.25),R);W.position.set(0,l+C*.45,H-v*.36),W.rotation.x=-.25,n.add(W);let D=F.clone();D.material=new U({color:15988731}),D.position.y=l+.15,D.visible=!1,n.add(D),t.snowMeshes.push(D)}}else if(c==="apt_grey"){let x=new T(new te(o+.5,.9,a+.5),M);x.position.y=l+.45,Ke(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(o/18)));for(let C=0;C<v;C++){let R=-o*.34+o*.68*C/(v-1),L=new T(new te(4.2,2.5,4.4),M);L.position.set(R,l+1.25,-a*.12),L.castShadow=!0,Ke(L),n.add(L)}b(new te(o-.4,.35,a-.4),l+.85)}else if(c==="office_building"){let x=new T(new te(o+.8,1.1,a+.8),M);x.position.y=l+.55,Ke(x),n.add(x),b(new te(o-.4,.35,a-.4),l+.95)}else if(c==="boiler_house"){let x=new T(new te(o+.6,1.4,a+.6),E);x.position.y=l+.7,Ke(x),n.add(x);let v=new T(new te(22,2.6,3.2),new U({color:5659746}));v.position.set(o/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,Ke(v),n.add(v),b(new te(o-.5,.35,a-.5),l+1.45)}else{let x=new T(new te(o+.5,.8,a+.5),E);x.position.y=l+.4,Ke(x),n.add(x),b(new te(o-.5,.35,a-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new U({color:15130576}),C=new U({color:x?13620436:9344406}),R=new U({color:x?7286052:c==="apt_red"?3890251:4019550}),L=new U({color:3493210,emissive:16765562,emissiveIntensity:0}),H=new U({color:13946303});t.litMaterials.push(L);let V=Math.min(3.45,Math.max(2.6,l*.34)),I=(F,W,D,Z,N)=>{if(Z<7.5)return;let B=new Oe;B.position.set(F,0,W),B.rotation.y=D;let q=Math.min(Z*.24,N&&x?5.6:3.8),J=N&&x?2.4:1.55,Ee=new T(new te(q+1.15,V+.65,.28),v);Ee.position.set(0,(V+.65)/2,.12),Ke(Ee),B.add(Ee);let G=(q-.14)/2;[-1,1].forEach(Ae=>{let qe=Ae*(G/2+.04),Le=new T(new te(G,V-.12,.12),R);Le.position.set(qe,(V-.12)/2+.12,.26),B.add(Le);let ve=new T(new te(G*.66,V*.44,.05),L);ve.position.set(qe,V*.62,.31),B.add(ve);let Re=new T(new te(.08,.36,.08),v);Re.position.set(Ae*.18,V*.42,.34),B.add(Re)});let oe=new T(new te(q-.1,.42,.08),L);oe.position.set(0,V+.18,.28),B.add(oe);let ge=new T(new te(q+1.7,.28,J),C);ge.position.set(0,V+.66,J/2+.05),ge.castShadow=!0,Ke(ge),B.add(ge),[-1,1].forEach(Ae=>{let qe=new T(new te(.24,V+.45,.24),v);qe.position.set(Ae*(q/2+.62),(V+.45)/2+.12,J-.18),qe.castShadow=!0,B.add(qe)});let Se=new T(new te(q+2.1,.2,J+.55),H);Se.position.set(0,.1,(J+.55)/2),Se.receiveShadow=!0;let Me=new T(new te(q+1.5,.18,J+.1),H);Me.position.set(0,.28,(J+.1)/2),Me.receiveShadow=!0,B.add(Se,Me),n.add(B)};I(0,a/2,0,o,!0),I(0,-a/2,Math.PI,o,!0),I(o/2,0,Math.PI/2,a,!1),I(-o/2,0,-Math.PI/2,a,!1)}if(i.signText){let x=Math.min(o*.78,Math.max(12,i.signText.length*2.5)),v=2.6,C=c==="office_building"||c==="school"||c==="apt_red",R=xs(i.signText,C?"#b63a28":"#2d4f49","#fff8e8"),L=new T(new te(x,v,.45),[E,E,E,E,new Ft({map:R}),new Ft({map:R})]),H=c==="apt_red"?l+4.4:l+2.2;L.position.set(0,H,0),n.add(L)}if(i.memory&&i.memory.showBillboard){let x=mu(i);x.position.set(0,0,a/2+5.2),n.add(x),t.billboards.push(x)}return n}function mu(i){let e=new Oe;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new U({color:5981750}),n=new T(new pe(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Sp(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),o=new Ft({map:r}),a=new U({color:6440757}),l=new T(new te(7.2,5.1,.28),[a,a,a,a,o,o]);return l.position.y=5.4,l.castShadow=!0,Ke(l),e.add(l),e}function Pp(i,e,t){let n=new Oe;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r);let o=i.scale||1;if(i.type==="chimney"){let a=new T(new pe(2.8,3.8,6,12),new U({color:8023139}));a.position.y=3,a.castShadow=!0,n.add(a);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new T(new pe(u,d,c,12),new U({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*o,z:r}),n.scale.setScalar(o)}else if(i.type==="water_tower"){let a=Ep(),l=a.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=a.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new U({map:l}),d=new U({map:c}),u=new U({color:9275262}),f=new U({color:4145991}),g=new T(new pe(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Ke(g),n.add(g);for(let b=0;b<5;b++){let x=3.2+b*2.8,v=2.55-x/16.5*.5+.06,C=new T(new En(v,.09,6,18),f);C.rotation.x=Math.PI/2,C.position.y=x,n.add(C)}let y=new T(new pe(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new T(new pe(4.15,2.15,1.8,18),u);p.position.y=20.6,p.castShadow=!0,Ke(p),n.add(p);let m=new T(new pe(4.2,4.1,5.4,18),d);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,Ke(m),n.add(m);let M=new T(new pe(4.42,4.35,.55,18),u);M.position.y=27.15,Ke(M),n.add(M);let E=new T(new En(4.15,.06,6,20),f);E.rotation.x=Math.PI/2,E.position.y=28.45;let _=E.clone();_.position.y=27.95,n.add(E,_);for(let b=0;b<12;b++){let x=b/12*Math.PI*2,v=new T(new pe(.045,.045,1.1,5),f);v.position.set(Math.cos(x)*4.15,27.95,Math.sin(x)*4.15),n.add(v)}let w=new T(new pe(.04,.06,3.2,6),f);w.position.set(0,29,0),n.add(w),n.scale.setScalar(o)}else if(i.type==="football_goal"){let a=new U({color:16250352}),l=new U({color:16777215,transparent:!0,opacity:.35,side:qt}),c=6.8,h=2.6,d=2,u=new T(new pe(.11,.11,h,8),a);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new T(new pe(.11,.11,c+.2,8),a);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new T(new pe(.07,.07,Math.hypot(h,d),6),a);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let p=y.clone();p.position.x=c/2;let m=new T(new It(c,Math.hypot(h,d)),l);m.position.set(0,h/2,-d/2),m.rotation.x=Math.atan2(d,h);let M=new _n;M.moveTo(0,0),M.lineTo(d,0),M.lineTo(0,h),M.closePath();let E=new oo(M),_=new T(E,l);_.rotation.y=Math.PI/2,_.position.set(-c/2,0,0);let w=_.clone();w.position.x=c/2,n.add(u,f,g,y,p,m,_,w),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="court_lamp"){let a=new U({color:9344410}),l=new U({color:3885134}),c=new U({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new T(new pe(.32,.42,.8,8),new U({color:10262155}));h.position.y=.4;let d=new T(new pe(.11,.2,9.2,8),a);d.position.y=5,d.castShadow=!0;let u=new T(new te(1.8,.12,.12),a);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new T(new te(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,Ke(f);let g=new T(new It(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ft({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:qt}),p=new T(new Kt(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,d,u,f,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="basketball_hoop"){let a=new U({color:2909094}),l=new U({color:2255042}),c=new U({color:14637096}),h=new T(new pe(.14,.18,3.6,8),a);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new T(new te(.16,.16,1),a);d.position.set(0,3.5,-.25);let u=new T(new te(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,Ke(u);let f=new T(new En(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="playground_gear"){let a=new U({color:3895198}),l=new U({color:16052195}),c=new U({color:14859906}),h=new U({color:15124630}),d=new U({color:14471350}),u=new Oe;u.position.set(1.35,0,0);let f=new T(new te(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(_=>{let w=new T(new pe(.095,.11,g,8),a);w.position.set(_,g/2,0),w.castShadow=!0,u.add(w),[-1,1].forEach(b=>{let x=new T(new pe(.055,.065,1.8,6),a);x.position.set(_,.72,b*.48),x.rotation.x=-b*.56,x.castShadow=!0,u.add(x)})});let p=new T(new pe(.095,.095,y+.35,8),a);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,u.add(p);let m=2.05;[-.52,.52].forEach(_=>{let w=new T(new te(.16,.18,.16),a);w.position.set(_,g-.05,0);let b=new T(new pe(.032,.032,m,6),l);b.position.set(_,g-m/2-.08,0),b.castShadow=!0;let x=new T(new En(.24,.048,8,16),c);x.position.set(_,g-m-.28,0),x.castShadow=!0,u.add(w,b,x)}),n.add(u);let M=new Oe;M.position.set(-2.4,0,0);let E=new T(new te(2.2,.12,4.4),d);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([_,w])=>{let b=new T(new pe(.075,.09,1.85,8),a);b.position.set(_,.96,w),b.castShadow=!0,M.add(b)}),[-.45,.45].forEach(_=>{let w=new T(new pe(.07,.07,3.8,8),h);w.rotation.x=Math.PI/2,w.position.set(_,1.92,0),w.castShadow=!0,M.add(w)}),n.add(M),n.scale.setScalar(o)}else if(i.type==="parallel_bars"){let a=new U({color:13221547}),l=new U({color:14602936}),c=new U({color:2909084}),h=new U({color:15124630}),d=new T(new te(6.4,.14,3.4),a);d.position.y=.07,d.receiveShadow=!0;let u=new T(new te(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new T(new te(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new T(new pe(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new T(new te(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new T(new pe(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="coal_pile"){let a=new U({color:2500652}),l=new U({color:1711135}),c=new T(new Kt(13.5,8.2,7),a);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Ke(c),n.add(c);let h=new T(new Kt(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new T(new Kt(7.8,4.4,6),a);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(o)}else if(i.type==="iron_gate"){let a=new U({color:10635835}),l=new U({color:14275266}),c=new U({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new U({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(E=>{let _=new T(new te(f,g,f),a);_.position.set(E,g/2,0),_.castShadow=!0,_.receiveShadow=!0,Ke(_);let w=new T(new te(f+.24,.24,f+.24),l);w.position.set(E,g+.12,0),Ke(w);let b=new T(new rt(u?.26:.34,10,10),c);b.position.set(E,g+.48,0),n.add(_,w,b)}),i.plaqueText){let E=Ap(i.plaqueText,"#faf6ec","#b8251e"),_=Math.min(.62,f*.68),w=Math.min(2.65,g*.78),b=new T(new te(_+.06,w+.06,.08),new U({color:15130576}));b.position.set(d/2,g*.52,-f/2-.05),b.castShadow=!0;let x=new T(new It(_,w),new Ft({map:E}));x.position.set(d/2,g*.52,-f/2-.1),x.rotation.y=Math.PI,n.add(b,x)}let y=(E,_)=>{let w=new Oe,b=2.75,x=_;[.32,1.75,2.25,b-.1].forEach(C=>{let R=new T(new te(E,.1,.1),h);R.position.set(x*E/2,C,0),R.castShadow=!0,w.add(R)}),[.06,E-.06].forEach(C=>{let R=new T(new te(.12,b,.12),h);R.position.set(x*C,b/2+.15,0),w.add(R)});let v=Math.max(6,Math.round(E/.42));for(let C=1;C<v;C++){let R=x*(E*(C/v)),L=new T(new pe(.032,.032,b-.22,6),h);L.position.set(R,b/2+.18,0),L.castShadow=!0,w.add(L);let H=new T(new Kt(.055,.2,4),h);if(H.position.set(R,b+.14,0),w.add(H),C%2===1){let V=new T(new En(.18,.028,6,12),h);V.position.set(R,2,0),w.add(V)}}return w},p=d/2-(u?.48:.72),m=y(p,1);m.position.set(-d/2+(u?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(d/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="factory_gate"){let a=new U({color:15261903}),l=new U({color:11942954}),c=new T(new te(2.2,7.6,2.2),a);c.position.set(-7.2,3.8,0),c.castShadow=!0,Ke(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new T(new te(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,Ke(d);let u=xs(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new T(new It(15.6,2),new Ft({map:u,side:qt}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=du("#e4dccb"),p=new U({map:y.frontMap,emissive:new Qe(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new U({map:y.sideMap});t.litMaterials.push(p);let M=new T(new te(5.2,3.6,4.2),[m,m,a,a,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,Ke(M);let E=new T(new te(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,d,f,g,M,E),n.scale.setScalar(o)}else if(i.type==="statue"){let a=new U({color:15986403}),l=new U({color:14275010}),c=new U({color:11813938}),h=new U({color:6063438});t.foliageMaterials.push(h);let d=new T(new te(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,Ke(d);let u=new T(new te(6.1,.38,6.1),h);u.position.y=.22;let f=new T(new te(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,Ke(f);let g=new T(new te(3.6,.45,3.6),a);g.position.y=1.03,g.receiveShadow=!0,Ke(g);let y=new T(new te(2.3,3.5,2.3),a);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Ke(y);let p=new T(new te(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,Ke(p);let m=new T(new te(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new Oe;M.position.y=5.1;let E=new T(new pe(.95,1.05,.32,12),a);E.position.y=.16;let _=new T(new pe(.58,.86,2.35,10),a);_.position.y=1.48,_.castShadow=!0;let w=new T(new pe(.68,.58,1.55,10),a);w.position.y=3.35,w.scale.set(1.15,1,.72),w.castShadow=!0;let b=new T(new pe(.18,.16,1.55,8),a);b.position.set(-.78,3.15,.05),b.rotation.z=.14,b.castShadow=!0;let x=new T(new pe(.19,.17,1.05,8),a);x.position.set(.84,3.85,.32),x.rotation.z=-.68,x.rotation.x=-.45,x.castShadow=!0;let v=new T(new pe(.16,.13,.95,8),a);v.position.set(1.26,4.48,.62),v.rotation.z=-.32,v.rotation.x=-.35,v.castShadow=!0;let C=new T(new pe(.22,.26,.35,8),a);C.position.y=4.25;let R=new T(new rt(.46,12,12),a);R.position.set(0,4.72,.04),R.scale.set(.95,1.08,1),R.castShadow=!0,M.add(E,_,w,b,x,v,C,R),n.add(d,u,f,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="roundabout"){let a=new T(new pe(7.2,7.6,.8,24),new U({color:14275266}));a.position.y=.4,a.receiveShadow=!0;let l=new T(new pe(6.2,6.2,.9,24),new U({color:7115611}));l.position.y=.55;let c=new T(new dn(2.6,1),new U({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(a,l,c),n.scale.setScalar(o)}else if(i.type==="flagpole"){let a=new T(new te(5.2,1.04,5.2),new U({color:15130576}));a.position.y=.52,a.receiveShadow=!0;let l=new T(new pe(.14,.2,13.5,8),new U({color:14278112}));l.position.y=7.2;let c=new T(new It(3.2,2),new U({color:14169128,side:qt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(a,l,c)}else if(i.type==="bulletin"){let a=new U({color:6051663}),l=new T(new te(.3,3.2,.3),a);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new T(new te(6.8,2.2,.35),new U({color:3497548}));h.position.y=2.4;let d=new T(new te(7.6,.45,1.4),new U({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let a=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new U({color:l[a]});if(c.userData.summerColor=l[a],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new T(new pe(.24,.42,4.6,7),new U({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new T(new dn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new T(new dn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new T(new dn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new T(new pe(.38,.56,4.4,6),new U({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new T(new dn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new T(new dn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(o)}return n}function Ho(i=!1){let e=new Oe,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new U({color:15781800}),r=new U({color:n}),o=new U({color:2897474}),a=new U({color:2435116}),l=new U({color:2301725});if(i){let E=new U({color:2237994}),_=new U({color:13620954}),w=[],b=G=>{let oe=new Oe;oe.position.set(0,.46,G);let ge=new T(new En(.46,.065,6,14),E);ge.rotation.y=Math.PI/2,ge.castShadow=!0;let Se=new T(new te(.05,.84,.04),_),Me=new T(new te(.05,.04,.84),_);oe.add(ge,Se,Me),e.add(oe),w.push(oe)};b(.76),b(-.76);let x=new T(new pe(.036,.036,1.05,6),E);x.rotation.x=Math.PI/2,x.position.set(0,.94,.05);let v=new T(new pe(.036,.036,.92,6),E);v.rotation.x=-.82,v.position.set(0,.68,.25);let C=new T(new pe(.036,.036,.86,6),E);C.rotation.x=-.22,C.position.set(0,.76,-.32);let R=new T(new pe(.035,.035,.82,6),E);R.rotation.x=-.26,R.position.set(0,.82,.64);let L=new T(new te(.24,.09,.34),E);L.position.set(0,1.18,-.38);let H=new T(new pe(.032,.032,.74,8),_);H.rotation.z=Math.PI/2,H.position.set(0,1.24,.56),[-.36,.36].forEach(G=>{let oe=new T(new pe(.042,.042,.16,6),E);oe.rotation.z=Math.PI/2,oe.position.set(G,1.24,.52),e.add(oe)}),e.add(x,v,C,R,L,H);let V=new Oe;V.position.set(0,1.16,-.28);let I=G=>{let oe=new Oe;oe.position.set(G,.06,.06);let ge=new T(new pe(.11,.095,.72,7),o);ge.position.y=-.34,ge.castShadow=!0;let Se=new T(new te(.16,.1,.28),a);return Se.position.set(0,-.7,.08),oe.add(ge,Se),oe},F=I(-.2),W=I(.2);V.add(F,W);let D=new Oe;D.rotation.x=.24;let Z=new T(new pe(.29,.32,.84,8),r);Z.position.y=.44,Z.castShadow=!0,D.add(Z);let N=G=>{let oe=new Oe;oe.position.set(G*.34,.74,.04);let ge=new T(new pe(.085,.075,.78,7),r);ge.position.y=-.38,ge.castShadow=!0;let Se=new T(new rt(.085,7,7),s);return Se.position.y=-.78,oe.add(ge,Se),oe.rotation.x=-1.16,oe.rotation.z=G*.04,oe},B=N(-1),q=N(1);D.add(B,q);let J=new T(new rt(.28,9,9),s);J.position.set(0,1.08,.02),J.castShadow=!0;let Ee=new T(new rt(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return Ee.position.set(0,1.12,.02),D.add(J,Ee),V.add(D),e.add(V),e.userData={isCyclist:!0,wheels:w,legL:F,legR:W,armL:B,armR:q},e}let c=new Oe;e.add(c);let h=E=>{let _=new Oe;_.position.set(E,.76,0);let w=new T(new pe(.12,.1,.74,7),o);w.position.y=-.37,w.castShadow=!0;let b=new T(new te(.18,.11,.28),a);return b.position.set(0,-.72,.05),_.add(w,b),_},d=h(-.15),u=h(.15),f=new T(new pe(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=E=>{let _=new Oe;_.position.set(E,1.5,0);let w=new T(new pe(.088,.078,.64,7),r);w.position.y=-.31,w.castShadow=!0;let b=new T(new rt(.08,7,7),s);return b.position.y=-.65,_.add(w,b),_},y=g(-.37),p=g(.37),m=new T(new rt(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new T(new rt(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(d,u,f,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:p},e}function Ip(i="red",e=!1){let t=new Oe,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new U({color:15847336}),o=new U({color:n}),a=new U({color:s}),l=new U({color:16052712}),c=E=>{let _=new Oe;_.position.set(E,.62,0);let w=new T(new pe(.115,.105,.28,7),a);w.position.y=-.14;let b=new T(new pe(.088,.078,.3,7),r);b.position.y=-.42,b.castShadow=!0;let x=new T(new te(.17,.1,.27),l);return x.position.set(0,-.58,.05),_.add(w,b,x),_},h=c(-.14),d=c(.14),u=new T(new pe(.27,.32,.78,8),o);u.position.y=1,u.castShadow=!0;let f=E=>{let _=new Oe;_.position.set(E,1.3,0);let w=new T(new pe(.085,.08,.22,6),o);w.position.y=-.1;let b=new T(new pe(.07,.062,.36,6),r);b.position.y=-.36,b.castShadow=!0;let x=new T(new rt(.068,6,6),r);return x.position.y=-.56,_.add(w,b,x),_},g=f(-.34),y=f(.34),p=new T(new Kt(.18,.32,4),new U({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new T(new rt(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new T(new rt(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new U({color:2301982}));return M.position.y=1.71,t.add(h,d,u,g,y,p,m,M),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Lp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Tt(i);t.colorSpace=ft;let n=new T(new rt(.42,12,12),new U({map:t}));return n.castShadow=!0,n}function Dp(i=14240568,e=2765885,t=1.05){let n=new Oe,s=new U({color:e}),r=new U({color:15847336}),o=new U({color:i}),a=new U({color:16052712}),l=m=>{let M=new Oe;M.position.set(m,.64,0);let E=new T(new pe(.115,.105,.28,7),s);E.position.y=-.14;let _=new T(new pe(.088,.08,.32,7),r);_.position.y=-.44,_.castShadow=!0;let w=new T(new te(.17,.1,.28),a);return w.position.set(0,-.6,.05),M.add(E,_,w),M},c=l(-.14),h=l(.14),d=new T(new pe(.28,.33,.84,8),o);d.position.y=1.04,d.castShadow=!0;let u=m=>{let M=new Oe;M.position.set(m*.35,1.36,.04);let E=new T(new pe(.085,.08,.2,6),o);E.position.y=-.09;let _=new T(new pe(.072,.065,.4,6),r);_.position.y=-.36,_.castShadow=!0;let w=new T(new rt(.072,6,6),r);return w.position.y=-.58,M.add(E,_,w),M.rotation.z=-m*.2,M},f=u(-1),g=u(1),y=new T(new rt(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new T(new rt(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new U({color:2236189}));return p.position.y=1.74,n.add(c,h,d,f,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function Hp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Tt(i);t.colorSpace=ft;let n=new T(new rt(.36,10,10),new U({map:t}));return n.castShadow=!0,n}function Np(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Oe,s=new Oe;n.add(s);let r=[],o=[],a=ve=>{let ee=document.createElement("canvas");ee.width=512,ee.height=192;let Q=ee.getContext("2d"),k=document.createElement("canvas");k.width=512,k.height=192;let Y=k.getContext("2d");Y.fillStyle="#000000",Y.fillRect(0,0,512,192),Q.fillStyle=t.upper,Q.fillRect(0,0,512,98),Q.fillStyle=t.lower,Q.fillRect(0,98,512,68),Q.fillStyle=t.skirt,Q.fillRect(0,166,512,26),Q.fillStyle=t.stripe,Q.fillRect(0,106,512,6),Q.fillStyle="rgba(255,255,255,0.45)",Q.fillRect(0,115,512,2),Q.fillStyle="#faf3e2",Q.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText(t.sideText,512*.5,140);let he=7,le=20,be=10,Ce=(512-le*2-be*(he-1))/he;for(let it=0;it<he;it++){let Ve=le+it*(Ce+be);if(ve&&(it===0||it===4)){Q.fillStyle=t.upper,Q.fillRect(Ve,18,Ce,152),Q.fillStyle=t.lower,Q.fillRect(Ve,98,Ce,72),Q.strokeStyle="#474c52",Q.lineWidth=3,Q.strokeRect(Ve+1,19,Ce-2,150),Q.beginPath(),Q.moveTo(Ve+Ce*.5,19),Q.lineTo(Ve+Ce*.5,169),Q.stroke();for(let we=0;we<2;we++){let xt=Ve+5+we*(Ce*.5-2),Xe=Ce*.5-8;Q.fillStyle="#334857",Q.fillRect(xt,26,Xe,66),Q.fillStyle="rgba(210,235,248,0.22)",Q.fillRect(xt+2,28,Xe-4,22),Y.fillStyle="#ffd984",Y.fillRect(xt+1,27,Xe-2,64)}}else Q.fillStyle="#cfd4d8",Q.fillRect(Ve-2,22,Ce+4,68),Q.fillStyle="#2d4150",Q.fillRect(Ve+2,26,Ce-4,60),Q.fillStyle="rgba(218, 238, 250, 0.24)",Q.fillRect(Ve+3,27,Ce-6,17),Q.fillStyle="#aeb6bc",Q.fillRect(Ve+1,45,Ce-2,3),Q.fillRect(Ve+Ce*.5-1,47,2,39),Y.fillStyle="#ffd67a",Y.fillRect(Ve+3,27,Ce-6,58)}[118,394].forEach(it=>{Q.fillStyle="#232629",Q.beginPath(),Q.arc(it,192,34,Math.PI,0),Q.fill()});let Be=new Tt(ee);Be.colorSpace=ft;let X=new Tt(k);return X.colorSpace=ft,{map:Be,emap:X}},l=()=>{let ve=document.createElement("canvas");ve.width=256,ve.height=48;let Re=ve.getContext("2d");Re.fillStyle="#fffaf0",Re.fillRect(0,0,256,48),Re.strokeStyle="#3d4248",Re.lineWidth=5,Re.strokeRect(2,2,252,44),Re.fillStyle=t.signTextColor,Re.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Re.textAlign="center",Re.textBaseline="middle",Re.fillText(t.routeText,128,25);let re=new Tt(ve);return re.colorSpace=ft,re},c=a(!0),h=a(!1),d=new U({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new U({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new U({color:t.upperHex}),g=new U({color:t.lowerHex}),y=new U({color:t.skirtHex}),p=new U({color:14015198}),m=new U({color:3225148}),M=new U({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,_=2.95,w=2.72,b=.65,x=[u,d,f,m,f,f],v=new T(new te(_,w,E),x);v.position.y=b+w/2,v.castShadow=!0,v.receiveShadow=!0,Ke(v,2762274,.25),s.add(v);let C=new T(new te(_+.04,1.25,.14),g);C.position.set(0,b+.72,E/2+.02);let R=new T(new te(_+.05,.34,.16),y);R.position.set(0,b+.17,E/2+.03);let L=new T(new te(_+.06,.1,.16),f);L.position.set(0,b+1.22,E/2+.03);let H=C.clone();H.position.z=-E/2-.02;let V=R.clone();V.position.z=-E/2-.03;let I=L.clone();I.position.z=-E/2-.03,s.add(C,R,L,H,V,I);let F=new T(new te(_-.22,.24,E-.24),f);F.position.y=b+w+.12,F.castShadow=!0,Ke(F,3880496,.2),s.add(F),[-3.2,0,3.1].forEach(ve=>{let Re=new T(new te(1.15,.14,.95),f);Re.position.set(0,b+w+.3,ve),Re.rotation.x=-.08,Ke(Re,4933184,.22),s.add(Re)}),[-.64,.64].forEach(ve=>{let Re=new T(new te(1.16,.92,.08),M);Re.position.set(ve,b+1.88,E/2+.04),s.add(Re);let re=new T(new te(.05,.45,.04),m);re.position.set(ve-.18,b+1.62,E/2+.1),re.rotation.z=-.45,s.add(re)});let W=new T(new te(.12,.96,.1),f);W.position.set(0,b+1.88,E/2+.05),s.add(W);let D=new U({map:l(),emissive:16770216,emissiveIntensity:0});r.push(D);let Z=new T(new te(1.9,.34,.12),m);Z.position.set(0,b+2.52,E/2+.04);let N=new T(new It(1.82,.28),D);N.position.set(0,b+2.52,E/2+.11),s.add(Z,N);let B=new T(new te(1.2,.44,.08),m);B.position.set(0,b+.68,E/2+.08);let q=new T(new te(.28,.28,.06),p);q.rotation.z=Math.PI/4,q.position.set(0,b+1.05,E/2+.1),s.add(B,q);let J=new U({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(J);let Ee=new U({color:15109416}),G=new Ft({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:qt});[-1.02,1.02].forEach(ve=>{let Re=new T(new pe(.22,.22,.1,14),p);Re.rotation.x=Math.PI/2,Re.position.set(ve,b+.68,E/2+.08);let re=new T(new pe(.17,.17,.12,14),J);re.rotation.x=Math.PI/2,re.position.set(ve,b+.68,E/2+.09);let ee=new T(new te(.22,.12,.08),Ee);ee.position.set(ve*1.18,b+.94,E/2+.08),s.add(Re,re,ee);let Q=new T(new Kt(1.75,7.2,12,1,!0),G);Q.rotation.x=-Math.PI/2-.08,Q.position.set(ve,b+.42,E/2+3.7),Q.visible=!1,o.push(Q),s.add(Q)}),[-1,1].forEach(ve=>{let Re=new T(new te(.46,.05,.05),m);Re.position.set(ve*(_/2+.2),b+2.1,E/2+.12);let re=new T(new te(.12,.44,.22),m);re.position.set(ve*(_/2+.42),b+1.92,E/2+.18),s.add(Re,re)}),[-.85,0,.85].forEach(ve=>{let Re=new T(new te(.74,.78,.08),M);Re.position.set(ve,b+1.88,-E/2-.04),s.add(Re)});let oe=new U({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(oe),[-1.08,1.08].forEach(ve=>{let Re=new T(new te(.32,.2,.1),oe);Re.position.set(ve,b+.74,-E/2-.08),s.add(Re)});let ge=new T(new te(_+.18,.26,.26),p);ge.position.set(0,b+.12,E/2+.16);let Se=ge.clone();Se.position.z=-E/2-.16,s.add(ge,Se);let Me=new U({color:2237736}),Ae=new U({color:14212310}),qe=[];return[[-_/2+.06,.62,3.35],[_/2-.06,.62,3.35],[-_/2+.06,.62,-3.25],[_/2-.06,.62,-3.25]].forEach(([ve,Re,re])=>{let ee=new Oe;ee.position.set(ve,Re,re);let Q=new T(new pe(.62,.62,.36,16),Me);Q.rotation.z=Math.PI/2,Q.castShadow=!0;let k=new T(new pe(.34,.34,.4,12),Ae);k.rotation.z=Math.PI/2;let Y=new T(new te(.42,.48,.1),m);ee.add(Q,k,Y),n.add(ee),qe.push(ee)}),n.userData.bodyGroup=s,n.userData.wheels=qe,n.userData.litMaterials=r,n.userData.headlightCones=o,n}function Wt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:o=1}=i,a=new Oe,l=new Oe;a.add(l);let c=new U({color:16044715}),h=new U({color:e}),d=new U({color:t}),u=new U({color:2301725}),f=new U({color:16052712}),g=v=>{let C=new Oe;C.position.set(v,.56,0);let R=new T(new pe(.1,.085,.5,7),d);R.position.y=-.25,R.castShadow=!0;let L=new T(new te(.18,.11,.28),f);return L.position.set(0,-.5,.05),C.add(R,L),C},y=g(-.13),p=g(.13);l.add(y,p);let m=new T(new pe(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let v=new T(new Kt(.36,.34,10),d);v.position.y=.62,v.castShadow=!0,l.add(v)}let M=v=>{let C=new Oe;C.position.set(v,1.12,0);let R=new T(new pe(.08,.075,.22,6),h);R.position.y=-.1;let L=new T(new pe(.068,.062,.34,6),c);return L.position.y=-.34,L.castShadow=!0,C.add(R,L),C},E=M(-.3),_=M(.3);l.add(E,_);let w=new Oe;w.position.set(0,1.44,0);let b=new T(new rt(.28,10,10),c);b.castShadow=!0;let x=new T(new rt(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(x.position.y=.04,w.add(b,x),n){let v=new U({color:15087922});[-1,1].forEach(C=>{let R=new T(new rt(.065,6,6),v);R.position.set(C*.28,.08,-.04);let L=new T(new rt(.11,7,7),u);L.position.set(C*.36,.02,-.06),L.scale.set(.85,1.25,.85),w.add(R,L)})}else if(s){let v=new U({color:r}),C=new T(new pe(.26,.29,.14,10),v);C.position.y=.22;let R=new T(new te(.34,.04,.22),v);R.position.set(0,.17,.24),w.add(C,R)}return l.add(w),a.userData={root:l,legL:y,legR:p,armL:E,armR:_,headGroup:w},a.scale.setScalar(o*1.12),a}function Bp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Oe,o=new Oe;r.add(o);let a=new U({color:15847336}),l=new U({color:e}),c=new U({color:t}),h=new U({color:2367518}),d=w=>{let b=new Oe;b.position.set(w,.78,0);let x=new T(new pe(.13,.11,.78,7),c);return x.position.y=-.39,x.castShadow=!0,b.add(x),b},u=d(-.15),f=d(.15);o.add(u,f);let g=new T(new pe(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,o.add(g);let y=w=>{let b=new Oe;b.position.set(w,1.56,0);let x=new T(new pe(.095,.085,.72,6),l);x.position.y=-.34,x.castShadow=!0;let v=new T(new rt(.085,6,6),a);return v.position.y=-.72,b.add(x,v),b},p=y(-.4),m=y(.4);o.add(p,m);let M=new Oe;M.position.set(0,1.94,0);let E=new T(new rt(.31,10,10),a);E.castShadow=!0;let _=new T(new rt(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(_.position.y=.04,M.add(E,_),n){let w=new T(new rt(.13,7,7),h);w.position.set(0,-.02,-.32),M.add(w)}return o.add(M),r.userData={root:o,legL:u,legR:f,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function Up(i="bench"){let e=new Oe,t=new U({color:15716522}),n=i==="bench"?4744314:8080472,s=new U({color:n}),r=new U({color:15525592}),o=new U({color:2896957}),a=new U({color:14212320}),l=new U({color:10910290}),c=new U({color:16184298}),h=new U({color:i==="bench"?15660023:16049103}),d=new U({color:14467194}),u=new Oe;if(u.position.set(0,0,.92),i==="cart"){let q=new U({color:2500909});[-.56,.56].forEach(Ee=>{let G=new T(new En(.32,.055,6,14),q);G.rotation.y=Math.PI/2,G.position.set(Ee,.34,0),G.castShadow=!0,u.add(G)});let J=new T(new pe(.04,.04,.48,6),l);J.position.set(0,.24,-.45),u.add(J),[-.36,.36].forEach(Ee=>{let G=new T(new pe(.035,.035,.72,6),l);G.rotation.x=Math.PI/2-.28,G.position.set(Ee,.78,-.62),u.add(G)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([q,J])=>{let Ee=new T(new te(.08,.52,.08),l);Ee.position.set(q,.26,J),Ee.castShadow=!0,u.add(Ee)});let f=.68,g=.52+f/2,y=new T(new te(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,Ke(y),u.add(y);let p=xs("冰  棍","#f7f4eb","#c82b22"),m=new Ft({map:p,side:qt}),M=new T(new It(.86,.42),m);M.position.set(0,g,.39);let E=new T(new It(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let _=E.clone();_.position.x=.52,_.rotation.y=Math.PI/2,u.add(M,E,_);let w=new T(new te(1.08,.14,.82),h);w.position.set(0,g+f/2+.06,0),w.castShadow=!0,Ke(w),u.add(w),e.add(u);let b=new Oe,x=i==="bench";if(x){let q=new T(new te(.68,.08,.42),l);q.position.set(0,.52,-.15);let J=new T(new te(.08,.52,.36),l);J.position.set(-.24,.26,-.15);let Ee=J.clone();Ee.position.x=.24,e.add(q,J,Ee),b.position.set(0,-.24,-.15)}else b.position.set(0,0,-.18);[-.14,.14].forEach(q=>{let J=new T(new pe(.11,.095,.68,7),o);J.position.set(q,x?.54:.34,x?.18:0),x&&(J.rotation.x=-.65),b.add(J)});let v=new T(new pe(.28,.34,.82,8),s);v.position.y=1.06,v.castShadow=!0;let C=new T(new te(.46,.62,.08),r);C.position.set(0,.96,.3),b.add(v,C);let R=new Oe;R.position.set(-.36,1.38,0);let L=new T(new pe(.085,.075,.62,6),s);L.position.y=-.3,R.add(L),R.rotation.x=-.35;let H=new Oe;H.position.set(.36,1.38,0);let V=new T(new pe(.085,.075,.62,6),s);V.position.y=-.3,H.add(V);let I=new Oe;I.position.set(0,-.62,.08);let F=new T(new pe(.02,.025,.28,5),l);F.rotation.x=Math.PI/2,F.position.z=.12;let W=new T(new pe(.24,.24,.03,12),d);W.rotation.z=Math.PI/2,W.position.set(0,.04,.32),I.add(F,W),H.add(I),H.rotation.x=-.95,b.add(R,H);let D=new Oe;D.position.set(0,1.72,0);let Z=new T(new rt(.29,10,10),t);Z.castShadow=!0;let N=new T(new rt(.305,10,7,0,Math.PI*2,0,Math.PI*.58),a);N.position.y=.04;let B=new T(new rt(.13,8,8),a);return B.position.set(0,.02,-.3),D.add(Z,N,B),b.add(D),e.add(b),e.userData={armR:H,fanGroup:I,headGroup:D},e.scale.setScalar(1.12),e}function Fp(i=4545134){let e=new Oe,t=new U({color:3093819}),n=new U({color:1974564}),s=new U({color:8019008}),r=new U({color:2040358}),o=new U({color:3093562}),a=new U({color:3882820}),l=new U({color:15716522}),c=new U({color:i}),h=new U({color:2502200}),d=[],u=(I,F,W,D)=>{let Z=new Oe;Z.position.set(F,W,D);let N=new T(new En(I,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let B=new T(new te(.08,I*1.8,.06),t),q=new T(new te(.08,.06,I*1.8),t);Z.add(N,B,q),e.add(Z),d.push(Z)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new T(new te(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,Ke(f);let g=new T(new te(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new T(new te(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(f,g,y,p,m);let M=new T(new dn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new T(new dn(.52,0),o);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let I=0;I<2;I++)for(let F=0;F<3;F++){let W=new T(new pe(.14,.14,.18,10),a);W.position.set(-.36+F*.32,.84+I*.19,-.05),W.castShadow=!0,e.add(W)}let _=new T(new pe(.03,.03,1.15,6),s);_.position.set(.42,1.48,.62),_.rotation.z=-.38,_.rotation.x=.22;let w=new T(new te(.32,.04,.36),t);w.position.set(.22,1.06,.78),w.rotation.x=.3,e.add(_,w),[-.5,.5].forEach(I=>{let F=new T(new pe(.038,.038,.92,6),t);F.rotation.x=Math.PI/2-.36,F.position.set(I,.98,-.68),e.add(F)});let b=new Oe;b.position.set(0,0,-1.28);let x=I=>{let F=new Oe;F.position.set(I,.78,0);let W=new T(new pe(.12,.1,.78,7),h);return W.position.y=-.39,W.castShadow=!0,F.add(W),F},v=x(-.16),C=x(.16),R=new Oe;R.position.y=.78,R.rotation.x=.24;let L=new T(new pe(.3,.33,.86,8),c);L.position.y=.44,L.castShadow=!0,R.add(L),[-.36,.36].forEach(I=>{let F=new T(new pe(.085,.08,.72,6),c);F.position.set(I,.62,.32),F.rotation.x=-1.25,F.castShadow=!0,R.add(F)});let H=new T(new rt(.29,10,10),l);H.position.y=1.08,H.castShadow=!0;let V=new T(new pe(.28,.31,.14,10),new U({color:3884109}));return V.position.y=1.32,R.add(H,V),b.add(v,C,R),e.add(b),e.userData={wheels:d,legL:v,legR:C},e.scale.setScalar(1.12),e}function Op(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:o=!1,scale:a=1}=i,l=new Oe,c=new Oe;l.add(c);let h=new U({color:15781800}),d=new U({color:e}),u=new U({color:t}),f=new U({color:s?13817562:2301725}),g=x=>{let v=new Oe;v.position.set(x,.78,0);let C=new T(new pe(.12,.1,.78,7),u);return C.position.y=-.39,C.castShadow=!0,v.add(C),v},y=g(-.15),p=g(.15);c.add(y,p);let m=new T(new pe(.3,.34,.86,8),d);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=x=>{let v=new Oe;v.position.set(x,1.54,0);let C=new T(new pe(.09,.08,.68,6),d);return C.position.y=-.33,C.castShadow=!0,v.add(C),v},E=M(-.38),_=M(.38);if(c.add(E,_),r){let x=new Oe;x.position.set(.06,-.72,.08);let v=new T(new pe(.22,.16,.28,8),new U({color:13209419})),C=new T(new dn(.17,0),new U({color:5672268}));C.position.y=.16,x.add(v,C),_.add(x)}if(o){let x=new T(new te(.36,.42,.18),new U({color:6124114}));x.position.set(0,1.22,-.34),c.add(x)}let w=new T(new rt(.3,10,10),h);w.position.y=1.92,w.castShadow=!0;let b=new T(new rt(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(b.position.y=1.96,c.add(w,b),n){let x=new T(new rt(.12,7,7),f);x.position.set(0,1.9,-.3),c.add(x)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:_},l.scale.setScalar(a*1.08),l}function gu(i="admin"){let e=ys[i]||ys.admin,t=new Oe,n=new Oe;t.add(n);let s=new U({color:16044974}),r=new U({color:e.jacket}),o=new U({color:16447471}),a=new U({color:e.pants}),l=new U({color:15920870}),c=new U({color:2235674}),h=new U({color:e.hat}),d=new U({color:e.hatBand}),u=new U({color:9394996}),f=new T(new ro(.68,.92,24),new Ft({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:qt,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.14,t.add(f);let g=F=>{let W=new Oe;W.position.set(F,.8,0);let D=new T(new pe(.125,.105,.72,8),a);D.position.y=-.36,D.castShadow=!0;let Z=new T(new te(.22,.14,.34),l);return Z.position.set(0,-.73,.06),Z.castShadow=!0,W.add(D,Z),W},y=g(-.155),p=g(.155);n.add(y,p);let m=new T(new pe(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new T(new pe(.22,.25,.12,8),o);M.position.y=1.7;let E=new T(new te(.05,.78,.04),o);E.position.set(0,1.24,.34),n.add(m,M,E);let _=new T(new te(.16,.34,.34),u);_.position.set(-.37,.96,-.02),_.castShadow=!0;let w=new T(new te(.07,.96,.44),u);w.position.set(-.04,1.32,0),w.rotation.z=.56,n.add(_,w);let b=F=>{let W=new Oe;W.position.set(F,1.56,0);let D=new T(new pe(.095,.082,.6,7),r);D.position.y=-.3,D.castShadow=!0;let Z=new T(new rt(.09,7,7),s);return Z.position.y=-.63,W.add(D,Z),W},x=b(-.4),v=b(.4);n.add(x,v);let C=new Oe;C.position.set(0,1.96,0);let R=new T(new rt(.31,12,12),s);R.castShadow=!0;let L=new T(new rt(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);L.position.y=.03;let H=new T(new pe(.52,.54,.06,14),h);H.position.y=.22,H.castShadow=!0;let V=new T(new pe(.28,.33,.24,12),h);V.position.y=.35,V.castShadow=!0;let I=new T(new pe(.335,.338,.07,12),d);return I.position.y=.27,C.add(R,L,H,V,I),n.add(C),t.userData={root:n,legL:y,legR:p,armL:x,armR:v,headGroup:C,ring:f},t.scale.setScalar(1.28),t}function kp(i,e,t){let n=new Oe,{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let o=i.propType;if(o==="ugc_poplar"){let a=new T(new pe(.28,.42,3.8,7),new U({color:8086347}));a.position.y=1.9,a.castShadow=!0;let l=new U({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new Kt(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new T(new Kt(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(a,c,h)}else if(o==="ugc_lawn"){let a=new T(new te(8.4,.24,5.6),new U({color:12958632}));a.position.y=.12,a.receiveShadow=!0;let l=new U({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new te(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(a,c);let h=new U({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([d,u])=>{let f=new T(new dn(.62,0),h);f.position.set(d,.56,u),f.castShadow=!0,n.add(f)})}else if(o==="ugc_trashbin"){let a=new T(new te(1.4,.22,.8),new U({color:12038048}));a.position.y=.11;let l=new U({color:3043158}),c=new T(new te(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new T(new te(.54,1.12,.52),new U({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let d=new T(new te(1.36,.14,.66),new U({color:4674650}));d.position.y=1.56,d.castShadow=!0,[-.58,.58].forEach(u=>{let f=new T(new te(.08,1.4,.08),new U({color:3818311}));f.position.set(u,.88,0),n.add(f)}),n.add(a,c,h,d)}else if(o==="ugc_bench"){let a=new U({color:10771e3}),l=new U({color:3028283}),c=new T(new te(2.8,.14,.72),a);c.position.set(0,.68,.04),c.castShadow=!0;let h=new T(new te(2.8,.56,.12),a);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(d=>{let u=new T(new te(.12,.68,.12),l);u.position.set(d,.34,.28);let f=new T(new te(.12,1.16,.12),l);f.position.set(d,.58,-.26),n.add(u,f)}),n.add(c,h)}else if(o==="ugc_flowerbed"){let a=new T(new pe(1.9,2,.56,10),new U({color:11030331}));a.position.y=.28,a.castShadow=!0;let l=new T(new pe(1.64,1.64,.14,10),new U({color:6048314}));l.position.y=.52;let c=new U({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new T(new rt(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(a,l,h);let d=[15227471,16041038,15237032,16751426];for(let u=0;u<8;u++){let f=u/8*Math.PI*2,g=u%2===0?.92:.45,y=new T(new rt(.22,6,6),new U({color:d[u%d.length]}));y.position.set(Math.cos(f)*g,.98+u%2*.22,Math.sin(f)*g),n.add(y)}}else if(o==="ugc_stonetable"){let a=new U({color:14209733}),l=new U({color:12169892}),c=new T(new pe(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new T(new pe(1.18,1.18,.18,14),a);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let d=0;d<4;d++){let u=d/4*Math.PI*2+Math.PI/4,f=new T(new pe(.36,.34,.56,10),a);f.position.set(Math.cos(u)*1.62,.28,Math.sin(u)*1.62),f.castShadow=!0,n.add(f)}}else if(o==="ugc_lamp"){let a=new U({color:4542550}),l=new T(new pe(.08,.13,6.2,8),a);l.position.y=3.1,l.castShadow=!0;let c=new T(new te(1.2,.09,.09),a);c.position.set(.55,6.05,0);let h=new U({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let d=new T(new rt(.26,8,8),h);d.position.set(1.08,5.88,0);let u=new T(new Kt(2.6,5.8,12,1,!0),new Ft({color:16769689,transparent:!0,opacity:.16,side:qt,depthWrite:!1}));u.position.set(1.08,2.95,0),u.visible=!1,t&&t.lampCones&&t.lampCones.push(u),n.add(l,c,d,u)}else if(o==="ugc_bike"){let a=new U({color:1974822}),l=new U({color:13620956}),c=y=>{let p=new Oe;p.position.set(0,.44,y);let m=new T(new En(.4,.055,6,14),a);m.rotation.y=Math.PI/2;let M=new T(new En(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new T(new pe(.032,.032,1.18,6),a);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let d=new T(new pe(.03,.03,.84,6),a);d.position.set(0,.72,-.32);let u=new T(new te(.24,.09,.34),new U({color:6044452}));u.position.set(0,1.15,-.34);let f=new T(new pe(.03,.03,.96,6),l);f.position.set(0,.84,.62),f.rotation.x=-.22;let g=new T(new pe(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,d,u,f,g),n.scale.setScalar(1.22)}return n}function Gp(i,e){let t=new Oe,{x:n,z:s}=ke(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let o=new T(new pe(.09,.11,2.2,6),new U({color:13191477}));o.position.y=1.1;let a=new T(new rt(.26,10,10),new U({color:16041038}));return a.position.y=2.25,t.add(o,a),t}var sM,rM,oM,aM,lM,ys,xu=Ui(()=>{Do();fu();sM=new cs({color:3551274,transparent:!0,opacity:.34}),rM=new U({color:11955284}),oM=new U({color:13616822}),aM=new U({color:3826768}),lM=new U({color:14274750});ys={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function mr(i){return cM.get(i)||_u[0]}function _s(i){return hM.get(i)||Eu[0]}function hi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rc(){try{let i=localStorage.getItem(yu),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function zp(i,e){if(!i||!e)return;let t=rc();t[i]=e;try{localStorage.setItem(yu,JSON.stringify(t))}catch{}}function uM(i){let e=rc();delete e[i];try{localStorage.setItem(yu,JSON.stringify(e))}catch{}}function Vp(i){return rc()[i]||""}function Wp({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),o=document.getElementById("closeUgcBtn"),a=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),d=document.getElementById("ugcAvatarGrid"),u=document.getElementById("ugcHomeName"),f=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),_=document.getElementById("ugcPropRot"),w=document.getElementById("ugcPropPickTip"),b=document.getElementById("ugcPropEditRow"),x=document.getElementById("btnSavePropEdit"),v=document.getElementById("btnCancelPropEdit"),C=document.getElementById("ugcMyBox"),R=document.getElementById("ugcMyCount"),L=document.getElementById("ugcMyList"),H=document.getElementById("ugcDetailCard"),V=document.getElementById("closeUgcDetailBtn"),I=document.getElementById("ugcDetailAvatar"),F=document.getElementById("ugcDetailTitle"),W=document.getElementById("ugcDetailSub"),D=document.getElementById("ugcDetailBody"),Z=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),B=document.getElementById("btnUgcDetailEdit"),q=document.getElementById("btnUgcDetailDelete"),J="home",Ee="boy",G="ugc_poplar",oe=null,ge=null,Se=null,Me=null,Ae=null,qe=!1,Le=!1,ve={homes:[],props:[],roamers:[]};function Re(ne="",P={}){let S={...P},K=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(K&&(S.Authorization=`Bearer ${K}`),ne){let ue=Vp(ne);ue&&(S["X-Owner-Token"]=ue)}return S}function re(ne){return!!(Vp(ne)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function ee(){d&&(d.innerHTML=_u.map(ne=>`
      <button type="button" class="avatar-chip ${ne.key===Ee?"active":""}" data-avatar="${ne.key}" title="${ne.label}">
        <span class="av-ico" style="background:${ne.bg}">${ne.emoji}</span>
        <span class="av-lbl">${ne.label}</span>
      </button>
    `).join(""))}function Q(){m&&(m.innerHTML=Eu.map(ne=>`
      <button type="button" class="ugc-prop-chip ${ne.type===G?"active":""}" data-proptype="${ne.type}" title="${ne.desc}">
        <span class="up-ico">${ne.icon}</span>
        <span class="up-lbl">${ne.label}</span>
      </button>
    `).join(""))}function k(){if(!C||!L)return;let ne=rc(),P=(ve.homes||[]).filter(j=>!j.hidden&&ne[j.id]),S=(ve.props||[]).filter(j=>!j.hidden&&ne[j.id]),K=P.length+S.length;if(K===0){C.style.display="none";return}C.style.display="block",R&&(R.textContent=`${K} 项`);let ue=[];P.forEach(j=>{let ye=mr(j.avatar),_e=j.address?`${j.name} · ${j.address}`:j.name;ue.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${ye.bg}">${ye.emoji}</span>
            <span class="ugc-my-name" title="${hi(_e)}">${hi(_e)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${j.u},${j.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${hi(j.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${hi(j.id)}">删除</button>
          </div>
        </div>
      `)}),S.forEach(j=>{let ye=_s(j.propType),_e=j.note?`${ye.label}（${j.note}）`:ye.label;ue.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${ye.icon}</span>
            <span class="ugc-my-name" title="${hi(_e)}">${hi(_e)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${j.u},${j.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${hi(j.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${hi(j.id)}">删除</button>
          </div>
        </div>
      `)}),L.innerHTML=ue.join("")}function Y(){Se=null,Me=null,oe=null,ge=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),b&&(b.style.display="none"),le()}function he(ne){J=ne,a.forEach(P=>P.classList.toggle("active",P.dataset.ugcTab===ne)),l&&(l.style.display=ne==="home"?"block":"none"),c&&(c.style.display=ne==="prop"?"block":"none"),le()}function le(){if(h)if(Se){let ne=oe&&oe.buildingName?`（${oe.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${ne}：可改头像/文字，也可点击地图换位置，改完点「保存修改」`}else if(oe){let ne=oe.buildingName?`（${oe.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${ne}，填写下方信息后点「挂上我家门牌」（也可重新点地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里点击你家所在的房子或院子位置";if(w){let ne=_s(G);Me?w.textContent=`✏️ 正在修改「${ne.icon} ${ne.label}」：可换物件样式/改角度/改备注，点击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:w.textContent=`👆 当前已选「${ne.icon} ${ne.label}」，直接点击 3D 大院里的任意地面即可种下/摆放！`}}async function be(ne=!0){try{let P=await fetch("/api/ugc",{headers:Re(),cache:"no-store"}),S=await P.json();if(!P.ok||!S.ok)throw new Error(S.error||"加载失败");return ve={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]},k(),e&&e(ve),ve}catch(P){return!ne&&i&&i(`加载玩家标注失败：${P.message}`),ve}}function Ce(ne){ne&&(Xe(),n&&!qe&&n(),Me=null,b&&(b.style.display="none"),Se=ne.id,Ee=ne.avatar||"boy",oe={u:ne.u,v:ne.v,y:ne.y||4.2,buildingName:ne.buildingName||""},u&&(u.value=ne.name||""),f&&(f.value=ne.address||""),g&&(g.value=ne.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),ee(),he("home"),u&&u.focus())}function Be(ne){ne&&(Xe(),n&&!qe&&n(),Se=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),Me=ne.id,G=ne.propType||"ugc_poplar",ge={u:ne.u,v:ne.v},M&&(M.value=ne.author||""),E&&(E.value=ne.note||""),_&&(_.value=String(Math.round((ne.rot||0)*180/Math.PI))),b&&(b.style.display="flex"),Q(),he("prop"))}async function X(){if(Le)return;if(!oe){i("请先在 3D 大院画面里点一下你家所在的位置");return}let ne=u.value.trim(),P=f.value.trim(),S=g.value.trim();if(!ne){i("请填写你的称呼或家庭名称"),u.focus();return}Le=!0,y.disabled=!0,y.textContent=Se?"保存中…":"提交中…";try{let K={name:ne,address:P,story:S,avatar:Ee,u:oe.u,v:oe.v,y:oe.y,buildingName:oe.buildingName||""};if(Se){let ue=await fetch(`/api/ugc/home/${encodeURIComponent(Se)}`,{method:"PUT",headers:Re(Se,{"Content-Type":"application/json"}),body:JSON.stringify(K)}),j=await ue.json();if(!ue.ok||!j.ok)throw new Error(j.error||"修改失败");let ye=ve.homes.findIndex(_e=>_e.id===Se);ye>=0&&(ve.homes[ye]=j.item),u.value="",f.value="",g.value="",Y(),k(),e&&e(ve),i(`✅ 已更新「${j.item.name}」的家庭门牌！`)}else{let ue=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)}),j=await ue.json();if(!ue.ok||!j.ok)throw new Error(j.error||"保存失败");j.editToken&&zp(j.item.id,j.editToken),ve.homes.unshift(j.item),oe=null,u.value="",f.value="",g.value="",le(),k(),e&&e(ve),i(`🏡 已挂上「${j.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(K){i(`操作失败：${K.message}`)}finally{Le=!1,y.disabled=!1,y.textContent=Se?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function it(){if(Le||!Me)return;let ne=_s(G),P=M?M.value.trim():"",S=E?E.value.trim():"",K=(Number(_?_.value:0)||0)*Math.PI/180;Le=!0,x&&(x.disabled=!0,x.textContent="保存中…");try{let ue={propType:G,author:P||"热心老街坊",note:S,rot:K};ge&&(ue.u=ge.u,ue.v=ge.v);let j=await fetch(`/api/ugc/prop/${encodeURIComponent(Me)}`,{method:"PUT",headers:Re(Me,{"Content-Type":"application/json"}),body:JSON.stringify(ue)}),ye=await j.json();if(!j.ok||!ye.ok)throw new Error(ye.error||"修改失败");let _e=ve.props.findIndex(ce=>ce.id===Me);_e>=0&&(ve.props[_e]=ye.item),Y(),k(),e&&e(ve),i(`✅ 已更新「${ne.icon} ${ne.label}」！`)}catch(ue){i(`修改失败：${ue.message}`)}finally{Le=!1,x&&(x.disabled=!1,x.textContent="💾 保存物件修改")}}async function Ve(ne,P){if(Le)return!1;let S=_s(G),K=M?M.value.trim():"",ue=E?E.value.trim():"",j=(Number(_?_.value:0)||0)*Math.PI/180;Le=!0;try{let ye=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:G,author:K||"热心老街坊",note:ue,u:ne,v:P,rot:j})}),_e=await ye.json();if(!ye.ok||!_e.ok)throw new Error(_e.error||"摆放失败");return _e.editToken&&zp(_e.item.id,_e.editToken),ve.props.unshift(_e.item),k(),e&&e(ve),i(`已添置「${S.icon} ${S.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(ye){return i(`添置失败：${ye.message}`),!1}finally{Le=!1}}async function et(ne,P){if(window.confirm("确认删除你添加的这一项吗？"))try{let S=await fetch(`/api/ugc/${ne}/${encodeURIComponent(P)}`,{method:"DELETE",headers:Re(P)}),K=await S.json();if(!S.ok||!K.ok)throw new Error(K.error||"删除失败");uM(P),ne==="home"?(ve.homes=ve.homes.filter(ue=>ue.id!==P),Se===P&&Y()):(ve.props=ve.props.filter(ue=>ue.id!==P),Me===P&&Y()),Ae&&Ae.item&&Ae.item.id===P&&Xe(),k(),e&&e(ve),i("已删除你添加的内容")}catch(S){i(`删除失败：${S.message}`)}}function we(ne){if(!H||!ne)return;Ae={kind:"home",item:ne};let P=mr(ne.avatar);I.textContent=P.emoji,I.style.background=P.bg,F.textContent=ne.name,W.textContent=[ne.address,ne.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",D.innerHTML=ne.story?hi(ne.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',Z.textContent=ne.updatedAt?`标注于 ${ne.createdAt||""} · 更新于 ${ne.updatedAt}`:`标注于 ${ne.createdAt||"老厂记忆"}`,N&&(N.style.display=re(ne.id)?"flex":"none"),H.classList.add("open")}function xt(ne){if(!H||!ne)return;Ae={kind:"prop",item:ne};let P=_s(ne.propType);I.textContent=P.icon,I.style.background="#e8f5ee",F.textContent=P.label,W.textContent=`由「${ne.author||"热心老街坊"}」添置`,D.innerHTML=ne.note?hi(ne.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${P.desc}，让老厂大院更有烟火气。</span>`,Z.textContent=ne.updatedAt?`添置于 ${ne.createdAt||""} · 更新于 ${ne.updatedAt}`:`添置于 ${ne.createdAt||"老厂记忆"}`,N&&(N.style.display=re(ne.id)?"flex":"none"),H.classList.add("open")}function Xe(){Ae=null,H&&H.classList.remove("open")}return a.forEach(ne=>{ne.onclick=()=>he(ne.dataset.ugcTab)}),d&&d.addEventListener("click",ne=>{let P=ne.target.closest("[data-avatar]");P&&(Ee=P.getAttribute("data-avatar"),ee())}),m&&m.addEventListener("click",ne=>{let P=ne.target.closest("[data-proptype]");P&&(G=P.getAttribute("data-proptype"),Q(),le())}),y&&(y.onclick=X),p&&(p.onclick=()=>{u.value="",f.value="",g.value="",Y()}),x&&(x.onclick=it),v&&(v.onclick=()=>Y()),o&&(o.onclick=()=>{t&&t()}),V&&(V.onclick=Xe),B&&(B.onclick=()=>{Ae&&(Ae.kind==="home"?Ce(Ae.item):Be(Ae.item))}),q&&(q.onclick=()=>{Ae&&et(Ae.kind,Ae.item.id)}),L&&L.addEventListener("click",ne=>{let P=ne.target.closest("[data-my-loc]");if(P&&s){let[ue,j]=P.getAttribute("data-my-loc").split(",").map(Number);s(ue,j);return}let S=ne.target.closest("[data-my-edit]");if(S){let[ue,j]=S.getAttribute("data-my-edit").split(":"),_e=(ue==="home"?ve.homes:ve.props).find(ce=>ce.id===j);_e&&(ue==="home"?Ce(_e):Be(_e));return}let K=ne.target.closest("[data-my-del]");if(K){let[ue,j]=K.getAttribute("data-my-del").split(":");et(ue,j)}}),ee(),Q(),he("home"),{show(ne){qe=!!ne,r&&r.classList.toggle("open",qe),qe?k():Y(),le()},isOpen:()=>qe,getActiveTab:()=>J,getState:()=>ve,reload:be,openHomeDetail:we,openPropDetail:xt,closeDetail:Xe,handleMapPick({u:ne,v:P,y:S,buildingName:K}){return qe?J==="home"?(oe={u:ne,v:P,y:S||4.2,buildingName:K||""},le(),i(Se?"已更新门牌新位置，点击「保存我家修改」生效":K?`已选中「${K}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),u&&u.focus(),!0):J==="prop"?Me?(ge={u:ne,v:P},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(Ve(ne,P),!0):!1:!1}}}var yu,_u,Eu,cM,hM,Mu=Ui(()=>{yu="hhht_my_ugc_tokens_v1",_u=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Eu=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],cM=new Map(_u.map(i=>[i.key,i])),hM=new Map(Eu.map(i=>[i.type,i]))});function Nt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ac(i){return Nt(i).replace(/\r?\n/g,"<br>")}function Xp({showToast:i,onAdminDataChanged:e,onLocateUV:t}){let n=document.getElementById("btnOpenGuestbook"),s=document.getElementById("gbCountBadge"),r=document.getElementById("guestbookOverlay"),o=document.getElementById("closeGuestbookBtn"),a=document.getElementById("btnToggleAdminLogin"),l=document.getElementById("gbAdminBadgeWrap"),c=document.getElementById("btnAdminLogout"),h=document.getElementById("gbAdminLoginBar"),d=document.getElementById("gbAdminPwd"),u=document.getElementById("btnAdminLoginSubmit"),f=document.getElementById("btnAdminLoginCancel"),g=document.getElementById("gbAdminTabs"),y=document.querySelectorAll(".gb-admin-tab"),p=document.getElementById("gbMessagesView"),m=document.getElementById("gbAdminHomesView"),M=document.getElementById("gbAdminPropsView"),E=document.getElementById("gbAdminRoamersView"),_=document.getElementById("gbAdminHomesList"),w=document.getElementById("gbAdminPropsList"),b=document.getElementById("gbAdminRoamersList"),x=document.getElementById("gbForm"),v=document.getElementById("gbName"),C=document.getElementById("gbContent"),R=document.getElementById("gbSubmitBtn"),L=document.getElementById("gbList"),H=document.getElementById("gbListCount"),V=sessionStorage.getItem(oc)||"",I=!1,F="messages",W=[],D={homes:[],props:[],roamers:[]},Z=null,N=!1;function B(k={}){let Y={...k};return V&&(Y.Authorization=`Bearer ${V}`),Y}function q(k){F=k,y.forEach(Y=>Y.classList.toggle("active",Y.dataset.adminTab===k)),p&&(p.style.display=k==="messages"?"flex":"none"),m&&(m.style.display=k==="homes"?"flex":"none"),M&&(M.style.display=k==="props"?"flex":"none"),E&&(E.style.display=k==="roamers"?"flex":"none")}function J(){a&&(a.style.display=I?"none":"inline-flex"),l&&(l.style.display=I?"inline-flex":"none"),I&&h&&(h.style.display="none"),g&&(g.style.display=I?"flex":"none"),I||q("messages")}function Ee(){let k=W.filter(Ce=>!Ce.hidden).length;if(s&&(s.textContent=k>99?"99+":String(k),s.style.display=k>0?"inline-flex":"none"),H){let Ce=W.filter(Be=>Be.hidden).length;H.textContent=I&&Ce>0?`共 ${W.length} 条（含 ${Ce} 条已屏蔽）`:`共 ${W.length} 条留言`}let Y=document.querySelector('[data-admin-tab="messages"]'),he=document.querySelector('[data-admin-tab="homes"]'),le=document.querySelector('[data-admin-tab="props"]'),be=document.querySelector('[data-admin-tab="roamers"]');Y&&(Y.textContent=`💬 留言 (${W.length})`),he&&(he.textContent=`🏡 家庭标注 (${D.homes.length})`),le&&(le.textContent=`🌱 玩家物件 (${D.props.length})`),be&&(be.textContent=`🚶 溜达小人 (${D.roamers.length})`)}function G(){if(Ee(),!!L){if(W.length===0){L.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}L.innerHTML=W.map(k=>{let Y=I&&k.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",he=I?`
          <button type="button" class="gb-hide-btn ${k.hidden?"is-restore":""}" data-hide-msg="${Nt(k.id)}">
            ${k.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${Nt(k.id)}">删除</button>
        `:"",le="";k.adminReply?le=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${Nt(k.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${ac(k.adminReply)}</div>
          </div>
        `:I||(le='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let be="";return I&&(Z===k.id?be=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${Nt(k.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${Nt(k.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${Nt(k.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:be=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${Nt(k.id)}">
                ${k.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${k.hidden?"is-hidden":""}" data-id="${Nt(k.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${Nt((k.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${Nt(k.name)}</strong>
              ${Y}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${Nt(k.createdAt||"")}</span>
              ${he}
            </div>
          </div>
          <div class="gb-item-content">${ac(k.content)}</div>
          ${le}
          ${be}
        </article>
      `}).join("")}}function oe(){Ee(),_&&(D.homes.length?_.innerHTML=D.homes.map(k=>{let Y=mr(k.avatar),he=k.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${k.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${Y.bg}">${Y.emoji}</span>
                  <strong class="gb-author-name">${Nt(k.name)}</strong>
                  ${k.address?`<span class="gb-contact-chip">${Nt(k.address)}</span>`:""}
                  ${he}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${Nt(k.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${k.u}" data-locate-v="${k.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${k.hidden?"is-restore":""}" data-ugc-hide="home:${Nt(k.id)}">${k.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${Nt(k.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${k.story?ac(k.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):_.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),w&&(D.props.length?w.innerHTML=D.props.map(k=>{let Y=_s(k.propType),he=k.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${k.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${Y.icon}</span>
                  <strong class="gb-author-name">${Y.label}</strong>
                  <span class="gb-contact-chip">by ${Nt(k.author||"热心老街坊")}</span>
                  ${he}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${Nt(k.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${k.u}" data-locate-v="${k.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${k.hidden?"is-restore":""}" data-ugc-hide="prop:${Nt(k.id)}">${k.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${Nt(k.id)}">删除</button>
                </div>
              </div>
              ${k.note?`<div class="gb-item-content">${ac(k.note)}</div>`:""}
            </article>
          `}).join(""):w.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),b&&(D.roamers.length?b.innerHTML=D.roamers.map(k=>{let Y=ys[k.style]||ys.blue,he=k.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${k.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${Y.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${Nt(k.name)}</strong>
                  <span class="gb-contact-chip">${Nt(Y.label)}</span>
                  ${he}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${Nt(k.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${k.hidden?"is-restore":""}" data-ugc-hide="roamer:${Nt(k.id)}">${k.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${Nt(k.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):b.innerHTML='<div class="gb-empty">目前仅有常驻管理员「潘强」在院里溜达，还没有其他老街坊派出小人。</div>')}async function ge(k=!1){try{let[Y,he]=await Promise.all([fetch("/api/guestbook",{headers:B(),cache:"no-store"}),fetch("/api/ugc",{headers:B(),cache:"no-store"})]),le=await Y.json();if(!Y.ok||!le.ok)throw new Error(le.error||"加载失败");if(I=!!le.isAdmin,!I&&V&&(V="",sessionStorage.removeItem(oc)),W=Array.isArray(le.messages)?le.messages:[],he.ok){let be=await he.json();be&&be.ok&&(D={homes:Array.isArray(be.homes)?be.homes:[],props:Array.isArray(be.props)?be.props:[],roamers:Array.isArray(be.roamers)?be.roamers:[]})}J(),G(),I&&oe()}catch(Y){!k&&i&&i(`留言板加载失败：${Y.message}`)}}async function Se(k){if(k.preventDefault(),N)return;let Y=v.value.trim(),he=C.value.trim();if(!Y){i("请填写你的名字或称呼"),v.focus();return}if(he.length<2){i("请至少写 2 个字"),C.focus();return}N=!0,R.disabled=!0,R.textContent="提交中…";try{let le=await fetch("/api/guestbook",{method:"POST",headers:B({"Content-Type":"application/json"}),body:JSON.stringify({name:Y,content:he})}),be=await le.json();if(!le.ok||!be.ok)throw new Error(be.error||"提交失败");W.unshift(be.message),v.value="",C.value="",G(),i("留言成功！管理员看到后会为您回复")}catch(le){i(`提交失败：${le.message}`)}finally{N=!1,R.disabled=!1,R.textContent="📮 发留言"}}async function Me(){let k=d.value.trim();if(!k){i("请输入管理员口令"),d.focus();return}u.disabled=!0;try{let Y=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:k})}),he=await Y.json();if(!Y.ok||!he.ok)throw new Error(he.error||"口令错误");V=he.token,sessionStorage.setItem(oc,V),d.value="",await ge(!0),e&&e(),i("管理员登录成功！现可回复、屏蔽或删除留言、家庭标注与小物件")}catch(Y){i(Y.message||"口令验证失败"),d.select()}finally{u.disabled=!1}}async function Ae(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:B()})}catch{}V="",I=!1,Z=null,sessionStorage.removeItem(oc),await ge(!0),e&&e(),i("已退出管理员模式")}async function qe(k,Y){let he=String(Y||"").trim();if(!he){i("请输入回复内容");return}try{let le=await fetch(`/api/guestbook/${encodeURIComponent(k)}/reply`,{method:"POST",headers:B({"Content-Type":"application/json"}),body:JSON.stringify({reply:he})}),be=await le.json();if(!le.ok||!be.ok)throw new Error(be.error||"回复失败");let Ce=W.findIndex(Be=>Be.id===k);Ce>=0&&(W[Ce]=be.message),Z=null,G(),i("管理员回复已发布")}catch(le){i(`回复失败：${le.message}`)}}async function Le(k){try{let Y=await fetch(`/api/guestbook/${encodeURIComponent(k)}/hide`,{method:"POST",headers:B({"Content-Type":"application/json"}),body:JSON.stringify({})}),he=await Y.json();if(!Y.ok||!he.ok)throw new Error(he.error||"操作失败");let le=W.findIndex(be=>be.id===k);le>=0&&(W[le]=he.message),G(),i(he.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(Y){i(`操作失败：${Y.message}`)}}async function ve(k){if(window.confirm("确认彻底删除这条留言吗？"))try{let Y=await fetch(`/api/guestbook/${encodeURIComponent(k)}`,{method:"DELETE",headers:B()}),he=await Y.json();if(!Y.ok||!he.ok)throw new Error(he.error||"删除失败");W=W.filter(le=>le.id!==k),G(),i("已彻底删除该留言")}catch(Y){i(`删除失败：${Y.message}`)}}async function Re(k,Y){try{let he=await fetch(`/api/ugc/${k}/${encodeURIComponent(Y)}/hide`,{method:"POST",headers:B({"Content-Type":"application/json"}),body:JSON.stringify({})}),le=await he.json();if(!he.ok||!le.ok)throw new Error(le.error||"操作失败");let be=k==="home"?D.homes:k==="prop"?D.props:D.roamers,Ce=be.findIndex(Be=>Be.id===Y);Ce>=0&&(be[Ce]=le.item),oe(),e&&e(),i(le.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(he){i(`操作失败：${he.message}`)}}async function re(k,Y){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let he=await fetch(`/api/ugc/${k}/${encodeURIComponent(Y)}`,{method:"DELETE",headers:B()}),le=await he.json();if(!he.ok||!le.ok)throw new Error(le.error||"删除失败");k==="home"?D.homes=D.homes.filter(be=>be.id!==Y):k==="prop"?D.props=D.props.filter(be=>be.id!==Y):D.roamers=D.roamers.filter(be=>be.id!==Y),oe(),e&&e(),i("已彻底删除")}catch(he){i(`删除失败：${he.message}`)}}function ee(){r&&(r.classList.add("open"),ge(!1))}function Q(){r&&(r.classList.remove("open"),Z=null,h&&(h.style.display="none"))}return n&&(n.onclick=ee),o&&(o.onclick=Q),r&&r.addEventListener("click",k=>{k.target===r&&Q()}),window.addEventListener("keydown",k=>{k.key==="Escape"&&r&&r.classList.contains("open")&&Q()}),x&&x.addEventListener("submit",Se),y.forEach(k=>{k.onclick=()=>q(k.dataset.adminTab)}),a&&h&&(a.onclick=()=>{let k=h.style.display==="flex";h.style.display=k?"none":"flex",!k&&d&&d.focus()}),f&&h&&(f.onclick=()=>{h.style.display="none"}),u&&(u.onclick=Me),d&&d.addEventListener("keydown",k=>{k.key==="Enter"&&(k.preventDefault(),Me())}),c&&(c.onclick=Ae),L&&L.addEventListener("click",k=>{let Y=k.target.closest("[data-open-reply]");if(Y&&I){Z=Y.getAttribute("data-open-reply"),G();let Ce=L.querySelector(`[data-reply-input="${CSS.escape(Z)}"]`);Ce&&Ce.focus();return}if(k.target.closest("[data-reply-cancel]")){Z=null,G();return}let he=k.target.closest("[data-reply-save]");if(he&&I){let Ce=he.getAttribute("data-reply-save"),Be=L.querySelector(`[data-reply-input="${CSS.escape(Ce)}"]`);qe(Ce,Be?Be.value:"");return}let le=k.target.closest("[data-hide-msg]");if(le&&I){Le(le.getAttribute("data-hide-msg"));return}let be=k.target.closest("[data-del-id]");be&&I&&ve(be.getAttribute("data-del-id"))}),[_,w,b].forEach(k=>{k&&k.addEventListener("click",Y=>{let he=Y.target.closest("[data-locate-u]");if(he&&t){let Ce=Number(he.getAttribute("data-locate-u")),Be=Number(he.getAttribute("data-locate-v"));Q(),t(Ce,Be);return}let le=Y.target.closest("[data-ugc-hide]");if(le&&I){let[Ce,Be]=le.getAttribute("data-ugc-hide").split(":");Re(Ce,Be);return}let be=Y.target.closest("[data-ugc-del]");if(be&&I){let[Ce,Be]=be.getAttribute("data-ugc-del").split(":");re(Ce,Be)}})}),ge(!0),{open:ee,close:Q,reload:()=>ge(!0)}}var oc,qp=Ui(()=>{Mu();xu();oc="hhht_guestbook_admin_token"});function Yp(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=dM[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function fM(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let o=0;o<2;o++){let a=r.getChannelData(o),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,a[c]=l*h*.65}}return r}function pM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;a=.99886*a+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,d=.55*d+p*.5329522,u=-.7616*u-p*.016898,o[y]=(a+l+c+h+d+u+f+p*.5362)*.06,f=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;o[y]=o[y]*p+o[n-g+y]*(1-p)}}return s}function $p({showToast:i}){let e=null,t=null,n=null,s=null,r=null,o=null,a=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,p=!0,m=!0,M=.58,E=.52,_="summer",w=null,b=0,x=0,v=0,C=0,R=document.getElementById("btnAudioToggle"),L=document.getElementById("audioFabLabel"),H=document.getElementById("audioPanel"),V=document.getElementById("closeAudioPanelBtn"),I=document.getElementById("btnAudioPlayPause"),F=document.getElementById("btnAudioPrev"),W=document.getElementById("btnAudioNext"),D=document.getElementById("audioTrackTitle"),Z=document.getElementById("audioTrackSub"),N=document.getElementById("chkAudioMusic"),B=document.getElementById("chkAudioLeaves"),q=document.getElementById("rngAudioMusic"),J=document.getElementById("rngAudioLeaves");function Ee(){if(e)return e;let ee=window.AudioContext||window.webkitAudioContext;if(!ee)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new ee,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=fM(e,2.2,2.5);let Q=e.createGain();return Q.gain.value=.34,r.connect(Q),Q.connect(t),n=e.createGain(),n.gain.value=p?M:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=m?E:0,s.connect(t),o=pM(e,7),e}function G(ee,Q,k){if(!e||!ee||k<=.04)return;let Y=Q,he=Y+k,le=e.createGain(),be=Math.min(.11,k*.24),Ce=Math.min(.18,k*.28),Be=.24;le.gain.setValueAtTime(1e-4,Y),le.gain.linearRampToValueAtTime(Be,Y+be),le.gain.setValueAtTime(Be*.88,Math.max(Y+be+.01,he-Ce)),le.gain.exponentialRampToValueAtTime(1e-4,he+.04);let X=e.createBiquadFilter();X.type="bandpass",X.frequency.setValueAtTime(Math.min(1850,Math.max(760,ee*1.95)),Y),X.Q.value=1.35;let it=e.createBiquadFilter();it.type="lowpass",it.frequency.setValueAtTime(2200,Y),it.Q.value=.7,it.connect(le),X.connect(le),le.connect(n);let Ve=e.createOscillator(),et=e.createOscillator(),we=e.createOscillator();Ve.type="sawtooth",et.type="sawtooth",we.type="triangle",Ve.frequency.setValueAtTime(ee*.994,Y),Ve.frequency.exponentialRampToValueAtTime(ee,Y+.055),et.frequency.setValueAtTime(ee*.994,Y),et.frequency.exponentialRampToValueAtTime(ee,Y+.055),et.detune.setValueAtTime(7.8,Y),we.frequency.setValueAtTime(ee,Y);let xt=e.createGain();xt.gain.value=.34;let Xe=e.createGain();Xe.gain.value=.34;let ne=e.createGain();if(ne.gain.value=.56,Ve.connect(xt),xt.connect(X),xt.connect(it),et.connect(Xe),Xe.connect(X),Xe.connect(it),we.connect(ne),ne.connect(it),k>.55){let P=e.createOscillator(),S=e.createGain();P.frequency.value=5.1,S.gain.setValueAtTime(0,Y),S.gain.linearRampToValueAtTime(3.2,Y+.32),P.connect(S),S.connect(Ve.detune),S.connect(et.detune),P.start(Y),P.stop(he+.06)}if(o){let P=e.createBufferSource();P.buffer=o;let S=e.createBiquadFilter();S.type="bandpass",S.frequency.value=1450,S.Q.value=2;let K=e.createGain();K.gain.setValueAtTime(1e-4,Y),K.gain.linearRampToValueAtTime(.032,Y+.04),K.gain.exponentialRampToValueAtTime(1e-4,Math.min(he,Y+.18)),P.connect(S),S.connect(K),K.connect(n),P.start(Y,Math.random()*4,Math.min(.22,k))}Ve.start(Y),et.start(Y),we.start(Y),Ve.stop(he+.06),et.stop(he+.06),we.stop(he+.06)}function oe(ee,Q,k){if(!e||!ee||!ee.length)return;let Y=Math.min(.45,k/Math.max(3,ee.length+1));(ee.length>=3?[ee[0],ee[1],ee[2],ee[1]]:ee).forEach((le,be)=>{let Ce=Yp(le);if(!Ce)return;let Be=Q+be*Y;if(Be>=Q+k)return;let X=Math.min(k-be*Y+.4,1.8),it=e.createOscillator();it.type="triangle",it.frequency.setValueAtTime(Ce,Be);let Ve=e.createBiquadFilter();Ve.type="lowpass",Ve.frequency.setValueAtTime(980,Be),Ve.frequency.exponentialRampToValueAtTime(340,Be+X);let et=e.createGain();et.gain.setValueAtTime(1e-4,Be),et.gain.linearRampToValueAtTime(be===0?.085:.058,Be+.025),et.gain.exponentialRampToValueAtTime(1e-4,Be+X),it.connect(Ve),Ve.connect(et),et.connect(n),it.start(Be),it.stop(Be+X+.05)})}function ge(){if(!e||a)return;a=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let ee=e.createBufferSource();ee.buffer=o,ee.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let Q=e.createGain();Q.gain.value=.72,ee.connect(d),d.connect(Q),Q.connect(h);let k=e.createBufferSource();k.buffer=o,k.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let Y=e.createGain();Y.gain.value=.46,k.connect(u),u.connect(Y),Y.connect(h);let he=e.createBufferSource();he.buffer=o,he.loop=!0;let le=e.createBiquadFilter();le.type="highpass",le.frequency.value=4400;let be=e.createGain();be.gain.value=.16,he.connect(le),le.connect(be),be.connect(h),ee.start(0,.2),k.start(0,2.4),he.start(0,4.1),l.push(ee,k,he);let Ce=()=>{if(!a||!e)return;let Be=e.currentTime,X=.5+.24*Math.sin(Be*.41)+.16*Math.sin(Be*.19+1.4)+.1*Math.sin(Be*.93+.7),it=Math.max(.16,Math.min(1,X)),Ve=2650,et=760,we=1;_==="autumn"?(Ve=3100,et=880,we=1.12):_==="winter"?(Ve=1650,et=520,we=.78):_==="dusk"&&(Ve=2350,et=680,we=.94),h&&h.gain.setTargetAtTime(it*.65*we,Be,.18),d&&d.frequency.setTargetAtTime(Ve+it*950,Be,.2),u&&u.frequency.setTargetAtTime(et+it*320,Be,.25),f&&f.pan.setTargetAtTime(Math.sin(Be*.23)*.42,Be,.3),c=requestAnimationFrame(Ce)};c=requestAnimationFrame(Ce)}function Se(){a=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(ee=>{try{ee.stop()}catch{}}),l=[]}function Me(){if(!g||!e)return;let ee=Ji[y],Q=60/ee.bpm,k=e.currentTime+.28;for(;x<k;){let[Y,he]=ee.melody[b],le=he*Q;if(p&&Y&&Y!=="R"&&G(Yp(Y),x,le*.94),x+=le,b++,b>=ee.melody.length){y=(y+1)%Ji.length,b=0,v=0,x+=1.6,C=x,re();break}}for(;C<k;){let Y=Ji[y].chords;if(!Y||!Y.length)break;let[he,le]=Y[v%Y.length],be=le*Q;p&&oe(he,C,be),C+=be,v++}}function Ae(){if(!e)return;let ee=e.currentTime;n&&n.gain.setTargetAtTime(p?M:1e-4,ee,.08),s&&s.gain.setTargetAtTime(m?E:1e-4,ee,.12)}function qe(){let ee=Ee();if(!ee)return;ee.state==="suspended"&&ee.resume(),g=!0,Ae(),ge(),b=0,v=0;let Q=ee.currentTime+.08;x=Q,C=Q,clearInterval(w),w=setInterval(Me,90),Me(),re()}function Le(){g=!1,clearInterval(w),w=null,Se(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),re()}function ve(ee){if(y=(y+ee+Ji.length)%Ji.length,b=0,v=0,g&&e){let Q=e.currentTime+.06;x=Q,C=Q}else qe();re(),i&&i(`正在演奏：${Ji[y].title}`)}function Re(ee){_=ee||"summer"}function re(){let ee=Ji[y];R&&R.classList.toggle("playing",g),L&&(L.textContent=g?`演奏中 · ${ee.title.split(" · ")[0]}`:"怀旧口琴"),I&&(I.textContent=g?"⏸ 暂停":"▶ 播放"),D&&(D.textContent=ee.title),Z&&(Z.textContent=ee.subtitle),N&&(N.checked=p),B&&(B.checked=m)}return R&&H&&(R.onclick=ee=>{ee.stopPropagation();let Q=!H.classList.contains("open");H.classList.toggle("open",Q),!g&&Q&&(qe(),i&&i("🎵 已开启《往事只能回味》复音口琴与白杨树叶沙沙声"))}),V&&H&&(V.onclick=()=>H.classList.remove("open")),document.addEventListener("click",ee=>{!H||!H.classList.contains("open")||H.contains(ee.target)||R&&R.contains(ee.target)||H.classList.remove("open")}),I&&(I.onclick=()=>{g?(Le(),i&&i("已暂停怀旧口琴与风声")):(qe(),i&&i(`🎵 正在演奏：${Ji[y].title}`))}),F&&(F.onclick=()=>ve(-1)),W&&(W.onclick=()=>ve(1)),N&&(N.onchange=ee=>{p=ee.target.checked,Ae()}),B&&(B.onchange=ee=>{m=ee.target.checked,Ae()}),q&&(q.value=String(Math.round(M*100)),q.oninput=ee=>{M=Number(ee.target.value)/100,M>.01&&!p&&(p=!0,N&&(N.checked=!0)),Ae()}),J&&(J.value=String(Math.round(E*100)),J.oninput=ee=>{E=Number(ee.target.value)/100,E>.01&&!m&&(m=!0,B&&(B.checked=!0)),Ae()}),re(),{startPlayback:qe,stopPlayback:Le,setSeason:Re,isPlaying:()=>g}}var dM,Ji,Zp=Ui(()=>{dM={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Ji=[{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var KM=Hm(()=>{Do();mp();xu();fu();qp();Zp();Mu();var Jp="hhht_machine_tool_2004_v29",mM=document.getElementById("canvasWrap"),Gn=new Vr;Gn.background=new Qe(15722712);Gn.fog=new zr(15722712,72e-5);var Ct=new wn(42,window.innerWidth/window.innerHeight,.5,2200);Ct.position.set(295,290,325);var ku=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),Xt;try{Xt=new Io({antialias:!ku,powerPreference:"high-performance"})}catch{Xt=new Io({antialias:!1})}Xt.setSize(window.innerWidth,window.innerHeight);Xt.setPixelRatio(Math.min(window.devicePixelRatio||1,ku?1.5:2));Xt.shadowMap.enabled=!0;Xt.shadowMap.type=cl;Xt.toneMapping=Eo;Xt.toneMappingExposure=1.06;mM.appendChild(Xt.domElement);var Bt=new ic(Ct,Xt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.07;Bt.maxPolarAngle=Math.PI/2-.04;Bt.minDistance=16;Bt.maxDistance=880;Bt.screenSpacePanning=!1;Bt.zoomToCursor=!0;Bt.mouseButtons={LEFT:Zn.PAN,MIDDLE:Zn.ROTATE,RIGHT:null};Bt.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN};Bt.rotateSpeed=.78;Bt.panSpeed=.95;Bt.target.set(0,0,10);var uc=new ho(16775659,10195070,.92);Gn.add(uc);var In=new po(16773590,1.45);In.position.set(220,310,190);In.castShadow=!0;var Kp=ku?1024:2048;In.shadow.mapSize.set(Kp,Kp);In.shadow.camera.near=40;In.shadow.camera.far=1100;var vc=360;In.shadow.camera.left=-vc;In.shadow.camera.right=vc;In.shadow.camera.top=vc;In.shadow.camera.bottom=-vc;In.shadow.bias=-45e-5;Gn.add(In);var vu=null,ht=null,kt="orbit",bc="summer",Fo=.52,dc=!1,hm=!0,Ru=!0,um=null,Bo=null,Yt=new Oe,Ki=new Oe,Es=new Oe,at=new Oe,Au=new Oe;Gn.add(Yt,Ki,Es,at,Au);var fc=[],Li={homes:[],props:[]},fn=null,Cu=null,es=null,Jt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},pc=new Map,lc=[],No=[],mt={players:[],ball:null,ballPos:new O,ballTarget:new O,ballStart:new O,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Pu=[],br=[],Iu=[],Lu=[],Er={jumpRope:null,rubberBand:null,hideSeek:null},vs={fireworks:null,marbles:null,chickenFights:[]},ei={barsPlayers:[],ringsPlayer:null,spectators:[]},kn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},Du=[],gc="admin_panqiang",Hu="hhht_my_roamer_v1",jp=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],gt={agents:[],stops:[],followedId:null};function ts(){try{let i=localStorage.getItem(Hu);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function Oo(i){try{i?localStorage.setItem(Hu,JSON.stringify(i)):localStorage.removeItem(Hu)}catch{}}function Ms(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var xe={mesh:null,pos:new O(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},tn=null;function gM(i){for(;Yt.children.length;)Yt.remove(Yt.children[0]);let e=i.meta.worldSize||600,t=new It(e*4,e*4),n=new U({color:15196105}),s=new T(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,Yt.add(s),Cu=s;let r=new T(new te(e+12,8,e+12),new U({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,Yt.add(r);let o=new T(new It(e,e),new U({color:14537400}));o.rotation.x=-Math.PI/2,o.position.y=-.08,o.receiveShadow=!0,o.userData={kind:"ground"},Yt.add(o),fn=new T(new It(e,e),new U({color:16777215,transparent:!0,opacity:Fo,depthWrite:!1})),fn.rotation.x=-Math.PI/2,fn.position.y=.04,fn.receiveShadow=!0,fn.visible=!1,fn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},Yt.add(fn);let a=new U({color:12367528,transparent:!0,opacity:.72}),l=new U({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let _=ke(E.u1,E.v1,e),w=ke(E.u2,E.v2,e),b=w.x-_.x,x=w.z-_.z,v=Math.hypot(b,x),C=new T(new It(E.width||10,v),E.style==="avenue"?a:l);C.rotation.x=-Math.PI/2,C.rotation.z=-Math.atan2(b,x),C.position.set((_.x+w.x)/2,.09,(_.z+w.z)/2),C.receiveShadow=!0,Yt.add(C)});let c=vp(),h=bp(),d=wp();(i.zones||[]).forEach(E=>{let _=((E.u1+E.u2)/2-.5)*e,w=((E.v1+E.v2)/2-.5)*e,b=Math.abs(E.u2-E.u1)*e,x=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let v=new T(new It(b,x),new U({map:c,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,w),v.receiveShadow=!0,Yt.add(v)}else if(E.type==="basketball_courts"){let v=new T(new It(b,x),new U({map:h,transparent:!0,opacity:.94}));v.rotation.x=-Math.PI/2,v.position.set(_,.15,w),v.receiveShadow=!0,Yt.add(v)}else if(E.type==="coal_yard"){let v=new T(new It(b,x),new U({map:d,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,w),v.receiveShadow=!0,Yt.add(v)}else if(E.type==="plaza"){let v=new T(new It(b,x),new U({color:14274487,transparent:!0,opacity:.8}));v.rotation.x=-Math.PI/2,v.position.set(_,.12,w),v.receiveShadow=!0,Yt.add(v)}else if(E.type==="triangle_garden"){let v=new _n;v.moveTo(-b/2,-x/2),v.lineTo(b/2,-x/2),v.lineTo(b/2,x/2),v.closePath();let C=new Fn(v,{depth:.5,bevelEnabled:!1});C.rotateX(Math.PI/2);let R=new U({color:6786902});Jt.foliageMaterials.push(R);let L=new T(C,R);L.position.set(_,.55,w),L.receiveShadow=!0,Yt.add(L)}});let u=yp(),f=new U({color:9585461}),g=new U({color:8614760}),y=3,p=(E,_,w,b)=>{let x=ke(E,_,e),v=ke(w,b,e),C=v.x-x.x,R=v.z-x.z,L=Math.hypot(C,R);if(L<1)return;let H=u.clone();H.needsUpdate=!0,H.repeat.set(Math.max(1,Math.round(L/8)),1);let V=new U({map:H}),I=new T(new te(.65,y,L),[V,V,g,f,f,f]);I.position.set((x.x+v.x)/2,y/2,(x.z+v.z)/2),I.rotation.y=Math.atan2(C,R),I.castShadow=!0,I.receiveShadow=!0,Yt.add(I);let F=Math.max(2,Math.floor(L/12)+1),W=new te(.95,y+.18,.95);for(let D=0;D<F;D++){let Z=D/(F-1),N=new T(W,f);N.position.set(x.x+C*Z,(y+.18)/2,x.z+R*Z),N.castShadow=!0,Yt.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,_,w,b,x=2.2)=>{let v=ke(E,_,e),C=ke(w,b,e),R=C.x-v.x,L=C.z-v.z,H=Math.hypot(R,L);if(H<.8)return;let V=u.clone();V.needsUpdate=!0,V.repeat.set(Math.max(1,Math.round(H/7)),1);let I=new U({map:V}),F=new T(new te(.45,x,H),[I,I,g,f,f,f]);F.position.set((v.x+C.x)/2,x/2,(v.z+C.z)/2),F.rotation.y=Math.atan2(R,L),F.castShadow=!0,F.receiveShadow=!0,Yt.add(F);let W=Math.max(2,Math.floor(H/10)+1),D=new te(.68,x+.14,.68);for(let Z=0;Z<W;Z++){let N=Z/(W-1),B=new T(D,f);B.position.set(v.x+R*N,(x+.14)/2,v.z+L*N),B.castShadow=!0,Yt.add(B)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,_,w,b)=>{let x=ke(E,_,e),v=ke(w,b,e),C=v.x-x.x,R=v.z-x.z,L=Math.hypot(C,R);if(L<1)return;let H=new Oe;H.position.set(x.x,0,x.z),H.rotation.y=Math.atan2(C,R);let V=new U({color:12367272}),I=new U({color:10260096}),F=new U({color:12108490}),W=new T(new te(.42,.55,L),V);W.position.set(0,.275,L/2),W.castShadow=!0,W.receiveShadow=!0,H.add(W),[.72,1.92,2.28].forEach(G=>{let oe=new T(new te(.09,.08,L),F);oe.position.set(0,G,L/2),oe.castShadow=!0,H.add(oe)});let D=Math.max(2,Math.round(L/5)),Z=new te(.56,2.55,.56),N=new te(.68,.14,.68);for(let G=0;G<=D;G++){let oe=L*G/D,ge=new T(Z,I);ge.position.set(0,1.275,oe),ge.castShadow=!0;let Se=new T(N,V);Se.position.set(0,2.6,oe),H.add(ge,Se)}let B=.42,q=new pe(.028,.028,1.9,5),J=new Kt(.048,.16,4),Ee=new En(.14,.024,5,10);for(let G=.35;G<L-.3;G+=B){let oe=G%(L/D);if(oe<.34||oe>L/D-.34)continue;let ge=new T(q,F);ge.position.set(0,1.5,G),ge.castShadow=!0;let Se=new T(J,F);if(Se.position.set(0,2.5,G),H.add(ge,Se),Math.round(G/B)%2===0){let Me=new T(Ee,F);Me.rotation.y=Math.PI/2,Me.position.set(0,2.1,G),H.add(Me)}}Yt.add(H)})(.866,.339,.965,.339)}function xM(i=null){for(;Ki.children.length;)Ki.remove(Ki.children[0]);pc.clear(),Jt.litMaterials.length=0,Jt.foliageMaterials.length=0,Jt.snowMeshes.length=0,Jt.billboards.length=0,Jt.flags.length=0,Jt.smokeEmitters.length=0,Jt.lampCones.length=0;let e=ht.meta.worldSize||600;(ht.buildings||[]).forEach(t=>{let n=Cp(t,e,Jt);Ki.add(n),pc.set(t.id,n)}),(ht.props||[]).forEach(t=>{let n=Pp(t,e,Jt);Ki.add(n)}),Jt.billboards.forEach(t=>{t.visible=Ru}),zu(bc,!0),i&&pc.has(i)?Go(i):mi(),zM(),Vu(),FM(),Wu()}function yM(){for(;at.children.length;)at.remove(at.children[0]);No.length=0;let i=ht.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let o=e[r%e.length],a=ke(o.u1,o.v1,i),l=ke(o.u2,o.v2,i),c=Ho(!0);at.add(c),No.push({mesh:c,points:[a,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[ke(.44,.1,i),ke(.438,.322,i),ke(.436,.468,i),ke(.434,.486,i),ke(.362,.486,i),ke(.355,.54,i),ke(.355,.84,i)],[ke(.69,.322,i),ke(.44,.322,i),ke(.436,.468,i),ke(.442,.505,i),ke(.442,.562,i),ke(.655,.562,i)],[ke(.18,.322,i),ke(.436,.322,i),ke(.436,.468,i),ke(.432,.486,i),ke(.358,.486,i),ke(.354,.562,i),ke(.18,.562,i)]];for(let r=0;r<14;r++){let o=t[r%t.length],a=Ho(!0);at.add(a);let l=[],c=0;for(let d=0;d<o.length-1;d++){let u=Math.hypot(o[d+1].x-o[d].x,o[d+1].z-o[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;No.push({mesh:a,points:o,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let o=ke(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),a=ke(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Ho(!1);at.add(l),No.push({mesh:l,points:[o,a],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}_M(i),MM(i),bM(i),SM(i),RM(i),CM(i),IM(i),DM(i),OM(i),xe.mesh=Ho(!1);let s=new T(new pe(.32,.36,.2,10),new U({color:13191477}));s.position.y=2.18,xe.mesh.add(s),xe.mesh.scale.setScalar(1.3),xe.mesh.position.copy(xe.pos),xe.mesh.visible=!1,Gn.add(xe.mesh)}function _M(i){mt.players=[];let e=ke(.794,.398,i),t=ke(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,o=t.z-e.z;mt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:o};let a=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=Ip(d,!!f.keeper),p=n+f.rx*r,m=s+f.rz*o;y.position.set(p,0,m),at.add(y),mt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:p,homeZ:m,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",a),c("blue",l);let h=Lp();mt.ball=h,mt.ballPos.set(n,.42,s),mt.ballStart.copy(mt.ballPos),mt.ballTarget.set(n+12,.42,s-5),mt.passT=0,mt.passDur=1.4,h.position.copy(mt.ballPos),at.add(h)}function EM(i,e){if(!mt.ball||!mt.bounds)return;let t=mt.bounds;if(mt.pauseTimer>0)mt.pauseTimer-=i;else if(mt.passT+=i/mt.passDur,mt.passT>=1){mt.passT=0,mt.ballStart.copy(mt.ballTarget);let l=mt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));mt.ballTarget.set(u,.42,f);let g=mt.ballStart.distanceTo(mt.ballTarget);mt.passDur=Math.max(.85,Math.min(2.2,g/15)),mt.pauseTimer=.25+Math.random()*.35}else{let l=mt.passT;mt.ballPos.lerpVectors(mt.ballStart,mt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;mt.ballPos.y=.42+c,mt.ball.position.copy(mt.ballPos),mt.ball.rotation.x+=i*7,mt.ball.rotation.z+=i*5}let n=mt.ballPos,s=null,r=1/0,o=null,a=1/0;for(let l of mt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<a&&(a=c,o=l)}for(let l of mt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===o?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function MM(i){Pu.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let o=ke(s.u1,s.v1,i),a=ke(s.u2,s.v2,i),l=(o.x+a.x)/2,c=(o.z+a.z)/2,h=a.x-o.x,d=a.z-o.z,u=[],f=(y,p,m,M)=>{p.forEach((E,_)=>{let w=Dp(m,M,s.scale),b=l+E.rx*h,x=c+E.rz*d;w.position.set(b,0,x),at.add(w),u.push({mesh:w,team:y,roleIdx:_,rx:E.rx,rz:E.rz,speed:4.8+_%3*.7,phase:r*1.7+y*2.1+_*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=Hp();g.position.set(l,1.2,c),at.add(g),Pu.push({bounds:{minX:o.x,maxX:a.x,minZ:o.z,maxZ:a.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new O(l,3.25,o.z+.6),hoopSouth:new O(l,3.25,a.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new O(l,1.2,c),flightEnd:new O(l,1.2,c),nextCarrierIdx:0})})}function vM(i,e){for(let t of Pu){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((o,a)=>{let l=o.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=o.rx*n.cw*(l?.95:.72),d=Math.abs(o.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+o.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+o.phase)*1.15;a===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+o.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-o.mesh.position.x,y=f-o.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,o.speed*i);o.mesh.position.x+=g/p*m,o.mesh.position.z+=y/p*m,o.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+o.phase)*.45;o.mesh.userData.legL.rotation.x=M,o.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;o.mesh.rotation.y=Math.atan2(n.cx-o.mesh.position.x,m-o.mesh.position.z),o.mesh.userData.legL.rotation.x=0,o.mesh.userData.legR.rotation.x=0}if(a===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)o.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,o.mesh.userData.armL.rotation.x=-2.4,o.mesh.userData.armR.rotation.x=-2.4;else{o.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+o.phase)*.25;o.mesh.userData.armL.rotation.x=m,o.mesh.userData.armR.rotation.x=a===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let o=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,a=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+a*.65,.36+o,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function bM(i){br.length=0,Iu.length=0,Lu.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([o,a])=>{let l=ke(o,a,i);return new O(l.x,0,l.z)}),n=new ir(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((o,a)=>{let l=Np(o.color);at.add(l),l.userData.litMaterials&&Iu.push(...l.userData.litMaterials),l.userData.headlightCones&&Lu.push(...l.userData.headlightCones);let c=n.getPointAt(o.startU),h=n.getTangentAt(o.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),br.push({mesh:l,curve:n,totalLen:s,u:o.startU,speedMps:o.speedMps,phase:a*2.1})})}function wM(i,e){if(!br.length)return;let t=.62;for(let n of br){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),o=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(o.x,o.z);let a=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=a;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function SM(i){let e=ke(.347,.236,i),t=Wt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Wt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Wt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],o=new U({color:16246468}),a=16;for(let E=0;E<a;E++){let _=new T(new pe(.045,.045,1,6),o);at.add(_),r.push(_)}at.add(t,n,s),Er.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=ke(.347,.194,i),c=Wt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Wt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=Wt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new U({color:16018565}),new U({color:16240455})].map(E=>{let _=new T(new pe(.032,.032,1,6),E),w=new T(new pe(.032,.032,1,6),E);return at.add(_,w),{segA:_,segB:w}});at.add(c,h,d),Er.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=ke(.3522,.157,i),y=Wt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),at.add(y);let p=[ke(.3522,.157,i),ke(.347,.156,i),ke(.3465,.146,i),ke(.347,.162,i),ke(.3465,.171,i),ke(.35,.168,i),ke(.348,.157,i),ke(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,_)=>{let w=ke(E.u,E.v,i),b=Wt(E);return b.position.set(w.x,0,w.z),b.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,at.add(b),{mesh:b,baseX:w.x,baseZ:w.z,peekDirX:E.peekDirX,phase:_*1.9}});Er.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function bu(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,o,1);let a=new O(n/o,s/o,r/o);i.quaternion.setFromUnitVectors(new O(0,1,0),a)}function TM(i,e){let t=Er.jumpRope;if(t){let r=e*5,o=Math.sin(r),a=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+o*.65,t.turnerN.userData.armR.rotation.z=-.25+a*.35,t.turnerS.userData.armR.rotation.x=-.8+o*.65,t.turnerS.userData.armR.rotation.z=-.25+a*.35;let{x:l,z:c}=t.center,h=1.05+o*.24,d=a*.26,u=t.ropeSegs.length,f=[];for(let p=0;p<=u;p++){let m=p/u,M=Math.sin(m*Math.PI),E=l+d+a*1.48*M,_=Math.max(.08,h+.35*M+o*1.38*M),w=c-2.15+4.3*m;f.push(new O(E,_,w))}for(let p=0;p<u;p++)bu(t.ropeSegs[p],f[p],f[p+1]);let g=Math.max(0,-o-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Er.rubberBand;if(n){let r=e*4.4,o=Math.abs(Math.sin(r)),a=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+a*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=o*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+o*.45,n.jumper.userData.armR.rotation.z=-.35-o*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-o)*.12;[-.24,.24].forEach((u,f)=>{let g=new O(l+u,h,c-2.28),y=new O(l+u,h,c+2.28),p=f===0&&a<0||f===1&&a>=0?d:0,m=new O(l+u+a*.08,h-p,n.jumper.position.z);bu(n.bands[f].segA,g,m),bu(n.bands[f].segB,m,y)})}let s=Er.hideSeek;if(s){let r=e%14,o=r<5,a=s.seeker;if(o)a.position.set(s.countSpot.x,0,s.countSpot.z),a.rotation.y=Math.PI*.5,a.userData.root.position.y=0,a.userData.armL.rotation.x=-2.25,a.userData.armR.rotation.x=-2.25,a.userData.armL.rotation.z=-.35,a.userData.armR.rotation.z=.35,a.userData.legL.rotation.x=0,a.userData.legR.rotation.x=0,a.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],p=g.x+(y.x-g.x)*f,m=g.z+(y.z-g.z)*f;a.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(a.rotation.y=Math.atan2(M,E));let _=Math.sin(e*11);a.userData.root.position.y=Math.abs(_)*.12,a.userData.legL.rotation.x=_*.65,a.userData.legR.rotation.x=-_*.65,a.userData.armL.rotation.x=-_*.55,a.userData.armR.rotation.x=_*.55,a.userData.armL.rotation.z=.12,a.userData.armR.rotation.z=-.12,a.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(a.position.x-l.baseX,a.position.z-l.baseZ),h=!o&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=o?-2.2:-.35,l.mesh.userData.armR.rotation.z=o?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function RM(i){let e=ke(.691,.232,i),t=new U({color:14232610}),n=new U({color:16042056}),s=new U({color:3811876}),r=new O(e.x-1.35,0,e.z+.55),o=new T(new pe(.16,.2,.56,10),t);o.position.set(r.x,.28,r.z);let a=new T(new pe(.175,.175,.12,10),n);a.position.set(r.x,.36,r.z),at.add(o,a);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let B=new T(new rt(.095,6,6),new Ft({color:c[N%c.length]}));at.add(B),l.push({mesh:B,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new O(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let B=new T(new pe(.055,.055,.26,6),t);B.rotation.z=Math.PI/2,B.rotation.y=N%2===0?.55:-.55,B.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),at.add(B)}for(let N=0;N<20;N++){let B=N*2.399%(Math.PI*2),q=.4+N*37%10*.16,J=new T(new te(.14,.02,.09),N%4===0?n:t);J.position.set(h.x+Math.cos(B)*q,.02,h.z+Math.sin(B)*q),J.rotation.y=B,at.add(J)}let d=new T(new rt(.45,8,8),new Ft({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new T(new dn(.65,1),new U({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),at.add(d,u);let f=new O(e.x,0,e.z-.35),g=new T(new pe(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),at.add(g);let y=new T(new pe(.1,.13,.52,8),new Ft({color:16769126})),p=new T(new Kt(.18,1.35,8),new Ft({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),at.add(y);let m=new T(new rt(.75,10,10),new Ft({color:16770170,transparent:!0,opacity:.95}));m.position.set(f.x,.45,f.z),at.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],_=24;for(let N=0;N<_;N++){let B=Math.acos(1-2*(N+.5)/_),q=Math.PI*(1+Math.sqrt(5))*N,J=Math.sin(B)*Math.cos(q),Ee=Math.cos(B),G=Math.sin(B)*Math.sin(q),oe=new Ft({color:E[N%E.length],transparent:!0,opacity:1}),ge=new T(new rt(.24,7,7),oe);at.add(ge),M.push({mesh:ge,dir:new O(J,Ee,G),speed:4.8+N%3*.9})}let w=Wt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});at.add(w);let x=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,B)=>{let q=Wt({...N,scale:.98}),J=e.x+N.dx,Ee=e.z+N.dz;return q.position.set(J,0,Ee),q.rotation.y=Math.atan2(e.x-J,e.z-Ee),at.add(q),{mesh:q,phase:B*1.15}});vs.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:w,watchers:x};let v=ke(.691,.192,i),C=new U({color:9403490}),R=new U({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,B])=>{let q=new T(new pe(.24,.28,.04,12),R);q.position.set(v.x+N,.02,v.z+B);let J=new T(new pe(.16,.16,.05,10),C);J.position.set(v.x+N,.025,v.z+B),at.add(q,J)});let H=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],V=(N,B,q)=>{let J=new T(new rt(.115,10,10),new U({color:N,emissive:N,emissiveIntensity:.18}));return J.position.set(B,.115,q),J.castShadow=!0,at.add(J),J},I=V(H[0],v.x-.9,v.z),F=V(H[1],v.x+.15,v.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,B],q)=>{V(H[(q+2)%H.length],v.x+N,v.z+B)});let D=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,B)=>{let q=Wt({...N,scale:.98}),J=1.55,Ee=v.x+Math.cos(N.ang)*J,G=v.z+Math.sin(N.ang)*J;return q.position.set(Ee,0,G),q.rotation.y=Math.atan2(v.x-Ee,v.z-G),q.userData.root.position.y=-.3,q.userData.legL.rotation.x=-.78,q.userData.legR.rotation.x=-.78,at.add(q),{mesh:q,x:Ee,z:G,phase:B*1.5}});vs.marbles={center:v,kids:D,shooterMarble:I,targetMarble:F},vs.chickenFights=[],[{center:ke(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:ke(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let B=Wt({...N.a,scale:1.02}),q=Wt({...N.b,scale:1.02});B.rotation.y=0,q.rotation.y=Math.PI,[B,q].forEach(J=>{J.userData.legR.rotation.x=-1.32,J.userData.legR.rotation.z=-.45,J.userData.armL.rotation.x=-.95,J.userData.armR.rotation.x=-.95,J.userData.armL.rotation.z=-.22,J.userData.armR.rotation.z=.22}),at.add(B,q),vs.chickenFights.push({center:N.center,kidA:B,kidB:q,phase:N.phase})})}function AM(i,e){let t=vs.fireworks;if(t){for(let E of t.fountainSparks){let _=(e*1.85+E.seed)%1,w=.56+Math.sin(_*Math.PI)*E.maxH,b=_*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*b,w,t.fountPos.z+Math.sin(E.ang+e*1.4)*b),E.mesh.scale.setScalar(Math.max(.15,(1-_)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let o=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+o*.8,.6+o*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+o*1.9),t.crackerSmoke.material.opacity=.45*(1-o);let a=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(a<.9){let E=Math.min(1,a/.45);u.position.set(l+(h-l)*E,0,c+(d-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(a<1.55){let E=(a-.9)/.65;u.position.set(h+(l-h)*E,0,d+(c-d)*E),u.rotation.y=Math.PI;let _=Math.sin(e*18);u.userData.root.position.y=Math.abs(_)*.16,u.userData.legL.rotation.x=_*.78,u.userData.legR.rotation.x=-_*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=a>2.55?Math.max(0,Math.sin((a-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=a>=1.5&&a<1.9;if(t.etjGroundFlash.visible=f,f){let E=(a-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=a>=1.72&&a<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(a-1.72)/.8299999999999998,_=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+_*(y-.5),t.etjPos.z)}let p=a>=2.55&&a<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let _=(a-2.55)/1.7000000000000002,w=(1-Math.pow(1-_,2.2))*E.speed,b=_*_*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*w,y+E.dir.y*w-b,t.etjPos.z+E.dir.z*w),E.mesh.scale.setScalar(Math.max(.15,(1-_*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-_*_)}let m=a>=1.35&&a<2.65,M=a>=1.85&&a<4.15;for(let E of t.watchers){let _=E.mesh.userData;m?(_.armL.rotation.x=-2.35,_.armR.rotation.x=-2.35,_.armL.rotation.z=-.35,_.armR.rotation.z=.35):(_.armL.rotation.x=p?-2.7:-.25,_.armR.rotation.x=p?-2.7:-.25,_.armL.rotation.z=p?.45:.15,_.armR.rotation.z=p?-.45:-.15),_.headGroup.rotation.x=M?-.48:0;let w=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;_.root.position.y=w}}let n=vs.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,o=e%2.4/2.4,a=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=o>.32&&o<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(a.x-n.center.x)*.62,c=n.center.z+(a.z-n.center.z)*.62,h=n.center.x+(n.center.x-a.x)*.08,d=n.center.z+(n.center.z-a.z)*.08,u=n.center.x+(n.center.x-a.x)*.55,f=n.center.z+(n.center.z-a.z)*.55;if(o<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(o<.62){let g=(o-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(o-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of vs.chickenFights){let r=(e+s.phase)%2.2,o=1.25,a=0,l=0;if(r<1.1){let c=r/1.1;o=1.25-c*.72,a=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;o=.53+Math.sin(c*Math.PI)*.12,a=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;o=.53+c*.72,a=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-o),s.kidB.position.set(s.center.x,0,s.center.z+o),s.kidA.userData.root.position.y=a,s.kidB.userData.root.position.y=a,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function CM(i){ei.barsPlayers=[],ei.ringsPlayer=null,ei.spectators=[];let e=ht&&ht.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=ke(t.u,t.v,i),o=2.26*(t.scale||1.12),a=Wt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=o-.62*l;a.position.set(s.x,c,s.z),a.rotation.y=0,a.userData.armL.rotation.z=-.3,a.userData.armR.rotation.z=.3,at.add(a),ei.barsPlayers.push({mesh:a,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Wt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,at.add(h),ei.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=ke(n.u,n.v,i),r=n.scale||1,o=s.x-2.4*r,a=s.z,l=1.92*r,c=Wt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(o,d,a),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,at.add(c),ei.barsPlayers.push({mesh:c,baseX:o,baseY:d,baseZ:a,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=Wt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(u,m,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,at.add(y),ei.ringsPlayer={mesh:y,baseX:u,baseY:m,baseZ:f};let M=Wt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,f+2.35),M.rotation.y=Math.PI,at.add(M),ei.spectators.push({mesh:M,phase:2.1})}}function PM(i,e){for(let n of ei.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),o=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-o,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ei.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ei.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function IM(i){kn.grannies=[],kn.iceBuyerKid=null,kn.coalTrikes=[],kn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((a,l)=>{let c=Up(a.variant),h=ke(a.u,a.v,i);c.position.set(h.x,0,h.z),c.rotation.y=a.rotY,at.add(c),kn.grannies.push({mesh:c,phase:l*1.6})});let t=Wt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=ke(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,at.add(t),kn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((a,l)=>{let c=ke(a.u1,a.v1,i),h=ke(a.u2,a.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=Fp(a.shirt);at.add(u),kn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:a.startT,dir:a.dir,lane:a.lane,speedMps:a.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((a,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?Wt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Op({...c,scale:c.isElder?.94:1}),u=ke(a.u1,a.v1,i),f=ke(a.u2,a.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;at.add(d),kn.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:a.t,dir:a.dir,lane:a.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function LM(i,e){for(let t of kn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(kn.iceBuyerKid){let t=kn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of kn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of kn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function DM(i){Du.length=0;let e=(ht&&ht.buildings||[]).find(o=>o.type==="auditorium");if(!e)return;let t=ke(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((o,a)=>{let l=o.kind==="child"?Wt({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isGirl:!!o.isGirl,hasCap:!!o.hasCap,capHex:o.capHex,scale:.96}):Bp({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isWoman:!!o.isWoman,scale:1}),c=n+o.dx,h=s+o.dz;l.position.set(c,.14,h);let d=o.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,at.add(l),Du.push({mesh:l,role:o.role,baseX:c,baseZ:h,baseRotY:d,phase:a*1.35})})}function HM(i,e){for(let t of Du){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ti={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},NM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],BM=(()=>{let i={};return Object.keys(ti).forEach(e=>{i[e]=[]}),NM.forEach(([e,t])=>{let n=ti[e],s=ti[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function dm(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ti)){let o=Math.hypot(r.u-i,r.v-e);o<n&&(n=o,t=s)}return t}function UM(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ti).forEach(a=>{t[a]=1/0}),t[i]=0;;){let a=null,l=1/0;for(let c of Object.keys(ti))!s.has(c)&&t[c]<l&&(l=t[c],a=c);if(!a||a===e)break;s.add(a);for(let c of BM[a]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=a)}}let r=[],o=e;for(;o&&(r.push(o),o!==i);)o=n[o];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function fm(i){if(!ht)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(ht.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let o=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!o)return;let a=n[r.id]||dm(r.u,r.v),l=ti[a],c=ke(l.u,l.v,i),h=ke(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:o,nodeId:a,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let o=ti[r.nodeId];o&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:ke(o.u,o.v,i),lookPos:ke(r.lookU,r.lookV,i)})}),e}function xc(i){let e=[...gt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function pm(i){return gt.agents.find(e=>e.id===i)||null}function FM(){if(!ht||!gt.agents.length)return;let i=ht.meta.worldSize||600;gt.stops=fm(i),gt.agents.forEach(e=>{if(e.targetStop){let t=gt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}xc(e),wr(e)}),Ts()}function Gu(i){if(!i||!gt.stops.length)return;i.queue.length||xc(i);let e=i.queue.shift();i.queue.length||xc(i),i.nextPreviewStop=i.queue[0]||null;let t=ht.meta.worldSize||600,n=sc(i.pos.x,i.pos.z,t),s=i.currentNodeId||dm(n.u,n.v),r=UM(s,e.nodeId),o=[];r.forEach((a,l)=>{let c=ti[a];if(!c)return;let h=ke(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||o.push({x:h.x,z:h.z,nodeId:a})}),o.length===0&&o.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=o,i.pathIdx=0,i.mode="walk",wr(i),gt.followedId===i.id&&Ts()}function wr(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=Ms(i.name),s=Ms(e),r=gt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">⭐ 管理员</span><span>${n} · ${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Ts(){gt.agents.forEach(wr);let i=document.getElementById("roamerHud");if(!i)return;let e=gt.followedId?pm(gt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=Ms(e.targetStop?e.targetStop.label:"大院街区"),n=Ms(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`⭐ 管理员 · ${Ms(e.name)}`:e.isMine?`✨ 我的小人 · ${Ms(e.name)}`:`🚶 老街坊 · ${Ms(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,a=ts()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=gt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${gt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${a}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),d=document.getElementById("btnRoamerOpenMine"),u=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{Gu(e)}),h&&(h.onclick=()=>{let f=gt.agents.findIndex(y=>y.id===e.id),g=gt.agents[(f+1)%gt.agents.length];g&&Rs(g.id)}),d&&(d.onclick=()=>{Nu()}),u&&(u.onclick=()=>{Sr()})}function Rs(i=gc){let e=pm(i)||gt.agents[0];if(!e||!e.mesh)return;kt!=="orbit"&&Cs("orbit"),mi(),gt.followedId=e.id,Tc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;Hi([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Ts();let n=e.isAdmin?`管理员 · ${e.name}`:e.name;hn(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Sr(i=!1){gt.followedId&&(gt.followedId=null,(Ec==="lm_roamer"||Ec==="lm_my_roamer")&&Tc(""),Ts(),i||hn("已退出跟拍，大家会继续在大院里自由溜达"))}function mm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:o}){let a=gu(n?"admin":t);at.add(a);let l=ti[r]||ti.ew_7,c=ke(l.u,l.v,o),h=new O(c.x,0,c.z);a.position.copy(h);let d=document.createElement("button");d.className="roamer-pin",d.title=n?"点击跟着管理员「潘强」逛大院":`点击跟着「${e}」逛大院`,d.onclick=f=>{f.stopPropagation(),Rs(i)},document.body.appendChild(d);let u={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:a,pinEl:d,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(xc(u),n){let f=u.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(f>0){let[g]=u.queue.splice(f,1);u.queue.unshift(g)}}return Gu(u),u}function gm(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function OM(i){gt.agents.forEach(gm),gt.agents=[],gt.stops=fm(i);let e=mm({id:gc,name:"潘强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});gt.agents.push(e),Li&&Array.isArray(Li.roamers)&&xm(Li.roamers)}function xm(i=[]){if(!ht)return;let e=ht.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(a=>a&&!a.hidden).slice(0,20),n=ts();n&&!t.some(a=>a.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(Oo(null),n=null));let s=n?n.id:null,r=new Set(t.map(a=>a.id)),o=[];gt.agents.forEach(a=>{a.isAdmin||r.has(a.id)?o.push(a):(gt.followedId===a.id&&(gt.followedId=null),gm(a))}),gt.agents=o,t.forEach((a,l)=>{let c=!!(s&&a.id===s);c&&n&&(n.name!==a.name||n.style!==a.style)&&Oo({...n,name:a.name,style:a.style});let h=gt.agents.find(d=>d.id===a.id);if(h){if(h.name=a.name,h.isMine=c,h.style!==a.style){h.style=a.style;let d=h.pos.clone(),u=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let f=gu(a.style);f.position.copy(d),f.rotation.y=u,at.add(f),h.mesh=f}wr(h)}else{let d=jp[l%jp.length],u=mm({id:a.id,name:a.name,style:a.style,isAdmin:!1,isMine:c,spawnNodeId:d,W:e});gt.agents.push(u)}}),Vu(),Ts(),Wu()}function kM(i,e){let t=(n,s,r)=>{let o=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+o*Math.min(1,r)};for(let n of gt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,o=n.pos.x,a=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,wr(n),gt.followedId===n.id&&Ts();else{let h=c.x-n.pos.x,d=c.z-n.pos.z,u=Math.hypot(h,d),f=n.speed*i;if(u<=f+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,wr(n),gt.followedId===n.id&&Ts());else{n.pos.x+=h/u*f,n.pos.z+=d/u*f;let y=Math.atan2(h,d);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&Gu(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(gt.followedId===n.id&&kt==="orbit"){let c=n.pos.x-o,h=n.pos.z-a;tn?(tn.endPos.x+=c,tn.endPos.z+=h,tn.endLook.x+=c,tn.endLook.z+=h):(Ct.position.x+=c,Ct.position.z+=h,Bt.target.x+=c,Bt.target.z+=h)}}}var Di=document.getElementById("roamerLoginOverlay"),Qp=document.getElementById("closeRoamerModalBtn"),cc=document.getElementById("roamerModalTitle"),hc=document.getElementById("roamerModalSub"),ui=document.getElementById("roamerNameInput"),yc=document.getElementById("roamerStyleGrid"),ji=document.getElementById("btnRoamerSave"),xr=document.getElementById("btnRoamerFollowMine"),Qi=document.getElementById("btnRoamerLeave"),mc=["blue","red","orange","purple","khaki","green"],Tr="blue",Mr=!1;function ym(){yc&&(yc.innerHTML=mc.map(i=>{let e=ys[i];return`
      <button type="button" class="roamer-style-chip ${i===Tr?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Nu(){if(!Di)return;let i=ts();if(i)cc&&(cc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),hc&&(hc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),ui&&(ui.value=i.name||""),Tr=mc.includes(i.style)?i.style:"blue",ji&&(ji.textContent="💾 保存修改"),xr&&(xr.style.display="inline-flex"),Qi&&(Qi.style.display="inline-flex");else{if(cc&&(cc.textContent="🚶 报到入园 · 起个名字去溜达"),hc&&(hc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),ui){let e=document.getElementById("ugcHomeName");ui.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Tr=mc[Math.floor(Math.random()*mc.length)],ji&&(ji.textContent="🚶 登录并出发溜达"),xr&&(xr.style.display="none"),Qi&&(Qi.style.display="none")}ym(),Di.classList.add("open"),setTimeout(()=>{ui&&ui.focus()},60)}function As(){Di&&Di.classList.remove("open")}yc&&yc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Tr=e.getAttribute("data-rstyle"),ym())});Qp&&(Qp.onclick=As);Di&&Di.addEventListener("click",i=>{i.target===Di&&As()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Di&&Di.classList.contains("open")&&As()});xr&&(xr.onclick=()=>{let i=ts();As(),i&&Rs(i.id)});ji&&(ji.onclick=async()=>{if(Mr)return;let i=ui?ui.value.trim():"";if(i.length<1||i.length>12){hn("请给自己起个名字（1~12个字）"),ui&&ui.focus();return}let e=ts();Mr=!0,ji.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Tr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");Oo({...e,name:n.item.name,style:n.item.style}),await nn.reload(!0),As(),Rs(e.id),hn(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Tr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");Oo({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await nn.reload(!0),As(),Rs(n.item.id),hn(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){hn(`操作失败：${t.message}`)}finally{Mr=!1,ji.disabled=!1}});Qi&&(Qi.onclick=async()=>{let i=ts();if(!(!i||Mr)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){Mr=!0,Qi.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}Oo(null),gt.followedId===i.id&&Sr(!0),await nn.reload(!0),As(),hn(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){hn(`退出失败：${e.message}`)}finally{Mr=!1,Qi.disabled=!1}}});function GM(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Vt;t.setAttribute("position",new an(e,3));let n=new tr({color:16777215,size:2.3,transparent:!0,opacity:.85});es=new qr(t,n),es.visible=!1,Gn.add(es)}function zu(i,e=!1){bc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;Gn.background.setHex(n.sky),Gn.fog.color.setHex(n.sky),Gn.fog.density=n.fogDensity,In.color.setHex(n.sunColor),In.intensity=n.sunInt,In.position.set(...n.sunPos),uc.color.setHex(n.hemiSky),uc.groundColor.setHex(n.hemiGround),uc.intensity=n.hemiInt,Cu&&Cu.material.color.setHex(n.snow?15199730:15196105),Jt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Jt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),Iu.forEach(r=>{r.emissiveIntensity=n.emissive}),Lu.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Jt.foliageMaterials.forEach((r,o)=>{n.foliageMode==="autumn"?r.color.setHex(s[o%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Jt.snowMeshes.forEach(r=>{r.visible=n.snow}),es&&(es.visible=n.snow),rm&&rm.setSeason(i),e||hn(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var ko=document.getElementById("pinLayer"),Bu=[];function zM(){if(ko.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Bu.length=0,!ht)return;let i=ht.meta.worldSize||600;ht.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,n.onclick=o=>{o.stopPropagation(),kt==="ugc"?nn.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(Em(e),Uu(e))},ko.appendChild(n);let{x:s,z:r}=ke(e.u,e.v,i);Bu.push({el:n,pos:new O(s,(e.height||10)+5.5,r),building:e})})}function VM(i){for(Li=i||{homes:[],props:[]};Es.children.length;)Es.remove(Es.children[0]);if(fc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),fc.length=0,!ht)return;let e=ht.meta.worldSize||600;(Li.props||[]).forEach(t=>{if(t.hidden)return;let n=kp(t,e,Jt);Es.add(n)}),(Li.homes||[]).forEach(t=>{if(t.hidden)return;let n=Gp(t,e);Es.add(n);let s=mr(t.avatar),r=document.createElement("button");r.className="home-pin";let o=t.address?`${t.name} · ${t.address}`:t.name;r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${o}</span>`,r.onclick=c=>{c.stopPropagation(),nn.openHomeDetail(t);let{x:h,z:d}=ke(t.u,t.v,e);Hi([h+28,28,d+34],[h,(t.y||4)*.6,d])},ko.appendChild(r);let{x:a,z:l}=ke(t.u,t.v,e);fc.push({el:r,pos:new O(a,(Number(t.y)||4.2)+2.6,l),item:t})}),xm(Li.roamers||[]),zu(bc,!0),Wu()}function WM(){let i=window.innerWidth,e=window.innerHeight,t=new O;for(let n of gt.agents)if(!(!n.pinEl||!n.mesh))if(kt!=="orbit"&&kt!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(Ct),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!hm){ko.style.display="none";return}ko.style.display="block";for(let n of Bu){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of fc){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var pi=document.getElementById("memoryCard"),ws=document.getElementById("photoLightbox"),XM=document.getElementById("lightboxImg"),qM=document.getElementById("lightboxCaption"),_m=null,vn=[],di=0;function wc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),o=vn[di]||vn[0];i.src=o.src,e.textContent=o.caption||"老社区实拍记忆";let a=vn.length>1;t.style.display=a?"block":"none",n.style.display=a?"block":"none",s.style.display=a?"inline-block":"none",s.textContent=`${di+1} / ${vn.length}`,r.innerHTML="",r.style.display=a?"flex":"none",a&&vn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===di?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{di=c,wc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{vn.length<=1||(di=(di-1+vn.length)%vn.length,wc())};document.getElementById("btnNextPhoto").onclick=()=>{vn.length<=1||(di=(di+1)%vn.length,wc())};document.getElementById("memPhoto").onclick=()=>{let i=vn[di];i&&(XM.src=i.src,qM.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,ws.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>ws.classList.remove("open");ws.addEventListener("click",i=>{i.target===ws&&ws.classList.remove("open")});function Em(i){_m=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=pi.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?vn=e.photos:e.photo?vn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:vn=[],di=0,t&&(t.style.display=vn.length>0?"block":"none"),vn.length>0&&wc(),pi.classList.add("open")}document.getElementById("closeMemoryBtn").onclick=()=>{pi.classList.remove("open"),mi()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(ws.classList.contains("open")?ws.classList.remove("open"):pi.classList.contains("open")?pi.classList.remove("open"):kt==="ugc"&&Cs("orbit"),nn.closeDetail())});var em=document.getElementById("btnMarkHomeHere");em&&(em.onclick=()=>{let i=_m;pi.classList.remove("open"),Cs("ugc"),i&&nn.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function mi(){um=null,Bo&&(Gn.remove(Bo),Bo=null)}function Go(i){mi(),um=i;let e=pc.get(i);e&&(Bo=new xo(e,14175285),Gn.add(Bo))}var gr=new mo,wu=new Te,vr={x:0,y:0,button:-1},fi=new Map,_c=!1,yr=0;function Mm(){Sr(!0),kt==="walk"&&Cs("orbit"),mi(),Tc("lm_all"),Hi([12,565,445],[12,0,-4]),hn("已显示全院全景")}Xt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});Xt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});Xt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});Xt.domElement.addEventListener("pointerdown",i=>{if(tn=null,vr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(fi.set(i.pointerId,{x:i.clientX,y:i.clientY}),fi.size>=2){_c=!0,xe.dragging=!1;let e=Array.from(fi.values());yr=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else _c=!1,kt==="walk"&&(xe.dragging=!0,xe.lastX=i.clientX,xe.lastY=i.clientY);return}kt==="walk"&&(i.button===0||i.button===1)&&(xe.dragging=!0,xe.lastX=i.clientX,xe.lastY=i.clientY)});Xt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&fi.has(i.pointerId)&&(fi.set(i.pointerId,{x:i.clientX,y:i.clientY}),kt==="walk"&&fi.size===2)){let e=Array.from(fi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(yr>0&&Math.abs(t-yr)>1.5){let n=yr/Math.max(10,t);xe.firstPerson?xe.targetFpFov=Math.max(22,Math.min(72,xe.targetFpFov*n)):xe.targetCamDist=Math.max(6,Math.min(95,xe.targetCamDist*n)),yr=t}return}if(kt==="walk"&&xe.dragging){let e=i.clientX-xe.lastX,t=i.clientY-xe.lastY;xe.lastX=i.clientX,xe.lastY=i.clientY,xe.yaw-=e*.0055,xe.pitch=Math.max(-.55,Math.min(.35,xe.pitch-t*.0035))}});var vm=i=>{i.pointerType==="touch"?(fi.delete(i.pointerId),fi.size<2&&(yr=0),fi.size===0&&(xe.dragging=!1,setTimeout(()=>{_c=!1},120))):xe.dragging=!1,i.button===2&&vr.button===2&&Math.hypot(i.clientX-vr.x,i.clientY-vr.y)<=8&&i.target===Xt.domElement&&Mm()};window.addEventListener("pointerup",vm);window.addEventListener("pointercancel",vm);Xt.domElement.addEventListener("click",i=>{if(i.button!==0||_c||Math.hypot(i.clientX-vr.x,i.clientY-vr.y)>9)return;let e=Xt.domElement.getBoundingClientRect();if(wu.x=(i.clientX-e.left)/e.width*2-1,wu.y=-((i.clientY-e.top)/e.height)*2+1,gr.setFromCamera(wu,Ct),kt==="ugc"){if(nn.getActiveTab()==="home"){let o=gr.intersectObjects(Ki.children,!0);if(o.length>0){let a=o[0].object;for(;a&&!a.userData.kind;)a=a.parent;if(a&&a.userData.kind==="building"){let l=a.userData.item,c=o[0].point,{u:h,v:d}=sc(c.x,c.z,ht.meta.worldSize);Go(l.id),nn.handleMapPick({u:h,v:d,y:(l.height||4)+.4,buildingName:l.name});return}}}let r=gr.intersectObjects(Yt.children,!0);if(r.length>0){let o=r[0].point,{u:a,v:l}=sc(o.x,o.z,ht.meta.worldSize);if(nn.handleMapPick({u:a,v:l,y:.4,buildingName:""}))return}return}let t=gr.intersectObjects(Es.children,!0);if(t.length>0){let s=t[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="ugc_home"){pi.classList.remove("open"),nn.openHomeDetail(s.userData.item);return}if(s&&s.userData.kind==="ugc_prop"){pi.classList.remove("open"),nn.openPropDetail(s.userData.item);return}}let n=gr.intersectObjects(Ki.children,!0);if(n.length>0){let s=n[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="building"){let r=s.userData.item;nn.closeDetail(),Go(r.id),Em(r);return}}if(kt==="orbit"&&(mi(),nn.closeDetail()),kt==="walk"){let s=gr.intersectObjects(Yt.children,!0);if(s.length>0){let r=s[0].point,o=ht.meta.worldSize/2-8;xe.targetPoint=new O(Math.max(-o,Math.min(o,r.x)),0,Math.max(-o,Math.min(o,r.z)))}}});var YM=document.getElementById("walkHint");function Cs(i){if(i!=="orbit"&&Sr(!0),kt=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),nn.show(i==="ugc"),YM.style.display=i==="walk"?"flex":"none",i==="walk")Bt.enabled=!1,pi.classList.remove("open"),nn.closeDetail(),mi(),xe.mesh&&(xe.mesh.visible=!xe.firstPerson,xe.mesh.position.copy(xe.pos)),hn("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Bt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-e)>.1&&(Ct.fov=e,Ct.updateProjectionMatrix()),xe.targetPoint=null,xe.mesh&&(xe.mesh.visible=!1),i==="ugc"?(pi.classList.remove("open"),nn.closeDetail(),hn("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):mi()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>Cs(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(xe.firstPerson=!xe.firstPerson,xe.mesh&&kt==="walk"&&(xe.mesh.visible=!xe.firstPerson),!xe.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-i)>.1&&(Ct.fov=i,Ct.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=xe.firstPerson?"切第三人称小人":"切第一人称视角"};function Sc(i){if(kt==="walk")if(xe.firstPerson)xe.targetFpFov=Math.max(22,Math.min(72,xe.targetFpFov+i*5));else{let e=i>0?1.22:.82;xe.targetCamDist=Math.max(6,Math.min(95,xe.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Sc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Sc(1);Xt.domElement.addEventListener("wheel",i=>{if(tn=null,kt!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Sc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(xe.keys.w=!0,xe.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(xe.keys.s=!0,xe.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(xe.keys.a=!0,xe.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(xe.keys.d=!0,xe.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(xe.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(xe.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(xe.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(xe.keys.d=!1)});function Hi(i,e){if(kt==="walk"){xe.pos.set(e[0],0,e[2]+18),xe.targetPoint=null;return}tn={startPos:Ct.position.clone(),endPos:new O(...i),startLook:Bt.target.clone(),endLook:new O(...e),t:0}}function Uu(i,e=!0){if(!i)return;let{x:t,z:n}=ke(i.u,i.v,ht.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),o=Math.max(30,Math.min(115,r*.95+16)),a=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));Hi([t+a,l,n+o],[t,s*.42,n]),e&&kt!=="walk"&&Go(i.id)}var Ec="lm_all";function Tc(i){Ec=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Vu(){let i=document.getElementById("landmarkBar");if(!i||!ht)return;i.innerHTML="";let e=ht.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,o,a,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Ec===r?" active":""),d.dataset.lmId=r,d.title=a,d.innerHTML=`<span>${o}</span><span>${a}</span>`,d.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Sr(!0),Tc(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(ht.landmarks||[]).forEach((r,o)=>{let a=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(a=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",a,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(mi(),br.length>0)){let c=br[0].mesh.position;Hi([c.x+30,22,c.z+34],[c.x,2.2,c.z]),hn("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){Uu(l,!0);return}Hi(r.cam,r.look),kt!=="walk"&&Go(l.id);return}mi(),Hi(r.cam,r.look)}),o===0){s("lm_roamer","🚶","跟着潘强溜达",!1,()=>{gt.followedId===gc?Sr():Rs(gc)},"is-roamer");let c=ts(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let d=ts();d?gt.followedId===d.id?Nu():Rs(d.id):Nu()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let o=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",a=o.length>10?o.slice(0,10)+"…":o,l=`lm_custom_${r.id}`;s(l,"📌",a,!0,()=>{Uu(r,!0)})})}var Ss=document.getElementById("landmarkBar"),tm=document.getElementById("lmScrollLeft"),nm=document.getElementById("lmScrollRight");tm&&Ss&&(tm.onclick=()=>{Ss.scrollBy({left:-260,behavior:"smooth"})});nm&&Ss&&(nm.onclick=()=>{Ss.scrollBy({left:260,behavior:"smooth"})});Ss&&Ss.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ss.scrollLeft+=i.deltaY*.9)},{passive:!1});var Mc=document.getElementById("toggleSat");function $M(){if(!fn||!fn.userData||fn.userData.satLoaded)return;fn.userData.satLoaded=!0;let e=new lo().load(fn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=ft,e.anisotropy=4,fn.material.map=e,fn.material.needsUpdate=!0}function bm(){let i=dc&&Fo>.01;Mc&&(Mc.checked=i),fn&&(i&&$M(),fn.material.opacity=Fo,fn.visible=i)}Mc&&Mc.addEventListener("change",i=>{dc=i.target.checked,dc&&Fo<=.01&&(Fo=.52),bm(),hn(dc?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>zu(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{hm=i.target.checked});var im=document.getElementById("toggleBillboards");im&&im.addEventListener("change",i=>{Ru=i.target.checked,Jt.billboards.forEach(e=>{e.visible=Ru})});var sm=null;function hn(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(sm),sm=setTimeout(()=>e.classList.remove("show"),2600)}function Wu(){if(!ht)return;let i=(Li.homes||[]).filter(s=>!s.hidden).length,e=(Li.props||[]).filter(s=>!s.hidden).length,t=gt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${ht.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function ZM(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(o=>!n.has(o.id));let r=new Map(t.buildings.map((o,a)=>[o.id,a]));return Object.entries(s).forEach(([o,a])=>{!a||typeof a!="object"||(r.has(o)?t.buildings[r.get(o)]=a:t.buildings.push(a))}),t}var nn=Wp({showToast:hn,onUgcChanged:i=>VM(i),onCloseMode:()=>Cs("orbit"),onOpenUgcMode:()=>Cs("ugc"),onLocateUV:(i,e)=>{if(!ht)return;let{x:t,z:n}=ke(i,e,ht.meta.worldSize||566);Hi([t+28,30,n+34],[t,3,n])}});Xp({showToast:hn,onAdminDataChanged:()=>nn.reload(!0),onLocateUV:(i,e)=>{if(!ht)return;let{x:t,z:n}=ke(i,e,ht.meta.worldSize||566);Hi([t+28,30,n+34],[t,3,n])}});var rm=$p({showToast:hn}),om=new go,Su=0;function wm(){var t;requestAnimationFrame(wm);let i=Math.min(.05,om.getDelta()),e=om.getElapsedTime();if(tn){tn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,tn.t),3);Ct.position.lerpVectors(tn.startPos,tn.endPos,n),Bt.target.lerpVectors(tn.startLook,tn.endLook,n),tn.t>=1&&(tn=null)}if(kt==="walk"){let n=24*i,s=new O(-Math.sin(xe.yaw),0,-Math.cos(xe.yaw)),r=new O(Math.cos(xe.yaw),0,-Math.sin(xe.yaw)),o=new O;xe.keys.w&&o.add(s),xe.keys.s&&o.sub(s),xe.keys.a&&o.sub(r),xe.keys.d&&o.add(r);let a=!1;if(o.lengthSq()>0)o.normalize().multiplyScalar(n),xe.pos.add(o),xe.mesh.rotation.y=Math.atan2(o.x,o.z),a=!0;else if(xe.targetPoint){let c=xe.targetPoint.clone().sub(xe.pos),h=c.length();h<1.2?xe.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),xe.pos.add(c),xe.yaw=Math.atan2(-c.x,-c.z),xe.mesh.rotation.y=Math.atan2(c.x,c.z),a=!0)}if(xe.mesh&&xe.mesh.userData&&xe.mesh.userData.legL){let c=xe.mesh.userData,h=a?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=ht==null?void 0:ht.meta)==null?void 0:t.worldSize)||600)/2-8;if(xe.pos.x=Math.max(-l,Math.min(l,xe.pos.x)),xe.pos.z=Math.max(-l,Math.min(l,xe.pos.z)),xe.mesh&&xe.mesh.position.copy(xe.pos),xe.firstPerson){xe.fpFov+=(xe.targetFpFov-xe.fpFov)*Math.min(1,i*10),Math.abs(Ct.fov-xe.fpFov)>.05&&(Ct.fov=xe.fpFov,Ct.updateProjectionMatrix()),Ct.position.set(xe.pos.x,3.2,xe.pos.z);let c=new O(xe.pos.x-Math.sin(xe.yaw)*20,3.2+Math.sin(xe.pitch)*14,xe.pos.z-Math.cos(xe.yaw)*20);Ct.lookAt(c)}else{xe.camDist+=(xe.targetCamDist-xe.camDist)*Math.min(1,i*10);let c=xe.camDist,d=c*.48+1.4-xe.pitch*(c*.55);Ct.position.set(xe.pos.x+Math.sin(xe.yaw)*c,Math.max(2.6,d),xe.pos.z+Math.cos(xe.yaw)*c),Ct.lookAt(xe.pos.x,3,xe.pos.z)}}else Bt.update();for(let n of No){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,o,a,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,o=(l[1].x-l[0].x)*n.dir,a=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,o=(m.x-p.x)*n.dir,a=(m.z-p.z)*n.dir}let c=Math.hypot(o,a)||1,h=-a/c,d=o/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(o,a);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(EM(i,e),vM(i,e),wM(i,e),TM(i,e),AM(i,e),PM(i,e),LM(i,e),HM(i,e),kM(i,e),Su+=i,Su>.42&&Jt.smokeEmitters.length>0){Su=0;for(let n of Jt.smokeEmitters){let s=new T(new dn(2.1,1),new U({color:bc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Au.add(s),lc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=lc.length-1;n>=0;n--){let s=lc[n];if(s.age+=i,s.age>=s.life){Au.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),lc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Jt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),es&&es.visible){let n=es.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,o=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,o,r)}n.needsUpdate=!0}WM(),Xt.render(Gn,Ct)}var Sm=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Sm&&document.body.classList.add("is-touch");var Uo=document.getElementById("hudTopleft"),bs=document.getElementById("btnHudCollapse"),Tu=document.getElementById("controlTipText"),_r=document.getElementById("btnTouchGestureMode"),am=document.getElementById("btnTouchZoomIn"),lm=document.getElementById("btnTouchZoomOut"),cm=document.getElementById("btnTouchOverview"),Fu="rotate",Ou=!1;function Tm(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Rm(i=!1){let e=Fu==="pan";Bt.touches=e?{ONE:Tn.PAN,TWO:Tn.DOLLY_ROTATE}:{ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},_r&&(_r.classList.toggle("is-pan",e),_r.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',_r.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Tu&&(Sm||Tm()?Tu.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Tu.textContent="左键点选/按住平移 · 中键旋转 · 滚轮缩放 · 右键全览"),i||hn(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Am(i){if(kt==="walk"){Sc(i<1?-1:1);return}tn=null;let e=Ct.position.clone().sub(Bt.target),t=Math.max(Bt.minDistance,Math.min(Bt.maxDistance,e.length()*i));e.setLength(t);let n=Bt.target.clone().add(e);tn={startPos:Ct.position.clone(),endPos:n,startLook:Bt.target.clone(),endLook:Bt.target.clone(),t:0}}_r&&(_r.onclick=()=>{Fu=Fu==="rotate"?"pan":"rotate",Rm(!1)});am&&(am.onclick=()=>Am(.74));lm&&(lm.onclick=()=>Am(1.35));cm&&(cm.onclick=()=>Mm());bs&&Uo&&(bs.onclick=()=>{Ou=!0;let i=Uo.classList.toggle("is-collapsed");bs.textContent=i?"☰":"✕"});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),xe.keys[e]=!0,xe.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),xe.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function zo(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;Ct.aspect=t,kt==="walk"&&xe.firstPerson||(Ct.fov=t<.85?52:42),Ct.updateProjectionMatrix(),Xt.setSize(i,e),Xt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Uo&&(Tm()?Ou||(Uo.classList.add("is-collapsed"),bs&&(bs.textContent="☰")):(Uo.classList.remove("is-collapsed"),Ou=!1,bs&&(bs.textContent="☰"))),Rm(!0)}window.addEventListener("resize",zo);window.addEventListener("orientationchange",()=>{setTimeout(zo,120),setTimeout(zo,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",zo);zo();async function JM(){vu=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(vu)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let o=await r.json();if(o&&o.ok&&o.overrides){let a=o.overrides;Object.keys(a.buildings||{}).length+(a.deletedIds||[]).length>0&&(e=ZM(vu,a),t=!0)}}}catch{}let n=localStorage.getItem(Jp);if(n&&!t)try{ht=JSON.parse(n)}catch{ht=e}else if(ht=e,t)try{localStorage.setItem(Jp,JSON.stringify(ht))}catch{}gM(ht),xM(),yM(),GM(),Vu(),bm(),nn.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),wm()}JM().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});KM();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
