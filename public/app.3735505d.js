(()=>{var ki=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var km=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=Zs("canvas");return i.style.display="block",i}function Wh(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function Af(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=Af(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Af(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Nr(...i){let e=i.join(" ");e in cd||(cd[e]=!0,st(...i))}function Cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Wm(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Xm(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function qm(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $m(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jm(i,e){return i+Math.random()*(e-i)}function Km(i){return i*(.5-Math.random())}function jm(i){i!==void 0&&(hd=i);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qm(i){return i*Xs}function e0(i){return i*Ks}function t0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function n0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function i0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lf(i,e){if(e.constructor===Float32Array)return i;let t=Yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function s0(){let i={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[kr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Fc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Zc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function E0(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ki,o),l===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ca);return c<t.near||c>t.far?null:{distance:c,point:ca.clone(),object:i}}function ha(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ra),i.getVertexPosition(l,oa),i.getVertexPosition(c,aa);let h=E0(i,e,t,n,ra,oa,aa,wd);if(h){let d=new F;wi.getBarycoord(wd,ra,oa,aa,d),s&&(h.uv=wi.getInterpolatedAttribute(s,o,l,c,d,new Re)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,l,c,d,new Re)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};wi.getNormal(ra,oa,aa,u.normal),h.face=u,h.barycoord=d}return h}function fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),t.distanceSqToSegment(za,Va,th,Rd)>n)return;th.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(th);if(!(c<e.near||c>e.far))return{distance:c,point:Rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Id(i,e,t,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<t){let l=new F;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Zh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Hd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function b0(i,e){let t=1-i;return t*t*e}function v0(i,e){return 2*(1-i)*i*e}function w0(i,e){return i*i*e}function Ur(i,e,t,n){return b0(i,e)+v0(i,t)+w0(i,n)}function S0(i,e){let t=1-i;return t*t*t*e}function T0(i,e){let t=1-i;return 3*t*t*i*e}function R0(i,e){return 3*(1-i)*i*i*e}function A0(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return S0(i,e)+T0(i,t)+R0(i,n)+A0(i,s)}function C0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Hf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=H0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return io(r,a,t,o,l,c,0),a}function Hf(i,e,t,n,s){let r;if(s===X0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nd(a/n|0,i[a],i[a+1],r);return r&&rr(r,r.next)&&(ro(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rr(t,t.next)||Vt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(i,e,t,n,s,r,a){if(!i)return;!a&&r&&O0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?I0(i,n,s,r):P0(i)){e.push(l.i,i.i,c.i),ro(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=L0(ds(i),e),io(i,e,t,n,s,r,2)):a===2&&D0(i,e,t,n,s,r):io(ds(i),e,t,n,s,r,1);break}}}function P0(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Hr(s,o,r,l,a,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function I0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),m=fh(f,g,e,t,n),M=fh(y,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Hr(o,h,l,d,c,u,E.x,E.y)&&Vt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Hr(o,h,l,d,c,u,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Hr(o,h,l,d,c,u,E.x,E.y)&&Vt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Hr(o,h,l,d,c,u,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function L0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rr(n,s)&&Bf(n,t,t.next,s)&&so(n,s)&&so(s,n)&&(e.push(n.i,t.i,s.i),ro(t),ro(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function D0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z0(a,o)){let l=Uf(a,o);a=ds(a,a.next),l=ds(l,l.next),io(a,e,t,n,s,r,0),io(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function H0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Hf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(G0(c))}s.sort(N0);for(let r=0;r<s.length;r++)t=B0(s[r],t);return t}function N0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function B0(i,e){let t=U0(i,e);if(!t)return e;let n=Uf(t,i);return ds(n,n.next),ds(t,t.next)}function U0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);so(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&F0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function F0(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function O0(i,e,t,n){let s=i;do s.z===0&&(s.z=fh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function fh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Nf(i,e,t,n,s,r,a,o)}function z0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!V0(i,e)&&(so(i,e)&&so(e,i)&&W0(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||rr(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function Bf(i,e,t,n){let s=Ea(Vt(i,e,t)),r=Ea(Vt(i,e,n)),a=Ea(Vt(t,n,i)),o=Ea(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&_a(i,t,e)||r===0&&_a(i,n,e)||a===0&&_a(t,i,n)||o===0&&_a(t,e,n))}function _a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ea(i){return i>0?1:i<0?-1:0}function V0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function so(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function W0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uf(i,e){let t=ph(i.i,i.x,i.y),n=ph(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nd(i,e,t,n){let s=ph(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Bd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Y0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function $0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fd(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Fd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function j0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=j0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Gd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Yd(i,e){return i.distance-e.distance}function yh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)yh(r[a],e,t,!0)}}function Qh(i,e,t,n){let s=lg(n);switch(t){case Uh:return i*e;case Oh:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case Fh:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case vo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(e,8)/2;case Al:case Cl:case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Ro:case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $l:case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(i){switch(i){case Pn:case Dh:return{byteLength:1,components:1};case dr:case Hh:case ei:return{byteLength:2,components:1};case _l:case El:return{byteLength:2,components:4};case jn:case yl:case Qn:return{byteLength:4,components:1};case Nh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Kn,Rn,$d,Eh,Zd,Eo,fl,cr,Ki,An,Yt,fs,hr,Mh,bh,vh,Jd,ps,Kd,jd,Qd,ef,tf,nf,sf,rf,wh,Sh,of,af,lf,cf,hf,uf,df,ff,pf,Aa,Ca,Pa,Ys,Ia,La,Da,Ha,pl,mf,gf,hi,Th,Rh,Ah,Mo,Ch,Ph,Ih,Lh,ms,ur,ml,gl,ai,Cn,Na,cn,xf,bo,Tn,xl,Ii,Pn,Dh,Hh,dr,yl,jn,Qn,ei,_l,El,gs,Nh,Bh,Uh,Fh,ti,Ti,Li,Oh,Ml,ji,bl,vl,vo,wo,So,To,wl,Sl,Tl,Rl,Al,Cl,Pl,Il,Ll,Ro,Dl,Hl,Nl,Bl,Ul,Fl,Ol,kl,Gl,zl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,jl,Ao,Ql,Or,Ba,Sa,ah,lh,ch,hh,yf,ec,_f,Di,pt,kr,Gr,Tt,Ta,Ef,Mf,bf,vf,kh,wf,Sf,Gh,zh,Tf,Vh,Wn,$s,cd,Js,Pf,Jn,xn,hd,Xs,Ks,$h,eu,Re,Bn,tu,F,Bc,ud,nu,lt,Uc,dd,fd,Et,Is,Ua,r0,js,o0,Oc,_n,iu,Ot,Fa,Un,zr,Oa,dl,It,Ls,Yn,a0,l0,Gi,Zo,Dn,pd,md,Ri,Qs,c0,gd,Ds,_i,Jo,Cr,h0,u0,xd,yd,_d,Ed,d0,Hs,kc,hn,Oe,f0,er,Df,zi,Ko,nt,yn,Vr,Wr,$n,Ei,zc,Mi,Ns,Bs,Md,Vc,Wc,Xc,qc,Yc,$c,wi,Ai,bi,Zn,jo,Us,Fs,Os,Vi,Wi,as,Pr,Qo,ea,ls,Jt,ta,p0,ln,Xr,qr,Mt,m0,Ir,Jc,qi,g0,Vn,Kc,ks,Hn,Lr,an,Wt,jc,x0,y0,Nn,_0,li,vi,Qc,na,ia,Ci,Ft,bd,cs,sa,vd,ra,oa,aa,eh,la,wd,ca,T,ka,hs,M0,ua,Yi,Sd,Ga,us,za,Va,Td,Dr,da,th,Rd,Wa,Ad,Cd,tr,nr,Pd,uh,pa,ma,Yr,$r,Rt,Pi,Zr,Jr,ee,me,jt,Xa,dn,ga,xa,nh,ya,Kr,Fn,ir,qa,Ld,Dd,ih,sh,rh,sr,jr,Ya,Qr,$a,eo,Za,to,dh,Ja,no,En,mh,oi,On,q0,Lt,oo,ao,at,Mn,Ff,J0,K0,ci,Ka,B,ja,Qa,$i,el,tl,nl,il,kn,Zi,sl,rl,ol,lo,Ji,al,Ra,ll,kf,or,zs,cl,co,ho,uo,oh,zd,Vd,hl,ba,va,ri,fo,Xi,Wd,Xd,Sn,po,gh,mo,Vs,Ws,ar,ul,Kh,eg,jh,tg,ng,ig,sg,rg,og,ag,xh,Ut,rb,qd,go,xo,lr,su,_h,wa,yo,_o,ru=ki(()=>{Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$d=0,Eh=1,Zd=2,Eo=1,fl=2,cr=3,Ki=0,An=1,Yt=2,fs=0,hr=1,Mh=2,bh=3,vh=4,Jd=5,ps=100,Kd=101,jd=102,Qd=103,ef=104,tf=200,nf=201,sf=202,rf=203,wh=204,Sh=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,df=212,ff=213,pf=214,Aa=0,Ca=1,Pa=2,Ys=3,Ia=4,La=5,Da=6,Ha=7,pl=0,mf=1,gf=2,hi=0,Th=1,Rh=2,Ah=3,Mo=4,Ch=5,Ph=6,Ih=7,Lh=300,ms=301,ur=302,ml=303,gl=304,ai=1e3,Cn=1001,Na=1002,cn=1003,xf=1004,bo=1005,Tn=1006,xl=1007,Ii=1008,Pn=1009,Dh=1010,Hh=1011,dr=1012,yl=1013,jn=1014,Qn=1015,ei=1016,_l=1017,El=1018,gs=1020,Nh=35902,Bh=35899,Uh=1021,Fh=1022,ti=1023,Ti=1026,Li=1027,Oh=1028,Ml=1029,ji=1030,bl=1031,vl=1033,vo=33776,wo=33777,So=33778,To=33779,wl=35840,Sl=35841,Tl=35842,Rl=35843,Al=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,Ro=37490,Dl=37491,Hl=37808,Nl=37809,Bl=37810,Ul=37811,Fl=37812,Ol=37813,kl=37814,Gl=37815,zl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,$l=36492,Zl=36494,Jl=36495,Kl=36283,jl=36284,Ao=36285,Ql=36286,Or=2300,Ba=2301,Sa=2302,ah=2303,lh=2400,ch=2401,hh=2402,yf=3200,ec=0,_f=1,Di="",pt="srgb",kr="srgb-linear",Gr="linear",Tt="srgb",Ta=7680,Ef=519,Mf=512,bf=513,vf=514,kh=515,wf=516,Sf=517,Gh=518,zh=519,Tf=35044,Vh="300 es",Wn=2e3,$s=2001;cd={},Js=null;Pf={[Aa]:Aa,[Pa]:Da,[Ia]:Ia,[Ys]:La,[Ca]:Ca,[Da]:Pa,[Ha]:Ha,[La]:Ys},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,Xs=Math.PI/180,Ks=180/Math.PI;$h={DEG2RAD:Xs,RAD2DEG:Ks,generateUUID:xs,clamp:ft,euclideanModulo:Xh,mapLinear:Vm,inverseLerp:Wm,lerp:Br,damp:Xm,pingpong:qm,smoothstep:Ym,smootherstep:$m,randInt:Zm,randFloat:Jm,randFloatSpread:Km,seededRandom:jm,degToRad:Qm,radToDeg:e0,isPowerOfTwo:t0,ceilPowerOfTwo:n0,floorPowerOfTwo:qh,setQuaternionFromProperEuler:i0,normalize:Lf,denormalize:If},eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;Re=eu,Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tu=class tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bc.copy(this).projectOnVector(e),this.sub(Bc)}reflect(e){return this.sub(Bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;F=tu,Bc=new F,ud=new Bn,nu=class nu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],x=s[7],b=s[2],v=s[5],_=s[8];return r[0]=a*y+o*M+l*b,r[3]=a*p+o*E+l*v,r[6]=a*m+o*x+l*_,r[1]=c*y+h*M+d*b,r[4]=c*p+h*E+d*v,r[7]=c*m+h*x+d*_,r[2]=u*y+f*M+g*b,r[5]=u*p+f*E+g*v,r[8]=u*m+f*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;lt=nu,Uc=new lt,dd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=s0();Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=Zs("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},r0=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};o0=0,Oc=new F,_n=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Tn,a=Ii,o=ti,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=xs(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Lh;_n.DEFAULT_ANISOTROPY=1;iu=class iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,b=(m+1)/2,v=(h+u)/4,_=(d+y)/4,w=(g+p)/4;return E>x&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=_/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=v/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;Ot=iu,Fa=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Oa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dl=class dl{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a0,e,l0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(n,Dn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(n,Dn)),Gi.normalize(),Zo.crossVectors(Dn,Gi),s[0]=Gi.x,s[4]=Zo.x,s[8]=Dn.x,s[1]=Gi.y,s[5]=Zo.y,s[9]=Dn.y,s[2]=Gi.z,s[6]=Zo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],x=n[11],b=n[15],v=s[0],_=s[4],w=s[8],P=s[12],A=s[1],D=s[5],L=s[9],W=s[13],I=s[2],U=s[6],$=s[10],H=s[14],K=s[3],N=s[7],G=s[11],Y=s[15];return r[0]=a*v+o*A+l*I+c*K,r[4]=a*_+o*D+l*U+c*N,r[8]=a*w+o*L+l*$+c*G,r[12]=a*P+o*W+l*H+c*Y,r[1]=h*v+d*A+u*I+f*K,r[5]=h*_+d*D+u*U+f*N,r[9]=h*w+d*L+u*$+f*G,r[13]=h*P+d*W+u*H+f*Y,r[2]=g*v+y*A+p*I+m*K,r[6]=g*_+y*D+p*U+m*N,r[10]=g*w+y*L+p*$+m*G,r[14]=g*P+y*W+p*H+m*Y,r[3]=M*v+E*A+x*I+b*K,r[7]=M*_+E*D+x*U+b*N,r[11]=M*w+E*L+x*$+b*G,r[15]=M*P+E*W+x*H+b*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*f-c*u,E=o*f-c*d,x=o*u-l*d,b=a*f-c*h,v=a*u-l*h,_=a*d-o*h;return t*(y*M-p*E+m*x)-n*(g*M-p*b+m*v)+s*(g*E-y*b+m*_)-r*(g*x-y*v+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,b=n*l-s*o,v=n*c-r*o,_=s*c-r*l,w=h*y-d*g,P=h*p-u*g,A=h*m-f*g,D=d*p-u*y,L=d*m-f*y,W=u*m-f*p,I=M*W-E*L+x*D+b*A-v*P+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=(o*W-l*L+c*D)*U,e[1]=(s*L-n*W-r*D)*U,e[2]=(y*_-p*v+m*b)*U,e[3]=(u*v-d*_-f*b)*U,e[4]=(l*A-a*W-c*P)*U,e[5]=(t*W-s*A+r*P)*U,e[6]=(p*x-g*_-m*E)*U,e[7]=(h*_-u*x+f*E)*U,e[8]=(a*L-o*A+c*w)*U,e[9]=(n*A-t*L-r*w)*U,e[10]=(g*v-y*x+m*M)*U,e[11]=(d*x-h*v-f*M)*U,e[12]=(o*P-a*D-l*w)*U,e[13]=(t*D-n*P+s*w)*U,e[14]=(y*E-g*b-p*M)*U,e[15]=(h*b-d*E+u*M)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,p=a*d,m=o*d,M=l*c,E=l*h,x=l*d,b=n.x,v=n.y,_=n.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(f-x)*v,s[5]=(1-(u+m))*v,s[6]=(p+M)*v,s[7]=0,s[8]=(g+E)*_,s[9]=(p-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$s)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Wn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===$s)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};dl.prototype.isMatrix4=!0;It=dl,Ls=new F,Yn=new It,a0=new F(0,0,0),l0=new F(1,1,1),Gi=new F,Zo=new F,Dn=new F,pd=new It,md=new Bn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c0=0,gd=new F,Ds=new Bn,_i=new It,Jo=new F,Cr=new F,h0=new F,u0=new Bn,xd=new F(1,0,0),yd=new F(0,1,0),_d=new F(0,0,1),Ed={type:"added"},d0={type:"removed"},Hs={type:"childadded",child:null},kc={type:"childremoved",child:null},hn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ri,n=new Bn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new lt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(_d,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(_d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Cr,Jo,this.up):_i.lookAt(Jo,Cr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(_i),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d0),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,h0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,u0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new F(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Oe=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f0={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Xh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gc(a,r,e+1/3),this.g=Gc(a,r,e),this.b=Gc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Et.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=pt){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ko);let n=Br(zi.h,Ko.h,t),s=Br(zi.s,Ko.s,t),r=Br(zi.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new nt;nt.NAMES=Df;Vr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Wr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new F,Ei=new F,zc=new F,Mi=new F,Ns=new F,Bs=new F,Md=new F,Vc=new F,Wc=new F,Xc=new F,qc=new Ot,Yc=new Ot,$c=new Ot,wi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ei.subVectors(n,t),zc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ei),l=$n.dot(zc),c=Ei.dot(Ei),h=Ei.dot(zc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return qc.setScalar(0),Yc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Yc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ei.subVectors(e,t),$n.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Bs.subVectors(r,n),Vc.subVectors(e,n);let l=Ns.dot(Vc),c=Bs.dot(Vc);if(l<=0&&c<=0)return t.copy(n);Wc.subVectors(e,s);let h=Ns.dot(Wc),d=Bs.dot(Wc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ns,a);Xc.subVectors(e,r);let f=Ns.dot(Xc),g=Bs.dot(Xc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Bs,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Md.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Md,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(Ns,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jo.copy(n.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),Qo.subVectors(this.max,Pr),Us.subVectors(e.a,Pr),Fs.subVectors(e.b,Pr),Os.subVectors(e.c,Pr),Vi.subVectors(Fs,Us),Wi.subVectors(Os,Fs),as.subVectors(Us,Os);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-as.z,as.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,as.z,0,-as.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-as.y,as.x,0];return!Zc(t,Us,Fs,Os,Qo)||(t=[1,0,0,0,1,0,0,0,1],!Zc(t,Us,Fs,Os,Qo))?!1:(ea.crossVectors(Vi,Wi),t=[ea.x,ea.y,ea.z],Zc(t,Us,Fs,Os,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,jo=new Ai,Us=new F,Fs=new F,Os=new F,Vi=new F,Wi=new F,as=new F,Pr=new F,Qo=new F,ea=new F,ls=new F;Jt=new F,ta=new Re,p0=0,ln=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):If(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.array)}},Xr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},m0=new Ai,Ir=new F,Jc=new F,qi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ir.subVectors(e,this.center);let t=Ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ir.copy(e.center).add(Jc)),this.expandByPoint(Ir.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},g0=0,Vn=new It,Kc=new hn,ks=new F,Hn=new Ai,Lr=new Ai,an=new F,Wt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gm(e)?qr:Xr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Lr.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Lr.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Lr.min),Hn.expandByPoint(Lr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),an.add(ks)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,d=new F,u=new F,f=new Re,g=new Re,y=new Re,p=new F,m=new F;function M(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(L),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(L),o[P].add(p),o[A].add(p),o[D].add(p),l[P].add(m),l[A].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let D=E[P],L=D.start,W=D.count;for(let I=L,U=L+W;I<U;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new F,b=new F,v=new F,_=new F;function w(P){v.fromBufferAttribute(s,P),_.copy(v);let A=o[P];x.copy(A),x.sub(v.multiplyScalar(v.dot(A))).normalize(),b.crossVectors(_,A);let L=b.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,A=n.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new F,x0=new F,y0=new lt,Nn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jc.subVectors(n,t).cross(x0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||y0.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,li=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=hr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Sh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vi=new F,Qc=new F,na=new F,ia=new F,Ci=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),ia.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(na),o=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Qc).addScaledVector(na,u),f}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(l),b=Math.abs(c),v=Math.abs(h),_,w,P,A,D,L,W,I,U,$,H,K;if(x>=b&&x>=v?(P=l,L=d,U=g,K=m,l>=0?(_=c,w=h,A=u,D=f,W=y,I=p,$=M,H=E):(_=h,w=c,A=f,D=u,W=p,I=y,$=E,H=M)):b>=v?(P=c,L=u,U=y,K=M,c>=0?(_=h,w=l,A=f,D=d,W=p,I=g,$=E,H=m):(_=l,w=h,A=d,D=f,W=g,I=p,$=m,H=E)):(P=h,L=f,U=p,K=E,h>=0?(_=l,w=c,A=d,D=u,W=g,I=y,$=m,H=M):(_=c,w=l,A=u,D=d,W=y,I=g,$=M,H=m)),P===0)return null;let N=_/P,G=w/P,Y=1/P,J=A-N*L,oe=D-G*L,X=W-N*U,re=I-G*U,he=$-N*K,ge=H-G*K,xe=he*re-ge*X,Pe=J*ge-oe*he,Ye=X*oe-re*J;if(s){if(xe<0||Pe<0||Ye<0)return null}else if((xe<0||Pe<0||Ye<0)&&(xe>0||Pe>0||Ye>0))return null;let Ie=xe+Pe+Ye;if(Ie===0)return null;let we=Y*(xe*L+Pe*U+Ye*K);return(Ie>0?we<0:we>0)?null:this.at(we/Ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bd=new It,cs=new Ci,sa=new qi,vd=new F,ra=new F,oa=new F,aa=new F,eh=new F,la=new F,wd=new F,ca=new F,T=class extends hn{constructor(e=new Wt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(eh.fromBufferAttribute(d,e),a?la.addScaledVector(eh,h):la.addScaledVector(eh.sub(t),h))}t.add(la)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(sa.containsPoint(cs.origin)===!1&&(cs.intersectSphere(sa,vd)===null||cs.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(bd.copy(r).invert(),cs.copy(e.ray).applyMatrix4(bd),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,b=E;x<b;x+=3){let v=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);s=ha(this,m,e,n,c,h,d,v,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),x=o.getX(p+2);s=ha(this,a,e,n,c,h,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,b=E;x<b;x+=3){let v=x,_=x+1,w=x+2;s=ha(this,m,e,n,c,h,d,v,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,x=p+2;s=ha(this,a,e,n,c,h,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};ka=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hs=new qi,M0=new Re(.5,.5),ua=new F,Yi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,m-g,b-M).normalize(),s[1].setComponents(c+a,f+h,m+g,b+M).normalize(),s[2].setComponents(c+o,f+d,m+y,b+E).normalize(),s[3].setComponents(c-o,f-d,m-y,b-E).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,m-p,b-x).normalize();else if(s[4].setComponents(c-l,f-u,m-p,b-x).normalize(),t===Wn)s[5].setComponents(c+l,f+u,m+p,b+x).normalize();else if(t===$s)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=M0.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new It,Ga=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},us=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},za=new F,Va=new F,Td=new It,Dr=new Ci,da=new qi,th=new F,Rd=new F,Wa=class extends hn{constructor(e=new Wt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),Va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(Va);e.setAttribute("lineDistance",new Mt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),da.radius+=r,e.ray.intersectsSphere(da)===!1)return;Td.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(Td);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=fa(this,e,Dr,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=fa(this,e,Dr,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=fa(this,e,Dr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=fa(this,e,Dr,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ad=new F,Cd=new F,tr=class extends Wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ad.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ad.distanceTo(Cd);e.setAttribute("lineDistance",new Mt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nr=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new It,uh=new Ci,pa=new qi,ma=new F,Yr=class extends hn{constructor(e=new Wt,t=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;Pd.copy(s).invert(),uh.copy(e.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let p=c.getX(g);ma.fromBufferAttribute(d,p),Id(ma,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)ma.fromBufferAttribute(d,g),Id(ma,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$r=class extends _n{constructor(e=[],t=ms,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rt=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends _n{constructor(e,t,n=jn,s,r,a,o=cn,l=cn,c,h=Ti,d=1){if(h!==Ti&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends Pi{constructor(e,t=jn,n=ms,s,r,a=cn,o=cn,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ee=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,p,m,M,E,x,b,v,_,w,P){let A=x/_,D=b/w,L=x/2,W=b/2,I=v/2,U=_+1,$=w+1,H=0,K=0,N=new F;for(let G=0;G<$;G++){let Y=G*D-W;for(let J=0;J<U;J++){let oe=J*A-L;N[y]=oe*M,N[p]=Y*E,N[m]=I,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=v>0?1:-1,h.push(N.x,N.y,N.z),d.push(J/_),d.push(1-G/w),H+=1}}for(let G=0;G<w;G++)for(let Y=0;Y<_;Y++){let J=u+Y+U*G,oe=u+Y+U*(G+1),X=u+(Y+1)+U*(G+1),re=u+(Y+1)+U*G;l.push(J,oe,re),l.push(oe,X,re),K+=6}o.addGroup(f,K,P),f+=K,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},me=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function M(){let x=new F,b=new F,v=0,_=(t-e)/n;for(let w=0;w<=r;w++){let P=[],A=w/r,D=A*(t-e)+e;for(let L=0;L<=s;L++){let W=L/s,I=W*l+o,U=Math.sin(I),$=Math.cos(I);b.x=D*U,b.y=-A*n+p,b.z=D*$,d.push(b.x,b.y,b.z),x.set(U,_,$).normalize(),u.push(x.x,x.y,x.z),f.push(W,1-A),P.push(g++)}y.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let A=y[P][w],D=y[P+1][w],L=y[P+1][w+1],W=y[P][w+1];(e>0||P!==0)&&(h.push(A,D,W),v+=3),(t>0||P!==r-1)&&(h.push(D,L,W),v+=3)}c.addGroup(m,v,0),m+=v}function E(x){let b=g,v=new Re,_=new F,w=0,P=x===!0?e:t,A=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let I=L/s*l+o,U=Math.cos(I),$=Math.sin(I);_.x=P*$,_.y=p*A,_.z=P*U,d.push(_.x,_.y,_.z),u.push(0,A,0),v.x=U*.5+.5,v.y=$*.5*A+.5,f.push(v.x,v.y),g++}for(let L=0;L<s;L++){let W=b+L,I=D+L;x===!0?h.push(I,I+1,W):h.push(I+1,I,W),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class i extends me{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new F,x=new F,b=new F;for(let v=0;v<t.length;v+=3)f(t[v+0],E),f(t[v+1],x),f(t[v+2],b),l(E,x,b,M)}function l(M,E,x,b){let v=b+1,_=[];for(let w=0;w<=v;w++){_[w]=[];let P=M.clone().lerp(x,w/v),A=E.clone().lerp(x,w/v),D=v-w;for(let L=0;L<=D;L++)L===0&&w===v?_[w][L]=P:_[w][L]=P.clone().lerp(A,L/D)}for(let w=0;w<v;w++)for(let P=0;P<2*(v-w)-1;P++){let A=Math.floor(P/2);P%2===0?(u(_[w][A+1]),u(_[w+1][A]),u(_[w][A])):(u(_[w][A+1]),u(_[w+1][A+1]),u(_[w+1][A]))}}function c(M){let E=new F;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let M=new F;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=p(M)/2/Math.PI+.5,b=m(M)/Math.PI+.5;a.push(x,1-b)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],b=a[M+4],v=Math.max(E,x,b),_=Math.min(E,x,b);v>.9&&_<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let M=new F,E=new F,x=new F,b=new F,v=new Re,_=new Re,w=new Re;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),v.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),b.copy(M).add(E).add(x).divideScalar(3);let D=p(b);y(v,A+0,M,D),y(_,A+2,E,D),y(w,A+4,x,D)}}function y(M,E,x,b){b<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=b/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},dn=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ga=new F,xa=new F,nh=new F,ya=new wi,Kr=class extends Wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Xs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=ya;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ya.getNormal(nh),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let E=(M+1)%3,x=d[M],b=d[E],v=ya[h[M]],_=ya[h[E]],w=`${x}_${b}`,P=`${b}_${x}`,A=u.get(P);A?(nh.dot(A.normal)<=r&&(f.push(v.x,v.y,v.z),f.push(_.x,_.y,_.z)),u.set(P,null)):u.has(w)||u.set(w,{index0:c[M],index1:c[E],normal:nh.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:p}=g;ga.fromBufferAttribute(o,y),xa.fromBufferAttribute(o,p),f.push(ga.x,ga.y,ga.z),f.push(xa.x,xa.y,xa.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qa=class extends ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ld=new F,Dd=new F,ih=new Zh,sh=new Zh,rh=new Zh,sr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Dd.subVectors(s[0],s[1]).add(s[0]),c=Dd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ld.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),ih.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),sh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),rh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),sh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),rh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};jr=class extends Fn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ya=class extends Fn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qr=class extends Fn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Fn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Fn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends Fn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ur(e,s.x,r.x,a.x),Ur(e,s.y,r.y,a.y),Ur(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Hd(o,l.x,c.x,h.x,d.x),Hd(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:sr,CubicBezierCurve:jr,CubicBezierCurve3:Ya,EllipseCurve:ir,LineCurve:Qr,LineCurve3:$a,QuadraticBezierCurve:eo,QuadraticBezierCurve3:Za,SplineCurve:to}),Ja=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new dh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},no=class extends Ja{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qr(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new eo(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jr(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new to(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ir(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},En=class extends no{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new no().fromJSON(s))}return this}};mh=class{static triangulate(e,t,n=2){return C0(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bd(e),Ud(n,e);let a=e.length;t.forEach(Bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ud(n,t[l]);let o=mh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};On=class i extends Wt{constructor(e=new En([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:q0,E,x=!1,b,v,_,w;if(m){E=m.getSpacedPoints(h),x=!0,u=!1;let se=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,se),v=new F,_=new F,w=new F}u||(p=0,f=0,g=0,y=0);let P=o.extractPoints(c),A=P.shape,D=P.holes;if(!oi.isClockWise(A)){A=A.reverse();for(let se=0,_e=D.length;se<_e;se++){let k=D[se];oi.isClockWise(k)&&(D[se]=k.reverse())}}function W(se){let k=10000000000000001e-36,pe=se[0];for(let ue=1;ue<=se.length;ue++){let Se=ue%se.length,Te=se[Se],Ge=Te.x-pe.x,We=Te.y-pe.y,je=Ge*Ge+We*We,z=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(pe.x),Math.abs(pe.y)),Xe=k*z*z;if(je<=Xe){se.splice(Se,1),ue--;continue}pe=Te}}W(A),D.forEach(W);let I=D.length,U=A;for(let se=0;se<I;se++){let _e=D[se];A=A.concat(_e)}function $(se,_e,k){return _e||ot("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(_e,k)}let H=A.length;function K(se,_e,k){let pe,ue,Se,Te=se.x-_e.x,Ge=se.y-_e.y,We=k.x-se.x,je=k.y-se.y,z=Te*Te+Ge*Ge,Xe=Te*je-Ge*We;if(Math.abs(Xe)>Number.EPSILON){let Ue=Math.sqrt(z),Ke=Math.sqrt(We*We+je*je),Ee=_e.x-Ge/Ue,j=_e.y+Te/Ue,ae=k.x-je/Ke,q=k.y+We/Ke,R=((ae-Ee)*je-(q-j)*We)/(Te*je-Ge*We);pe=Ee+Te*R-se.x,ue=j+Ge*R-se.y;let S=pe*pe+ue*ue;if(S<=2)return new Re(pe,ue);Se=Math.sqrt(S/2)}else{let Ue=!1;Te>Number.EPSILON?We>Number.EPSILON&&(Ue=!0):Te<-Number.EPSILON?We<-Number.EPSILON&&(Ue=!0):Math.sign(Ge)===Math.sign(je)&&(Ue=!0),Ue?(pe=-Ge,ue=Te,Se=Math.sqrt(z)):(pe=Te,ue=Ge,Se=Math.sqrt(z/2))}return new Re(pe/Se,ue/Se)}let N=[];for(let se=0,_e=U.length,k=_e-1,pe=se+1;se<_e;se++,k++,pe++)k===_e&&(k=0),pe===_e&&(pe=0),N[se]=K(U[se],U[k],U[pe]);let G=[],Y,J=N.concat();for(let se=0,_e=I;se<_e;se++){let k=D[se];Y=[];for(let pe=0,ue=k.length,Se=ue-1,Te=pe+1;pe<ue;pe++,Se++,Te++)Se===ue&&(Se=0),Te===ue&&(Te=0),Y[pe]=K(k[pe],k[Se],k[Te]);G.push(Y),J=J.concat(Y)}let oe;if(p===0)oe=oi.triangulateShape(U,D);else{let se=[],_e=[];for(let k=0;k<p;k++){let pe=k/p,ue=f*Math.cos(pe*Math.PI/2),Se=g*Math.sin(pe*Math.PI/2)+y;for(let Te=0,Ge=U.length;Te<Ge;Te++){let We=$(U[Te],N[Te],Se);Pe(We.x,We.y,-ue),pe===0&&se.push(We)}for(let Te=0,Ge=I;Te<Ge;Te++){let We=D[Te];Y=G[Te];let je=[];for(let z=0,Xe=We.length;z<Xe;z++){let Ue=$(We[z],Y[z],Se);Pe(Ue.x,Ue.y,-ue),pe===0&&je.push(Ue)}pe===0&&_e.push(je)}}oe=oi.triangulateShape(se,_e)}let X=oe.length,re=g+y;for(let se=0;se<H;se++){let _e=u?$(A[se],J[se],re):A[se];x?(_.copy(b.normals[0]).multiplyScalar(_e.x),v.copy(b.binormals[0]).multiplyScalar(_e.y),w.copy(E[0]).add(_).add(v),Pe(w.x,w.y,w.z)):Pe(_e.x,_e.y,0)}for(let se=1;se<=h;se++)for(let _e=0;_e<H;_e++){let k=u?$(A[_e],J[_e],re):A[_e];x?(_.copy(b.normals[se]).multiplyScalar(k.x),v.copy(b.binormals[se]).multiplyScalar(k.y),w.copy(E[se]).add(_).add(v),Pe(w.x,w.y,w.z)):Pe(k.x,k.y,d/h*se)}for(let se=p-1;se>=0;se--){let _e=se/p,k=f*Math.cos(_e*Math.PI/2),pe=g*Math.sin(_e*Math.PI/2)+y;for(let ue=0,Se=U.length;ue<Se;ue++){let Te=$(U[ue],N[ue],pe);Pe(Te.x,Te.y,d+k)}for(let ue=0,Se=D.length;ue<Se;ue++){let Te=D[ue];Y=G[ue];for(let Ge=0,We=Te.length;Ge<We;Ge++){let je=$(Te[Ge],Y[Ge],pe);x?Pe(je.x,je.y+E[h-1].y,E[h-1].x+k):Pe(je.x,je.y,d+k)}}}he(),ge();function he(){let se=s.length/3;if(u){let _e=0,k=H*_e;for(let pe=0;pe<X;pe++){let ue=oe[pe];Ye(ue[2]+k,ue[1]+k,ue[0]+k)}_e=h+p*2,k=H*_e;for(let pe=0;pe<X;pe++){let ue=oe[pe];Ye(ue[0]+k,ue[1]+k,ue[2]+k)}}else{for(let _e=0;_e<X;_e++){let k=oe[_e];Ye(k[2],k[1],k[0])}for(let _e=0;_e<X;_e++){let k=oe[_e];Ye(k[0]+H*h,k[1]+H*h,k[2]+H*h)}}n.addGroup(se,s.length/3-se,0)}function ge(){let se=s.length/3,_e=0;xe(U,_e),_e+=U.length;for(let k=0,pe=D.length;k<pe;k++){let ue=D[k];xe(ue,_e),_e+=ue.length}n.addGroup(se,s.length/3-se,1)}function xe(se,_e){let k=se.length;for(;--k>=0;){let pe=k,ue=k-1;ue<0&&(ue=se.length-1);for(let Se=0,Te=h+p*2;Se<Te;Se++){let Ge=H*Se,We=H*(Se+1),je=_e+pe+Ge,z=_e+ue+Ge,Xe=_e+ue+We,Ue=_e+pe+We;Ie(je,z,Xe,Ue)}}}function Pe(se,_e,k){l.push(se),l.push(_e),l.push(k)}function Ye(se,_e,k){we(se),we(_e),we(k);let pe=s.length/3,ue=M.generateTopUV(n,s,pe-3,pe-2,pe-1);Ae(ue[0]),Ae(ue[1]),Ae(ue[2])}function Ie(se,_e,k,pe){we(se),we(_e),we(pe),we(_e),we(k),we(pe);let ue=s.length/3,Se=M.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Ae(Se[0]),Ae(Se[1]),Ae(Se[3]),Ae(Se[1]),Ae(Se[2]),Ae(Se[3])}function we(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Ae(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Y0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dh[s.type]().fromJSON(s)),new i(n,e.options)}},q0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Re(r,a),new Re(o,l),new Re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Re(a,1-l),new Re(c,1-d),new Re(u,1-g),new Re(y,1-m)]:[new Re(o,1-l),new Re(h,1-d),new Re(f,1-g),new Re(p,1-m)]}};Lt=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let x=E*d-r;g.push(x,-M,0),y.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,x=M+c*(m+1),b=M+1+c*(m+1),v=M+1+c*m;f.push(E,x,v),f.push(x,b,v)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oo=class i extends Wt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new F,g=new Re;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,x=M+n+1,b=M+n+2,v=M+1;o.push(E,x,v),o.push(x,b,v)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ao=class i extends Wt{constructor(e=new En([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];oi.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=oi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+d,x=M[1]+d,b=M[2]+d;n.push(E,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};at=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new F,u=new F,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,x=a+E*o,b=e*Math.cos(x),v=Math.sqrt(e*e-b*b),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let P=w/t,A=s+P*r;d.x=-v*Math.cos(A),d.y=b,d.z=v*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(P+_,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],x=h[m][M],b=h[m+1][M],v=h[m+1][M+1];(m!==0||a>0)&&f.push(E,x,v),(m!==n-1||l<Math.PI)&&f.push(x,b,v)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mn=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new F,f=new F,g=new F;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,x=(s+1)*y+p;l.push(m,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Ff={clone:ys,merge:bn},J0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Z0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},B=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ja=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};$i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-n;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*n-t;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*y+.5*g,x=f*p-f*y;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+M*a[c+b]+E*a[l+b]+x*a[d+b];return r}},tl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},nl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},il=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*u+g*2,M=d[m],E=d[m+1],x=e*u+g*2,b=h[x],v=h[x+1],_=Q0(n,t,M,b,s);r[g]=Of(_,y,E,v,p)}return r}};kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ma(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ma(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ma(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ba;Zi=class extends kn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Or;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;sl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="color";rl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="number";ol=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},lo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;Ji=class extends kn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Or;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="vector";Ra={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new ll,or=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";zs=new WeakMap,cl=class extends or{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ra.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=zs.get(a);d===void 0&&(d=[],zs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Zs("img");function l(){h(),t&&t(this);let d=zs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}zs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ra.remove(`image:${e}`);let u=zs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},co=class extends or{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new cl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ho=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uo=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},oh=new It,zd=new F,Vd=new F,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(zd),Vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){oh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(oh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(oh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ba=new F,va=new Bn,ri=new F,fo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ba,va,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,va,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ba,va,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,va,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new F,Wd=new Re,Xd=new Re,Sn=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},po=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends hl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Vs=-90,Ws=1,ar=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ul=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Kh="\\[\\]\\.:\\/",eg=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",tg="[^"+Kh.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",jh),ig=/(WCOD+)?/.source.replace("WCOD",tg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),og=new RegExp("^"+ng+ig+sg+rg+"$"),ag=["material","materials","bones","map"],xh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eg,"")}static parseTrackName(e){let t=og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ag.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=xh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];rb=new Float32Array(1),qd=new It,go=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qd),this}intersectObject(e,t=!0,n=[]){return yh(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)yh(e[s],this,n,t);return n.sort(Yd),n}};xo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,st("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},lr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},su=class su{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};su.prototype.isMatrix2=!0;_h=su,wa=new Ai,yo=class extends tr{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Wt;r.setIndex(new ln(n,1)),r.setAttribute("position",new ln(s,3)),super(r,new us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&wa.setFromObject(this.object),wa.isEmpty())return;let e=wa.min,t=wa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},_o=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function lp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Xy(i,e,t,n,s,r){let a=new nt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let x=M.backgroundBlurriness>0;E=e.get(E,x)}return E}function g(M){let E=!1,x=f(M);x===null?p(a,o):x&&x.isColor&&(p(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let x=f(E);x&&x.isCubeTexture?(c===void 0&&(c=new T(new ee(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ys(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,v,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new T(new Lt(2,2),new ci({name:"BackgroundMaterial",uniforms:ys(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(tc,Jh(i)),t.buffers.color.setClear(tc.r,tc.g,tc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:y,dispose:m}}function qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,L,W,I,U){let $=!1,H=d(D,I,W,L);r!==H&&(r=H,c(r.object)),$=f(D,I,W,U),$&&g(D,I,W,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(D,L,W,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,L,W,I){let U=I.wireframe===!0,$=n[L.id];$===void 0&&($={},n[L.id]=$);let H=D.isInstancedMesh===!0?D.id:0,K=$[H];K===void 0&&(K={},$[H]=K);let N=K[W.id];N===void 0&&(N={},K[W.id]=N);let G=N[U];return G===void 0&&(G=u(l()),N[U]=G),G}function u(D){let L=[],W=[],I=[];for(let U=0;U<t;U++)L[U]=0,W[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,L,W,I){let U=r.attributes,$=L.attributes,H=0,K=W.getAttributes();for(let N in K)if(K[N].location>=0){let Y=U[N],J=$[N];if(J===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(D,L,W,I){let U={},$=L.attributes,H=0,K=W.getAttributes();for(let N in K)if(K[N].location>=0){let Y=$[N];Y===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),U[N]=J,H++}r.attributes=U,r.attributesNum=H,r.index=I}function y(){let D=r.newAttributes;for(let L=0,W=D.length;L<W;L++)D[L]=0}function p(D){m(D,0)}function m(D,L){let W=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;W[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),U[D]!==L&&(i.vertexAttribDivisor(D,L),U[D]=L)}function M(){let D=r.newAttributes,L=r.enabledAttributes;for(let W=0,I=L.length;W<I;W++)L[W]!==D[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function E(D,L,W,I,U,$,H){H===!0?i.vertexAttribIPointer(D,L,W,U,$):i.vertexAttribPointer(D,L,W,I,U,$)}function x(D,L,W,I){y();let U=I.attributes,$=W.getAttributes(),H=L.defaultAttributeValues;for(let K in $){let N=$[K];if(N.location>=0){let G=U[K];if(G===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let Y=G.normalized,J=G.itemSize,oe=e.get(G);if(oe===void 0)continue;let X=oe.buffer,re=oe.type,he=oe.bytesPerElement,ge=re===i.INT||re===i.UNSIGNED_INT||G.gpuType===yl;if(G.isInterleavedBufferAttribute){let xe=G.data,Pe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ye=G.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ie=0;Ie<N.locationSize;Ie++)m(N.location+Ie,xe.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ie=0;Ie<N.locationSize;Ie++)p(N.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ie=0;Ie<N.locationSize;Ie++)E(N.location+Ie,J/N.locationSize,re,Y,Pe*he,(Ye+J/N.locationSize*Ie)*he,ge)}else{if(G.isInstancedBufferAttribute){for(let xe=0;xe<N.locationSize;xe++)m(N.location+xe,G.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let xe=0;xe<N.locationSize;xe++)p(N.location+xe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let xe=0;xe<N.locationSize;xe++)E(N.location+xe,J/N.locationSize,re,Y,J*he,J/N.locationSize*xe*he,ge)}}else if(H!==void 0){let Y=H[K];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(N.location,Y);break;case 3:i.vertexAttrib3fv(N.location,Y);break;case 4:i.vertexAttrib4fv(N.location,Y);break;default:i.vertexAttrib1fv(N.location,Y)}}}}M()}function b(){P();for(let D in n){let L=n[D];for(let W in L){let I=L[W];for(let U in I){let $=I[U];for(let H in $)h($[H].object),delete $[H];delete I[U]}}delete n[D]}}function v(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let W in L){let I=L[W];for(let U in I){let $=I[U];for(let H in $)h($[H].object),delete $[H];delete I[U]}}delete n[D.id]}function _(D){for(let L in n){let W=n[L];for(let I in W){let U=W[I];if(U[D.id]===void 0)continue;let $=U[D.id];for(let H in $)h($[H].object),delete $[H];delete U[D.id]}}}function w(D){for(let L in n){let W=n[L],I=D.isInstancedMesh===!0?D.id:0,U=W[I];if(U!==void 0){for(let $ in U){let H=U[$];for(let K in H)h(H[K].object),delete H[K];delete U[$]}delete W[I],Object.keys(W).length===0&&delete n[L]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Yy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==Qn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:b,samples:v}}function Zy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,x=m.clippingState||null;l.value=x,x=h(g,u,E,f);for(let b=0;b!==E;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=f;E!==y;++E,x+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function zf(i,e,t){return new Io(i,{minFilter:Ii,generateMipmaps:e,type:ei,colorSpace:kr,depthBuffer:t})}function Do(i,e,t){return new ci({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:An,blending:fs,depthTest:!1,depthWrite:!1})}function t_(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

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
	`)}function n_(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function i_(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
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
	`)}function Vf(){return Do("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(){return Do("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function s_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ml||f===gl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Io(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ml||f===gl,y=f===ms||f===ur;if(g||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ic(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ic(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ml?u.mapping=ms:f===gl&&(u.mapping=ur),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function r_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Nr("WebGLRenderer: "+n+" extension not supported."),s}}}function o_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?qr:Xr,x=new E(Math.ceil(M/3)*6,1),b=x.array;if(y!==null){let _=y.array;m=y.version;for(let w=0,P=0;w<M;w+=3){let A=_[w+0],D=_[w+1],L=_[w+2];b[P++]=A,b[P++]=D,b[P++]=D,b[P++]=L,b[P++]=L,b[P++]=A}}else{m=p.version;for(let _=0,w=0;_<M;_+=3){let P=_+0,A=_+1,D=_+2;b[w++]=P,b[w++]=A,b[w++]=A,b[w++]=D,b[w++]=D,b[w++]=P}}x.version=m;let v=r.get(g);v&&e.remove(v),r.set(g,x)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function a_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c_(i,e,t){let n=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let x=o.attributes.position.count*E,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let v=new Float32Array(x*b*4*d),_=new zr(v,x,b,d);_.type=Qn,_.needsUpdate=!0;let w=E*4;for(let A=0;A<d;A++){let D=p[A],L=m[A],W=M[A],I=x*b*4*A;for(let U=0;U<D.count;U++){let $=U*w;f===!0&&(s.fromBufferAttribute(D,U),v[I+$+0]=s.x,v[I+$+1]=s.y,v[I+$+2]=s.z,v[I+$+3]=0),g===!0&&(s.fromBufferAttribute(L,U),v[I+$+4]=s.x,v[I+$+5]=s.y,v[I+$+6]=s.z,v[I+$+7]=0),y===!0&&(s.fromBufferAttribute(W,U),v[I+$+8]=s.x,v[I+$+9]=s.y,v[I+$+10]=s.z,v[I+$+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Re(x,b)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function h_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function d_(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new T(h,d),f=new po(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],x=!1;this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let _=0;_<E.length;_++){let w=E[_];w.setSize&&w.setSize(b,v)}},this.setEffects=function(b){E=b,x=E.length>0&&E[0].isRenderPass===!0;let v=a.width,_=a.height;E.length>0&&o===null&&(o=new Un(v,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Un(v,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Pi(v,_),r===!0&&(c.format=Li,c.type=gs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(v,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===hi&&E.length===0)return!1;if(M=v,v!==null){let _=v.width,w=v.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return x===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return x},this.end=function(b,v){b.toneMapping=m,p=!0;let _=a,w=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(b,w,_,v),A.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},Et.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let P=u_[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(M),b.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function m_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function x_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),en(t,n)}}function y_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;$f.set(n),i.uniformMatrix3fv(this.addr,!1,$f),en(t,n)}}function __(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),en(t,n)}}function E_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function w_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function rc(i){return i.version===0&&(i.compareFunction=zh,i.needsUpdate=!0),i}function A_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(fp):r=dp,t.setTexture2D(e||r,s)}function C_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gp,s)}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(pp):r=xp,t.setTextureCube(e||r,s)}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mp,s)}function L_(i){switch(i){case 5126:return f_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return y_;case 35676:return __;case 5124:case 35670:return E_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return v_;case 5125:return w_;case 36294:return S_;case 36295:return T_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return I_}}function D_(i,e){i.uniform1fv(this.addr,e)}function H_(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function N_(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function B_(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function U_(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function F_(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O_(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k_(i,e){i.uniform1iv(this.addr,e)}function G_(i,e){i.uniform2iv(this.addr,e)}function z_(i,e){i.uniform3iv(this.addr,e)}function V_(i,e){i.uniform4iv(this.addr,e)}function W_(i,e){i.uniform1uiv(this.addr,e)}function X_(i,e){i.uniform2uiv(this.addr,e)}function q_(i,e){i.uniform3uiv(this.addr,e)}function Y_(i,e){i.uniform4uiv(this.addr,e)}function $_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(fp):a=dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gp,r[a])}function J_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(pp):a=xp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function K_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mp,r[a])}function j_(i){switch(i){case 5126:return D_;case 35664:return H_;case 35665:return N_;case 35666:return B_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return G_;case 35668:case 35672:return z_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Jf(i,e){i.seq.push(e),i.map[e.id]=e}function Q_(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Jf(t,c===void 0?new lu(o,i,e):new cu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new hu(o),Jf(t,d)),t=d}}}function Kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function nE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function iE(i){Et._getMatrix(jf,Et.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nE(i.getShaderSource(e),o)}else return r}function sE(i,e){let t=iE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function oE(i,e){let t=rE[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function aE(){Et.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),e=nc.y.toFixed(4),t=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function cE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Po(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function uu(i){return i.replace(uE,dE)}function dE(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uu(t)}function np(i){return i.replace(fE,pE)}function pE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function gE(i){return mE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function yE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function EE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_E[i.combine]||"ENVMAP_BLENDING_NONE"}function ME(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yE(t),d=EE(t),u=lE(t),f=cE(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(y=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?mt.tonemapping_pars_fragment:"",t.toneMapping!==hi?oE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,sE("linearToOutputTexel",t.outputColorSpace),aE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),a=uu(a),a=ep(a,t),a=tp(a,t),o=uu(o),o=ep(o,t),o=tp(o,t),a=np(a),o=np(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+a,E=m+p+o,x=Kf(s,s.VERTEX_SHADER,M),b=Kf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function v(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",W=s.getShaderInfoLog(b)||"",I=D.trim(),U=L.trim(),$=W.trim(),H=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,b);else{let N=Qf(s,x,"vertex"),G=Qf(s,b,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+N+`
`+G)}else I!==""?st("WebGLProgram: Program Info Log:",I):(U===""||$==="")&&(K=!1);K&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:U,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(x),s.deleteShader(b),_=new fr(s,g),w=hE(s,g)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let w;this.getAttributes=function(){return w===void 0&&v(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,eE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=b,this}function vE(i){return i===ji||i===Ro||i===Ao}function wE(i,e,t,n,s,r){let a=new Qs,o=new du,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,P,A,D,L){let W=A.fog,I=D.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||U,$),K=u[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&st("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let G=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=G!==void 0?G.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let oe,X,re,he;if(K){let ze=di[K];oe=ze.vertexShader,X=ze.fragmentShader}else{oe=_.vertexShader,X=_.fragmentShader;let ze=o.getVertexShaderStage(_),At=o.getFragmentShaderStage(_);o.update(_,ze,At),re=ze.id,he=At.id}let ge=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,Ie=!!_.map,we=!!_.matcap,Ae=!!H,se=Ae&&H.isPMREMTexture===!0,_e=!!_.aoMap,k=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,Se=!!_.displacementMap,Te=!!_.emissiveMap,Ge=!!_.metalnessMap,We=!!_.roughnessMap,je=_.anisotropy>0,z=_.clearcoat>0,Xe=_.diffuseRoughness>0,Ue=_.dispersion>0,Ke=_.retroreflectivity>0,Ee=_.iridescence>0,j=_.sheen>0,ae=_.transmission>0,q=je&&!!_.anisotropyMap,R=z&&!!_.clearcoatMap,S=z&&!!_.clearcoatNormalMap,O=z&&!!_.clearcoatRoughnessMap,ne=Xe&&!!_.diffuseRoughnessMap,Q=Ee&&!!_.iridescenceMap,ye=Ee&&!!_.iridescenceThicknessMap,ve=j&&!!_.sheenColorMap,ce=j&&!!_.sheenRoughnessMap,de=!!_.specularMap,De=!!_.specularColorMap,V=!!_.specularIntensityMap,Me=ae&&!!_.transmissionMap,fe=ae&&!!_.thicknessMap,Ne=!!_.gradientMap,Le=!!_.alphaMap,He=_.alphaTest>0,tt=!!_.alphaHash,dt=!!_.extensions,Ce=hi;_.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let it=se?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ut={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:X,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:he,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:we,envMap:Ae,envMapMode:Ae&&H.mapping,envMapPMREM:se,envMapMaxLod:se?it.length-1:null,envMapSize:se?it[0].width:null,aoMap:_e,lightMap:k,bumpMap:pe,normalMap:ue,displacementMap:Se,emissiveMap:Te,normalMapObjectSpace:ue&&_.normalMapType===_f,normalMapTangentSpace:ue&&_.normalMapType===ec,packedNormalMap:ue&&_.normalMapType===ec&&vE(_.normalMap.format),metalnessMap:Ge,roughnessMap:We,anisotropy:je,anisotropyMap:q,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:Xe,diffuseRoughnessMap:ne,dispersion:Ue,retroreflection:Ke,iridescence:Ee,iridescenceMap:Q,iridescenceThicknessMap:ye,sheen:j,sheenColorMap:ve,sheenRoughnessMap:ce,specularMap:de,specularColorMap:De,specularIntensityMap:V,transmission:ae,transmissionMap:Me,thicknessMap:fe,gradientMap:Ne,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:He,alphaHash:tt,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:_e&&f(_.aoMap.channel),lightMapUv:k&&f(_.lightMap.channel),bumpMapUv:pe&&f(_.bumpMap.channel),normalMapUv:ue&&f(_.normalMap.channel),displacementMapUv:Se&&f(_.displacementMap.channel),emissiveMapUv:Te&&f(_.emissiveMap.channel),metalnessMapUv:Ge&&f(_.metalnessMap.channel),roughnessMapUv:We&&f(_.roughnessMap.channel),anisotropyMapUv:q&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(_.sheenRoughnessMap.channel),specularMapUv:de&&f(_.specularMap.channel),specularColorMapUv:De&&f(_.specularColorMap.channel),specularIntensityMapUv:V&&f(_.specularIntensityMap.channel),transmissionMapUv:Me&&f(_.transmissionMap.channel),thicknessMapUv:fe&&f(_.thicknessMap.channel),alphaMapUv:Le&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||je),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ie||Le),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yt,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:dt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&_.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=u[_.type],P;if(w){let A=di[w];P=Ff.clone(A.uniforms)}else P=_.uniforms;return P}function E(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new ME(i,w,_,s),c.push(P),h.set(w,P)),P}function x(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:v}}function SE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function TE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(u,f,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,y,p,m){let M=o(u,f,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||TE),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function RE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rp,i.set(n,[a])):s>=r.length?(a=new rp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function AE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new nt};break;case"SpotLight":t={position:new F,direction:new F,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function CE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function IE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function LE(i){let e=new AE,t=CE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new It,a=new It;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,M=0,E=0,x=0,b=0,v=0,_=0,w=0,P=0,A=0;c.sort(IE);for(let L=0,W=c.length;L<W;L++){let I=c[L],U=I.color,$=I.intensity,H=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ji?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*$,d+=U.g*$,u+=U.b*$;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],$);A++}else if(I.isSunLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Y=t.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=K;let J=G.getViewportCount();for(let oe=0;oe<J;oe++)n.sunShadowMatrix[y+oe]=G.getMatrix(oe),n.sunShadowCascade[y+oe]=G._cascadeData[oe];y+=J,g++}n.sun[f]=N,f++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,Y=t.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(U).multiplyScalar($),N.distance=H,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[M]=N;let G=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,G.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=G.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=K,_++}M++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(U).multiplyScalar($),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=N,E++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let G=I.shadow,Y=t.get(I);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=I.shadow.matrix,v++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar($),N.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[x]=N,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==E||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==v||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=E,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=v,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=A,n.version=PE++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let x=c[M];if(x.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function op(i){let e=new LE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function DE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new op(i),e.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function FE(i,e,t){let n=new Yi,s=new Re,r=new Re,a=new Ot,o=new ja,l=new Qa,c={},h=t.maxTextureSize,d={[Ki]:An,[An]:Ki,[Yt]:Yt},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:HE,fragmentShader:NE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new T(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eo;let m=this.type;this.render=function(v,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===fl&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Eo);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(fs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let W=m!==this.type;W&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=v.length;I<U;I++){let $=v[I],H=$.shadow;if(H===void 0){st("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=N,H.map===null||W===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cr){if($.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:ji,type:ei,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Pi(s.x,s.y,Qn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else $.isPointLight?(H.map=new Io(s.x),H.map.depthTexture=new Zr(s.x,jn)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new Pi(s.x,s.y,jn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===Eo?(H.map.depthTexture.compareFunction=N?Gh:kh,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let G=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,w);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let J=0;J<G;J++){let oe=H.getCamera(J);if($.isPointLight){let X=H.camera,re=H.matrix,he=$.distance||X.far;he!==X.far&&(X.far=he,X.updateProjectionMatrix()),Co.setFromMatrixPosition($.matrixWorld),X.position.copy(Co),au.copy(X.position),au.add(BE[J]),X.up.copy(UE[J]),X.lookAt(au),X.updateMatrixWorld(),re.makeTranslation(-Co.x,-Co.y,-Co.z),ap.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ap,X.coordinateSystem,X.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,J),i.clear();else{J===0&&(i.setRenderTarget(H.map),i.clear());let X=H.getViewport(J);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),L.viewport(a)}n=H.getFrustum(J),x(_,w,oe,$,Y,this.type)}H.isPointLightShadow!==!0&&this.type===cr&&M(H,w),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,D)};function M(v,_){let w=e.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Un(s.x,s.y,{format:ji,type:ei}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,w,f,y,null)}function E(v,_,w,P){let A=null,D=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=A.uuid,W=_.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let U=I[W];U===void 0&&(U=A.clone(),I[W]=U,_.addEventListener("dispose",b)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,P===cr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=w}return A}function x(v,_,w,P,A,D){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===cr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);let I=e.update(v),U=v.material;if(Array.isArray(U)){let $=I.groups;for(let H=0,K=$.length;H<K;H++){let N=$[H],G=U[N.materialIndex];if(G&&G.visible){let Y=E(v,G,P,D);v.onBeforeShadow(i,v,_,w,I,Y,N),i.renderBufferDirect(w,null,I,Y,v,N),v.onAfterShadow(i,v,_,w,I,Y,N)}}}else if(U.visible){let $=E(v,U,P,D);v.onBeforeShadow(i,v,_,w,I,$,null),i.renderBufferDirect(w,null,I,$,v,null),v.onAfterShadow(i,v,_,w,I,$,null)}}let W=v.children;for(let I=0,U=W.length;I<U;I++)x(W[I],_,w,P,A,D)}function b(v){v.target.removeEventListener("dispose",b);for(let w in c){let P=c[w],A=v.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function OE(i,e){function t(){let V=!1,Me=new Ot,fe=null,Ne=new Ot(0,0,0,0);return{setMask:function(Le){fe!==Le&&!V&&(i.colorMask(Le,Le,Le,Le),fe=Le)},setLocked:function(Le){V=Le},setClear:function(Le,He,tt,dt,Ce){Ce===!0&&(Le*=dt,He*=dt,tt*=dt),Me.set(Le,He,tt,dt),Ne.equals(Me)===!1&&(i.clearColor(Le,He,tt,dt),Ne.copy(Me))},reset:function(){V=!1,fe=null,Ne.set(-1,0,0,0)}}}function n(){let V=!1,Me=!1,fe=null,Ne=null,Le=null;return{setReversed:function(He){if(Me!==He){let tt=e.get("EXT_clip_control");He?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Me=He;let dt=Le;Le=null,this.setClear(dt)}},getReversed:function(){return Me},setTest:function(He){He?xe(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(He){fe!==He&&!V&&(i.depthMask(He),fe=He)},setFunc:function(He){if(Me&&(He=Pf[He]),Ne!==He){switch(He){case Aa:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=He}},setLocked:function(He){V=He},setClear:function(He){Le!==He&&(Le=He,Me&&(He=1-He),i.clearDepth(He))},reset:function(){V=!1,fe=null,Ne=null,Le=null,Me=!1}}}function s(){let V=!1,Me=null,fe=null,Ne=null,Le=null,He=null,tt=null,dt=null,Ce=null;return{setTest:function(it){V||(it?xe(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(it){Me!==it&&!V&&(i.stencilMask(it),Me=it)},setFunc:function(it,ut,ze){(fe!==it||Ne!==ut||Le!==ze)&&(i.stencilFunc(it,ut,ze),fe=it,Ne=ut,Le=ze)},setOp:function(it,ut,ze){(He!==it||tt!==ut||dt!==ze)&&(i.stencilOp(it,ut,ze),He=it,tt=ut,dt=ze)},setLocked:function(it){V=it},setClear:function(it){Ce!==it&&(i.clearStencil(it),Ce=it)},reset:function(){V=!1,Me=null,fe=null,Ne=null,Le=null,He=null,tt=null,dt=null,Ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,b=null,v=null,_=null,w=new nt(0,0,0),P=0,A=!1,D=null,L=null,W=null,I=null,U=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=K>=2);let G=null,Y={},J=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),X=new Ot().fromArray(J),re=new Ot().fromArray(oe);function he(V,Me,fe,Ne){let Le=new Uint8Array(4),He=i.createTexture();i.bindTexture(V,He),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<fe;tt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Me+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return He}let ge={};ge[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(Ys),pe(!1),ue(Eh),xe(i.CULL_FACE),_e(fs);function xe(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Pe(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ye(V,Me){return u[V]!==Me?(i.bindFramebuffer(V,Me),u[V]=Me,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ie(V,Me){let fe=g,Ne=!1;if(V){fe=f.get(Me),fe===void 0&&(fe=[],f.set(Me,fe));let Le=V.textures;if(fe.length!==Le.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let He=0,tt=Le.length;He<tt;He++)fe[He]=i.COLOR_ATTACHMENT0+He;fe.length=Le.length,Ne=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(fe)}function we(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let Ae={[ps]:i.FUNC_ADD,[Kd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};Ae[Qd]=i.MIN,Ae[ef]=i.MAX;let se={[tf]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[cf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(V,Me,fe,Ne,Le,He,tt,dt,Ce,it){if(V===fs){p===!0&&(Pe(i.BLEND),p=!1);return}if(p===!1&&(xe(i.BLEND),p=!0),V!==Jd){if(V!==m||it!==A){if((M!==ps||b!==ps)&&(i.blendEquation(i.FUNC_ADD),M=ps,b=ps),it)switch(V){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",V);break}else switch(V){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",V);break}E=null,x=null,v=null,_=null,w.set(0,0,0),P=0,m=V,A=it}return}Le=Le||Me,He=He||fe,tt=tt||Ne,(Me!==M||Le!==b)&&(i.blendEquationSeparate(Ae[Me],Ae[Le]),M=Me,b=Le),(fe!==E||Ne!==x||He!==v||tt!==_)&&(i.blendFuncSeparate(se[fe],se[Ne],se[He],se[tt]),E=fe,x=Ne,v=He,_=tt),(dt.equals(w)===!1||Ce!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Ce),w.copy(dt),P=Ce),m=V,A=!1}function k(V,Me){V.side===Yt?Pe(i.CULL_FACE):xe(i.CULL_FACE);let fe=V.side===An;Me&&(fe=!fe),pe(fe),V.blending===hr&&V.transparent===!1?_e(fs):_e(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ne=V.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Te(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(V){D!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),D=V)}function ue(V){V!==$d?(xe(i.CULL_FACE),V!==L&&(V===Eh?i.cullFace(i.BACK):V===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),L=V}function Se(V){V!==W&&(H&&i.lineWidth(V),W=V)}function Te(V,Me,fe){V?(xe(i.POLYGON_OFFSET_FILL),(I!==Me||U!==fe)&&(I=Me,U=fe,a.getReversed()&&(Me=-Me,fe=-fe),i.polygonOffset(Me,fe))):Pe(i.POLYGON_OFFSET_FILL)}function Ge(V){V?xe(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function We(V){V===void 0&&(V=i.TEXTURE0+$-1),G!==V&&(i.activeTexture(V),G=V)}function je(V,Me,fe){fe===void 0&&(G===null?fe=i.TEXTURE0+$-1:fe=G);let Ne=Y[fe];Ne===void 0&&(Ne={type:void 0,texture:void 0},Y[fe]=Ne),(Ne.type!==V||Ne.texture!==Me)&&(G!==fe&&(i.activeTexture(fe),G=fe),i.bindTexture(V,Me||ge[V]),Ne.type=V,Ne.texture=Me)}function z(){let V=Y[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(V){ot("WebGLState:",V)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(V){ot("WebGLState:",V)}}function Ke(){try{i.texSubImage2D(...arguments)}catch(V){ot("WebGLState:",V)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(V){ot("WebGLState:",V)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(V){ot("WebGLState:",V)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(V){ot("WebGLState:",V)}}function q(){try{i.texStorage2D(...arguments)}catch(V){ot("WebGLState:",V)}}function R(){try{i.texStorage3D(...arguments)}catch(V){ot("WebGLState:",V)}}function S(){try{i.texImage2D(...arguments)}catch(V){ot("WebGLState:",V)}}function O(){try{i.texImage3D(...arguments)}catch(V){ot("WebGLState:",V)}}function ne(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function Q(V,Me){d[V]!==Me&&(i.pixelStorei(V,Me),d[V]=Me)}function ye(V){X.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),X.copy(V))}function ve(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function ce(V,Me){let fe=c.get(Me);fe===void 0&&(fe=new WeakMap,c.set(Me,fe));let Ne=fe.get(V);Ne===void 0&&(Ne=i.getUniformBlockIndex(Me,V.name),i.uniformBlockBinding(Me,Ne,Ne),fe.set(V,Ne))}function de(V,Me,fe){let Le=c.get(Me).get(V);l[Le]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,fe),l[Le]=fe)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Y={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,b=null,v=null,_=null,w=new nt(0,0,0),P=0,A=!1,D=null,L=null,W=null,I=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Pe,bindFramebuffer:Ye,drawBuffers:Ie,useProgram:we,setBlending:_e,setMaterial:k,setFlipSided:pe,setCullFace:ue,setLineWidth:Se,setPolygonOffset:Te,setScissorTest:Ge,activeTexture:We,bindTexture:je,unbindTexture:z,compressedTexImage2D:Xe,compressedTexImage3D:Ue,texImage2D:S,texImage3D:O,pixelStorei:Q,getParameter:ne,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:q,texStorage3D:R,texSubImage2D:Ke,texSubImage3D:Ee,compressedTexSubImage2D:j,compressedTexSubImage3D:ae,scissor:ye,viewport:ve,reset:De}}function kE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Zs("canvas")}function M(R,S,O){let ne=1,Q=q(R);if((Q.width>O||Q.height>O)&&(ne=O/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ye=Math.floor(ne*Q.width),ve=Math.floor(ne*Q.height);u===void 0&&(u=m(ye,ve));let ce=S?m(ye,ve):u;return ce.width=ye,ce.height=ve,ce.getContext("2d").drawImage(R,0,0,ye,ve),st("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ye+"x"+ve+")."),ce}else return"data"in R&&st("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function E(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,S,O,ne,Q,ye=!1){if(R!==null){if(i[R]!==void 0)return i[R];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ne&&(ve=e.get("EXT_texture_norm16"),ve||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=S;if(S===i.RED&&(O===i.FLOAT&&(ce=i.R32F),O===i.HALF_FLOAT&&(ce=i.R16F),O===i.UNSIGNED_BYTE&&(ce=i.R8),O===i.UNSIGNED_SHORT&&ve&&(ce=ve.R16_EXT),O===i.SHORT&&ve&&(ce=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ce=i.R8UI),O===i.UNSIGNED_SHORT&&(ce=i.R16UI),O===i.UNSIGNED_INT&&(ce=i.R32UI),O===i.BYTE&&(ce=i.R8I),O===i.SHORT&&(ce=i.R16I),O===i.INT&&(ce=i.R32I)),S===i.RG&&(O===i.FLOAT&&(ce=i.RG32F),O===i.HALF_FLOAT&&(ce=i.RG16F),O===i.UNSIGNED_BYTE&&(ce=i.RG8),O===i.UNSIGNED_SHORT&&ve&&(ce=ve.RG16_EXT),O===i.SHORT&&ve&&(ce=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ce=i.RG8UI),O===i.UNSIGNED_SHORT&&(ce=i.RG16UI),O===i.UNSIGNED_INT&&(ce=i.RG32UI),O===i.BYTE&&(ce=i.RG8I),O===i.SHORT&&(ce=i.RG16I),O===i.INT&&(ce=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),O===i.UNSIGNED_INT&&(ce=i.RGB32UI),O===i.BYTE&&(ce=i.RGB8I),O===i.SHORT&&(ce=i.RGB16I),O===i.INT&&(ce=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),O===i.UNSIGNED_INT&&(ce=i.RGBA32UI),O===i.BYTE&&(ce=i.RGBA8I),O===i.SHORT&&(ce=i.RGBA16I),O===i.INT&&(ce=i.RGBA32I)),S===i.RGB&&(O===i.UNSIGNED_SHORT&&ve&&(ce=ve.RGB16_EXT),O===i.SHORT&&ve&&(ce=ve.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),S===i.RGBA){let de=ye?Gr:Et.getTransfer(Q);O===i.FLOAT&&(ce=i.RGBA32F),O===i.HALF_FLOAT&&(ce=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ce=de===Tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ve&&(ce=ve.RGBA16_EXT),O===i.SHORT&&ve&&(ce=ve.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(R,S){let O;return R?S===null||S===jn||S===gs?O=i.DEPTH24_STENCIL8:S===Qn?O=i.DEPTH32F_STENCIL8:S===dr&&(O=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===gs?O=i.DEPTH_COMPONENT24:S===Qn?O=i.DEPTH_COMPONENT32F:S===dr&&(O=i.DEPTH_COMPONENT16),O}function w(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),y.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function D(R){W(R.target)}function L(R){I(R.target)}function W(R){R.removeEventListener("dispose",D),A(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function I(R){R.removeEventListener("dispose",L),A(R),K(R)}function U(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):W(S))}g.clear(),d.clear()}function $(R){let S=n.get(R);if(S.__webglInit===void 0)return;let O=R.source,ne=f.get(O);if(ne){let Q=ne[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(R),Object.keys(ne).length===0&&f.delete(O)}n.remove(R)}function H(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let O=R.source,ne=f.get(O);delete ne[S.__cacheKey],a.memory.textures--}function K(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let O=R.depthTexture;if(O&&O.renderTarget===R&&W(O),R.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let ye=0;ye<S.__webglFramebuffer[Q].length;ye++)i.deleteFramebuffer(S.__webglFramebuffer[Q][ye]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ne=R.textures;for(let Q=0,ye=ne.length;Q<ye;Q++){let ve=n.get(ne[Q]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ne[Q])}n.remove(R)}let N=0;function G(){N=0}function Y(){return N}function J(R){N=R}function oe(){let R=N;return R>=s.maxTextures&&st("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function X(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function re(R,S){let O=n.get(R);if(R.isVideoTexture&&j(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){let ne=R.image;if(ne===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{k(O,R,S);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function he(R,S){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){k(O,R,S);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function ge(R,S){let O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){k(O,R,S);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function xe(R,S){let O=n.get(R);if(R.version>0&&O.__version!==R.version){pe(O,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}let Pe={[ai]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},Ye={[cn]:i.NEAREST,[xf]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Ie={[Mf]:i.NEVER,[zh]:i.ALWAYS,[bf]:i.LESS,[kh]:i.LEQUAL,[vf]:i.EQUAL,[Gh]:i.GEQUAL,[wf]:i.GREATER,[Sf]:i.NOTEQUAL};function we(R,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===xl||S.magFilter===bo||S.magFilter===Ii||S.minFilter===Tn||S.minFilter===xl||S.minFilter===bo||S.minFilter===Ii)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Pe[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pe[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pe[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ye[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ye[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==bo&&S.minFilter!==Ii||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(R,S){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ne=S.source,Q=f.get(ne);Q===void 0&&(Q={},f.set(ne,Q));let ye=X(S);if(ye!==R.__cacheKey){Q[ye]===void 0&&(Q[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[ye].usedTimes++;let ve=Q[R.__cacheKey];ve!==void 0&&(Q[R.__cacheKey].usedTimes--,ve.usedTimes===0&&H(S)),R.__cacheKey=ye,R.__webglTexture=Q[ye].texture}return O}function se(R,S,O){return Math.floor(Math.floor(R/O)/S)}function _e(R,S,O,ne){let ye=R.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,O,ne,S.data);else{ye.sort((V,Me)=>V.start-Me.start);let ve=0;for(let V=1;V<ye.length;V++){let Me=ye[ve],fe=ye[V],Ne=Me.start+Me.count,Le=se(fe.start,S.width,4),He=se(Me.start,S.width,4);fe.start<=Ne+1&&Le===He&&se(fe.start+fe.count-1,S.width,4)===Le?Me.count=Math.max(Me.count,fe.start+fe.count-Me.start):(++ve,ye[ve]=fe)}ye.length=ve+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let V=0,Me=ye.length;V<Me;V++){let fe=ye[V],Ne=Math.floor(fe.start/4),Le=Math.ceil(fe.count/4),He=Ne%S.width,tt=Math.floor(Ne/S.width),dt=Le,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,He,tt,dt,Ce,O,ne,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function k(R,S,O){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let Q=Ae(R,S),ye=S.source;t.bindTexture(ne,R.__webglTexture,i.TEXTURE0+O);let ve=n.get(ye);if(ye.version!==ve.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Ce=Et.getPrimaries(Et.workingColorSpace),it=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),ut=S.colorSpace===Di||Ce===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let de=M(S.image,!1,s.maxTextureSize);de=ae(S,de);let De=r.convert(S.format,S.colorSpace),V=r.convert(S.type),Me=v(S.internalFormat,De,V,S.normalized,S.colorSpace,S.isVideoTexture);we(ne,S);let fe,Ne=S.mipmaps,Le=S.isVideoTexture!==!0,He=ve.__version===void 0||Q===!0,tt=ye.dataReady,dt=w(S,de);if(S.isDepthTexture)Me=_(S.format===Li,S.type),He&&(Le?t.texStorage2D(i.TEXTURE_2D,1,Me,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Me,de.width,de.height,0,De,V,null));else if(S.isDataTexture)if(Ne.length>0){Le&&He&&t.texStorage2D(i.TEXTURE_2D,dt,Me,Ne[0].width,Ne[0].height);for(let Ce=0,it=Ne.length;Ce<it;Ce++)fe=Ne[Ce],Le?tt&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,fe.width,fe.height,De,V,fe.data):t.texImage2D(i.TEXTURE_2D,Ce,Me,fe.width,fe.height,0,De,V,fe.data);S.generateMipmaps=!1}else Le?(He&&t.texStorage2D(i.TEXTURE_2D,dt,Me,de.width,de.height),tt&&_e(S,de,De,V)):t.texImage2D(i.TEXTURE_2D,0,Me,de.width,de.height,0,De,V,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Me,Ne[0].width,Ne[0].height,de.depth);for(let Ce=0,it=Ne.length;Ce<it;Ce++)if(fe=Ne[Ce],S.format!==ti)if(De!==null)if(Le){if(tt)if(S.layerUpdates.size>0){let ut=Qh(fe.width,fe.height,S.format,S.type);for(let ze of S.layerUpdates){let At=fe.data.subarray(ze*ut/fe.data.BYTES_PER_ELEMENT,(ze+1)*ut/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,ze,fe.width,fe.height,1,De,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,fe.width,fe.height,de.depth,De,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,Me,fe.width,fe.height,de.depth,0,fe.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,fe.width,fe.height,de.depth,De,V,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,Me,fe.width,fe.height,de.depth,0,De,V,fe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Le&&He&&t.texStorage2D(i.TEXTURE_2D,dt,Me,Ne[0].width,Ne[0].height);for(let Ce=0,it=Ne.length;Ce<it;Ce++)fe=Ne[Ce],S.format!==ti?De!==null?Le?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,Me,fe.width,fe.height,0,fe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?tt&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,fe.width,fe.height,De,V,fe.data):t.texImage2D(i.TEXTURE_2D,Ce,Me,fe.width,fe.height,0,De,V,fe.data)}else if(S.isDataArrayTexture)if(Le){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Me,de.width,de.height,de.depth),tt)if(S.layerUpdates.size>0){let Ce=Qh(de.width,de.height,S.format,S.type);for(let it of S.layerUpdates){let ut=de.data.subarray(it*Ce/de.data.BYTES_PER_ELEMENT,(it+1)*Ce/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,de.width,de.height,1,De,V,ut)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,De,V,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,de.width,de.height,de.depth,0,De,V,de.data);else if(S.isData3DTexture)Le?(He&&t.texStorage3D(i.TEXTURE_3D,dt,Me,de.width,de.height,de.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,De,V,de.data)):t.texImage3D(i.TEXTURE_3D,0,Me,de.width,de.height,de.depth,0,De,V,de.data);else if(S.isFramebufferTexture){if(He)if(Le)t.texStorage2D(i.TEXTURE_2D,dt,Me,de.width,de.height);else{let Ce=de.width,it=de.height;for(let ut=0;ut<dt;ut++)t.texImage2D(i.TEXTURE_2D,ut,Me,Ce,it,0,De,V,null),Ce>>=1,it>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),de.parentNode!==Ce){Ce.appendChild(de),d.add(S),Ce.onpaint=it=>{let ut=it.changedElements;for(let ze of d)ut.includes(ze.image)&&(ze.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let ut=i.RGBA,ze=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,ze,At,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Le&&He){let Ce=q(Ne[0]);t.texStorage2D(i.TEXTURE_2D,dt,Me,Ce.width,Ce.height)}for(let Ce=0,it=Ne.length;Ce<it;Ce++)fe=Ne[Ce],Le?tt&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,De,V,fe):t.texImage2D(i.TEXTURE_2D,Ce,Me,De,V,fe);S.generateMipmaps=!1}else if(Le){if(He){let Ce=q(de);t.texStorage2D(i.TEXTURE_2D,dt,Me,Ce.width,Ce.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,V,de)}else t.texImage2D(i.TEXTURE_2D,0,Me,De,V,de);E(S)&&S.mipmapsAutoUpdate===!0&&x(ne),ve.__version=ye.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pe(R,S,O){if(S.image.length!==6)return;let ne=Ae(R,S),Q=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+O);let ye=n.get(Q);if(Q.version!==ye.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);let ve=Et.getPrimaries(Et.workingColorSpace),ce=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),de=S.colorSpace===Di||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,V=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let ze=0;ze<6;ze++)!De&&!V?Me[ze]=M(S.image[ze],!0,s.maxCubemapSize):Me[ze]=V?S.image[ze].image:S.image[ze],Me[ze]=ae(S,Me[ze]);let fe=Me[0],Ne=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),He=v(S.internalFormat,Ne,Le,S.normalized,S.colorSpace),tt=S.isVideoTexture!==!0,dt=ye.__version===void 0||ne===!0,Ce=Q.dataReady,it=w(S,fe);we(i.TEXTURE_CUBE_MAP,S);let ut;if(S.isDepthTexture){if(He=_(S.format===Li,S.type),dt)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,fe.width,fe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,He,fe.width,fe.height,0,Ne,Le,null)}else if(De){tt&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,He,fe.width,fe.height);for(let ze=0;ze<6;ze++){ut=Me[ze].mipmaps;for(let At=0;At<ut.length;At++){let rn=ut[At];S.format!==ti?Ne!==null?tt?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At,0,0,rn.width,rn.height,Ne,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At,He,rn.width,rn.height,0,rn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At,0,0,rn.width,rn.height,Ne,Le,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At,He,rn.width,rn.height,0,Ne,Le,rn.data)}}}else{if(ut=S.mipmaps,tt&&dt){ut.length>0&&it++;let ze=q(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,He,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(V){tt?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Me[ze].width,Me[ze].height,Ne,Le,Me[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,He,Me[ze].width,Me[ze].height,0,Ne,Le,Me[ze].data);for(let At=0;At<ut.length;At++){let Fi=ut[At].image[ze].image;tt?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At+1,0,0,Fi.width,Fi.height,Ne,Le,Fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At+1,He,Fi.width,Fi.height,0,Ne,Le,Fi.data)}}else{tt?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ne,Le,Me[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,He,Ne,Le,Me[ze]);for(let At=0;At<ut.length;At++){let rn=ut[At];tt?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At+1,0,0,Ne,Le,rn.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,At+1,He,Ne,Le,rn.image[ze])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ye.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ue(R,S,O,ne,Q,ye){let ve=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),de=v(O.internalFormat,ve,ce,O.normalized,O.colorSpace),De=n.get(S),V=n.get(O);if(V.__renderTarget=S,!De.__hasExternalTextures){let Me=Math.max(1,S.width>>ye),fe=Math.max(1,S.height>>ye);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ye,de,Me,fe,S.depth,0,ve,ce,null):t.texImage2D(Q,ye,de,Me,fe,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,Q,V.__webglTexture,0,Ke(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,Q,V.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(R,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ne=S.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,ye=_(S.stencilBuffer,Q),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(S),ye,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(S),ye,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ye,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let ne=S.textures;for(let Q=0;Q<ne.length;Q++){let ye=ne[Q],ve=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),de=v(ye.internalFormat,ve,ce,ye.normalized,ye.colorSpace);Ee(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(S),de,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,S,O){let ne=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(S.depthTexture);Q.__renderTarget=S;let ye=ne?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||ye.width!==S.width||ye.height!==S.height)&&(ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0),ne?xe(S.depthTexture,0):re(S.depthTexture,0);let ve=Q.__webglTexture,ce=Ke(S),de=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,De=S.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ti)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,de,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,De,de,ve,0);else if(S.depthTexture.format===Li)Ee(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,de,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,De,de,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let S=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ne=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=ne}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let ne=0;ne<6;ne++)Te(S.__webglFramebuffer[ne],R,ne);else R.texture.mipmaps.length>0?Te(S.__webglFramebuffer[0],R,0):Te(S.__webglFramebuffer,R,0);else if(O){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),Se(S.__webglDepthbuffer[ne],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ye)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Se(S.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(R,S,O){let ne=n.get(R);S!==void 0&&ue(ne.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ge(R)}function je(R){let S=R.texture,O=n.get(R),ne=n.get(S);R.addEventListener("dispose",L),P(R);let Q=R.textures,ye=R.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,a.memory.textures++),ye){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let de=0;de<S.mipmaps.length;de++)O.__webglFramebuffer[ce][de]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ce=0,de=Q.length;ce<de;ce++){let De=n.get(Q[ce]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ee(R)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){let de=Q[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let De=r.convert(de.format,de.colorSpace),V=r.convert(de.type),Me=v(de.internalFormat,De,V,de.normalized,de.colorSpace,R.isXRRenderTarget===!0),fe=Ke(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),we(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ue(O.__webglFramebuffer[ce][de],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else ue(O.__webglFramebuffer[ce],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ce=0,de=Q.length;ce<de;ce++){let De=Q[ce],V=n.get(De),Me=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,V.__webglTexture),we(Me,De),ue(O.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+ce,Me,0),E(De)&&x(Me)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ne.__webglTexture),we(ce,S),S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)ue(O.__webglFramebuffer[de],R,S,i.COLOR_ATTACHMENT0,ce,de);else ue(O.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ce,0);E(S)?x(ce):S.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ge(R)}function z(R){let S=R.textures;for(let O=0,ne=S.length;O<ne;O++){let Q=S[O];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ye=b(R),ve=n.get(Q).__webglTexture;t.bindTexture(ye,ve),x(ye),t.unbindTexture()}}}let Xe=[];function Ue(R){if(R.samples>0){if(Ee(R)===!1){let S=R.textures,O=R.width,ne=R.height,Q=i.COLOR_BUFFER_BIT,ye=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),ce=S.length>1;if(ce)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let De=0;De<S.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[De]);let V=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,O,ne,0,0,O,ne,Q,i.NEAREST),l===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,ve.__webglColorRenderbuffer[De]);let V=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ke(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function j(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ae(R,S){let O=R.colorSpace,ne=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==kr&&O!==Di&&(Et.getTransfer(O)===Tt?(ne!==ti||Q!==Pn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",O)),S}function q(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=J,this.setTexture2D=re,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=xe,this.rebindTextures=We,this.setupRenderTarget=je,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ee,this.dispose=U}function GE(i,e){function t(n,s=Di){let r,a=Et.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Hh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===ti)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===vo||n===wo||n===So||n===To)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Sl||n===Tl||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Cl||n===Pl||n===Il||n===Ll||n===Ro||n===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Cl)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ro)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Nl||n===Bl||n===Ul||n===Fl||n===Ol||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Zl||n===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kl||n===jl||n===Ao||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function XE(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Jh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,x=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(WE.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qE(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,E){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",p));let b=E.program;n.updateUBOMapping(M,b);let v=e.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let E=i.createBuffer(),x=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],x=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,_=x.length;v<_;v++){let w=x[v];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)h(w[P],v,P,b);else h(w,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,x,b){if(u(M,E,x,b)===!0){let v=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let A=_[P],D=y(A,!0);d(A,M.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function d(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function u(M,E,x,b){let v=M.value,_=E+"_"+x;if(Array.isArray(v)){b[_]===void 0&&(b[_]=[]);let w=b[_],P=!1;for(let A=0;A<v.length;A++)f(v[A],w,A)===!0&&(P=!0);return P}return f(v,b,_)}function f(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let b=E[x];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function g(M){let E=M.uniforms,x=0,b=16;for(let _=0,w=E.length;_<w;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,D=P.length;A<D;A++){let L=P[A],W=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(E[_])||Array.isArray(L.value),U=x;for(let H=0,K=W.length;H<K;H++){let N=W[H],G=y(N,I),Y=x%b,J=Y%G.boundary,oe=Y+J;x+=J,oe!==0&&b-oe<G.storage&&(x+=b-oe),H===0&&(U=x),x+=G.storage}let $=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new $((x-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let v=x%b;return v>0&&(x+=b-v),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):st("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function $E(){return ui===null&&(ui=new ka(YE,16,16,ji,ei),ui.name="DFG_LUT",ui.minFilter=Tn,ui.magFilter=Tn,ui.wrapS=Cn,ui.wrapT=Cn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var ug,dg,fg,pg,mg,gg,xg,yg,_g,Eg,Mg,bg,vg,wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,bx,vx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Ey,My,by,vy,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,Ny,By,Uy,Fy,Oy,ky,Gy,zy,Vy,mt,Ve,di,tc,Wy,cp,Io,Gf,Jy,Ky,hp,up,jy,Qy,e_,ic,u_,dp,fp,pp,mp,gp,xp,Xf,qf,Yf,$f,Zf,lu,cu,hu,ou,fr,eE,tE,jf,rE,nc,uE,fE,mE,xE,_E,bE,du,fu,PE,HE,NE,BE,UE,ap,Co,au,zE,VE,pu,mu,WE,yp,YE,ui,Lo,Ho=ki(()=>{ru();ru();ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,Eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Sg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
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
#endif`,lx=`uniform sampler2D dfgLUT;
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
}`,cx=`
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Hx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform float backgroundBlurriness;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,_y=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Cy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Iy=`#define NORMAL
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
}`,Ly=`#define PHONG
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
}`,Dy=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,By=`#define TOON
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
}`,Uy=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,zy=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:ug,alphahash_pars_fragment:dg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:xg,aomap_pars_fragment:yg,batching_pars_vertex:_g,batching_vertex:Eg,begin_vertex:Mg,beginnormal_vertex:bg,bsdfs:vg,iridescence_fragment:wg,bumpmap_pars_fragment:Sg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:Ig,color_pars_vertex:Lg,color_vertex:Dg,common:Hg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Bg,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:kg,colorspace_pars_fragment:Gg,envmap_fragment:zg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:nx,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:$g,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:ex,lights_pars_begin:tx,lights_toon_fragment:ix,lights_toon_pars_fragment:sx,lights_phong_fragment:rx,lights_phong_pars_fragment:ox,lights_physical_fragment:ax,lights_physical_pars_fragment:lx,lights_fragment_begin:cx,lights_fragment_maps:hx,lights_fragment_end:ux,lightprobes_pars_fragment:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:yx,map_particle_fragment:_x,map_particle_pars_fragment:Ex,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:bx,morphinstance_vertex:vx,morphcolor_vertex:wx,morphnormal_vertex:Sx,morphtarget_pars_vertex:Tx,morphtarget_vertex:Rx,normal_fragment_begin:Ax,normal_fragment_maps:Cx,normal_pars_fragment:Px,normal_pars_vertex:Ix,normal_vertex:Lx,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Hx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Bx,iridescence_pars_fragment:Ux,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:kx,project_vertex:Gx,dithering_fragment:zx,dithering_pars_fragment:Vx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Yx,shadowmap_vertex:$x,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:Kx,skinning_vertex:jx,skinnormal_vertex:Qx,specularmap_fragment:ey,specularmap_pars_fragment:ty,tonemapping_fragment:ny,tonemapping_pars_fragment:iy,transmission_fragment:sy,transmission_pars_fragment:ry,uv_pars_fragment:oy,uv_pars_vertex:ay,uv_vertex:ly,worldpos_vertex:cy,background_vert:hy,background_frag:uy,backgroundCube_vert:dy,backgroundCube_frag:fy,cube_vert:py,cube_frag:my,depth_vert:gy,depth_frag:xy,distance_vert:yy,distance_frag:_y,equirect_vert:Ey,equirect_frag:My,linedashed_vert:by,linedashed_frag:vy,meshbasic_vert:wy,meshbasic_frag:Sy,meshlambert_vert:Ty,meshlambert_frag:Ry,meshmatcap_vert:Ay,meshmatcap_frag:Cy,meshnormal_vert:Py,meshnormal_frag:Iy,meshphong_vert:Ly,meshphong_frag:Dy,meshphysical_vert:Hy,meshphysical_frag:Ny,meshtoon_vert:By,meshtoon_frag:Uy,points_vert:Fy,points_frag:Oy,shadow_vert:ky,shadow_frag:Gy,sprite_vert:zy,sprite_frag:Vy},Ve={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},di={basic:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new nt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:bn([Ve.points,Ve.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:bn([Ve.common,Ve.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:bn([Ve.sprite,Ve.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:bn([Ve.lights,Ve.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};di.physical={uniforms:bn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};tc={r:0,b:0,g:0},Wy=new It,cp=new lt;cp.set(-1,0,0,0,1,0,0,0,1);Io=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:fs});r.uniforms.tEquirect.value=t;let a=new T(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tn),new ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gf=256,Jy=3,Ky=20,hp=256,up=16,jy=3,Qy=new F,e_=new nt,ic=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ar(1,10,null),this._boxMesh=new T(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(e_));let p=new ar(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,qh(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===ur?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zf(e,!1,!1),n=Math.log2(e)-Jy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=n_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/up);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};u_={[Th]:"LINEAR_TONE_MAPPING",[Rh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};dp=new _n,fp=new Pi(1,1),pp=new Zr(1),mp=new zr,gp=new Oa,xp=new $r,Xf=[],qf=[],Yf=new Float32Array(16),$f=new Float32Array(9),Zf=new Float32Array(4);lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;fr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};eE=37297,tE=0;jf=new lt;rE={[Th]:"Linear",[Rh]:"Reinhard",[Ah]:"Cineon",[Mo]:"ACESFilmic",[Ph]:"AgX",[Ih]:"Neutral",[Ch]:"Custom"};nc=new F;uE=/^[ \t]*#include +<([\w\d./]+)>/gm;fE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;mE={[Eo]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};xE={[ur]:"ENVMAP_MODE_REFRACTION"};_E={[pl]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};bE=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fu(e),t.set(e,n)),n}},fu=class{constructor(e){this.id=bE++,this.code=e,this.usedTimes=0}};PE=0;HE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NE=`uniform sampler2D shadow_pass;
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
}`,BE=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],UE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ap=new It,Co=new F,au=new F;zE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VE=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:zE,fragmentShader:VE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new T(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new pu,m={},M=t.getContextAttributes(),E=null,x=null,b=[],v=[],_=new Re,w=null,P=null,A=new Sn;A.viewport=new Ot;let D=new Sn;D.viewport=new Ot;let L=[A,D],W=new ul,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=b[X];return re===void 0&&(re=new er,b[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=b[X];return re===void 0&&(re=new er,b[X]=re),re.getGripSpace()},this.getHand=function(X){let re=b[X];return re===void 0&&(re=new er,b[X]=re),re.getHandSpace()};function $(X){let re=v.indexOf(X.inputSource);if(re===-1)return;let he=b[re];he!==void 0&&(he.update(X.inputSource,X.frame,c||a),he.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let X=0;X<b.length;X++){let re=v[X];re!==null&&(v[X]=null,b[X].disconnect(re))}I=null,U=null,p.reset();for(let X in m)delete m[X];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,x=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ge=null,xe=null;M.depth&&(xe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?Li:Ti,ge=M.stencil?gs:jn);let Pe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Un(u.textureWidth,u.textureHeight,{format:ti,type:Pn,depthTexture:new Pi(u.textureWidth,u.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Un(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(X){for(let re=0;re<X.removed.length;re++){let he=X.removed[re],ge=v.indexOf(he);ge>=0&&(v[ge]=null,b[ge].disconnect(he))}for(let re=0;re<X.added.length;re++){let he=X.added[re],ge=v.indexOf(he);if(ge===-1){for(let Pe=0;Pe<b.length;Pe++)if(Pe>=v.length){v.push(he),ge=Pe;break}else if(v[Pe]===null){v[Pe]=he,ge=Pe;break}if(ge===-1)break}let xe=b[ge];xe&&xe.connect(he)}}function N(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let re=X.near,he=X.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(he=p.depthFar)),W.near=D.near=A.near=re,W.far=D.far=A.far=he,(I!==W.near||U!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),I=W.near,U=W.far),W.layers.mask=X.layers.mask|6,A.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let ge=X.parent,xe=W.cameras;N(W,ge);for(let Pe=0;Pe<xe.length;Pe++)N(xe[Pe],ge);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),G(X,W,ge)};function G(X,re,he){he===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(he.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ks*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(X){return m[X]};let Y=null;function J(X,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let he=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ge=!1;he.length!==W.cameras.length&&(W.cameras.length=0,ge=!0);for(let Ie=0;Ie<he.length;Ie++){let we=he[Ie],Ae=null;if(f!==null)Ae=f.getViewport(we);else{let _e=d.getViewSubImage(u,we);Ae=_e.viewport,Ie===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let se=L[Ie];se===void 0&&(se=new Sn,se.layers.enable(Ie),se.viewport=new Ot,L[Ie]=se),se.matrix.fromArray(we.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(we.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Ie===0&&(W.matrix.copy(se.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ge===!0&&W.cameras.push(se)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ie=d.getDepthInformation(he[0]);Ie&&Ie.isValid&&Ie.texture&&p.init(Ie,s.renderState)}if(xe&&xe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ie=0;Ie<he.length;Ie++){let we=he[Ie].camera;if(we){let Ae=m[we];Ae||(Ae=new Jr,m[we]=Ae);let se=d.getCameraImage(we);Ae.sourceTexture=se}}}}for(let he=0;he<b.length;he++){let ge=v[he],xe=b[he];ge!==null&&xe!==void 0&&xe.update(ge,re,c||a)}Y&&Y(X,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let oe=new lp;oe.setAnimationLoop(J),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},WE=new It,yp=new lt;yp.set(-1,0,0,0,1,0,0,0,1);YE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;Lo=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([vl,bl,Ml]),m=new Set([Pn,jn,dr,gs,_l,El]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,v=null,_=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,W=null,I=null,U=null;this._outputColorSpace=pt;let $=0,H=0,K=null,N=-1,G=null,Y=new Ot,J=new Ot,oe=null,X=new nt(0),re=0,he=t.width,ge=t.height,xe=1,Pe=null,Ye=null,Ie=new Ot(0,0,he,ge),we=new Ot(0,0,he,ge),Ae=!1,se=new Yi,_e=new Ga,k=!1,pe=!1,ue=new It,Se=new F,Te=new Ot,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function je(){return K===null?xe:1}let z=n;function Xe(C,Z){return t.getContext(C,Z)}let Ue,Ke,Ee,j,ae,q,R,S,O,ne,Q,ye,ve,ce,de,De,V,Me,fe,Ne,Le,He,tt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",ze,!1),z===null){let Z="webgl2";if(z=Xe(Z,C),z===null)throw Xe(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ot("WebGLRenderer: "+C.message),C}function dt(){Ue=new r_(z),Ue.init(),Le=new GE(z,Ue),Ke=new $y(z,Ue,e,Le),Ee=new OE(z,Ue),Ke.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),W=z.createFramebuffer(),I=z.createFramebuffer(),U=z.createFramebuffer(),j=new l_(z),ae=new SE,q=new kE(z,Ue,Ee,ae,Ke,Le,j),R=new s_(A),S=new hg(z),He=new qy(z,S),O=new o_(z,S,j,He),ne=new h_(z,O,S,He,j),Me=new c_(z,Ke,q),de=new Zy(ae),Q=new wE(A,R,Ue,Ke,He,de),ye=new XE(A,ae),ve=new RE,ce=new DE(Ue),V=new Xy(A,R,Ee,ne,g,l),De=new FE(A,ne,Ke),tt=new qE(z,j,Ke,Ee),fe=new Yy(z,Ue,j),Ne=new a_(z,Ue,j),j.programs=Q.programs,A.capabilities=Ke,A.extensions=Ue,A.properties=ae,A.renderLists=ve,A.shadowMap=De,A.state=Ee,A.info=j}y!==Pn&&(P=new d_(y,t.width,t.height,o,s,r));let Ce=new mu(A,z);this.xr=Ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let C=Ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(C){C!==void 0&&(xe=C,this.setSize(he,ge,!1))},this.getSize=function(C){return C.set(he,ge)},this.setSize=function(C,Z,le=!0){if(Ce.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}he=C,ge=Z,t.width=Math.floor(C*xe),t.height=Math.floor(Z*xe),le===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(he*xe,ge*xe).floor()},this.setDrawingBufferSize=function(C,Z,le){he=C,ge=Z,xe=le,t.width=Math.floor(C*le),t.height=Math.floor(Z*le),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===Pn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Y)},this.getViewport=function(C){return C.copy(Ie)},this.setViewport=function(C,Z,le,te){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,Z,le,te),Ee.viewport(Y.copy(Ie).multiplyScalar(je()).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,Z,le,te){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,Z,le,te),Ee.scissor(J.copy(we).multiplyScalar(je()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(C){Ee.setScissorTest(Ae=C)},this.setOpaqueSort=function(C){Pe=C},this.setTransparentSort=function(C){Ye=C},this.getClearColor=function(C){return C.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,le=!0){let te=0;if(C){let ie=!1;if(K!==null){let Fe=K.texture.format;ie=p.has(Fe)}if(ie){let Fe=K.texture.type,$e=m.has(Fe),Be=V.getClearColor(),qe=V.getClearAlpha(),Qe=Be.r,ht=Be.g,yt=Be.b;$e?(M[0]=Qe,M[1]=ht,M[2]=yt,M[3]=qe,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=Qe,E[1]=ht,E[2]=yt,E[3]=qe,z.clearBufferiv(z.COLOR,0,E))}else te|=z.COLOR_BUFFER_BIT}Z&&(te|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),V.dispose(),ve.dispose(),ce.dispose(),q.dispose(),ae.dispose(),R.dispose(),ne.dispose(),O.dispose(),He.dispose(),tt.dispose(),Q.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Qu),Ce.removeEventListener("sessionend",ed),ss.stop()};function it(C){C.preventDefault(),Wh("WebGLRenderer: Context Lost."),D=!0}function ut(){Wh("WebGLRenderer: Context Restored."),D=!1;let C=j.autoReset,Z=De.enabled,le=De.autoUpdate,te=De.needsUpdate,ie=De.type;dt(),j.autoReset=C,De.enabled=Z,De.autoUpdate=le,De.needsUpdate=te,De.type=ie}function ze(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let Z=C.target;Z.removeEventListener("dispose",At),rn(Z)}function rn(C){Fi(C),ae.remove(C)}function Fi(C){let Z=ae.get(C).programs;Z!==void 0&&(Z.forEach(function(le){Q.releaseProgram(le)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,le,te,ie,Fe){Z===null&&(Z=Ge);let $e=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Be=Um(C,Z,le,te,ie);Ee.setMaterial(te,$e);let qe=le.index,Qe=1;if(te.wireframe===!0){if(qe=O.getWireframeAttribute(le),qe===void 0)return;Qe=2}let ht=le.drawRange,yt=le.attributes.position,Ze=ht.start*Qe,_t=(ht.start+ht.count)*Qe;Fe!==null&&(Ze=Math.max(Ze,Fe.start*Qe),_t=Math.min(_t,(Fe.start+Fe.count)*Qe)),qe!==null?(Ze=Math.max(Ze,0),_t=Math.min(_t,qe.count)):yt!=null&&(Ze=Math.max(Ze,0),_t=Math.min(_t,yt.count));let Zt=_t-Ze;if(Zt<0||Zt===1/0)return;He.setup(ie,te,Be,le,qe);let Nt,Dt=fe;if(qe!==null&&(Nt=S.get(qe),Dt=Ne,Dt.setIndex(Nt)),ie.isMesh)te.wireframe===!0?(Ee.setLineWidth(te.wireframeLinewidth*je()),Dt.setMode(z.LINES)):Dt.setMode(z.TRIANGLES);else if(ie.isLine){let mn=te.linewidth;mn===void 0&&(mn=1),Ee.setLineWidth(mn*je()),ie.isLineSegments?Dt.setMode(z.LINES):ie.isLineLoop?Dt.setMode(z.LINE_LOOP):Dt.setMode(z.LINE_STRIP)}else ie.isPoints?Dt.setMode(z.POINTS):ie.isSprite&&Dt.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let mn=ie._multiDrawStarts,Je=ie._multiDrawCounts,wn=ie._multiDrawCount,wt=qe?S.get(qe).bytesPerElement:1,rs=ae.get(te).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)rs.setValue(z,"_gl_DrawID",gn),Dt.render(mn[gn]/wt,Je[gn])}else if(ie.isInstancedMesh)Dt.renderInstances(Ze,Zt,ie.count);else if(le.isInstancedBufferGeometry){let mn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Je=Math.min(le.instanceCount,mn);Dt.renderInstances(Ze,Zt,Je)}else Dt.render(Ze,Zt)};function ju(C,Z,le,te){L!==null&&C.isNodeMaterial&&L.setObject(te,C),k===!0&&de.setState(C,le,!1),C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Ar(C,Z,te),C.side=Ki,C.needsUpdate=!0,Ar(C,Z,te),C.side=Yt):Ar(C,Z,te)}this.compile=function(C,Z,le=null){le===null&&(le=C),L!==null&&L.renderStart(C,Z,le),v=ce.get(le),v.init(Z),w.push(v),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),C!==le&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),v.setupLights(),L!==null&&L.updateLights(v.state.lightsArray),pe=this.localClippingEnabled,k=de.init(this.clippingPlanes,pe),k===!0&&de.setGlobalState(this.clippingPlanes,Z),L!==null&&De.render(v.state.shadowsArray,le,Z);let te=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let $e=0;$e<Fe.length;$e++){let Be=Fe[$e];ju(Be,le,Z,ie),te.add(Be)}else ju(Fe,le,Z,ie),te.add(Fe)}),v=w.pop(),L!==null&&L.renderEnd(),te},this.compileAsync=function(C,Z,le=null){let te=this.compile(C,Z,le);return new Promise(ie=>{function Fe(){if(te.forEach(function($e){let qe=ae.get($e).currentProgram;(qe===void 0||qe.isReady())&&te.delete($e)}),te.size===0){ie(C);return}setTimeout(Fe,10)}Ue.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Hc=null;function Nm(C){Hc&&Hc(C)}function Qu(){ss.stop()}function ed(){ss.start()}let ss=new lp;ss.setAnimationLoop(Nm),typeof self!="undefined"&&ss.setContext(self),this.setAnimationLoop=function(C){Hc=C,Ce.setAnimationLoop(C),C===null?ss.stop():ss.start()},Ce.addEventListener("sessionstart",Qu),Ce.addEventListener("sessionend",ed),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(C,Z);let le=Ce.enabled===!0&&Ce.isPresenting===!0,te=P!==null&&(K===null||le)&&P.begin(A,K);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Z),Z=Ce.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,K),v=ce.get(C,w.length),v.init(Z),v.state.textureUnits=q.getTextureUnits(),w.push(v),ue.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?_e.setFromArrayCamera(Z):se.setFromProjectionMatrix(ue,Wn,Z.reversedDepth),pe=this.localClippingEnabled,k=de.init(this.clippingPlanes,pe),b=ve.get(C,_.length),b.init(),_.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let $e=A.xr.getDepthSensingMesh();$e!==null&&Nc($e,Z,-1/0,A.sortObjects)}Nc(C,Z,0,A.sortObjects),b.finish(),L!==null&&L.updateLights(v.state.lightsArray),A.sortObjects===!0&&b.sort(Pe,Ye),We=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,We&&V.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),k===!0&&de.beginShadows();let ie=v.state.shadowsArray;if(De.render(ie,C,Z),k===!0&&de.endShadows(),(te&&P.hasRenderPass())===!1){let $e=b.opaque,Be=b.transmissive;if(v.setupLights(),Z.isArrayCamera){let qe=Z.cameras;if(Be.length>0)for(let Qe=0,ht=qe.length;Qe<ht;Qe++){let yt=qe[Qe];nd($e,Be,C,yt)}We&&V.render(C);for(let Qe=0,ht=qe.length;Qe<ht;Qe++){let yt=qe[Qe];td(b,C,yt,yt.viewport)}}else Be.length>0&&nd($e,Be,C,Z),We&&V.render(C),td(b,C,Z)}K!==null&&H===0&&(q.updateMultisampleRenderTarget(K),q.updateRenderTargetMipmap(K)),te&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),He.resetDefaultState(),N=-1,G=null,w.pop(),w.length>0?(v=w[w.length-1],q.setTextureUnits(v.state.textureUnits),k===!0&&de.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,L!==null&&L.renderEnd()};function Nc(C,Z,le,te){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){let $e=Z.isArrayCamera?_e:se;if(!C.frustumCulled||C.intersectsFrustum($e)){te&&Te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);let Be=ne.update(C),qe=C.material;qe.visible&&b.push(C,Be,qe,le,Te.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let $e=Z.isArrayCamera?_e:se;if(!C.frustumCulled||C.intersectsFrustum($e)){let Be=ne.update(C),qe=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Te.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Te.copy(Be.boundingSphere.center)),Te.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(qe)){let Qe=Be.groups;for(let ht=0,yt=Qe.length;ht<yt;ht++){let Ze=Qe[ht],_t=qe[Ze.materialIndex];_t&&_t.visible&&b.push(C,Be,_t,le,Te.z,Ze,Z)}}else qe.visible&&b.push(C,Be,qe,le,Te.z,null,Z)}}}let Fe=C.children;for(let $e=0,Be=Fe.length;$e<Be;$e++)Nc(Fe[$e],Z,le,te)}function td(C,Z,le,te){let{opaque:ie,transmissive:Fe,transparent:$e}=C;v.setupLightsView(le),k===!0&&de.setGlobalState(A.clippingPlanes,le),te&&Ee.viewport(Y.copy(te)),ie.length>0&&Yo(ie,Z,le),Fe.length>0&&Yo(Fe,Z,le),$e.length>0&&Yo($e,Z,le),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function nd(C,Z,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[te.id]===void 0){let Ze=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[te.id]=new Un(1,1,{generateMipmaps:!0,type:Ze?ei:Pn,minFilter:Ii,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Fe=v.state.transmissionRenderTarget[te.id],$e=te.viewport||Y;Fe.setSize($e.z*A.transmissionResolutionScale,$e.w*A.transmissionResolutionScale);let Be=A.getRenderTarget(),qe=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(Fe),A.getClearColor(X),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),We&&V.render(le);let ht=A.toneMapping;A.toneMapping=hi;let yt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),v.setupLightsView(te),k===!0&&de.setGlobalState(A.clippingPlanes,te),Yo(C,le,te),q.updateMultisampleRenderTarget(Fe),q.updateRenderTargetMipmap(Fe),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let _t=0,Zt=Z.length;_t<Zt;_t++){let Nt=Z[_t],{object:Dt,geometry:mn,material:Je,group:wn}=Nt;if(Je.side===Yt&&Dt.layers.test(te.layers)){let wt=Je.side;Je.side=An,Je.needsUpdate=!0,id(Dt,le,te,mn,Je,wn),Je.side=wt,Je.needsUpdate=!0,Ze=!0}}Ze===!0&&(q.updateMultisampleRenderTarget(Fe),q.updateRenderTargetMipmap(Fe))}A.setRenderTarget(Be,qe,Qe),A.setClearColor(X,re),yt!==void 0&&(te.viewport=yt),A.toneMapping=ht}function Yo(C,Z,le){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let ie=0,Fe=C.length;ie<Fe;ie++){let $e=C[ie],{object:Be,geometry:qe,group:Qe}=$e,ht=$e.material;ht.allowOverride===!0&&te!==null&&(ht=te),Be.layers.test(le.layers)&&id(Be,Z,le,qe,ht,Qe)}}function id(C,Z,le,te,ie,Fe){L!==null&&ie.isNodeMaterial&&L.setObject(C,ie),C.onBeforeRender(A,Z,le,te,ie,Fe),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(A,Z,le,te,C,Fe),ie.transparent===!0&&ie.side===Yt&&ie.forceSinglePass===!1?(ie.side=An,ie.needsUpdate=!0,A.renderBufferDirect(le,Z,te,ie,C,Fe),ie.side=Ki,ie.needsUpdate=!0,A.renderBufferDirect(le,Z,te,ie,C,Fe),ie.side=Yt):A.renderBufferDirect(le,Z,te,ie,C,Fe),C.onAfterRender(A,Z,le,te,ie,Fe)}function sd(C){let Z=0;for(let le of C)le.texture!==null&&Z++;return Z}function Ar(C,Z,le){Z.isScene!==!0&&(Z=Ge);let te=ae.get(C),ie=v.state.lights,Fe=v.state.shadowsArray,$e=ie.state.version,Be=Q.getParameters(C,ie.state,Fe,Z,le,v.state.lightProbeGridArray),qe=Q.getProgramCacheKey(Be),Qe=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,te.fog=Z.fog;let ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=R.get(C.envMap||te.environment,ht),te.envMapRotation=te.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",At),Qe=new Map,te.programs=Qe,te.programVariants=new Map);let yt=Qe.get(qe);if(yt!==void 0){if(te.currentProgram===yt&&te.lightsStateVersion===$e)return od(C,Be),yt}else Be.uniforms=Q.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,le,Be),C.onBeforeCompile(Be,A),yt=Q.acquireProgram(Be,qe),Qe.set(qe,yt),te.uniforms=Be.uniforms;let Ze=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=de.uniform),od(C,Be),te.needsLights=Om(C),te.lightsStateVersion=$e,te.needsLights&&(Ze.ambientLightColor.value=ie.state.ambient,Ze.lightProbe.value=ie.state.probe,Ze.sunLights.value=ie.state.sun,Ze.sunLightShadows.value=ie.state.sunShadow,Ze.directionalLights.value=ie.state.directional,Ze.directionalLightShadows.value=ie.state.directionalShadow,Ze.spotLights.value=ie.state.spot,Ze.spotLightShadows.value=ie.state.spotShadow,Ze.rectAreaLights.value=ie.state.rectArea,Ze.ltc_1.value=ie.state.rectAreaLTC1,Ze.ltc_2.value=ie.state.rectAreaLTC2,Ze.pointLights.value=ie.state.point,Ze.pointLightShadows.value=ie.state.pointShadow,Ze.hemisphereLights.value=ie.state.hemi,Ze.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ze.sunShadowCascade.value=ie.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ie.state.spotLightMatrix,Ze.spotLightMap.value=ie.state.spotLightMap,Ze.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=sd(v.state.lightProbeGridArray),te.currentProgram=yt,te.uniformsList=null,yt}function Bm(C,Z,le,te,ie){let Fe=ae.get(C),$e=Fe.currentProgram.id+","+te+","+ie,Be=Fe.programVariants.get($e);return Be===void 0?(Be=Ar(C,Z,le),Fe.programVariants.set($e,Be)):(Fe.currentProgram=Be,Fe.uniformsList=null,Fe.outputColorSpace=te,Fe.toneMapping=ie),Be}function rd(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=fr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function od(C,Z){let le=ae.get(C);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Um(C,Z,le,te,ie){Z.isScene!==!0&&(Z=Ge),q.resetTextureUnits();let Fe=Z.fog,$e=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Z.environment:null,Be=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Et.workingColorSpace,qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Qe=R.get(te.envMap||$e,qe),ht=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,yt=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ze=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,Zt=!!le.morphAttributes.color,Nt=hi;te.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,Je=ae.get(te),wn=v.state.lights;if(k===!0&&(pe===!0||C!==G)){let zt=C===G&&te.id===N;de.setState(te,C,zt)}let wt=!1,rs=!1;te.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==wn.state.version||ie.isBatchedMesh&&Je.batching===!1||!ie.isBatchedMesh&&Je.batching===!0||ie.isBatchedMesh&&Je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Je.instancing===!1||!ie.isInstancedMesh&&Je.instancing===!0||ie.isSkinnedMesh&&Je.skinning===!1||!ie.isSkinnedMesh&&Je.skinning===!0||ie.isInstancedMesh&&Je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Je.instancingMorph===!1&&ie.morphTexture!==null||Je.envMap!==Qe||te.fog===!0&&Je.fog!==Fe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==de.numPlanes||Je.numIntersection!==de.numIntersection)||Je.vertexAlphas!==ht||Je.vertexTangents!==yt||Je.morphTargets!==Ze||Je.morphNormals!==_t||Je.morphColors!==Zt||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==sd(v.state.lightProbeGridArray)?wt=!0:(Je.outputColorSpace!==Be||Je.toneMapping!==Nt)&&(rs=!0):(wt=!0,Je.__version=te.version);let gn=Je.currentProgram;(wt===!0||rs===!0)&&(gn=rs===!0?Bm(te,Z,ie,Be,Nt):Ar(te,Z,ie),L&&te.isNodeMaterial&&L.onUpdateProgram(te,gn,Je));let $o=!1,Oi=!1,os=!1,bt=gn.getUniforms(),un=Je.uniforms;if(Ee.useProgram(gn.program)&&($o=!0,Oi=!0,os=!0),te.id!==N&&(N=te.id,Oi=!0),$o||G!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(z,"projectionMatrix",C.projectionMatrix),bt.setValue(z,"viewMatrix",C.matrixWorldInverse);let on=bt.map.cameraPosition;on!==void 0&&on.setValue(z,Se.setFromMatrixPosition(C.matrixWorld)),Ke.logarithmicDepthBuffer&&bt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&bt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),G!==C&&(G=C,Oi=!0,os=!0)}if(Je.needsLights&&(wn.state.sunShadowMap.length>0&&bt.setValue(z,"sunShadowMap",wn.state.sunShadowMap,q),wn.state.directionalShadowMap.length>0&&bt.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,q),wn.state.spotShadowMap.length>0&&bt.setValue(z,"spotShadowMap",wn.state.spotShadowMap,q),wn.state.pointShadowMap.length>0&&bt.setValue(z,"pointShadowMap",wn.state.pointShadowMap,q)),ie.isSkinnedMesh){bt.setOptional(z,ie,"bindMatrix"),bt.setOptional(z,ie,"bindMatrixInverse");let zt=ie.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),bt.setValue(z,"boneTexture",zt.boneTexture,q))}ie.isBatchedMesh&&(bt.setOptional(z,ie,"batchingTexture"),bt.setValue(z,"batchingTexture",ie._matricesTexture,q),bt.setOptional(z,ie,"batchingIdTexture"),bt.setValue(z,"batchingIdTexture",ie._indirectTexture,q),bt.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&bt.setValue(z,"batchingColorTexture",ie._colorsTexture,q));let qn=le.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Me.update(ie,le,gn),(Oi||Je.receiveShadow!==ie.receiveShadow)&&(Je.receiveShadow=ie.receiveShadow,bt.setValue(z,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=$E()),Oi){if(bt.setValue(z,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Fm(un,os),Fe&&te.fog===!0&&ye.refreshFogUniforms(un,Fe),ye.refreshMaterialUniforms(un,te,xe,ge,v.state.transmissionRenderTarget[C.id]),Je.needsLights&&Je.numLightProbeGrids>0){let zt=x,on=0;for(let yi of v.state.lightProbeGridArray)yi.texture!==null&&(zt.textures[on]=yi.texture,zt.min[on]=yi.boundingBox.min,zt.max[on]=yi.boundingBox.max,zt.resolution[on]=yi.resolution,on++);for(let yi in zt)zt[yi].length=on;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}fr.upload(z,rd(Je),un,q)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(fr.upload(z,rd(Je),un,q),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&bt.setValue(z,"center",ie.center),bt.setValue(z,"modelViewMatrix",ie.modelViewMatrix),bt.setValue(z,"normalMatrix",ie.normalMatrix),bt.setValue(z,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let zt=te.uniformsGroups;for(let on=0,yi=zt.length;on<yi;on++){let ld=zt[on];tt.update(ld,gn),tt.bind(ld,gn)}}return gn}function Fm(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Om(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(C,Z,le){let te=ae.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ae.get(C.texture).__webglTexture=Z,ae.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let le=ae.get(C);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,le=0){K=C,$=Z,H=le;let te=null,ie=!1,Fe=!1;if(C){let Be=ae.get(C);if(Be.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(z.FRAMEBUFFER,Be.__webglFramebuffer),Y.copy(C.viewport),J.copy(C.scissor),oe=C.scissorTest,Ee.viewport(Y),Ee.scissor(J),Ee.setScissorTest(oe),N=-1;return}else if(Be.__webglFramebuffer===void 0)q.setupRenderTarget(C);else if(Be.__hasExternalTextures)q.rebindTextures(C,ae.get(C.texture).__webglTexture,ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ht=C.depthTexture;if(Be.__boundDepthTexture!==ht){if(ht!==null&&ae.has(ht)&&(C.width!==ht.image.width||C.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);let Qe=ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?te=Qe[Z][le]:te=Qe[Z],ie=!0):C.samples>0&&q.useMultisampledRTT(C)===!1?te=ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?te=Qe[le]:te=Qe,Y.copy(C.viewport),J.copy(C.scissor),oe=C.scissorTest}else Y.copy(Ie).multiplyScalar(xe).floor(),J.copy(we).multiplyScalar(xe).floor(),oe=Ae;if(le!==0&&(te=W),Ee.bindFramebuffer(z.FRAMEBUFFER,te)&&Ee.drawBuffers(C,te),Ee.viewport(Y),Ee.scissor(J),Ee.setScissorTest(oe),ie){let Be=ae.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Be.__webglTexture,le)}else if(Fe){let Be=Z;for(let qe=0;qe<C.textures.length;qe++){let Qe=ae.get(C.textures[qe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+qe,Qe.__webglTexture,le,Be)}}else if(C!==null&&le!==0){let Be=ae.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Be.__webglTexture,le)}N=-1};function ad(C){let Z=ae.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=Ke.textureFormatReadable(C.format),Z.__typeReadable=Ke.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,le,te,ie,Fe,$e,Be=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe){Ee.bindFramebuffer(z.FRAMEBUFFER,qe);try{let Qe=C.textures[Be],ht=Qe.format,yt=Qe.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be);let Ze=ad(Qe);if(Ze.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-te&&le>=0&&le<=C.height-ie&&z.readPixels(Z,le,te,ie,Le.convert(ht),Le.convert(yt),Fe)}finally{let Qe=K!==null?ae.get(K).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,le,te,ie,Fe,$e,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe)if(Z>=0&&Z<=C.width-te&&le>=0&&le<=C.height-ie){Ee.bindFramebuffer(z.FRAMEBUFFER,qe);let Qe=C.textures[Be],ht=Qe.format,yt=Qe.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be);let Ze=ad(Qe);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,Fe.byteLength,z.STREAM_READ),z.readPixels(Z,le,te,ie,Le.convert(ht),Le.convert(yt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Zt=K!==null?ae.get(K).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,Zt);let Nt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cf(z,Nt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Fe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(Nt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,le=0){let te=Math.pow(2,-le),ie=Math.floor(C.image.width*te),Fe=Math.floor(C.image.height*te),$e=Z!==null?Z.x:0,Be=Z!==null?Z.y:0;q.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,le,0,0,$e,Be,ie,Fe),Ee.unbindTexture()},this.copyTextureToTexture=function(C,Z,le=null,te=null,ie=0,Fe=0){let $e,Be,qe,Qe,ht,yt,Ze,_t,Zt,Nt=C.isCompressedTexture?C.mipmaps[Fe]:C.image;if(le!==null)$e=le.max.x-le.min.x,Be=le.max.y-le.min.y,qe=le.isBox3?le.max.z-le.min.z:1,Qe=le.min.x,ht=le.min.y,yt=le.isBox3?le.min.z:0;else{let bt=Math.pow(2,-ie);$e=Math.floor(Nt.width*bt),Be=Math.floor(Nt.height*bt),C.isDataArrayTexture?qe=Nt.depth:C.isData3DTexture?qe=Math.floor(Nt.depth*bt):qe=1,Qe=0,ht=0,yt=0}te!==null?(Ze=te.x,_t=te.y,Zt=te.z):(Ze=0,_t=0,Zt=0);let Dt=Le.convert(Z.format),mn=Le.convert(Z.type),Je;Z.isData3DTexture?(q.setTexture3D(Z,0),Je=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(q.setTexture2DArray(Z,0),Je=z.TEXTURE_2D_ARRAY):(q.setTexture2D(Z,0),Je=z.TEXTURE_2D),Ee.activeTexture(z.TEXTURE0),Ee.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Ee.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Ee.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);let wn=Ee.getParameter(z.UNPACK_ROW_LENGTH),wt=Ee.getParameter(z.UNPACK_IMAGE_HEIGHT),rs=Ee.getParameter(z.UNPACK_SKIP_PIXELS),gn=Ee.getParameter(z.UNPACK_SKIP_ROWS),$o=Ee.getParameter(z.UNPACK_SKIP_IMAGES);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,Nt.width),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Nt.height),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,Qe),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,ht),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,yt);let Oi=C.isDataArrayTexture||C.isData3DTexture,os=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let bt=ae.get(C),un=ae.get(Z),qn=ae.get(bt.__renderTarget),zt=ae.get(un.__renderTarget);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let on=0;on<qe;on++)Oi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(C).__webglTexture,ie,yt+on),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.get(Z).__webglTexture,Fe,Zt+on)),z.blitFramebuffer(Qe,ht,Qe+$e,ht+Be,Ze,_t,Ze+$e,_t+Be,z.DEPTH_BUFFER_BIT,z.NEAREST);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||ae.has(C)){let bt=ae.get(C),un=ae.get(Z);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<qe;qn++)Oi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.__webglTexture,ie,yt+qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,ie),os?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,un.__webglTexture,Fe,Zt+qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,un.__webglTexture,Fe),ie!==0?z.blitFramebuffer(Qe,ht,Qe+$e,ht+Be,Ze,_t,Ze+$e,_t+Be,z.COLOR_BUFFER_BIT,z.NEAREST):os?z.copyTexSubImage3D(Je,Fe,Ze,_t,Zt+qn,Qe,ht,$e,Be):z.copyTexSubImage2D(Je,Fe,Ze,_t,Qe,ht,$e,Be);Ee.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else os?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Je,Fe,Ze,_t,Zt,$e,Be,qe,Dt,mn,Nt.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Je,Fe,Ze,_t,Zt,$e,Be,qe,Dt,Nt.data):z.texSubImage3D(Je,Fe,Ze,_t,Zt,$e,Be,qe,Dt,mn,Nt):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Fe,Ze,_t,$e,Be,Dt,mn,Nt.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Fe,Ze,_t,Nt.width,Nt.height,Dt,Nt.data):z.texSubImage2D(z.TEXTURE_2D,Fe,Ze,_t,$e,Be,Dt,mn,Nt);Ee.pixelStorei(z.UNPACK_ROW_LENGTH,wn),Ee.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),Ee.pixelStorei(z.UNPACK_SKIP_PIXELS,rs),Ee.pixelStorei(z.UNPACK_SKIP_ROWS,gn),Ee.pixelStorei(z.UNPACK_SKIP_IMAGES,$o),Fe===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(Je),Ee.unbindTexture()},this.initRenderTarget=function(C){ae.get(C).__webglFramebuffer===void 0&&q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){$=0,H=0,K=null,Ee.reset(),He.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function JE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function KE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function jE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mp),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function QE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(yu)}function eM(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function tM(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mp))}function nM(i){this.enabled!==!1&&this._handleKeyDown(i)}function iM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(yu)}function sM(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function rM(i){this.enabled!==!1&&i.preventDefault()}function oM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function aM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var _p,yu,Mp,oc,Ep,ZE,tn,In,St,xu,ac,bp=ki(()=>{Ho();_p={type:"change"},yu={type:"start"},Mp={type:"end"},oc=new Ci,Ep=new Nn,ZE=Math.cos(70*$h.DEG2RAD),tn=new F,In=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xu=1e-6,ac=class extends _o{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Bn,this._lastTargetPosition=new F,this._quat=new Bn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lr,this._sphericalDelta=new lr,this._scale=1,this._panOffset=new F,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new F,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KE.bind(this),this._onPointerDown=JE.bind(this),this._onPointerUp=jE.bind(this),this._onContextMenu=rM.bind(this),this._onMouseWheel=tM.bind(this),this._onKeyDown=nM.bind(this),this._onTouchStart=iM.bind(this),this._onTouchMove=sM.bind(this),this._onMouseDown=QE.bind(this),this._onMouseMove=eM.bind(this),this._interceptControlDown=oM.bind(this),this._interceptControlUp=aM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_p),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=tn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<ZE?this.object.lookAt(this.target):(Ep.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(Ep,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xu||this._lastTargetPosition.distanceToSquared(this.target)>xu?(this.dispatchEvent(_p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Ct(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function lM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function No(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Ht.has(n))return Ht.get(n);let s=256,r=256,a=Ct(s,r),o=a.getContext("2d"),l=Ct(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),o.fillStyle=e,o.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;o.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",o.fillRect(g,y,3,2)}if(o.fillStyle="rgba(72, 68, 62, 0.28)",o.fillRect(0,r-22,s,22),i==="bungalow_plain"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let f=12;f<r-22;f+=14)o.beginPath(),o.moveTo(0,f),o.lineTo(s,f),o.stroke()}else if(i==="bungalow_unit_front"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let b=12;b<r-22;b+=14)o.beginPath(),o.moveTo(0,b),o.lineTo(s,b),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.16)",o.fillRect(0,0,5,r-22),o.fillRect(s-5,0,5,r-22);let f=28,g=r-144,y=56,p=122;o.fillStyle="#3f634f",o.fillRect(f,g,y,p),o.strokeStyle="#e9e1d2",o.lineWidth=3,o.strokeRect(f,g,y,p),o.fillStyle="#3a505c",o.fillRect(f+5,g+5,y-10,22),o.strokeStyle="#e9e1d2",o.lineWidth=1.5,o.beginPath(),o.moveTo(f+y/2,g+5),o.lineTo(f+y/2,g+27),o.stroke();let m=104,M=r-142,E=124,x=74;o.fillStyle="#3c525f",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(m,M,E,x),o.fillStyle="#cfc5b4",o.fillRect(m-4,M+x+1,E+8,7),o.lineWidth=2,o.beginPath(),o.moveTo(m+E/3,M),o.lineTo(m+E/3,M+x),o.moveTo(m+E*2/3,M),o.lineTo(m+E*2/3,M+x),o.moveTo(m,M+x*.32),o.lineTo(m+E,M+x*.32),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(m+4,M+4,E-8,x-8),c.fillRect(f+6,g+6,y-12,20)}else if(i==="bungalow_unit_back"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let m=12;m<r-22;m+=14)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.14)",o.fillRect(0,0,4,r-22),o.fillRect(s-4,0,4,r-22);let f=78,g=r-146,y=100,p=64;o.fillStyle="#3c525f",o.fillRect(f,g,y,p),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(f,g,y,p),o.fillStyle="#cfc5b4",o.fillRect(f-4,g+p+1,y+8,6),o.lineWidth=2,o.beginPath(),o.moveTo(f+y/2,g),o.lineTo(f+y/2,g+p),o.moveTo(f,g+p*.36),o.lineTo(f+y,g+p*.36),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(f+4,g+4,y-8,p-8)}else if(i==="bungalow"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let y=12;y<r-22;y+=14)o.beginPath(),o.moveTo(0,y),o.lineTo(s,y),o.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let p=y*g;if(y===1)o.fillStyle="#4e6c5a",o.fillRect(p+14,r-108,34,86),o.strokeStyle="#33483b",o.lineWidth=2,o.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,x=48;o.fillStyle="#3e5460",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=3,o.strokeRect(m,M,E,x),o.lineWidth=1.5,o.beginPath(),o.moveTo(m+E/2,M),o.lineTo(m+E/2,M+x),o.moveTo(m,M+x*.45),o.lineTo(m+E,M+x*.45),o.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,x-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let m=8;m<r-22;m+=10)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,p=s/g;for(let m=0;m<f;m++){let M=10+m*y;o.fillStyle="rgba(80, 75, 65, 0.14)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=E*p,b=E===1,v=Math.round(p*.54),_=x+(p-v)/2,w=M+6,P=y*.58;o.fillStyle="#435c69",o.fillRect(_,w,v,P),o.strokeStyle="#efe9dc",o.lineWidth=2.2,o.strokeRect(_,w,v,P),o.beginPath(),o.moveTo(_+v/2,w),o.lineTo(_+v/2,w+P),o.stroke(),b&&(o.fillStyle=lM(e,-18),o.fillRect(_-4,w+P*.55,v+8,y*.34),o.strokeStyle="rgba(50,55,52,0.35)",o.lineWidth=1.5,o.strokeRect(_-4,w+P*.55,v+8,y*.34));let A=(m*17+E*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(_+2,w+2,v-4,b?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;o.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",o.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;o.fillStyle="rgba(70, 68, 62, 0.16)",o.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,x=82;o.fillStyle="#3d5159",o.fillRect(m,M,E,x),o.strokeStyle="#cdd6d6",o.lineWidth=1.5,o.strokeRect(m,M,E,x);for(let b=1;b<3;b++)o.beginPath(),o.moveTo(m+E*b/3,M),o.lineTo(m+E*b/3,M+x),o.stroke();for(let b=1;b<4;b++)o.beginPath(),o.moveTo(m,M+x*b/4),o.lineTo(m+E,M+x*b/4),o.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,x-4)),(y===2||y===3)&&(o.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",o.fillRect(p+6,r-96,g-8,96),o.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",o.lineWidth=2,o.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){o.fillStyle="#8b3e36",o.fillRect(0,r-28,s,28),o.fillStyle="#c83b2c",o.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,p=s/g;for(let m=0;m<f;m++){let M=14+m*y;for(let E=0;E<g;E++){let x=E*p+6,b=M+10,v=p-12,_=y*.64;o.fillStyle="#475c66",o.fillRect(x,b,v,_),o.strokeStyle="#8e322b",o.lineWidth=2.5,o.strokeRect(x,b,v,_),o.lineWidth=1.4,o.beginPath(),o.moveTo(x+v/2,b),o.lineTo(x+v/2,b+_),o.moveTo(x,b+_*.36),o.lineTo(x+v,b+_*.36),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(x+2,b+2,v-4,_-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,p=s/g;o.fillStyle=i==="school"?"#b8533b":"#6b7576",o.fillRect(0,0,s,12);for(let m=0;m<f;m++){let M=16+m*y;o.fillStyle="rgba(80, 75, 65, 0.12)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=Math.round(p*.52),b=E*p+(p-x)/2,v=M+6,_=y*.64;o.fillStyle="#3f5a69",o.fillRect(b,v,x,_),o.strokeStyle="#f5f0e6",o.lineWidth=2.4,o.strokeRect(b,v,x,_),o.lineWidth=1.6,o.beginPath(),o.moveTo(b+x/2,v),o.lineTo(b+x/2,v+_),o.moveTo(b,v+_*.35),o.lineTo(b+x,v+_*.35),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(b+2,v+2,x-4,_-4))}}}let h=new Rt(a);h.wrapS=ai,h.wrapT=Cn,h.colorSpace=pt,h.anisotropy=4;let d=new Rt(l);d.wrapS=ai,d.wrapT=Cn;let u={map:h,emissiveMap:d};return Ht.set(n,u),u}function _u(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Ht.has(t))return Ht.get(t);let n=(m,M)=>{let E=Ct(m,M),x=E.getContext("2d");x.fillStyle=i,x.fillRect(0,0,m,M),x.strokeStyle="rgba(92, 50, 38, 0.22)",x.lineWidth=1;for(let b=12;b<M-18;b+=12)x.beginPath(),x.moveTo(0,b),x.lineTo(m,b),x.stroke();return x.fillStyle="#e8e0cf",x.fillRect(0,0,m,10),x.fillStyle="rgba(72, 68, 62, 0.34)",x.fillRect(0,M-18,m,18),{c:E,ctx:x}},s=(m,M,E,x,b,v)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,x+v,b+8,6),m.fillStyle="#38515e",m.fillRect(E,x,b,v),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,x,b,v),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+b/2,x),m.lineTo(E+b/2,x+v),m.moveTo(E,x+v*.36),m.lineTo(E+b,x+v*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,x+3,b-6,v-6))},r=(m,M,E,x,b,v)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,x-4,b+8,v+4),m.fillStyle="#3f6350",m.fillRect(E,x,b,v),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,x,b,v),m.fillStyle="#3a5360",m.fillRect(E+8,x+8,b-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,x+8,b-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,x+9,b-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+b-10,x+v*.54,5,9)},a=256,o=144,{c:l,ctx:c}=n(a,o),h=Ct(a,o),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,a,o),e==="one_door_one_window"?(r(c,d,34,34,62,o-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,a-22-54,42,54,52),r(c,d,104,38,48,o-18-38));let{c:u}=n(a,o),f=new Rt(l);f.colorSpace=pt;let g=new Rt(h);g.colorSpace=pt;let y=new Rt(u);y.colorSpace=pt;let p={frontMap:f,frontEmissive:g,sideMap:y};return Ht.set(t,p),p}function vp(i="#a54f40"){let e=`exact_school|${i}`;if(Ht.has(e))return Ht.get(e);let t=(H,K,N)=>{H.fillStyle=i,H.fillRect(0,0,K,N);let G=8,Y=18;H.strokeStyle="rgba(235, 224, 206, 0.24)",H.lineWidth=1;for(let J=0;J<N;J+=G){H.beginPath(),H.moveTo(0,J),H.lineTo(K,J),H.stroke();let oe=J/G%2*(Y/2);for(let X=oe;X<K;X+=Y)(X*13+J*7)%11===0?(H.fillStyle="rgba(70, 26, 18, 0.14)",H.fillRect(X+1,J+1,Y-2,G-2)):(X*17+J*5)%13===0&&(H.fillStyle="rgba(215, 130, 102, 0.12)",H.fillRect(X+1,J+1,Y-2,G-2)),H.beginPath(),H.moveTo(X,J),H.lineTo(X,J+G),H.stroke()}H.fillStyle="rgba(55, 20, 16, 0.28)",H.fillRect(0,0,K,10),H.fillStyle="rgba(82, 34, 28, 0.36)",H.fillRect(0,N-16,K,16)},n=(H,K,N,G,Y,J,oe=!0)=>{H.fillStyle="#d6cfc2",H.fillRect(N-2,G+J,Y+4,4),H.fillStyle="#384c57",H.fillRect(N,G,Y,J),H.strokeStyle="#7c251d",H.lineWidth=2.6,H.strokeRect(N,G,Y,J),H.strokeStyle="#923026",H.lineWidth=1.4;for(let X=1;X<3;X++)H.beginPath(),H.moveTo(N+Y*X/3,G),H.lineTo(N+Y*X/3,G+J),H.stroke();for(let X=1;X<4;X++)H.beginPath(),H.moveTo(N,G+J*X/4),H.lineTo(N+Y,G+J*X/4),H.stroke();oe&&K&&(K.fillStyle="#ffd985",K.fillRect(N+3,G+3,Y-6,J-6))},s=1024,r=256,a=Ct(s,r),o=a.getContext("2d"),l=Ct(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(o,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(H=>{let K=h+H*u-5;o.fillStyle="rgba(220, 198, 178, 0.32)",o.fillRect(K,10,10,r-26),o.strokeStyle="rgba(72, 28, 20, 0.25)",o.lineWidth=1,o.strokeRect(K,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},x={11:"严",12:"肃",13:"活",14:"泼"};for(let H=0;H<16;H++){let K=h+(H+.5)*u,N=K-f/2;if(n(o,c,N,p,f,g,H%3!==1),H===7){let Y=u*1.66,J=104,oe=h+7*u+(u*2-Y)/2,X=r-J-4;o.fillStyle="#2d3538",o.fillRect(oe,X,Y,J),o.strokeStyle="#6d2b22",o.lineWidth=3,o.strokeRect(oe,X,Y,J),o.strokeStyle="#8b999e",o.lineWidth=2,o.beginPath(),o.moveTo(oe+Y/2,X),o.lineTo(oe+Y/2,X+J),o.moveTo(oe,X+28),o.lineTo(oe+Y,X+28),o.stroke(),c.fillStyle="#ffe5a3",c.fillRect(oe+8,X+8,Y-16,J-18)}else H!==8&&n(o,c,N,m,f,y,H%2===0);let G=E[H]||x[H]||null;if(G){let oe=K-21,X=100;o.fillStyle="#f8f4ea",o.fillRect(oe,X,42,42),o.strokeStyle="rgba(130, 118, 102, 0.65)",o.lineWidth=1.6,o.strokeRect(oe,X,42,42),o.fillStyle="#c82b23",o.font='bold 30px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(G,K,X+42/2+1)}}let b=Ct(s,r),v=b.getContext("2d");t(v,s,r);for(let H=0;H<16;H++){let N=h+(H+.5)*u-f/2;n(v,null,N,p,f,g,!1),n(v,null,N,m,f,y,!1)}let _=Ct(256,256),w=_.getContext("2d"),P=Ct(256,256),A=P.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(w,256,256),n(w,A,96,24,64,72,!0),n(w,A,96,148,64,76,!0);let D=Ct(512,256),L=D.getContext("2d"),W=Ct(512,256),I=W.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(L,512,256);for(let H=0;H<5;H++){let K=32+H*94;if(n(L,I,K,24,54,72,H%2===0),H===2){let N=K-6,G=66,Y=104,J=256-Y-4;L.fillStyle="#ebe4d6",L.fillRect(N-5,J-5,G+10,Y+5),L.fillStyle="#335947",L.fillRect(N,J,G,Y),L.strokeStyle="#1f362b",L.lineWidth=3,L.strokeRect(N,J,G,Y),L.fillStyle="#2d434e",L.fillRect(N+5,J+5,G-10,20),L.fillRect(N+6,J+30,G/2-9,40),L.fillRect(N+G/2+3,J+30,G/2-9,40),L.strokeStyle="#ece5d6",L.lineWidth=1.8,L.strokeRect(N+5,J+5,G-10,20),L.strokeRect(N+6,J+30,G/2-9,40),L.strokeRect(N+G/2+3,J+30,G/2-9,40),L.strokeStyle="#1c2f26",L.lineWidth=2.4,L.beginPath(),L.moveTo(N+G/2,J+27),L.lineTo(N+G/2,J+Y),L.stroke(),L.fillStyle="#e6d8b5",L.fillRect(N+G/2-7,J+64,4,12),L.fillRect(N+G/2+3,J+64,4,12),I.fillStyle="#ffd984",I.fillRect(N+6,J+6,G-12,18),I.fillRect(N+7,J+31,G/2-11,38),I.fillRect(N+G/2+4,J+31,G/2-11,38)}else n(L,I,K,148,54,76,H%2===1)}let U=(H,K=!0)=>{let N=new Rt(H);return K&&(N.colorSpace=pt),N.anisotropy=4,N},$={mainFront:U(a,!0),mainEmissive:U(l,!1),mainBack:U(b,!0),wingFront:U(_,!0),wingFrontEmissive:U(P,!1),wingWest:U(D,!0),wingWestEmissive:U(W,!1)};return Ht.set(e,$),$}function wp(){if(Ht.has("red_brick_fence"))return Ht.get("red_brick_fence");let i=256,e=128,t=Ct(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let o=12;o<e-14;o+=s){n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();let l=Math.floor(o/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,o+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,o+1,r-2,s-2)),n.beginPath(),n.moveTo(h,o),n.lineTo(h,o+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new Rt(t);return a.wrapS=ai,a.wrapT=Cn,a.colorSpace=pt,a.anisotropy=4,Ht.set("red_brick_fence",a),a}function Sp(i="#a6493b"){let e=`auditorium|${i}`;if(Ht.has(e))return Ht.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let x=0;x<m;x+=M){y.beginPath(),y.moveTo(0,x),y.lineTo(p,x),y.stroke();let b=x/M%2*(E/2);for(let v=b;v<p;v+=E)(v*11+x*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(v+1,x+1,E-2,M-2)),y.beginPath(),y.moveTo(v,x),y.lineTo(v,x+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=Ct(512,256),s=n.getContext("2d"),r=Ct(512,256),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let o=6,l=512/o;for(let y=0;y<o;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,x=136,b=E/2,v=_=>{_.beginPath(),_.arc(m+b,M+b,b,Math.PI,0,!1),_.lineTo(m+E,M+x),_.lineTo(m,M+x),_.closePath()};s.fillStyle="#32444f",v(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+b,M),s.lineTo(m+b,M+x);for(let _=1;_<=3;_++)s.moveTo(m,M+b+(x-b)*_/4),s.lineTo(m+E,M+b+(x-b)*_/4);s.stroke(),a.fillStyle="#ffd57a",v(a),a.fill()}let c=Ct(512,256),h=c.getContext("2d"),d=Ct(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,p=!0)=>{let m=new Rt(y);return p&&(m.colorSpace=pt),m.anisotropy=4,m},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Ht.set(e,g),g}function Tp(){if(Ht.has("red_brick_tower"))return Ht.get("red_brick_tower");let i=256,e=256,t=Ct(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let o=new Rt(t);return o.wrapS=ai,o.wrapT=ai,o.colorSpace=pt,o.anisotropy=4,Ht.set("red_brick_tower",o),o}function Rp(i="#c9866b"){let e=`old_shop|${i}`;if(Ht.has(e))return Ht.get(e);let t=512,n=256,s=Ct(t,n),r=s.getContext("2d"),a=Ct(t,n),o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),o.fillStyle="#ffe091",o.fillRect(y+7,p+10,m/2-11,M*.52),o.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),o.fillStyle="#ffd982",o.fillRect(y+3,p+3,m-6,M-6)}}let h=new Rt(s);h.colorSpace=pt,h.anisotropy=4;let d=new Rt(a),u={map:h,emissiveMap:d};return Ht.set(e,u),u}function Ap(){let i=Ct(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let o=new Rt(i);return o.colorSpace=pt,o.anisotropy=4,o}function Cp(){let t=Ct(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let o=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(o,l,4,3)}let s=(a,o,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,o,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,o,l,c);let h=a+l/2,d=o+c/2;n.beginPath(),n.moveTo(a,d),n.lineTo(a+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,o,u,f),n.beginPath(),n.arc(h,o+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,o+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,o+c-f,u,f),n.beginPath(),n.arc(h,o+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,o+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Rt(t);return r.colorSpace=pt,r.anisotropy=4,r}function Pp(){let i=Ct(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Rt(i);return t.colorSpace=pt,t}function _s(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(mr.has(n))return mr.get(n);let s=Ct(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let a=new Rt(s);return a.colorSpace=pt,mr.set(n,a),a}function cM(i="2004 记忆档案",e="2004.08"){let t=Ct(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let a=40+r*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Ip(i,e,t,n){let s=Ct(512,360),r=s.getContext("2d"),a=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,x=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(x=h.width/p,M=(h.height-x)/2),r.drawImage(h,m,M,E,x,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},o=new Rt(s);o.colorSpace=pt;let l=i||cM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),o.needsUpdate=!0,n&&n(o)},c.src=l,o}function Lp(i="main"){let e=`shaolin_poster|${i}`;if(Ht.has(e))return Ht.get(e);let t=384,n=272,s=Ct(t,n),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),r.fillStyle=a,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let o=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(o,162,108,64),r.beginPath(),r.moveTo(o-18,164),r.lineTo(o+54,132),r.lineTo(o+126,164),r.closePath(),r.fill(),r.fillRect(o+96,112,18,105),r.beginPath(),r.moveTo(o+90,114),r.lineTo(o+105,92),r.lineTo(o+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Rt(s);return h.colorSpace=pt,h.anisotropy=4,Ht.set(e,h),h}function Dp(){let i="auditorium_ticket_window";if(Ht.has(i))return Ht.get(i);let e=256,t=192,n=Ct(e,t),s=n.getContext("2d"),r=Ct(e,t),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let o=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(o,l,c,h),a.fillStyle="#ffd982",a.fillRect(o+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(o,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=o+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(o,l+h-42),s.lineTo(o+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Rt(n);u.colorSpace=pt;let f=new Rt(r);f.colorSpace=pt;let g={map:u,emissiveMap:f};return Ht.set(i,g),g}function Hp(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(mr.has(n))return mr.get(n);let s=128,r=560,a=Ct(s,r),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s,r),o.strokeStyle="#9c2c22",o.lineWidth=6,o.strokeRect(5,5,s-10,r-10),o.strokeStyle="#d4c8b4",o.lineWidth=2,o.strokeRect(12,12,s-24,r-24),o.fillStyle="#756f66",[22,r-22].forEach(y=>{o.beginPath(),o.arc(s/2,y,4.5,0,Math.PI*2),o.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));o.fillStyle=t,o.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,o.textAlign="center",o.textBaseline="middle",l.forEach((y,p)=>{o.fillText(y,s/2,c+u*(p+.5))});let g=new Rt(a);return g.colorSpace=pt,g.anisotropy=4,mr.set(n,g),g}var Ht,mr,Eu=ki(()=>{Ho();Ht=new Map,mr=new Map});function Mu(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,o=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=a;for(let E=0;E<4;E++){let x=a*3;t[x]=h+m.c[E][0]*f,t[x+1]=d+m.c[E][1]*g,t[x+2]=u+m.c[E][2]*y,n[x]=m.n[0],n[x+1]=m.n[1],n[x+2]=m.n[2],a++}s[o++]=M,s[o++]=M+1,s[o++]=M+2,s[o++]=M,s[o++]=M+2,s[o++]=M+3}}let l=new Wt;return l.setAttribute("position",new ln(t,3)),l.setAttribute("normal",new ln(n,3)),l.setIndex(new ln(s,1)),l}function et(i){let e=new Kr(i.geometry,28),t=new tr(e,hM);return i.add(t),t}function ke(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function lc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function Np(i,e,t){let n=new Oe;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let a=i.w,o=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",b=x==="one_door_one_window",v=_u(i.wallColor||"#c98468",x),_=new B({map:v.frontMap,emissive:new nt(16763248),emissiveMap:v.frontEmissive,emissiveIntensity:0}),w=new B({map:v.sideMap}),P=new B({color:i.roofColor||"#8d5b49"}),A=new B({color:15130576});t.litMaterials.push(_);let D=new T(new ee(a,l,o),[w,w,P,w,_,w]);D.position.y=l/2,D.castShadow=!0,D.receiveShadow=!0,et(D),n.add(D);let L=new T(new ee(a+.5,.42,o+.5),P);L.position.y=l+.21,L.castShadow=!0,et(L),n.add(L);let W=b?-a*.24:0,I=b?Math.min(1.65,a*.42):Math.min(2.6,a*.36),U=new T(new ee(I,.16,.95),A);U.position.set(W,Math.min(2.65,l*.76),o/2+.47),U.castShadow=!0,et(U),n.add(U);let $=new T(new ee(I-.1,.22,.8),A);if($.position.set(W,.11,o/2+.4),$.receiveShadow=!0,n.add($),i.signText){let K=_s(i.signText,"#355c4a","#faf3e1"),N=new T(new Lt(Math.min(2.8,a*.68),.56),new Ft({map:K,side:Yt}));N.position.set(0,l+.18,o/2+.3),n.add(N)}let H=new T(new ee(a-.2,.24,o-.2),new B({color:16054267}));return H.position.y=l+.46,H.visible=!1,n.add(H),t.snowMeshes.push(H),n}if(c==="old_shop"){let x=Rp(i.wallColor||"#c9866b"),b=new B({map:x.map,emissive:new nt(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),v=new B({color:i.wallColor||"#c9866b"}),_=new B({color:i.roofColor||"#8d5b49"}),w=new B({color:"#e6ded0"});t.litMaterials.push(b);let P=new T(new ee(a,l,o),[v,v,_,v,b,v]);P.position.y=l/2,P.castShadow=!0,P.receiveShadow=!0,et(P),n.add(P);let A=new T(new ee(a+.4,.9,.45),w);A.position.set(0,l+.45,o/2-.15),et(A),n.add(A);let D=Math.min(2,o*.26),L=new En;L.moveTo(-o/2-.3,0),L.lineTo(0,D),L.lineTo(o/2+.3,0),L.closePath();let W=new On(L,{depth:a+.5,bevelEnabled:!1});W.translate(0,0,-(a+.5)/2),W.rotateY(Math.PI/2);let I=new T(W,_);I.position.y=l,I.castShadow=!0,et(I),n.add(I);let U=new T(new ee(a-1.2,.22,1.5),new B({color:"#b44332"}));U.position.set(0,3.65,o/2+.72),U.rotation.x=.16,U.castShadow=!0,n.add(U);let $=new T(new ee(a+.6,.4,1.4),new B({color:"#d4ccbc"}));$.position.set(0,.2,o/2+.7),$.receiveShadow=!0,n.add($);let H=I.clone();return H.material=new B({color:16054267}),H.position.y=l+.14,H.visible=!1,n.add(H),t.snowMeshes.push(H),n}if(c==="auditorium"){let x=Sp(i.wallColor||"#a6493b"),b=new B({color:i.wallColor||"#a6493b"}),v=new B({color:i.roofColor||"#c54330"}),_=new B({color:"#ece4d2"}),w=new B({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),P=new B({map:x.sideMap,emissive:new nt(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),A=new B({map:x.frontMap,emissive:new nt(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(P,A);let D=new T(new ee(a,l,o),[P,P,v,b,A,P]);D.position.set(0,l/2,0),D.castShadow=!0,D.receiveShadow=!0,et(D),n.add(D);let L=Math.min(5.6,Math.max(3.6,o*.24)),W=new En;W.moveTo(-o/2-1,0),W.lineTo(0,L),W.lineTo(o/2+1,0),W.closePath();let I=new On(W,{depth:a+1.6,bevelEnabled:!1});I.translate(0,0,-(a+1.6)/2),I.rotateY(Math.PI/2);let U=new T(I,v);U.position.y=l,U.castShadow=!0,U.receiveShadow=!0,et(U),n.add(U);let $=new T(new ee(a+1.8,.45,.65),_);$.position.set(0,l+L+.1,0),n.add($);let H=Math.min(a*.62,19),K=4.6,N=l*.84;for(let S=0;S<3;S++){let O=new T(new ee(H+2.6-S*.7,.35,K+2.2-S*.65),_);O.position.set(0,.175+S*.34,o/2+K/2+.3-S*.15),O.receiveShadow=!0,n.add(O)}[-.42,-.16,.16,.42].forEach(S=>{let O=H*S,ne=new T(new ee(.95,N-1,.95),_);ne.position.set(O,(N-1)/2+.9,o/2+K-.5),ne.castShadow=!0,et(ne),n.add(ne)});let Y=new T(new ee(H+1.4,1.45,K+.6),b);Y.position.set(0,N+.45,o/2+K/2),Y.castShadow=!0,et(Y),n.add(Y);let J=3.2,oe=new En;oe.moveTo(-H/2-.9,0),oe.lineTo(0,J),oe.lineTo(H/2+.9,0),oe.closePath();let X=new On(oe,{depth:K+.8,bevelEnabled:!1});X.translate(0,0,-(K+.8)/2);let re=new T(X,v);re.position.set(0,N+1.15,o/2+K/2),re.castShadow=!0,et(re),n.add(re);let he=new En;for(let S=0;S<10;S++){let O=S*Math.PI/5-Math.PI/2,ne=S%2===0?1.15:.48,Q=Math.cos(O)*ne,ye=-Math.sin(O)*ne;S===0?he.moveTo(Q,ye):he.lineTo(Q,ye)}he.closePath();let ge=new T(new On(he,{depth:.25,bevelEnabled:!1}),w);ge.position.set(0,N+2.45,o/2+K+.42),n.add(ge);let xe=i.signText||"职工大礼堂",Pe=_s(xe,"#a82b1e","#ffefbf"),Ye=new T(new Lt(Math.min(H-.8,14),1.35),new Ft({map:Pe}));Ye.position.set(0,N+.45,o/2+K+.34),n.add(Ye);let Ie=(a-H)/2,we=Math.min(7.2,Math.max(4.6,Ie*.72)),Ae=we*(272/384),se=new B({color:6039068}),_e=new B({color:3885126});[{x:-(H/2+Ie/2),variant:"main"},{x:+(H/2+Ie/2),variant:"schedule"}].forEach(({x:S,variant:O})=>{let ne=new Oe;ne.position.set(S,3.85,o/2+.14);let Q=new T(new ee(we+.55,Ae+.55,.24),se);Q.castShadow=!0,et(Q),ne.add(Q);let ye=Lp(O),ve=new B({map:ye,emissive:new nt(16768928),emissiveMap:ye,emissiveIntensity:0});t.litMaterials.push(ve);let ce=new T(new Lt(we,Ae),ve);ce.position.z=.14,ne.add(ce);let de=new T(new ee(we+.9,.16,.72),_e);de.position.set(0,Ae/2+.34,.3),de.rotation.x=.16,de.castShadow=!0,ne.add(de),n.add(ne)});let k=new Oe;k.position.set(a/2,0,Math.min(o*.22,3.6)),k.rotation.y=Math.PI/2;let pe=Dp(),ue=new B({map:pe.map,emissive:new nt(16764784),emissiveMap:pe.emissiveMap,emissiveIntensity:0});t.litMaterials.push(ue);let Se=new T(new ee(3.6,2.55,.28),_);Se.position.set(0,2.35,.12),Se.castShadow=!0,et(Se);let Te=new T(new Lt(3.25,2.2),ue);Te.position.set(0,2.35,.28),k.add(Se,Te);let Ge=new T(new ee(3.9,.22,.72),_);Ge.position.set(0,1.15,.38),Ge.castShadow=!0,et(Ge);let We=new T(new ee(3.5,1.05,.32),new B({color:12366754}));We.position.set(0,.525,.16),k.add(Ge,We);let je=_s("售票处 · 少林寺","#b82e20","#fff5d8"),z=new T(new Lt(3.8,.78),new Ft({map:je,side:Yt}));z.position.set(0,4.18,.24),k.add(z);let Xe=new T(new ee(4.5,.18,1.85),v);Xe.position.set(0,3.72,.96),Xe.rotation.x=.18,Xe.castShadow=!0,et(Xe),k.add(Xe);let Ue=new T(new ee(10.5,.14,2.7),new B({color:13946303}));Ue.position.set(-2.6,.07,1.35),Ue.receiveShadow=!0,k.add(Ue);let Ke=new B({color:3498316}),Ee=8.4,j=-7.2,ae=new T(new me(.045,.045,Ee,6),Ke);ae.rotation.z=Math.PI/2,ae.position.set(j+Ee/2,1.02,2.38);let q=ae.clone();q.position.y=.56,k.add(ae,q);for(let S=0;S<=4;S++){let O=new T(new me(.055,.055,1.08,6),Ke);O.position.set(j+Ee*S/4,.54,2.38),O.castShadow=!0,k.add(O)}n.add(k);let R=U.clone();if(R.material=new B({color:16120060}),R.scale.set(.99,1.03,.99),R.position.y=l+.2,R.visible=!1,n.add(R),t.snowMeshes.push(R),i.memory&&i.memory.showBillboard){let S=bu(i);S.position.set(a*.45,0,o/2+6.5),n.add(S),t.billboards.push(S)}return n}if(c==="school"){let x=vp(i.wallColor||"#a54f40"),b=new B({color:i.wallColor||"#a54f40"}),v=new B({color:"#8f2d25"}),_=new B({color:"#8d8881"}),w=new B({map:x.mainFront,emissive:new nt(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),P=new B({map:x.mainBack}),A=new B({map:x.wingFront,emissive:new nt(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),D=new B({map:x.wingWest,emissive:new nt(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(w,A,D);let L=Math.max(6.5,a*.13),W=a-L*2,I=3.2,U=o+I,$=new T(new ee(W,l,o),[b,b,_,b,w,P]);$.position.set(0,l/2,0),$.castShadow=!0,$.receiveShadow=!0,et($),n.add($);let H=new T(new ee(W+.8,.48,o+.9),v);H.position.set(0,l+.24,.05),et(H),n.add(H);let K=new T(new ee(W-.6,.16,o-.6),_);K.position.set(0,l+.45,.05),n.add(K);let N=new T(new ee(L,l+.35,U),[b,D,_,b,A,b]);N.position.set(-W/2-L/2,(l+.35)/2,I/2),N.castShadow=!0,N.receiveShadow=!0,et(N),n.add(N);let G=new T(new ee(L+.7,.48,U+.9),v);G.position.set(N.position.x,l+.59,I/2),et(G),n.add(G);let Y=new T(new ee(L-.6,.16,U-.6),_);Y.position.set(N.position.x,l+.8,I/2),n.add(Y);let J=new T(new ee(L,l+.35,U),[D,b,_,b,A,b]);J.position.set(W/2+L/2,(l+.35)/2,I/2),J.castShadow=!0,J.receiveShadow=!0,et(J),n.add(J);let oe=new T(new ee(L+.7,.48,U+.9),v);oe.position.set(J.position.x,l+.59,I/2),et(oe),n.add(oe);let X=new T(new ee(L-.6,.16,U-.6),_);X.position.set(J.position.x,l+.8,I/2),n.add(X);let re=new B({color:14209216});[-1,1].forEach(pe=>{let ue=new Oe;ue.position.set(pe*(a/2),0,I/2),ue.rotation.y=pe>0?Math.PI/2:-Math.PI/2;let Se=new T(new ee(3.2,.24,1.35),v);Se.position.set(0,3.45,.66),Se.castShadow=!0,et(Se),ue.add(Se);let Te=new T(new ee(3.3,.2,1.45),re);Te.position.set(0,.1,.72),Te.receiveShadow=!0;let Ge=new T(new ee(2.8,.18,.95),re);Ge.position.set(0,.28,.48),Ge.receiveShadow=!0,ue.add(Te,Ge),n.add(ue)});let he=new T(new ee(5.6,.35,2),v);he.position.set(0,3.8,o/2+1),he.castShadow=!0,n.add(he);let ge=new T(new ee(a+1.6,.65,3.2),new B({color:10504765}));ge.position.set(0,.32,o/2+1.6),ge.receiveShadow=!0,n.add(ge);let xe=new T(new ee(11.5,.9,3.6),new B({color:9518129}));xe.position.set(1.5,.45,o/2+3.4),xe.receiveShadow=!0,et(xe),n.add(xe);let Pe=new B({color:13357266}),Ye=new T(new me(.1,.12,1.3,6),new B({color:5593694}));Ye.position.set(0,l+1.15,o/2-.8);let Ie=new T(new jt(.42,.95,8),Pe);Ie.position.set(-.42,l+1.65,o/2-.5),Ie.rotation.z=Math.PI/2.6;let we=Ie.clone();we.position.x=.42,we.rotation.z=-Math.PI/2.6,n.add(Ye,Ie,we);let Ae=new B({color:16185595}),se=new T(new ee(W-.4,.3,o-.4),Ae);se.position.set(0,l+.68,0),se.visible=!1;let _e=new T(new ee(L-.4,.3,U-.4),Ae);_e.position.set(N.position.x,l+1,I/2),_e.visible=!1;let k=_e.clone();if(k.position.x=J.position.x,n.add(se,_e,k),t.snowMeshes.push(se,_e,k),i.memory&&i.memory.showBillboard){let pe=bu(i);pe.position.set(-a*.58,0,o/2+6.5),n.add(pe),t.billboards.push(pe)}return n}let h=c==="bungalow",d=h?a>=30?8:a>=18?4:a>=10?2:1:1,u=null,f=null,g=null,y=new B({color:i.wallColor||"#dfd5c3"}),p=new B({color:i.roofColor||"#7d8f8e"});if(h){let x=No("bungalow_unit_front",i.wallColor,1),b=No("bungalow_unit_back",i.wallColor,1),v=No("bungalow_plain",i.wallColor,1),_=x.map.clone();_.needsUpdate=!0,_.repeat.set(d,1);let w=x.emissiveMap.clone();w.needsUpdate=!0,w.repeat.set(d,1);let P=b.map.clone();P.needsUpdate=!0,P.repeat.set(d,1);let A=b.emissiveMap.clone();A.needsUpdate=!0,A.repeat.set(d,1),u=new B({map:_,emissive:new nt(16758876),emissiveMap:w,emissiveIntensity:0}),f=new B({map:P,emissive:new nt(16758876),emissiveMap:A,emissiveIntensity:0}),g=new B({map:v.map}),t.litMaterials.push(u,f)}else{let{map:x,emissiveMap:b}=No(c,i.wallColor,i.floors||1),v=x.clone();v.needsUpdate=!0,v.repeat.set(Math.max(1,Math.round(a/14)),1);let _=b.clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(a/14)),1);let w=x.clone();w.needsUpdate=!0,w.repeat.set(Math.max(1,Math.round(o/14)),1);let P=b.clone();P.needsUpdate=!0,P.repeat.set(Math.max(1,Math.round(o/14)),1),u=new B({map:v,emissive:new nt(16758876),emissiveMap:_,emissiveIntensity:0}),f=u,g=new B({map:w,emissive:new nt(16758876),emissiveMap:P,emissiveIntensity:0}),t.litMaterials.push(u,g)}let m=new ee(a,l,o),M=new T(m,[g,g,p,y,u,f]);M.position.y=l/2,M.castShadow=!0,M.receiveShadow=!0,et(M),n.add(M);let E=(x,b,v=0)=>{let _=new B({color:16185595}),w=new T(x,_);return w.position.y=b,w.rotation.x=v,w.visible=!1,n.add(w),t.snowMeshes.push(w),w};if(c==="apt_red"){let x=Math.min(4.2,o*.24),b=new En;b.moveTo(-o/2-.6,0),b.lineTo(0,x),b.lineTo(o/2+.6,0),b.closePath();let v=new On(b,{depth:a+1,bevelEnabled:!1});v.translate(0,0,-(a+1)/2),v.rotateY(Math.PI/2);let _=new T(v,p);_.position.y=l,_.castShadow=!0,_.receiveShadow=!0,et(_),n.add(_);let w=_.clone();w.material=new B({color:16120060}),w.scale.set(.99,1.03,.99),w.position.y=l+.18,w.visible=!1,n.add(w),t.snowMeshes.push(w)}else if(c==="school"){let x=new T(new ee(a+.6,.95,o+.6),new B({color:15921129}));x.position.y=l+.48,et(x),n.add(x);let b=new T(new ee(a+1.2,.9,2.2),new B({color:10046015}));b.position.set(0,.45,o/2+1.1),n.add(b),E(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,o*.22),b=new En;b.moveTo(-o/2-.3,0),b.lineTo(0,x),b.lineTo(o/2+.3,0),b.closePath();let v=new On(b,{depth:a+.5,bevelEnabled:!1});v.translate(0,0,-(a+.5)/2),v.rotateY(Math.PI/2);let _=new T(v,p);_.position.y=l,_.castShadow=!0,et(_),n.add(_);let w=new B({color:9261635}),P=d>=8?4:Math.max(1,Math.round(d/2));for(let D=0;D<P;D++){let L=-a/2+a/P*(D+.5),W=new T(new ee(.62,1.45,.62),w);W.position.set(L,l+x*.75,-o*.14),n.add(W)}if(o<=8&&!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let L=o,W=.26,I=o/2,U=o/2+L,$=d,H=a/$,K=[],N=[],G=[];for(let ge=0;ge<=$;ge++){let xe=-a/2+ge*H;K.push({x:xe,y:1.8/2,z:I+L/2,w:W,h:1.8,d:L+W}),N.push({x:xe,y:1.8+.04,z:I+L/2,w:W+.08,h:.08,d:L+W+.08})}let Y=Math.min(1.65,H*.36),J=1.72;for(let ge=0;ge<$;ge++){let xe=-a/2+ge*H,Pe=xe+H,Ye=(xe+Pe)/2,Ie=Ye-Y/2,we=Ye+Y/2,Ae=Ie-xe;Ae>.15&&(K.push({x:(xe+Ie)/2,y:1.8/2,z:U,w:Ae,h:1.8,d:W}),N.push({x:(xe+Ie)/2,y:1.8+.04,z:U,w:Ae+.06,h:.08,d:W+.08}));let se=Pe-we;se>.15&&(K.push({x:(we+Pe)/2,y:1.8/2,z:U,w:se,h:1.8,d:W}),N.push({x:(we+Pe)/2,y:1.8+.04,z:U,w:se+.06,h:.08,d:W+.08})),K.push({x:Ie,y:(1.8+.14)/2,z:U,w:.38,h:1.8+.14,d:.4},{x:we,y:(1.8+.14)/2,z:U,w:.38,h:1.8+.14,d:.4}),N.push({x:Ye,y:1.8+.16,z:U,w:Y+.62,h:.14,d:.48});let _e=(Y-.12)/2;G.push({x:Ye-_e/2-.03,y:J/2,z:U,w:_e,h:J,d:.12},{x:Ye+_e/2+.03,y:J/2,z:U,w:_e,h:J,d:.12})}let oe=new T(Mu(K),uM);oe.castShadow=!0,oe.receiveShadow=!0;let X=new T(Mu(N),dM);X.receiveShadow=!0;let re=new T(Mu(G),fM);re.castShadow=!0;let he=new T(new ee(a,.08,L),pM);he.position.set(0,.04,I+L/2),he.receiveShadow=!0,n.add(he,oe,X,re)}let A=_.clone();A.material=new B({color:16054267}),A.position.y=l+.12,A.visible=!1,n.add(A),t.snowMeshes.push(A)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(o/15))),b=o/x,v=Math.min(4.2,b*.28),_=new B({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(_);for(let w=0;w<x;w++){let P=-o/2+b*(w+.5),A=new En;A.moveTo(-b/2,0),A.lineTo(-b/2+b*.18,v),A.lineTo(b/2,0),A.closePath();let D=new On(A,{depth:a-.6,bevelEnabled:!1});D.translate(0,0,-(a-.6)/2),D.rotateY(Math.PI/2);let L=new T(D,p);L.position.set(0,l,P),L.castShadow=!0,et(L),n.add(L);let W=new T(new ee(a-2.4,v*.72,.25),_);W.position.set(0,l+v*.45,P-b*.36),W.rotation.x=-.25,n.add(W);let I=L.clone();I.material=new B({color:15988731}),I.position.y=l+.15,I.visible=!1,n.add(I),t.snowMeshes.push(I)}}else if(c==="apt_grey"){let x=new T(new ee(a+.5,.9,o+.5),y);x.position.y=l+.45,et(x),n.add(x);let b=Math.max(2,Math.min(4,Math.floor(a/18)));for(let v=0;v<b;v++){let _=-a*.34+a*.68*v/(b-1),w=new T(new ee(4.2,2.5,4.4),y);w.position.set(_,l+1.25,-o*.12),w.castShadow=!0,et(w),n.add(w)}E(new ee(a-.4,.35,o-.4),l+.85)}else if(c==="office_building"){let x=new T(new ee(a+.8,1.1,o+.8),y);x.position.y=l+.55,et(x),n.add(x),E(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="boiler_house"){let x=new T(new ee(a+.6,1.4,o+.6),p);x.position.y=l+.7,et(x),n.add(x);let b=new T(new ee(22,2.6,3.2),new B({color:5659746}));b.position.set(a/2+9,l*.52,0),b.rotation.z=-.34,b.castShadow=!0,et(b),n.add(b),E(new ee(a-.5,.35,o-.5),l+1.45)}else{let x=new T(new ee(a+.5,.8,o+.5),p);x.position.y=l+.4,et(x),n.add(x),E(new ee(a-.5,.35,o-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",b=new B({color:15130576}),v=new B({color:x?13620436:9344406}),_=new B({color:x?7286052:c==="apt_red"?3890251:4019550}),w=new B({color:3493210,emissive:16765562,emissiveIntensity:0}),P=new B({color:13946303});t.litMaterials.push(w);let A=Math.min(3.45,Math.max(2.6,l*.34)),D=(L,W,I,U,$)=>{if(U<7.5)return;let H=new Oe;H.position.set(L,0,W),H.rotation.y=I;let K=Math.min(U*.24,$&&x?5.6:3.8),N=$&&x?2.4:1.55,G=new T(new ee(K+1.15,A+.65,.28),b);G.position.set(0,(A+.65)/2,.12),et(G),H.add(G);let Y=(K-.14)/2;[-1,1].forEach(he=>{let ge=he*(Y/2+.04),xe=new T(new ee(Y,A-.12,.12),_);xe.position.set(ge,(A-.12)/2+.12,.26),H.add(xe);let Pe=new T(new ee(Y*.66,A*.44,.05),w);Pe.position.set(ge,A*.62,.31),H.add(Pe);let Ye=new T(new ee(.08,.36,.08),b);Ye.position.set(he*.18,A*.42,.34),H.add(Ye)});let J=new T(new ee(K-.1,.42,.08),w);J.position.set(0,A+.18,.28),H.add(J);let oe=new T(new ee(K+1.7,.28,N),v);oe.position.set(0,A+.66,N/2+.05),oe.castShadow=!0,et(oe),H.add(oe),[-1,1].forEach(he=>{let ge=new T(new ee(.24,A+.45,.24),b);ge.position.set(he*(K/2+.62),(A+.45)/2+.12,N-.18),ge.castShadow=!0,H.add(ge)});let X=new T(new ee(K+2.1,.2,N+.55),P);X.position.set(0,.1,(N+.55)/2),X.receiveShadow=!0;let re=new T(new ee(K+1.5,.18,N+.1),P);re.position.set(0,.28,(N+.1)/2),re.receiveShadow=!0,H.add(X,re),n.add(H)};D(0,o/2,0,a,!0),D(0,-o/2,Math.PI,a,!0),D(a/2,0,Math.PI/2,o,!1),D(-a/2,0,-Math.PI/2,o,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),b=2.6,v=c==="office_building"||c==="school"||c==="apt_red",_=_s(i.signText,v?"#b63a28":"#2d4f49","#fff8e8"),w=new T(new ee(x,b,.45),[p,p,p,p,new Ft({map:_}),new Ft({map:_})]),P=c==="apt_red"?l+4.4:l+2.2;w.position.set(0,P,0),n.add(w)}if(i.memory&&i.memory.showBillboard){let x=bu(i);x.position.set(0,0,o/2+5.2),n.add(x),t.billboards.push(x)}return n}function bu(i){let e=new Oe;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new B({color:5981750}),n=new T(new me(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Ip(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Ft({map:r}),o=new B({color:6440757}),l=new T(new ee(7.2,5.1,.28),[o,o,o,o,a,a]);return l.position.y=5.4,l.castShadow=!0,et(l),e.add(l),e}function Bp(i,e,t){let n=new Oe;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r);let a=i.scale||1;if(i.type==="chimney"){let o=new T(new me(2.8,3.8,6,12),new B({color:8023139}));o.position.y=3,o.castShadow=!0,n.add(o);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new T(new me(u,d,c,12),new B({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:r}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let o=Tp(),l=o.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=o.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new B({map:l}),d=new B({map:c}),u=new B({color:9275262}),f=new B({color:4145991}),g=new T(new me(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,et(g),n.add(g);for(let v=0;v<5;v++){let _=3.2+v*2.8,w=2.55-_/16.5*.5+.06,P=new T(new Mn(w,.09,6,18),f);P.rotation.x=Math.PI/2,P.position.y=_,n.add(P)}let y=new T(new me(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new T(new me(4.15,2.15,1.8,18),u);p.position.y=20.6,p.castShadow=!0,et(p),n.add(p);let m=new T(new me(4.2,4.1,5.4,18),d);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,et(m),n.add(m);let M=new T(new me(4.42,4.35,.55,18),u);M.position.y=27.15,et(M),n.add(M);let E=new T(new Mn(4.15,.06,6,20),f);E.rotation.x=Math.PI/2,E.position.y=28.45;let x=E.clone();x.position.y=27.95,n.add(E,x);for(let v=0;v<12;v++){let _=v/12*Math.PI*2,w=new T(new me(.045,.045,1.1,5),f);w.position.set(Math.cos(_)*4.15,27.95,Math.sin(_)*4.15),n.add(w)}let b=new T(new me(.04,.06,3.2,6),f);b.position.set(0,29,0),n.add(b),n.scale.setScalar(a)}else if(i.type==="football_goal"){let o=new B({color:16250352}),l=new B({color:16777215,transparent:!0,opacity:.35,side:Yt}),c=6.8,h=2.6,d=2,u=new T(new me(.11,.11,h,8),o);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new T(new me(.11,.11,c+.2,8),o);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new T(new me(.07,.07,Math.hypot(h,d),6),o);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let p=y.clone();p.position.x=c/2;let m=new T(new Lt(c,Math.hypot(h,d)),l);m.position.set(0,h/2,-d/2),m.rotation.x=Math.atan2(d,h);let M=new En;M.moveTo(0,0),M.lineTo(d,0),M.lineTo(0,h),M.closePath();let E=new ao(M),x=new T(E,l);x.rotation.y=Math.PI/2,x.position.set(-c/2,0,0);let b=x.clone();b.position.x=c/2,n.add(u,f,g,y,p,m,x,b),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let o=new B({color:9344410}),l=new B({color:3885134}),c=new B({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new T(new me(.32,.42,.8,8),new B({color:10262155}));h.position.y=.4;let d=new T(new me(.11,.2,9.2,8),o);d.position.y=5,d.castShadow=!0;let u=new T(new ee(1.8,.12,.12),o);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new T(new ee(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,et(f);let g=new T(new Lt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ft({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:Yt}),p=new T(new jt(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,d,u,f,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let o=new B({color:2909094}),l=new B({color:2255042}),c=new B({color:14637096}),h=new T(new me(.14,.18,3.6,8),o);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new T(new ee(.16,.16,1),o);d.position.set(0,3.5,-.25);let u=new T(new ee(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,et(u);let f=new T(new Mn(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let o=new B({color:3895198}),l=new B({color:16052195}),c=new B({color:14859906}),h=new B({color:15124630}),d=new B({color:14471350}),u=new Oe;u.position.set(1.35,0,0);let f=new T(new ee(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(x=>{let b=new T(new me(.095,.11,g,8),o);b.position.set(x,g/2,0),b.castShadow=!0,u.add(b),[-1,1].forEach(v=>{let _=new T(new me(.055,.065,1.8,6),o);_.position.set(x,.72,v*.48),_.rotation.x=-v*.56,_.castShadow=!0,u.add(_)})});let p=new T(new me(.095,.095,y+.35,8),o);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,u.add(p);let m=2.05;[-.52,.52].forEach(x=>{let b=new T(new ee(.16,.18,.16),o);b.position.set(x,g-.05,0);let v=new T(new me(.032,.032,m,6),l);v.position.set(x,g-m/2-.08,0),v.castShadow=!0;let _=new T(new Mn(.24,.048,8,16),c);_.position.set(x,g-m-.28,0),_.castShadow=!0,u.add(b,v,_)}),n.add(u);let M=new Oe;M.position.set(-2.4,0,0);let E=new T(new ee(2.2,.12,4.4),d);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([x,b])=>{let v=new T(new me(.075,.09,1.85,8),o);v.position.set(x,.96,b),v.castShadow=!0,M.add(v)}),[-.45,.45].forEach(x=>{let b=new T(new me(.07,.07,3.8,8),h);b.rotation.x=Math.PI/2,b.position.set(x,1.92,0),b.castShadow=!0,M.add(b)}),n.add(M),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let o=new B({color:13221547}),l=new B({color:14602936}),c=new B({color:2909084}),h=new B({color:15124630}),d=new T(new ee(6.4,.14,3.4),o);d.position.y=.07,d.receiveShadow=!0;let u=new T(new ee(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new T(new ee(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new T(new me(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new T(new ee(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new T(new me(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let o=new B({color:2500652}),l=new B({color:1711135}),c=new T(new jt(13.5,8.2,7),o);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,et(c),n.add(c);let h=new T(new jt(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new T(new jt(7.8,4.4,6),o);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let o=new B({color:10635835}),l=new B({color:14275266}),c=new B({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new B({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(E=>{let x=new T(new ee(f,g,f),o);x.position.set(E,g/2,0),x.castShadow=!0,x.receiveShadow=!0,et(x);let b=new T(new ee(f+.24,.24,f+.24),l);b.position.set(E,g+.12,0),et(b);let v=new T(new at(u?.26:.34,10,10),c);v.position.set(E,g+.48,0),n.add(x,b,v)}),i.plaqueText){let E=Hp(i.plaqueText,"#faf6ec","#b8251e"),x=Math.min(.62,f*.68),b=Math.min(2.65,g*.78),v=new T(new ee(x+.06,b+.06,.08),new B({color:15130576}));v.position.set(d/2,g*.52,-f/2-.05),v.castShadow=!0;let _=new T(new Lt(x,b),new Ft({map:E}));_.position.set(d/2,g*.52,-f/2-.1),_.rotation.y=Math.PI,n.add(v,_)}let y=(E,x)=>{let b=new Oe,v=2.75,_=x;[.32,1.75,2.25,v-.1].forEach(P=>{let A=new T(new ee(E,.1,.1),h);A.position.set(_*E/2,P,0),A.castShadow=!0,b.add(A)}),[.06,E-.06].forEach(P=>{let A=new T(new ee(.12,v,.12),h);A.position.set(_*P,v/2+.15,0),b.add(A)});let w=Math.max(6,Math.round(E/.42));for(let P=1;P<w;P++){let A=_*(E*(P/w)),D=new T(new me(.032,.032,v-.22,6),h);D.position.set(A,v/2+.18,0),D.castShadow=!0,b.add(D);let L=new T(new jt(.055,.2,4),h);if(L.position.set(A,v+.14,0),b.add(L),P%2===1){let W=new T(new Mn(.18,.028,6,12),h);W.position.set(A,2,0),b.add(W)}}return b},p=d/2-(u?.48:.72),m=y(p,1);m.position.set(-d/2+(u?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(d/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let o=new B({color:15261903}),l=new B({color:11942954}),c=new T(new ee(2.2,7.6,2.2),o);c.position.set(-7.2,3.8,0),c.castShadow=!0,et(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new T(new ee(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,et(d);let u=_s(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new T(new Lt(15.6,2),new Ft({map:u,side:Yt}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=_u("#e4dccb"),p=new B({map:y.frontMap,emissive:new nt(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new B({map:y.sideMap});t.litMaterials.push(p);let M=new T(new ee(5.2,3.6,4.2),[m,m,o,o,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,et(M);let E=new T(new ee(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,d,f,g,M,E),n.scale.setScalar(a)}else if(i.type==="statue"){let o=new B({color:15986403}),l=new B({color:14275010}),c=new B({color:11813938}),h=new B({color:6063438});t.foliageMaterials.push(h);let d=new T(new ee(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,et(d);let u=new T(new ee(6.1,.38,6.1),h);u.position.y=.22;let f=new T(new ee(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,et(f);let g=new T(new ee(3.6,.45,3.6),o);g.position.y=1.03,g.receiveShadow=!0,et(g);let y=new T(new ee(2.3,3.5,2.3),o);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,et(y);let p=new T(new ee(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,et(p);let m=new T(new ee(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new Oe;M.position.y=5.1;let E=new T(new me(.95,1.05,.32,12),o);E.position.y=.16;let x=new T(new me(.58,.86,2.35,10),o);x.position.y=1.48,x.castShadow=!0;let b=new T(new me(.68,.58,1.55,10),o);b.position.y=3.35,b.scale.set(1.15,1,.72),b.castShadow=!0;let v=new T(new me(.18,.16,1.55,8),o);v.position.set(-.78,3.15,.05),v.rotation.z=.14,v.castShadow=!0;let _=new T(new me(.19,.17,1.05,8),o);_.position.set(.84,3.85,.32),_.rotation.z=-.68,_.rotation.x=-.45,_.castShadow=!0;let w=new T(new me(.16,.13,.95,8),o);w.position.set(1.26,4.48,.62),w.rotation.z=-.32,w.rotation.x=-.35,w.castShadow=!0;let P=new T(new me(.22,.26,.35,8),o);P.position.y=4.25;let A=new T(new at(.46,12,12),o);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,M.add(E,x,b,v,_,w,P,A),n.add(d,u,f,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let o=new T(new me(7.2,7.6,.8,24),new B({color:14275266}));o.position.y=.4,o.receiveShadow=!0;let l=new T(new me(6.2,6.2,.9,24),new B({color:7115611}));l.position.y=.55;let c=new T(new dn(2.6,1),new B({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(o,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let o=new T(new ee(5.2,1.04,5.2),new B({color:15130576}));o.position.y=.52,o.receiveShadow=!0;let l=new T(new me(.14,.2,13.5,8),new B({color:14278112}));l.position.y=7.2;let c=new T(new Lt(3.2,2),new B({color:14169128,side:Yt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(o,l,c)}else if(i.type==="bulletin"){let o=new B({color:6051663}),l=new T(new ee(.3,3.2,.3),o);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new T(new ee(6.8,2.2,.35),new B({color:3497548}));h.position.y=2.4;let d=new T(new ee(7.6,.45,1.4),new B({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let o=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new B({color:l[o]});if(c.userData.summerColor=l[o],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new T(new me(.24,.42,4.6,7),new B({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new T(new dn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new T(new dn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new T(new dn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new T(new me(.38,.56,4.4,6),new B({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new T(new dn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new T(new dn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(a)}return n}function Bo(i=!1){let e=new Oe,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new B({color:15781800}),r=new B({color:n}),a=new B({color:2897474}),o=new B({color:2435116}),l=new B({color:2301725});if(i){let E=new B({color:2237994}),x=new B({color:13620954}),b=[],v=X=>{let re=new Oe;re.position.set(0,.46,X);let he=new T(new Mn(.46,.065,6,14),E);he.rotation.y=Math.PI/2,he.castShadow=!0;let ge=new T(new ee(.05,.84,.04),x),xe=new T(new ee(.05,.04,.84),x);re.add(he,ge,xe),e.add(re),b.push(re)};v(.76),v(-.76);let _=new T(new me(.036,.036,1.05,6),E);_.rotation.x=Math.PI/2,_.position.set(0,.94,.05);let w=new T(new me(.036,.036,.92,6),E);w.rotation.x=-.82,w.position.set(0,.68,.25);let P=new T(new me(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let A=new T(new me(.035,.035,.82,6),E);A.rotation.x=-.26,A.position.set(0,.82,.64);let D=new T(new ee(.24,.09,.34),E);D.position.set(0,1.18,-.38);let L=new T(new me(.032,.032,.74,8),x);L.rotation.z=Math.PI/2,L.position.set(0,1.24,.56),[-.36,.36].forEach(X=>{let re=new T(new me(.042,.042,.16,6),E);re.rotation.z=Math.PI/2,re.position.set(X,1.24,.52),e.add(re)}),e.add(_,w,P,A,D,L);let W=new Oe;W.position.set(0,1.16,-.28);let I=X=>{let re=new Oe;re.position.set(X,.06,.06);let he=new T(new me(.11,.095,.72,7),a);he.position.y=-.34,he.castShadow=!0;let ge=new T(new ee(.16,.1,.28),o);return ge.position.set(0,-.7,.08),re.add(he,ge),re},U=I(-.2),$=I(.2);W.add(U,$);let H=new Oe;H.rotation.x=.24;let K=new T(new me(.29,.32,.84,8),r);K.position.y=.44,K.castShadow=!0,H.add(K);let N=X=>{let re=new Oe;re.position.set(X*.34,.74,.04);let he=new T(new me(.085,.075,.78,7),r);he.position.y=-.38,he.castShadow=!0;let ge=new T(new at(.085,7,7),s);return ge.position.y=-.78,re.add(he,ge),re.rotation.x=-1.16,re.rotation.z=X*.04,re},G=N(-1),Y=N(1);H.add(G,Y);let J=new T(new at(.28,9,9),s);J.position.set(0,1.08,.02),J.castShadow=!0;let oe=new T(new at(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return oe.position.set(0,1.12,.02),H.add(J,oe),W.add(H),e.add(W),e.userData={isCyclist:!0,wheels:b,legL:U,legR:$,armL:G,armR:Y},e}let c=new Oe;e.add(c);let h=E=>{let x=new Oe;x.position.set(E,.76,0);let b=new T(new me(.12,.1,.74,7),a);b.position.y=-.37,b.castShadow=!0;let v=new T(new ee(.18,.11,.28),o);return v.position.set(0,-.72,.05),x.add(b,v),x},d=h(-.15),u=h(.15),f=new T(new me(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=E=>{let x=new Oe;x.position.set(E,1.5,0);let b=new T(new me(.088,.078,.64,7),r);b.position.y=-.31,b.castShadow=!0;let v=new T(new at(.08,7,7),s);return v.position.y=-.65,x.add(b,v),x},y=g(-.37),p=g(.37),m=new T(new at(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new T(new at(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(d,u,f,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:p},e}function Up(i="red",e=!1){let t=new Oe,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new B({color:15847336}),a=new B({color:n}),o=new B({color:s}),l=new B({color:16052712}),c=E=>{let x=new Oe;x.position.set(E,.62,0);let b=new T(new me(.115,.105,.28,7),o);b.position.y=-.14;let v=new T(new me(.088,.078,.3,7),r);v.position.y=-.42,v.castShadow=!0;let _=new T(new ee(.17,.1,.27),l);return _.position.set(0,-.58,.05),x.add(b,v,_),x},h=c(-.14),d=c(.14),u=new T(new me(.27,.32,.78,8),a);u.position.y=1,u.castShadow=!0;let f=E=>{let x=new Oe;x.position.set(E,1.3,0);let b=new T(new me(.085,.08,.22,6),a);b.position.y=-.1;let v=new T(new me(.07,.062,.36,6),r);v.position.y=-.36,v.castShadow=!0;let _=new T(new at(.068,6,6),r);return _.position.y=-.56,x.add(b,v,_),x},g=f(-.34),y=f(.34),p=new T(new jt(.18,.32,4),new B({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new T(new at(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new T(new at(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new B({color:2301982}));return M.position.y=1.71,t.add(h,d,u,g,y,p,m,M),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Fp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Rt(i);t.colorSpace=pt;let n=new T(new at(.42,12,12),new B({map:t}));return n.castShadow=!0,n}function Op(i=14240568,e=2765885,t=1.05){let n=new Oe,s=new B({color:e}),r=new B({color:15847336}),a=new B({color:i}),o=new B({color:16052712}),l=m=>{let M=new Oe;M.position.set(m,.64,0);let E=new T(new me(.115,.105,.28,7),s);E.position.y=-.14;let x=new T(new me(.088,.08,.32,7),r);x.position.y=-.44,x.castShadow=!0;let b=new T(new ee(.17,.1,.28),o);return b.position.set(0,-.6,.05),M.add(E,x,b),M},c=l(-.14),h=l(.14),d=new T(new me(.28,.33,.84,8),a);d.position.y=1.04,d.castShadow=!0;let u=m=>{let M=new Oe;M.position.set(m*.35,1.36,.04);let E=new T(new me(.085,.08,.2,6),a);E.position.y=-.09;let x=new T(new me(.072,.065,.4,6),r);x.position.y=-.36,x.castShadow=!0;let b=new T(new at(.072,6,6),r);return b.position.y=-.58,M.add(E,x,b),M.rotation.z=-m*.2,M},f=u(-1),g=u(1),y=new T(new at(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new T(new at(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new B({color:2236189}));return p.position.y=1.74,n.add(c,h,d,f,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function kp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Rt(i);t.colorSpace=pt;let n=new T(new at(.36,10,10),new B({map:t}));return n.castShadow=!0,n}function Gp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Oe,s=new Oe;n.add(s);let r=[],a=[],o=we=>{let _e=document.createElement("canvas");_e.width=512,_e.height=192;let k=_e.getContext("2d"),pe=document.createElement("canvas");pe.width=512,pe.height=192;let ue=pe.getContext("2d");ue.fillStyle="#000000",ue.fillRect(0,0,512,192),k.fillStyle=t.upper,k.fillRect(0,0,512,98),k.fillStyle=t.lower,k.fillRect(0,98,512,68),k.fillStyle=t.skirt,k.fillRect(0,166,512,26),k.fillStyle=t.stripe,k.fillRect(0,106,512,6),k.fillStyle="rgba(255,255,255,0.45)",k.fillRect(0,115,512,2),k.fillStyle="#faf3e2",k.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',k.textAlign="center",k.textBaseline="middle",k.fillText(t.sideText,512*.5,140);let Se=7,Te=20,Ge=10,We=(512-Te*2-Ge*(Se-1))/Se;for(let Xe=0;Xe<Se;Xe++){let Ue=Te+Xe*(We+Ge);if(we&&(Xe===0||Xe===4)){k.fillStyle=t.upper,k.fillRect(Ue,18,We,152),k.fillStyle=t.lower,k.fillRect(Ue,98,We,72),k.strokeStyle="#474c52",k.lineWidth=3,k.strokeRect(Ue+1,19,We-2,150),k.beginPath(),k.moveTo(Ue+We*.5,19),k.lineTo(Ue+We*.5,169),k.stroke();for(let Ee=0;Ee<2;Ee++){let j=Ue+5+Ee*(We*.5-2),ae=We*.5-8;k.fillStyle="#334857",k.fillRect(j,26,ae,66),k.fillStyle="rgba(210,235,248,0.22)",k.fillRect(j+2,28,ae-4,22),ue.fillStyle="#ffd984",ue.fillRect(j+1,27,ae-2,64)}}else k.fillStyle="#cfd4d8",k.fillRect(Ue-2,22,We+4,68),k.fillStyle="#2d4150",k.fillRect(Ue+2,26,We-4,60),k.fillStyle="rgba(218, 238, 250, 0.24)",k.fillRect(Ue+3,27,We-6,17),k.fillStyle="#aeb6bc",k.fillRect(Ue+1,45,We-2,3),k.fillRect(Ue+We*.5-1,47,2,39),ue.fillStyle="#ffd67a",ue.fillRect(Ue+3,27,We-6,58)}[118,394].forEach(Xe=>{k.fillStyle="#232629",k.beginPath(),k.arc(Xe,192,34,Math.PI,0),k.fill()});let je=new Rt(_e);je.colorSpace=pt;let z=new Rt(pe);return z.colorSpace=pt,{map:je,emap:z}},l=()=>{let we=document.createElement("canvas");we.width=256,we.height=48;let Ae=we.getContext("2d");Ae.fillStyle="#fffaf0",Ae.fillRect(0,0,256,48),Ae.strokeStyle="#3d4248",Ae.lineWidth=5,Ae.strokeRect(2,2,252,44),Ae.fillStyle=t.signTextColor,Ae.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Ae.textAlign="center",Ae.textBaseline="middle",Ae.fillText(t.routeText,128,25);let se=new Rt(we);return se.colorSpace=pt,se},c=o(!0),h=o(!1),d=new B({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new B({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new B({color:t.upperHex}),g=new B({color:t.lowerHex}),y=new B({color:t.skirtHex}),p=new B({color:14015198}),m=new B({color:3225148}),M=new B({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,x=2.95,b=2.72,v=.65,_=[u,d,f,m,f,f],w=new T(new ee(x,b,E),_);w.position.y=v+b/2,w.castShadow=!0,w.receiveShadow=!0,et(w,2762274,.25),s.add(w);let P=new T(new ee(x+.04,1.25,.14),g);P.position.set(0,v+.72,E/2+.02);let A=new T(new ee(x+.05,.34,.16),y);A.position.set(0,v+.17,E/2+.03);let D=new T(new ee(x+.06,.1,.16),f);D.position.set(0,v+1.22,E/2+.03);let L=P.clone();L.position.z=-E/2-.02;let W=A.clone();W.position.z=-E/2-.03;let I=D.clone();I.position.z=-E/2-.03,s.add(P,A,D,L,W,I);let U=new T(new ee(x-.22,.24,E-.24),f);U.position.y=v+b+.12,U.castShadow=!0,et(U,3880496,.2),s.add(U),[-3.2,0,3.1].forEach(we=>{let Ae=new T(new ee(1.15,.14,.95),f);Ae.position.set(0,v+b+.3,we),Ae.rotation.x=-.08,et(Ae,4933184,.22),s.add(Ae)}),[-.64,.64].forEach(we=>{let Ae=new T(new ee(1.16,.92,.08),M);Ae.position.set(we,v+1.88,E/2+.04),s.add(Ae);let se=new T(new ee(.05,.45,.04),m);se.position.set(we-.18,v+1.62,E/2+.1),se.rotation.z=-.45,s.add(se)});let $=new T(new ee(.12,.96,.1),f);$.position.set(0,v+1.88,E/2+.05),s.add($);let H=new B({map:l(),emissive:16770216,emissiveIntensity:0});r.push(H);let K=new T(new ee(1.9,.34,.12),m);K.position.set(0,v+2.52,E/2+.04);let N=new T(new Lt(1.82,.28),H);N.position.set(0,v+2.52,E/2+.11),s.add(K,N);let G=new T(new ee(1.2,.44,.08),m);G.position.set(0,v+.68,E/2+.08);let Y=new T(new ee(.28,.28,.06),p);Y.rotation.z=Math.PI/4,Y.position.set(0,v+1.05,E/2+.1),s.add(G,Y);let J=new B({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(J);let oe=new B({color:15109416}),X=new Ft({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:Yt});[-1.02,1.02].forEach(we=>{let Ae=new T(new me(.22,.22,.1,14),p);Ae.rotation.x=Math.PI/2,Ae.position.set(we,v+.68,E/2+.08);let se=new T(new me(.17,.17,.12,14),J);se.rotation.x=Math.PI/2,se.position.set(we,v+.68,E/2+.09);let _e=new T(new ee(.22,.12,.08),oe);_e.position.set(we*1.18,v+.94,E/2+.08),s.add(Ae,se,_e);let k=new T(new jt(1.75,7.2,12,1,!0),X);k.rotation.x=-Math.PI/2-.08,k.position.set(we,v+.42,E/2+3.7),k.visible=!1,a.push(k),s.add(k)}),[-1,1].forEach(we=>{let Ae=new T(new ee(.46,.05,.05),m);Ae.position.set(we*(x/2+.2),v+2.1,E/2+.12);let se=new T(new ee(.12,.44,.22),m);se.position.set(we*(x/2+.42),v+1.92,E/2+.18),s.add(Ae,se)}),[-.85,0,.85].forEach(we=>{let Ae=new T(new ee(.74,.78,.08),M);Ae.position.set(we,v+1.88,-E/2-.04),s.add(Ae)});let re=new B({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(re),[-1.08,1.08].forEach(we=>{let Ae=new T(new ee(.32,.2,.1),re);Ae.position.set(we,v+.74,-E/2-.08),s.add(Ae)});let he=new T(new ee(x+.18,.26,.26),p);he.position.set(0,v+.12,E/2+.16);let ge=he.clone();ge.position.z=-E/2-.16,s.add(he,ge);let xe=new B({color:2237736}),Pe=new B({color:14212310}),Ye=[];return[[-x/2+.06,.62,3.35],[x/2-.06,.62,3.35],[-x/2+.06,.62,-3.25],[x/2-.06,.62,-3.25]].forEach(([we,Ae,se])=>{let _e=new Oe;_e.position.set(we,Ae,se);let k=new T(new me(.62,.62,.36,16),xe);k.rotation.z=Math.PI/2,k.castShadow=!0;let pe=new T(new me(.34,.34,.4,12),Pe);pe.rotation.z=Math.PI/2;let ue=new T(new ee(.42,.48,.1),m);_e.add(k,pe,ue),n.add(_e),Ye.push(_e)}),n.userData.bodyGroup=s,n.userData.wheels=Ye,n.userData.litMaterials=r,n.userData.headlightCones=a,n}function Xt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:a=1}=i,o=new Oe,l=new Oe;o.add(l);let c=new B({color:16044715}),h=new B({color:e}),d=new B({color:t}),u=new B({color:2301725}),f=new B({color:16052712}),g=w=>{let P=new Oe;P.position.set(w,.56,0);let A=new T(new me(.1,.085,.5,7),d);A.position.y=-.25,A.castShadow=!0;let D=new T(new ee(.18,.11,.28),f);return D.position.set(0,-.5,.05),P.add(A,D),P},y=g(-.13),p=g(.13);l.add(y,p);let m=new T(new me(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let w=new T(new jt(.36,.34,10),d);w.position.y=.62,w.castShadow=!0,l.add(w)}let M=w=>{let P=new Oe;P.position.set(w,1.12,0);let A=new T(new me(.08,.075,.22,6),h);A.position.y=-.1;let D=new T(new me(.068,.062,.34,6),c);return D.position.y=-.34,D.castShadow=!0,P.add(A,D),P},E=M(-.3),x=M(.3);l.add(E,x);let b=new Oe;b.position.set(0,1.44,0);let v=new T(new at(.28,10,10),c);v.castShadow=!0;let _=new T(new at(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(_.position.y=.04,b.add(v,_),n){let w=new B({color:15087922});[-1,1].forEach(P=>{let A=new T(new at(.065,6,6),w);A.position.set(P*.28,.08,-.04);let D=new T(new at(.11,7,7),u);D.position.set(P*.36,.02,-.06),D.scale.set(.85,1.25,.85),b.add(A,D)})}else if(s){let w=new B({color:r}),P=new T(new me(.26,.29,.14,10),w);P.position.y=.22;let A=new T(new ee(.34,.04,.22),w);A.position.set(0,.17,.24),b.add(P,A)}return l.add(b),o.userData={root:l,legL:y,legR:p,armL:E,armR:x,headGroup:b},o.scale.setScalar(a*1.12),o}function zp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Oe,a=new Oe;r.add(a);let o=new B({color:15847336}),l=new B({color:e}),c=new B({color:t}),h=new B({color:2367518}),d=b=>{let v=new Oe;v.position.set(b,.78,0);let _=new T(new me(.13,.11,.78,7),c);return _.position.y=-.39,_.castShadow=!0,v.add(_),v},u=d(-.15),f=d(.15);a.add(u,f);let g=new T(new me(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=b=>{let v=new Oe;v.position.set(b,1.56,0);let _=new T(new me(.095,.085,.72,6),l);_.position.y=-.34,_.castShadow=!0;let w=new T(new at(.085,6,6),o);return w.position.y=-.72,v.add(_,w),v},p=y(-.4),m=y(.4);a.add(p,m);let M=new Oe;M.position.set(0,1.94,0);let E=new T(new at(.31,10,10),o);E.castShadow=!0;let x=new T(new at(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(x.position.y=.04,M.add(E,x),n){let b=new T(new at(.13,7,7),h);b.position.set(0,-.02,-.32),M.add(b)}return a.add(M),r.userData={root:a,legL:u,legR:f,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function Vp(i="bench"){let e=new Oe,t=new B({color:15716522}),n=i==="bench"?4744314:8080472,s=new B({color:n}),r=new B({color:15525592}),a=new B({color:2896957}),o=new B({color:14212320}),l=new B({color:10910290}),c=new B({color:16184298}),h=new B({color:i==="bench"?15660023:16049103}),d=new B({color:14467194}),u=new Oe;if(u.position.set(0,0,.92),i==="cart"){let Y=new B({color:2500909});[-.56,.56].forEach(oe=>{let X=new T(new Mn(.32,.055,6,14),Y);X.rotation.y=Math.PI/2,X.position.set(oe,.34,0),X.castShadow=!0,u.add(X)});let J=new T(new me(.04,.04,.48,6),l);J.position.set(0,.24,-.45),u.add(J),[-.36,.36].forEach(oe=>{let X=new T(new me(.035,.035,.72,6),l);X.rotation.x=Math.PI/2-.28,X.position.set(oe,.78,-.62),u.add(X)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([Y,J])=>{let oe=new T(new ee(.08,.52,.08),l);oe.position.set(Y,.26,J),oe.castShadow=!0,u.add(oe)});let f=.68,g=.52+f/2,y=new T(new ee(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,et(y),u.add(y);let p=_s("冰  棍","#f7f4eb","#c82b22"),m=new Ft({map:p,side:Yt}),M=new T(new Lt(.86,.42),m);M.position.set(0,g,.39);let E=new T(new Lt(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let x=E.clone();x.position.x=.52,x.rotation.y=Math.PI/2,u.add(M,E,x);let b=new T(new ee(1.08,.14,.82),h);b.position.set(0,g+f/2+.06,0),b.castShadow=!0,et(b),u.add(b),e.add(u);let v=new Oe,_=i==="bench";if(_){let Y=new T(new ee(.68,.08,.42),l);Y.position.set(0,.52,-.15);let J=new T(new ee(.08,.52,.36),l);J.position.set(-.24,.26,-.15);let oe=J.clone();oe.position.x=.24,e.add(Y,J,oe),v.position.set(0,-.24,-.15)}else v.position.set(0,0,-.18);[-.14,.14].forEach(Y=>{let J=new T(new me(.11,.095,.68,7),a);J.position.set(Y,_?.54:.34,_?.18:0),_&&(J.rotation.x=-.65),v.add(J)});let w=new T(new me(.28,.34,.82,8),s);w.position.y=1.06,w.castShadow=!0;let P=new T(new ee(.46,.62,.08),r);P.position.set(0,.96,.3),v.add(w,P);let A=new Oe;A.position.set(-.36,1.38,0);let D=new T(new me(.085,.075,.62,6),s);D.position.y=-.3,A.add(D),A.rotation.x=-.35;let L=new Oe;L.position.set(.36,1.38,0);let W=new T(new me(.085,.075,.62,6),s);W.position.y=-.3,L.add(W);let I=new Oe;I.position.set(0,-.62,.08);let U=new T(new me(.02,.025,.28,5),l);U.rotation.x=Math.PI/2,U.position.z=.12;let $=new T(new me(.24,.24,.03,12),d);$.rotation.z=Math.PI/2,$.position.set(0,.04,.32),I.add(U,$),L.add(I),L.rotation.x=-.95,v.add(A,L);let H=new Oe;H.position.set(0,1.72,0);let K=new T(new at(.29,10,10),t);K.castShadow=!0;let N=new T(new at(.305,10,7,0,Math.PI*2,0,Math.PI*.58),o);N.position.y=.04;let G=new T(new at(.13,8,8),o);return G.position.set(0,.02,-.3),H.add(K,N,G),v.add(H),e.add(v),e.userData={armR:L,fanGroup:I,headGroup:H},e.scale.setScalar(1.12),e}function Wp(i=4545134){let e=new Oe,t=new B({color:3093819}),n=new B({color:1974564}),s=new B({color:8019008}),r=new B({color:2040358}),a=new B({color:3093562}),o=new B({color:3882820}),l=new B({color:15716522}),c=new B({color:i}),h=new B({color:2502200}),d=[],u=(I,U,$,H)=>{let K=new Oe;K.position.set(U,$,H);let N=new T(new Mn(I,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let G=new T(new ee(.08,I*1.8,.06),t),Y=new T(new ee(.08,.06,I*1.8),t);K.add(N,G,Y),e.add(K),d.push(K)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new T(new ee(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,et(f);let g=new T(new ee(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new T(new ee(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(f,g,y,p,m);let M=new T(new dn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new T(new dn(.52,0),a);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let I=0;I<2;I++)for(let U=0;U<3;U++){let $=new T(new me(.14,.14,.18,10),o);$.position.set(-.36+U*.32,.84+I*.19,-.05),$.castShadow=!0,e.add($)}let x=new T(new me(.03,.03,1.15,6),s);x.position.set(.42,1.48,.62),x.rotation.z=-.38,x.rotation.x=.22;let b=new T(new ee(.32,.04,.36),t);b.position.set(.22,1.06,.78),b.rotation.x=.3,e.add(x,b),[-.5,.5].forEach(I=>{let U=new T(new me(.038,.038,.92,6),t);U.rotation.x=Math.PI/2-.36,U.position.set(I,.98,-.68),e.add(U)});let v=new Oe;v.position.set(0,0,-1.28);let _=I=>{let U=new Oe;U.position.set(I,.78,0);let $=new T(new me(.12,.1,.78,7),h);return $.position.y=-.39,$.castShadow=!0,U.add($),U},w=_(-.16),P=_(.16),A=new Oe;A.position.y=.78,A.rotation.x=.24;let D=new T(new me(.3,.33,.86,8),c);D.position.y=.44,D.castShadow=!0,A.add(D),[-.36,.36].forEach(I=>{let U=new T(new me(.085,.08,.72,6),c);U.position.set(I,.62,.32),U.rotation.x=-1.25,U.castShadow=!0,A.add(U)});let L=new T(new at(.29,10,10),l);L.position.y=1.08,L.castShadow=!0;let W=new T(new me(.28,.31,.14,10),new B({color:3884109}));return W.position.y=1.32,A.add(L,W),v.add(w,P,A),e.add(v),e.userData={wheels:d,legL:w,legR:P},e.scale.setScalar(1.12),e}function Xp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:a=!1,scale:o=1}=i,l=new Oe,c=new Oe;l.add(c);let h=new B({color:15781800}),d=new B({color:e}),u=new B({color:t}),f=new B({color:s?13817562:2301725}),g=_=>{let w=new Oe;w.position.set(_,.78,0);let P=new T(new me(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,w.add(P),w},y=g(-.15),p=g(.15);c.add(y,p);let m=new T(new me(.3,.34,.86,8),d);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=_=>{let w=new Oe;w.position.set(_,1.54,0);let P=new T(new me(.09,.08,.68,6),d);return P.position.y=-.33,P.castShadow=!0,w.add(P),w},E=M(-.38),x=M(.38);if(c.add(E,x),r){let _=new Oe;_.position.set(.06,-.72,.08);let w=new T(new me(.22,.16,.28,8),new B({color:13209419})),P=new T(new dn(.17,0),new B({color:5672268}));P.position.y=.16,_.add(w,P),x.add(_)}if(a){let _=new T(new ee(.36,.42,.18),new B({color:6124114}));_.position.set(0,1.22,-.34),c.add(_)}let b=new T(new at(.3,10,10),h);b.position.y=1.92,b.castShadow=!0;let v=new T(new at(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(v.position.y=1.96,c.add(b,v),n){let _=new T(new at(.12,7,7),f);_.position.set(0,1.9,-.3),c.add(_)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:x},l.scale.setScalar(o*1.08),l}function vu(i="admin"){let e=Es[i]||Es.admin,t=new Oe,n=new Oe;t.add(n);let s=new B({color:16044974}),r=new B({color:e.jacket}),a=new B({color:16447471}),o=new B({color:e.pants}),l=new B({color:15920870}),c=new B({color:2235674}),h=new B({color:e.hat}),d=new B({color:e.hatBand}),u=new B({color:9394996}),f=new T(new oo(.68,.92,24),new Ft({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:Yt,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.14,t.add(f);let g=U=>{let $=new Oe;$.position.set(U,.8,0);let H=new T(new me(.125,.105,.72,8),o);H.position.y=-.36,H.castShadow=!0;let K=new T(new ee(.22,.14,.34),l);return K.position.set(0,-.73,.06),K.castShadow=!0,$.add(H,K),$},y=g(-.155),p=g(.155);n.add(y,p);let m=new T(new me(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new T(new me(.22,.25,.12,8),a);M.position.y=1.7;let E=new T(new ee(.05,.78,.04),a);E.position.set(0,1.24,.34),n.add(m,M,E);let x=new T(new ee(.16,.34,.34),u);x.position.set(-.37,.96,-.02),x.castShadow=!0;let b=new T(new ee(.07,.96,.44),u);b.position.set(-.04,1.32,0),b.rotation.z=.56,n.add(x,b);let v=U=>{let $=new Oe;$.position.set(U,1.56,0);let H=new T(new me(.095,.082,.6,7),r);H.position.y=-.3,H.castShadow=!0;let K=new T(new at(.09,7,7),s);return K.position.y=-.63,$.add(H,K),$},_=v(-.4),w=v(.4);n.add(_,w);let P=new Oe;P.position.set(0,1.96,0);let A=new T(new at(.31,12,12),s);A.castShadow=!0;let D=new T(new at(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);D.position.y=.03;let L=new T(new me(.52,.54,.06,14),h);L.position.y=.22,L.castShadow=!0;let W=new T(new me(.28,.33,.24,12),h);W.position.y=.35,W.castShadow=!0;let I=new T(new me(.335,.338,.07,12),d);return I.position.y=.27,P.add(A,D,L,W,I),n.add(P),t.userData={root:n,legL:y,legR:p,armL:_,armR:w,headGroup:P,ring:f},t.scale.setScalar(1.28),t}function qp(i,e,t){let n=new Oe,{x:s,z:r}=ke(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let o=new T(new me(.28,.42,3.8,7),new B({color:8086347}));o.position.y=1.9,o.castShadow=!0;let l=new B({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new jt(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new T(new jt(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(o,c,h)}else if(a==="ugc_lawn"){let o=new T(new ee(8.4,.24,5.6),new B({color:12958632}));o.position.y=.12,o.receiveShadow=!0;let l=new B({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new ee(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(o,c);let h=new B({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([d,u])=>{let f=new T(new dn(.62,0),h);f.position.set(d,.56,u),f.castShadow=!0,n.add(f)})}else if(a==="ugc_trashbin"){let o=new T(new ee(1.4,.22,.8),new B({color:12038048}));o.position.y=.11;let l=new B({color:3043158}),c=new T(new ee(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new T(new ee(.54,1.12,.52),new B({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let d=new T(new ee(1.36,.14,.66),new B({color:4674650}));d.position.y=1.56,d.castShadow=!0,[-.58,.58].forEach(u=>{let f=new T(new ee(.08,1.4,.08),new B({color:3818311}));f.position.set(u,.88,0),n.add(f)}),n.add(o,c,h,d)}else if(a==="ugc_bench"){let o=new B({color:10771e3}),l=new B({color:3028283}),c=new T(new ee(2.8,.14,.72),o);c.position.set(0,.68,.04),c.castShadow=!0;let h=new T(new ee(2.8,.56,.12),o);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(d=>{let u=new T(new ee(.12,.68,.12),l);u.position.set(d,.34,.28);let f=new T(new ee(.12,1.16,.12),l);f.position.set(d,.58,-.26),n.add(u,f)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let o=new T(new me(1.9,2,.56,10),new B({color:11030331}));o.position.y=.28,o.castShadow=!0;let l=new T(new me(1.64,1.64,.14,10),new B({color:6048314}));l.position.y=.52;let c=new B({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new T(new at(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(o,l,h);let d=[15227471,16041038,15237032,16751426];for(let u=0;u<8;u++){let f=u/8*Math.PI*2,g=u%2===0?.92:.45,y=new T(new at(.22,6,6),new B({color:d[u%d.length]}));y.position.set(Math.cos(f)*g,.98+u%2*.22,Math.sin(f)*g),n.add(y)}}else if(a==="ugc_stonetable"){let o=new B({color:14209733}),l=new B({color:12169892}),c=new T(new me(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new T(new me(1.18,1.18,.18,14),o);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let d=0;d<4;d++){let u=d/4*Math.PI*2+Math.PI/4,f=new T(new me(.36,.34,.56,10),o);f.position.set(Math.cos(u)*1.62,.28,Math.sin(u)*1.62),f.castShadow=!0,n.add(f)}}else if(a==="ugc_lamp"){let o=new B({color:4542550}),l=new T(new me(.08,.13,6.2,8),o);l.position.y=3.1,l.castShadow=!0;let c=new T(new ee(1.2,.09,.09),o);c.position.set(.55,6.05,0);let h=new B({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let d=new T(new at(.26,8,8),h);d.position.set(1.08,5.88,0);let u=new T(new jt(2.6,5.8,12,1,!0),new Ft({color:16769689,transparent:!0,opacity:.16,side:Yt,depthWrite:!1}));u.position.set(1.08,2.95,0),u.visible=!1,t&&t.lampCones&&t.lampCones.push(u),n.add(l,c,d,u)}else if(a==="ugc_bike"){let o=new B({color:1974822}),l=new B({color:13620956}),c=y=>{let p=new Oe;p.position.set(0,.44,y);let m=new T(new Mn(.4,.055,6,14),o);m.rotation.y=Math.PI/2;let M=new T(new Mn(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new T(new me(.032,.032,1.18,6),o);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let d=new T(new me(.03,.03,.84,6),o);d.position.set(0,.72,-.32);let u=new T(new ee(.24,.09,.34),new B({color:6044452}));u.position.set(0,1.15,-.34);let f=new T(new me(.03,.03,.96,6),l);f.position.set(0,.84,.62),f.rotation.x=-.22;let g=new T(new me(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,d,u,f,g),n.scale.setScalar(1.22)}return n}function Yp(i,e){let t=new Oe,{x:n,z:s}=ke(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new T(new me(.09,.11,2.2,6),new B({color:13191477}));a.position.y=1.1;let o=new T(new at(.26,10,10),new B({color:16041038}));return o.position.y=2.25,t.add(a,o),t}var hM,uM,dM,fM,pM,Es,wu=ki(()=>{Ho();Eu();hM=new us({color:3551274,transparent:!0,opacity:.34}),uM=new B({color:11955284}),dM=new B({color:13616822}),fM=new B({color:3826768}),pM=new B({color:14274750});Es={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function gr(i){return mM.get(i)||Tu[0]}function Ms(i){return gM.get(i)||Ru[0]}function fi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function cc(){try{let i=localStorage.getItem(Su),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function $p(i,e){if(!i||!e)return;let t=cc();t[i]=e;try{localStorage.setItem(Su,JSON.stringify(t))}catch{}}function xM(i){let e=cc();delete e[i];try{localStorage.setItem(Su,JSON.stringify(e))}catch{}}function Zp(i){return cc()[i]||""}function Jp({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),o=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),d=document.getElementById("ugcAvatarGrid"),u=document.getElementById("ugcHomeName"),f=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),x=document.getElementById("ugcPropRot"),b=document.getElementById("ugcPropPickTip"),v=document.getElementById("ugcPropEditRow"),_=document.getElementById("btnSavePropEdit"),w=document.getElementById("btnCancelPropEdit"),P=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),D=document.getElementById("ugcMyList"),L=document.getElementById("ugcDetailCard"),W=document.getElementById("closeUgcDetailBtn"),I=document.getElementById("ugcDetailAvatar"),U=document.getElementById("ugcDetailTitle"),$=document.getElementById("ugcDetailSub"),H=document.getElementById("ugcDetailBody"),K=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),G=document.getElementById("btnUgcDetailEdit"),Y=document.getElementById("btnUgcDetailDelete"),J="home",oe="boy",X="ugc_poplar",re=null,he=null,ge=null,xe=null,Pe=null,Ye=!1,Ie=!1,we={homes:[],props:[],roamers:[]};function Ae(q="",R={}){let S={...R},O=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(O&&(S.Authorization=`Bearer ${O}`),q){let ne=Zp(q);ne&&(S["X-Owner-Token"]=ne)}return S}function se(q){return!!(Zp(q)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function _e(){d&&(d.innerHTML=Tu.map(q=>`
      <button type="button" class="avatar-chip ${q.key===oe?"active":""}" data-avatar="${q.key}" title="${q.label}">
        <span class="av-ico" style="background:${q.bg}">${q.emoji}</span>
        <span class="av-lbl">${q.label}</span>
      </button>
    `).join(""))}function k(){m&&(m.innerHTML=Ru.map(q=>`
      <button type="button" class="ugc-prop-chip ${q.type===X?"active":""}" data-proptype="${q.type}" title="${q.desc}">
        <span class="up-ico">${q.icon}</span>
        <span class="up-lbl">${q.label}</span>
      </button>
    `).join(""))}function pe(){if(!P||!D)return;let q=cc(),R=(we.homes||[]).filter(Q=>!Q.hidden&&q[Q.id]),S=(we.props||[]).filter(Q=>!Q.hidden&&q[Q.id]),O=R.length+S.length;if(O===0){P.style.display="none";return}P.style.display="block",A&&(A.textContent=`${O} 项`);let ne=[];R.forEach(Q=>{let ye=gr(Q.avatar),ve=Q.address?`${Q.name} · ${Q.address}`:Q.name;ne.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${ye.bg}">${ye.emoji}</span>
            <span class="ugc-my-name" title="${fi(ve)}">${fi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${Q.u},${Q.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${fi(Q.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${fi(Q.id)}">删除</button>
          </div>
        </div>
      `)}),S.forEach(Q=>{let ye=Ms(Q.propType),ve=Q.note?`${ye.label}（${Q.note}）`:ye.label;ne.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${ye.icon}</span>
            <span class="ugc-my-name" title="${fi(ve)}">${fi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${Q.u},${Q.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${fi(Q.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${fi(Q.id)}">删除</button>
          </div>
        </div>
      `)}),D.innerHTML=ne.join("")}function ue(){ge=null,xe=null,re=null,he=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),v&&(v.style.display="none"),Te()}function Se(q){J=q,o.forEach(R=>R.classList.toggle("active",R.dataset.ugcTab===q)),l&&(l.style.display=q==="home"?"block":"none"),c&&(c.style.display=q==="prop"?"block":"none"),Te()}function Te(){if(h)if(ge){let q=re&&re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${q}：可改头像/文字，也可点击地图换位置，改完点「保存修改」`}else if(re){let q=re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${q}，填写下方信息后点「挂上我家门牌」（也可重新点地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里点击你家所在的房子或院子位置";if(b){let q=Ms(X);xe?b.textContent=`✏️ 正在修改「${q.icon} ${q.label}」：可换物件样式/改角度/改备注，点击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:b.textContent=`👆 当前已选「${q.icon} ${q.label}」，直接点击 3D 大院里的任意地面即可种下/摆放！`}}async function Ge(q=!0){try{let R=await fetch("/api/ugc",{headers:Ae(),cache:"no-store"}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"加载失败");return we={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]},pe(),e&&e(we),we}catch(R){return!q&&i&&i(`加载玩家标注失败：${R.message}`),we}}function We(q){q&&(ae(),n&&!Ye&&n(),xe=null,v&&(v.style.display="none"),ge=q.id,oe=q.avatar||"boy",re={u:q.u,v:q.v,y:q.y||4.2,buildingName:q.buildingName||""},u&&(u.value=q.name||""),f&&(f.value=q.address||""),g&&(g.value=q.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),_e(),Se("home"),u&&u.focus())}function je(q){q&&(ae(),n&&!Ye&&n(),ge=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),xe=q.id,X=q.propType||"ugc_poplar",he={u:q.u,v:q.v},M&&(M.value=q.author||""),E&&(E.value=q.note||""),x&&(x.value=String(Math.round((q.rot||0)*180/Math.PI))),v&&(v.style.display="flex"),k(),Se("prop"))}async function z(){if(Ie)return;if(!re){i("请先在 3D 大院画面里点一下你家所在的位置");return}let q=u.value.trim(),R=f.value.trim(),S=g.value.trim();if(!q){i("请填写你的称呼或家庭名称"),u.focus();return}Ie=!0,y.disabled=!0,y.textContent=ge?"保存中…":"提交中…";try{let O={name:q,address:R,story:S,avatar:oe,u:re.u,v:re.v,y:re.y,buildingName:re.buildingName||""};if(ge){let ne=await fetch(`/api/ugc/home/${encodeURIComponent(ge)}`,{method:"PUT",headers:Ae(ge,{"Content-Type":"application/json"}),body:JSON.stringify(O)}),Q=await ne.json();if(!ne.ok||!Q.ok)throw new Error(Q.error||"修改失败");let ye=we.homes.findIndex(ve=>ve.id===ge);ye>=0&&(we.homes[ye]=Q.item),u.value="",f.value="",g.value="",ue(),pe(),e&&e(we),i(`✅ 已更新「${Q.item.name}」的家庭门牌！`)}else{let ne=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(O)}),Q=await ne.json();if(!ne.ok||!Q.ok)throw new Error(Q.error||"保存失败");Q.editToken&&$p(Q.item.id,Q.editToken),we.homes.unshift(Q.item),re=null,u.value="",f.value="",g.value="",Te(),pe(),e&&e(we),i(`🏡 已挂上「${Q.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(O){i(`操作失败：${O.message}`)}finally{Ie=!1,y.disabled=!1,y.textContent=ge?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function Xe(){if(Ie||!xe)return;let q=Ms(X),R=M?M.value.trim():"",S=E?E.value.trim():"",O=(Number(x?x.value:0)||0)*Math.PI/180;Ie=!0,_&&(_.disabled=!0,_.textContent="保存中…");try{let ne={propType:X,author:R||"热心老街坊",note:S,rot:O};he&&(ne.u=he.u,ne.v=he.v);let Q=await fetch(`/api/ugc/prop/${encodeURIComponent(xe)}`,{method:"PUT",headers:Ae(xe,{"Content-Type":"application/json"}),body:JSON.stringify(ne)}),ye=await Q.json();if(!Q.ok||!ye.ok)throw new Error(ye.error||"修改失败");let ve=we.props.findIndex(ce=>ce.id===xe);ve>=0&&(we.props[ve]=ye.item),ue(),pe(),e&&e(we),i(`✅ 已更新「${q.icon} ${q.label}」！`)}catch(ne){i(`修改失败：${ne.message}`)}finally{Ie=!1,_&&(_.disabled=!1,_.textContent="💾 保存物件修改")}}async function Ue(q,R){if(Ie)return!1;let S=Ms(X),O=M?M.value.trim():"",ne=E?E.value.trim():"",Q=(Number(x?x.value:0)||0)*Math.PI/180;Ie=!0;try{let ye=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:X,author:O||"热心老街坊",note:ne,u:q,v:R,rot:Q})}),ve=await ye.json();if(!ye.ok||!ve.ok)throw new Error(ve.error||"摆放失败");return ve.editToken&&$p(ve.item.id,ve.editToken),we.props.unshift(ve.item),pe(),e&&e(we),i(`已添置「${S.icon} ${S.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(ye){return i(`添置失败：${ye.message}`),!1}finally{Ie=!1}}async function Ke(q,R){if(window.confirm("确认删除你添加的这一项吗？"))try{let S=await fetch(`/api/ugc/${q}/${encodeURIComponent(R)}`,{method:"DELETE",headers:Ae(R)}),O=await S.json();if(!S.ok||!O.ok)throw new Error(O.error||"删除失败");xM(R),q==="home"?(we.homes=we.homes.filter(ne=>ne.id!==R),ge===R&&ue()):(we.props=we.props.filter(ne=>ne.id!==R),xe===R&&ue()),Pe&&Pe.item&&Pe.item.id===R&&ae(),pe(),e&&e(we),i("已删除你添加的内容")}catch(S){i(`删除失败：${S.message}`)}}function Ee(q){if(!L||!q)return;Pe={kind:"home",item:q};let R=gr(q.avatar);I.textContent=R.emoji,I.style.background=R.bg,U.textContent=q.name,$.textContent=[q.address,q.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",H.innerHTML=q.story?fi(q.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',K.textContent=q.updatedAt?`标注于 ${q.createdAt||""} · 更新于 ${q.updatedAt}`:`标注于 ${q.createdAt||"老厂记忆"}`,N&&(N.style.display=se(q.id)?"flex":"none"),L.classList.add("open")}function j(q){if(!L||!q)return;Pe={kind:"prop",item:q};let R=Ms(q.propType);I.textContent=R.icon,I.style.background="#e8f5ee",U.textContent=R.label,$.textContent=`由「${q.author||"热心老街坊"}」添置`,H.innerHTML=q.note?fi(q.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${R.desc}，让老厂大院更有烟火气。</span>`,K.textContent=q.updatedAt?`添置于 ${q.createdAt||""} · 更新于 ${q.updatedAt}`:`添置于 ${q.createdAt||"老厂记忆"}`,N&&(N.style.display=se(q.id)?"flex":"none"),L.classList.add("open")}function ae(){Pe=null,L&&L.classList.remove("open")}return o.forEach(q=>{q.onclick=()=>Se(q.dataset.ugcTab)}),d&&d.addEventListener("click",q=>{let R=q.target.closest("[data-avatar]");R&&(oe=R.getAttribute("data-avatar"),_e())}),m&&m.addEventListener("click",q=>{let R=q.target.closest("[data-proptype]");R&&(X=R.getAttribute("data-proptype"),k(),Te())}),y&&(y.onclick=z),p&&(p.onclick=()=>{u.value="",f.value="",g.value="",ue()}),_&&(_.onclick=Xe),w&&(w.onclick=()=>ue()),a&&(a.onclick=()=>{t&&t()}),W&&(W.onclick=ae),G&&(G.onclick=()=>{Pe&&(Pe.kind==="home"?We(Pe.item):je(Pe.item))}),Y&&(Y.onclick=()=>{Pe&&Ke(Pe.kind,Pe.item.id)}),D&&D.addEventListener("click",q=>{let R=q.target.closest("[data-my-loc]");if(R&&s){let[ne,Q]=R.getAttribute("data-my-loc").split(",").map(Number);s(ne,Q);return}let S=q.target.closest("[data-my-edit]");if(S){let[ne,Q]=S.getAttribute("data-my-edit").split(":"),ve=(ne==="home"?we.homes:we.props).find(ce=>ce.id===Q);ve&&(ne==="home"?We(ve):je(ve));return}let O=q.target.closest("[data-my-del]");if(O){let[ne,Q]=O.getAttribute("data-my-del").split(":");Ke(ne,Q)}}),_e(),k(),Se("home"),{show(q){Ye=!!q,r&&r.classList.toggle("open",Ye),Ye?pe():ue(),Te()},isOpen:()=>Ye,getActiveTab:()=>J,getState:()=>we,reload:Ge,openHomeDetail:Ee,openPropDetail:j,closeDetail:ae,handleMapPick({u:q,v:R,y:S,buildingName:O}){return Ye?J==="home"?(re={u:q,v:R,y:S||4.2,buildingName:O||""},Te(),i(ge?"已更新门牌新位置，点击「保存我家修改」生效":O?`已选中「${O}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),u&&u.focus(),!0):J==="prop"?xe?(he={u:q,v:R},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(Ue(q,R),!0):!1:!1}}}var Su,Tu,Ru,mM,gM,Au=ki(()=>{Su="hhht_my_ugc_tokens_v1",Tu=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Ru=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],mM=new Map(Tu.map(i=>[i.key,i])),gM=new Map(Ru.map(i=>[i.type,i]))});function vt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function uc(i){return vt(i).replace(/\r?\n/g,"<br>")}function Kp({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:r,onRenameBuildingPin:a,onAdminAuthChanged:o}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),d=document.getElementById("guestbookOverlay"),u=document.getElementById("closeGuestbookBtn"),f=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),M=document.getElementById("btnAdminLoginSubmit"),E=document.getElementById("btnAdminLoginCancel"),x=document.getElementById("gbAdminTabs"),b=document.querySelectorAll(".gb-admin-tab"),v=document.getElementById("gbMessagesView"),_=document.getElementById("gbAdminHomesView"),w=document.getElementById("gbAdminPropsView"),P=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),D=document.getElementById("gbAdminHomesList"),L=document.getElementById("gbAdminPropsList"),W=document.getElementById("gbAdminRoamersList"),I=document.getElementById("gbAdminPinsList"),U=document.getElementById("gbAdminPinSearch"),$=document.getElementById("gbForm"),H=document.getElementById("gbName"),K=document.getElementById("gbContent"),N=document.getElementById("gbSubmitBtn"),G=document.getElementById("gbList"),Y=document.getElementById("gbListCount"),J=sessionStorage.getItem(hc)||"",oe=!1,X="messages",re=null,he=[],ge={homes:[],props:[],roamers:[]},xe=null,Pe=!1;function Ye(j={}){let ae={...j};return J&&(ae.Authorization=`Bearer ${J}`),ae}function Ie(j){X=j,b.forEach(ae=>ae.classList.toggle("active",ae.dataset.adminTab===j)),v&&(v.style.display=j==="messages"?"flex":"none"),_&&(_.style.display=j==="homes"?"flex":"none"),A&&(A.style.display=j==="pins"?"flex":"none"),w&&(w.style.display=j==="props"?"flex":"none"),P&&(P.style.display=j==="roamers"?"flex":"none"),j==="pins"&&k()}function we(){f&&(f.style.display=oe?"none":"inline-flex"),g&&(g.style.display=oe?"inline-flex":"none"),oe&&p&&(p.style.display="none"),x&&(x.style.display=oe?"flex":"none"),c&&(c.classList.toggle("is-admin",oe),c.innerHTML=oe?"🛡️<span>管理</span>":"🔑<span>管理</span>",c.title=oe?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),oe||Ie("messages"),o&&o(oe)}function Ae(){let j=he.filter(Q=>!Q.hidden).length;if(h&&(h.textContent=j>99?"99+":String(j),h.style.display=j>0?"inline-flex":"none"),Y){let Q=he.filter(ye=>ye.hidden).length;Y.textContent=oe&&Q>0?`共 ${he.length} 条（含 ${Q} 条已屏蔽）`:`共 ${he.length} 条留言`}let ae=document.querySelector('[data-admin-tab="messages"]'),q=document.querySelector('[data-admin-tab="homes"]'),R=document.querySelector('[data-admin-tab="pins"]'),S=document.querySelector('[data-admin-tab="props"]'),O=document.querySelector('[data-admin-tab="roamers"]'),ne=n?n().filter(Q=>Q.visible).length:0;ae&&(ae.textContent=`💬 留言 (${he.length})`),q&&(q.textContent=`🏡 家庭标签 (${ge.homes.length})`),R&&(R.textContent=`🏷️ 建筑标签 (${ne})`),S&&(S.textContent=`🌱 玩家物件 (${ge.props.length})`),O&&(O.textContent=`🚶 溜达小人 (${ge.roamers.length})`)}function se(){if(Ae(),!!G){if(he.length===0){G.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}G.innerHTML=he.map(j=>{let ae=oe&&j.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",q=oe?`
          <button type="button" class="gb-hide-btn ${j.hidden?"is-restore":""}" data-hide-msg="${vt(j.id)}">
            ${j.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${vt(j.id)}">删除</button>
        `:"",R="";j.adminReply?R=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${vt(j.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${uc(j.adminReply)}</div>
          </div>
        `:oe||(R='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let S="";return oe&&(xe===j.id?S=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${vt(j.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${vt(j.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${vt(j.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:S=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${vt(j.id)}">
                ${j.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${j.hidden?"is-hidden":""}" data-id="${vt(j.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${vt((j.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${vt(j.name)}</strong>
              ${ae}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${vt(j.createdAt||"")}</span>
              ${q}
            </div>
          </div>
          <div class="gb-item-content">${uc(j.content)}</div>
          ${R}
          ${S}
        </article>
      `}).join("")}}function _e(){Ae(),D&&(ge.homes.length?D.innerHTML=ge.homes.map(j=>{let ae=gr(j.avatar),q=j.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${j.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ae.bg}">${ae.emoji}</span>
                  <strong class="gb-author-name">${vt(j.name)}</strong>
                  ${j.address?`<span class="gb-contact-chip">${vt(j.address)}</span>`:""}
                  ${q}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${vt(j.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${j.u}" data-locate-v="${j.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${j.hidden?"is-restore":""}" data-ugc-hide="home:${vt(j.id)}">${j.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${vt(j.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${j.story?uc(j.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):D.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),L&&(ge.props.length?L.innerHTML=ge.props.map(j=>{let ae=Ms(j.propType),q=j.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${j.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${ae.icon}</span>
                  <strong class="gb-author-name">${ae.label}</strong>
                  <span class="gb-contact-chip">by ${vt(j.author||"热心老街坊")}</span>
                  ${q}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${vt(j.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${j.u}" data-locate-v="${j.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${j.hidden?"is-restore":""}" data-ugc-hide="prop:${vt(j.id)}">${j.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${vt(j.id)}">删除</button>
                </div>
              </div>
              ${j.note?`<div class="gb-item-content">${uc(j.note)}</div>`:""}
            </article>
          `}).join(""):L.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),W&&(ge.roamers.length?W.innerHTML=ge.roamers.map(j=>{let ae=Es[j.style]||Es.blue,q=j.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${j.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ae.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${vt(j.name)}</strong>
                  <span class="gb-contact-chip">${vt(ae.label)}</span>
                  ${q}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${vt(j.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${j.hidden?"is-restore":""}" data-ugc-hide="roamer:${vt(j.id)}">${j.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${vt(j.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):W.innerHTML='<div class="gb-empty">目前仅有常驻管理员「潘强」在院里溜达，还没有其他老街坊派出小人。</div>'),k()}function k(){if(!I||!n)return;let j=(U?U.value:"").trim().toLowerCase(),ae=n(),q=j?ae.filter(R=>(R.label||"").toLowerCase().includes(j)||(R.name||"").toLowerCase().includes(j)||(R.zone||"").toLowerCase().includes(j)):ae;if(!q.length){I.innerHTML=`<div class="gb-empty">${j?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}I.innerHTML=q.map(R=>{let S=R.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
        <article class="gb-item ${R.visible?"":"is-hidden"}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${R.visible?"#fdebe7":"#e6dfd1"};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${vt(R.label||R.name)}</strong>
              ${R.zone?`<span class="gb-contact-chip">${vt(R.zone)}</span>`:""}
              ${S}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${R.u}" data-locate-v="${R.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${vt(R.id)}" data-pin-cur="${vt(R.label||R.name)}">改名</button>
              ${R.visible?`<button type="button" class="gb-del-btn" data-pin-del="${vt(R.id)}">删除标签</button>`:`<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${vt(R.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function pe(j=!1){try{let[ae,q]=await Promise.all([fetch("/api/guestbook",{headers:Ye(),cache:"no-store"}),fetch("/api/ugc",{headers:Ye(),cache:"no-store"})]),R=await ae.json();if(!ae.ok||!R.ok)throw new Error(R.error||"加载失败");if(oe=!!R.isAdmin,!oe&&J&&(J="",sessionStorage.removeItem(hc)),he=Array.isArray(R.messages)?R.messages:[],q.ok){let S=await q.json();S&&S.ok&&(ge={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]})}we(),se(),oe&&_e()}catch(ae){!j&&i&&i(`留言板加载失败：${ae.message}`)}}async function ue(j){if(j.preventDefault(),Pe)return;let ae=H.value.trim(),q=K.value.trim();if(!ae){i("请填写你的名字或称呼"),H.focus();return}if(q.length<2){i("请至少写 2 个字"),K.focus();return}Pe=!0,N.disabled=!0,N.textContent="提交中…";try{let R=await fetch("/api/guestbook",{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({name:ae,content:q})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"提交失败");he.unshift(S.message),H.value="",K.value="",se(),i("留言成功！管理员看到后会为您回复")}catch(R){i(`提交失败：${R.message}`)}finally{Pe=!1,N.disabled=!1,N.textContent="📮 发留言"}}async function Se(){let j=m.value.trim();if(!j){i("请输入管理员口令"),m.focus();return}M.disabled=!0;try{let ae=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:j})}),q=await ae.json();if(!ae.ok||!q.ok)throw new Error(q.error||"口令错误");J=q.token,sessionStorage.setItem(hc,J),m.value="",await pe(!0),e&&e(),re?(Ie(re),re=null):Ie("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(ae){i(ae.message||"口令验证失败"),m.select()}finally{M.disabled=!1}}async function Te(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:Ye()})}catch{}J="",oe=!1,xe=null,sessionStorage.removeItem(hc),await pe(!0),e&&e(),i("已退出管理员模式")}async function Ge(j,ae){let q=String(ae||"").trim();if(!q){i("请输入回复内容");return}try{let R=await fetch(`/api/guestbook/${encodeURIComponent(j)}/reply`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({reply:q})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"回复失败");let O=he.findIndex(ne=>ne.id===j);O>=0&&(he[O]=S.message),xe=null,se(),i("管理员回复已发布")}catch(R){i(`回复失败：${R.message}`)}}async function We(j){try{let ae=await fetch(`/api/guestbook/${encodeURIComponent(j)}/hide`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({})}),q=await ae.json();if(!ae.ok||!q.ok)throw new Error(q.error||"操作失败");let R=he.findIndex(S=>S.id===j);R>=0&&(he[R]=q.message),se(),i(q.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(ae){i(`操作失败：${ae.message}`)}}async function je(j){if(window.confirm("确认彻底删除这条留言吗？"))try{let ae=await fetch(`/api/guestbook/${encodeURIComponent(j)}`,{method:"DELETE",headers:Ye()}),q=await ae.json();if(!ae.ok||!q.ok)throw new Error(q.error||"删除失败");he=he.filter(R=>R.id!==j),se(),i("已彻底删除该留言")}catch(ae){i(`删除失败：${ae.message}`)}}async function z(j,ae){try{let q=await fetch(`/api/ugc/${j}/${encodeURIComponent(ae)}/hide`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({})}),R=await q.json();if(!q.ok||!R.ok)throw new Error(R.error||"操作失败");let S=j==="home"?ge.homes:j==="prop"?ge.props:ge.roamers,O=S.findIndex(ne=>ne.id===ae);O>=0&&(S[O]=R.item),_e(),e&&e(),i(R.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(q){i(`操作失败：${q.message}`)}}async function Xe(j,ae){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let q=await fetch(`/api/ugc/${j}/${encodeURIComponent(ae)}`,{method:"DELETE",headers:Ye()}),R=await q.json();if(!q.ok||!R.ok)throw new Error(R.error||"删除失败");j==="home"?ge.homes=ge.homes.filter(S=>S.id!==ae):j==="prop"?ge.props=ge.props.filter(S=>S.id!==ae):ge.roamers=ge.roamers.filter(S=>S.id!==ae),_e(),e&&e(),i("已彻底删除")}catch(q){i(`删除失败：${q.message}`)}}function Ue(j=null){d&&(d.classList.add("open"),pe(!1).then(()=>{oe&&j&&Ie(j)}))}function Ke(j="homes"){d&&(d.classList.add("open"),re=j,pe(!1).then(()=>{oe?(Ie(j),re=null):p&&(p.style.display="flex",m&&m.focus())}))}function Ee(){d&&(d.classList.remove("open"),xe=null,re=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>Ue("messages")),c&&(c.onclick=()=>Ke("homes")),U&&U.addEventListener("input",k),u&&(u.onclick=Ee),d&&d.addEventListener("click",j=>{j.target===d&&Ee()}),window.addEventListener("keydown",j=>{j.key==="Escape"&&d&&d.classList.contains("open")&&Ee()}),$&&$.addEventListener("submit",ue),b.forEach(j=>{j.onclick=()=>Ie(j.dataset.adminTab)}),f&&p&&(f.onclick=()=>{let j=p.style.display==="flex";p.style.display=j?"none":"flex",!j&&m&&m.focus()}),E&&p&&(E.onclick=()=>{p.style.display="none"}),M&&(M.onclick=Se),m&&m.addEventListener("keydown",j=>{j.key==="Enter"&&(j.preventDefault(),Se())}),y&&(y.onclick=Te),G&&G.addEventListener("click",j=>{let ae=j.target.closest("[data-open-reply]");if(ae&&oe){xe=ae.getAttribute("data-open-reply"),se();let O=G.querySelector(`[data-reply-input="${CSS.escape(xe)}"]`);O&&O.focus();return}if(j.target.closest("[data-reply-cancel]")){xe=null,se();return}let q=j.target.closest("[data-reply-save]");if(q&&oe){let O=q.getAttribute("data-reply-save"),ne=G.querySelector(`[data-reply-input="${CSS.escape(O)}"]`);Ge(O,ne?ne.value:"");return}let R=j.target.closest("[data-hide-msg]");if(R&&oe){We(R.getAttribute("data-hide-msg"));return}let S=j.target.closest("[data-del-id]");S&&oe&&je(S.getAttribute("data-del-id"))}),[D,L,W,I].forEach(j=>{j&&j.addEventListener("click",async ae=>{let q=ae.target.closest("[data-locate-u]");if(q&&t){let ye=Number(q.getAttribute("data-locate-u")),ve=Number(q.getAttribute("data-locate-v"));Ee(),t(ye,ve);return}let R=ae.target.closest("[data-pin-del]");if(R&&oe&&s){let ye=R.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(ye)&&(Ae(),k());return}let S=ae.target.closest("[data-pin-restore]");if(S&&oe&&r){let ye=S.getAttribute("data-pin-restore");await r(ye)&&(Ae(),k());return}let O=ae.target.closest("[data-pin-rename]");if(O&&oe&&a){let ye=O.getAttribute("data-pin-rename"),ve=O.getAttribute("data-pin-cur")||"",ce=window.prompt("请输入新的建筑标签名称（1~20字）：",ve);if(ce===null)return;let de=ce.trim();if(!de||de.length>20){i("标签名称需为 1~20 字");return}await a(ye,de)&&(Ae(),k());return}let ne=ae.target.closest("[data-ugc-hide]");if(ne&&oe){let[ye,ve]=ne.getAttribute("data-ugc-hide").split(":");z(ye,ve);return}let Q=ae.target.closest("[data-ugc-del]");if(Q&&oe){let[ye,ve]=Q.getAttribute("data-ugc-del").split(":");Xe(ye,ve)}})}),pe(!0),{open:Ue,openAdminDesk:Ke,close:Ee,reload:()=>pe(!0),refreshPins:k}}var hc,jp=ki(()=>{Au();wu();hc="hhht_guestbook_admin_token"});function Cu(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=yM[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function _M(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,o[c]=l*h*.65}}return r}function EM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,d=.55*d+p*.5329522,u=-.7616*u-p*.016898,a[y]=(o+l+c+h+d+u+f+p*.5362)*.06,f=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function Qp({showToast:i}){let e=null,t=null,n=null,s=null,r=null,a=null,o=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,p=!0,m=!0,M=.58,E=.52,x="summer",b=null,v=0,_=0,w=0,P=0,A=document.getElementById("btnAudioToggle"),D=document.getElementById("audioFabLabel"),L=document.getElementById("audioPanel"),W=document.getElementById("closeAudioPanelBtn"),I=document.getElementById("btnAudioPlayPause"),U=document.getElementById("btnAudioPrev"),$=document.getElementById("btnAudioNext"),H=document.getElementById("audioTrackTitle"),K=document.getElementById("audioTrackSub"),N=document.getElementById("chkAudioMusic"),G=document.getElementById("chkAudioLeaves"),Y=document.getElementById("rngAudioMusic"),J=document.getElementById("rngAudioLeaves");function oe(){if(e)return e;let k=window.AudioContext||window.webkitAudioContext;if(!k)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new k,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=_M(e,2.2,2.5);let pe=e.createGain();return pe.gain.value=.34,r.connect(pe),pe.connect(t),n=e.createGain(),n.gain.value=p?M:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=m?E:0,s.connect(t),a=EM(e,7),e}function X(k,pe,ue){if(!e||!k||ue<=.04)return;let Se=pe,Te=Se+ue,Ge=e.createGain(),We=Math.min(.11,ue*.24),je=Math.min(.18,ue*.28),z=.24;Ge.gain.setValueAtTime(1e-4,Se),Ge.gain.linearRampToValueAtTime(z,Se+We),Ge.gain.setValueAtTime(z*.88,Math.max(Se+We+.01,Te-je)),Ge.gain.exponentialRampToValueAtTime(1e-4,Te+.04);let Xe=e.createBiquadFilter();Xe.type="bandpass",Xe.frequency.setValueAtTime(Math.min(1850,Math.max(760,k*1.95)),Se),Xe.Q.value=1.35;let Ue=e.createBiquadFilter();Ue.type="lowpass",Ue.frequency.setValueAtTime(2200,Se),Ue.Q.value=.7,Ue.connect(Ge),Xe.connect(Ge),Ge.connect(n);let Ke=e.createOscillator(),Ee=e.createOscillator(),j=e.createOscillator();Ke.type="sawtooth",Ee.type="sawtooth",j.type="triangle",Ke.frequency.setValueAtTime(k*.994,Se),Ke.frequency.exponentialRampToValueAtTime(k,Se+.055),Ee.frequency.setValueAtTime(k*.994,Se),Ee.frequency.exponentialRampToValueAtTime(k,Se+.055),Ee.detune.setValueAtTime(7.8,Se),j.frequency.setValueAtTime(k,Se);let ae=e.createGain();ae.gain.value=.34;let q=e.createGain();q.gain.value=.34;let R=e.createGain();if(R.gain.value=.56,Ke.connect(ae),ae.connect(Xe),ae.connect(Ue),Ee.connect(q),q.connect(Xe),q.connect(Ue),j.connect(R),R.connect(Ue),ue>.55){let S=e.createOscillator(),O=e.createGain();S.frequency.value=5.1,O.gain.setValueAtTime(0,Se),O.gain.linearRampToValueAtTime(3.2,Se+.32),S.connect(O),O.connect(Ke.detune),O.connect(Ee.detune),S.start(Se),S.stop(Te+.06)}if(a){let S=e.createBufferSource();S.buffer=a;let O=e.createBiquadFilter();O.type="bandpass",O.frequency.value=1450,O.Q.value=2;let ne=e.createGain();ne.gain.setValueAtTime(1e-4,Se),ne.gain.linearRampToValueAtTime(.032,Se+.04),ne.gain.exponentialRampToValueAtTime(1e-4,Math.min(Te,Se+.18)),S.connect(O),O.connect(ne),ne.connect(n),S.start(Se,Math.random()*4,Math.min(.22,ue))}Ke.start(Se),Ee.start(Se),j.start(Se),Ke.stop(Te+.06),Ee.stop(Te+.06),j.stop(Te+.06)}function re(k,pe,ue){if(!e||!k||!k.length)return;let Se=k.length,Te=Se>=4?[0,1,2,1,3,2,1,2]:[0,1,Se-1,1,0,1,Se-1,1],Ge=ue/Te.length;Te.forEach((We,je)=>{let z=Cu(k[We]);if(!z)return;let Xe=pe+je*Ge+(je%2===1?.004:0);if(Xe>=pe+ue+.05)return;let Ue=je===0||We===0,Ke=Ue?Math.min(ue*.95,2.4):Math.min(ue-je*Ge+.65,1.55),Ee=e.createOscillator();Ee.type="triangle",Ee.frequency.setValueAtTime(z,Xe);let j=e.createOscillator();j.type="sawtooth",j.frequency.setValueAtTime(z,Xe),j.detune.setValueAtTime(2.5,Xe);let ae=e.createBiquadFilter();ae.type="lowpass",ae.frequency.setValueAtTime(Ue?1450:2100,Xe),ae.frequency.exponentialRampToValueAtTime(Ue?360:480,Xe+Ke),ae.Q.value=.85;let q=e.createGain();q.gain.value=.78;let R=e.createGain();R.gain.setValueAtTime(.24,Xe),R.gain.exponentialRampToValueAtTime(.015,Xe+Math.min(.26,Ke));let S=e.createGain(),O=Ue?.13:je===4?.095:.075;S.gain.setValueAtTime(1e-4,Xe),S.gain.linearRampToValueAtTime(O,Xe+.012),S.gain.exponentialRampToValueAtTime(1e-4,Xe+Ke),Ee.connect(q),q.connect(ae),j.connect(R),R.connect(ae),ae.connect(S),S.connect(n),Ee.start(Xe),j.start(Xe),Ee.stop(Xe+Ke+.05),j.stop(Xe+Ke+.05)})}function he(k,pe,ue,Se){if(Se==="folk_fingerpick"){re(k,pe,ue);return}if(!e||!k||!k.length)return;let Te=Math.min(.45,ue/Math.max(3,k.length+1));(k.length>=3?[k[0],k[1],k[2],k[1]]:k).forEach((We,je)=>{let z=Cu(We);if(!z)return;let Xe=pe+je*Te;if(Xe>=pe+ue)return;let Ue=Math.min(ue-je*Te+.4,1.8),Ke=e.createOscillator();Ke.type="triangle",Ke.frequency.setValueAtTime(z,Xe);let Ee=e.createBiquadFilter();Ee.type="lowpass",Ee.frequency.setValueAtTime(980,Xe),Ee.frequency.exponentialRampToValueAtTime(340,Xe+Ue);let j=e.createGain();j.gain.setValueAtTime(1e-4,Xe),j.gain.linearRampToValueAtTime(je===0?.085:.058,Xe+.025),j.gain.exponentialRampToValueAtTime(1e-4,Xe+Ue),Ke.connect(Ee),Ee.connect(j),j.connect(n),Ke.start(Xe),Ke.stop(Xe+Ue+.05)})}function ge(){if(!e||o)return;o=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let k=e.createBufferSource();k.buffer=a,k.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let pe=e.createGain();pe.gain.value=.72,k.connect(d),d.connect(pe),pe.connect(h);let ue=e.createBufferSource();ue.buffer=a,ue.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let Se=e.createGain();Se.gain.value=.46,ue.connect(u),u.connect(Se),Se.connect(h);let Te=e.createBufferSource();Te.buffer=a,Te.loop=!0;let Ge=e.createBiquadFilter();Ge.type="highpass",Ge.frequency.value=4400;let We=e.createGain();We.gain.value=.16,Te.connect(Ge),Ge.connect(We),We.connect(h),k.start(0,.2),ue.start(0,2.4),Te.start(0,4.1),l.push(k,ue,Te);let je=()=>{if(!o||!e)return;let z=e.currentTime,Xe=.5+.24*Math.sin(z*.41)+.16*Math.sin(z*.19+1.4)+.1*Math.sin(z*.93+.7),Ue=Math.max(.16,Math.min(1,Xe)),Ke=2650,Ee=760,j=1;x==="autumn"?(Ke=3100,Ee=880,j=1.12):x==="winter"?(Ke=1650,Ee=520,j=.78):x==="dusk"&&(Ke=2350,Ee=680,j=.94),h&&h.gain.setTargetAtTime(Ue*.65*j,z,.18),d&&d.frequency.setTargetAtTime(Ke+Ue*950,z,.2),u&&u.frequency.setTargetAtTime(Ee+Ue*320,z,.25),f&&f.pan.setTargetAtTime(Math.sin(z*.23)*.42,z,.3),c=requestAnimationFrame(je)};c=requestAnimationFrame(je)}function xe(){o=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(k=>{try{k.stop()}catch{}}),l=[]}function Pe(){if(!g||!e)return;let k=Hi[y],pe=60/k.bpm,ue=e.currentTime+.28;for(;_<ue;){let[Se,Te]=k.melody[v],Ge=Te*pe;if(p&&Se&&Se!=="R"&&X(Cu(Se),_,Ge*.94),_+=Ge,v++,v>=k.melody.length){y=(y+1)%Hi.length,v=0,w=0,_+=1.6,P=_,_e();break}}for(;P<ue;){let Se=Hi[y],Te=Se.chords;if(!Te||!Te.length)break;let[Ge,We]=Te[w%Te.length],je=We*pe;p&&he(Ge,P,je,Se.guitarStyle),P+=je,w++}}function Ye(){if(!e)return;let k=e.currentTime;n&&n.gain.setTargetAtTime(p?M:1e-4,k,.08),s&&s.gain.setTargetAtTime(m?E:1e-4,k,.12)}function Ie(){let k=oe();if(!k)return;k.state==="suspended"&&k.resume(),g=!0,Ye(),ge(),v=0,w=0;let pe=k.currentTime+.08;_=pe,P=pe,clearInterval(b),b=setInterval(Pe,90),Pe(),_e()}function we(){g=!1,clearInterval(b),b=null,xe(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),_e()}function Ae(k){if(y=(y+k+Hi.length)%Hi.length,v=0,w=0,g&&e){let pe=e.currentTime+.06;_=pe,P=pe}else Ie();_e(),i&&i(`正在演奏：${Hi[y].title}`)}function se(k){x=k||"summer"}function _e(){let k=Hi[y];A&&(A.classList.toggle("playing",g),A.title=g?`正在演奏：${k.title}`:"怀旧民谣吉他口琴与白杨树叶沙沙声"),D&&(D.textContent=g?"演奏":"音乐"),I&&(I.textContent=g?"⏸ 暂停":"▶ 播放"),H&&(H.textContent=k.title),K&&(K.textContent=k.subtitle),N&&(N.checked=p),G&&(G.checked=m)}return A&&L&&(A.onclick=k=>{k.stopPropagation();let pe=!L.classList.contains("open");if(L.classList.toggle("open",pe),!g&&pe){Ie();let ue=Hi[y].title.split(" · ")[0];i&&i(`🎵 已开启《${ue}》民谣吉他口琴与白杨树叶沙沙声`)}}),W&&L&&(W.onclick=()=>L.classList.remove("open")),document.addEventListener("click",k=>{!L||!L.classList.contains("open")||L.contains(k.target)||A&&A.contains(k.target)||L.classList.remove("open")}),I&&(I.onclick=()=>{g?(we(),i&&i("已暂停怀旧口琴与风声")):(Ie(),i&&i(`🎵 正在演奏：${Hi[y].title}`))}),U&&(U.onclick=()=>Ae(-1)),$&&($.onclick=()=>Ae(1)),N&&(N.onchange=k=>{p=k.target.checked,Ye()}),G&&(G.onchange=k=>{m=k.target.checked,Ye()}),Y&&(Y.value=String(Math.round(M*100)),Y.oninput=k=>{M=Number(k.target.value)/100,M>.01&&!p&&(p=!0,N&&(N.checked=!0)),Ye()}),J&&(J.value=String(Math.round(E*100)),J.oninput=k=>{E=Number(k.target.value)/100,E>.01&&!m&&(m=!0,G&&(G.checked=!0)),Ye()}),_e(),{startPlayback:Ie,stopPlayback:we,setSeason:se,isPlaying:()=>g}}var yM,Hi,em=ki(()=>{yM={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Hi=[{id:"laoyuan_folk",title:"老院记事 · 民谣吉他与口琴",subtitle:"原创温暖叙事指弹木吉他 · 复音口琴",bpm:76,guitarStyle:"folk_fingerpick",melody:[["R",4],["R",4],["R",4],["R",4],["D4",.5],["G4",1],["A4",.5],["B4",1.5],["A4",.5],["A4",1],["G4",.5],["F#4",.5],["D4",2],["E4",.5],["G4",1],["A4",.5],["B4",1],["D5",1],["B4",1.5],["A4",.5],["F#4",1.5],["R",.5],["E4",.5],["G4",1],["C5",1],["B4",.5],["A4",1],["G4",1.5],["A4",.5],["B4",1.5],["G4",.5],["A4",1],["B4",.5],["C5",.5],["B4",1],["A4",1],["A4",2.5],["R",1.5],["D4",.5],["G4",1],["B4",.5],["D5",1.5],["B4",.5],["A4",1.5],["B4",.5],["A4",1],["F#4",1],["G4",.5],["B4",1],["D5",.5],["E5",1.5],["D5",.5],["B4",1],["A4",1],["F#4",1.5],["R",.5],["G4",.5],["C5",1],["E5",.5],["D5",1],["C5",1],["B4",1],["A4",1],["G4",.5],["A4",1.5],["G4",3],["R",1],["R",2],["G4",.5],["A4",.5],["B4",1],["C5",1.5],["D5",.5],["E5",1.5],["D5",.5],["D5",1],["B4",.5],["A4",.5],["A4",2],["B4",1.5],["D5",.5],["F#5",1.5],["E5",.5],["D5",1],["B4",1],["G4",1.5],["R",.5],["A4",.5],["C5",1],["E5",.5],["D5",1],["C5",1],["B4",1],["A4",.5],["G4",.5],["A4",2],["B4",1.5],["A4",.5],["G4",2],["R",2],["B4",.5],["C5",.5],["D5",1],["E5",1.5],["D5",.5],["C5",1],["E5",1],["D5",1.5],["C5",.5],["A4",2],["B4",1],["D5",1],["E5",1],["D5",1],["B4",2.5],["G4",.5],["A4",1],["C5",1],["B4",.5],["A4",.5],["G4",1],["E4",1],["F#4",1],["G4",.5],["A4",1.5],["B4",1],["G4",3.5],["R",.5],["R",4],["E4",1],["G4",1],["B4",2],["A4",2],["F#4",2],["G4",3],["R",1]],chords:[[["G2","D3","G3","B3"],4],[["F#2","D3","A3","D4"],4],[["E2","B2","G3","D4"],4],[["B2","F#3","A3","D4"],4],[["G2","D3","G3","B3"],4],[["F#2","D3","A3","D4"],4],[["E2","B2","G3","D4"],4],[["B2","F#3","A3","D4"],4],[["C3","G3","C4","E4"],4],[["B2","G3","B3","D4"],4],[["A2","E3","G3","C4"],4],[["D3","A3","C4","F#4"],4],[["G2","D3","G3","B3"],4],[["F#2","D3","A3","D4"],4],[["E2","B2","G3","D4"],4],[["B2","F#3","A3","D4"],4],[["C3","G3","C4","E4"],4],[["D3","A3","D4","F#4"],4],[["G2","D3","G3","B3"],4],[["G2","D3","F3","B3"],4],[["C3","G3","C4","E4"],4],[["D3","A3","D4","F#4"],4],[["B2","F#3","A3","D4"],4],[["E2","B2","G3","D4"],4],[["A2","E3","G3","C4"],4],[["D3","A3","C4","F#4"],4],[["G2","D3","G3","B3"],4],[["G2","D3","F3","B3"],4],[["C3","G3","C4","E4"],4],[["D3","A3","D4","F#4"],4],[["B2","F#3","A3","D4"],4],[["E2","B2","G3","D4"],4],[["A2","E3","G3","C4"],4],[["D3","A3","C4","F#4"],4],[["G2","D3","G3","B3"],4],[["G2","D3","G3","B3"],4],[["C3","G3","B3","E4"],4],[["D3","A3","C4","F#4"],4],[["G2","D3","G3","B3"],4]]},{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var ib=km(()=>{Ho();bp();wu();Eu();jp();em();Au();var Hu="hhht_machine_tool_2004_v30",MM=document.getElementById("canvasWrap"),zn=new Wr;zn.background=new nt(15722712);zn.fog=new Vr(15722712,72e-5);var Pt=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);Pt.position.set(295,290,325);var Yu=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),qt;try{qt=new Lo({antialias:!Yu,powerPreference:"high-performance"})}catch{qt=new Lo({antialias:!1})}qt.setSize(window.innerWidth,window.innerHeight);qt.setPixelRatio(Math.min(window.devicePixelRatio||1,Yu?1.5:2));qt.shadowMap.enabled=!0;qt.shadowMap.type=fl;qt.toneMapping=Mo;qt.toneMappingExposure=1.06;MM.appendChild(qt.domElement);var Bt=new ac(Pt,qt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.07;Bt.maxPolarAngle=Math.PI/2-.04;Bt.minDistance=16;Bt.maxDistance=880;Bt.screenSpacePanning=!1;Bt.zoomToCursor=!0;Bt.mouseButtons={LEFT:Kn.PAN,MIDDLE:Kn.ROTATE,RIGHT:null};Bt.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};Bt.rotateSpeed=.78;Bt.panSpeed=.95;Bt.target.set(0,0,10);var mc=new uo(16775659,10195070,.92);zn.add(mc);var Ln=new mo(16773590,1.45);Ln.position.set(220,310,190);Ln.castShadow=!0;var tm=Yu?1024:2048;Ln.shadow.mapSize.set(tm,tm);Ln.shadow.camera.near=40;Ln.shadow.camera.far=1100;var Tc=360;Ln.shadow.camera.left=-Tc;Ln.shadow.camera.right=Tc;Ln.shadow.camera.top=Tc;Ln.shadow.camera.bottom=-Tc;Ln.shadow.bias=-45e-5;zn.add(Ln);var xi=null,rt=null,Gt="orbit",Rc="summer",Go=.52,gc=!1,gm=!0,Nu=!0,xm=null,ko=null,$t=new Oe,Qi=new Oe,bs=new Oe,ct=new Oe,Bu=new Oe;zn.add($t,Qi,bs,ct,Bu);var xc=[],Ni={homes:[],props:[]},pn=null,Uu=null,ns=null,Kt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},yc=new Map,dc=[],Oo=[],gt={players:[],ball:null,ballPos:new F,ballTarget:new F,ballStart:new F,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Fu=[],wr=[],Ou=[],ku=[],Mr={jumpRope:null,rubberBand:null,hideSeek:null},ws={fireworks:null,marbles:null,chickenFights:[]},ni={barsPlayers:[],ringsPlayer:null,spectators:[]},Gn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},Gu=[],Ec="admin_panqiang",zu="hhht_my_roamer_v1",nm=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],xt={agents:[],stops:[],followedId:null};function is(){try{let i=localStorage.getItem(zu);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function zo(i){try{i?localStorage.setItem(zu,JSON.stringify(i)):localStorage.removeItem(zu)}catch{}}function vs(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var be={mesh:null,pos:new F(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},nn=null;function bM(i){for(;$t.children.length;)$t.remove($t.children[0]);let e=i.meta.worldSize||600,t=new Lt(e*4,e*4),n=new B({color:15196105}),s=new T(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,$t.add(s),Uu=s;let r=new T(new ee(e+12,8,e+12),new B({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,$t.add(r);let a=new T(new Lt(e,e),new B({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},$t.add(a),pn=new T(new Lt(e,e),new B({color:16777215,transparent:!0,opacity:Go,depthWrite:!1})),pn.rotation.x=-Math.PI/2,pn.position.y=.04,pn.receiveShadow=!0,pn.visible=!1,pn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},$t.add(pn);let o=new B({color:12367528,transparent:!0,opacity:.72}),l=new B({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let x=ke(E.u1,E.v1,e),b=ke(E.u2,E.v2,e),v=b.x-x.x,_=b.z-x.z,w=Math.hypot(v,_),P=new T(new Lt(E.width||10,w),E.style==="avenue"?o:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(v,_),P.position.set((x.x+b.x)/2,.09,(x.z+b.z)/2),P.receiveShadow=!0,$t.add(P)});let c=Ap(),h=Cp(),d=Pp();(i.zones||[]).forEach(E=>{let x=((E.u1+E.u2)/2-.5)*e,b=((E.v1+E.v2)/2-.5)*e,v=Math.abs(E.u2-E.u1)*e,_=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let w=new T(new Lt(v,_),new B({map:c,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,b),w.receiveShadow=!0,$t.add(w)}else if(E.type==="basketball_courts"){let w=new T(new Lt(v,_),new B({map:h,transparent:!0,opacity:.94}));w.rotation.x=-Math.PI/2,w.position.set(x,.15,b),w.receiveShadow=!0,$t.add(w)}else if(E.type==="coal_yard"){let w=new T(new Lt(v,_),new B({map:d,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,b),w.receiveShadow=!0,$t.add(w)}else if(E.type==="plaza"){let w=new T(new Lt(v,_),new B({color:14274487,transparent:!0,opacity:.8}));w.rotation.x=-Math.PI/2,w.position.set(x,.12,b),w.receiveShadow=!0,$t.add(w)}else if(E.type==="triangle_garden"){let w=new En;w.moveTo(-v/2,-_/2),w.lineTo(v/2,-_/2),w.lineTo(v/2,_/2),w.closePath();let P=new On(w,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let A=new B({color:6786902});Kt.foliageMaterials.push(A);let D=new T(P,A);D.position.set(x,.55,b),D.receiveShadow=!0,$t.add(D)}});let u=wp(),f=new B({color:9585461}),g=new B({color:8614760}),y=3,p=(E,x,b,v)=>{let _=ke(E,x,e),w=ke(b,v,e),P=w.x-_.x,A=w.z-_.z,D=Math.hypot(P,A);if(D<1)return;let L=u.clone();L.needsUpdate=!0,L.repeat.set(Math.max(1,Math.round(D/8)),1);let W=new B({map:L}),I=new T(new ee(.65,y,D),[W,W,g,f,f,f]);I.position.set((_.x+w.x)/2,y/2,(_.z+w.z)/2),I.rotation.y=Math.atan2(P,A),I.castShadow=!0,I.receiveShadow=!0,$t.add(I);let U=Math.max(2,Math.floor(D/12)+1),$=new ee(.95,y+.18,.95);for(let H=0;H<U;H++){let K=H/(U-1),N=new T($,f);N.position.set(_.x+P*K,(y+.18)/2,_.z+A*K),N.castShadow=!0,$t.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,x,b,v,_=2.2)=>{let w=ke(E,x,e),P=ke(b,v,e),A=P.x-w.x,D=P.z-w.z,L=Math.hypot(A,D);if(L<.8)return;let W=u.clone();W.needsUpdate=!0,W.repeat.set(Math.max(1,Math.round(L/7)),1);let I=new B({map:W}),U=new T(new ee(.45,_,L),[I,I,g,f,f,f]);U.position.set((w.x+P.x)/2,_/2,(w.z+P.z)/2),U.rotation.y=Math.atan2(A,D),U.castShadow=!0,U.receiveShadow=!0,$t.add(U);let $=Math.max(2,Math.floor(L/10)+1),H=new ee(.68,_+.14,.68);for(let K=0;K<$;K++){let N=K/($-1),G=new T(H,f);G.position.set(w.x+A*N,(_+.14)/2,w.z+D*N),G.castShadow=!0,$t.add(G)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,x,b,v)=>{let _=ke(E,x,e),w=ke(b,v,e),P=w.x-_.x,A=w.z-_.z,D=Math.hypot(P,A);if(D<1)return;let L=new Oe;L.position.set(_.x,0,_.z),L.rotation.y=Math.atan2(P,A);let W=new B({color:12367272}),I=new B({color:10260096}),U=new B({color:12108490}),$=new T(new ee(.42,.55,D),W);$.position.set(0,.275,D/2),$.castShadow=!0,$.receiveShadow=!0,L.add($),[.72,1.92,2.28].forEach(X=>{let re=new T(new ee(.09,.08,D),U);re.position.set(0,X,D/2),re.castShadow=!0,L.add(re)});let H=Math.max(2,Math.round(D/5)),K=new ee(.56,2.55,.56),N=new ee(.68,.14,.68);for(let X=0;X<=H;X++){let re=D*X/H,he=new T(K,I);he.position.set(0,1.275,re),he.castShadow=!0;let ge=new T(N,W);ge.position.set(0,2.6,re),L.add(he,ge)}let G=.42,Y=new me(.028,.028,1.9,5),J=new jt(.048,.16,4),oe=new Mn(.14,.024,5,10);for(let X=.35;X<D-.3;X+=G){let re=X%(D/H);if(re<.34||re>D/H-.34)continue;let he=new T(Y,U);he.position.set(0,1.5,X),he.castShadow=!0;let ge=new T(J,U);if(ge.position.set(0,2.5,X),L.add(he,ge),Math.round(X/G)%2===0){let xe=new T(oe,U);xe.rotation.y=Math.PI/2,xe.position.set(0,2.1,X),L.add(xe)}}$t.add(L)})(.866,.339,.965,.339)}function vM(i=null){for(;Qi.children.length;)Qi.remove(Qi.children[0]);yc.clear(),Kt.litMaterials.length=0,Kt.foliageMaterials.length=0,Kt.snowMeshes.length=0,Kt.billboards.length=0,Kt.flags.length=0,Kt.smokeEmitters.length=0,Kt.lampCones.length=0;let e=rt.meta.worldSize||600;(rt.buildings||[]).forEach(t=>{let n=Np(t,e,Kt);Qi.add(n),yc.set(t.id,n)}),(rt.props||[]).forEach(t=>{let n=Bp(t,e,Kt);Qi.add(n)}),Kt.billboards.forEach(t=>{t.visible=Nu}),Zu(Rc,!0),i&&yc.has(i)?Wo(i):si(),Cc(),Dc(),Ac(),Ju()}function wM(){for(;ct.children.length;)ct.remove(ct.children[0]);Oo.length=0;let i=rt.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let a=e[r%e.length],o=ke(a.u1,a.v1,i),l=ke(a.u2,a.v2,i),c=Bo(!0);ct.add(c),Oo.push({mesh:c,points:[o,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[ke(.44,.1,i),ke(.438,.322,i),ke(.436,.468,i),ke(.434,.486,i),ke(.362,.486,i),ke(.355,.54,i),ke(.355,.84,i)],[ke(.69,.322,i),ke(.44,.322,i),ke(.436,.468,i),ke(.442,.505,i),ke(.442,.562,i),ke(.655,.562,i)],[ke(.18,.322,i),ke(.436,.322,i),ke(.436,.468,i),ke(.432,.486,i),ke(.358,.486,i),ke(.354,.562,i),ke(.18,.562,i)]];for(let r=0;r<14;r++){let a=t[r%t.length],o=Bo(!0);ct.add(o);let l=[],c=0;for(let d=0;d<a.length-1;d++){let u=Math.hypot(a[d+1].x-a[d].x,a[d+1].z-a[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;Oo.push({mesh:o,points:a,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let a=ke(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),o=ke(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Bo(!1);ct.add(l),Oo.push({mesh:l,points:[a,o],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}SM(i),RM(i),CM(i),IM(i),DM(i),NM(i),UM(i),OM(i),WM(i),be.mesh=Bo(!1);let s=new T(new me(.32,.36,.2,10),new B({color:13191477}));s.position.y=2.18,be.mesh.add(s),be.mesh.scale.setScalar(1.3),be.mesh.position.copy(be.pos),be.mesh.visible=!1,zn.add(be.mesh)}function SM(i){gt.players=[];let e=ke(.794,.398,i),t=ke(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,a=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:a};let o=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=Up(d,!!f.keeper),p=n+f.rx*r,m=s+f.rz*a;y.position.set(p,0,m),ct.add(y),gt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:p,homeZ:m,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",o),c("blue",l);let h=Fp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function TM(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));gt.ballTarget.set(u,.42,f);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,a=null,o=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<o&&(o=c,a=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===a?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function RM(i){Fu.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let a=ke(s.u1,s.v1,i),o=ke(s.u2,s.v2,i),l=(a.x+o.x)/2,c=(a.z+o.z)/2,h=o.x-a.x,d=o.z-a.z,u=[],f=(y,p,m,M)=>{p.forEach((E,x)=>{let b=Op(m,M,s.scale),v=l+E.rx*h,_=c+E.rz*d;b.position.set(v,0,_),ct.add(b),u.push({mesh:b,team:y,roleIdx:x,rx:E.rx,rz:E.rz,speed:4.8+x%3*.7,phase:r*1.7+y*2.1+x*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=kp();g.position.set(l,1.2,c),ct.add(g),Fu.push({bounds:{minX:a.x,maxX:o.x,minZ:a.z,maxZ:o.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new F(l,3.25,a.z+.6),hoopSouth:new F(l,3.25,o.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new F(l,1.2,c),flightEnd:new F(l,1.2,c),nextCarrierIdx:0})})}function AM(i,e){for(let t of Fu){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((a,o)=>{let l=a.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=a.rx*n.cw*(l?.95:.72),d=Math.abs(a.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+a.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+a.phase)*1.15;o===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+a.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-a.mesh.position.x,y=f-a.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,a.speed*i);a.mesh.position.x+=g/p*m,a.mesh.position.z+=y/p*m,a.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+a.phase)*.45;a.mesh.userData.legL.rotation.x=M,a.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;a.mesh.rotation.y=Math.atan2(n.cx-a.mesh.position.x,m-a.mesh.position.z),a.mesh.userData.legL.rotation.x=0,a.mesh.userData.legR.rotation.x=0}if(o===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)a.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,a.mesh.userData.armL.rotation.x=-2.4,a.mesh.userData.armR.rotation.x=-2.4;else{a.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+a.phase)*.25;a.mesh.userData.armL.rotation.x=m,a.mesh.userData.armR.rotation.x=o===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let a=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,o=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+o*.65,.36+a,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function CM(i){wr.length=0,Ou.length=0,ku.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,o])=>{let l=ke(a,o,i);return new F(l.x,0,l.z)}),n=new sr(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,o)=>{let l=Gp(a.color);ct.add(l),l.userData.litMaterials&&Ou.push(...l.userData.litMaterials),l.userData.headlightCones&&ku.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),wr.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:o*2.1})})}function PM(i,e){if(!wr.length)return;let t=.62;for(let n of wr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let o=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=o;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function IM(i){let e=ke(.347,.236,i),t=Xt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Xt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Xt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],a=new B({color:16246468}),o=16;for(let E=0;E<o;E++){let x=new T(new me(.045,.045,1,6),a);ct.add(x),r.push(x)}ct.add(t,n,s),Mr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=ke(.347,.194,i),c=Xt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Xt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=Xt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new B({color:16018565}),new B({color:16240455})].map(E=>{let x=new T(new me(.032,.032,1,6),E),b=new T(new me(.032,.032,1,6),E);return ct.add(x,b),{segA:x,segB:b}});ct.add(c,h,d),Mr.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=ke(.3522,.157,i),y=Xt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let p=[ke(.3522,.157,i),ke(.347,.156,i),ke(.3465,.146,i),ke(.347,.162,i),ke(.3465,.171,i),ke(.35,.168,i),ke(.348,.157,i),ke(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,x)=>{let b=ke(E.u,E.v,i),v=Xt(E);return v.position.set(b.x,0,b.z),v.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(v),{mesh:v,baseX:b.x,baseZ:b.z,peekDirX:E.peekDirX,phase:x*1.9}});Mr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function Pu(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let o=new F(n/a,s/a,r/a);i.quaternion.setFromUnitVectors(new F(0,1,0),o)}function LM(i,e){let t=Mr.jumpRope;if(t){let r=e*5,a=Math.sin(r),o=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+o*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+o*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,d=o*.26,u=t.ropeSegs.length,f=[];for(let p=0;p<=u;p++){let m=p/u,M=Math.sin(m*Math.PI),E=l+d+o*1.48*M,x=Math.max(.08,h+.35*M+a*1.38*M),b=c-2.15+4.3*m;f.push(new F(E,x,b))}for(let p=0;p<u;p++)Pu(t.ropeSegs[p],f[p],f[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Mr.rubberBand;if(n){let r=e*4.4,a=Math.abs(Math.sin(r)),o=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+o*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-a)*.12;[-.24,.24].forEach((u,f)=>{let g=new F(l+u,h,c-2.28),y=new F(l+u,h,c+2.28),p=f===0&&o<0||f===1&&o>=0?d:0,m=new F(l+u+o*.08,h-p,n.jumper.position.z);Pu(n.bands[f].segA,g,m),Pu(n.bands[f].segB,m,y)})}let s=Mr.hideSeek;if(s){let r=e%14,a=r<5,o=s.seeker;if(a)o.position.set(s.countSpot.x,0,s.countSpot.z),o.rotation.y=Math.PI*.5,o.userData.root.position.y=0,o.userData.armL.rotation.x=-2.25,o.userData.armR.rotation.x=-2.25,o.userData.armL.rotation.z=-.35,o.userData.armR.rotation.z=.35,o.userData.legL.rotation.x=0,o.userData.legR.rotation.x=0,o.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],p=g.x+(y.x-g.x)*f,m=g.z+(y.z-g.z)*f;o.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(o.rotation.y=Math.atan2(M,E));let x=Math.sin(e*11);o.userData.root.position.y=Math.abs(x)*.12,o.userData.legL.rotation.x=x*.65,o.userData.legR.rotation.x=-x*.65,o.userData.armL.rotation.x=-x*.55,o.userData.armR.rotation.x=x*.55,o.userData.armL.rotation.z=.12,o.userData.armR.rotation.z=-.12,o.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(o.position.x-l.baseX,o.position.z-l.baseZ),h=!a&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function DM(i){let e=ke(.691,.232,i),t=new B({color:14232610}),n=new B({color:16042056}),s=new B({color:3811876}),r=new F(e.x-1.35,0,e.z+.55),a=new T(new me(.16,.2,.56,10),t);a.position.set(r.x,.28,r.z);let o=new T(new me(.175,.175,.12,10),n);o.position.set(r.x,.36,r.z),ct.add(a,o);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let G=new T(new at(.095,6,6),new Ft({color:c[N%c.length]}));ct.add(G),l.push({mesh:G,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new F(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let G=new T(new me(.055,.055,.26,6),t);G.rotation.z=Math.PI/2,G.rotation.y=N%2===0?.55:-.55,G.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),ct.add(G)}for(let N=0;N<20;N++){let G=N*2.399%(Math.PI*2),Y=.4+N*37%10*.16,J=new T(new ee(.14,.02,.09),N%4===0?n:t);J.position.set(h.x+Math.cos(G)*Y,.02,h.z+Math.sin(G)*Y),J.rotation.y=G,ct.add(J)}let d=new T(new at(.45,8,8),new Ft({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new T(new dn(.65,1),new B({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(d,u);let f=new F(e.x,0,e.z-.35),g=new T(new me(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),ct.add(g);let y=new T(new me(.1,.13,.52,8),new Ft({color:16769126})),p=new T(new jt(.18,1.35,8),new Ft({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),ct.add(y);let m=new T(new at(.75,10,10),new Ft({color:16770170,transparent:!0,opacity:.95}));m.position.set(f.x,.45,f.z),ct.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],x=24;for(let N=0;N<x;N++){let G=Math.acos(1-2*(N+.5)/x),Y=Math.PI*(1+Math.sqrt(5))*N,J=Math.sin(G)*Math.cos(Y),oe=Math.cos(G),X=Math.sin(G)*Math.sin(Y),re=new Ft({color:E[N%E.length],transparent:!0,opacity:1}),he=new T(new at(.24,7,7),re);ct.add(he),M.push({mesh:he,dir:new F(J,oe,X),speed:4.8+N%3*.9})}let b=Xt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(b);let _=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,G)=>{let Y=Xt({...N,scale:.98}),J=e.x+N.dx,oe=e.z+N.dz;return Y.position.set(J,0,oe),Y.rotation.y=Math.atan2(e.x-J,e.z-oe),ct.add(Y),{mesh:Y,phase:G*1.15}});ws.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:b,watchers:_};let w=ke(.691,.192,i),P=new B({color:9403490}),A=new B({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,G])=>{let Y=new T(new me(.24,.28,.04,12),A);Y.position.set(w.x+N,.02,w.z+G);let J=new T(new me(.16,.16,.05,10),P);J.position.set(w.x+N,.025,w.z+G),ct.add(Y,J)});let L=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],W=(N,G,Y)=>{let J=new T(new at(.115,10,10),new B({color:N,emissive:N,emissiveIntensity:.18}));return J.position.set(G,.115,Y),J.castShadow=!0,ct.add(J),J},I=W(L[0],w.x-.9,w.z),U=W(L[1],w.x+.15,w.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,G],Y)=>{W(L[(Y+2)%L.length],w.x+N,w.z+G)});let H=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,G)=>{let Y=Xt({...N,scale:.98}),J=1.55,oe=w.x+Math.cos(N.ang)*J,X=w.z+Math.sin(N.ang)*J;return Y.position.set(oe,0,X),Y.rotation.y=Math.atan2(w.x-oe,w.z-X),Y.userData.root.position.y=-.3,Y.userData.legL.rotation.x=-.78,Y.userData.legR.rotation.x=-.78,ct.add(Y),{mesh:Y,x:oe,z:X,phase:G*1.5}});ws.marbles={center:w,kids:H,shooterMarble:I,targetMarble:U},ws.chickenFights=[],[{center:ke(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:ke(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let G=Xt({...N.a,scale:1.02}),Y=Xt({...N.b,scale:1.02});G.rotation.y=0,Y.rotation.y=Math.PI,[G,Y].forEach(J=>{J.userData.legR.rotation.x=-1.32,J.userData.legR.rotation.z=-.45,J.userData.armL.rotation.x=-.95,J.userData.armR.rotation.x=-.95,J.userData.armL.rotation.z=-.22,J.userData.armR.rotation.z=.22}),ct.add(G,Y),ws.chickenFights.push({center:N.center,kidA:G,kidB:Y,phase:N.phase})})}function HM(i,e){let t=ws.fireworks;if(t){for(let E of t.fountainSparks){let x=(e*1.85+E.seed)%1,b=.56+Math.sin(x*Math.PI)*E.maxH,v=x*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*v,b,t.fountPos.z+Math.sin(E.ang+e*1.4)*v),E.mesh.scale.setScalar(Math.max(.15,(1-x)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let o=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(o<.9){let E=Math.min(1,o/.45);u.position.set(l+(h-l)*E,0,c+(d-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(o<1.55){let E=(o-.9)/.65;u.position.set(h+(l-h)*E,0,d+(c-d)*E),u.rotation.y=Math.PI;let x=Math.sin(e*18);u.userData.root.position.y=Math.abs(x)*.16,u.userData.legL.rotation.x=x*.78,u.userData.legR.rotation.x=-x*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=o>2.55?Math.max(0,Math.sin((o-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=o>=1.5&&o<1.9;if(t.etjGroundFlash.visible=f,f){let E=(o-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=o>=1.72&&o<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(o-1.72)/.8299999999999998,x=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+x*(y-.5),t.etjPos.z)}let p=o>=2.55&&o<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let x=(o-2.55)/1.7000000000000002,b=(1-Math.pow(1-x,2.2))*E.speed,v=x*x*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*b,y+E.dir.y*b-v,t.etjPos.z+E.dir.z*b),E.mesh.scale.setScalar(Math.max(.15,(1-x*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-x*x)}let m=o>=1.35&&o<2.65,M=o>=1.85&&o<4.15;for(let E of t.watchers){let x=E.mesh.userData;m?(x.armL.rotation.x=-2.35,x.armR.rotation.x=-2.35,x.armL.rotation.z=-.35,x.armR.rotation.z=.35):(x.armL.rotation.x=p?-2.7:-.25,x.armR.rotation.x=p?-2.7:-.25,x.armL.rotation.z=p?.45:.15,x.armR.rotation.z=p?-.45:-.15),x.headGroup.rotation.x=M?-.48:0;let b=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;x.root.position.y=b}}let n=ws.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,o=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(o.x-n.center.x)*.62,c=n.center.z+(o.z-n.center.z)*.62,h=n.center.x+(n.center.x-o.x)*.08,d=n.center.z+(n.center.z-o.z)*.08,u=n.center.x+(n.center.x-o.x)*.55,f=n.center.z+(n.center.z-o.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of ws.chickenFights){let r=(e+s.phase)%2.2,a=1.25,o=0,l=0;if(r<1.1){let c=r/1.1;a=1.25-c*.72,o=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,o=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;a=.53+c*.72,o=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=o,s.kidB.userData.root.position.y=o,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function NM(i){ni.barsPlayers=[],ni.ringsPlayer=null,ni.spectators=[];let e=rt&&rt.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=ke(t.u,t.v,i),a=2.26*(t.scale||1.12),o=Xt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;o.position.set(s.x,c,s.z),o.rotation.y=0,o.userData.armL.rotation.z=-.3,o.userData.armR.rotation.z=.3,ct.add(o),ni.barsPlayers.push({mesh:o,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Xt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),ni.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=ke(n.u,n.v,i),r=n.scale||1,a=s.x-2.4*r,o=s.z,l=1.92*r,c=Xt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(a,d,o),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),ni.barsPlayers.push({mesh:c,baseX:a,baseY:d,baseZ:o,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=Xt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(u,m,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),ni.ringsPlayer={mesh:y,baseX:u,baseY:m,baseZ:f};let M=Xt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,f+2.35),M.rotation.y=Math.PI,ct.add(M),ni.spectators.push({mesh:M,phase:2.1})}}function BM(i,e){for(let n of ni.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ni.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ni.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function UM(i){Gn.grannies=[],Gn.iceBuyerKid=null,Gn.coalTrikes=[],Gn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((o,l)=>{let c=Vp(o.variant),h=ke(o.u,o.v,i);c.position.set(h.x,0,h.z),c.rotation.y=o.rotY,ct.add(c),Gn.grannies.push({mesh:c,phase:l*1.6})});let t=Xt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=ke(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Gn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((o,l)=>{let c=ke(o.u1,o.v1,i),h=ke(o.u2,o.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=Wp(o.shirt);ct.add(u),Gn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:o.startT,dir:o.dir,lane:o.lane,speedMps:o.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((o,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?Xt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Xp({...c,scale:c.isElder?.94:1}),u=ke(o.u1,o.v1,i),f=ke(o.u2,o.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;ct.add(d),Gn.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:o.t,dir:o.dir,lane:o.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function FM(i,e){for(let t of Gn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Gn.iceBuyerKid){let t=Gn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Gn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of Gn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function OM(i){Gu.length=0;let e=(rt&&rt.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=ke(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,o)=>{let l=a.kind==="child"?Xt({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):zp({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let d=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,ct.add(l),Gu.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:d,phase:o*1.35})})}function kM(i,e){for(let t of Gu){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ii={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},GM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],zM=(()=>{let i={};return Object.keys(ii).forEach(e=>{i[e]=[]}),GM.forEach(([e,t])=>{let n=ii[e],s=ii[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function ym(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ii)){let a=Math.hypot(r.u-i,r.v-e);a<n&&(n=a,t=s)}return t}function VM(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ii).forEach(o=>{t[o]=1/0}),t[i]=0;;){let o=null,l=1/0;for(let c of Object.keys(ii))!s.has(c)&&t[c]<l&&(l=t[c],o=c);if(!o||o===e)break;s.add(o);for(let c of zM[o]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=o)}}let r=[],a=e;for(;a&&(r.push(a),a!==i);)a=n[a];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function _m(i){if(!rt)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(rt.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let a=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!a)return;let o=n[r.id]||ym(r.u,r.v),l=ii[o],c=ke(l.u,l.v,i),h=ke(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:a,nodeId:o,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let a=ii[r.nodeId];a&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:ke(a.u,a.v,i),lookPos:ke(r.lookU,r.lookV,i)})}),e}function Mc(i){let e=[...xt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Em(i){return xt.agents.find(e=>e.id===i)||null}function Ac(){if(!rt||!xt.agents.length)return;let i=rt.meta.worldSize||600;xt.stops=_m(i),xt.agents.forEach(e=>{if(e.targetStop){let t=xt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}Mc(e),Sr(e)}),Rs()}function $u(i){if(!i||!xt.stops.length)return;i.queue.length||Mc(i);let e=i.queue.shift();i.queue.length||Mc(i),i.nextPreviewStop=i.queue[0]||null;let t=rt.meta.worldSize||600,n=lc(i.pos.x,i.pos.z,t),s=i.currentNodeId||ym(n.u,n.v),r=VM(s,e.nodeId),a=[];r.forEach((o,l)=>{let c=ii[o];if(!c)return;let h=ke(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:o})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Sr(i),xt.followedId===i.id&&Rs()}function Sr(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=vs(i.name),s=vs(e),r=xt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">⭐ 管理员</span><span>${n} · ${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Rs(){xt.agents.forEach(Sr);let i=document.getElementById("roamerHud");if(!i)return;let e=xt.followedId?Em(xt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=vs(e.targetStop?e.targetStop.label:"大院街区"),n=vs(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`⭐ 管理员 · ${vs(e.name)}`:e.isMine?`✨ 我的小人 · ${vs(e.name)}`:`🚶 老街坊 · ${vs(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,o=is()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=xt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${xt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${o}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),d=document.getElementById("btnRoamerOpenMine"),u=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{$u(e)}),h&&(h.onclick=()=>{let f=xt.agents.findIndex(y=>y.id===e.id),g=xt.agents[(f+1)%xt.agents.length];g&&As(g.id)}),d&&(d.onclick=()=>{Vu()}),u&&(u.onclick=()=>{Tr()})}function As(i=Ec){let e=Em(i)||xt.agents[0];if(!e||!e.mesh)return;Gt!=="orbit"&&Ps("orbit"),si(),xt.followedId=e.id,Lc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;Ui([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Rs();let n=e.isAdmin?`管理员 · ${e.name}`:e.name;kt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Tr(i=!1){xt.followedId&&(xt.followedId=null,(wc==="lm_roamer"||wc==="lm_my_roamer")&&Lc(""),Rs(),i||kt("已退出跟拍，大家会继续在大院里自由溜达"))}function Mm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:a}){let o=vu(n?"admin":t);ct.add(o);let l=ii[r]||ii.ew_7,c=ke(l.u,l.v,a),h=new F(c.x,0,c.z);o.position.copy(h);let d=document.createElement("button");d.className="roamer-pin",d.title=n?"点击跟着管理员「潘强」逛大院":`点击跟着「${e}」逛大院`,d.onclick=f=>{f.stopPropagation(),As(i)},document.body.appendChild(d);let u={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:o,pinEl:d,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(Mc(u),n){let f=u.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(f>0){let[g]=u.queue.splice(f,1);u.queue.unshift(g)}}return $u(u),u}function bm(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function WM(i){xt.agents.forEach(bm),xt.agents=[],xt.stops=_m(i);let e=Mm({id:Ec,name:"潘强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});xt.agents.push(e),Ni&&Array.isArray(Ni.roamers)&&vm(Ni.roamers)}function vm(i=[]){if(!rt)return;let e=rt.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(o=>o&&!o.hidden).slice(0,20),n=is();n&&!t.some(o=>o.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(zo(null),n=null));let s=n?n.id:null,r=new Set(t.map(o=>o.id)),a=[];xt.agents.forEach(o=>{o.isAdmin||r.has(o.id)?a.push(o):(xt.followedId===o.id&&(xt.followedId=null),bm(o))}),xt.agents=a,t.forEach((o,l)=>{let c=!!(s&&o.id===s);c&&n&&(n.name!==o.name||n.style!==o.style)&&zo({...n,name:o.name,style:o.style});let h=xt.agents.find(d=>d.id===o.id);if(h){if(h.name=o.name,h.isMine=c,h.style!==o.style){h.style=o.style;let d=h.pos.clone(),u=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let f=vu(o.style);f.position.copy(d),f.rotation.y=u,ct.add(f),h.mesh=f}Sr(h)}else{let d=nm[l%nm.length],u=Mm({id:o.id,name:o.name,style:o.style,isAdmin:!1,isMine:c,spawnNodeId:d,W:e});xt.agents.push(u)}}),Dc(),Rs(),Ju()}function XM(i,e){let t=(n,s,r)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,r)};for(let n of xt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,a=n.pos.x,o=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Sr(n),xt.followedId===n.id&&Rs();else{let h=c.x-n.pos.x,d=c.z-n.pos.z,u=Math.hypot(h,d),f=n.speed*i;if(u<=f+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Sr(n),xt.followedId===n.id&&Rs());else{n.pos.x+=h/u*f,n.pos.z+=d/u*f;let y=Math.atan2(h,d);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&$u(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(xt.followedId===n.id&&Gt==="orbit"){let c=n.pos.x-a,h=n.pos.z-o;nn?(nn.endPos.x+=c,nn.endPos.z+=h,nn.endLook.x+=c,nn.endLook.z+=h):(Pt.position.x+=c,Pt.position.z+=h,Bt.target.x+=c,Bt.target.z+=h)}}}var Bi=document.getElementById("roamerLoginOverlay"),im=document.getElementById("closeRoamerModalBtn"),fc=document.getElementById("roamerModalTitle"),pc=document.getElementById("roamerModalSub"),pi=document.getElementById("roamerNameInput"),bc=document.getElementById("roamerStyleGrid"),es=document.getElementById("btnRoamerSave"),yr=document.getElementById("btnRoamerFollowMine"),ts=document.getElementById("btnRoamerLeave"),_c=["blue","red","orange","purple","khaki","green"],Rr="blue",br=!1;function wm(){bc&&(bc.innerHTML=_c.map(i=>{let e=Es[i];return`
      <button type="button" class="roamer-style-chip ${i===Rr?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Vu(){if(!Bi)return;let i=is();if(i)fc&&(fc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),pc&&(pc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),pi&&(pi.value=i.name||""),Rr=_c.includes(i.style)?i.style:"blue",es&&(es.textContent="💾 保存修改"),yr&&(yr.style.display="inline-flex"),ts&&(ts.style.display="inline-flex");else{if(fc&&(fc.textContent="🚶 报到入园 · 起个名字去溜达"),pc&&(pc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),pi){let e=document.getElementById("ugcHomeName");pi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Rr=_c[Math.floor(Math.random()*_c.length)],es&&(es.textContent="🚶 登录并出发溜达"),yr&&(yr.style.display="none"),ts&&(ts.style.display="none")}wm(),Bi.classList.add("open"),setTimeout(()=>{pi&&pi.focus()},60)}function Cs(){Bi&&Bi.classList.remove("open")}bc&&bc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Rr=e.getAttribute("data-rstyle"),wm())});im&&(im.onclick=Cs);Bi&&Bi.addEventListener("click",i=>{i.target===Bi&&Cs()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Bi&&Bi.classList.contains("open")&&Cs()});yr&&(yr.onclick=()=>{let i=is();Cs(),i&&As(i.id)});es&&(es.onclick=async()=>{if(br)return;let i=pi?pi.value.trim():"";if(i.length<1||i.length>12){kt("请给自己起个名字（1~12个字）"),pi&&pi.focus();return}let e=is();br=!0,es.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Rr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");zo({...e,name:n.item.name,style:n.item.style}),await sn.reload(!0),Cs(),As(e.id),kt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Rr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");zo({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await sn.reload(!0),Cs(),As(n.item.id),kt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){kt(`操作失败：${t.message}`)}finally{br=!1,es.disabled=!1}});ts&&(ts.onclick=async()=>{let i=is();if(!(!i||br)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){br=!0,ts.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}zo(null),xt.followedId===i.id&&Tr(!0),await sn.reload(!0),Cs(),kt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){kt(`退出失败：${e.message}`)}finally{br=!1,ts.disabled=!1}}});function qM(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Wt;t.setAttribute("position",new ln(e,3));let n=new nr({color:16777215,size:2.3,transparent:!0,opacity:.85});ns=new Yr(t,n),ns.visible=!1,zn.add(ns)}function Zu(i,e=!1){Rc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;zn.background.setHex(n.sky),zn.fog.color.setHex(n.sky),zn.fog.density=n.fogDensity,Ln.color.setHex(n.sunColor),Ln.intensity=n.sunInt,Ln.position.set(...n.sunPos),mc.color.setHex(n.hemiSky),mc.groundColor.setHex(n.hemiGround),mc.intensity=n.hemiInt,Uu&&Uu.material.color.setHex(n.snow?15199730:15196105),Kt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Kt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),Ou.forEach(r=>{r.emissiveIntensity=n.emissive}),ku.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Kt.foliageMaterials.forEach((r,a)=>{n.foliageMode==="autumn"?r.color.setHex(s[a%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Kt.snowMeshes.forEach(r=>{r.visible=n.snow}),ns&&(ns.visible=n.snow),um&&um.setSeason(i),e||kt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var Vo=document.getElementById("pinLayer"),Wu=[];function Cc(){if(Vo.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Wu.length=0,!rt)return;let i=rt.meta.worldSize||600;rt.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,n.onclick=a=>{a.stopPropagation(),Gt==="ugc"?sn.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(qo(e),Xu(e))},Vo.appendChild(n);let{x:s,z:r}=ke(e.u,e.v,i);Wu.push({el:n,pos:new F(s,(e.height||10)+5.5,r),building:e})})}function YM(i){for(Ni=i||{homes:[],props:[]};bs.children.length;)bs.remove(bs.children[0]);if(xc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),xc.length=0,!rt)return;let e=rt.meta.worldSize||600;(Ni.props||[]).forEach(t=>{if(t.hidden)return;let n=qp(t,e,Kt);bs.add(n)}),(Ni.homes||[]).forEach(t=>{if(t.hidden)return;let n=Yp(t,e);bs.add(n);let s=gr(t.avatar),r=document.createElement("button");r.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,r.onclick=c=>{c.stopPropagation(),sn.openHomeDetail(t);let{x:h,z:d}=ke(t.u,t.v,e);Ui([h+28,28,d+34],[h,(t.y||4)*.6,d])},Vo.appendChild(r);let{x:o,z:l}=ke(t.u,t.v,e);xc.push({el:r,pos:new F(o,(Number(t.y)||4.2)+2.6,l),item:t})}),vm(Ni.roamers||[]),Zu(Rc,!0),Ju()}function $M(){let i=window.innerWidth,e=window.innerHeight,t=new F;for(let n of xt.agents)if(!(!n.pinEl||!n.mesh))if(Gt!=="orbit"&&Gt!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(Pt),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!gm){Vo.style.display="none";return}Vo.style.display="block";for(let n of Wu){if(t.copy(n.pos).project(Pt),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of xc){if(t.copy(n.pos).project(Pt),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Xn=document.getElementById("memoryCard"),Ss=document.getElementById("photoLightbox"),ZM=document.getElementById("lightboxImg"),JM=document.getElementById("lightboxCaption"),fn=null,vn=[],mi=0;function Pc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),a=vn[mi]||vn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let o=vn.length>1;t.style.display=o?"block":"none",n.style.display=o?"block":"none",s.style.display=o?"inline-block":"none",s.textContent=`${mi+1} / ${vn.length}`,r.innerHTML="",r.style.display=o?"flex":"none",o&&vn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===mi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{mi=c,Pc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{vn.length<=1||(mi=(mi-1+vn.length)%vn.length,Pc())};document.getElementById("btnNextPhoto").onclick=()=>{vn.length<=1||(mi=(mi+1)%vn.length,Pc())};document.getElementById("memPhoto").onclick=()=>{let i=vn[mi];i&&(ZM.src=i.src,JM.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Ss.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Ss.classList.remove("open");Ss.addEventListener("click",i=>{i.target===Ss&&Ss.classList.remove("open")});function qo(i){fn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Xn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?vn=e.photos:e.photo?vn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:vn=[],mi=0,t&&(t.style.display=vn.length>0?"block":"none"),vn.length>0&&Pc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),r=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=r?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Xn.classList.add("open")}var sm=document.getElementById("btnMemAdminRename"),rm=document.getElementById("btnMemAdminDelPin");sm&&(sm.onclick=async()=>{if(!fn)return;let i=fn.pinLabel||fn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){kt("标签名称需为 1~20 字");return}await Pm(fn.id,t)&&qo(fn)});rm&&(rm.onclick=async()=>{if(!fn)return;if(!!(fn.showPin||fn.pinLabel)){if(!window.confirm(`确认删除地图上「${fn.pinLabel||fn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await Am(fn.id)&&(Xn.classList.remove("open"),si())}else await Cm(fn.id)&&qo(fn)});document.getElementById("closeMemoryBtn").onclick=()=>{Xn.classList.remove("open"),si()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ss.classList.contains("open")?Ss.classList.remove("open"):Xn.classList.contains("open")?Xn.classList.remove("open"):Gt==="ugc"&&Ps("orbit"),sn.closeDetail())});var om=document.getElementById("btnMarkHomeHere");om&&(om.onclick=()=>{let i=fn;Xn.classList.remove("open"),Ps("ugc"),i&&sn.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function si(){xm=null,ko&&(zn.remove(ko),ko=null)}function Wo(i){si(),xm=i;let e=yc.get(i);e&&(ko=new yo(e,14175285),zn.add(ko))}var xr=new go,Iu=new Re,vr={x:0,y:0,button:-1},gi=new Map,vc=!1,_r=0;function Sm(){Tr(!0),Gt==="walk"&&Ps("orbit"),si(),Lc("lm_all"),Ui([12,565,445],[12,0,-4]),kt("已显示全院全景")}qt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});qt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});qt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});qt.domElement.addEventListener("pointerdown",i=>{if(nn=null,vr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size>=2){vc=!0,be.dragging=!1;let e=Array.from(gi.values());_r=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else vc=!1,Gt==="walk"&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY);return}Gt==="walk"&&(i.button===0||i.button===1)&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY)});qt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&gi.has(i.pointerId)&&(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Gt==="walk"&&gi.size===2)){let e=Array.from(gi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(_r>0&&Math.abs(t-_r)>1.5){let n=_r/Math.max(10,t);be.firstPerson?be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov*n)):be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*n)),_r=t}return}if(Gt==="walk"&&be.dragging){let e=i.clientX-be.lastX,t=i.clientY-be.lastY;be.lastX=i.clientX,be.lastY=i.clientY,be.yaw-=e*.0055,be.pitch=Math.max(-.55,Math.min(.35,be.pitch-t*.0035))}});var Tm=i=>{i.pointerType==="touch"?(gi.delete(i.pointerId),gi.size<2&&(_r=0),gi.size===0&&(be.dragging=!1,setTimeout(()=>{vc=!1},120))):be.dragging=!1,i.button===2&&vr.button===2&&Math.hypot(i.clientX-vr.x,i.clientY-vr.y)<=8&&i.target===qt.domElement&&Sm()};window.addEventListener("pointerup",Tm);window.addEventListener("pointercancel",Tm);qt.domElement.addEventListener("click",i=>{if(i.button!==0||vc||Math.hypot(i.clientX-vr.x,i.clientY-vr.y)>9)return;let e=qt.domElement.getBoundingClientRect();if(Iu.x=(i.clientX-e.left)/e.width*2-1,Iu.y=-((i.clientY-e.top)/e.height)*2+1,xr.setFromCamera(Iu,Pt),Gt==="ugc"){if(sn.getActiveTab()==="home"){let a=xr.intersectObjects(Qi.children,!0);if(a.length>0){let o=a[0].object;for(;o&&!o.userData.kind;)o=o.parent;if(o&&o.userData.kind==="building"){let l=o.userData.item,c=a[0].point,{u:h,v:d}=lc(c.x,c.z,rt.meta.worldSize);Wo(l.id),sn.handleMapPick({u:h,v:d,y:(l.height||4)+.4,buildingName:l.name});return}}}let r=xr.intersectObjects($t.children,!0);if(r.length>0){let a=r[0].point,{u:o,v:l}=lc(a.x,a.z,rt.meta.worldSize);if(sn.handleMapPick({u:o,v:l,y:.4,buildingName:""}))return}return}let t=xr.intersectObjects(bs.children,!0);if(t.length>0){let s=t[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="ugc_home"){Xn.classList.remove("open"),sn.openHomeDetail(s.userData.item);return}if(s&&s.userData.kind==="ugc_prop"){Xn.classList.remove("open"),sn.openPropDetail(s.userData.item);return}}let n=xr.intersectObjects(Qi.children,!0);if(n.length>0){let s=n[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="building"){let r=s.userData.item;sn.closeDetail(),Wo(r.id),qo(r);return}}if(Gt==="orbit"&&(si(),sn.closeDetail()),Gt==="walk"){let s=xr.intersectObjects($t.children,!0);if(s.length>0){let r=s[0].point,a=rt.meta.worldSize/2-8;be.targetPoint=new F(Math.max(-a,Math.min(a,r.x)),0,Math.max(-a,Math.min(a,r.z)))}}});var KM=document.getElementById("walkHint");function Ps(i){if(i!=="orbit"&&Tr(!0),Gt=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),sn.show(i==="ugc"),KM.style.display=i==="walk"?"flex":"none",i==="walk")Bt.enabled=!1,Xn.classList.remove("open"),sn.closeDetail(),si(),be.mesh&&(be.mesh.visible=!be.firstPerson,be.mesh.position.copy(be.pos)),kt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Bt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Pt.fov-e)>.1&&(Pt.fov=e,Pt.updateProjectionMatrix()),be.targetPoint=null,be.mesh&&(be.mesh.visible=!1),i==="ugc"?(Xn.classList.remove("open"),sn.closeDetail(),kt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):si()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>Ps(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(be.firstPerson=!be.firstPerson,be.mesh&&Gt==="walk"&&(be.mesh.visible=!be.firstPerson),!be.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Pt.fov-i)>.1&&(Pt.fov=i,Pt.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=be.firstPerson?"切第三人称小人":"切第一人称视角"};function Ic(i){if(Gt==="walk")if(be.firstPerson)be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov+i*5));else{let e=i>0?1.22:.82;be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Ic(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Ic(1);qt.domElement.addEventListener("wheel",i=>{if(nn=null,Gt!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Ic(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!0,be.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!0,be.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!0,be.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!0,be.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!1)});function Ui(i,e){if(Gt==="walk"){be.pos.set(e[0],0,e[2]+18),be.targetPoint=null;return}nn={startPos:Pt.position.clone(),endPos:new F(...i),startLook:Bt.target.clone(),endLook:new F(...e),t:0}}function Xu(i,e=!0){if(!i)return;let{x:t,z:n}=ke(i.u,i.v,rt.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,r*.95+16)),o=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));Ui([t+o,l,n+a],[t,s*.42,n]),e&&Gt!=="walk"&&Wo(i.id)}var wc="lm_all";function Lc(i){wc=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Dc(){let i=document.getElementById("landmarkBar");if(!i||!rt)return;i.innerHTML="";let e=rt.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,a,o,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(wc===r?" active":""),d.dataset.lmId=r,d.title=o,d.innerHTML=`<span>${a}</span><span>${o}</span>`,d.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Tr(!0),Lc(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(rt.landmarks||[]).forEach((r,a)=>{let o=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(o=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",o,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(si(),wr.length>0)){let c=wr[0].mesh.position;Ui([c.x+30,22,c.z+34],[c.x,2.2,c.z]),kt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){Xu(l,!0);return}Ui(r.cam,r.look),Gt!=="walk"&&Wo(l.id);return}si(),Ui(r.cam,r.look)}),a===0){s("lm_roamer","🚶","跟着潘强溜达",!1,()=>{xt.followedId===Ec?Tr():As(Ec)},"is-roamer");let c=is(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let d=is();d?xt.followedId===d.id?Vu():As(d.id):Vu()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let a=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",o=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${r.id}`;s(l,"📌",o,!0,()=>{Xu(r,!0)})})}var Ts=document.getElementById("landmarkBar"),am=document.getElementById("lmScrollLeft"),lm=document.getElementById("lmScrollRight");am&&Ts&&(am.onclick=()=>{Ts.scrollBy({left:-260,behavior:"smooth"})});lm&&Ts&&(lm.onclick=()=>{Ts.scrollBy({left:260,behavior:"smooth"})});Ts&&Ts.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ts.scrollLeft+=i.deltaY*.9)},{passive:!1});var Sc=document.getElementById("toggleSat");function jM(){if(!pn||!pn.userData||pn.userData.satLoaded)return;pn.userData.satLoaded=!0;let e=new co().load(pn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=pt,e.anisotropy=4,pn.material.map=e,pn.material.needsUpdate=!0}function Rm(){let i=gc&&Go>.01;Sc&&(Sc.checked=i),pn&&(i&&jM(),pn.material.opacity=Go,pn.visible=i)}Sc&&Sc.addEventListener("change",i=>{gc=i.target.checked,gc&&Go<=.01&&(Go=.52),Rm(),kt(gc?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>Zu(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{gm=i.target.checked});var cm=document.getElementById("toggleBillboards");cm&&cm.addEventListener("change",i=>{Nu=i.target.checked,Kt.billboards.forEach(e=>{e.visible=Nu})});var hm=null;function kt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(hm),hm=setTimeout(()=>e.classList.remove("show"),2600)}function Ju(){if(!rt)return;let i=(Ni.homes||[]).filter(s=>!s.hidden).length,e=(Ni.props||[]).filter(s=>!s.hidden).length,t=xt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${rt.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function QM(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let r=new Map(t.buildings.map((a,o)=>[a.id,o]));return Object.entries(s).forEach(([a,o])=>{!o||typeof o!="object"||(r.has(a)?t.buildings[r.get(a)]=o:t.buildings.push(o))}),t}var sn=Jp({showToast:kt,onUgcChanged:i=>YM(i),onCloseMode:()=>Ps("orbit"),onOpenUgcMode:()=>Ps("ugc"),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=ke(i,e,rt.meta.worldSize||566);Ui([t+28,30,n+34],[t,3,n])}});async function Ku(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return kt("请先登录管理员后台后再操作"),!1;if(!rt||!xi)return!1;let e=new Map((xi.buildings||[]).map(o=>[o.id,o])),t=new Set((rt.buildings||[]).map(o=>o.id)),n={};(rt.buildings||[]).forEach(o=>{let l=e.get(o.id);(!l||JSON.stringify(o)!==JSON.stringify(l))&&(n[o.id]=o)});let s=(xi.buildings||[]).filter(o=>!t.has(o.id)).map(o=>o.id),r=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await r.json().catch(()=>({}));if(!r.ok||!a.ok)return kt(`云端同步失败：${a.error||r.status}`),!1;try{localStorage.setItem(Hu,JSON.stringify(rt))}catch{}return!0}function eb(){if(!rt)return[];let i=new Map((xi&&xi.buildings||[]).map(t=>[t.id,t])),e=[];return(rt.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),r=!!(n&&(n.showPin||n.pinLabel));!s&&!r||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function Am(i){if(!rt)return!1;let e=(rt.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await Ku()?(Cc(),Ac(),kt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function Cm(i){if(!rt)return!1;let e=(rt.buildings||[]).find(r=>r.id===i);if(!e)return!1;let t=(xi&&xi.buildings||[]).find(r=>r.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await Ku()?(Cc(),Ac(),kt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function Pm(i,e){if(!rt)return!1;let t=(rt.buildings||[]).find(r=>r.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await Ku()?(Cc(),Dc(),Ac(),kt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var xS=Kp({showToast:kt,onAdminDataChanged:()=>sn.reload(!0),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=ke(i,e,rt.meta.worldSize||566);Ui([t+28,30,n+34],[t,3,n])},getBuildingPins:eb,onDeleteBuildingPin:Am,onRestoreBuildingPin:Cm,onRenameBuildingPin:Pm,onAdminAuthChanged:()=>{fn&&Xn.classList.contains("open")&&qo(fn)}}),um=Qp({showToast:kt}),dm=new xo,Lu=0;function Im(){var t;requestAnimationFrame(Im);let i=Math.min(.05,dm.getDelta()),e=dm.getElapsedTime();if(nn){nn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,nn.t),3);Pt.position.lerpVectors(nn.startPos,nn.endPos,n),Bt.target.lerpVectors(nn.startLook,nn.endLook,n),nn.t>=1&&(nn=null)}if(Gt==="walk"){let n=24*i,s=new F(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),r=new F(Math.cos(be.yaw),0,-Math.sin(be.yaw)),a=new F;be.keys.w&&a.add(s),be.keys.s&&a.sub(s),be.keys.a&&a.sub(r),be.keys.d&&a.add(r);let o=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),be.pos.add(a),be.mesh.rotation.y=Math.atan2(a.x,a.z),o=!0;else if(be.targetPoint){let c=be.targetPoint.clone().sub(be.pos),h=c.length();h<1.2?be.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),be.pos.add(c),be.yaw=Math.atan2(-c.x,-c.z),be.mesh.rotation.y=Math.atan2(c.x,c.z),o=!0)}if(be.mesh&&be.mesh.userData&&be.mesh.userData.legL){let c=be.mesh.userData,h=o?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=rt==null?void 0:rt.meta)==null?void 0:t.worldSize)||600)/2-8;if(be.pos.x=Math.max(-l,Math.min(l,be.pos.x)),be.pos.z=Math.max(-l,Math.min(l,be.pos.z)),be.mesh&&be.mesh.position.copy(be.pos),be.firstPerson){be.fpFov+=(be.targetFpFov-be.fpFov)*Math.min(1,i*10),Math.abs(Pt.fov-be.fpFov)>.05&&(Pt.fov=be.fpFov,Pt.updateProjectionMatrix()),Pt.position.set(be.pos.x,3.2,be.pos.z);let c=new F(be.pos.x-Math.sin(be.yaw)*20,3.2+Math.sin(be.pitch)*14,be.pos.z-Math.cos(be.yaw)*20);Pt.lookAt(c)}else{be.camDist+=(be.targetCamDist-be.camDist)*Math.min(1,i*10);let c=be.camDist,d=c*.48+1.4-be.pitch*(c*.55);Pt.position.set(be.pos.x+Math.sin(be.yaw)*c,Math.max(2.6,d),be.pos.z+Math.cos(be.yaw)*c),Pt.lookAt(be.pos.x,3,be.pos.z)}}else Bt.update();for(let n of Oo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,a,o,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,o=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,o=(m.z-p.z)*n.dir}let c=Math.hypot(a,o)||1,h=-o/c,d=a/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,o);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(TM(i,e),AM(i,e),PM(i,e),LM(i,e),HM(i,e),BM(i,e),FM(i,e),kM(i,e),XM(i,e),Lu+=i,Lu>.42&&Kt.smokeEmitters.length>0){Lu=0;for(let n of Kt.smokeEmitters){let s=new T(new dn(2.1,1),new B({color:Rc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Bu.add(s),dc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=dc.length-1;n>=0;n--){let s=dc[n];if(s.age+=i,s.age>=s.life){Bu.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),dc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Kt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),ns&&ns.visible){let n=ns.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,a,r)}n.needsUpdate=!0}$M(),qt.render(zn,Pt)}var Lm=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Lm&&document.body.classList.add("is-touch");var Uo=document.getElementById("hudTopleft"),Fo=document.getElementById("btnHudCollapse"),Du=document.getElementById("controlTipText"),Er=document.getElementById("btnTouchGestureMode"),fm=document.getElementById("btnTouchZoomIn"),pm=document.getElementById("btnTouchZoomOut"),mm=document.getElementById("btnTouchOverview"),qu="rotate";function tb(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Dm(i=!1){let e=qu==="pan";Bt.touches=e?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},Er&&(Er.classList.toggle("is-pan",e),Er.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',Er.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Du&&(Lm||tb()?Du.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Du.textContent="左键点选/按住平移 · 中键旋转 · 滚轮缩放 · 右键全览"),i||kt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Hm(i){if(Gt==="walk"){Ic(i<1?-1:1);return}nn=null;let e=Pt.position.clone().sub(Bt.target),t=Math.max(Bt.minDistance,Math.min(Bt.maxDistance,e.length()*i));e.setLength(t);let n=Bt.target.clone().add(e);nn={startPos:Pt.position.clone(),endPos:n,startLook:Bt.target.clone(),endLook:Bt.target.clone(),t:0}}Er&&(Er.onclick=()=>{qu=qu==="rotate"?"pan":"rotate",Dm(!1)});fm&&(fm.onclick=()=>Hm(.74));pm&&(pm.onclick=()=>Hm(1.35));mm&&(mm.onclick=()=>Sm());Fo&&Uo&&(Fo.onclick=i=>{i.stopPropagation();let e=Uo.classList.toggle("is-collapsed");Fo.classList.toggle("active",!e)},document.addEventListener("pointerdown",i=>{Uo.classList.contains("is-collapsed")||Uo.contains(i.target)||Fo.contains(i.target)||(Uo.classList.add("is-collapsed"),Fo.classList.remove("active"))}));document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),be.keys[e]=!0,be.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),be.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function Xo(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;Pt.aspect=t,Gt==="walk"&&be.firstPerson||(Pt.fov=t<.85?52:42),Pt.updateProjectionMatrix(),qt.setSize(i,e),qt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Dm(!0)}window.addEventListener("resize",Xo);window.addEventListener("orientationchange",()=>{setTimeout(Xo,120),setTimeout(Xo,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",Xo);Xo();async function nb(){xi=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(xi)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let a=await r.json();if(a&&a.ok&&a.overrides){let o=a.overrides;Object.keys(o.buildings||{}).length+(o.deletedIds||[]).length>0&&(e=QM(xi,o),t=!0)}}}catch{}let n=localStorage.getItem(Hu);if(n&&!t)try{rt=JSON.parse(n)}catch{rt=e}else if(rt=e,t)try{localStorage.setItem(Hu,JSON.stringify(rt))}catch{}bM(rt),vM(),wM(),qM(),Dc(),Rm(),sn.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),Im()}nb().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});ib();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
