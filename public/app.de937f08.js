(()=>{var Oi=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var zm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Wm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Js("canvas");return i.style.display="block",i}function Vh(...i){let e="THREE."+i.shift();Ks?Ks("log",e,...i):console.log(e,...i)}function Rf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=Rf(i);let e="THREE."+i.shift();if(Ks)Ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Rf(i);let e="THREE."+i.shift();if(Ks)Ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Br(...i){let e=i.join(" ");e in ld||(ld[e]=!0,it(...i))}function Af(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Wh(i,e){return(i%e+e)%e}function Xm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function Ym(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(Wh(i,e*2)-e)}function Zm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Km(i,e){return i+Math.floor(Math.random()*(e-i+1))}function jm(i,e){return i+Math.random()*(e-i)}function Qm(i){return i*(.5-Math.random())}function e0(i){i!==void 0&&(cd=i);let e=cd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t0(i){return i*qs}function n0(i){return i*js}function i0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function s0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function r0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,e){if(e.constructor===Float32Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function If(i,e){if(e.constructor===Float32Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function o0(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:e,whitePoint:n,transfer:zr,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Uc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function $c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function v0(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;la.copy(o),la.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sa),i.getVertexPosition(l,ra),i.getVertexPosition(c,oa);let h=v0(i,e,t,n,sa,ra,oa,bd);if(h){let d=new O;wi.getBarycoord(bd,sa,ra,oa,d),s&&(h.uv=wi.getInterpolatedAttribute(s,o,l,c,d,new Re)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,l,c,d,new Re)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};wi.getNormal(sa,ra,oa,u.normal),h.face=u,h.barycoord=d}return h}function da(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ga.fromBufferAttribute(o,s),za.fromBufferAttribute(o,r),t.distanceSqToSegment(Ga,za,eh,Td)>n)return;eh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eh);if(!(c<e.near||c>e.far))return{distance:c,point:Td.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Pd(i,e,t,n,s,r,a){let o=hh.distanceSqToPoint(i);if(o<t){let l=new O;hh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function $h(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Dd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function w0(i,e){let t=1-i;return t*t*e}function S0(i,e){return 2*(1-i)*i*e}function T0(i,e){return i*i*e}function Fr(i,e,t,n){return w0(i,e)+S0(i,t)+T0(i,n)}function R0(i,e){let t=1-i;return t*t*t*e}function A0(i,e){let t=1-i;return 3*t*t*i*e}function C0(i,e){return 3*(1-i)*i*i*e}function P0(i,e){return i*i*i*e}function Or(i,e,t,n,s){return R0(i,e)+A0(i,t)+C0(i,n)+P0(i,s)}function I0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Df(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=B0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return so(r,a,t,o,l,c,0),a}function Df(i,e,t,n,s){let r;if(s===Y0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hd(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(oo(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Vt(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(i,e,t,n,s,r,a){if(!i)return;!a&&r&&G0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?D0(i,n,s,r):L0(i)){e.push(l.i,i.i,c.i),oo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=H0(ds(i),e),so(i,e,t,n,s,r,2)):a===2&&N0(i,e,t,n,s,r):so(ds(i),e,t,n,s,r,1);break}}}function L0(i){let e=i.prev,t=i,n=i.next;if(Vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Nr(s,o,r,l,a,c,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function D0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),m=dh(f,g,e,t,n),M=dh(y,p,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=m&&_&&_.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Nr(o,h,l,d,c,u,E.x,E.y)&&Vt(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Nr(o,h,l,d,c,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Nr(o,h,l,d,c,u,E.x,E.y)&&Vt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Nr(o,h,l,d,c,u,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function H0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!or(n,s)&&Nf(n,t,t.next,s)&&ro(n,s)&&ro(s,n)&&(e.push(n.i,t.i,s.i),oo(t),oo(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function N0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W0(a,o)){let l=Bf(a,o);a=ds(a,a.next),l=ds(l,l.next),so(a,e,t,n,s,r,0),so(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function B0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Df(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(V0(c))}s.sort(U0);for(let r=0;r<s.length;r++)t=F0(s[r],t);return t}function U0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function F0(i,e){let t=O0(i,e);if(!t)return e;let n=Bf(t,i);return ds(n,n.next),ds(t,t.next)}function O0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ro(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&k0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function k0(i,e){return Vt(i.prev,i,e.prev)<0&&Vt(e.next,i,i.next)<0}function G0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function V0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Hf(i,e,t,n,s,r,a,o)}function W0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!X0(i,e)&&(ro(i,e)&&ro(e,i)&&q0(i,e)&&(Vt(i.prev,i,e.prev)||Vt(i,e.prev,e))||or(i,e)&&Vt(i.prev,i,i.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Nf(i,e,t,n){let s=_a(Vt(i,e,t)),r=_a(Vt(i,e,n)),a=_a(Vt(t,n,i)),o=_a(Vt(t,n,e));return!!(s!==r&&a!==o||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||o===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _a(i){return i>0?1:i<0?-1:0}function X0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ro(i,e){return Vt(i.prev,i,i.next)<0?Vt(i,e,i.next)>=0&&Vt(i,i.prev,e)>=0:Vt(i,e,i.prev)<0||Vt(i,i.next,e)<0}function q0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Bf(i,e){let t=fh(i.i,i.x,i.y),n=fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hd(i,e,t,n){let s=fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Nd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Z0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function J0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ff(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function eg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function tg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ff(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=eg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function kd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function qd(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xh(r[a],e,t,!0)}}function jh(i,e,t,n){let s=hg(n);switch(t){case Bh:return i*e;case Fh:return i*e/s.components*s.byteLength;case El:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Uh:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case vl:return i*e*4/s.components*s.byteLength;case wo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:case Tl:return Math.max(i,16)*Math.max(e,8)/4;case bl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Al:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Ao:case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yl:case $l:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Co:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hg(i){switch(i){case Pn:case Lh:return{byteLength:1,components:1};case fr:case Dh:case ei:return{byteLength:2,components:1};case yl:case _l:return{byteLength:2,components:4};case jn:case xl:case Qn:return{byteLength:4,components:1};case Hh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Kn,Rn,Yd,_h,$d,Mo,dl,hr,Ji,An,Yt,fs,ur,Eh,Mh,vh,Zd,ps,Jd,Kd,jd,Qd,ef,tf,nf,sf,bh,wh,rf,of,af,lf,cf,hf,uf,df,ff,Ra,Aa,Ca,$s,Pa,Ia,La,Da,fl,pf,mf,hi,Sh,Th,Rh,vo,Ah,Ch,Ph,Ih,ms,dr,pl,ml,ai,Cn,Ha,cn,gf,bo,Tn,gl,Ii,Pn,Lh,Dh,fr,xl,jn,Qn,ei,yl,_l,gs,Hh,Nh,Bh,Uh,ti,Ti,Li,Fh,El,Ki,Ml,vl,wo,So,To,Ro,bl,wl,Sl,Tl,Rl,Al,Cl,Pl,Il,Ao,Ll,Dl,Hl,Nl,Bl,Ul,Fl,Ol,kl,Gl,zl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,Co,jl,kr,Na,wa,oh,ah,lh,ch,xf,Ql,yf,Di,pt,Gr,zr,Tt,Sa,_f,Ef,Mf,vf,Oh,bf,wf,kh,Gh,Sf,zh,Wn,Zs,ld,Ks,Cf,Jn,xn,cd,qs,js,Yh,Qh,Re,Bn,eu,O,Nc,hd,tu,lt,Bc,ud,dd,Et,Ls,Ba,a0,Qs,l0,Fc,_n,nu,Ot,Ua,Un,Vr,Fa,ul,It,Ds,Yn,c0,h0,ki,$o,Dn,fd,pd,Ri,er,u0,md,Hs,_i,Zo,Pr,d0,f0,gd,xd,yd,_d,p0,Ns,Oc,hn,Fe,m0,tr,Lf,Gi,Jo,tt,yn,Wr,Xr,$n,Ei,Gc,Mi,Bs,Us,Ed,zc,Vc,Wc,Xc,qc,Yc,wi,Ai,vi,Zn,Ko,Fs,Os,ks,zi,Vi,as,Ir,jo,Qo,ls,Jt,ea,g0,ln,qr,Yr,Mt,x0,Lr,Zc,Xi,y0,Vn,Jc,Gs,Hn,Dr,an,Wt,Kc,_0,E0,Nn,M0,li,bi,jc,ta,na,Ci,Ft,Md,cs,ia,vd,sa,ra,oa,Qc,aa,bd,la,T,Oa,hs,b0,ha,qi,wd,ka,us,Ga,za,Sd,Hr,ua,eh,Td,Va,Rd,Ad,nr,ir,Cd,hh,fa,pa,$r,Zr,Rt,Pi,Jr,Kr,ee,ge,jt,Wa,dn,ma,ga,th,xa,jr,Fn,sr,Xa,Id,Ld,nh,ih,sh,rr,Qr,qa,eo,Ya,to,$a,no,uh,Za,io,En,ph,oi,On,$0,Lt,ao,lo,at,Mn,Uf,j0,Q0,ci,Ja,F,Ka,ja,Yi,Qa,el,tl,nl,kn,$i,il,sl,rl,co,Zi,ol,Ta,al,Of,ar,Vs,ll,ho,uo,fo,rh,Gd,zd,cl,Ma,va,ri,po,Wi,Vd,Wd,Sn,mo,mh,go,Ws,Xs,lr,hl,Jh,ng,Kh,ig,sg,rg,og,ag,lg,cg,gh,Ut,ov,Xd,xo,yo,cr,iu,yh,ba,_o,Eo,su=Oi(()=>{Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yd=0,_h=1,$d=2,Mo=1,dl=2,hr=3,Ji=0,An=1,Yt=2,fs=0,ur=1,Eh=2,Mh=3,vh=4,Zd=5,ps=100,Jd=101,Kd=102,jd=103,Qd=104,ef=200,tf=201,nf=202,sf=203,bh=204,wh=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,df=213,ff=214,Ra=0,Aa=1,Ca=2,$s=3,Pa=4,Ia=5,La=6,Da=7,fl=0,pf=1,mf=2,hi=0,Sh=1,Th=2,Rh=3,vo=4,Ah=5,Ch=6,Ph=7,Ih=300,ms=301,dr=302,pl=303,ml=304,ai=1e3,Cn=1001,Ha=1002,cn=1003,gf=1004,bo=1005,Tn=1006,gl=1007,Ii=1008,Pn=1009,Lh=1010,Dh=1011,fr=1012,xl=1013,jn=1014,Qn=1015,ei=1016,yl=1017,_l=1018,gs=1020,Hh=35902,Nh=35899,Bh=1021,Uh=1022,ti=1023,Ti=1026,Li=1027,Fh=1028,El=1029,Ki=1030,Ml=1031,vl=1033,wo=33776,So=33777,To=33778,Ro=33779,bl=35840,wl=35841,Sl=35842,Tl=35843,Rl=36196,Al=37492,Cl=37496,Pl=37488,Il=37489,Ao=37490,Ll=37491,Dl=37808,Hl=37809,Nl=37810,Bl=37811,Ul=37812,Fl=37813,Ol=37814,kl=37815,Gl=37816,zl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,$l=36494,Zl=36495,Jl=36283,Kl=36284,Co=36285,jl=36286,kr=2300,Na=2301,wa=2302,oh=2303,ah=2400,lh=2401,ch=2402,xf=3200,Ql=0,yf=1,Di="",pt="srgb",Gr="srgb-linear",zr="linear",Tt="srgb",Sa=7680,_f=519,Ef=512,Mf=513,vf=514,Oh=515,bf=516,wf=517,kh=518,Gh=519,Sf=35044,zh="300 es",Wn=2e3,Zs=2001;ld={},Ks=null;Cf={[Ra]:Ra,[Ca]:La,[Pa]:Pa,[$s]:Ia,[Aa]:Aa,[La]:Ca,[Da]:Da,[Ia]:$s},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,qs=Math.PI/180,js=180/Math.PI;Yh={DEG2RAD:qs,RAD2DEG:js,generateUUID:xs,clamp:ft,euclideanModulo:Wh,mapLinear:Xm,inverseLerp:qm,lerp:Ur,damp:Ym,pingpong:$m,smoothstep:Zm,smootherstep:Jm,randInt:Km,randFloat:jm,randFloatSpread:Qm,seededRandom:e0,degToRad:t0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:r0,normalize:If,denormalize:Pf},Qh=class Qh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qh.prototype.isVector2=!0;Re=Qh,Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eu=class eu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;O=eu,Nc=new O,hd=new Bn,tu=class tu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],_=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*y+o*M+l*w,r[3]=a*p+o*E+l*b,r[6]=a*m+o*_+l*x,r[1]=c*y+h*M+d*w,r[4]=c*p+h*E+d*b,r[7]=c*m+h*_+d*x,r[2]=u*y+f*M+g*w,r[5]=u*p+f*E+g*b,r[8]=u*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return Br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return Br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;lt=tu,Bc=new lt,ud=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=o0();Ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Js("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Js("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a0=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};l0=0,Fc=new O,_n=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Tn,a=Ii,o=ti,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=xs(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Ih;_n.DEFAULT_ANISOTROPY=1;nu=class nu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,w=(m+1)/2,b=(h+u)/4,x=(d+y)/4,v=(g+p)/4;return E>_&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;Ot=nu,Ua=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Fa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ul=class ul{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ul().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c0,e,h0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ki.crossVectors(n,Dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ki.crossVectors(n,Dn)),ki.normalize(),$o.crossVectors(Dn,ki),s[0]=ki.x,s[4]=$o.x,s[8]=Dn.x,s[1]=ki.y,s[5]=$o.y,s[9]=Dn.y,s[2]=ki.z,s[6]=$o.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],_=n[11],w=n[15],b=s[0],x=s[4],v=s[8],P=s[12],A=s[1],I=s[5],D=s[9],W=s[13],L=s[2],U=s[6],q=s[10],H=s[14],J=s[3],N=s[7],B=s[11],V=s[15];return r[0]=a*b+o*A+l*L+c*J,r[4]=a*x+o*I+l*U+c*N,r[8]=a*v+o*D+l*q+c*B,r[12]=a*P+o*W+l*H+c*V,r[1]=h*b+d*A+u*L+f*J,r[5]=h*x+d*I+u*U+f*N,r[9]=h*v+d*D+u*q+f*B,r[13]=h*P+d*W+u*H+f*V,r[2]=g*b+y*A+p*L+m*J,r[6]=g*x+y*I+p*U+m*N,r[10]=g*v+y*D+p*q+m*B,r[14]=g*P+y*W+p*H+m*V,r[3]=M*b+E*A+_*L+w*J,r[7]=M*x+E*I+_*U+w*N,r[11]=M*v+E*D+_*q+w*B,r[15]=M*P+E*W+_*H+w*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*f-c*u,E=o*f-c*d,_=o*u-l*d,w=a*f-c*h,b=a*u-l*h,x=a*d-o*h;return t*(y*M-p*E+m*_)-n*(g*M-p*w+m*b)+s*(g*E-y*w+m*x)-r*(g*_-y*b+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,_=t*c-r*a,w=n*l-s*o,b=n*c-r*o,x=s*c-r*l,v=h*y-d*g,P=h*p-u*g,A=h*m-f*g,I=d*p-u*y,D=d*m-f*y,W=u*m-f*p,L=M*W-E*D+_*I+w*A-b*P+x*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(o*W-l*D+c*I)*U,e[1]=(s*D-n*W-r*I)*U,e[2]=(y*x-p*b+m*w)*U,e[3]=(u*b-d*x-f*w)*U,e[4]=(l*A-a*W-c*P)*U,e[5]=(t*W-s*A+r*P)*U,e[6]=(p*_-g*x-m*E)*U,e[7]=(h*x-u*_+f*E)*U,e[8]=(a*D-o*A+c*v)*U,e[9]=(n*A-t*D-r*v)*U,e[10]=(g*b-y*_+m*M)*U,e[11]=(d*_-h*b-f*M)*U,e[12]=(o*P-a*I-l*v)*U,e[13]=(t*I-n*P+s*v)*U,e[14]=(y*E-g*w-p*M)*U,e[15]=(h*w-d*E+u*M)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,p=a*d,m=o*d,M=l*c,E=l*h,_=l*d,w=n.x,b=n.y,x=n.z;return s[0]=(1-(y+m))*w,s[1]=(f+_)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(p-M)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Wn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ul.prototype.isMatrix4=!0;It=ul,Ds=new O,Yn=new It,c0=new O(0,0,0),h0=new O(1,1,1),ki=new O,$o=new O,Dn=new O,fd=new It,pd=new Bn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},u0=0,md=new O,Hs=new Bn,_i=new It,Zo=new O,Pr=new O,d0=new O,f0=new Bn,gd=new O(1,0,0),xd=new O(0,1,0),yd=new O(0,0,1),_d={type:"added"},p0={type:"removed"},Ns={type:"childadded",child:null},Oc={type:"childremoved",child:null},hn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Ri,n=new Bn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new lt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(gd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return md.copy(e).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Pr,Zo,this.up):_i.lookAt(Zo,Pr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(_i),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p0),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,d0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,f0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new O(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fe=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Jo={h:0,s:0,l:0};tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Wh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kc(a,r,e+1/3),this.g=kc(a,r,e),this.b=kc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Et.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=pt){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Jo);let n=Ur(Gi.h,Jo.h,t),s=Ur(Gi.s,Jo.s,t),r=Ur(Gi.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new tt;tt.NAMES=Lf;Wr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Xr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new O,Ei=new O,Gc=new O,Mi=new O,Bs=new O,Us=new O,Ed=new O,zc=new O,Vc=new O,Wc=new O,Xc=new Ot,qc=new Ot,Yc=new Ot,wi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ei.subVectors(n,t),Gc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ei),l=$n.dot(Gc),c=Ei.dot(Ei),h=Ei.dot(Gc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xc,r.x),a.addScaledVector(qc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ei.subVectors(e,t),$n.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Us.subVectors(r,n),zc.subVectors(e,n);let l=Bs.dot(zc),c=Us.dot(zc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,s);let h=Bs.dot(Vc),d=Us.dot(Vc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Bs,a);Wc.subVectors(e,r);let f=Bs.dot(Wc),g=Us.dot(Wc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Us,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Ed.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Ed,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(Bs,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),jo.subVectors(this.max,Ir),Fs.subVectors(e.a,Ir),Os.subVectors(e.b,Ir),ks.subVectors(e.c,Ir),zi.subVectors(Os,Fs),Vi.subVectors(ks,Os),as.subVectors(Fs,ks);let t=[0,-zi.z,zi.y,0,-Vi.z,Vi.y,0,-as.z,as.y,zi.z,0,-zi.x,Vi.z,0,-Vi.x,as.z,0,-as.x,-zi.y,zi.x,0,-Vi.y,Vi.x,0,-as.y,as.x,0];return!$c(t,Fs,Os,ks,jo)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Fs,Os,ks,jo))?!1:(Qo.crossVectors(zi,Vi),t=[Qo.x,Qo.y,Qo.z],$c(t,Fs,Os,ks,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new O,new O,new O,new O,new O,new O,new O,new O],Zn=new O,Ko=new Ai,Fs=new O,Os=new O,ks=new O,zi=new O,Vi=new O,as=new O,Ir=new O,jo=new O,Qo=new O,ls=new O;Jt=new O,ea=new Re,g0=0,ln=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):If(e,this.array)}},qr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Yr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},x0=new Ai,Lr=new O,Zc=new O,Xi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(Zc)),this.expandByPoint(Lr.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},y0=0,Vn=new It,Jc=new hn,Gs=new O,Hn=new Ai,Dr=new Ai,an=new O,Wt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vm(e)?Yr:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Dr.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Dr.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Dr.min),Hn.expandByPoint(Dr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Gs.fromBufferAttribute(e,c),an.add(Gs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;let h=new O,d=new O,u=new O,f=new Re,g=new Re,y=new Re,p=new O,m=new O;function M(P,A,I){c[P]=c[A]=c[I]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,I),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let D=1/(g.x*y.y-y.x*g.y);isFinite(D)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(D),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(D),o[P].add(p),o[A].add(p),o[I].add(p),l[P].add(m),l[A].add(m),l[I].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let I=E[P],D=I.start,W=I.count;for(let L=D,U=D+W;L<U;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new O,w=new O,b=new O,x=new O;function v(P){b.fromBufferAttribute(s,P),x.copy(b);let A=o[P];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),w.crossVectors(x,A);let D=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,D)}for(let P=0,A=n.count;P<A;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new O,_0=new O,E0=new lt,Nn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Kc.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||E0.getNormalMatrix(e),s=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},M0=0,li=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=ur,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=wh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bi=new O,jc=new O,ta=new O,na=new O,Ci=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(jc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ta),o=na.dot(this.direction),l=-na.dot(ta),c=na.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(ta,u),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,v,P,A,I,D,W,L,U,q,H,J;if(_>=w&&_>=b?(P=l,D=d,U=g,J=m,l>=0?(x=c,v=h,A=u,I=f,W=y,L=p,q=M,H=E):(x=h,v=c,A=f,I=u,W=p,L=y,q=E,H=M)):w>=b?(P=c,D=u,U=y,J=M,c>=0?(x=h,v=l,A=f,I=d,W=p,L=g,q=E,H=m):(x=l,v=h,A=d,I=f,W=g,L=p,q=m,H=E)):(P=h,D=f,U=p,J=E,h>=0?(x=l,v=c,A=d,I=u,W=g,L=y,q=m,H=M):(x=c,v=l,A=u,I=d,W=y,L=g,q=M,H=m)),P===0)return null;let N=x/P,B=v/P,V=1/P,$=A-N*D,ce=I-B*D,z=W-N*U,re=L-B*U,de=q-N*J,ve=H-B*J,Ee=de*re-ve*z,Ae=$*ve-ce*de,We=z*ce-re*$;if(s){if(Ee<0||Ae<0||We<0)return null}else if((Ee<0||Ae<0||We<0)&&(Ee>0||Ae>0||We>0))return null;let Pe=Ee+Ae+We;if(Pe===0)return null;let we=V*(Ee*D+Ae*U+We*J);return(Pe>0?we<0:we>0)?null:this.at(we/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new It,cs=new Ci,ia=new Xi,vd=new O,sa=new O,ra=new O,oa=new O,Qc=new O,aa=new O,bd=new O,la=new O,T=class extends hn{constructor(e=new Wt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Qc.fromBufferAttribute(d,e),a?aa.addScaledVector(Qc,h):aa.addScaledVector(Qc.sub(t),h))}t.add(aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(ia.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ia,vd)===null||cs.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=E;_<w;_+=3){let b=o.getX(_),x=o.getX(_+1),v=o.getX(_+2);s=ca(this,m,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),_=o.getX(p+2);s=ca(this,a,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,w=E;_<w;_+=3){let b=_,x=_+1,v=_+2;s=ca(this,m,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,_=p+2;s=ca(this,a,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Oa=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hs=new Xi,b0=new Re(.5,.5),ha=new O,qi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-a,f-h,m-g,w-M).normalize(),s[1].setComponents(c+a,f+h,m+g,w+M).normalize(),s[2].setComponents(c+o,f+d,m+y,w+E).normalize(),s[3].setComponents(c-o,f-d,m-y,w-E).normalize(),n)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,w-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,w-_).normalize(),t===Wn)s[5].setComponents(c+l,f+u,m+p,w+_).normalize();else if(t===Zs)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=b0.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new It,ka=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(wd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},us=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new O,za=new O,Sd=new It,Hr=new Ci,ua=new Xi,eh=new O,Td=new O,Va=class extends hn{constructor(e=new Wt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(za);e.setAttribute("lineDistance",new Mt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Sd.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=da(this,e,Hr,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=da(this,e,Hr,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=da(this,e,Hr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=da(this,e,Hr,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Rd=new O,Ad=new O,nr=class extends Va{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rd.fromBufferAttribute(t,s),Ad.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Ad);e.setAttribute("lineDistance",new Mt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ir=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cd=new It,hh=new Ci,fa=new Xi,pa=new O,$r=class extends hn{constructor(e=new Wt,t=new ir){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Cd.copy(s).invert(),hh.copy(e.ray).applyMatrix4(Cd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let p=c.getX(g);pa.fromBufferAttribute(d,p),Pd(pa,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)pa.fromBufferAttribute(d,g),Pd(pa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Zr=class extends _n{constructor(e=[],t=ms,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rt=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends _n{constructor(e,t,n=jn,s,r,a,o=cn,l=cn,c,h=Ti,d=1){if(h!==Ti&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends Pi{constructor(e,t=jn,n=ms,s,r,a=cn,o=cn,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ee=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,p,m,M,E,_,w,b,x,v,P){let A=_/x,I=w/v,D=_/2,W=w/2,L=b/2,U=x+1,q=v+1,H=0,J=0,N=new O;for(let B=0;B<q;B++){let V=B*I-W;for(let $=0;$<U;$++){let ce=$*A-D;N[y]=ce*M,N[p]=V*E,N[m]=L,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=b>0?1:-1,h.push(N.x,N.y,N.z),d.push($/x),d.push(1-B/v),H+=1}}for(let B=0;B<v;B++)for(let V=0;V<x;V++){let $=u+V+U*B,ce=u+V+U*(B+1),z=u+(V+1)+U*(B+1),re=u+(V+1)+U*B;l.push($,ce,re),l.push(ce,z,re),J+=6}o.addGroup(f,J,P),f+=J,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ge=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function M(){let _=new O,w=new O,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let P=[],A=v/r,I=A*(t-e)+e;for(let D=0;D<=s;D++){let W=D/s,L=W*l+o,U=Math.sin(L),q=Math.cos(L);w.x=I*U,w.y=-A*n+p,w.z=I*q,d.push(w.x,w.y,w.z),_.set(U,x,q).normalize(),u.push(_.x,_.y,_.z),f.push(W,1-A),P.push(g++)}y.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let A=y[P][v],I=y[P+1][v],D=y[P+1][v+1],W=y[P][v+1];(e>0||P!==0)&&(h.push(A,I,W),b+=3),(t>0||P!==r-1)&&(h.push(I,D,W),b+=3)}c.addGroup(m,b,0),m+=b}function E(_){let w=g,b=new Re,x=new O,v=0,P=_===!0?e:t,A=_===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let L=D/s*l+o,U=Math.cos(L),q=Math.sin(L);x.x=P*q,x.y=p*A,x.z=P*U,d.push(x.x,x.y,x.z),u.push(0,A,0),b.x=U*.5+.5,b.y=q*.5*A+.5,f.push(b.x,b.y),g++}for(let D=0;D<s;D++){let W=w+D,L=I+D;_===!0?h.push(L,L+1,W):h.push(L+1,L,W),v+=3}c.addGroup(m,v,_===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jt=class i extends ge{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wa=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new O,_=new O,w=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],_),f(t[b+2],w),l(E,_,w,M)}function l(M,E,_,w){let b=w+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let P=M.clone().lerp(_,v/b),A=E.clone().lerp(_,v/b),I=b-v;for(let D=0;D<=I;D++)D===0&&v===b?x[v][D]=P:x[v][D]=P.clone().lerp(A,D/I)}for(let v=0;v<b;v++)for(let P=0;P<2*(b-v)-1;P++){let A=Math.floor(P/2);P%2===0?(u(x[v][A+1]),u(x[v+1][A]),u(x[v][A])):(u(x[v][A+1]),u(x[v+1][A+1]),u(x[v+1][A]))}}function c(M){let E=new O;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(M),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let M=new O;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let _=p(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;a.push(_,1-w)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],_=a[M+2],w=a[M+4],b=Math.max(E,_,w),x=Math.min(E,_,w);b>.9&&x<.1&&(E<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let _=M*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function g(){let M=new O,E=new O,_=new O,w=new O,b=new Re,x=new Re,v=new Re;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),b.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),v.set(a[A+4],a[A+5]),w.copy(M).add(E).add(_).divideScalar(3);let I=p(w);y(b,A+0,M,I),y(x,A+2,E,I),y(v,A+4,_,I)}}function y(M,E,_,w){w<0&&M.x===1&&(a[E]=M.x-1),_.x===0&&_.z===0&&(a[E]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},dn=class i extends Wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ma=new O,ga=new O,th=new O,xa=new wi,jr=class extends Wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(qs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=xa;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),xa.getNormal(th),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let E=(M+1)%3,_=d[M],w=d[E],b=xa[h[M]],x=xa[h[E]],v=`${_}_${w}`,P=`${w}_${_}`,A=u.get(P);A?(th.dot(A.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),u.set(P,null)):u.has(v)||u.set(v,{index0:c[M],index1:c[E],normal:th.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:p}=g;ma.fromBufferAttribute(o,y),ga.fromBufferAttribute(o,p),f.push(ma.x,ma.y,ma.z),f.push(ga.x,ga.y,ga.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xa=class extends sr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Id=new O,Ld=new O,nh=new $h,ih=new $h,sh=new $h,rr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ld.subVectors(s[0],s[1]).add(s[0]),c=Ld);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Id),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),nh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),ih.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),sh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(nh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ih.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),sh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(nh.calc(l),ih.calc(l),sh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Qr=class extends Fn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qa=class extends Fn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y),Or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Fn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Fn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Fn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(e,s.x,r.x,a.x),Fr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Fn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fr(e,s.x,r.x,a.x),Fr(e,s.y,r.y,a.y),Fr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Dd(o,l.x,c.x,h.x,d.x),Dd(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:rr,CubicBezierCurve:Qr,CubicBezierCurve3:qa,EllipseCurve:sr,LineCurve:eo,LineCurve3:Ya,QuadraticBezierCurve:to,QuadraticBezierCurve3:$a,SplineCurve:no}),Za=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new to(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new no(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new sr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},En=class extends io{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new io().fromJSON(s))}return this}};ph=class{static triangulate(e,t,n=2){return I0(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nd(e),Bd(n,e);let a=e.length;t.forEach(Nd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bd(n,t[l]);let o=ph.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};On=class i extends Wt{constructor(e=new En([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:$0,E,_=!1,w,b,x,v;if(m){E=m.getSpacedPoints(h),_=!0,u=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ie),b=new O,x=new O,v=new O}u||(p=0,f=0,g=0,y=0);let P=o.extractPoints(c),A=P.shape,I=P.holes;if(!oi.isClockWise(A)){A=A.reverse();for(let ie=0,Q=I.length;ie<Q;ie++){let j=I[ie];oi.isClockWise(j)&&(I[ie]=j.reverse())}}function W(ie){let j=10000000000000001e-36,_e=ie[0];for(let oe=1;oe<=ie.length;oe++){let Ie=oe%ie.length,Te=ie[Ie],Ye=Te.x-_e.x,Ve=Te.y-_e.y,qe=Ye*Ye+Ve*Ve,k=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(_e.x),Math.abs(_e.y)),st=j*k*k;if(qe<=st){ie.splice(Ie,1),oe--;continue}_e=Te}}W(A),I.forEach(W);let L=I.length,U=A;for(let ie=0;ie<L;ie++){let Q=I[ie];A=A.concat(Q)}function q(ie,Q,j){return Q||ot("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Q,j)}let H=A.length;function J(ie,Q,j){let _e,oe,Ie,Te=ie.x-Q.x,Ye=ie.y-Q.y,Ve=j.x-ie.x,qe=j.y-ie.y,k=Te*Te+Ye*Ye,st=Te*qe-Ye*Ve;if(Math.abs(st)>Number.EPSILON){let ke=Math.sqrt(k),Qe=Math.sqrt(Ve*Ve+qe*qe),be=Q.x-Ye/ke,te=Q.y+Te/ke,ue=j.x-qe/Qe,X=j.y+Ve/Qe,R=((ue-be)*qe-(X-te)*Ve)/(Te*qe-Ye*Ve);_e=be+Te*R-ie.x,oe=te+Ye*R-ie.y;let S=_e*_e+oe*oe;if(S<=2)return new Re(_e,oe);Ie=Math.sqrt(S/2)}else{let ke=!1;Te>Number.EPSILON?Ve>Number.EPSILON&&(ke=!0):Te<-Number.EPSILON?Ve<-Number.EPSILON&&(ke=!0):Math.sign(Ye)===Math.sign(qe)&&(ke=!0),ke?(_e=-Ye,oe=Te,Ie=Math.sqrt(k)):(_e=Te,oe=Ye,Ie=Math.sqrt(k/2))}return new Re(_e/Ie,oe/Ie)}let N=[];for(let ie=0,Q=U.length,j=Q-1,_e=ie+1;ie<Q;ie++,j++,_e++)j===Q&&(j=0),_e===Q&&(_e=0),N[ie]=J(U[ie],U[j],U[_e]);let B=[],V,$=N.concat();for(let ie=0,Q=L;ie<Q;ie++){let j=I[ie];V=[];for(let _e=0,oe=j.length,Ie=oe-1,Te=_e+1;_e<oe;_e++,Ie++,Te++)Ie===oe&&(Ie=0),Te===oe&&(Te=0),V[_e]=J(j[_e],j[Ie],j[Te]);B.push(V),$=$.concat(V)}let ce;if(p===0)ce=oi.triangulateShape(U,I);else{let ie=[],Q=[];for(let j=0;j<p;j++){let _e=j/p,oe=f*Math.cos(_e*Math.PI/2),Ie=g*Math.sin(_e*Math.PI/2)+y;for(let Te=0,Ye=U.length;Te<Ye;Te++){let Ve=q(U[Te],N[Te],Ie);Ae(Ve.x,Ve.y,-oe),_e===0&&ie.push(Ve)}for(let Te=0,Ye=L;Te<Ye;Te++){let Ve=I[Te];V=B[Te];let qe=[];for(let k=0,st=Ve.length;k<st;k++){let ke=q(Ve[k],V[k],Ie);Ae(ke.x,ke.y,-oe),_e===0&&qe.push(ke)}_e===0&&Q.push(qe)}}ce=oi.triangulateShape(ie,Q)}let z=ce.length,re=g+y;for(let ie=0;ie<H;ie++){let Q=u?q(A[ie],$[ie],re):A[ie];_?(x.copy(w.normals[0]).multiplyScalar(Q.x),b.copy(w.binormals[0]).multiplyScalar(Q.y),v.copy(E[0]).add(x).add(b),Ae(v.x,v.y,v.z)):Ae(Q.x,Q.y,0)}for(let ie=1;ie<=h;ie++)for(let Q=0;Q<H;Q++){let j=u?q(A[Q],$[Q],re):A[Q];_?(x.copy(w.normals[ie]).multiplyScalar(j.x),b.copy(w.binormals[ie]).multiplyScalar(j.y),v.copy(E[ie]).add(x).add(b),Ae(v.x,v.y,v.z)):Ae(j.x,j.y,d/h*ie)}for(let ie=p-1;ie>=0;ie--){let Q=ie/p,j=f*Math.cos(Q*Math.PI/2),_e=g*Math.sin(Q*Math.PI/2)+y;for(let oe=0,Ie=U.length;oe<Ie;oe++){let Te=q(U[oe],N[oe],_e);Ae(Te.x,Te.y,d+j)}for(let oe=0,Ie=I.length;oe<Ie;oe++){let Te=I[oe];V=B[oe];for(let Ye=0,Ve=Te.length;Ye<Ve;Ye++){let qe=q(Te[Ye],V[Ye],_e);_?Ae(qe.x,qe.y+E[h-1].y,E[h-1].x+j):Ae(qe.x,qe.y,d+j)}}}de(),ve();function de(){let ie=s.length/3;if(u){let Q=0,j=H*Q;for(let _e=0;_e<z;_e++){let oe=ce[_e];We(oe[2]+j,oe[1]+j,oe[0]+j)}Q=h+p*2,j=H*Q;for(let _e=0;_e<z;_e++){let oe=ce[_e];We(oe[0]+j,oe[1]+j,oe[2]+j)}}else{for(let Q=0;Q<z;Q++){let j=ce[Q];We(j[2],j[1],j[0])}for(let Q=0;Q<z;Q++){let j=ce[Q];We(j[0]+H*h,j[1]+H*h,j[2]+H*h)}}n.addGroup(ie,s.length/3-ie,0)}function ve(){let ie=s.length/3,Q=0;Ee(U,Q),Q+=U.length;for(let j=0,_e=I.length;j<_e;j++){let oe=I[j];Ee(oe,Q),Q+=oe.length}n.addGroup(ie,s.length/3-ie,1)}function Ee(ie,Q){let j=ie.length;for(;--j>=0;){let _e=j,oe=j-1;oe<0&&(oe=ie.length-1);for(let Ie=0,Te=h+p*2;Ie<Te;Ie++){let Ye=H*Ie,Ve=H*(Ie+1),qe=Q+_e+Ye,k=Q+oe+Ye,st=Q+oe+Ve,ke=Q+_e+Ve;Pe(qe,k,st,ke)}}}function Ae(ie,Q,j){l.push(ie),l.push(Q),l.push(j)}function We(ie,Q,j){we(ie),we(Q),we(j);let _e=s.length/3,oe=M.generateTopUV(n,s,_e-3,_e-2,_e-1);Se(oe[0]),Se(oe[1]),Se(oe[2])}function Pe(ie,Q,j,_e){we(ie),we(Q),we(_e),we(Q),we(j),we(_e);let oe=s.length/3,Ie=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);Se(Ie[0]),Se(Ie[1]),Se(Ie[3]),Se(Ie[1]),Se(Ie[2]),Se(Ie[3])}function we(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Se(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Z0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new uh[s.type]().fromJSON(s)),new i(n,e.options)}},$0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Re(r,a),new Re(o,l),new Re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Re(a,1-l),new Re(c,1-d),new Re(u,1-g),new Re(y,1-m)]:[new Re(o,1-l),new Re(h,1-d),new Re(f,1-g),new Re(p,1-m)]}};Lt=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-M,0),y.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,_=M+c*(m+1),w=M+1+c*(m+1),b=M+1+c*m;f.push(E,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ao=class i extends Wt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new O,g=new Re;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,_=M+n+1,w=M+n+2,b=M+1;o.push(E,_,b),o.push(_,w,b)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lo=class i extends Wt{constructor(e=new En([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];oi.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=oi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+d,_=M[1]+d,w=M[2]+d;n.push(E,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return J0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};at=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,_=a+E*o,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let P=v/t,A=s+P*r;d.x=-b*Math.cos(A),d.y=w,d.z=b*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(P+x,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],_=h[m][M],w=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(E,_,b),(m!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mn=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,g=new O;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,_=(s+1)*y+p;l.push(m,M,_),l.push(M,E,_)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Uf={clone:ys,merge:vn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ja=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},F=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=fl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ka=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lh:r=e,o=2*t-n;break;case ch:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:a=e,l=2*n-t;break;case ch:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*y+.5*g,_=f*p-f*y;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+M*a[c+w]+E*a[l+w]+_*a[d+w];return r}},el=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},tl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nl=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*u+g*2,M=d[m],E=d[m+1],_=e*u+g*2,w=h[_],b=h[_+1],x=tg(n,t,M,w,s);r[g]=Ff(x,y,E,b,p)}return r}};kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ea(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case kr:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ea(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ea(this.settings)&&(Od(this.settings.inTangents,e),Od(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Na;$i=class extends kn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=kr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="color";sl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="number";rl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;Zi=class extends kn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=kr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;ol=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="vector";Ta={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};al=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new al,ar=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ar.DEFAULT_MATERIAL_NAME="__DEFAULT";Vs=new WeakMap,ll=class extends ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ta.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Vs.get(a);d===void 0&&(d=[],Vs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Js("img");function l(){h(),t&&t(this);let d=Vs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ta.remove(`image:${e}`);let u=Vs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ta.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ho=class extends ar{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new ll(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},uo=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fo=class extends uo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new It,Gd=new O,zd=new O,cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ma=new O,va=new Bn,ri=new O,po=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,va,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,va,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ma,va,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,va,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new O,Vd=new Re,Wd=new Re,Sn=class extends po{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return js*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Wd),t.subVectors(Wd,Vd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mo=class extends po{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mh=class extends cl{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ws=-90,Xs=1,lr=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Ws,Xs,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Jh="\\[\\]\\.:\\/",ng=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",ig="[^"+Jh.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",Kh),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),lg=new RegExp("^"+sg+rg+og+ag+"$"),cg=["material","materials","bones","map"],gh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(e){let t=lg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=gh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ov=new Float32Array(1),Xd=new It,xo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xd),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(qd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(qd),n}};yo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,it("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},cr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},iu=class iu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};iu.prototype.isMatrix2=!0;yh=iu,ba=new Ai,_o=class extends nr{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Wt;r.setIndex(new ln(n,1)),r.setAttribute("position",new ln(s,3)),super(r,new us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ba.setFromObject(this.object),ba.isEmpty())return;let e=ba.min,t=ba.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Eo=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function ap(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function Yy(i,e,t,n,s,r){let a=new tt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let _=M.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(M){let E=!1,_=f(M);_===null?p(a,o):_&&_.isColor&&(p(_,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new T(new ee(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ys(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lp),c.material.toneMapped=Et.getTransfer(_.colorSpace)!==Tt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new T(new Lt(2,2),new ci({name:"BackgroundMaterial",uniforms:ys(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(_.colorSpace)!==Tt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(ec,Zh(i)),t.buffers.color.setClear(ec.r,ec.g,ec.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:y,dispose:m}}function $y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,D,W,L,U){let q=!1,H=d(I,L,W,D);r!==H&&(r=H,c(r.object)),q=f(I,L,W,U),q&&g(I,L,W,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(I,D,W,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,D,W,L){let U=L.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let H=I.isInstancedMesh===!0?I.id:0,J=q[H];J===void 0&&(J={},q[H]=J);let N=J[W.id];N===void 0&&(N={},J[W.id]=N);let B=N[U];return B===void 0&&(B=u(l()),N[U]=B),B}function u(I){let D=[],W=[],L=[];for(let U=0;U<t;U++)D[U]=0,W[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,D,W,L){let U=r.attributes,q=D.attributes,H=0,J=W.getAttributes();for(let N in J)if(J[N].location>=0){let V=U[N],$=q[N];if($===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),V===void 0||V.attribute!==$||$&&V.data!==$.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(I,D,W,L){let U={},q=D.attributes,H=0,J=W.getAttributes();for(let N in J)if(J[N].location>=0){let V=q[N];V===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));let $={};$.attribute=V,V&&V.data&&($.data=V.data),U[N]=$,H++}r.attributes=U,r.attributesNum=H,r.index=L}function y(){let I=r.newAttributes;for(let D=0,W=I.length;D<W;D++)I[D]=0}function p(I){m(I,0)}function m(I,D){let W=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;W[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),U[I]!==D&&(i.vertexAttribDivisor(I,D),U[I]=D)}function M(){let I=r.newAttributes,D=r.enabledAttributes;for(let W=0,L=D.length;W<L;W++)D[W]!==I[W]&&(i.disableVertexAttribArray(W),D[W]=0)}function E(I,D,W,L,U,q,H){H===!0?i.vertexAttribIPointer(I,D,W,U,q):i.vertexAttribPointer(I,D,W,L,U,q)}function _(I,D,W,L){y();let U=L.attributes,q=W.getAttributes(),H=D.defaultAttributeValues;for(let J in q){let N=q[J];if(N.location>=0){let B=U[J];if(B===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(B=I.instanceColor)),B!==void 0){let V=B.normalized,$=B.itemSize,ce=e.get(B);if(ce===void 0)continue;let z=ce.buffer,re=ce.type,de=ce.bytesPerElement,ve=re===i.INT||re===i.UNSIGNED_INT||B.gpuType===xl;if(B.isInterleavedBufferAttribute){let Ee=B.data,Ae=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,We=B.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Pe=0;Pe<N.locationSize;Pe++)m(N.location+Pe,Ee.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Pe=0;Pe<N.locationSize;Pe++)p(N.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Pe=0;Pe<N.locationSize;Pe++)E(N.location+Pe,$/N.locationSize,re,V,Ae*de,(We+$/N.locationSize*Pe)*de,ve)}else{if(B.isInstancedBufferAttribute){for(let Ee=0;Ee<N.locationSize;Ee++)m(N.location+Ee,B.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ee=0;Ee<N.locationSize;Ee++)p(N.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Ee=0;Ee<N.locationSize;Ee++)E(N.location+Ee,$/N.locationSize,re,V,$*de,$/N.locationSize*Ee*de,ve)}}else if(H!==void 0){let V=H[J];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(N.location,V);break;case 3:i.vertexAttrib3fv(N.location,V);break;case 4:i.vertexAttrib4fv(N.location,V);break;default:i.vertexAttrib1fv(N.location,V)}}}}M()}function w(){P();for(let I in n){let D=n[I];for(let W in D){let L=D[W];for(let U in L){let q=L[U];for(let H in q)h(q[H].object),delete q[H];delete L[U]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let W in D){let L=D[W];for(let U in L){let q=L[U];for(let H in q)h(q[H].object),delete q[H];delete L[U]}}delete n[I.id]}function x(I){for(let D in n){let W=n[D];for(let L in W){let U=W[L];if(U[I.id]===void 0)continue;let q=U[I.id];for(let H in q)h(q[H].object),delete q[H];delete U[I.id]}}}function v(I){for(let D in n){let W=n[D],L=I.isInstancedMesh===!0?I.id:0,U=W[L];if(U!==void 0){for(let q in U){let H=U[q];for(let J in H)h(H[J].object),delete H[J];delete U[q]}delete W[L],Object.keys(W).length===0&&delete n[D]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function Zy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ti&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let v=x===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==Qn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Ky(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,_=m.clippingState||null;l.value=_,_=h(g,u,E,f);for(let w=0;w!==E;++w)_[w]=t[w];m.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,_=f;E!==y;++E,_+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Gf(i,e,t){return new Lo(i,{minFilter:Ii,generateMipmaps:e,type:ei,colorSpace:Gr,depthBuffer:t})}function Ho(i,e,t){return new ci({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:An,blending:fs,depthTest:!1,depthWrite:!1})}function i_(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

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
	`)}function s_(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function r_(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qy}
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
	`)}function zf(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vf(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===pl||f===ml)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Lo(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===pl||f===ml,y=f===ms||f===dr;if(g||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new nc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new nc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===pl?u.mapping=ms:f===ml&&(u.mapping=dr),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function a_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Br("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?Yr:qr,_=new E(Math.ceil(M/3)*6,1),w=_.array;if(y!==null){let x=y.array;m=y.version;for(let v=0,P=0;v<M;v+=3){let A=x[v+0],I=x[v+1],D=x[v+2];w[P++]=A,w[P++]=I,w[P++]=I,w[P++]=D,w[P++]=D,w[P++]=A}}else{m=p.version;for(let x=0,v=0;x<M;x+=3){let P=x+0,A=x+1,I=x+2;w[v++]=P,w[v++]=A,w[v++]=A,w[v++]=I,w[v++]=I,w[v++]=P}}_.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function c_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function h_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,e,t){let n=new WeakMap,s=new Ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let _=o.attributes.position.count*E,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*d),x=new Vr(b,_,w,d);x.type=Qn,x.needsUpdate=!0;let v=E*4;for(let A=0;A<d;A++){let I=p[A],D=m[A],W=M[A],L=_*w*4*A;for(let U=0;U<I.count;U++){let q=U*v;f===!0&&(s.fromBufferAttribute(I,U),b[L+q+0]=s.x,b[L+q+1]=s.y,b[L+q+2]=s.z,b[L+q+3]=0),g===!0&&(s.fromBufferAttribute(D,U),b[L+q+4]=s.x,b[L+q+5]=s.y,b[L+q+6]=s.z,b[L+q+7]=0),y===!0&&(s.fromBufferAttribute(W,U),b[L+q+8]=s.x,b[L+q+9]=s.y,b[L+q+10]=s.z,b[L+q+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Re(_,w)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function d_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function p_(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new T(h,d),f=new mo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],_=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let x=0;x<E.length;x++){let v=E[x];v.setSize&&v.setSize(w,b)}},this.setEffects=function(w){E=w,_=E.length>0&&E[0].isRenderPass===!0;let b=a.width,x=a.height;E.length>0&&o===null&&(o=new Un(b,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Un(b,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(P=>P.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Pi(b,x),r===!0&&(c.format=Li,c.type=gs)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(b,x),v&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===hi&&E.length===0)return!1;if(M=b,b!==null){let x=b.width,v=b.height;(a.width!==x||a.height!==v)&&this.setSize(x,v)}return _===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=hi,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=m,p=!0;let x=a,v=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(w,v,x,b),A.needsSwap!==!1&&(x=v,v=v===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},Et.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let P=f_[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(M),w.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wf[s];if(r===void 0&&(r=new Float32Array(s),Wf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ic(i,e){let t=Xf[e];t===void 0&&(t=new Int32Array(e),Xf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function __(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),en(t,n)}}function E_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),en(t,n)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;qf.set(n),i.uniformMatrix4fv(this.addr,!1,qf),en(t,n)}}function v_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function S_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function sc(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function P_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(dp):r=up,t.setTexture2D(e||r,s)}function I_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mp,s)}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(fp):r=gp,t.setTextureCube(e||r,s)}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pp,s)}function H_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return y_;case 35674:return __;case 35675:return E_;case 35676:return M_;case 5124:case 35670:return v_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return S_;case 5125:return T_;case 36294:return R_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function N_(i,e){i.uniform1fv(this.addr,e)}function B_(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function U_(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function F_(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function O_(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function k_(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G_(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z_(i,e){i.uniform1iv(this.addr,e)}function V_(i,e){i.uniform2iv(this.addr,e)}function W_(i,e){i.uniform3iv(this.addr,e)}function X_(i,e){i.uniform4iv(this.addr,e)}function q_(i,e){i.uniform1uiv(this.addr,e)}function Y_(i,e){i.uniform2uiv(this.addr,e)}function $_(i,e){i.uniform3uiv(this.addr,e)}function Z_(i,e){i.uniform4uiv(this.addr,e)}function J_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sc(dp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function K_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||mp,r[a])}function j_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sc(fp):a=gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Q_(i,e,t){let n=this.cache,s=e.length,r=ic(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||pp,r[a])}function eE(i){switch(i){case 5126:return N_;case 35664:return B_;case 35665:return U_;case 35666:return F_;case 35674:return O_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return z_;case 35667:case 35671:return V_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return $_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}function Zf(i,e){i.seq.push(e),i.map[e.id]=e}function tE(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),a=ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zf(t,c===void 0?new au(o,i,e):new lu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new cu(o),Zf(t,d)),t=d}}}function Jf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function sE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function rE(i){Et._getMatrix(Kf,Et.workingColorSpace,i);let e=`mat3( ${Kf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case zr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sE(i.getShaderSource(e),o)}else return r}function oE(i,e){let t=rE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function lE(i,e){let t=aE[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function cE(){Et.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function uE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Io(i){return i!==""}function Qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function hu(i){return i.replace(fE,pE)}function pE(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hu(t)}function tp(i){return i.replace(mE,gE)}function gE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function yE(i){return xE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function EE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_E[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function vE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ME[i.combine]||"ENVMAP_BLENDING_NONE"}function bE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=yE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=EE(t),d=vE(t),u=hE(t),f=uE(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),p.length>0&&(p+=`
`)):(y=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),p=[np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?mt.tonemapping_pars_fragment:"",t.toneMapping!==hi?lE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,oE("linearToOutputTexel",t.outputColorSpace),cE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=hu(a),a=Qf(a,t),a=ep(a,t),o=hu(o),o=Qf(o,t),o=ep(o,t),a=tp(a),o=tp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+a,E=m+p+o,_=Jf(s,s.VERTEX_SHADER,M),w=Jf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(_)||"",W=s.getShaderInfoLog(w)||"",L=I.trim(),U=D.trim(),q=W.trim(),H=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,w);else{let N=jf(s,_,"vertex"),B=jf(s,w,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+N+`
`+B)}else L!==""?it("WebGLProgram: Program Info Log:",L):(U===""||q==="")&&(J=!1);J&&(A.diagnostics={runnable:H,programLog:L,vertexShader:{log:U,prefix:y},fragmentShader:{log:q,prefix:p}})}s.deleteShader(_),s.deleteShader(w),x=new pr(s,g),v=dE(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,nE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}function SE(i){return i===Ki||i===Ao||i===Co}function TE(i,e,t,n,s,r){let a=new er,o=new uu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,P,A,I,D){let W=A.fog,L=I.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||U,q),J=u[x.type],N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&it("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=B!==void 0?B.length:0,$=0;L.morphAttributes.position!==void 0&&($=1),L.morphAttributes.normal!==void 0&&($=2),L.morphAttributes.color!==void 0&&($=3);let ce,z,re,de;if(J){let Ge=di[J];ce=Ge.vertexShader,z=Ge.fragmentShader}else{ce=x.vertexShader,z=x.fragmentShader;let Ge=o.getVertexShaderStage(x),At=o.getFragmentShaderStage(x);o.update(x,Ge,At),re=Ge.id,de=At.id}let ve=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),Ae=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,Pe=!!x.map,we=!!x.matcap,Se=!!H,ie=Se&&H.isPMREMTexture===!0,Q=!!x.aoMap,j=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,Ie=!!x.displacementMap,Te=!!x.emissiveMap,Ye=!!x.metalnessMap,Ve=!!x.roughnessMap,qe=x.anisotropy>0,k=x.clearcoat>0,st=x.diffuseRoughness>0,ke=x.dispersion>0,Qe=x.retroreflectivity>0,be=x.iridescence>0,te=x.sheen>0,ue=x.transmission>0,X=qe&&!!x.anisotropyMap,R=k&&!!x.clearcoatMap,S=k&&!!x.clearcoatNormalMap,Y=k&&!!x.clearcoatRoughnessMap,ae=st&&!!x.diffuseRoughnessMap,K=be&&!!x.iridescenceMap,pe=be&&!!x.iridescenceThicknessMap,xe=te&&!!x.sheenColorMap,he=te&&!!x.sheenRoughnessMap,fe=!!x.specularMap,De=!!x.specularColorMap,G=!!x.specularIntensityMap,ye=ue&&!!x.transmissionMap,me=ue&&!!x.thicknessMap,Ne=!!x.gradientMap,Le=!!x.alphaMap,He=x.alphaTest>0,et=!!x.alphaHash,dt=!!x.extensions,Ce=hi;x.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let nt=ie?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ut={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:z,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&I.instanceColor!==null,instancingMorph:Ae&&I.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pe,matcap:we,envMap:Se,envMapMode:Se&&H.mapping,envMapPMREM:ie,envMapMaxLod:ie?nt.length-1:null,envMapSize:ie?nt[0].width:null,aoMap:Q,lightMap:j,bumpMap:_e,normalMap:oe,displacementMap:Ie,emissiveMap:Te,normalMapObjectSpace:oe&&x.normalMapType===yf,normalMapTangentSpace:oe&&x.normalMapType===Ql,packedNormalMap:oe&&x.normalMapType===Ql&&SE(x.normalMap.format),metalnessMap:Ye,roughnessMap:Ve,anisotropy:qe,anisotropyMap:X,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:st,diffuseRoughnessMap:ae,dispersion:ke,retroreflection:Qe,iridescence:be,iridescenceMap:K,iridescenceThicknessMap:pe,sheen:te,sheenColorMap:xe,sheenRoughnessMap:he,specularMap:fe,specularColorMap:De,specularIntensityMap:G,transmission:ue,transmissionMap:ye,thicknessMap:me,gradientMap:Ne,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:Le,alphaTest:He,alphaHash:et,combine:x.combine,mapUv:Pe&&f(x.map.channel),aoMapUv:Q&&f(x.aoMap.channel),lightMapUv:j&&f(x.lightMap.channel),bumpMapUv:_e&&f(x.bumpMap.channel),normalMapUv:oe&&f(x.normalMap.channel),displacementMapUv:Ie&&f(x.displacementMap.channel),emissiveMapUv:Te&&f(x.emissiveMap.channel),metalnessMapUv:Ye&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:X&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:he&&f(x.sheenRoughnessMap.channel),specularMapUv:fe&&f(x.specularMap.channel),specularColorMapUv:De&&f(x.specularColorMap.channel),specularIntensityMapUv:G&&f(x.specularIntensityMap.channel),transmissionMapUv:ye&&f(x.transmissionMap.channel),thicknessMapUv:me&&f(x.thicknessMap.channel),alphaMapUv:Le&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(oe||qe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Pe||Le),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:$,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:D.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Pe&&x.map.isVideoTexture===!0&&Et.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&Et.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)v.push(P),v.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(v,x),m(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function p(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let v=u[x.type],P;if(v){let A=di[v];P=Uf.clone(A.uniforms)}else P=x.uniforms;return P}function E(x,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new bE(i,v,x,s),c.push(P),h.set(v,P)),P}function _(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function RE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function AE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(u,f,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,y,p,m){let M=o(u,f,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||AE),n.length>1&&n.sort(f||ip),s.length>1&&s.sort(f||ip)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function CE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new sp,i.set(n,[a])):s>=r.length?(a=new sp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function PE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new tt};break;case"SpotLight":t={position:new O,direction:new O,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function IE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function DE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HE(i){let e=new PE,t=IE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new It,a=new It;function o(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,M=0,E=0,_=0,w=0,b=0,x=0,v=0,P=0,A=0;c.sort(DE);for(let D=0,W=c.length;D<W;D++){let L=c[D],U=L.color,q=L.intensity,H=L.distance,J=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ki?J=L.shadow.map.texture:J=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*q,d+=U.g*q,u+=U.b*q;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],q);A++}else if(L.isSunLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,V=t.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=J;let $=B.getViewportCount();for(let ce=0;ce<$;ce++)n.sunShadowMatrix[y+ce]=B.getMatrix(ce),n.sunShadowCascade[y+ce]=B._cascadeData[ce];y+=$,g++}n.sun[f]=N,f++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let B=L.shadow,V=t.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=N,p++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(q),N.distance=H,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[M]=N;let B=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,B.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[M]=B.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=J,x++}M++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(U).multiplyScalar(q),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=N,E++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let B=L.shadow,V=t.get(L);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=N,m++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(q),N.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=N,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==E||I.hemiLength!==_||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==v||I.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=M,I.rectAreaLength=E,I.hemiLength=_,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=v,I.numLightProbes=A,n.version=LE++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let _=c[M];if(_.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(_.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function rp(i){let e=new HE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new rp(i),e.set(s,[o])):r>=a.length?(o=new rp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function kE(i,e,t){let n=new qi,s=new Re,r=new Re,a=new Ot,o=new Ka,l=new ja,c={},h=t.maxTextureSize,d={[Ji]:An,[An]:Ji,[Yt]:Yt},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:BE,fragmentShader:UE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new T(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let m=this.type;this.render=function(b,x,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===dl&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let W=m!==this.type;W&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=b.length;L<U;L++){let q=b[L],H=q.shadow;if(H===void 0){it("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=N,H.map===null||W===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===hr){if(q.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:Ki,type:ei,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Pi(s.x,s.y,Qn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else q.isPointLight?(H.map=new Lo(s.x),H.map.depthTexture=new Jr(s.x,jn)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new Pi(s.x,s.y,jn)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===Mo?(H.map.depthTexture.compareFunction=N?kh:Oh,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let B=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,v);let V=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let $=0;$<B;$++){let ce=H.getCamera($);if(q.isPointLight){let z=H.camera,re=H.matrix,de=q.distance||z.far;de!==z.far&&(z.far=de,z.updateProjectionMatrix()),Po.setFromMatrixPosition(q.matrixWorld),z.position.copy(Po),ou.copy(z.position),ou.add(FE[$]),z.up.copy(OE[$]),z.lookAt(ou),z.updateMatrixWorld(),re.makeTranslation(-Po.x,-Po.y,-Po.z),op.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(op,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,$),i.clear();else{$===0&&(i.setRenderTarget(H.map),i.clear());let z=H.getViewport($);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(a)}n=H.getFrustum($),_(x,v,ce,q,V,this.type)}H.isPointLightShadow!==!0&&this.type===hr&&M(H,v),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,I)};function M(b,x){let v=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:Ki,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function E(b,x,v,P){let A=null,I=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=v.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=A.uuid,W=x.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let U=L[W];U===void 0&&(U=A.clone(),L[W]=U,x.addEventListener("dispose",w)),A=U}if(A.visible=x.visible,A.wireframe=x.wireframe,P===hr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,v.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=v}return A}function _(b,x,v,P,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===hr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let L=e.update(b),U=b.material;if(Array.isArray(U)){let q=L.groups;for(let H=0,J=q.length;H<J;H++){let N=q[H],B=U[N.materialIndex];if(B&&B.visible){let V=E(b,B,P,I);b.onBeforeShadow(i,b,x,v,L,V,N),i.renderBufferDirect(v,null,L,V,b,N),b.onAfterShadow(i,b,x,v,L,V,N)}}}else if(U.visible){let q=E(b,U,P,I);b.onBeforeShadow(i,b,x,v,L,q,null),i.renderBufferDirect(v,null,L,q,b,null),b.onAfterShadow(i,b,x,v,L,q,null)}}let W=b.children;for(let L=0,U=W.length;L<U;L++)_(W[L],x,v,P,A,I)}function w(b){b.target.removeEventListener("dispose",w);for(let v in c){let P=c[v],A=b.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function GE(i,e){function t(){let G=!1,ye=new Ot,me=null,Ne=new Ot(0,0,0,0);return{setMask:function(Le){me!==Le&&!G&&(i.colorMask(Le,Le,Le,Le),me=Le)},setLocked:function(Le){G=Le},setClear:function(Le,He,et,dt,Ce){Ce===!0&&(Le*=dt,He*=dt,et*=dt),ye.set(Le,He,et,dt),Ne.equals(ye)===!1&&(i.clearColor(Le,He,et,dt),Ne.copy(ye))},reset:function(){G=!1,me=null,Ne.set(-1,0,0,0)}}}function n(){let G=!1,ye=!1,me=null,Ne=null,Le=null;return{setReversed:function(He){if(ye!==He){let et=e.get("EXT_clip_control");He?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ye=He;let dt=Le;Le=null,this.setClear(dt)}},getReversed:function(){return ye},setTest:function(He){He?Ee(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(He){me!==He&&!G&&(i.depthMask(He),me=He)},setFunc:function(He){if(ye&&(He=Cf[He]),Ne!==He){switch(He){case Ra:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=He}},setLocked:function(He){G=He},setClear:function(He){Le!==He&&(Le=He,ye&&(He=1-He),i.clearDepth(He))},reset:function(){G=!1,me=null,Ne=null,Le=null,ye=!1}}}function s(){let G=!1,ye=null,me=null,Ne=null,Le=null,He=null,et=null,dt=null,Ce=null;return{setTest:function(nt){G||(nt?Ee(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(nt){ye!==nt&&!G&&(i.stencilMask(nt),ye=nt)},setFunc:function(nt,ut,Ge){(me!==nt||Ne!==ut||Le!==Ge)&&(i.stencilFunc(nt,ut,Ge),me=nt,Ne=ut,Le=Ge)},setOp:function(nt,ut,Ge){(He!==nt||et!==ut||dt!==Ge)&&(i.stencilOp(nt,ut,Ge),He=nt,et=ut,dt=Ge)},setLocked:function(nt){G=nt},setClear:function(nt){Ce!==nt&&(i.clearStencil(nt),Ce=nt)},reset:function(){G=!1,ye=null,me=null,Ne=null,Le=null,He=null,et=null,dt=null,Ce=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,_=null,w=null,b=null,x=null,v=new tt(0,0,0),P=0,A=!1,I=null,D=null,W=null,L=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=J>=1):N.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=J>=2);let B=null,V={},$=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),z=new Ot().fromArray($),re=new Ot().fromArray(ce);function de(G,ye,me,Ne){let Le=new Uint8Array(4),He=i.createTexture();i.bindTexture(G,He),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<me;et++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ye+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return He}let ve={};ve[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc($s),_e(!1),oe(_h),Ee(i.CULL_FACE),Q(fs);function Ee(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function Ae(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function We(G,ye){return u[G]!==ye?(i.bindFramebuffer(G,ye),u[G]=ye,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Pe(G,ye){let me=g,Ne=!1;if(G){me=f.get(ye),me===void 0&&(me=[],f.set(ye,me));let Le=G.textures;if(me.length!==Le.length||me[0]!==i.COLOR_ATTACHMENT0){for(let He=0,et=Le.length;He<et;He++)me[He]=i.COLOR_ATTACHMENT0+He;me.length=Le.length,Ne=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(me)}function we(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let Se={[ps]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};Se[jd]=i.MIN,Se[Qd]=i.MAX;let ie={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(G,ye,me,Ne,Le,He,et,dt,Ce,nt){if(G===fs){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(Ee(i.BLEND),p=!0),G!==Zd){if(G!==m||nt!==A){if((M!==ps||w!==ps)&&(i.blendEquation(i.FUNC_ADD),M=ps,w=ps),nt)switch(G){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",G);break}else switch(G){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",G);break}E=null,_=null,b=null,x=null,v.set(0,0,0),P=0,m=G,A=nt}return}Le=Le||ye,He=He||me,et=et||Ne,(ye!==M||Le!==w)&&(i.blendEquationSeparate(Se[ye],Se[Le]),M=ye,w=Le),(me!==E||Ne!==_||He!==b||et!==x)&&(i.blendFuncSeparate(ie[me],ie[Ne],ie[He],ie[et]),E=me,_=Ne,b=He,x=et),(dt.equals(v)===!1||Ce!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Ce),v.copy(dt),P=Ce),m=G,A=!1}function j(G,ye){G.side===Yt?Ae(i.CULL_FACE):Ee(i.CULL_FACE);let me=G.side===An;ye&&(me=!me),_e(me),G.blending===ur&&G.transparent===!1?Q(fs):Q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Ne=G.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Te(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function oe(G){G!==Yd?(Ee(i.CULL_FACE),G!==D&&(G===_h?i.cullFace(i.BACK):G===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),D=G}function Ie(G){G!==W&&(H&&i.lineWidth(G),W=G)}function Te(G,ye,me){G?(Ee(i.POLYGON_OFFSET_FILL),(L!==ye||U!==me)&&(L=ye,U=me,a.getReversed()&&(ye=-ye,me=-me),i.polygonOffset(ye,me))):Ae(i.POLYGON_OFFSET_FILL)}function Ye(G){G?Ee(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function Ve(G){G===void 0&&(G=i.TEXTURE0+q-1),B!==G&&(i.activeTexture(G),B=G)}function qe(G,ye,me){me===void 0&&(B===null?me=i.TEXTURE0+q-1:me=B);let Ne=V[me];Ne===void 0&&(Ne={type:void 0,texture:void 0},V[me]=Ne),(Ne.type!==G||Ne.texture!==ye)&&(B!==me&&(i.activeTexture(me),B=me),i.bindTexture(G,ye||ve[G]),Ne.type=G,Ne.texture=ye)}function k(){let G=V[B];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Qe(){try{i.texSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function be(){try{i.texSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function X(){try{i.texStorage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function R(){try{i.texStorage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function S(){try{i.texImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Y(){try{i.texImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function ae(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function K(G,ye){d[G]!==ye&&(i.pixelStorei(G,ye),d[G]=ye)}function pe(G){z.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),z.copy(G))}function xe(G){re.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),re.copy(G))}function he(G,ye){let me=c.get(ye);me===void 0&&(me=new WeakMap,c.set(ye,me));let Ne=me.get(G);Ne===void 0&&(Ne=i.getUniformBlockIndex(ye,G.name),i.uniformBlockBinding(ye,Ne,Ne),me.set(G,Ne))}function fe(G,ye,me){let Le=c.get(ye).get(G);l[Le]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,me),l[Le]=me)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},B=null,V={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,_=null,w=null,b=null,x=null,v=new tt(0,0,0),P=0,A=!1,I=null,D=null,W=null,L=null,U=null,z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:Ae,bindFramebuffer:We,drawBuffers:Pe,useProgram:we,setBlending:Q,setMaterial:j,setFlipSided:_e,setCullFace:oe,setLineWidth:Ie,setPolygonOffset:Te,setScissorTest:Ye,activeTexture:Ve,bindTexture:qe,unbindTexture:k,compressedTexImage2D:st,compressedTexImage3D:ke,texImage2D:S,texImage3D:Y,pixelStorei:K,getParameter:ae,updateUBOMapping:he,uniformBlockBinding:fe,texStorage2D:X,texStorage3D:R,texSubImage2D:Qe,texSubImage3D:be,compressedTexSubImage2D:te,compressedTexSubImage3D:ue,scissor:pe,viewport:xe,reset:De}}function zE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):Js("canvas")}function M(R,S,Y){let ae=1,K=X(R);if((K.width>Y||K.height>Y)&&(ae=Y/Math.max(K.width,K.height)),ae<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let pe=Math.floor(ae*K.width),xe=Math.floor(ae*K.height);u===void 0&&(u=m(pe,xe));let he=S?m(pe,xe):u;return he.width=pe,he.height=xe,he.getContext("2d").drawImage(R,0,0,pe,xe),it("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+pe+"x"+xe+")."),he}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function E(R){return R.generateMipmaps}function _(R){i.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,Y,ae,K,pe=!1){if(R!==null){if(i[R]!==void 0)return i[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;ae&&(xe=e.get("EXT_texture_norm16"),xe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=S;if(S===i.RED&&(Y===i.FLOAT&&(he=i.R32F),Y===i.HALF_FLOAT&&(he=i.R16F),Y===i.UNSIGNED_BYTE&&(he=i.R8),Y===i.UNSIGNED_SHORT&&xe&&(he=xe.R16_EXT),Y===i.SHORT&&xe&&(he=xe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.R8UI),Y===i.UNSIGNED_SHORT&&(he=i.R16UI),Y===i.UNSIGNED_INT&&(he=i.R32UI),Y===i.BYTE&&(he=i.R8I),Y===i.SHORT&&(he=i.R16I),Y===i.INT&&(he=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(he=i.RG32F),Y===i.HALF_FLOAT&&(he=i.RG16F),Y===i.UNSIGNED_BYTE&&(he=i.RG8),Y===i.UNSIGNED_SHORT&&xe&&(he=xe.RG16_EXT),Y===i.SHORT&&xe&&(he=xe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RG8UI),Y===i.UNSIGNED_SHORT&&(he=i.RG16UI),Y===i.UNSIGNED_INT&&(he=i.RG32UI),Y===i.BYTE&&(he=i.RG8I),Y===i.SHORT&&(he=i.RG16I),Y===i.INT&&(he=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGB16UI),Y===i.UNSIGNED_INT&&(he=i.RGB32UI),Y===i.BYTE&&(he=i.RGB8I),Y===i.SHORT&&(he=i.RGB16I),Y===i.INT&&(he=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),Y===i.UNSIGNED_INT&&(he=i.RGBA32UI),Y===i.BYTE&&(he=i.RGBA8I),Y===i.SHORT&&(he=i.RGBA16I),Y===i.INT&&(he=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&xe&&(he=xe.RGB16_EXT),Y===i.SHORT&&xe&&(he=xe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),S===i.RGBA){let fe=pe?zr:Et.getTransfer(K);Y===i.FLOAT&&(he=i.RGBA32F),Y===i.HALF_FLOAT&&(he=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(he=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&xe&&(he=xe.RGBA16_EXT),Y===i.SHORT&&xe&&(he=xe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function x(R,S){let Y;return R?S===null||S===jn||S===gs?Y=i.DEPTH24_STENCIL8:S===Qn?Y=i.DEPTH32F_STENCIL8:S===fr&&(Y=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===gs?Y=i.DEPTH_COMPONENT24:S===Qn?Y=i.DEPTH_COMPONENT32F:S===fr&&(Y=i.DEPTH_COMPONENT16),Y}function v(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),y.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function I(R){W(R.target)}function D(R){L(R.target)}function W(R){R.removeEventListener("dispose",I),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",D),A(R),J(R)}function U(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):W(S))}g.clear(),d.clear()}function q(R){let S=n.get(R);if(S.__webglInit===void 0)return;let Y=R.source,ae=f.get(Y);if(ae){let K=ae[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(R),Object.keys(ae).length===0&&f.delete(Y)}n.remove(R)}function H(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let Y=R.source,ae=f.get(Y);delete ae[S.__cacheKey],a.memory.textures--}function J(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=R.depthTexture;if(Y&&Y.renderTarget===R&&W(Y),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let pe=0;pe<S.__webglFramebuffer[K].length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[K][pe]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ae=R.textures;for(let K=0,pe=ae.length;K<pe;K++){let xe=n.get(ae[K]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ae[K])}n.remove(R)}let N=0;function B(){N=0}function V(){return N}function $(R){N=R}function ce(){let R=N;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function z(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function re(R,S){let Y=n.get(R);if(R.isVideoTexture&&te(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){let ae=R.image;if(ae===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{j(Y,R,S);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function de(R,S){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){j(Y,R,S);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function ve(R,S){let Y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){j(Y,R,S);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function Ee(R,S){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){_e(Y,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let Ae={[ai]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},We={[cn]:i.NEAREST,[gf]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[gl]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Pe={[Ef]:i.NEVER,[Gh]:i.ALWAYS,[Mf]:i.LESS,[Oh]:i.LEQUAL,[vf]:i.EQUAL,[kh]:i.GEQUAL,[bf]:i.GREATER,[wf]:i.NOTEQUAL};function we(R,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===gl||S.magFilter===bo||S.magFilter===Ii||S.minFilter===Tn||S.minFilter===gl||S.minFilter===bo||S.minFilter===Ii)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ae[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ae[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ae[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,We[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,We[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==bo&&S.minFilter!==Ii||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(R,S){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",I),P(S));let ae=S.source,K=f.get(ae);K===void 0&&(K={},f.set(ae,K));let pe=z(S);if(pe!==R.__cacheKey){K[pe]===void 0&&(K[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),K[pe].usedTimes++;let xe=K[R.__cacheKey];xe!==void 0&&(K[R.__cacheKey].usedTimes--,xe.usedTimes===0&&H(S)),R.__cacheKey=pe,R.__webglTexture=K[pe].texture}return Y}function ie(R,S,Y){return Math.floor(Math.floor(R/Y)/S)}function Q(R,S,Y,ae){let pe=R.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ae,S.data);else{pe.sort((G,ye)=>G.start-ye.start);let xe=0;for(let G=1;G<pe.length;G++){let ye=pe[xe],me=pe[G],Ne=ye.start+ye.count,Le=ie(me.start,S.width,4),He=ie(ye.start,S.width,4);me.start<=Ne+1&&Le===He&&ie(me.start+me.count-1,S.width,4)===Le?ye.count=Math.max(ye.count,me.start+me.count-ye.start):(++xe,pe[xe]=me)}pe.length=xe+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),De=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,ye=pe.length;G<ye;G++){let me=pe[G],Ne=Math.floor(me.start/4),Le=Math.ceil(me.count/4),He=Ne%S.width,et=Math.floor(Ne/S.width),dt=Le,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,et),t.texSubImage2D(i.TEXTURE_2D,0,He,et,dt,Ce,Y,ae,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function j(R,S,Y){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let K=Se(R,S),pe=S.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+Y);let xe=n.get(pe);if(pe.version!==xe.__version||K===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Ce=Et.getPrimaries(Et.workingColorSpace),nt=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),ut=S.colorSpace===Di||Ce===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let fe=M(S.image,!1,s.maxTextureSize);fe=ue(S,fe);let De=r.convert(S.format,S.colorSpace),G=r.convert(S.type),ye=b(S.internalFormat,De,G,S.normalized,S.colorSpace,S.isVideoTexture);we(ae,S);let me,Ne=S.mipmaps,Le=S.isVideoTexture!==!0,He=xe.__version===void 0||K===!0,et=pe.dataReady,dt=v(S,fe);if(S.isDepthTexture)ye=x(S.format===Li,S.type),He&&(Le?t.texStorage2D(i.TEXTURE_2D,1,ye,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,De,G,null));else if(S.isDataTexture)if(Ne.length>0){Le&&He&&t.texStorage2D(i.TEXTURE_2D,dt,ye,Ne[0].width,Ne[0].height);for(let Ce=0,nt=Ne.length;Ce<nt;Ce++)me=Ne[Ce],Le?et&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,De,G,me.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,me.width,me.height,0,De,G,me.data);S.generateMipmaps=!1}else Le?(He&&t.texStorage2D(i.TEXTURE_2D,dt,ye,fe.width,fe.height),et&&Q(S,fe,De,G)):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,De,G,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Le&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ye,Ne[0].width,Ne[0].height,fe.depth);for(let Ce=0,nt=Ne.length;Ce<nt;Ce++)if(me=Ne[Ce],S.format!==ti)if(De!==null)if(Le){if(et)if(S.layerUpdates.size>0){let ut=jh(me.width,me.height,S.format,S.type);for(let Ge of S.layerUpdates){let At=me.data.subarray(Ge*ut/me.data.BYTES_PER_ELEMENT,(Ge+1)*ut/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Ge,me.width,me.height,1,De,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,me.width,me.height,fe.depth,De,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,me.width,me.height,fe.depth,0,me.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?et&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,me.width,me.height,fe.depth,De,G,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,me.width,me.height,fe.depth,0,De,G,me.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Le&&He&&t.texStorage2D(i.TEXTURE_2D,dt,ye,Ne[0].width,Ne[0].height);for(let Ce=0,nt=Ne.length;Ce<nt;Ce++)me=Ne[Ce],S.format!==ti?De!==null?Le?et&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,De,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ye,me.width,me.height,0,me.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?et&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,me.width,me.height,De,G,me.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,me.width,me.height,0,De,G,me.data)}else if(S.isDataArrayTexture)if(Le){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ye,fe.width,fe.height,fe.depth),et)if(S.layerUpdates.size>0){let Ce=jh(fe.width,fe.height,S.format,S.type);for(let nt of S.layerUpdates){let ut=fe.data.subarray(nt*Ce/fe.data.BYTES_PER_ELEMENT,(nt+1)*Ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,fe.width,fe.height,1,De,G,ut)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,De,G,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,fe.width,fe.height,fe.depth,0,De,G,fe.data);else if(S.isData3DTexture)Le?(He&&t.texStorage3D(i.TEXTURE_3D,dt,ye,fe.width,fe.height,fe.depth),et&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,De,G,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,fe.width,fe.height,fe.depth,0,De,G,fe.data);else if(S.isFramebufferTexture){if(He)if(Le)t.texStorage2D(i.TEXTURE_2D,dt,ye,fe.width,fe.height);else{let Ce=fe.width,nt=fe.height;for(let ut=0;ut<dt;ut++)t.texImage2D(i.TEXTURE_2D,ut,ye,Ce,nt,0,De,G,null),Ce>>=1,nt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),fe.parentNode!==Ce){Ce.appendChild(fe),d.add(S),Ce.onpaint=nt=>{let ut=nt.changedElements;for(let Ge of d)ut.includes(Ge.image)&&(Ge.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let ut=i.RGBA,Ge=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Ge,At,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Le&&He){let Ce=X(Ne[0]);t.texStorage2D(i.TEXTURE_2D,dt,ye,Ce.width,Ce.height)}for(let Ce=0,nt=Ne.length;Ce<nt;Ce++)me=Ne[Ce],Le?et&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,De,G,me):t.texImage2D(i.TEXTURE_2D,Ce,ye,De,G,me);S.generateMipmaps=!1}else if(Le){if(He){let Ce=X(fe);t.texStorage2D(i.TEXTURE_2D,dt,ye,Ce.width,Ce.height)}et&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,G,fe)}else t.texImage2D(i.TEXTURE_2D,0,ye,De,G,fe);E(S)&&S.mipmapsAutoUpdate===!0&&_(ae),xe.__version=pe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function _e(R,S,Y){if(S.image.length!==6)return;let ae=Se(R,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+Y);let pe=n.get(K);if(K.version!==pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);let xe=Et.getPrimaries(Et.workingColorSpace),he=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),fe=S.colorSpace===Di||xe===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let De=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let Ge=0;Ge<6;Ge++)!De&&!G?ye[Ge]=M(S.image[Ge],!0,s.maxCubemapSize):ye[Ge]=G?S.image[Ge].image:S.image[Ge],ye[Ge]=ue(S,ye[Ge]);let me=ye[0],Ne=r.convert(S.format,S.colorSpace),Le=r.convert(S.type),He=b(S.internalFormat,Ne,Le,S.normalized,S.colorSpace),et=S.isVideoTexture!==!0,dt=pe.__version===void 0||ae===!0,Ce=K.dataReady,nt=v(S,me);we(i.TEXTURE_CUBE_MAP,S);let ut;if(S.isDepthTexture){if(He=x(S.format===Li,S.type),dt)if(et)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,me.width,me.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,me.width,me.height,0,Ne,Le,null)}else if(De){et&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,He,me.width,me.height);for(let Ge=0;Ge<6;Ge++){ut=ye[Ge].mipmaps;for(let At=0;At<ut.length;At++){let rn=ut[At];S.format!==ti?Ne!==null?et?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,rn.width,rn.height,Ne,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,He,rn.width,rn.height,0,rn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,0,0,rn.width,rn.height,Ne,Le,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At,He,rn.width,rn.height,0,Ne,Le,rn.data)}}}else{if(ut=S.mipmaps,et&&dt){ut.length>0&&nt++;let Ge=X(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,He,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(G){et?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ye[Ge].width,ye[Ge].height,Ne,Le,ye[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,ye[Ge].width,ye[Ge].height,0,Ne,Le,ye[Ge].data);for(let At=0;At<ut.length;At++){let Ui=ut[At].image[Ge].image;et?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,Ui.width,Ui.height,Ne,Le,Ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,He,Ui.width,Ui.height,0,Ne,Le,Ui.data)}}else{et?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ne,Le,ye[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,He,Ne,Le,ye[Ge]);for(let At=0;At<ut.length;At++){let rn=ut[At];et?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,0,0,Ne,Le,rn.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,At+1,He,Ne,Le,rn.image[Ge])}}}E(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),pe.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function oe(R,S,Y,ae,K,pe){let xe=r.convert(Y.format,Y.colorSpace),he=r.convert(Y.type),fe=b(Y.internalFormat,xe,he,Y.normalized,Y.colorSpace),De=n.get(S),G=n.get(Y);if(G.__renderTarget=S,!De.__hasExternalTextures){let ye=Math.max(1,S.width>>pe),me=Math.max(1,S.height>>pe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,pe,fe,ye,me,S.depth,0,xe,he,null):t.texImage2D(K,pe,fe,ye,me,0,xe,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,G.__webglTexture,0,Qe(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,G.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(R,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ae=S.depthTexture,K=ae&&ae.isDepthTexture?ae.type:null,pe=x(S.stencilBuffer,K),xe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(S),pe,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(S),pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,R)}else{let ae=S.textures;for(let K=0;K<ae.length;K++){let pe=ae[K],xe=r.convert(pe.format,pe.colorSpace),he=r.convert(pe.type),fe=b(pe.internalFormat,xe,he,pe.normalized,pe.colorSpace);be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(S),fe,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(R,S,Y){let ae=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let pe=ae?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||pe.width!==S.width||pe.height!==S.height)&&(pe.width=S.width,pe.height=S.height,S.depthTexture.needsUpdate=!0),ae?Ee(S.depthTexture,0):re(S.depthTexture,0);let xe=K.__webglTexture,he=Qe(S),fe=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,De=S.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ti)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,xe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,xe,0);else if(S.depthTexture.format===Li)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,De,fe,xe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,De,fe,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(R){let S=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",K)};ae.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=ae}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)Te(S.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?Te(S.__webglFramebuffer[0],R,0):Te(S.__webglFramebuffer,R,0);else if(Y){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),Ie(S.__webglDepthbuffer[ae],R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ie(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,S,Y){let ae=n.get(R);S!==void 0&&oe(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ye(R)}function qe(R){let S=R.texture,Y=n.get(R),ae=n.get(S);R.addEventListener("dispose",D),P(R);let K=R.textures,pe=R.isWebGLCubeRenderTarget===!0,xe=K.length>1;if(xe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,a.memory.textures++),pe){Y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(S.mipmaps.length>0){Y.__webglFramebuffer[he]=[];for(let fe=0;fe<S.mipmaps.length;fe++)Y.__webglFramebuffer[he][fe]=i.createFramebuffer()}else Y.__webglFramebuffer[he]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let he=0;he<S.mipmaps.length;he++)Y.__webglFramebuffer[he]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(xe)for(let he=0,fe=K.length;he<fe;he++){let De=n.get(K[he]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let he=0;he<K.length;he++){let fe=K[he];Y.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[he]);let De=r.convert(fe.format,fe.colorSpace),G=r.convert(fe.type),ye=b(fe.internalFormat,De,G,fe.normalized,fe.colorSpace,R.isXRRenderTarget===!0),me=Qe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Y.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),we(i.TEXTURE_CUBE_MAP,S);for(let he=0;he<6;he++)if(S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)oe(Y.__webglFramebuffer[he][fe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else oe(Y.__webglFramebuffer[he],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);E(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let he=0,fe=K.length;he<fe;he++){let De=K[he],G=n.get(De),ye=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,G.__webglTexture),we(ye,De),oe(Y.__webglFramebuffer,R,De,i.COLOR_ATTACHMENT0+he,ye,0),E(De)&&_(ye)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ae.__webglTexture),we(he,S),S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)oe(Y.__webglFramebuffer[fe],R,S,i.COLOR_ATTACHMENT0,he,fe);else oe(Y.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,he,0);E(S)?_(he):S.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ye(R)}function k(R){let S=R.textures;for(let Y=0,ae=S.length;Y<ae;Y++){let K=S[Y];if(E(K)&&K.mipmapsAutoUpdate===!0){let pe=w(R),xe=n.get(K).__webglTexture;t.bindTexture(pe,xe),_(pe),t.unbindTexture()}}}let st=[];function ke(R){if(R.samples>0){if(be(R)===!1){let S=R.textures,Y=R.width,ae=R.height,K=i.COLOR_BUFFER_BIT,pe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(R),he=S.length>1;if(he)for(let De=0;De<S.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let De=0;De<S.length;De++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[De]);let G=n.get(S[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,K,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+De),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&st.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<S.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,xe.__webglColorRenderbuffer[De]);let G=n.get(S[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qe(R){return Math.min(s.maxSamples,R.samples)}function be(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function te(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ue(R,S){let Y=R.colorSpace,ae=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==Gr&&Y!==Di&&(Et.getTransfer(Y)===Tt?(ae!==ti||K!==Pn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Y)),S}function X(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=B,this.getTextureUnits=V,this.setTextureUnits=$,this.setTexture2D=re,this.setTexture2DArray=de,this.setTexture3D=ve,this.setTextureCube=Ee,this.rebindTextures=Ve,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=be,this.dispose=U}function VE(i,e){function t(n,s=Di){let r,a=Et.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===xl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===ti)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===wo||n===So||n===To||n===Ro)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===wl||n===Sl||n===Tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Ao||n===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Al)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Hl||n===Nl||n===Bl||n===Ul||n===Fl||n===Ol||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===$l||n===Zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Co||n===jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function YE(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Zh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,_=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(qE.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $E(i,e,t,n){let s={},r={};function a(M,E){let _=E.program;n.uniformBlockBinding(M,_,s[M.id])}function o(M,E){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(M,w);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),_=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=_.length;b<x;b++){let v=_[b];if(Array.isArray(v))for(let P=0,A=v.length;P<A;P++)h(v[P],b,P,w);else h(v,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,_,w){if(u(M,E,_,w)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let P=0;P<x.length;P++){let A=x[P],I=y(A,!0);d(A,M.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,_){typeof M=="number"||typeof M=="boolean"?E[_]=M:M.isMatrix3?(E[_]=M.elements[0],E[_+1]=M.elements[1],E[_+2]=M.elements[2],E[_+3]=0,E[_+4]=M.elements[3],E[_+5]=M.elements[4],E[_+6]=M.elements[5],E[_+7]=0,E[_+8]=M.elements[6],E[_+9]=M.elements[7],E[_+10]=M.elements[8],E[_+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-_),_):M.toArray(E,_)}function u(M,E,_,w){let b=M.value,x=E+"_"+_;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let v=w[x],P=!1;for(let A=0;A<b.length;A++)f(b[A],v,A)===!0&&(P=!0);return P}return f(b,w,x)}function f(M,E,_){if(E[_]===void 0)return typeof M=="number"||typeof M=="boolean"?E[_]=M:ArrayBuffer.isView(M)?E[_]=M.slice():E[_]=M.clone(),!0;{let w=E[_];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return E[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let E=M.uniforms,_=0,w=16;for(let x=0,v=E.length;x<v;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,I=P.length;A<I;A++){let D=P[A],W=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(E[x])||Array.isArray(D.value),U=_;for(let H=0,J=W.length;H<J;H++){let N=W[H],B=y(N,L),V=_%w,$=V%B.boundary,ce=V+$;_+=$,ce!==0&&w-ce<B.storage&&(_+=w-ce),H===0&&(U=_),_+=B.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((_-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let b=_%w;return b>0&&(_+=w-b),M.__size=_,M.__cache={},this}function y(M,E){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):it("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function JE(){return ui===null&&(ui=new Oa(ZE,16,16,Ki,ei),ui.name="DFG_LUT",ui.minFilter=Tn,ui.magFilter=Tn,ui.wrapS=Cn,ui.wrapT=Cn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var fg,pg,mg,gg,xg,yg,_g,Eg,Mg,vg,bg,wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Ey,My,vy,by,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,Ny,By,Uy,Fy,Oy,ky,Gy,zy,Vy,Wy,Xy,mt,ze,di,ec,qy,lp,Lo,kf,jy,Qy,cp,hp,e_,t_,n_,nc,f_,up,dp,fp,pp,mp,gp,Wf,Xf,qf,Yf,$f,au,lu,cu,ru,pr,nE,iE,Kf,aE,tc,fE,mE,xE,_E,ME,wE,uu,du,LE,BE,UE,FE,OE,op,Po,ou,WE,XE,fu,pu,qE,xp,ZE,ui,Do,No=Oi(()=>{su();su();fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,Eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,Ug=`vec3 transformedNormal = objectNormal;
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,hx=`uniform sampler2D dfgLUT;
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
}`,ux=`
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ux=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Hy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define TOON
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
}`,Oy=`#define TOON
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
}`,ky=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:xg,alphatest_pars_fragment:yg,aomap_fragment:_g,aomap_pars_fragment:Eg,batching_pars_vertex:Mg,batching_vertex:vg,begin_vertex:bg,beginnormal_vertex:wg,bsdfs:Sg,iridescence_fragment:Tg,bumpmap_pars_fragment:Rg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:Hg,color_vertex:Ng,common:Bg,defaultnormal_vertex:Ug,displacementmap_pars_vertex:Fg,displacementmap_vertex:Og,emissivemap_fragment:kg,emissivemap_pars_fragment:Gg,colorspace_fragment:zg,colorspace_pars_fragment:Vg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:qg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:sx,envmap_vertex:$g,fog_vertex:Zg,fog_pars_vertex:Jg,fog_fragment:Kg,fog_pars_fragment:jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:dx,lights_fragment_end:fx,lightprobes_pars_fragment:px,logdepthbuf_fragment:mx,logdepthbuf_pars_fragment:gx,logdepthbuf_pars_vertex:xx,logdepthbuf_vertex:yx,map_fragment:_x,map_pars_fragment:Ex,map_particle_fragment:Mx,map_particle_pars_fragment:vx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:wx,morphinstance_vertex:Sx,morphcolor_vertex:Tx,morphnormal_vertex:Rx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Cx,normal_fragment_begin:Px,normal_fragment_maps:Ix,normal_pars_fragment:Lx,normal_pars_vertex:Dx,normal_vertex:Hx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Bx,clearcoat_normal_fragment_maps:Ux,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Ox,opaque_fragment:kx,packing:Gx,premultiplied_alpha_fragment:zx,project_vertex:Vx,dithering_fragment:Wx,dithering_pars_fragment:Xx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Yx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Zx,shadowmap_vertex:Jx,shadowmask_pars_fragment:Kx,skinbase_vertex:jx,skinning_pars_vertex:Qx,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:oy,transmission_pars_fragment:ay,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:hy,worldpos_vertex:uy,background_vert:dy,background_frag:fy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:yy,depth_frag:_y,distance_vert:Ey,distance_frag:My,equirect_vert:vy,equirect_frag:by,linedashed_vert:wy,linedashed_frag:Sy,meshbasic_vert:Ty,meshbasic_frag:Ry,meshlambert_vert:Ay,meshlambert_frag:Cy,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Hy,meshphong_frag:Ny,meshphysical_vert:By,meshphysical_frag:Uy,meshtoon_vert:Fy,meshtoon_frag:Oy,points_vert:ky,points_frag:Gy,shadow_vert:zy,shadow_frag:Vy,sprite_vert:Wy,sprite_frag:Xy},ze={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},di={basic:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:vn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:vn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new tt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:vn([ze.points,ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:vn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:vn([ze.common,ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:vn([ze.sprite,ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:vn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:vn([ze.lights,ze.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};ec={r:0,b:0,g:0},qy=new It,lp=new lt;lp.set(-1,0,0,0,1,0,0,0,1);Lo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:fs});r.uniforms.tEquirect.value=t;let a=new T(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tn),new lr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kf=256,jy=3,Qy=20,cp=256,hp=16,e_=3,t_=new O,n_=new tt,nc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new T(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=t_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(n_));let p=new lr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Xh(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===dr?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Gf(e,!1,!1),n=Math.log2(e)-jy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=s_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-e_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};f_={[Sh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};up=new _n,dp=new Pi(1,1),fp=new Jr(1),pp=new Vr,mp=new Fa,gp=new Zr,Wf=[],Xf=[],qf=new Float32Array(16),Yf=new Float32Array(9),$f=new Float32Array(4);au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=H_(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eE(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};nE=37297,iE=0;Kf=new lt;aE={[Sh]:"Linear",[Th]:"Reinhard",[Rh]:"Cineon",[vo]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Ah]:"Custom"};tc=new O;fE=/^[ \t]*#include +<([\w\d./]+)>/gm;mE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;xE={[Mo]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};_E={[dr]:"ENVMAP_MODE_REFRACTION"};ME={[fl]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};wE=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=wE++,this.code=e,this.usedTimes=0}};LE=0;BE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UE=`uniform sampler2D shadow_pass;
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
}`,FE=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],OE=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],op=new It,Po=new O,ou=new O;WE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XE=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:WE,fragmentShader:XE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new T(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new fu,m={},M=t.getContextAttributes(),E=null,_=null,w=[],b=[],x=new Re,v=null,P=null,A=new Sn;A.viewport=new Ot;let I=new Sn;I.viewport=new Ot;let D=[A,I],W=new hl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let re=w[z];return re===void 0&&(re=new tr,w[z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(z){let re=w[z];return re===void 0&&(re=new tr,w[z]=re),re.getGripSpace()},this.getHand=function(z){let re=w[z];return re===void 0&&(re=new tr,w[z]=re),re.getHandSpace()};function q(z){let re=b.indexOf(z.inputSource);if(re===-1)return;let de=w[re];de!==void 0&&(de.update(z.inputSource,z.frame,c||a),de.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",J);for(let z=0;z<w.length;z++){let re=b[z];re!==null&&(b[z]=null,w[z].disconnect(re))}L=null,U=null,p.reset();for(let z in m)delete m[z];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ve=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Li:Ti,ve=M.stencil?gs:jn);let Ae={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ae),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Un(u.textureWidth,u.textureHeight,{format:ti,type:Pn,depthTexture:new Pi(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Un(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(z){for(let re=0;re<z.removed.length;re++){let de=z.removed[re],ve=b.indexOf(de);ve>=0&&(b[ve]=null,w[ve].disconnect(de))}for(let re=0;re<z.added.length;re++){let de=z.added[re],ve=b.indexOf(de);if(ve===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=b.length){b.push(de),ve=Ae;break}else if(b[Ae]===null){b[Ae]=de,ve=Ae;break}if(ve===-1)break}let Ee=w[ve];Ee&&Ee.connect(de)}}function N(z,re){re===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(re.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let re=z.near,de=z.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(de=p.depthFar)),W.near=I.near=A.near=re,W.far=I.far=A.far=de,(L!==W.near||U!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,U=W.far),W.layers.mask=z.layers.mask|6,A.layers.mask=W.layers.mask&-5,I.layers.mask=W.layers.mask&-3;let ve=z.parent,Ee=W.cameras;N(W,ve);for(let Ae=0;Ae<Ee.length;Ae++)N(Ee[Ae],ve);W.projectionMatrix.copy(A.projectionMatrix),W.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),B(z,W,ve)};function B(z,re,de){de===null?z.matrix.copy(re.matrixWorld):(z.matrix.copy(de.matrixWorld),z.matrix.invert(),z.matrix.multiply(re.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(re.projectionMatrix),z.projectionMatrixInverse.copy(re.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=js*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(z){return m[z]};let V=null;function $(z,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ve=!1;de.length!==W.cameras.length&&(W.cameras.length=0,ve=!0);for(let Pe=0;Pe<de.length;Pe++){let we=de[Pe],Se=null;if(f!==null)Se=f.getViewport(we);else{let Q=d.getViewSubImage(u,we);Se=Q.viewport,Pe===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let ie=D[Pe];ie===void 0&&(ie=new Sn,ie.layers.enable(Pe),ie.viewport=new Ot,D[Pe]=ie),ie.matrix.fromArray(we.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(we.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Se.x,Se.y,Se.width,Se.height),Pe===0&&(W.matrix.copy(ie.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),ve===!0&&W.cameras.push(ie)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Pe=d.getDepthInformation(de[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,s.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<de.length;Pe++){let we=de[Pe].camera;if(we){let Se=m[we];Se||(Se=new Kr,m[we]=Se);let ie=d.getCameraImage(we);Se.sourceTexture=ie}}}}for(let de=0;de<w.length;de++){let ve=b[de],Ee=w[de];ve!==null&&Ee!==void 0&&Ee.update(ve,re,c||a)}V&&V(z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let ce=new ap;ce.setAnimationLoop($),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},qE=new It,xp=new lt;xp.set(-1,0,0,0,1,0,0,0,1);ZE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;Do=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([vl,Ml,El]),m=new Set([Pn,jn,fr,gs,yl,_l]),M=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,x=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,W=null,L=null,U=null;this._outputColorSpace=pt;let q=0,H=0,J=null,N=-1,B=null,V=new Ot,$=new Ot,ce=null,z=new tt(0),re=0,de=t.width,ve=t.height,Ee=1,Ae=null,We=null,Pe=new Ot(0,0,de,ve),we=new Ot(0,0,de,ve),Se=!1,ie=new qi,Q=new ka,j=!1,_e=!1,oe=new It,Ie=new O,Te=new Ot,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function qe(){return J===null?Ee:1}let k=n;function st(C,Z){return t.getContext(C,Z)}let ke,Qe,be,te,ue,X,R,S,Y,ae,K,pe,xe,he,fe,De,G,ye,me,Ne,Le,He,et;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),k===null){let Z="webgl2";if(k=st(Z,C),k===null)throw st(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),ot("WebGLRenderer: "+C.message),C}function dt(){ke=new a_(k),ke.init(),Le=new VE(k,ke),Qe=new Jy(k,ke,e,Le),be=new GE(k,ke),Qe.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),W=k.createFramebuffer(),L=k.createFramebuffer(),U=k.createFramebuffer(),te=new h_(k),ue=new RE,X=new zE(k,ke,be,ue,Qe,Le,te),R=new o_(A),S=new dg(k),He=new $y(k,S),Y=new l_(k,S,te,He),ae=new d_(k,Y,S,He,te),ye=new u_(k,Qe,X),fe=new Ky(ue),K=new TE(A,R,ke,Qe,He,fe),pe=new YE(A,ue),xe=new CE,he=new NE(ke),G=new Yy(A,R,be,ae,g,l),De=new kE(A,ae,Qe),et=new $E(k,te,Qe,be),me=new Zy(k,ke,te),Ne=new c_(k,ke,te),te.programs=K.programs,A.capabilities=Qe,A.extensions=ke,A.properties=ue,A.renderLists=xe,A.shadowMap=De,A.state=be,A.info=te}y!==Pn&&(P=new p_(y,t.width,t.height,o,s,r));let Ce=new pu(A,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let C=ke.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ke.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(C){C!==void 0&&(Ee=C,this.setSize(de,ve,!1))},this.getSize=function(C){return C.set(de,ve)},this.setSize=function(C,Z,le=!0){if(Ce.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}de=C,ve=Z,t.width=Math.floor(C*Ee),t.height=Math.floor(Z*Ee),le===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(de*Ee,ve*Ee).floor()},this.setDrawingBufferSize=function(C,Z,le){de=C,ve=Z,Ee=le,t.width=Math.floor(C*le),t.height=Math.floor(Z*le),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===Pn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(Pe)},this.setViewport=function(C,Z,le,ne){C.isVector4?Pe.set(C.x,C.y,C.z,C.w):Pe.set(C,Z,le,ne),be.viewport(V.copy(Pe).multiplyScalar(qe()).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,Z,le,ne){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,Z,le,ne),be.scissor($.copy(we).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){be.setScissorTest(Se=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){We=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,le=!0){let ne=0;if(C){let se=!1;if(J!==null){let Ue=J.texture.format;se=p.has(Ue)}if(se){let Ue=J.texture.type,$e=m.has(Ue),Be=G.getClearColor(),Xe=G.getClearAlpha(),Ke=Be.r,ht=Be.g,yt=Be.b;$e?(M[0]=Ke,M[1]=ht,M[2]=yt,M[3]=Xe,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=Ke,E[1]=ht,E[2]=yt,E[3]=Xe,k.clearBufferiv(k.COLOR,0,E))}else ne|=k.COLOR_BUFFER_BIT}Z&&(ne|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&k.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),G.dispose(),xe.dispose(),he.dispose(),X.dispose(),ue.dispose(),R.dispose(),ae.dispose(),Y.dispose(),He.dispose(),et.dispose(),K.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",ju),Ce.removeEventListener("sessionend",Qu),ss.stop()};function nt(C){C.preventDefault(),Vh("WebGLRenderer: Context Lost."),I=!0}function ut(){Vh("WebGLRenderer: Context Restored."),I=!1;let C=te.autoReset,Z=De.enabled,le=De.autoUpdate,ne=De.needsUpdate,se=De.type;dt(),te.autoReset=C,De.enabled=Z,De.autoUpdate=le,De.needsUpdate=ne,De.type=se}function Ge(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let Z=C.target;Z.removeEventListener("dispose",At),rn(Z)}function rn(C){Ui(C),ue.remove(C)}function Ui(C){let Z=ue.get(C).programs;Z!==void 0&&(Z.forEach(function(le){K.releaseProgram(le)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,le,ne,se,Ue){Z===null&&(Z=Ye);let $e=se.isMesh&&se.matrixWorld.determinantAffine()<0,Be=Om(C,Z,le,ne,se);be.setMaterial(ne,$e);let Xe=le.index,Ke=1;if(ne.wireframe===!0){if(Xe=Y.getWireframeAttribute(le),Xe===void 0)return;Ke=2}let ht=le.drawRange,yt=le.attributes.position,Ze=ht.start*Ke,_t=(ht.start+ht.count)*Ke;Ue!==null&&(Ze=Math.max(Ze,Ue.start*Ke),_t=Math.min(_t,(Ue.start+Ue.count)*Ke)),Xe!==null?(Ze=Math.max(Ze,0),_t=Math.min(_t,Xe.count)):yt!=null&&(Ze=Math.max(Ze,0),_t=Math.min(_t,yt.count));let Zt=_t-Ze;if(Zt<0||Zt===1/0)return;He.setup(se,ne,Be,le,Xe);let Nt,Dt=me;if(Xe!==null&&(Nt=S.get(Xe),Dt=Ne,Dt.setIndex(Nt)),se.isMesh)ne.wireframe===!0?(be.setLineWidth(ne.wireframeLinewidth*qe()),Dt.setMode(k.LINES)):Dt.setMode(k.TRIANGLES);else if(se.isLine){let mn=ne.linewidth;mn===void 0&&(mn=1),be.setLineWidth(mn*qe()),se.isLineSegments?Dt.setMode(k.LINES):se.isLineLoop?Dt.setMode(k.LINE_LOOP):Dt.setMode(k.LINE_STRIP)}else se.isPoints?Dt.setMode(k.POINTS):se.isSprite&&Dt.setMode(k.TRIANGLES);if(se.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Dt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let mn=se._multiDrawStarts,Je=se._multiDrawCounts,wn=se._multiDrawCount,wt=Xe?S.get(Xe).bytesPerElement:1,rs=ue.get(ne).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)rs.setValue(k,"_gl_DrawID",gn),Dt.render(mn[gn]/wt,Je[gn])}else if(se.isInstancedMesh)Dt.renderInstances(Ze,Zt,se.count);else if(le.isInstancedBufferGeometry){let mn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Je=Math.min(le.instanceCount,mn);Dt.renderInstances(Ze,Zt,Je)}else Dt.render(Ze,Zt)};function Ku(C,Z,le,ne){D!==null&&C.isNodeMaterial&&D.setObject(ne,C),j===!0&&fe.setState(C,le,!1),C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Cr(C,Z,ne),C.side=Ji,C.needsUpdate=!0,Cr(C,Z,ne),C.side=Yt):Cr(C,Z,ne)}this.compile=function(C,Z,le=null){le===null&&(le=C),D!==null&&D.renderStart(C,Z,le),b=he.get(le),b.init(Z),v.push(b),le.traverseVisible(function(se){se.isLight&&se.layers.test(Z.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),C!==le&&C.traverseVisible(function(se){se.isLight&&se.layers.test(Z.layers)&&(b.pushLight(se),se.castShadow&&b.pushShadow(se))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),_e=this.localClippingEnabled,j=fe.init(this.clippingPlanes,_e),j===!0&&fe.setGlobalState(this.clippingPlanes,Z),D!==null&&De.render(b.state.shadowsArray,le,Z);let ne=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let Be=Ue[$e];Ku(Be,le,Z,se),ne.add(Be)}else Ku(Ue,le,Z,se),ne.add(Ue)}),b=v.pop(),D!==null&&D.renderEnd(),ne},this.compileAsync=function(C,Z,le=null){let ne=this.compile(C,Z,le);return new Promise(se=>{function Ue(){if(ne.forEach(function($e){let Xe=ue.get($e).currentProgram;(Xe===void 0||Xe.isReady())&&ne.delete($e)}),ne.size===0){se(C);return}setTimeout(Ue,10)}ke.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Dc=null;function Um(C){Dc&&Dc(C)}function ju(){ss.stop()}function Qu(){ss.start()}let ss=new ap;ss.setAnimationLoop(Um),typeof self!="undefined"&&ss.setContext(self),this.setAnimationLoop=function(C){Dc=C,Ce.setAnimationLoop(C),C===null?ss.stop():ss.start()},Ce.addEventListener("sessionstart",ju),Ce.addEventListener("sessionend",Qu),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,Z);let le=Ce.enabled===!0&&Ce.isPresenting===!0,ne=P!==null&&(J===null||le)&&P.begin(A,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Z),Z=Ce.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,J),b=he.get(C,v.length),b.init(Z),b.state.textureUnits=X.getTextureUnits(),v.push(b),oe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Q.setFromArrayCamera(Z):ie.setFromProjectionMatrix(oe,Wn,Z.reversedDepth),_e=this.localClippingEnabled,j=fe.init(this.clippingPlanes,_e),w=xe.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let $e=A.xr.getDepthSensingMesh();$e!==null&&Hc($e,Z,-1/0,A.sortObjects)}Hc(C,Z,0,A.sortObjects),w.finish(),D!==null&&D.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ae,We),Ve=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ve&&G.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),j===!0&&fe.beginShadows();let se=b.state.shadowsArray;if(De.render(se,C,Z),j===!0&&fe.endShadows(),(ne&&P.hasRenderPass())===!1){let $e=w.opaque,Be=w.transmissive;if(b.setupLights(),Z.isArrayCamera){let Xe=Z.cameras;if(Be.length>0)for(let Ke=0,ht=Xe.length;Ke<ht;Ke++){let yt=Xe[Ke];td($e,Be,C,yt)}Ve&&G.render(C);for(let Ke=0,ht=Xe.length;Ke<ht;Ke++){let yt=Xe[Ke];ed(w,C,yt,yt.viewport)}}else Be.length>0&&td($e,Be,C,Z),Ve&&G.render(C),ed(w,C,Z)}J!==null&&H===0&&(X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J)),ne&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),He.resetDefaultState(),N=-1,B=null,v.pop(),v.length>0?(b=v[v.length-1],X.setTextureUnits(b.state.textureUnits),j===!0&&fe.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,D!==null&&D.renderEnd()};function Hc(C,Z,le,ne){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)le=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let $e=Z.isArrayCamera?Q:ie;if(!C.frustumCulled||C.intersectsFrustum($e)){ne&&Te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let Be=ae.update(C),Xe=C.material;Xe.visible&&w.push(C,Be,Xe,le,Te.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let $e=Z.isArrayCamera?Q:ie;if(!C.frustumCulled||C.intersectsFrustum($e)){let Be=ae.update(C),Xe=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Te.copy(C.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),Te.copy(Be.boundingSphere.center)),Te.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(Xe)){let Ke=Be.groups;for(let ht=0,yt=Ke.length;ht<yt;ht++){let Ze=Ke[ht],_t=Xe[Ze.materialIndex];_t&&_t.visible&&w.push(C,Be,_t,le,Te.z,Ze,Z)}}else Xe.visible&&w.push(C,Be,Xe,le,Te.z,null,Z)}}}let Ue=C.children;for(let $e=0,Be=Ue.length;$e<Be;$e++)Hc(Ue[$e],Z,le,ne)}function ed(C,Z,le,ne){let{opaque:se,transmissive:Ue,transparent:$e}=C;b.setupLightsView(le),j===!0&&fe.setGlobalState(A.clippingPlanes,le),ne&&be.viewport(V.copy(ne)),se.length>0&&qo(se,Z,le),Ue.length>0&&qo(Ue,Z,le),$e.length>0&&qo($e,Z,le),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function td(C,Z,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let Ze=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new Un(1,1,{generateMipmaps:!0,type:Ze?ei:Pn,minFilter:Ii,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ue=b.state.transmissionRenderTarget[ne.id],$e=ne.viewport||V;Ue.setSize($e.z*A.transmissionResolutionScale,$e.w*A.transmissionResolutionScale);let Be=A.getRenderTarget(),Xe=A.getActiveCubeFace(),Ke=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(z),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),Ve&&G.render(le);let ht=A.toneMapping;A.toneMapping=hi;let yt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),j===!0&&fe.setGlobalState(A.clippingPlanes,ne),qo(C,le,ne),X.updateMultisampleRenderTarget(Ue),X.updateRenderTargetMipmap(Ue),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let _t=0,Zt=Z.length;_t<Zt;_t++){let Nt=Z[_t],{object:Dt,geometry:mn,material:Je,group:wn}=Nt;if(Je.side===Yt&&Dt.layers.test(ne.layers)){let wt=Je.side;Je.side=An,Je.needsUpdate=!0,nd(Dt,le,ne,mn,Je,wn),Je.side=wt,Je.needsUpdate=!0,Ze=!0}}Ze===!0&&(X.updateMultisampleRenderTarget(Ue),X.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Be,Xe,Ke),A.setClearColor(z,re),yt!==void 0&&(ne.viewport=yt),A.toneMapping=ht}function qo(C,Z,le){let ne=Z.isScene===!0?Z.overrideMaterial:null;for(let se=0,Ue=C.length;se<Ue;se++){let $e=C[se],{object:Be,geometry:Xe,group:Ke}=$e,ht=$e.material;ht.allowOverride===!0&&ne!==null&&(ht=ne),Be.layers.test(le.layers)&&nd(Be,Z,le,Xe,ht,Ke)}}function nd(C,Z,le,ne,se,Ue){D!==null&&se.isNodeMaterial&&D.setObject(C,se),C.onBeforeRender(A,Z,le,ne,se,Ue),C.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(A,Z,le,ne,C,Ue),se.transparent===!0&&se.side===Yt&&se.forceSinglePass===!1?(se.side=An,se.needsUpdate=!0,A.renderBufferDirect(le,Z,ne,se,C,Ue),se.side=Ji,se.needsUpdate=!0,A.renderBufferDirect(le,Z,ne,se,C,Ue),se.side=Yt):A.renderBufferDirect(le,Z,ne,se,C,Ue),C.onAfterRender(A,Z,le,ne,se,Ue)}function id(C){let Z=0;for(let le of C)le.texture!==null&&Z++;return Z}function Cr(C,Z,le){Z.isScene!==!0&&(Z=Ye);let ne=ue.get(C),se=b.state.lights,Ue=b.state.shadowsArray,$e=se.state.version,Be=K.getParameters(C,se.state,Ue,Z,le,b.state.lightProbeGridArray),Xe=K.getProgramCacheKey(Be),Ke=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,ne.fog=Z.fog;let ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=R.get(C.envMap||ne.environment,ht),ne.envMapRotation=ne.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",At),Ke=new Map,ne.programs=Ke,ne.programVariants=new Map);let yt=Ke.get(Xe);if(yt!==void 0){if(ne.currentProgram===yt&&ne.lightsStateVersion===$e)return rd(C,Be),yt}else Be.uniforms=K.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,le,Be),C.onBeforeCompile(Be,A),yt=K.acquireProgram(Be,Xe),Ke.set(Xe,yt),ne.uniforms=Be.uniforms;let Ze=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),rd(C,Be),ne.needsLights=Gm(C),ne.lightsStateVersion=$e,ne.needsLights&&(Ze.ambientLightColor.value=se.state.ambient,Ze.lightProbe.value=se.state.probe,Ze.sunLights.value=se.state.sun,Ze.sunLightShadows.value=se.state.sunShadow,Ze.directionalLights.value=se.state.directional,Ze.directionalLightShadows.value=se.state.directionalShadow,Ze.spotLights.value=se.state.spot,Ze.spotLightShadows.value=se.state.spotShadow,Ze.rectAreaLights.value=se.state.rectArea,Ze.ltc_1.value=se.state.rectAreaLTC1,Ze.ltc_2.value=se.state.rectAreaLTC2,Ze.pointLights.value=se.state.point,Ze.pointLightShadows.value=se.state.pointShadow,Ze.hemisphereLights.value=se.state.hemi,Ze.sunShadowMatrix.value=se.state.sunShadowMatrix,Ze.sunShadowCascade.value=se.state.sunShadowCascade,Ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ze.spotLightMatrix.value=se.state.spotLightMatrix,Ze.spotLightMap.value=se.state.spotLightMap,Ze.pointShadowMatrix.value=se.state.pointShadowMatrix),ne.numLightProbeGrids=id(b.state.lightProbeGridArray),ne.currentProgram=yt,ne.uniformsList=null,yt}function Fm(C,Z,le,ne,se){let Ue=ue.get(C),$e=Ue.currentProgram.id+","+ne+","+se,Be=Ue.programVariants.get($e);return Be===void 0?(Be=Cr(C,Z,le),Ue.programVariants.set($e,Be)):(Ue.currentProgram=Be,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=se),Be}function sd(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=pr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function rd(C,Z){let le=ue.get(C);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Om(C,Z,le,ne,se){Z.isScene!==!0&&(Z=Ye),X.resetTextureUnits();let Ue=Z.fog,$e=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Z.environment:null,Be=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Et.workingColorSpace,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ke=R.get(ne.envMap||$e,Xe),ht=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,yt=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ze=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,Zt=!!le.morphAttributes.color,Nt=hi;ne.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,Je=ue.get(ne),wn=b.state.lights;if(j===!0&&(_e===!0||C!==B)){let zt=C===B&&ne.id===N;fe.setState(ne,C,zt)}let wt=!1,rs=!1;ne.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==wn.state.version||se.isBatchedMesh&&Je.batching===!1||!se.isBatchedMesh&&Je.batching===!0||se.isBatchedMesh&&Je.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&Je.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&Je.instancing===!1||!se.isInstancedMesh&&Je.instancing===!0||se.isSkinnedMesh&&Je.skinning===!1||!se.isSkinnedMesh&&Je.skinning===!0||se.isInstancedMesh&&Je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&Je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&Je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&Je.instancingMorph===!1&&se.morphTexture!==null||Je.envMap!==Ke||ne.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==fe.numPlanes||Je.numIntersection!==fe.numIntersection)||Je.vertexAlphas!==ht||Je.vertexTangents!==yt||Je.morphTargets!==Ze||Je.morphNormals!==_t||Je.morphColors!==Zt||Je.morphTargetsCount!==mn||Je.numLightProbeGrids!==id(b.state.lightProbeGridArray)?wt=!0:(Je.outputColorSpace!==Be||Je.toneMapping!==Nt)&&(rs=!0):(wt=!0,Je.__version=ne.version);let gn=Je.currentProgram;(wt===!0||rs===!0)&&(gn=rs===!0?Fm(ne,Z,se,Be,Nt):Cr(ne,Z,se),D&&ne.isNodeMaterial&&D.onUpdateProgram(ne,gn,Je));let Yo=!1,Fi=!1,os=!1,vt=gn.getUniforms(),un=Je.uniforms;if(be.useProgram(gn.program)&&(Yo=!0,Fi=!0,os=!0),ne.id!==N&&(N=ne.id,Fi=!0),Yo||B!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(k,"projectionMatrix",C.projectionMatrix),vt.setValue(k,"viewMatrix",C.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(k,Ie.setFromMatrixPosition(C.matrixWorld)),Qe.logarithmicDepthBuffer&&vt.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&vt.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,Fi=!0,os=!0)}if(Je.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(k,"sunShadowMap",wn.state.sunShadowMap,X),wn.state.directionalShadowMap.length>0&&vt.setValue(k,"directionalShadowMap",wn.state.directionalShadowMap,X),wn.state.spotShadowMap.length>0&&vt.setValue(k,"spotShadowMap",wn.state.spotShadowMap,X),wn.state.pointShadowMap.length>0&&vt.setValue(k,"pointShadowMap",wn.state.pointShadowMap,X)),se.isSkinnedMesh){vt.setOptional(k,se,"bindMatrix"),vt.setOptional(k,se,"bindMatrixInverse");let zt=se.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(k,"boneTexture",zt.boneTexture,X))}se.isBatchedMesh&&(vt.setOptional(k,se,"batchingTexture"),vt.setValue(k,"batchingTexture",se._matricesTexture,X),vt.setOptional(k,se,"batchingIdTexture"),vt.setValue(k,"batchingIdTexture",se._indirectTexture,X),vt.setOptional(k,se,"batchingColorTexture"),se._colorsTexture!==null&&vt.setValue(k,"batchingColorTexture",se._colorsTexture,X));let qn=le.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ye.update(se,le,gn),(Fi||Je.receiveShadow!==se.receiveShadow)&&(Je.receiveShadow=se.receiveShadow,vt.setValue(k,"receiveShadow",se.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=JE()),Fi){if(vt.setValue(k,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&km(un,os),Ue&&ne.fog===!0&&pe.refreshFogUniforms(un,Ue),pe.refreshMaterialUniforms(un,ne,Ee,ve,b.state.transmissionRenderTarget[C.id]),Je.needsLights&&Je.numLightProbeGrids>0){let zt=_,on=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(zt.textures[on]=yi.texture,zt.min[on]=yi.boundingBox.min,zt.max[on]=yi.boundingBox.max,zt.resolution[on]=yi.resolution,on++);for(let yi in zt)zt[yi].length=on;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}pr.upload(k,sd(Je),un,X)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(pr.upload(k,sd(Je),un,X),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&vt.setValue(k,"center",se.center),vt.setValue(k,"modelViewMatrix",se.modelViewMatrix),vt.setValue(k,"normalMatrix",se.normalMatrix),vt.setValue(k,"modelMatrix",se.matrixWorld),ne.uniformsGroups!==void 0){let zt=ne.uniformsGroups;for(let on=0,yi=zt.length;on<yi;on++){let ad=zt[on];et.update(ad,gn),et.bind(ad,gn)}}return gn}function km(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Gm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,Z,le){let ne=ue.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),ue.get(C.texture).__webglTexture=Z,ue.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let le=ue.get(C);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,le=0){J=C,q=Z,H=le;let ne=null,se=!1,Ue=!1;if(C){let Be=ue.get(C);if(Be.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(k.FRAMEBUFFER,Be.__webglFramebuffer),V.copy(C.viewport),$.copy(C.scissor),ce=C.scissorTest,be.viewport(V),be.scissor($),be.setScissorTest(ce),N=-1;return}else if(Be.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(Be.__hasExternalTextures)X.rebindTextures(C,ue.get(C.texture).__webglTexture,ue.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ht=C.depthTexture;if(Be.__boundDepthTexture!==ht){if(ht!==null&&ue.has(ht)&&(C.width!==ht.image.width||C.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}let Xe=C.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ue=!0);let Ke=ue.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ke[Z])?ne=Ke[Z][le]:ne=Ke[Z],se=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?ne=ue.get(C).__webglMultisampledFramebuffer:Array.isArray(Ke)?ne=Ke[le]:ne=Ke,V.copy(C.viewport),$.copy(C.scissor),ce=C.scissorTest}else V.copy(Pe).multiplyScalar(Ee).floor(),$.copy(we).multiplyScalar(Ee).floor(),ce=Se;if(le!==0&&(ne=W),be.bindFramebuffer(k.FRAMEBUFFER,ne)&&be.drawBuffers(C,ne),be.viewport(V),be.scissor($),be.setScissorTest(ce),se){let Be=ue.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Be.__webglTexture,le)}else if(Ue){let Be=Z;for(let Xe=0;Xe<C.textures.length;Xe++){let Ke=ue.get(C.textures[Xe]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Xe,Ke.__webglTexture,le,Be)}}else if(C!==null&&le!==0){let Be=ue.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Be.__webglTexture,le)}N=-1};function od(C){let Z=ue.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=Qe.textureFormatReadable(C.format),Z.__typeReadable=Qe.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,le,ne,se,Ue,$e,Be=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){be.bindFramebuffer(k.FRAMEBUFFER,Xe);try{let Ke=C.textures[Be],ht=Ke.format,yt=Ke.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be);let Ze=od(Ke);if(Ze.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ne&&le>=0&&le<=C.height-se&&k.readPixels(Z,le,ne,se,Le.convert(ht),Le.convert(yt),Ue)}finally{let Ke=J!==null?ue.get(J).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,Z,le,ne,se,Ue,$e,Be=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ue.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(Z>=0&&Z<=C.width-ne&&le>=0&&le<=C.height-se){be.bindFramebuffer(k.FRAMEBUFFER,Xe);let Ke=C.textures[Be],ht=Ke.format,yt=Ke.type;C.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Be);let Ze=od(Ke);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.bufferData(k.PIXEL_PACK_BUFFER,Ue.byteLength,k.STREAM_READ),k.readPixels(Z,le,ne,se,Le.convert(ht),Le.convert(yt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Zt=J!==null?ue.get(J).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,Zt);let Nt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Af(k,Nt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_t),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ue),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(_t),k.deleteSync(Nt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,le=0){let ne=Math.pow(2,-le),se=Math.floor(C.image.width*ne),Ue=Math.floor(C.image.height*ne),$e=Z!==null?Z.x:0,Be=Z!==null?Z.y:0;X.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,le,0,0,$e,Be,se,Ue),be.unbindTexture()},this.copyTextureToTexture=function(C,Z,le=null,ne=null,se=0,Ue=0){let $e,Be,Xe,Ke,ht,yt,Ze,_t,Zt,Nt=C.isCompressedTexture?C.mipmaps[Ue]:C.image;if(le!==null)$e=le.max.x-le.min.x,Be=le.max.y-le.min.y,Xe=le.isBox3?le.max.z-le.min.z:1,Ke=le.min.x,ht=le.min.y,yt=le.isBox3?le.min.z:0;else{let vt=Math.pow(2,-se);$e=Math.floor(Nt.width*vt),Be=Math.floor(Nt.height*vt),C.isDataArrayTexture?Xe=Nt.depth:C.isData3DTexture?Xe=Math.floor(Nt.depth*vt):Xe=1,Ke=0,ht=0,yt=0}ne!==null?(Ze=ne.x,_t=ne.y,Zt=ne.z):(Ze=0,_t=0,Zt=0);let Dt=Le.convert(Z.format),mn=Le.convert(Z.type),Je;Z.isData3DTexture?(X.setTexture3D(Z,0),Je=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(X.setTexture2DArray(Z,0),Je=k.TEXTURE_2D_ARRAY):(X.setTexture2D(Z,0),Je=k.TEXTURE_2D),be.activeTexture(k.TEXTURE0),be.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),be.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),be.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);let wn=be.getParameter(k.UNPACK_ROW_LENGTH),wt=be.getParameter(k.UNPACK_IMAGE_HEIGHT),rs=be.getParameter(k.UNPACK_SKIP_PIXELS),gn=be.getParameter(k.UNPACK_SKIP_ROWS),Yo=be.getParameter(k.UNPACK_SKIP_IMAGES);be.pixelStorei(k.UNPACK_ROW_LENGTH,Nt.width),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nt.height),be.pixelStorei(k.UNPACK_SKIP_PIXELS,Ke),be.pixelStorei(k.UNPACK_SKIP_ROWS,ht),be.pixelStorei(k.UNPACK_SKIP_IMAGES,yt);let Fi=C.isDataArrayTexture||C.isData3DTexture,os=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let vt=ue.get(C),un=ue.get(Z),qn=ue.get(vt.__renderTarget),zt=ue.get(un.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,qn.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let on=0;on<Xe;on++)Fi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ue.get(C).__webglTexture,se,yt+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ue.get(Z).__webglTexture,Ue,Zt+on)),k.blitFramebuffer(Ke,ht,Ke+$e,ht+Be,Ze,_t,Ze+$e,_t+Be,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||ue.has(C)){let vt=ue.get(C),un=ue.get(Z);be.bindFramebuffer(k.READ_FRAMEBUFFER,L),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<Xe;qn++)Fi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vt.__webglTexture,se,yt+qn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vt.__webglTexture,se),os?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,un.__webglTexture,Ue,Zt+qn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,un.__webglTexture,Ue),se!==0?k.blitFramebuffer(Ke,ht,Ke+$e,ht+Be,Ze,_t,Ze+$e,_t+Be,k.COLOR_BUFFER_BIT,k.NEAREST):os?k.copyTexSubImage3D(Je,Ue,Ze,_t,Zt+qn,Ke,ht,$e,Be):k.copyTexSubImage2D(Je,Ue,Ze,_t,Ke,ht,$e,Be);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else os?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(Je,Ue,Ze,_t,Zt,$e,Be,Xe,Dt,mn,Nt.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(Je,Ue,Ze,_t,Zt,$e,Be,Xe,Dt,Nt.data):k.texSubImage3D(Je,Ue,Ze,_t,Zt,$e,Be,Xe,Dt,mn,Nt):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ue,Ze,_t,$e,Be,Dt,mn,Nt.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ue,Ze,_t,Nt.width,Nt.height,Dt,Nt.data):k.texSubImage2D(k.TEXTURE_2D,Ue,Ze,_t,$e,Be,Dt,mn,Nt);be.pixelStorei(k.UNPACK_ROW_LENGTH,wn),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),be.pixelStorei(k.UNPACK_SKIP_PIXELS,rs),be.pixelStorei(k.UNPACK_SKIP_ROWS,gn),be.pixelStorei(k.UNPACK_SKIP_IMAGES,Yo),Ue===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&k.generateMipmap(Je),be.unbindTexture()},this.initRenderTarget=function(C){ue.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){q=0,H=0,J=null,be.reset(),He.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function jE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function QE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function eM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ep),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function tM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(xu)}function nM(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function iM(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(xu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Ep))}function sM(i){this.enabled!==!1&&this._handleKeyDown(i)}function rM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(xu)}function oM(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function aM(i){this.enabled!==!1&&i.preventDefault()}function lM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var yp,xu,Ep,rc,_p,KE,tn,In,St,gu,oc,Mp=Oi(()=>{No();yp={type:"change"},xu={type:"start"},Ep={type:"end"},rc=new Ci,_p=new Nn,KE=Math.cos(70*Yh.DEG2RAD),tn=new O,In=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gu=1e-6,oc=class extends Eo{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Bn,this._lastTargetPosition=new O,this._quat=new Bn().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new O,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new O,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QE.bind(this),this._onPointerDown=jE.bind(this),this._onPointerUp=eM.bind(this),this._onContextMenu=aM.bind(this),this._onMouseWheel=iM.bind(this),this._onKeyDown=sM.bind(this),this._onTouchStart=rM.bind(this),this._onTouchMove=oM.bind(this),this._onMouseDown=tM.bind(this),this._onMouseMove=nM.bind(this),this._interceptControlDown=lM.bind(this),this._interceptControlUp=cM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(yp),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=tn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(rc.origin.copy(this.object.position),rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rc.direction))<KE?this.object.lookAt(this.target):(_p.setFromNormalAndCoplanarPoint(this.object.up,this.target),rc.intersectPlane(_p,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gu||this._lastTargetPosition.distanceToSquared(this.target)>gu?(this.dispatchEvent(yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Ct(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function hM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function vp(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Ht.has(n))return Ht.get(n);let s=256,r=256,a=Ct(s,r),o=a.getContext("2d"),l=Ct(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),o.fillStyle=e,o.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;o.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",o.fillRect(g,y,3,2)}if(o.fillStyle="rgba(72, 68, 62, 0.28)",o.fillRect(0,r-22,s,22),i==="bungalow"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let y=12;y<r-22;y+=14)o.beginPath(),o.moveTo(0,y),o.lineTo(s,y),o.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let p=y*g;if(y===1)o.fillStyle="#4e6c5a",o.fillRect(p+14,r-108,34,86),o.strokeStyle="#33483b",o.lineWidth=2,o.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,_=48;o.fillStyle="#3e5460",o.fillRect(m,M,E,_),o.strokeStyle="#f2eadb",o.lineWidth=3,o.strokeRect(m,M,E,_),o.lineWidth=1.5,o.beginPath(),o.moveTo(m+E/2,M),o.lineTo(m+E/2,M+_),o.moveTo(m,M+_*.45),o.lineTo(m+E,M+_*.45),o.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,_-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let m=8;m<r-22;m+=10)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,p=s/g;for(let m=0;m<f;m++){let M=10+m*y;o.fillStyle="rgba(80, 75, 65, 0.14)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=E*p,w=E===1,b=Math.round(p*.54),x=_+(p-b)/2,v=M+6,P=y*.58;o.fillStyle="#435c69",o.fillRect(x,v,b,P),o.strokeStyle="#efe9dc",o.lineWidth=2.2,o.strokeRect(x,v,b,P),o.beginPath(),o.moveTo(x+b/2,v),o.lineTo(x+b/2,v+P),o.stroke(),w&&(o.fillStyle=hM(e,-18),o.fillRect(x-4,v+P*.55,b+8,y*.34),o.strokeStyle="rgba(50,55,52,0.35)",o.lineWidth=1.5,o.strokeRect(x-4,v+P*.55,b+8,y*.34));let A=(m*17+E*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(x+2,v+2,b-4,w?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;o.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",o.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;o.fillStyle="rgba(70, 68, 62, 0.16)",o.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,_=82;o.fillStyle="#3d5159",o.fillRect(m,M,E,_),o.strokeStyle="#cdd6d6",o.lineWidth=1.5,o.strokeRect(m,M,E,_);for(let w=1;w<3;w++)o.beginPath(),o.moveTo(m+E*w/3,M),o.lineTo(m+E*w/3,M+_),o.stroke();for(let w=1;w<4;w++)o.beginPath(),o.moveTo(m,M+_*w/4),o.lineTo(m+E,M+_*w/4),o.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,_-4)),(y===2||y===3)&&(o.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",o.fillRect(p+6,r-96,g-8,96),o.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",o.lineWidth=2,o.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){o.fillStyle="#8b3e36",o.fillRect(0,r-28,s,28),o.fillStyle="#c83b2c",o.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,p=s/g;for(let m=0;m<f;m++){let M=14+m*y;for(let E=0;E<g;E++){let _=E*p+6,w=M+10,b=p-12,x=y*.64;o.fillStyle="#475c66",o.fillRect(_,w,b,x),o.strokeStyle="#8e322b",o.lineWidth=2.5,o.strokeRect(_,w,b,x),o.lineWidth=1.4,o.beginPath(),o.moveTo(_+b/2,w),o.lineTo(_+b/2,w+x),o.moveTo(_,w+x*.36),o.lineTo(_+b,w+x*.36),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(_+2,w+2,b-4,x-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,p=s/g;o.fillStyle=i==="school"?"#b8533b":"#6b7576",o.fillRect(0,0,s,12);for(let m=0;m<f;m++){let M=16+m*y;o.fillStyle="rgba(80, 75, 65, 0.12)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=Math.round(p*.52),w=E*p+(p-_)/2,b=M+6,x=y*.64;o.fillStyle="#3f5a69",o.fillRect(w,b,_,x),o.strokeStyle="#f5f0e6",o.lineWidth=2.4,o.strokeRect(w,b,_,x),o.lineWidth=1.6,o.beginPath(),o.moveTo(w+_/2,b),o.lineTo(w+_/2,b+x),o.moveTo(w,b+x*.35),o.lineTo(w+_,b+x*.35),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(w+2,b+2,_-4,x-4))}}}let h=new Rt(a);h.wrapS=ai,h.wrapT=Cn,h.colorSpace=pt,h.anisotropy=4;let d=new Rt(l);d.wrapS=ai,d.wrapT=Cn;let u={map:h,emissiveMap:d};return Ht.set(n,u),u}function yu(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Ht.has(t))return Ht.get(t);let n=(m,M)=>{let E=Ct(m,M),_=E.getContext("2d");_.fillStyle=i,_.fillRect(0,0,m,M),_.strokeStyle="rgba(92, 50, 38, 0.22)",_.lineWidth=1;for(let w=12;w<M-18;w+=12)_.beginPath(),_.moveTo(0,w),_.lineTo(m,w),_.stroke();return _.fillStyle="#e8e0cf",_.fillRect(0,0,m,10),_.fillStyle="rgba(72, 68, 62, 0.34)",_.fillRect(0,M-18,m,18),{c:E,ctx:_}},s=(m,M,E,_,w,b)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,_+b,w+8,6),m.fillStyle="#38515e",m.fillRect(E,_,w,b),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,_,w,b),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+w/2,_),m.lineTo(E+w/2,_+b),m.moveTo(E,_+b*.36),m.lineTo(E+w,_+b*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,_+3,w-6,b-6))},r=(m,M,E,_,w,b)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,_-4,w+8,b+4),m.fillStyle="#3f6350",m.fillRect(E,_,w,b),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,_,w,b),m.fillStyle="#3a5360",m.fillRect(E+8,_+8,w-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,_+8,w-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,_+9,w-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+w-10,_+b*.54,5,9)},a=256,o=144,{c:l,ctx:c}=n(a,o),h=Ct(a,o),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,a,o),e==="one_door_one_window"?(r(c,d,34,34,62,o-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,a-22-54,42,54,52),r(c,d,104,38,48,o-18-38));let{c:u}=n(a,o),f=new Rt(l);f.colorSpace=pt;let g=new Rt(h);g.colorSpace=pt;let y=new Rt(u);y.colorSpace=pt;let p={frontMap:f,frontEmissive:g,sideMap:y};return Ht.set(t,p),p}function bp(i="#a54f40"){let e=`exact_school|${i}`;if(Ht.has(e))return Ht.get(e);let t=(H,J,N)=>{H.fillStyle=i,H.fillRect(0,0,J,N);let B=8,V=18;H.strokeStyle="rgba(235, 224, 206, 0.24)",H.lineWidth=1;for(let $=0;$<N;$+=B){H.beginPath(),H.moveTo(0,$),H.lineTo(J,$),H.stroke();let ce=$/B%2*(V/2);for(let z=ce;z<J;z+=V)(z*13+$*7)%11===0?(H.fillStyle="rgba(70, 26, 18, 0.14)",H.fillRect(z+1,$+1,V-2,B-2)):(z*17+$*5)%13===0&&(H.fillStyle="rgba(215, 130, 102, 0.12)",H.fillRect(z+1,$+1,V-2,B-2)),H.beginPath(),H.moveTo(z,$),H.lineTo(z,$+B),H.stroke()}H.fillStyle="rgba(55, 20, 16, 0.28)",H.fillRect(0,0,J,10),H.fillStyle="rgba(82, 34, 28, 0.36)",H.fillRect(0,N-16,J,16)},n=(H,J,N,B,V,$,ce=!0)=>{H.fillStyle="#d6cfc2",H.fillRect(N-2,B+$,V+4,4),H.fillStyle="#384c57",H.fillRect(N,B,V,$),H.strokeStyle="#7c251d",H.lineWidth=2.6,H.strokeRect(N,B,V,$),H.strokeStyle="#923026",H.lineWidth=1.4;for(let z=1;z<3;z++)H.beginPath(),H.moveTo(N+V*z/3,B),H.lineTo(N+V*z/3,B+$),H.stroke();for(let z=1;z<4;z++)H.beginPath(),H.moveTo(N,B+$*z/4),H.lineTo(N+V,B+$*z/4),H.stroke();ce&&J&&(J.fillStyle="#ffd985",J.fillRect(N+3,B+3,V-6,$-6))},s=1024,r=256,a=Ct(s,r),o=a.getContext("2d"),l=Ct(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(o,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(H=>{let J=h+H*u-5;o.fillStyle="rgba(220, 198, 178, 0.32)",o.fillRect(J,10,10,r-26),o.strokeStyle="rgba(72, 28, 20, 0.25)",o.lineWidth=1,o.strokeRect(J,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},_={11:"严",12:"肃",13:"活",14:"泼"};for(let H=0;H<16;H++){let J=h+(H+.5)*u,N=J-f/2;if(n(o,c,N,p,f,g,H%3!==1),H===7){let V=u*1.66,$=104,ce=h+7*u+(u*2-V)/2,z=r-$-4;o.fillStyle="#2d3538",o.fillRect(ce,z,V,$),o.strokeStyle="#6d2b22",o.lineWidth=3,o.strokeRect(ce,z,V,$),o.strokeStyle="#8b999e",o.lineWidth=2,o.beginPath(),o.moveTo(ce+V/2,z),o.lineTo(ce+V/2,z+$),o.moveTo(ce,z+28),o.lineTo(ce+V,z+28),o.stroke(),c.fillStyle="#ffe5a3",c.fillRect(ce+8,z+8,V-16,$-18)}else H!==8&&n(o,c,N,m,f,y,H%2===0);let B=E[H]||_[H]||null;if(B){let ce=J-21,z=100;o.fillStyle="#f8f4ea",o.fillRect(ce,z,42,42),o.strokeStyle="rgba(130, 118, 102, 0.65)",o.lineWidth=1.6,o.strokeRect(ce,z,42,42),o.fillStyle="#c82b23",o.font='bold 30px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(B,J,z+42/2+1)}}let w=Ct(s,r),b=w.getContext("2d");t(b,s,r);for(let H=0;H<16;H++){let N=h+(H+.5)*u-f/2;n(b,null,N,p,f,g,!1),n(b,null,N,m,f,y,!1)}let x=Ct(256,256),v=x.getContext("2d"),P=Ct(256,256),A=P.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(v,256,256),n(v,A,96,24,64,72,!0),n(v,A,96,148,64,76,!0);let I=Ct(512,256),D=I.getContext("2d"),W=Ct(512,256),L=W.getContext("2d");L.fillStyle="#000000",L.fillRect(0,0,512,256),t(D,512,256);for(let H=0;H<5;H++){let J=32+H*94;if(n(D,L,J,24,54,72,H%2===0),H===2){let N=J-6,B=66,V=104,$=256-V-4;D.fillStyle="#ebe4d6",D.fillRect(N-5,$-5,B+10,V+5),D.fillStyle="#335947",D.fillRect(N,$,B,V),D.strokeStyle="#1f362b",D.lineWidth=3,D.strokeRect(N,$,B,V),D.fillStyle="#2d434e",D.fillRect(N+5,$+5,B-10,20),D.fillRect(N+6,$+30,B/2-9,40),D.fillRect(N+B/2+3,$+30,B/2-9,40),D.strokeStyle="#ece5d6",D.lineWidth=1.8,D.strokeRect(N+5,$+5,B-10,20),D.strokeRect(N+6,$+30,B/2-9,40),D.strokeRect(N+B/2+3,$+30,B/2-9,40),D.strokeStyle="#1c2f26",D.lineWidth=2.4,D.beginPath(),D.moveTo(N+B/2,$+27),D.lineTo(N+B/2,$+V),D.stroke(),D.fillStyle="#e6d8b5",D.fillRect(N+B/2-7,$+64,4,12),D.fillRect(N+B/2+3,$+64,4,12),L.fillStyle="#ffd984",L.fillRect(N+6,$+6,B-12,18),L.fillRect(N+7,$+31,B/2-11,38),L.fillRect(N+B/2+4,$+31,B/2-11,38)}else n(D,L,J,148,54,76,H%2===1)}let U=(H,J=!0)=>{let N=new Rt(H);return J&&(N.colorSpace=pt),N.anisotropy=4,N},q={mainFront:U(a,!0),mainEmissive:U(l,!1),mainBack:U(w,!0),wingFront:U(x,!0),wingFrontEmissive:U(P,!1),wingWest:U(I,!0),wingWestEmissive:U(W,!1)};return Ht.set(e,q),q}function wp(){if(Ht.has("red_brick_fence"))return Ht.get("red_brick_fence");let i=256,e=128,t=Ct(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let o=12;o<e-14;o+=s){n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();let l=Math.floor(o/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,o+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,o+1,r-2,s-2)),n.beginPath(),n.moveTo(h,o),n.lineTo(h,o+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new Rt(t);return a.wrapS=ai,a.wrapT=Cn,a.colorSpace=pt,a.anisotropy=4,Ht.set("red_brick_fence",a),a}function Sp(i="#a6493b"){let e=`auditorium|${i}`;if(Ht.has(e))return Ht.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let _=0;_<m;_+=M){y.beginPath(),y.moveTo(0,_),y.lineTo(p,_),y.stroke();let w=_/M%2*(E/2);for(let b=w;b<p;b+=E)(b*11+_*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(b+1,_+1,E-2,M-2)),y.beginPath(),y.moveTo(b,_),y.lineTo(b,_+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=Ct(512,256),s=n.getContext("2d"),r=Ct(512,256),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let o=6,l=512/o;for(let y=0;y<o;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,_=136,w=E/2,b=x=>{x.beginPath(),x.arc(m+w,M+w,w,Math.PI,0,!1),x.lineTo(m+E,M+_),x.lineTo(m,M+_),x.closePath()};s.fillStyle="#32444f",b(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+w,M),s.lineTo(m+w,M+_);for(let x=1;x<=3;x++)s.moveTo(m,M+w+(_-w)*x/4),s.lineTo(m+E,M+w+(_-w)*x/4);s.stroke(),a.fillStyle="#ffd57a",b(a),a.fill()}let c=Ct(512,256),h=c.getContext("2d"),d=Ct(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,p=!0)=>{let m=new Rt(y);return p&&(m.colorSpace=pt),m.anisotropy=4,m},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Ht.set(e,g),g}function Tp(){if(Ht.has("red_brick_tower"))return Ht.get("red_brick_tower");let i=256,e=256,t=Ct(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let o=new Rt(t);return o.wrapS=ai,o.wrapT=ai,o.colorSpace=pt,o.anisotropy=4,Ht.set("red_brick_tower",o),o}function Rp(i="#c9866b"){let e=`old_shop|${i}`;if(Ht.has(e))return Ht.get(e);let t=512,n=256,s=Ct(t,n),r=s.getContext("2d"),a=Ct(t,n),o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),o.fillStyle="#ffe091",o.fillRect(y+7,p+10,m/2-11,M*.52),o.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),o.fillStyle="#ffd982",o.fillRect(y+3,p+3,m-6,M-6)}}let h=new Rt(s);h.colorSpace=pt,h.anisotropy=4;let d=new Rt(a),u={map:h,emissiveMap:d};return Ht.set(e,u),u}function Ap(){let i=Ct(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let o=new Rt(i);return o.colorSpace=pt,o.anisotropy=4,o}function Cp(){let t=Ct(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let o=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(o,l,4,3)}let s=(a,o,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,o,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,o,l,c);let h=a+l/2,d=o+c/2;n.beginPath(),n.moveTo(a,d),n.lineTo(a+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,o,u,f),n.beginPath(),n.arc(h,o+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,o+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,o+c-f,u,f),n.beginPath(),n.arc(h,o+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,o+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Rt(t);return r.colorSpace=pt,r.anisotropy=4,r}function Pp(){let i=Ct(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Rt(i);return t.colorSpace=pt,t}function _s(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(gr.has(n))return gr.get(n);let s=Ct(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let a=new Rt(s);return a.colorSpace=pt,gr.set(n,a),a}function uM(i="2004 记忆档案",e="2004.08"){let t=Ct(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let a=40+r*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Ip(i,e,t,n){let s=Ct(512,360),r=s.getContext("2d"),a=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,_=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(_=h.width/p,M=(h.height-_)/2),r.drawImage(h,m,M,E,_,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},o=new Rt(s);o.colorSpace=pt;let l=i||uM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),o.needsUpdate=!0,n&&n(o)},c.src=l,o}function Lp(i="main"){let e=`shaolin_poster|${i}`;if(Ht.has(e))return Ht.get(e);let t=384,n=272,s=Ct(t,n),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),r.fillStyle=a,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let o=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(o,162,108,64),r.beginPath(),r.moveTo(o-18,164),r.lineTo(o+54,132),r.lineTo(o+126,164),r.closePath(),r.fill(),r.fillRect(o+96,112,18,105),r.beginPath(),r.moveTo(o+90,114),r.lineTo(o+105,92),r.lineTo(o+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Rt(s);return h.colorSpace=pt,h.anisotropy=4,Ht.set(e,h),h}function Dp(){let i="auditorium_ticket_window";if(Ht.has(i))return Ht.get(i);let e=256,t=192,n=Ct(e,t),s=n.getContext("2d"),r=Ct(e,t),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let o=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(o,l,c,h),a.fillStyle="#ffd982",a.fillRect(o+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(o,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=o+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(o,l+h-42),s.lineTo(o+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Rt(n);u.colorSpace=pt;let f=new Rt(r);f.colorSpace=pt;let g={map:u,emissiveMap:f};return Ht.set(i,g),g}function Hp(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(gr.has(n))return gr.get(n);let s=128,r=560,a=Ct(s,r),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s,r),o.strokeStyle="#9c2c22",o.lineWidth=6,o.strokeRect(5,5,s-10,r-10),o.strokeStyle="#d4c8b4",o.lineWidth=2,o.strokeRect(12,12,s-24,r-24),o.fillStyle="#756f66",[22,r-22].forEach(y=>{o.beginPath(),o.arc(s/2,y,4.5,0,Math.PI*2),o.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));o.fillStyle=t,o.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,o.textAlign="center",o.textBaseline="middle",l.forEach((y,p)=>{o.fillText(y,s/2,c+u*(p+.5))});let g=new Rt(a);return g.colorSpace=pt,g.anisotropy=4,gr.set(n,g),g}var Ht,gr,_u=Oi(()=>{No();Ht=new Map,gr=new Map});function Eu(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,o=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=a;for(let E=0;E<4;E++){let _=a*3;t[_]=h+m.c[E][0]*f,t[_+1]=d+m.c[E][1]*g,t[_+2]=u+m.c[E][2]*y,n[_]=m.n[0],n[_+1]=m.n[1],n[_+2]=m.n[2],a++}s[o++]=M,s[o++]=M+1,s[o++]=M+2,s[o++]=M,s[o++]=M+2,s[o++]=M+3}}let l=new Wt;return l.setAttribute("position",new ln(t,3)),l.setAttribute("normal",new ln(n,3)),l.setIndex(new ln(s,1)),l}function je(i){let e=new jr(i.geometry,28),t=new nr(e,dM);return i.add(t),t}function Oe(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function ac(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function Np(i,e,t){let n=new Fe;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=Oe(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let a=i.w,o=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",P=yu(i.wallColor||"#c98468",x),A=new F({map:P.frontMap,emissive:new tt(16763248),emissiveMap:P.frontEmissive,emissiveIntensity:0}),I=new F({map:P.sideMap}),D=new F({color:i.roofColor||"#8d5b49"}),W=new F({color:15130576});t.litMaterials.push(A);let L=new T(new ee(a,l,o),[I,I,D,I,A,I]);L.position.y=l/2,L.castShadow=!0,L.receiveShadow=!0,je(L),n.add(L);let U=new T(new ee(a+.5,.42,o+.5),D);U.position.y=l+.21,U.castShadow=!0,je(U),n.add(U);let q=v?-a*.24:0,H=v?Math.min(1.65,a*.42):Math.min(2.6,a*.36),J=new T(new ee(H,.16,.95),W);J.position.set(q,Math.min(2.65,l*.76),o/2+.47),J.castShadow=!0,je(J),n.add(J);let N=new T(new ee(H-.1,.22,.8),W);if(N.position.set(q,.11,o/2+.4),N.receiveShadow=!0,n.add(N),i.signText){let V=_s(i.signText,"#355c4a","#faf3e1"),$=new T(new Lt(Math.min(2.8,a*.68),.56),new Ft({map:V,side:Yt}));$.position.set(0,l+.18,o/2+.3),n.add($)}let B=new T(new ee(a-.2,.24,o-.2),new F({color:16054267}));return B.position.y=l+.46,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="old_shop"){let x=Rp(i.wallColor||"#c9866b"),v=new F({map:x.map,emissive:new tt(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),P=new F({color:i.wallColor||"#c9866b"}),A=new F({color:i.roofColor||"#8d5b49"}),I=new F({color:"#e6ded0"});t.litMaterials.push(v);let D=new T(new ee(a,l,o),[P,P,A,P,v,P]);D.position.y=l/2,D.castShadow=!0,D.receiveShadow=!0,je(D),n.add(D);let W=new T(new ee(a+.4,.9,.45),I);W.position.set(0,l+.45,o/2-.15),je(W),n.add(W);let L=Math.min(2,o*.26),U=new En;U.moveTo(-o/2-.3,0),U.lineTo(0,L),U.lineTo(o/2+.3,0),U.closePath();let q=new On(U,{depth:a+.5,bevelEnabled:!1});q.translate(0,0,-(a+.5)/2),q.rotateY(Math.PI/2);let H=new T(q,A);H.position.y=l,H.castShadow=!0,je(H),n.add(H);let J=new T(new ee(a-1.2,.22,1.5),new F({color:"#b44332"}));J.position.set(0,3.65,o/2+.72),J.rotation.x=.16,J.castShadow=!0,n.add(J);let N=new T(new ee(a+.6,.4,1.4),new F({color:"#d4ccbc"}));N.position.set(0,.2,o/2+.7),N.receiveShadow=!0,n.add(N);let B=H.clone();return B.material=new F({color:16054267}),B.position.y=l+.14,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="auditorium"){let x=Sp(i.wallColor||"#a6493b"),v=new F({color:i.wallColor||"#a6493b"}),P=new F({color:i.roofColor||"#c54330"}),A=new F({color:"#ece4d2"}),I=new F({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),D=new F({map:x.sideMap,emissive:new tt(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),W=new F({map:x.frontMap,emissive:new tt(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(D,W);let L=new T(new ee(a,l,o),[D,D,P,v,W,D]);L.position.set(0,l/2,0),L.castShadow=!0,L.receiveShadow=!0,je(L),n.add(L);let U=Math.min(5.6,Math.max(3.6,o*.24)),q=new En;q.moveTo(-o/2-1,0),q.lineTo(0,U),q.lineTo(o/2+1,0),q.closePath();let H=new On(q,{depth:a+1.6,bevelEnabled:!1});H.translate(0,0,-(a+1.6)/2),H.rotateY(Math.PI/2);let J=new T(H,P);J.position.y=l,J.castShadow=!0,J.receiveShadow=!0,je(J),n.add(J);let N=new T(new ee(a+1.8,.45,.65),A);N.position.set(0,l+U+.1,0),n.add(N);let B=Math.min(a*.62,19),V=4.6,$=l*.84;for(let K=0;K<3;K++){let pe=new T(new ee(B+2.6-K*.7,.35,V+2.2-K*.65),A);pe.position.set(0,.175+K*.34,o/2+V/2+.3-K*.15),pe.receiveShadow=!0,n.add(pe)}[-.42,-.16,.16,.42].forEach(K=>{let pe=B*K,xe=new T(new ee(.95,$-1,.95),A);xe.position.set(pe,($-1)/2+.9,o/2+V-.5),xe.castShadow=!0,je(xe),n.add(xe)});let z=new T(new ee(B+1.4,1.45,V+.6),v);z.position.set(0,$+.45,o/2+V/2),z.castShadow=!0,je(z),n.add(z);let re=3.2,de=new En;de.moveTo(-B/2-.9,0),de.lineTo(0,re),de.lineTo(B/2+.9,0),de.closePath();let ve=new On(de,{depth:V+.8,bevelEnabled:!1});ve.translate(0,0,-(V+.8)/2);let Ee=new T(ve,P);Ee.position.set(0,$+1.15,o/2+V/2),Ee.castShadow=!0,je(Ee),n.add(Ee);let Ae=new En;for(let K=0;K<10;K++){let pe=K*Math.PI/5-Math.PI/2,xe=K%2===0?1.15:.48,he=Math.cos(pe)*xe,fe=-Math.sin(pe)*xe;K===0?Ae.moveTo(he,fe):Ae.lineTo(he,fe)}Ae.closePath();let We=new T(new On(Ae,{depth:.25,bevelEnabled:!1}),I);We.position.set(0,$+2.45,o/2+V+.42),n.add(We);let Pe=i.signText||"职工大礼堂",we=_s(Pe,"#a82b1e","#ffefbf"),Se=new T(new Lt(Math.min(B-.8,14),1.35),new Ft({map:we}));Se.position.set(0,$+.45,o/2+V+.34),n.add(Se);let ie=(a-B)/2,Q=Math.min(7.2,Math.max(4.6,ie*.72)),j=Q*(272/384),_e=new F({color:6039068}),oe=new F({color:3885126});[{x:-(B/2+ie/2),variant:"main"},{x:+(B/2+ie/2),variant:"schedule"}].forEach(({x:K,variant:pe})=>{let xe=new Fe;xe.position.set(K,3.85,o/2+.14);let he=new T(new ee(Q+.55,j+.55,.24),_e);he.castShadow=!0,je(he),xe.add(he);let fe=Lp(pe),De=new F({map:fe,emissive:new tt(16768928),emissiveMap:fe,emissiveIntensity:0});t.litMaterials.push(De);let G=new T(new Lt(Q,j),De);G.position.z=.14,xe.add(G);let ye=new T(new ee(Q+.9,.16,.72),oe);ye.position.set(0,j/2+.34,.3),ye.rotation.x=.16,ye.castShadow=!0,xe.add(ye),n.add(xe)});let Ie=new Fe;Ie.position.set(a/2,0,Math.min(o*.22,3.6)),Ie.rotation.y=Math.PI/2;let Te=Dp(),Ye=new F({map:Te.map,emissive:new tt(16764784),emissiveMap:Te.emissiveMap,emissiveIntensity:0});t.litMaterials.push(Ye);let Ve=new T(new ee(3.6,2.55,.28),A);Ve.position.set(0,2.35,.12),Ve.castShadow=!0,je(Ve);let qe=new T(new Lt(3.25,2.2),Ye);qe.position.set(0,2.35,.28),Ie.add(Ve,qe);let k=new T(new ee(3.9,.22,.72),A);k.position.set(0,1.15,.38),k.castShadow=!0,je(k);let st=new T(new ee(3.5,1.05,.32),new F({color:12366754}));st.position.set(0,.525,.16),Ie.add(k,st);let ke=_s("售票处 · 少林寺","#b82e20","#fff5d8"),Qe=new T(new Lt(3.8,.78),new Ft({map:ke,side:Yt}));Qe.position.set(0,4.18,.24),Ie.add(Qe);let be=new T(new ee(4.5,.18,1.85),P);be.position.set(0,3.72,.96),be.rotation.x=.18,be.castShadow=!0,je(be),Ie.add(be);let te=new T(new ee(10.5,.14,2.7),new F({color:13946303}));te.position.set(-2.6,.07,1.35),te.receiveShadow=!0,Ie.add(te);let ue=new F({color:3498316}),X=8.4,R=-7.2,S=new T(new ge(.045,.045,X,6),ue);S.rotation.z=Math.PI/2,S.position.set(R+X/2,1.02,2.38);let Y=S.clone();Y.position.y=.56,Ie.add(S,Y);for(let K=0;K<=4;K++){let pe=new T(new ge(.055,.055,1.08,6),ue);pe.position.set(R+X*K/4,.54,2.38),pe.castShadow=!0,Ie.add(pe)}n.add(Ie);let ae=J.clone();if(ae.material=new F({color:16120060}),ae.scale.set(.99,1.03,.99),ae.position.y=l+.2,ae.visible=!1,n.add(ae),t.snowMeshes.push(ae),i.memory&&i.memory.showBillboard){let K=Mu(i);K.position.set(a*.45,0,o/2+6.5),n.add(K),t.billboards.push(K)}return n}if(c==="school"){let x=bp(i.wallColor||"#a54f40"),v=new F({color:i.wallColor||"#a54f40"}),P=new F({color:"#8f2d25"}),A=new F({color:"#8d8881"}),I=new F({map:x.mainFront,emissive:new tt(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),D=new F({map:x.mainBack}),W=new F({map:x.wingFront,emissive:new tt(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),L=new F({map:x.wingWest,emissive:new tt(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(I,W,L);let U=Math.max(6.5,a*.13),q=a-U*2,H=3.2,J=o+H,N=new T(new ee(q,l,o),[v,v,A,v,I,D]);N.position.set(0,l/2,0),N.castShadow=!0,N.receiveShadow=!0,je(N),n.add(N);let B=new T(new ee(q+.8,.48,o+.9),P);B.position.set(0,l+.24,.05),je(B),n.add(B);let V=new T(new ee(q-.6,.16,o-.6),A);V.position.set(0,l+.45,.05),n.add(V);let $=new T(new ee(U,l+.35,J),[v,L,A,v,W,v]);$.position.set(-q/2-U/2,(l+.35)/2,H/2),$.castShadow=!0,$.receiveShadow=!0,je($),n.add($);let ce=new T(new ee(U+.7,.48,J+.9),P);ce.position.set($.position.x,l+.59,H/2),je(ce),n.add(ce);let z=new T(new ee(U-.6,.16,J-.6),A);z.position.set($.position.x,l+.8,H/2),n.add(z);let re=new T(new ee(U,l+.35,J),[L,v,A,v,W,v]);re.position.set(q/2+U/2,(l+.35)/2,H/2),re.castShadow=!0,re.receiveShadow=!0,je(re),n.add(re);let de=new T(new ee(U+.7,.48,J+.9),P);de.position.set(re.position.x,l+.59,H/2),je(de),n.add(de);let ve=new T(new ee(U-.6,.16,J-.6),A);ve.position.set(re.position.x,l+.8,H/2),n.add(ve);let Ee=new F({color:14209216});[-1,1].forEach(Te=>{let Ye=new Fe;Ye.position.set(Te*(a/2),0,H/2),Ye.rotation.y=Te>0?Math.PI/2:-Math.PI/2;let Ve=new T(new ee(3.2,.24,1.35),P);Ve.position.set(0,3.45,.66),Ve.castShadow=!0,je(Ve),Ye.add(Ve);let qe=new T(new ee(3.3,.2,1.45),Ee);qe.position.set(0,.1,.72),qe.receiveShadow=!0;let k=new T(new ee(2.8,.18,.95),Ee);k.position.set(0,.28,.48),k.receiveShadow=!0,Ye.add(qe,k),n.add(Ye)});let Ae=new T(new ee(5.6,.35,2),P);Ae.position.set(0,3.8,o/2+1),Ae.castShadow=!0,n.add(Ae);let We=new T(new ee(a+1.6,.65,3.2),new F({color:10504765}));We.position.set(0,.32,o/2+1.6),We.receiveShadow=!0,n.add(We);let Pe=new T(new ee(11.5,.9,3.6),new F({color:9518129}));Pe.position.set(1.5,.45,o/2+3.4),Pe.receiveShadow=!0,je(Pe),n.add(Pe);let we=new F({color:13357266}),Se=new T(new ge(.1,.12,1.3,6),new F({color:5593694}));Se.position.set(0,l+1.15,o/2-.8);let ie=new T(new jt(.42,.95,8),we);ie.position.set(-.42,l+1.65,o/2-.5),ie.rotation.z=Math.PI/2.6;let Q=ie.clone();Q.position.x=.42,Q.rotation.z=-Math.PI/2.6,n.add(Se,ie,Q);let j=new F({color:16185595}),_e=new T(new ee(q-.4,.3,o-.4),j);_e.position.set(0,l+.68,0),_e.visible=!1;let oe=new T(new ee(U-.4,.3,J-.4),j);oe.position.set($.position.x,l+1,H/2),oe.visible=!1;let Ie=oe.clone();if(Ie.position.x=re.position.x,n.add(_e,oe,Ie),t.snowMeshes.push(_e,oe,Ie),i.memory&&i.memory.showBillboard){let Te=Mu(i);Te.position.set(-a*.58,0,o/2+6.5),n.add(Te),t.billboards.push(Te)}return n}let{map:h,emissiveMap:d}=vp(c,i.wallColor,i.floors||1),u=h.clone();u.needsUpdate=!0,u.repeat.set(Math.max(1,Math.round(a/14)),1);let f=d.clone();f.needsUpdate=!0,f.repeat.set(Math.max(1,Math.round(a/14)),1);let g=h.clone();g.needsUpdate=!0,g.repeat.set(Math.max(1,Math.round(o/14)),1);let y=d.clone();y.needsUpdate=!0,y.repeat.set(Math.max(1,Math.round(o/14)),1);let p=new F({map:u,emissive:new tt(16758876),emissiveMap:f,emissiveIntensity:0}),m=new F({map:g,emissive:new tt(16758876),emissiveMap:y,emissiveIntensity:0}),M=new F({color:i.wallColor||"#dfd5c3"}),E=new F({color:i.roofColor||"#7d8f8e"});t.litMaterials.push(p,m);let _=new ee(a,l,o),w=new T(_,[m,m,E,M,p,p]);w.position.y=l/2,w.castShadow=!0,w.receiveShadow=!0,je(w),n.add(w);let b=(x,v,P=0)=>{let A=new F({color:16185595}),I=new T(x,A);return I.position.y=v,I.rotation.x=P,I.visible=!1,n.add(I),t.snowMeshes.push(I),I};if(c==="apt_red"){let x=Math.min(4.2,o*.24),v=new En;v.moveTo(-o/2-.6,0),v.lineTo(0,x),v.lineTo(o/2+.6,0),v.closePath();let P=new On(v,{depth:a+1,bevelEnabled:!1});P.translate(0,0,-(a+1)/2),P.rotateY(Math.PI/2);let A=new T(P,E);A.position.y=l,A.castShadow=!0,A.receiveShadow=!0,je(A),n.add(A);let I=A.clone();I.material=new F({color:16120060}),I.scale.set(.99,1.03,.99),I.position.y=l+.18,I.visible=!1,n.add(I),t.snowMeshes.push(I)}else if(c==="school"){let x=new T(new ee(a+.6,.95,o+.6),new F({color:15921129}));x.position.y=l+.48,je(x),n.add(x);let v=new T(new ee(a+1.2,.9,2.2),new F({color:10046015}));v.position.set(0,.45,o/2+1.1),n.add(v),b(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,o*.22),v=new En;v.moveTo(-o/2-.3,0),v.lineTo(0,x),v.lineTo(o/2+.3,0),v.closePath();let P=new On(v,{depth:a+.5,bevelEnabled:!1});P.translate(0,0,-(a+.5)/2),P.rotateY(Math.PI/2);let A=new T(P,E);A.position.y=l,A.castShadow=!0,je(A),n.add(A);let I=new F({color:9261635}),D=Math.max(1,Math.min(3,Math.floor(a/14)));for(let L=0;L<D;L++){let U=-a*.35+(D===1?a*.35:a*.7*L/(D-1)),q=new T(new ee(.65,1.5,.65),I);q.position.set(U,l+x*.75,-o*.15),n.add(q)}if(!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let H=o/2,J=o/2+2.2,N=a>=26?5:a>=14?3:1,B=a/N,V=[],$=[],ce=[];for(let We=0;We<=N;We++){let Pe=-a/2+We*B;V.push({x:Pe,y:1.8/2,z:H+2.2/2,w:.28,h:1.8,d:2.2+.28}),$.push({x:Pe,y:1.8+.04,z:H+2.2/2,w:.28+.08,h:.08,d:2.2+.28+.08})}let z=Math.min(2.15,B*.36),re=1.74;for(let We=0;We<N;We++){let Pe=-a/2+We*B,we=Pe+B,Se=(Pe+we)/2,ie=Se-z/2,Q=Se+z/2,j=ie-Pe;j>.15&&(V.push({x:(Pe+ie)/2,y:1.8/2,z:J,w:j,h:1.8,d:.28}),$.push({x:(Pe+ie)/2,y:1.8+.04,z:J,w:j+.06,h:.08,d:.28+.08}));let _e=we-Q;_e>.15&&(V.push({x:(Q+we)/2,y:1.8/2,z:J,w:_e,h:1.8,d:.28}),$.push({x:(Q+we)/2,y:1.8+.04,z:J,w:_e+.06,h:.08,d:.28+.08})),V.push({x:ie,y:(1.8+.14)/2,z:J,w:.38,h:1.8+.14,d:.4},{x:Q,y:(1.8+.14)/2,z:J,w:.38,h:1.8+.14,d:.4}),$.push({x:Se,y:1.8+.16,z:J,w:z+.62,h:.14,d:.48});let oe=(z-.12)/2;ce.push({x:Se-oe/2-.03,y:re/2,z:J,w:oe,h:re,d:.12},{x:Se+oe/2+.03,y:re/2,z:J,w:oe,h:re,d:.12})}let de=new T(Eu(V),fM);de.castShadow=!0,de.receiveShadow=!0;let ve=new T(Eu($),pM);ve.receiveShadow=!0;let Ee=new T(Eu(ce),mM);Ee.castShadow=!0;let Ae=new T(new ee(a,.08,2.2),gM);Ae.position.set(0,.04,H+2.2/2),Ae.receiveShadow=!0,n.add(Ae,de,ve,Ee)}let W=A.clone();W.material=new F({color:16054267}),W.position.y=l+.12,W.visible=!1,n.add(W),t.snowMeshes.push(W)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(o/15))),v=o/x,P=Math.min(4.2,v*.28),A=new F({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(A);for(let I=0;I<x;I++){let D=-o/2+v*(I+.5),W=new En;W.moveTo(-v/2,0),W.lineTo(-v/2+v*.18,P),W.lineTo(v/2,0),W.closePath();let L=new On(W,{depth:a-.6,bevelEnabled:!1});L.translate(0,0,-(a-.6)/2),L.rotateY(Math.PI/2);let U=new T(L,E);U.position.set(0,l,D),U.castShadow=!0,je(U),n.add(U);let q=new T(new ee(a-2.4,P*.72,.25),A);q.position.set(0,l+P*.45,D-v*.36),q.rotation.x=-.25,n.add(q);let H=U.clone();H.material=new F({color:15988731}),H.position.y=l+.15,H.visible=!1,n.add(H),t.snowMeshes.push(H)}}else if(c==="apt_grey"){let x=new T(new ee(a+.5,.9,o+.5),M);x.position.y=l+.45,je(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(a/18)));for(let P=0;P<v;P++){let A=-a*.34+a*.68*P/(v-1),I=new T(new ee(4.2,2.5,4.4),M);I.position.set(A,l+1.25,-o*.12),I.castShadow=!0,je(I),n.add(I)}b(new ee(a-.4,.35,o-.4),l+.85)}else if(c==="office_building"){let x=new T(new ee(a+.8,1.1,o+.8),M);x.position.y=l+.55,je(x),n.add(x),b(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="boiler_house"){let x=new T(new ee(a+.6,1.4,o+.6),E);x.position.y=l+.7,je(x),n.add(x);let v=new T(new ee(22,2.6,3.2),new F({color:5659746}));v.position.set(a/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,je(v),n.add(v),b(new ee(a-.5,.35,o-.5),l+1.45)}else{let x=new T(new ee(a+.5,.8,o+.5),E);x.position.y=l+.4,je(x),n.add(x),b(new ee(a-.5,.35,o-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new F({color:15130576}),P=new F({color:x?13620436:9344406}),A=new F({color:x?7286052:c==="apt_red"?3890251:4019550}),I=new F({color:3493210,emissive:16765562,emissiveIntensity:0}),D=new F({color:13946303});t.litMaterials.push(I);let W=Math.min(3.45,Math.max(2.6,l*.34)),L=(U,q,H,J,N)=>{if(J<7.5)return;let B=new Fe;B.position.set(U,0,q),B.rotation.y=H;let V=Math.min(J*.24,N&&x?5.6:3.8),$=N&&x?2.4:1.55,ce=new T(new ee(V+1.15,W+.65,.28),v);ce.position.set(0,(W+.65)/2,.12),je(ce),B.add(ce);let z=(V-.14)/2;[-1,1].forEach(Ae=>{let We=Ae*(z/2+.04),Pe=new T(new ee(z,W-.12,.12),A);Pe.position.set(We,(W-.12)/2+.12,.26),B.add(Pe);let we=new T(new ee(z*.66,W*.44,.05),I);we.position.set(We,W*.62,.31),B.add(we);let Se=new T(new ee(.08,.36,.08),v);Se.position.set(Ae*.18,W*.42,.34),B.add(Se)});let re=new T(new ee(V-.1,.42,.08),I);re.position.set(0,W+.18,.28),B.add(re);let de=new T(new ee(V+1.7,.28,$),P);de.position.set(0,W+.66,$/2+.05),de.castShadow=!0,je(de),B.add(de),[-1,1].forEach(Ae=>{let We=new T(new ee(.24,W+.45,.24),v);We.position.set(Ae*(V/2+.62),(W+.45)/2+.12,$-.18),We.castShadow=!0,B.add(We)});let ve=new T(new ee(V+2.1,.2,$+.55),D);ve.position.set(0,.1,($+.55)/2),ve.receiveShadow=!0;let Ee=new T(new ee(V+1.5,.18,$+.1),D);Ee.position.set(0,.28,($+.1)/2),Ee.receiveShadow=!0,B.add(ve,Ee),n.add(B)};L(0,o/2,0,a,!0),L(0,-o/2,Math.PI,a,!0),L(a/2,0,Math.PI/2,o,!1),L(-a/2,0,-Math.PI/2,o,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),v=2.6,P=c==="office_building"||c==="school"||c==="apt_red",A=_s(i.signText,P?"#b63a28":"#2d4f49","#fff8e8"),I=new T(new ee(x,v,.45),[E,E,E,E,new Ft({map:A}),new Ft({map:A})]),D=c==="apt_red"?l+4.4:l+2.2;I.position.set(0,D,0),n.add(I)}if(i.memory&&i.memory.showBillboard){let x=Mu(i);x.position.set(0,0,o/2+5.2),n.add(x),t.billboards.push(x)}return n}function Mu(i){let e=new Fe;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new F({color:5981750}),n=new T(new ge(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Ip(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Ft({map:r}),o=new F({color:6440757}),l=new T(new ee(7.2,5.1,.28),[o,o,o,o,a,a]);return l.position.y=5.4,l.castShadow=!0,je(l),e.add(l),e}function Bp(i,e,t){let n=new Fe;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=Oe(i.u,i.v,e);n.position.set(s,0,r);let a=i.scale||1;if(i.type==="chimney"){let o=new T(new ge(2.8,3.8,6,12),new F({color:8023139}));o.position.y=3,o.castShadow=!0,n.add(o);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new T(new ge(u,d,c,12),new F({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:r}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let o=Tp(),l=o.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=o.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new F({map:l}),d=new F({map:c}),u=new F({color:9275262}),f=new F({color:4145991}),g=new T(new ge(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,je(g),n.add(g);for(let b=0;b<5;b++){let x=3.2+b*2.8,v=2.55-x/16.5*.5+.06,P=new T(new Mn(v,.09,6,18),f);P.rotation.x=Math.PI/2,P.position.y=x,n.add(P)}let y=new T(new ge(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new T(new ge(4.15,2.15,1.8,18),u);p.position.y=20.6,p.castShadow=!0,je(p),n.add(p);let m=new T(new ge(4.2,4.1,5.4,18),d);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,je(m),n.add(m);let M=new T(new ge(4.42,4.35,.55,18),u);M.position.y=27.15,je(M),n.add(M);let E=new T(new Mn(4.15,.06,6,20),f);E.rotation.x=Math.PI/2,E.position.y=28.45;let _=E.clone();_.position.y=27.95,n.add(E,_);for(let b=0;b<12;b++){let x=b/12*Math.PI*2,v=new T(new ge(.045,.045,1.1,5),f);v.position.set(Math.cos(x)*4.15,27.95,Math.sin(x)*4.15),n.add(v)}let w=new T(new ge(.04,.06,3.2,6),f);w.position.set(0,29,0),n.add(w),n.scale.setScalar(a)}else if(i.type==="football_goal"){let o=new F({color:16250352}),l=new F({color:16777215,transparent:!0,opacity:.35,side:Yt}),c=6.8,h=2.6,d=2,u=new T(new ge(.11,.11,h,8),o);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new T(new ge(.11,.11,c+.2,8),o);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new T(new ge(.07,.07,Math.hypot(h,d),6),o);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let p=y.clone();p.position.x=c/2;let m=new T(new Lt(c,Math.hypot(h,d)),l);m.position.set(0,h/2,-d/2),m.rotation.x=Math.atan2(d,h);let M=new En;M.moveTo(0,0),M.lineTo(d,0),M.lineTo(0,h),M.closePath();let E=new lo(M),_=new T(E,l);_.rotation.y=Math.PI/2,_.position.set(-c/2,0,0);let w=_.clone();w.position.x=c/2,n.add(u,f,g,y,p,m,_,w),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let o=new F({color:9344410}),l=new F({color:3885134}),c=new F({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new T(new ge(.32,.42,.8,8),new F({color:10262155}));h.position.y=.4;let d=new T(new ge(.11,.2,9.2,8),o);d.position.y=5,d.castShadow=!0;let u=new T(new ee(1.8,.12,.12),o);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new T(new ee(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,je(f);let g=new T(new Lt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ft({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:Yt}),p=new T(new jt(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,d,u,f,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let o=new F({color:2909094}),l=new F({color:2255042}),c=new F({color:14637096}),h=new T(new ge(.14,.18,3.6,8),o);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new T(new ee(.16,.16,1),o);d.position.set(0,3.5,-.25);let u=new T(new ee(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,je(u);let f=new T(new Mn(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let o=new F({color:3895198}),l=new F({color:16052195}),c=new F({color:14859906}),h=new F({color:15124630}),d=new F({color:14471350}),u=new Fe;u.position.set(1.35,0,0);let f=new T(new ee(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(_=>{let w=new T(new ge(.095,.11,g,8),o);w.position.set(_,g/2,0),w.castShadow=!0,u.add(w),[-1,1].forEach(b=>{let x=new T(new ge(.055,.065,1.8,6),o);x.position.set(_,.72,b*.48),x.rotation.x=-b*.56,x.castShadow=!0,u.add(x)})});let p=new T(new ge(.095,.095,y+.35,8),o);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,u.add(p);let m=2.05;[-.52,.52].forEach(_=>{let w=new T(new ee(.16,.18,.16),o);w.position.set(_,g-.05,0);let b=new T(new ge(.032,.032,m,6),l);b.position.set(_,g-m/2-.08,0),b.castShadow=!0;let x=new T(new Mn(.24,.048,8,16),c);x.position.set(_,g-m-.28,0),x.castShadow=!0,u.add(w,b,x)}),n.add(u);let M=new Fe;M.position.set(-2.4,0,0);let E=new T(new ee(2.2,.12,4.4),d);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([_,w])=>{let b=new T(new ge(.075,.09,1.85,8),o);b.position.set(_,.96,w),b.castShadow=!0,M.add(b)}),[-.45,.45].forEach(_=>{let w=new T(new ge(.07,.07,3.8,8),h);w.rotation.x=Math.PI/2,w.position.set(_,1.92,0),w.castShadow=!0,M.add(w)}),n.add(M),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let o=new F({color:13221547}),l=new F({color:14602936}),c=new F({color:2909084}),h=new F({color:15124630}),d=new T(new ee(6.4,.14,3.4),o);d.position.y=.07,d.receiveShadow=!0;let u=new T(new ee(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new T(new ee(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new T(new ge(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new T(new ee(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new T(new ge(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let o=new F({color:2500652}),l=new F({color:1711135}),c=new T(new jt(13.5,8.2,7),o);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,je(c),n.add(c);let h=new T(new jt(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new T(new jt(7.8,4.4,6),o);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let o=new F({color:10635835}),l=new F({color:14275266}),c=new F({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new F({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(E=>{let _=new T(new ee(f,g,f),o);_.position.set(E,g/2,0),_.castShadow=!0,_.receiveShadow=!0,je(_);let w=new T(new ee(f+.24,.24,f+.24),l);w.position.set(E,g+.12,0),je(w);let b=new T(new at(u?.26:.34,10,10),c);b.position.set(E,g+.48,0),n.add(_,w,b)}),i.plaqueText){let E=Hp(i.plaqueText,"#faf6ec","#b8251e"),_=Math.min(.62,f*.68),w=Math.min(2.65,g*.78),b=new T(new ee(_+.06,w+.06,.08),new F({color:15130576}));b.position.set(d/2,g*.52,-f/2-.05),b.castShadow=!0;let x=new T(new Lt(_,w),new Ft({map:E}));x.position.set(d/2,g*.52,-f/2-.1),x.rotation.y=Math.PI,n.add(b,x)}let y=(E,_)=>{let w=new Fe,b=2.75,x=_;[.32,1.75,2.25,b-.1].forEach(P=>{let A=new T(new ee(E,.1,.1),h);A.position.set(x*E/2,P,0),A.castShadow=!0,w.add(A)}),[.06,E-.06].forEach(P=>{let A=new T(new ee(.12,b,.12),h);A.position.set(x*P,b/2+.15,0),w.add(A)});let v=Math.max(6,Math.round(E/.42));for(let P=1;P<v;P++){let A=x*(E*(P/v)),I=new T(new ge(.032,.032,b-.22,6),h);I.position.set(A,b/2+.18,0),I.castShadow=!0,w.add(I);let D=new T(new jt(.055,.2,4),h);if(D.position.set(A,b+.14,0),w.add(D),P%2===1){let W=new T(new Mn(.18,.028,6,12),h);W.position.set(A,2,0),w.add(W)}}return w},p=d/2-(u?.48:.72),m=y(p,1);m.position.set(-d/2+(u?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(d/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let o=new F({color:15261903}),l=new F({color:11942954}),c=new T(new ee(2.2,7.6,2.2),o);c.position.set(-7.2,3.8,0),c.castShadow=!0,je(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new T(new ee(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,je(d);let u=_s(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new T(new Lt(15.6,2),new Ft({map:u,side:Yt}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=yu("#e4dccb"),p=new F({map:y.frontMap,emissive:new tt(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new F({map:y.sideMap});t.litMaterials.push(p);let M=new T(new ee(5.2,3.6,4.2),[m,m,o,o,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,je(M);let E=new T(new ee(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,d,f,g,M,E),n.scale.setScalar(a)}else if(i.type==="statue"){let o=new F({color:15986403}),l=new F({color:14275010}),c=new F({color:11813938}),h=new F({color:6063438});t.foliageMaterials.push(h);let d=new T(new ee(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,je(d);let u=new T(new ee(6.1,.38,6.1),h);u.position.y=.22;let f=new T(new ee(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,je(f);let g=new T(new ee(3.6,.45,3.6),o);g.position.y=1.03,g.receiveShadow=!0,je(g);let y=new T(new ee(2.3,3.5,2.3),o);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,je(y);let p=new T(new ee(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,je(p);let m=new T(new ee(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new Fe;M.position.y=5.1;let E=new T(new ge(.95,1.05,.32,12),o);E.position.y=.16;let _=new T(new ge(.58,.86,2.35,10),o);_.position.y=1.48,_.castShadow=!0;let w=new T(new ge(.68,.58,1.55,10),o);w.position.y=3.35,w.scale.set(1.15,1,.72),w.castShadow=!0;let b=new T(new ge(.18,.16,1.55,8),o);b.position.set(-.78,3.15,.05),b.rotation.z=.14,b.castShadow=!0;let x=new T(new ge(.19,.17,1.05,8),o);x.position.set(.84,3.85,.32),x.rotation.z=-.68,x.rotation.x=-.45,x.castShadow=!0;let v=new T(new ge(.16,.13,.95,8),o);v.position.set(1.26,4.48,.62),v.rotation.z=-.32,v.rotation.x=-.35,v.castShadow=!0;let P=new T(new ge(.22,.26,.35,8),o);P.position.y=4.25;let A=new T(new at(.46,12,12),o);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,M.add(E,_,w,b,x,v,P,A),n.add(d,u,f,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let o=new T(new ge(7.2,7.6,.8,24),new F({color:14275266}));o.position.y=.4,o.receiveShadow=!0;let l=new T(new ge(6.2,6.2,.9,24),new F({color:7115611}));l.position.y=.55;let c=new T(new dn(2.6,1),new F({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(o,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let o=new T(new ee(5.2,1.04,5.2),new F({color:15130576}));o.position.y=.52,o.receiveShadow=!0;let l=new T(new ge(.14,.2,13.5,8),new F({color:14278112}));l.position.y=7.2;let c=new T(new Lt(3.2,2),new F({color:14169128,side:Yt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(o,l,c)}else if(i.type==="bulletin"){let o=new F({color:6051663}),l=new T(new ee(.3,3.2,.3),o);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new T(new ee(6.8,2.2,.35),new F({color:3497548}));h.position.y=2.4;let d=new T(new ee(7.6,.45,1.4),new F({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let o=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new F({color:l[o]});if(c.userData.summerColor=l[o],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new T(new ge(.24,.42,4.6,7),new F({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new T(new dn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new T(new dn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new T(new dn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new T(new ge(.38,.56,4.4,6),new F({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new T(new dn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new T(new dn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(a)}return n}function Bo(i=!1){let e=new Fe,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new F({color:15781800}),r=new F({color:n}),a=new F({color:2897474}),o=new F({color:2435116}),l=new F({color:2301725});if(i){let E=new F({color:2237994}),_=new F({color:13620954}),w=[],b=z=>{let re=new Fe;re.position.set(0,.46,z);let de=new T(new Mn(.46,.065,6,14),E);de.rotation.y=Math.PI/2,de.castShadow=!0;let ve=new T(new ee(.05,.84,.04),_),Ee=new T(new ee(.05,.04,.84),_);re.add(de,ve,Ee),e.add(re),w.push(re)};b(.76),b(-.76);let x=new T(new ge(.036,.036,1.05,6),E);x.rotation.x=Math.PI/2,x.position.set(0,.94,.05);let v=new T(new ge(.036,.036,.92,6),E);v.rotation.x=-.82,v.position.set(0,.68,.25);let P=new T(new ge(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let A=new T(new ge(.035,.035,.82,6),E);A.rotation.x=-.26,A.position.set(0,.82,.64);let I=new T(new ee(.24,.09,.34),E);I.position.set(0,1.18,-.38);let D=new T(new ge(.032,.032,.74,8),_);D.rotation.z=Math.PI/2,D.position.set(0,1.24,.56),[-.36,.36].forEach(z=>{let re=new T(new ge(.042,.042,.16,6),E);re.rotation.z=Math.PI/2,re.position.set(z,1.24,.52),e.add(re)}),e.add(x,v,P,A,I,D);let W=new Fe;W.position.set(0,1.16,-.28);let L=z=>{let re=new Fe;re.position.set(z,.06,.06);let de=new T(new ge(.11,.095,.72,7),a);de.position.y=-.34,de.castShadow=!0;let ve=new T(new ee(.16,.1,.28),o);return ve.position.set(0,-.7,.08),re.add(de,ve),re},U=L(-.2),q=L(.2);W.add(U,q);let H=new Fe;H.rotation.x=.24;let J=new T(new ge(.29,.32,.84,8),r);J.position.y=.44,J.castShadow=!0,H.add(J);let N=z=>{let re=new Fe;re.position.set(z*.34,.74,.04);let de=new T(new ge(.085,.075,.78,7),r);de.position.y=-.38,de.castShadow=!0;let ve=new T(new at(.085,7,7),s);return ve.position.y=-.78,re.add(de,ve),re.rotation.x=-1.16,re.rotation.z=z*.04,re},B=N(-1),V=N(1);H.add(B,V);let $=new T(new at(.28,9,9),s);$.position.set(0,1.08,.02),$.castShadow=!0;let ce=new T(new at(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return ce.position.set(0,1.12,.02),H.add($,ce),W.add(H),e.add(W),e.userData={isCyclist:!0,wheels:w,legL:U,legR:q,armL:B,armR:V},e}let c=new Fe;e.add(c);let h=E=>{let _=new Fe;_.position.set(E,.76,0);let w=new T(new ge(.12,.1,.74,7),a);w.position.y=-.37,w.castShadow=!0;let b=new T(new ee(.18,.11,.28),o);return b.position.set(0,-.72,.05),_.add(w,b),_},d=h(-.15),u=h(.15),f=new T(new ge(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=E=>{let _=new Fe;_.position.set(E,1.5,0);let w=new T(new ge(.088,.078,.64,7),r);w.position.y=-.31,w.castShadow=!0;let b=new T(new at(.08,7,7),s);return b.position.y=-.65,_.add(w,b),_},y=g(-.37),p=g(.37),m=new T(new at(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new T(new at(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(d,u,f,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:p},e}function Up(i="red",e=!1){let t=new Fe,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new F({color:15847336}),a=new F({color:n}),o=new F({color:s}),l=new F({color:16052712}),c=E=>{let _=new Fe;_.position.set(E,.62,0);let w=new T(new ge(.115,.105,.28,7),o);w.position.y=-.14;let b=new T(new ge(.088,.078,.3,7),r);b.position.y=-.42,b.castShadow=!0;let x=new T(new ee(.17,.1,.27),l);return x.position.set(0,-.58,.05),_.add(w,b,x),_},h=c(-.14),d=c(.14),u=new T(new ge(.27,.32,.78,8),a);u.position.y=1,u.castShadow=!0;let f=E=>{let _=new Fe;_.position.set(E,1.3,0);let w=new T(new ge(.085,.08,.22,6),a);w.position.y=-.1;let b=new T(new ge(.07,.062,.36,6),r);b.position.y=-.36,b.castShadow=!0;let x=new T(new at(.068,6,6),r);return x.position.y=-.56,_.add(w,b,x),_},g=f(-.34),y=f(.34),p=new T(new jt(.18,.32,4),new F({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new T(new at(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new T(new at(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new F({color:2301982}));return M.position.y=1.71,t.add(h,d,u,g,y,p,m,M),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Fp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Rt(i);t.colorSpace=pt;let n=new T(new at(.42,12,12),new F({map:t}));return n.castShadow=!0,n}function Op(i=14240568,e=2765885,t=1.05){let n=new Fe,s=new F({color:e}),r=new F({color:15847336}),a=new F({color:i}),o=new F({color:16052712}),l=m=>{let M=new Fe;M.position.set(m,.64,0);let E=new T(new ge(.115,.105,.28,7),s);E.position.y=-.14;let _=new T(new ge(.088,.08,.32,7),r);_.position.y=-.44,_.castShadow=!0;let w=new T(new ee(.17,.1,.28),o);return w.position.set(0,-.6,.05),M.add(E,_,w),M},c=l(-.14),h=l(.14),d=new T(new ge(.28,.33,.84,8),a);d.position.y=1.04,d.castShadow=!0;let u=m=>{let M=new Fe;M.position.set(m*.35,1.36,.04);let E=new T(new ge(.085,.08,.2,6),a);E.position.y=-.09;let _=new T(new ge(.072,.065,.4,6),r);_.position.y=-.36,_.castShadow=!0;let w=new T(new at(.072,6,6),r);return w.position.y=-.58,M.add(E,_,w),M.rotation.z=-m*.2,M},f=u(-1),g=u(1),y=new T(new at(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new T(new at(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new F({color:2236189}));return p.position.y=1.74,n.add(c,h,d,f,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function kp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Rt(i);t.colorSpace=pt;let n=new T(new at(.36,10,10),new F({map:t}));return n.castShadow=!0,n}function Gp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Fe,s=new Fe;n.add(s);let r=[],a=[],o=we=>{let Q=document.createElement("canvas");Q.width=512,Q.height=192;let j=Q.getContext("2d"),_e=document.createElement("canvas");_e.width=512,_e.height=192;let oe=_e.getContext("2d");oe.fillStyle="#000000",oe.fillRect(0,0,512,192),j.fillStyle=t.upper,j.fillRect(0,0,512,98),j.fillStyle=t.lower,j.fillRect(0,98,512,68),j.fillStyle=t.skirt,j.fillRect(0,166,512,26),j.fillStyle=t.stripe,j.fillRect(0,106,512,6),j.fillStyle="rgba(255,255,255,0.45)",j.fillRect(0,115,512,2),j.fillStyle="#faf3e2",j.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',j.textAlign="center",j.textBaseline="middle",j.fillText(t.sideText,512*.5,140);let Ie=7,Te=20,Ye=10,Ve=(512-Te*2-Ye*(Ie-1))/Ie;for(let st=0;st<Ie;st++){let ke=Te+st*(Ve+Ye);if(we&&(st===0||st===4)){j.fillStyle=t.upper,j.fillRect(ke,18,Ve,152),j.fillStyle=t.lower,j.fillRect(ke,98,Ve,72),j.strokeStyle="#474c52",j.lineWidth=3,j.strokeRect(ke+1,19,Ve-2,150),j.beginPath(),j.moveTo(ke+Ve*.5,19),j.lineTo(ke+Ve*.5,169),j.stroke();for(let be=0;be<2;be++){let te=ke+5+be*(Ve*.5-2),ue=Ve*.5-8;j.fillStyle="#334857",j.fillRect(te,26,ue,66),j.fillStyle="rgba(210,235,248,0.22)",j.fillRect(te+2,28,ue-4,22),oe.fillStyle="#ffd984",oe.fillRect(te+1,27,ue-2,64)}}else j.fillStyle="#cfd4d8",j.fillRect(ke-2,22,Ve+4,68),j.fillStyle="#2d4150",j.fillRect(ke+2,26,Ve-4,60),j.fillStyle="rgba(218, 238, 250, 0.24)",j.fillRect(ke+3,27,Ve-6,17),j.fillStyle="#aeb6bc",j.fillRect(ke+1,45,Ve-2,3),j.fillRect(ke+Ve*.5-1,47,2,39),oe.fillStyle="#ffd67a",oe.fillRect(ke+3,27,Ve-6,58)}[118,394].forEach(st=>{j.fillStyle="#232629",j.beginPath(),j.arc(st,192,34,Math.PI,0),j.fill()});let qe=new Rt(Q);qe.colorSpace=pt;let k=new Rt(_e);return k.colorSpace=pt,{map:qe,emap:k}},l=()=>{let we=document.createElement("canvas");we.width=256,we.height=48;let Se=we.getContext("2d");Se.fillStyle="#fffaf0",Se.fillRect(0,0,256,48),Se.strokeStyle="#3d4248",Se.lineWidth=5,Se.strokeRect(2,2,252,44),Se.fillStyle=t.signTextColor,Se.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Se.textAlign="center",Se.textBaseline="middle",Se.fillText(t.routeText,128,25);let ie=new Rt(we);return ie.colorSpace=pt,ie},c=o(!0),h=o(!1),d=new F({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new F({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new F({color:t.upperHex}),g=new F({color:t.lowerHex}),y=new F({color:t.skirtHex}),p=new F({color:14015198}),m=new F({color:3225148}),M=new F({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,_=2.95,w=2.72,b=.65,x=[u,d,f,m,f,f],v=new T(new ee(_,w,E),x);v.position.y=b+w/2,v.castShadow=!0,v.receiveShadow=!0,je(v,2762274,.25),s.add(v);let P=new T(new ee(_+.04,1.25,.14),g);P.position.set(0,b+.72,E/2+.02);let A=new T(new ee(_+.05,.34,.16),y);A.position.set(0,b+.17,E/2+.03);let I=new T(new ee(_+.06,.1,.16),f);I.position.set(0,b+1.22,E/2+.03);let D=P.clone();D.position.z=-E/2-.02;let W=A.clone();W.position.z=-E/2-.03;let L=I.clone();L.position.z=-E/2-.03,s.add(P,A,I,D,W,L);let U=new T(new ee(_-.22,.24,E-.24),f);U.position.y=b+w+.12,U.castShadow=!0,je(U,3880496,.2),s.add(U),[-3.2,0,3.1].forEach(we=>{let Se=new T(new ee(1.15,.14,.95),f);Se.position.set(0,b+w+.3,we),Se.rotation.x=-.08,je(Se,4933184,.22),s.add(Se)}),[-.64,.64].forEach(we=>{let Se=new T(new ee(1.16,.92,.08),M);Se.position.set(we,b+1.88,E/2+.04),s.add(Se);let ie=new T(new ee(.05,.45,.04),m);ie.position.set(we-.18,b+1.62,E/2+.1),ie.rotation.z=-.45,s.add(ie)});let q=new T(new ee(.12,.96,.1),f);q.position.set(0,b+1.88,E/2+.05),s.add(q);let H=new F({map:l(),emissive:16770216,emissiveIntensity:0});r.push(H);let J=new T(new ee(1.9,.34,.12),m);J.position.set(0,b+2.52,E/2+.04);let N=new T(new Lt(1.82,.28),H);N.position.set(0,b+2.52,E/2+.11),s.add(J,N);let B=new T(new ee(1.2,.44,.08),m);B.position.set(0,b+.68,E/2+.08);let V=new T(new ee(.28,.28,.06),p);V.rotation.z=Math.PI/4,V.position.set(0,b+1.05,E/2+.1),s.add(B,V);let $=new F({color:16775388,emissive:16769162,emissiveIntensity:0});r.push($);let ce=new F({color:15109416}),z=new Ft({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:Yt});[-1.02,1.02].forEach(we=>{let Se=new T(new ge(.22,.22,.1,14),p);Se.rotation.x=Math.PI/2,Se.position.set(we,b+.68,E/2+.08);let ie=new T(new ge(.17,.17,.12,14),$);ie.rotation.x=Math.PI/2,ie.position.set(we,b+.68,E/2+.09);let Q=new T(new ee(.22,.12,.08),ce);Q.position.set(we*1.18,b+.94,E/2+.08),s.add(Se,ie,Q);let j=new T(new jt(1.75,7.2,12,1,!0),z);j.rotation.x=-Math.PI/2-.08,j.position.set(we,b+.42,E/2+3.7),j.visible=!1,a.push(j),s.add(j)}),[-1,1].forEach(we=>{let Se=new T(new ee(.46,.05,.05),m);Se.position.set(we*(_/2+.2),b+2.1,E/2+.12);let ie=new T(new ee(.12,.44,.22),m);ie.position.set(we*(_/2+.42),b+1.92,E/2+.18),s.add(Se,ie)}),[-.85,0,.85].forEach(we=>{let Se=new T(new ee(.74,.78,.08),M);Se.position.set(we,b+1.88,-E/2-.04),s.add(Se)});let re=new F({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(re),[-1.08,1.08].forEach(we=>{let Se=new T(new ee(.32,.2,.1),re);Se.position.set(we,b+.74,-E/2-.08),s.add(Se)});let de=new T(new ee(_+.18,.26,.26),p);de.position.set(0,b+.12,E/2+.16);let ve=de.clone();ve.position.z=-E/2-.16,s.add(de,ve);let Ee=new F({color:2237736}),Ae=new F({color:14212310}),We=[];return[[-_/2+.06,.62,3.35],[_/2-.06,.62,3.35],[-_/2+.06,.62,-3.25],[_/2-.06,.62,-3.25]].forEach(([we,Se,ie])=>{let Q=new Fe;Q.position.set(we,Se,ie);let j=new T(new ge(.62,.62,.36,16),Ee);j.rotation.z=Math.PI/2,j.castShadow=!0;let _e=new T(new ge(.34,.34,.4,12),Ae);_e.rotation.z=Math.PI/2;let oe=new T(new ee(.42,.48,.1),m);Q.add(j,_e,oe),n.add(Q),We.push(Q)}),n.userData.bodyGroup=s,n.userData.wheels=We,n.userData.litMaterials=r,n.userData.headlightCones=a,n}function Xt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:a=1}=i,o=new Fe,l=new Fe;o.add(l);let c=new F({color:16044715}),h=new F({color:e}),d=new F({color:t}),u=new F({color:2301725}),f=new F({color:16052712}),g=v=>{let P=new Fe;P.position.set(v,.56,0);let A=new T(new ge(.1,.085,.5,7),d);A.position.y=-.25,A.castShadow=!0;let I=new T(new ee(.18,.11,.28),f);return I.position.set(0,-.5,.05),P.add(A,I),P},y=g(-.13),p=g(.13);l.add(y,p);let m=new T(new ge(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let v=new T(new jt(.36,.34,10),d);v.position.y=.62,v.castShadow=!0,l.add(v)}let M=v=>{let P=new Fe;P.position.set(v,1.12,0);let A=new T(new ge(.08,.075,.22,6),h);A.position.y=-.1;let I=new T(new ge(.068,.062,.34,6),c);return I.position.y=-.34,I.castShadow=!0,P.add(A,I),P},E=M(-.3),_=M(.3);l.add(E,_);let w=new Fe;w.position.set(0,1.44,0);let b=new T(new at(.28,10,10),c);b.castShadow=!0;let x=new T(new at(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(x.position.y=.04,w.add(b,x),n){let v=new F({color:15087922});[-1,1].forEach(P=>{let A=new T(new at(.065,6,6),v);A.position.set(P*.28,.08,-.04);let I=new T(new at(.11,7,7),u);I.position.set(P*.36,.02,-.06),I.scale.set(.85,1.25,.85),w.add(A,I)})}else if(s){let v=new F({color:r}),P=new T(new ge(.26,.29,.14,10),v);P.position.y=.22;let A=new T(new ee(.34,.04,.22),v);A.position.set(0,.17,.24),w.add(P,A)}return l.add(w),o.userData={root:l,legL:y,legR:p,armL:E,armR:_,headGroup:w},o.scale.setScalar(a*1.12),o}function zp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Fe,a=new Fe;r.add(a);let o=new F({color:15847336}),l=new F({color:e}),c=new F({color:t}),h=new F({color:2367518}),d=w=>{let b=new Fe;b.position.set(w,.78,0);let x=new T(new ge(.13,.11,.78,7),c);return x.position.y=-.39,x.castShadow=!0,b.add(x),b},u=d(-.15),f=d(.15);a.add(u,f);let g=new T(new ge(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=w=>{let b=new Fe;b.position.set(w,1.56,0);let x=new T(new ge(.095,.085,.72,6),l);x.position.y=-.34,x.castShadow=!0;let v=new T(new at(.085,6,6),o);return v.position.y=-.72,b.add(x,v),b},p=y(-.4),m=y(.4);a.add(p,m);let M=new Fe;M.position.set(0,1.94,0);let E=new T(new at(.31,10,10),o);E.castShadow=!0;let _=new T(new at(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(_.position.y=.04,M.add(E,_),n){let w=new T(new at(.13,7,7),h);w.position.set(0,-.02,-.32),M.add(w)}return a.add(M),r.userData={root:a,legL:u,legR:f,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function Vp(i="bench"){let e=new Fe,t=new F({color:15716522}),n=i==="bench"?4744314:8080472,s=new F({color:n}),r=new F({color:15525592}),a=new F({color:2896957}),o=new F({color:14212320}),l=new F({color:10910290}),c=new F({color:16184298}),h=new F({color:i==="bench"?15660023:16049103}),d=new F({color:14467194}),u=new Fe;if(u.position.set(0,0,.92),i==="cart"){let V=new F({color:2500909});[-.56,.56].forEach(ce=>{let z=new T(new Mn(.32,.055,6,14),V);z.rotation.y=Math.PI/2,z.position.set(ce,.34,0),z.castShadow=!0,u.add(z)});let $=new T(new ge(.04,.04,.48,6),l);$.position.set(0,.24,-.45),u.add($),[-.36,.36].forEach(ce=>{let z=new T(new ge(.035,.035,.72,6),l);z.rotation.x=Math.PI/2-.28,z.position.set(ce,.78,-.62),u.add(z)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([V,$])=>{let ce=new T(new ee(.08,.52,.08),l);ce.position.set(V,.26,$),ce.castShadow=!0,u.add(ce)});let f=.68,g=.52+f/2,y=new T(new ee(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,je(y),u.add(y);let p=_s("冰  棍","#f7f4eb","#c82b22"),m=new Ft({map:p,side:Yt}),M=new T(new Lt(.86,.42),m);M.position.set(0,g,.39);let E=new T(new Lt(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let _=E.clone();_.position.x=.52,_.rotation.y=Math.PI/2,u.add(M,E,_);let w=new T(new ee(1.08,.14,.82),h);w.position.set(0,g+f/2+.06,0),w.castShadow=!0,je(w),u.add(w),e.add(u);let b=new Fe,x=i==="bench";if(x){let V=new T(new ee(.68,.08,.42),l);V.position.set(0,.52,-.15);let $=new T(new ee(.08,.52,.36),l);$.position.set(-.24,.26,-.15);let ce=$.clone();ce.position.x=.24,e.add(V,$,ce),b.position.set(0,-.24,-.15)}else b.position.set(0,0,-.18);[-.14,.14].forEach(V=>{let $=new T(new ge(.11,.095,.68,7),a);$.position.set(V,x?.54:.34,x?.18:0),x&&($.rotation.x=-.65),b.add($)});let v=new T(new ge(.28,.34,.82,8),s);v.position.y=1.06,v.castShadow=!0;let P=new T(new ee(.46,.62,.08),r);P.position.set(0,.96,.3),b.add(v,P);let A=new Fe;A.position.set(-.36,1.38,0);let I=new T(new ge(.085,.075,.62,6),s);I.position.y=-.3,A.add(I),A.rotation.x=-.35;let D=new Fe;D.position.set(.36,1.38,0);let W=new T(new ge(.085,.075,.62,6),s);W.position.y=-.3,D.add(W);let L=new Fe;L.position.set(0,-.62,.08);let U=new T(new ge(.02,.025,.28,5),l);U.rotation.x=Math.PI/2,U.position.z=.12;let q=new T(new ge(.24,.24,.03,12),d);q.rotation.z=Math.PI/2,q.position.set(0,.04,.32),L.add(U,q),D.add(L),D.rotation.x=-.95,b.add(A,D);let H=new Fe;H.position.set(0,1.72,0);let J=new T(new at(.29,10,10),t);J.castShadow=!0;let N=new T(new at(.305,10,7,0,Math.PI*2,0,Math.PI*.58),o);N.position.y=.04;let B=new T(new at(.13,8,8),o);return B.position.set(0,.02,-.3),H.add(J,N,B),b.add(H),e.add(b),e.userData={armR:D,fanGroup:L,headGroup:H},e.scale.setScalar(1.12),e}function Wp(i=4545134){let e=new Fe,t=new F({color:3093819}),n=new F({color:1974564}),s=new F({color:8019008}),r=new F({color:2040358}),a=new F({color:3093562}),o=new F({color:3882820}),l=new F({color:15716522}),c=new F({color:i}),h=new F({color:2502200}),d=[],u=(L,U,q,H)=>{let J=new Fe;J.position.set(U,q,H);let N=new T(new Mn(L,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let B=new T(new ee(.08,L*1.8,.06),t),V=new T(new ee(.08,.06,L*1.8),t);J.add(N,B,V),e.add(J),d.push(J)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new T(new ee(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,je(f);let g=new T(new ee(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new T(new ee(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(f,g,y,p,m);let M=new T(new dn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new T(new dn(.52,0),a);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let L=0;L<2;L++)for(let U=0;U<3;U++){let q=new T(new ge(.14,.14,.18,10),o);q.position.set(-.36+U*.32,.84+L*.19,-.05),q.castShadow=!0,e.add(q)}let _=new T(new ge(.03,.03,1.15,6),s);_.position.set(.42,1.48,.62),_.rotation.z=-.38,_.rotation.x=.22;let w=new T(new ee(.32,.04,.36),t);w.position.set(.22,1.06,.78),w.rotation.x=.3,e.add(_,w),[-.5,.5].forEach(L=>{let U=new T(new ge(.038,.038,.92,6),t);U.rotation.x=Math.PI/2-.36,U.position.set(L,.98,-.68),e.add(U)});let b=new Fe;b.position.set(0,0,-1.28);let x=L=>{let U=new Fe;U.position.set(L,.78,0);let q=new T(new ge(.12,.1,.78,7),h);return q.position.y=-.39,q.castShadow=!0,U.add(q),U},v=x(-.16),P=x(.16),A=new Fe;A.position.y=.78,A.rotation.x=.24;let I=new T(new ge(.3,.33,.86,8),c);I.position.y=.44,I.castShadow=!0,A.add(I),[-.36,.36].forEach(L=>{let U=new T(new ge(.085,.08,.72,6),c);U.position.set(L,.62,.32),U.rotation.x=-1.25,U.castShadow=!0,A.add(U)});let D=new T(new at(.29,10,10),l);D.position.y=1.08,D.castShadow=!0;let W=new T(new ge(.28,.31,.14,10),new F({color:3884109}));return W.position.y=1.32,A.add(D,W),b.add(v,P,A),e.add(b),e.userData={wheels:d,legL:v,legR:P},e.scale.setScalar(1.12),e}function Xp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:a=!1,scale:o=1}=i,l=new Fe,c=new Fe;l.add(c);let h=new F({color:15781800}),d=new F({color:e}),u=new F({color:t}),f=new F({color:s?13817562:2301725}),g=x=>{let v=new Fe;v.position.set(x,.78,0);let P=new T(new ge(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,v.add(P),v},y=g(-.15),p=g(.15);c.add(y,p);let m=new T(new ge(.3,.34,.86,8),d);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=x=>{let v=new Fe;v.position.set(x,1.54,0);let P=new T(new ge(.09,.08,.68,6),d);return P.position.y=-.33,P.castShadow=!0,v.add(P),v},E=M(-.38),_=M(.38);if(c.add(E,_),r){let x=new Fe;x.position.set(.06,-.72,.08);let v=new T(new ge(.22,.16,.28,8),new F({color:13209419})),P=new T(new dn(.17,0),new F({color:5672268}));P.position.y=.16,x.add(v,P),_.add(x)}if(a){let x=new T(new ee(.36,.42,.18),new F({color:6124114}));x.position.set(0,1.22,-.34),c.add(x)}let w=new T(new at(.3,10,10),h);w.position.y=1.92,w.castShadow=!0;let b=new T(new at(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(b.position.y=1.96,c.add(w,b),n){let x=new T(new at(.12,7,7),f);x.position.set(0,1.9,-.3),c.add(x)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:_},l.scale.setScalar(o*1.08),l}function vu(i="admin"){let e=Es[i]||Es.admin,t=new Fe,n=new Fe;t.add(n);let s=new F({color:16044974}),r=new F({color:e.jacket}),a=new F({color:16447471}),o=new F({color:e.pants}),l=new F({color:15920870}),c=new F({color:2235674}),h=new F({color:e.hat}),d=new F({color:e.hatBand}),u=new F({color:9394996}),f=new T(new ao(.68,.92,24),new Ft({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:Yt,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.14,t.add(f);let g=U=>{let q=new Fe;q.position.set(U,.8,0);let H=new T(new ge(.125,.105,.72,8),o);H.position.y=-.36,H.castShadow=!0;let J=new T(new ee(.22,.14,.34),l);return J.position.set(0,-.73,.06),J.castShadow=!0,q.add(H,J),q},y=g(-.155),p=g(.155);n.add(y,p);let m=new T(new ge(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new T(new ge(.22,.25,.12,8),a);M.position.y=1.7;let E=new T(new ee(.05,.78,.04),a);E.position.set(0,1.24,.34),n.add(m,M,E);let _=new T(new ee(.16,.34,.34),u);_.position.set(-.37,.96,-.02),_.castShadow=!0;let w=new T(new ee(.07,.96,.44),u);w.position.set(-.04,1.32,0),w.rotation.z=.56,n.add(_,w);let b=U=>{let q=new Fe;q.position.set(U,1.56,0);let H=new T(new ge(.095,.082,.6,7),r);H.position.y=-.3,H.castShadow=!0;let J=new T(new at(.09,7,7),s);return J.position.y=-.63,q.add(H,J),q},x=b(-.4),v=b(.4);n.add(x,v);let P=new Fe;P.position.set(0,1.96,0);let A=new T(new at(.31,12,12),s);A.castShadow=!0;let I=new T(new at(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);I.position.y=.03;let D=new T(new ge(.52,.54,.06,14),h);D.position.y=.22,D.castShadow=!0;let W=new T(new ge(.28,.33,.24,12),h);W.position.y=.35,W.castShadow=!0;let L=new T(new ge(.335,.338,.07,12),d);return L.position.y=.27,P.add(A,I,D,W,L),n.add(P),t.userData={root:n,legL:y,legR:p,armL:x,armR:v,headGroup:P,ring:f},t.scale.setScalar(1.28),t}function qp(i,e,t){let n=new Fe,{x:s,z:r}=Oe(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let o=new T(new ge(.28,.42,3.8,7),new F({color:8086347}));o.position.y=1.9,o.castShadow=!0;let l=new F({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new jt(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new T(new jt(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(o,c,h)}else if(a==="ugc_lawn"){let o=new T(new ee(8.4,.24,5.6),new F({color:12958632}));o.position.y=.12,o.receiveShadow=!0;let l=new F({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new ee(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(o,c);let h=new F({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([d,u])=>{let f=new T(new dn(.62,0),h);f.position.set(d,.56,u),f.castShadow=!0,n.add(f)})}else if(a==="ugc_trashbin"){let o=new T(new ee(1.4,.22,.8),new F({color:12038048}));o.position.y=.11;let l=new F({color:3043158}),c=new T(new ee(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new T(new ee(.54,1.12,.52),new F({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let d=new T(new ee(1.36,.14,.66),new F({color:4674650}));d.position.y=1.56,d.castShadow=!0,[-.58,.58].forEach(u=>{let f=new T(new ee(.08,1.4,.08),new F({color:3818311}));f.position.set(u,.88,0),n.add(f)}),n.add(o,c,h,d)}else if(a==="ugc_bench"){let o=new F({color:10771e3}),l=new F({color:3028283}),c=new T(new ee(2.8,.14,.72),o);c.position.set(0,.68,.04),c.castShadow=!0;let h=new T(new ee(2.8,.56,.12),o);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(d=>{let u=new T(new ee(.12,.68,.12),l);u.position.set(d,.34,.28);let f=new T(new ee(.12,1.16,.12),l);f.position.set(d,.58,-.26),n.add(u,f)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let o=new T(new ge(1.9,2,.56,10),new F({color:11030331}));o.position.y=.28,o.castShadow=!0;let l=new T(new ge(1.64,1.64,.14,10),new F({color:6048314}));l.position.y=.52;let c=new F({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new T(new at(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(o,l,h);let d=[15227471,16041038,15237032,16751426];for(let u=0;u<8;u++){let f=u/8*Math.PI*2,g=u%2===0?.92:.45,y=new T(new at(.22,6,6),new F({color:d[u%d.length]}));y.position.set(Math.cos(f)*g,.98+u%2*.22,Math.sin(f)*g),n.add(y)}}else if(a==="ugc_stonetable"){let o=new F({color:14209733}),l=new F({color:12169892}),c=new T(new ge(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new T(new ge(1.18,1.18,.18,14),o);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let d=0;d<4;d++){let u=d/4*Math.PI*2+Math.PI/4,f=new T(new ge(.36,.34,.56,10),o);f.position.set(Math.cos(u)*1.62,.28,Math.sin(u)*1.62),f.castShadow=!0,n.add(f)}}else if(a==="ugc_lamp"){let o=new F({color:4542550}),l=new T(new ge(.08,.13,6.2,8),o);l.position.y=3.1,l.castShadow=!0;let c=new T(new ee(1.2,.09,.09),o);c.position.set(.55,6.05,0);let h=new F({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let d=new T(new at(.26,8,8),h);d.position.set(1.08,5.88,0);let u=new T(new jt(2.6,5.8,12,1,!0),new Ft({color:16769689,transparent:!0,opacity:.16,side:Yt,depthWrite:!1}));u.position.set(1.08,2.95,0),u.visible=!1,t&&t.lampCones&&t.lampCones.push(u),n.add(l,c,d,u)}else if(a==="ugc_bike"){let o=new F({color:1974822}),l=new F({color:13620956}),c=y=>{let p=new Fe;p.position.set(0,.44,y);let m=new T(new Mn(.4,.055,6,14),o);m.rotation.y=Math.PI/2;let M=new T(new Mn(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new T(new ge(.032,.032,1.18,6),o);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let d=new T(new ge(.03,.03,.84,6),o);d.position.set(0,.72,-.32);let u=new T(new ee(.24,.09,.34),new F({color:6044452}));u.position.set(0,1.15,-.34);let f=new T(new ge(.03,.03,.96,6),l);f.position.set(0,.84,.62),f.rotation.x=-.22;let g=new T(new ge(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,d,u,f,g),n.scale.setScalar(1.22)}return n}function Yp(i,e){let t=new Fe,{x:n,z:s}=Oe(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new T(new ge(.09,.11,2.2,6),new F({color:13191477}));a.position.y=1.1;let o=new T(new at(.26,10,10),new F({color:16041038}));return o.position.y=2.25,t.add(a,o),t}var dM,fM,pM,mM,gM,Es,bu=Oi(()=>{No();_u();dM=new us({color:3551274,transparent:!0,opacity:.34}),fM=new F({color:11955284}),pM=new F({color:13616822}),mM=new F({color:3826768}),gM=new F({color:14274750});Es={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function xr(i){return xM.get(i)||Su[0]}function Ms(i){return yM.get(i)||Tu[0]}function fi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function lc(){try{let i=localStorage.getItem(wu),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function $p(i,e){if(!i||!e)return;let t=lc();t[i]=e;try{localStorage.setItem(wu,JSON.stringify(t))}catch{}}function _M(i){let e=lc();delete e[i];try{localStorage.setItem(wu,JSON.stringify(e))}catch{}}function Zp(i){return lc()[i]||""}function Jp({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),o=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),d=document.getElementById("ugcAvatarGrid"),u=document.getElementById("ugcHomeName"),f=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),_=document.getElementById("ugcPropRot"),w=document.getElementById("ugcPropPickTip"),b=document.getElementById("ugcPropEditRow"),x=document.getElementById("btnSavePropEdit"),v=document.getElementById("btnCancelPropEdit"),P=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),I=document.getElementById("ugcMyList"),D=document.getElementById("ugcDetailCard"),W=document.getElementById("closeUgcDetailBtn"),L=document.getElementById("ugcDetailAvatar"),U=document.getElementById("ugcDetailTitle"),q=document.getElementById("ugcDetailSub"),H=document.getElementById("ugcDetailBody"),J=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),B=document.getElementById("btnUgcDetailEdit"),V=document.getElementById("btnUgcDetailDelete"),$="home",ce="boy",z="ugc_poplar",re=null,de=null,ve=null,Ee=null,Ae=null,We=!1,Pe=!1,we={homes:[],props:[],roamers:[]};function Se(X="",R={}){let S={...R},Y=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(Y&&(S.Authorization=`Bearer ${Y}`),X){let ae=Zp(X);ae&&(S["X-Owner-Token"]=ae)}return S}function ie(X){return!!(Zp(X)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function Q(){d&&(d.innerHTML=Su.map(X=>`
      <button type="button" class="avatar-chip ${X.key===ce?"active":""}" data-avatar="${X.key}" title="${X.label}">
        <span class="av-ico" style="background:${X.bg}">${X.emoji}</span>
        <span class="av-lbl">${X.label}</span>
      </button>
    `).join(""))}function j(){m&&(m.innerHTML=Tu.map(X=>`
      <button type="button" class="ugc-prop-chip ${X.type===z?"active":""}" data-proptype="${X.type}" title="${X.desc}">
        <span class="up-ico">${X.icon}</span>
        <span class="up-lbl">${X.label}</span>
      </button>
    `).join(""))}function _e(){if(!P||!I)return;let X=lc(),R=(we.homes||[]).filter(K=>!K.hidden&&X[K.id]),S=(we.props||[]).filter(K=>!K.hidden&&X[K.id]),Y=R.length+S.length;if(Y===0){P.style.display="none";return}P.style.display="block",A&&(A.textContent=`${Y} 项`);let ae=[];R.forEach(K=>{let pe=xr(K.avatar),xe=K.address?`${K.name} · ${K.address}`:K.name;ae.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${pe.bg}">${pe.emoji}</span>
            <span class="ugc-my-name" title="${fi(xe)}">${fi(xe)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${fi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${fi(K.id)}">删除</button>
          </div>
        </div>
      `)}),S.forEach(K=>{let pe=Ms(K.propType),xe=K.note?`${pe.label}（${K.note}）`:pe.label;ae.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${pe.icon}</span>
            <span class="ugc-my-name" title="${fi(xe)}">${fi(xe)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${fi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${fi(K.id)}">删除</button>
          </div>
        </div>
      `)}),I.innerHTML=ae.join("")}function oe(){ve=null,Ee=null,re=null,de=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),b&&(b.style.display="none"),Te()}function Ie(X){$=X,o.forEach(R=>R.classList.toggle("active",R.dataset.ugcTab===X)),l&&(l.style.display=X==="home"?"block":"none"),c&&(c.style.display=X==="prop"?"block":"none"),Te()}function Te(){if(h)if(ve){let X=re&&re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${X}：可改头像/文字，也可点击地图换位置，改完点「保存修改」`}else if(re){let X=re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${X}，填写下方信息后点「挂上我家门牌」（也可重新点地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里点击你家所在的房子或院子位置";if(w){let X=Ms(z);Ee?w.textContent=`✏️ 正在修改「${X.icon} ${X.label}」：可换物件样式/改角度/改备注，点击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:w.textContent=`👆 当前已选「${X.icon} ${X.label}」，直接点击 3D 大院里的任意地面即可种下/摆放！`}}async function Ye(X=!0){try{let R=await fetch("/api/ugc",{headers:Se(),cache:"no-store"}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"加载失败");return we={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]},_e(),e&&e(we),we}catch(R){return!X&&i&&i(`加载玩家标注失败：${R.message}`),we}}function Ve(X){X&&(ue(),n&&!We&&n(),Ee=null,b&&(b.style.display="none"),ve=X.id,ce=X.avatar||"boy",re={u:X.u,v:X.v,y:X.y||4.2,buildingName:X.buildingName||""},u&&(u.value=X.name||""),f&&(f.value=X.address||""),g&&(g.value=X.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),Q(),Ie("home"),u&&u.focus())}function qe(X){X&&(ue(),n&&!We&&n(),ve=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),Ee=X.id,z=X.propType||"ugc_poplar",de={u:X.u,v:X.v},M&&(M.value=X.author||""),E&&(E.value=X.note||""),_&&(_.value=String(Math.round((X.rot||0)*180/Math.PI))),b&&(b.style.display="flex"),j(),Ie("prop"))}async function k(){if(Pe)return;if(!re){i("请先在 3D 大院画面里点一下你家所在的位置");return}let X=u.value.trim(),R=f.value.trim(),S=g.value.trim();if(!X){i("请填写你的称呼或家庭名称"),u.focus();return}Pe=!0,y.disabled=!0,y.textContent=ve?"保存中…":"提交中…";try{let Y={name:X,address:R,story:S,avatar:ce,u:re.u,v:re.v,y:re.y,buildingName:re.buildingName||""};if(ve){let ae=await fetch(`/api/ugc/home/${encodeURIComponent(ve)}`,{method:"PUT",headers:Se(ve,{"Content-Type":"application/json"}),body:JSON.stringify(Y)}),K=await ae.json();if(!ae.ok||!K.ok)throw new Error(K.error||"修改失败");let pe=we.homes.findIndex(xe=>xe.id===ve);pe>=0&&(we.homes[pe]=K.item),u.value="",f.value="",g.value="",oe(),_e(),e&&e(we),i(`✅ 已更新「${K.item.name}」的家庭门牌！`)}else{let ae=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Y)}),K=await ae.json();if(!ae.ok||!K.ok)throw new Error(K.error||"保存失败");K.editToken&&$p(K.item.id,K.editToken),we.homes.unshift(K.item),re=null,u.value="",f.value="",g.value="",Te(),_e(),e&&e(we),i(`🏡 已挂上「${K.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(Y){i(`操作失败：${Y.message}`)}finally{Pe=!1,y.disabled=!1,y.textContent=ve?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function st(){if(Pe||!Ee)return;let X=Ms(z),R=M?M.value.trim():"",S=E?E.value.trim():"",Y=(Number(_?_.value:0)||0)*Math.PI/180;Pe=!0,x&&(x.disabled=!0,x.textContent="保存中…");try{let ae={propType:z,author:R||"热心老街坊",note:S,rot:Y};de&&(ae.u=de.u,ae.v=de.v);let K=await fetch(`/api/ugc/prop/${encodeURIComponent(Ee)}`,{method:"PUT",headers:Se(Ee,{"Content-Type":"application/json"}),body:JSON.stringify(ae)}),pe=await K.json();if(!K.ok||!pe.ok)throw new Error(pe.error||"修改失败");let xe=we.props.findIndex(he=>he.id===Ee);xe>=0&&(we.props[xe]=pe.item),oe(),_e(),e&&e(we),i(`✅ 已更新「${X.icon} ${X.label}」！`)}catch(ae){i(`修改失败：${ae.message}`)}finally{Pe=!1,x&&(x.disabled=!1,x.textContent="💾 保存物件修改")}}async function ke(X,R){if(Pe)return!1;let S=Ms(z),Y=M?M.value.trim():"",ae=E?E.value.trim():"",K=(Number(_?_.value:0)||0)*Math.PI/180;Pe=!0;try{let pe=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:z,author:Y||"热心老街坊",note:ae,u:X,v:R,rot:K})}),xe=await pe.json();if(!pe.ok||!xe.ok)throw new Error(xe.error||"摆放失败");return xe.editToken&&$p(xe.item.id,xe.editToken),we.props.unshift(xe.item),_e(),e&&e(we),i(`已添置「${S.icon} ${S.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(pe){return i(`添置失败：${pe.message}`),!1}finally{Pe=!1}}async function Qe(X,R){if(window.confirm("确认删除你添加的这一项吗？"))try{let S=await fetch(`/api/ugc/${X}/${encodeURIComponent(R)}`,{method:"DELETE",headers:Se(R)}),Y=await S.json();if(!S.ok||!Y.ok)throw new Error(Y.error||"删除失败");_M(R),X==="home"?(we.homes=we.homes.filter(ae=>ae.id!==R),ve===R&&oe()):(we.props=we.props.filter(ae=>ae.id!==R),Ee===R&&oe()),Ae&&Ae.item&&Ae.item.id===R&&ue(),_e(),e&&e(we),i("已删除你添加的内容")}catch(S){i(`删除失败：${S.message}`)}}function be(X){if(!D||!X)return;Ae={kind:"home",item:X};let R=xr(X.avatar);L.textContent=R.emoji,L.style.background=R.bg,U.textContent=X.name,q.textContent=[X.address,X.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",H.innerHTML=X.story?fi(X.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',J.textContent=X.updatedAt?`标注于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`标注于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ie(X.id)?"flex":"none"),D.classList.add("open")}function te(X){if(!D||!X)return;Ae={kind:"prop",item:X};let R=Ms(X.propType);L.textContent=R.icon,L.style.background="#e8f5ee",U.textContent=R.label,q.textContent=`由「${X.author||"热心老街坊"}」添置`,H.innerHTML=X.note?fi(X.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${R.desc}，让老厂大院更有烟火气。</span>`,J.textContent=X.updatedAt?`添置于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`添置于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ie(X.id)?"flex":"none"),D.classList.add("open")}function ue(){Ae=null,D&&D.classList.remove("open")}return o.forEach(X=>{X.onclick=()=>Ie(X.dataset.ugcTab)}),d&&d.addEventListener("click",X=>{let R=X.target.closest("[data-avatar]");R&&(ce=R.getAttribute("data-avatar"),Q())}),m&&m.addEventListener("click",X=>{let R=X.target.closest("[data-proptype]");R&&(z=R.getAttribute("data-proptype"),j(),Te())}),y&&(y.onclick=k),p&&(p.onclick=()=>{u.value="",f.value="",g.value="",oe()}),x&&(x.onclick=st),v&&(v.onclick=()=>oe()),a&&(a.onclick=()=>{t&&t()}),W&&(W.onclick=ue),B&&(B.onclick=()=>{Ae&&(Ae.kind==="home"?Ve(Ae.item):qe(Ae.item))}),V&&(V.onclick=()=>{Ae&&Qe(Ae.kind,Ae.item.id)}),I&&I.addEventListener("click",X=>{let R=X.target.closest("[data-my-loc]");if(R&&s){let[ae,K]=R.getAttribute("data-my-loc").split(",").map(Number);s(ae,K);return}let S=X.target.closest("[data-my-edit]");if(S){let[ae,K]=S.getAttribute("data-my-edit").split(":"),xe=(ae==="home"?we.homes:we.props).find(he=>he.id===K);xe&&(ae==="home"?Ve(xe):qe(xe));return}let Y=X.target.closest("[data-my-del]");if(Y){let[ae,K]=Y.getAttribute("data-my-del").split(":");Qe(ae,K)}}),Q(),j(),Ie("home"),{show(X){We=!!X,r&&r.classList.toggle("open",We),We?_e():oe(),Te()},isOpen:()=>We,getActiveTab:()=>$,getState:()=>we,reload:Ye,openHomeDetail:be,openPropDetail:te,closeDetail:ue,handleMapPick({u:X,v:R,y:S,buildingName:Y}){return We?$==="home"?(re={u:X,v:R,y:S||4.2,buildingName:Y||""},Te(),i(ve?"已更新门牌新位置，点击「保存我家修改」生效":Y?`已选中「${Y}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),u&&u.focus(),!0):$==="prop"?Ee?(de={u:X,v:R},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(ke(X,R),!0):!1:!1}}}var wu,Su,Tu,xM,yM,Ru=Oi(()=>{wu="hhht_my_ugc_tokens_v1",Su=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Tu=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],xM=new Map(Su.map(i=>[i.key,i])),yM=new Map(Tu.map(i=>[i.type,i]))});function bt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function hc(i){return bt(i).replace(/\r?\n/g,"<br>")}function Kp({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:r,onRenameBuildingPin:a,onAdminAuthChanged:o}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),d=document.getElementById("guestbookOverlay"),u=document.getElementById("closeGuestbookBtn"),f=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),M=document.getElementById("btnAdminLoginSubmit"),E=document.getElementById("btnAdminLoginCancel"),_=document.getElementById("gbAdminTabs"),w=document.querySelectorAll(".gb-admin-tab"),b=document.getElementById("gbMessagesView"),x=document.getElementById("gbAdminHomesView"),v=document.getElementById("gbAdminPropsView"),P=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),I=document.getElementById("gbAdminHomesList"),D=document.getElementById("gbAdminPropsList"),W=document.getElementById("gbAdminRoamersList"),L=document.getElementById("gbAdminPinsList"),U=document.getElementById("gbAdminPinSearch"),q=document.getElementById("gbForm"),H=document.getElementById("gbName"),J=document.getElementById("gbContent"),N=document.getElementById("gbSubmitBtn"),B=document.getElementById("gbList"),V=document.getElementById("gbListCount"),$=sessionStorage.getItem(cc)||"",ce=!1,z="messages",re=null,de=[],ve={homes:[],props:[],roamers:[]},Ee=null,Ae=!1;function We(te={}){let ue={...te};return $&&(ue.Authorization=`Bearer ${$}`),ue}function Pe(te){z=te,w.forEach(ue=>ue.classList.toggle("active",ue.dataset.adminTab===te)),b&&(b.style.display=te==="messages"?"flex":"none"),x&&(x.style.display=te==="homes"?"flex":"none"),A&&(A.style.display=te==="pins"?"flex":"none"),v&&(v.style.display=te==="props"?"flex":"none"),P&&(P.style.display=te==="roamers"?"flex":"none"),te==="pins"&&j()}function we(){f&&(f.style.display=ce?"none":"inline-flex"),g&&(g.style.display=ce?"inline-flex":"none"),ce&&p&&(p.style.display="none"),_&&(_.style.display=ce?"flex":"none"),c&&(c.classList.toggle("is-admin",ce),c.textContent=ce?"🛡️ 管理台":"🔑 管理",c.title=ce?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),ce||Pe("messages"),o&&o(ce)}function Se(){let te=de.filter(K=>!K.hidden).length;if(h&&(h.textContent=te>99?"99+":String(te),h.style.display=te>0?"inline-flex":"none"),V){let K=de.filter(pe=>pe.hidden).length;V.textContent=ce&&K>0?`共 ${de.length} 条（含 ${K} 条已屏蔽）`:`共 ${de.length} 条留言`}let ue=document.querySelector('[data-admin-tab="messages"]'),X=document.querySelector('[data-admin-tab="homes"]'),R=document.querySelector('[data-admin-tab="pins"]'),S=document.querySelector('[data-admin-tab="props"]'),Y=document.querySelector('[data-admin-tab="roamers"]'),ae=n?n().filter(K=>K.visible).length:0;ue&&(ue.textContent=`💬 留言 (${de.length})`),X&&(X.textContent=`🏡 家庭标签 (${ve.homes.length})`),R&&(R.textContent=`🏷️ 建筑标签 (${ae})`),S&&(S.textContent=`🌱 玩家物件 (${ve.props.length})`),Y&&(Y.textContent=`🚶 溜达小人 (${ve.roamers.length})`)}function ie(){if(Se(),!!B){if(de.length===0){B.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}B.innerHTML=de.map(te=>{let ue=ce&&te.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",X=ce?`
          <button type="button" class="gb-hide-btn ${te.hidden?"is-restore":""}" data-hide-msg="${bt(te.id)}">
            ${te.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${bt(te.id)}">删除</button>
        `:"",R="";te.adminReply?R=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${bt(te.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${hc(te.adminReply)}</div>
          </div>
        `:ce||(R='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let S="";return ce&&(Ee===te.id?S=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${bt(te.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${bt(te.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${bt(te.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:S=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${bt(te.id)}">
                ${te.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${te.hidden?"is-hidden":""}" data-id="${bt(te.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${bt((te.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${bt(te.name)}</strong>
              ${ue}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${bt(te.createdAt||"")}</span>
              ${X}
            </div>
          </div>
          <div class="gb-item-content">${hc(te.content)}</div>
          ${R}
          ${S}
        </article>
      `}).join("")}}function Q(){Se(),I&&(ve.homes.length?I.innerHTML=ve.homes.map(te=>{let ue=xr(te.avatar),X=te.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${te.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ue.bg}">${ue.emoji}</span>
                  <strong class="gb-author-name">${bt(te.name)}</strong>
                  ${te.address?`<span class="gb-contact-chip">${bt(te.address)}</span>`:""}
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(te.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${te.u}" data-locate-v="${te.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${te.hidden?"is-restore":""}" data-ugc-hide="home:${bt(te.id)}">${te.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${bt(te.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${te.story?hc(te.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):I.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),D&&(ve.props.length?D.innerHTML=ve.props.map(te=>{let ue=Ms(te.propType),X=te.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${te.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${ue.icon}</span>
                  <strong class="gb-author-name">${ue.label}</strong>
                  <span class="gb-contact-chip">by ${bt(te.author||"热心老街坊")}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(te.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${te.u}" data-locate-v="${te.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${te.hidden?"is-restore":""}" data-ugc-hide="prop:${bt(te.id)}">${te.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${bt(te.id)}">删除</button>
                </div>
              </div>
              ${te.note?`<div class="gb-item-content">${hc(te.note)}</div>`:""}
            </article>
          `}).join(""):D.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),W&&(ve.roamers.length?W.innerHTML=ve.roamers.map(te=>{let ue=Es[te.style]||Es.blue,X=te.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${te.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ue.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${bt(te.name)}</strong>
                  <span class="gb-contact-chip">${bt(ue.label)}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(te.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${te.hidden?"is-restore":""}" data-ugc-hide="roamer:${bt(te.id)}">${te.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${bt(te.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):W.innerHTML='<div class="gb-empty">目前仅有常驻管理员「潘强」在院里溜达，还没有其他老街坊派出小人。</div>'),j()}function j(){if(!L||!n)return;let te=(U?U.value:"").trim().toLowerCase(),ue=n(),X=te?ue.filter(R=>(R.label||"").toLowerCase().includes(te)||(R.name||"").toLowerCase().includes(te)||(R.zone||"").toLowerCase().includes(te)):ue;if(!X.length){L.innerHTML=`<div class="gb-empty">${te?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}L.innerHTML=X.map(R=>{let S=R.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
        <article class="gb-item ${R.visible?"":"is-hidden"}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${R.visible?"#fdebe7":"#e6dfd1"};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${bt(R.label||R.name)}</strong>
              ${R.zone?`<span class="gb-contact-chip">${bt(R.zone)}</span>`:""}
              ${S}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${R.u}" data-locate-v="${R.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${bt(R.id)}" data-pin-cur="${bt(R.label||R.name)}">改名</button>
              ${R.visible?`<button type="button" class="gb-del-btn" data-pin-del="${bt(R.id)}">删除标签</button>`:`<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${bt(R.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function _e(te=!1){try{let[ue,X]=await Promise.all([fetch("/api/guestbook",{headers:We(),cache:"no-store"}),fetch("/api/ugc",{headers:We(),cache:"no-store"})]),R=await ue.json();if(!ue.ok||!R.ok)throw new Error(R.error||"加载失败");if(ce=!!R.isAdmin,!ce&&$&&($="",sessionStorage.removeItem(cc)),de=Array.isArray(R.messages)?R.messages:[],X.ok){let S=await X.json();S&&S.ok&&(ve={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]})}we(),ie(),ce&&Q()}catch(ue){!te&&i&&i(`留言板加载失败：${ue.message}`)}}async function oe(te){if(te.preventDefault(),Ae)return;let ue=H.value.trim(),X=J.value.trim();if(!ue){i("请填写你的名字或称呼"),H.focus();return}if(X.length<2){i("请至少写 2 个字"),J.focus();return}Ae=!0,N.disabled=!0,N.textContent="提交中…";try{let R=await fetch("/api/guestbook",{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({name:ue,content:X})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"提交失败");de.unshift(S.message),H.value="",J.value="",ie(),i("留言成功！管理员看到后会为您回复")}catch(R){i(`提交失败：${R.message}`)}finally{Ae=!1,N.disabled=!1,N.textContent="📮 发留言"}}async function Ie(){let te=m.value.trim();if(!te){i("请输入管理员口令"),m.focus();return}M.disabled=!0;try{let ue=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:te})}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"口令错误");$=X.token,sessionStorage.setItem(cc,$),m.value="",await _e(!0),e&&e(),re?(Pe(re),re=null):Pe("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(ue){i(ue.message||"口令验证失败"),m.select()}finally{M.disabled=!1}}async function Te(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:We()})}catch{}$="",ce=!1,Ee=null,sessionStorage.removeItem(cc),await _e(!0),e&&e(),i("已退出管理员模式")}async function Ye(te,ue){let X=String(ue||"").trim();if(!X){i("请输入回复内容");return}try{let R=await fetch(`/api/guestbook/${encodeURIComponent(te)}/reply`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({reply:X})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"回复失败");let Y=de.findIndex(ae=>ae.id===te);Y>=0&&(de[Y]=S.message),Ee=null,ie(),i("管理员回复已发布")}catch(R){i(`回复失败：${R.message}`)}}async function Ve(te){try{let ue=await fetch(`/api/guestbook/${encodeURIComponent(te)}/hide`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({})}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"操作失败");let R=de.findIndex(S=>S.id===te);R>=0&&(de[R]=X.message),ie(),i(X.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(ue){i(`操作失败：${ue.message}`)}}async function qe(te){if(window.confirm("确认彻底删除这条留言吗？"))try{let ue=await fetch(`/api/guestbook/${encodeURIComponent(te)}`,{method:"DELETE",headers:We()}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"删除失败");de=de.filter(R=>R.id!==te),ie(),i("已彻底删除该留言")}catch(ue){i(`删除失败：${ue.message}`)}}async function k(te,ue){try{let X=await fetch(`/api/ugc/${te}/${encodeURIComponent(ue)}/hide`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({})}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"操作失败");let S=te==="home"?ve.homes:te==="prop"?ve.props:ve.roamers,Y=S.findIndex(ae=>ae.id===ue);Y>=0&&(S[Y]=R.item),Q(),e&&e(),i(R.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(X){i(`操作失败：${X.message}`)}}async function st(te,ue){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let X=await fetch(`/api/ugc/${te}/${encodeURIComponent(ue)}`,{method:"DELETE",headers:We()}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"删除失败");te==="home"?ve.homes=ve.homes.filter(S=>S.id!==ue):te==="prop"?ve.props=ve.props.filter(S=>S.id!==ue):ve.roamers=ve.roamers.filter(S=>S.id!==ue),Q(),e&&e(),i("已彻底删除")}catch(X){i(`删除失败：${X.message}`)}}function ke(te=null){d&&(d.classList.add("open"),_e(!1).then(()=>{ce&&te&&Pe(te)}))}function Qe(te="homes"){d&&(d.classList.add("open"),re=te,_e(!1).then(()=>{ce?(Pe(te),re=null):p&&(p.style.display="flex",m&&m.focus())}))}function be(){d&&(d.classList.remove("open"),Ee=null,re=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>ke("messages")),c&&(c.onclick=()=>Qe("homes")),U&&U.addEventListener("input",j),u&&(u.onclick=be),d&&d.addEventListener("click",te=>{te.target===d&&be()}),window.addEventListener("keydown",te=>{te.key==="Escape"&&d&&d.classList.contains("open")&&be()}),q&&q.addEventListener("submit",oe),w.forEach(te=>{te.onclick=()=>Pe(te.dataset.adminTab)}),f&&p&&(f.onclick=()=>{let te=p.style.display==="flex";p.style.display=te?"none":"flex",!te&&m&&m.focus()}),E&&p&&(E.onclick=()=>{p.style.display="none"}),M&&(M.onclick=Ie),m&&m.addEventListener("keydown",te=>{te.key==="Enter"&&(te.preventDefault(),Ie())}),y&&(y.onclick=Te),B&&B.addEventListener("click",te=>{let ue=te.target.closest("[data-open-reply]");if(ue&&ce){Ee=ue.getAttribute("data-open-reply"),ie();let Y=B.querySelector(`[data-reply-input="${CSS.escape(Ee)}"]`);Y&&Y.focus();return}if(te.target.closest("[data-reply-cancel]")){Ee=null,ie();return}let X=te.target.closest("[data-reply-save]");if(X&&ce){let Y=X.getAttribute("data-reply-save"),ae=B.querySelector(`[data-reply-input="${CSS.escape(Y)}"]`);Ye(Y,ae?ae.value:"");return}let R=te.target.closest("[data-hide-msg]");if(R&&ce){Ve(R.getAttribute("data-hide-msg"));return}let S=te.target.closest("[data-del-id]");S&&ce&&qe(S.getAttribute("data-del-id"))}),[I,D,W,L].forEach(te=>{te&&te.addEventListener("click",async ue=>{let X=ue.target.closest("[data-locate-u]");if(X&&t){let pe=Number(X.getAttribute("data-locate-u")),xe=Number(X.getAttribute("data-locate-v"));be(),t(pe,xe);return}let R=ue.target.closest("[data-pin-del]");if(R&&ce&&s){let pe=R.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(pe)&&(Se(),j());return}let S=ue.target.closest("[data-pin-restore]");if(S&&ce&&r){let pe=S.getAttribute("data-pin-restore");await r(pe)&&(Se(),j());return}let Y=ue.target.closest("[data-pin-rename]");if(Y&&ce&&a){let pe=Y.getAttribute("data-pin-rename"),xe=Y.getAttribute("data-pin-cur")||"",he=window.prompt("请输入新的建筑标签名称（1~20字）：",xe);if(he===null)return;let fe=he.trim();if(!fe||fe.length>20){i("标签名称需为 1~20 字");return}await a(pe,fe)&&(Se(),j());return}let ae=ue.target.closest("[data-ugc-hide]");if(ae&&ce){let[pe,xe]=ae.getAttribute("data-ugc-hide").split(":");k(pe,xe);return}let K=ue.target.closest("[data-ugc-del]");if(K&&ce){let[pe,xe]=K.getAttribute("data-ugc-del").split(":");st(pe,xe)}})}),_e(!0),{open:ke,openAdminDesk:Qe,close:be,reload:()=>_e(!0),refreshPins:j}}var cc,jp=Oi(()=>{Ru();bu();cc="hhht_guestbook_admin_token"});function Qp(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=EM[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function MM(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,o[c]=l*h*.65}}return r}function vM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,d=.55*d+p*.5329522,u=-.7616*u-p*.016898,a[y]=(o+l+c+h+d+u+f+p*.5362)*.06,f=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function em({showToast:i}){let e=null,t=null,n=null,s=null,r=null,a=null,o=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,p=!0,m=!0,M=.58,E=.52,_="summer",w=null,b=0,x=0,v=0,P=0,A=document.getElementById("btnAudioToggle"),I=document.getElementById("audioFabLabel"),D=document.getElementById("audioPanel"),W=document.getElementById("closeAudioPanelBtn"),L=document.getElementById("btnAudioPlayPause"),U=document.getElementById("btnAudioPrev"),q=document.getElementById("btnAudioNext"),H=document.getElementById("audioTrackTitle"),J=document.getElementById("audioTrackSub"),N=document.getElementById("chkAudioMusic"),B=document.getElementById("chkAudioLeaves"),V=document.getElementById("rngAudioMusic"),$=document.getElementById("rngAudioLeaves");function ce(){if(e)return e;let Q=window.AudioContext||window.webkitAudioContext;if(!Q)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new Q,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=MM(e,2.2,2.5);let j=e.createGain();return j.gain.value=.34,r.connect(j),j.connect(t),n=e.createGain(),n.gain.value=p?M:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=m?E:0,s.connect(t),a=vM(e,7),e}function z(Q,j,_e){if(!e||!Q||_e<=.04)return;let oe=j,Ie=oe+_e,Te=e.createGain(),Ye=Math.min(.11,_e*.24),Ve=Math.min(.18,_e*.28),qe=.24;Te.gain.setValueAtTime(1e-4,oe),Te.gain.linearRampToValueAtTime(qe,oe+Ye),Te.gain.setValueAtTime(qe*.88,Math.max(oe+Ye+.01,Ie-Ve)),Te.gain.exponentialRampToValueAtTime(1e-4,Ie+.04);let k=e.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(Math.min(1850,Math.max(760,Q*1.95)),oe),k.Q.value=1.35;let st=e.createBiquadFilter();st.type="lowpass",st.frequency.setValueAtTime(2200,oe),st.Q.value=.7,st.connect(Te),k.connect(Te),Te.connect(n);let ke=e.createOscillator(),Qe=e.createOscillator(),be=e.createOscillator();ke.type="sawtooth",Qe.type="sawtooth",be.type="triangle",ke.frequency.setValueAtTime(Q*.994,oe),ke.frequency.exponentialRampToValueAtTime(Q,oe+.055),Qe.frequency.setValueAtTime(Q*.994,oe),Qe.frequency.exponentialRampToValueAtTime(Q,oe+.055),Qe.detune.setValueAtTime(7.8,oe),be.frequency.setValueAtTime(Q,oe);let te=e.createGain();te.gain.value=.34;let ue=e.createGain();ue.gain.value=.34;let X=e.createGain();if(X.gain.value=.56,ke.connect(te),te.connect(k),te.connect(st),Qe.connect(ue),ue.connect(k),ue.connect(st),be.connect(X),X.connect(st),_e>.55){let R=e.createOscillator(),S=e.createGain();R.frequency.value=5.1,S.gain.setValueAtTime(0,oe),S.gain.linearRampToValueAtTime(3.2,oe+.32),R.connect(S),S.connect(ke.detune),S.connect(Qe.detune),R.start(oe),R.stop(Ie+.06)}if(a){let R=e.createBufferSource();R.buffer=a;let S=e.createBiquadFilter();S.type="bandpass",S.frequency.value=1450,S.Q.value=2;let Y=e.createGain();Y.gain.setValueAtTime(1e-4,oe),Y.gain.linearRampToValueAtTime(.032,oe+.04),Y.gain.exponentialRampToValueAtTime(1e-4,Math.min(Ie,oe+.18)),R.connect(S),S.connect(Y),Y.connect(n),R.start(oe,Math.random()*4,Math.min(.22,_e))}ke.start(oe),Qe.start(oe),be.start(oe),ke.stop(Ie+.06),Qe.stop(Ie+.06),be.stop(Ie+.06)}function re(Q,j,_e){if(!e||!Q||!Q.length)return;let oe=Math.min(.45,_e/Math.max(3,Q.length+1));(Q.length>=3?[Q[0],Q[1],Q[2],Q[1]]:Q).forEach((Te,Ye)=>{let Ve=Qp(Te);if(!Ve)return;let qe=j+Ye*oe;if(qe>=j+_e)return;let k=Math.min(_e-Ye*oe+.4,1.8),st=e.createOscillator();st.type="triangle",st.frequency.setValueAtTime(Ve,qe);let ke=e.createBiquadFilter();ke.type="lowpass",ke.frequency.setValueAtTime(980,qe),ke.frequency.exponentialRampToValueAtTime(340,qe+k);let Qe=e.createGain();Qe.gain.setValueAtTime(1e-4,qe),Qe.gain.linearRampToValueAtTime(Ye===0?.085:.058,qe+.025),Qe.gain.exponentialRampToValueAtTime(1e-4,qe+k),st.connect(ke),ke.connect(Qe),Qe.connect(n),st.start(qe),st.stop(qe+k+.05)})}function de(){if(!e||o)return;o=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let Q=e.createBufferSource();Q.buffer=a,Q.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let j=e.createGain();j.gain.value=.72,Q.connect(d),d.connect(j),j.connect(h);let _e=e.createBufferSource();_e.buffer=a,_e.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let oe=e.createGain();oe.gain.value=.46,_e.connect(u),u.connect(oe),oe.connect(h);let Ie=e.createBufferSource();Ie.buffer=a,Ie.loop=!0;let Te=e.createBiquadFilter();Te.type="highpass",Te.frequency.value=4400;let Ye=e.createGain();Ye.gain.value=.16,Ie.connect(Te),Te.connect(Ye),Ye.connect(h),Q.start(0,.2),_e.start(0,2.4),Ie.start(0,4.1),l.push(Q,_e,Ie);let Ve=()=>{if(!o||!e)return;let qe=e.currentTime,k=.5+.24*Math.sin(qe*.41)+.16*Math.sin(qe*.19+1.4)+.1*Math.sin(qe*.93+.7),st=Math.max(.16,Math.min(1,k)),ke=2650,Qe=760,be=1;_==="autumn"?(ke=3100,Qe=880,be=1.12):_==="winter"?(ke=1650,Qe=520,be=.78):_==="dusk"&&(ke=2350,Qe=680,be=.94),h&&h.gain.setTargetAtTime(st*.65*be,qe,.18),d&&d.frequency.setTargetAtTime(ke+st*950,qe,.2),u&&u.frequency.setTargetAtTime(Qe+st*320,qe,.25),f&&f.pan.setTargetAtTime(Math.sin(qe*.23)*.42,qe,.3),c=requestAnimationFrame(Ve)};c=requestAnimationFrame(Ve)}function ve(){o=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(Q=>{try{Q.stop()}catch{}}),l=[]}function Ee(){if(!g||!e)return;let Q=ji[y],j=60/Q.bpm,_e=e.currentTime+.28;for(;x<_e;){let[oe,Ie]=Q.melody[b],Te=Ie*j;if(p&&oe&&oe!=="R"&&z(Qp(oe),x,Te*.94),x+=Te,b++,b>=Q.melody.length){y=(y+1)%ji.length,b=0,v=0,x+=1.6,P=x,ie();break}}for(;P<_e;){let oe=ji[y].chords;if(!oe||!oe.length)break;let[Ie,Te]=oe[v%oe.length],Ye=Te*j;p&&re(Ie,P,Ye),P+=Ye,v++}}function Ae(){if(!e)return;let Q=e.currentTime;n&&n.gain.setTargetAtTime(p?M:1e-4,Q,.08),s&&s.gain.setTargetAtTime(m?E:1e-4,Q,.12)}function We(){let Q=ce();if(!Q)return;Q.state==="suspended"&&Q.resume(),g=!0,Ae(),de(),b=0,v=0;let j=Q.currentTime+.08;x=j,P=j,clearInterval(w),w=setInterval(Ee,90),Ee(),ie()}function Pe(){g=!1,clearInterval(w),w=null,ve(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),ie()}function we(Q){if(y=(y+Q+ji.length)%ji.length,b=0,v=0,g&&e){let j=e.currentTime+.06;x=j,P=j}else We();ie(),i&&i(`正在演奏：${ji[y].title}`)}function Se(Q){_=Q||"summer"}function ie(){let Q=ji[y];A&&A.classList.toggle("playing",g),I&&(I.textContent=g?`演奏中 · ${Q.title.split(" · ")[0]}`:"怀旧口琴"),L&&(L.textContent=g?"⏸ 暂停":"▶ 播放"),H&&(H.textContent=Q.title),J&&(J.textContent=Q.subtitle),N&&(N.checked=p),B&&(B.checked=m)}return A&&D&&(A.onclick=Q=>{Q.stopPropagation();let j=!D.classList.contains("open");D.classList.toggle("open",j),!g&&j&&(We(),i&&i("🎵 已开启《往事只能回味》复音口琴与白杨树叶沙沙声"))}),W&&D&&(W.onclick=()=>D.classList.remove("open")),document.addEventListener("click",Q=>{!D||!D.classList.contains("open")||D.contains(Q.target)||A&&A.contains(Q.target)||D.classList.remove("open")}),L&&(L.onclick=()=>{g?(Pe(),i&&i("已暂停怀旧口琴与风声")):(We(),i&&i(`🎵 正在演奏：${ji[y].title}`))}),U&&(U.onclick=()=>we(-1)),q&&(q.onclick=()=>we(1)),N&&(N.onchange=Q=>{p=Q.target.checked,Ae()}),B&&(B.onchange=Q=>{m=Q.target.checked,Ae()}),V&&(V.value=String(Math.round(M*100)),V.oninput=Q=>{M=Number(Q.target.value)/100,M>.01&&!p&&(p=!0,N&&(N.checked=!0)),Ae()}),$&&($.value=String(Math.round(E*100)),$.oninput=Q=>{E=Number(Q.target.value)/100,E>.01&&!m&&(m=!0,B&&(B.checked=!0)),Ae()}),ie(),{startPlayback:We,stopPlayback:Pe,setSeason:Se,isPlaying:()=>g}}var EM,ji,tm=Oi(()=>{EM={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};ji=[{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var sv=zm(()=>{No();Mp();bu();_u();jp();tm();Ru();var Lu="hhht_machine_tool_2004_v29",bM=document.getElementById("canvasWrap"),zn=new Xr;zn.background=new tt(15722712);zn.fog=new Wr(15722712,72e-5);var Pt=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);Pt.position.set(295,290,325);var qu=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),qt;try{qt=new Do({antialias:!qu,powerPreference:"high-performance"})}catch{qt=new Do({antialias:!1})}qt.setSize(window.innerWidth,window.innerHeight);qt.setPixelRatio(Math.min(window.devicePixelRatio||1,qu?1.5:2));qt.shadowMap.enabled=!0;qt.shadowMap.type=dl;qt.toneMapping=vo;qt.toneMappingExposure=1.06;bM.appendChild(qt.domElement);var Bt=new oc(Pt,qt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.07;Bt.maxPolarAngle=Math.PI/2-.04;Bt.minDistance=16;Bt.maxDistance=880;Bt.screenSpacePanning=!1;Bt.zoomToCursor=!0;Bt.mouseButtons={LEFT:Kn.PAN,MIDDLE:Kn.ROTATE,RIGHT:null};Bt.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};Bt.rotateSpeed=.78;Bt.panSpeed=.95;Bt.target.set(0,0,10);var pc=new fo(16775659,10195070,.92);zn.add(pc);var Ln=new go(16773590,1.45);Ln.position.set(220,310,190);Ln.castShadow=!0;var nm=qu?1024:2048;Ln.shadow.mapSize.set(nm,nm);Ln.shadow.camera.near=40;Ln.shadow.camera.far=1100;var Sc=360;Ln.shadow.camera.left=-Sc;Ln.shadow.camera.right=Sc;Ln.shadow.camera.top=Sc;Ln.shadow.camera.bottom=-Sc;Ln.shadow.bias=-45e-5;zn.add(Ln);var xi=null,rt=null,Gt="orbit",Tc="summer",ko=.52,mc=!1,xm=!0,Du=!0,ym=null,Fo=null,$t=new Fe,Qi=new Fe,vs=new Fe,ct=new Fe,Hu=new Fe;zn.add($t,Qi,vs,ct,Hu);var gc=[],Hi={homes:[],props:[]},pn=null,Nu=null,ns=null,Kt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},xc=new Map,uc=[],Uo=[],gt={players:[],ball:null,ballPos:new O,ballTarget:new O,ballStart:new O,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Bu=[],Sr=[],Uu=[],Fu=[],vr={jumpRope:null,rubberBand:null,hideSeek:null},ws={fireworks:null,marbles:null,chickenFights:[]},ni={barsPlayers:[],ringsPlayer:null,spectators:[]},Gn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},Ou=[],_c="admin_panqiang",ku="hhht_my_roamer_v1",im=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],xt={agents:[],stops:[],followedId:null};function is(){try{let i=localStorage.getItem(ku);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function Go(i){try{i?localStorage.setItem(ku,JSON.stringify(i)):localStorage.removeItem(ku)}catch{}}function bs(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Me={mesh:null,pos:new O(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},nn=null;function wM(i){for(;$t.children.length;)$t.remove($t.children[0]);let e=i.meta.worldSize||600,t=new Lt(e*4,e*4),n=new F({color:15196105}),s=new T(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,$t.add(s),Nu=s;let r=new T(new ee(e+12,8,e+12),new F({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,$t.add(r);let a=new T(new Lt(e,e),new F({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},$t.add(a),pn=new T(new Lt(e,e),new F({color:16777215,transparent:!0,opacity:ko,depthWrite:!1})),pn.rotation.x=-Math.PI/2,pn.position.y=.04,pn.receiveShadow=!0,pn.visible=!1,pn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},$t.add(pn);let o=new F({color:12367528,transparent:!0,opacity:.72}),l=new F({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let _=Oe(E.u1,E.v1,e),w=Oe(E.u2,E.v2,e),b=w.x-_.x,x=w.z-_.z,v=Math.hypot(b,x),P=new T(new Lt(E.width||10,v),E.style==="avenue"?o:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(b,x),P.position.set((_.x+w.x)/2,.09,(_.z+w.z)/2),P.receiveShadow=!0,$t.add(P)});let c=Ap(),h=Cp(),d=Pp();(i.zones||[]).forEach(E=>{let _=((E.u1+E.u2)/2-.5)*e,w=((E.v1+E.v2)/2-.5)*e,b=Math.abs(E.u2-E.u1)*e,x=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let v=new T(new Lt(b,x),new F({map:c,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,w),v.receiveShadow=!0,$t.add(v)}else if(E.type==="basketball_courts"){let v=new T(new Lt(b,x),new F({map:h,transparent:!0,opacity:.94}));v.rotation.x=-Math.PI/2,v.position.set(_,.15,w),v.receiveShadow=!0,$t.add(v)}else if(E.type==="coal_yard"){let v=new T(new Lt(b,x),new F({map:d,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,w),v.receiveShadow=!0,$t.add(v)}else if(E.type==="plaza"){let v=new T(new Lt(b,x),new F({color:14274487,transparent:!0,opacity:.8}));v.rotation.x=-Math.PI/2,v.position.set(_,.12,w),v.receiveShadow=!0,$t.add(v)}else if(E.type==="triangle_garden"){let v=new En;v.moveTo(-b/2,-x/2),v.lineTo(b/2,-x/2),v.lineTo(b/2,x/2),v.closePath();let P=new On(v,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let A=new F({color:6786902});Kt.foliageMaterials.push(A);let I=new T(P,A);I.position.set(_,.55,w),I.receiveShadow=!0,$t.add(I)}});let u=wp(),f=new F({color:9585461}),g=new F({color:8614760}),y=3,p=(E,_,w,b)=>{let x=Oe(E,_,e),v=Oe(w,b,e),P=v.x-x.x,A=v.z-x.z,I=Math.hypot(P,A);if(I<1)return;let D=u.clone();D.needsUpdate=!0,D.repeat.set(Math.max(1,Math.round(I/8)),1);let W=new F({map:D}),L=new T(new ee(.65,y,I),[W,W,g,f,f,f]);L.position.set((x.x+v.x)/2,y/2,(x.z+v.z)/2),L.rotation.y=Math.atan2(P,A),L.castShadow=!0,L.receiveShadow=!0,$t.add(L);let U=Math.max(2,Math.floor(I/12)+1),q=new ee(.95,y+.18,.95);for(let H=0;H<U;H++){let J=H/(U-1),N=new T(q,f);N.position.set(x.x+P*J,(y+.18)/2,x.z+A*J),N.castShadow=!0,$t.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,_,w,b,x=2.2)=>{let v=Oe(E,_,e),P=Oe(w,b,e),A=P.x-v.x,I=P.z-v.z,D=Math.hypot(A,I);if(D<.8)return;let W=u.clone();W.needsUpdate=!0,W.repeat.set(Math.max(1,Math.round(D/7)),1);let L=new F({map:W}),U=new T(new ee(.45,x,D),[L,L,g,f,f,f]);U.position.set((v.x+P.x)/2,x/2,(v.z+P.z)/2),U.rotation.y=Math.atan2(A,I),U.castShadow=!0,U.receiveShadow=!0,$t.add(U);let q=Math.max(2,Math.floor(D/10)+1),H=new ee(.68,x+.14,.68);for(let J=0;J<q;J++){let N=J/(q-1),B=new T(H,f);B.position.set(v.x+A*N,(x+.14)/2,v.z+I*N),B.castShadow=!0,$t.add(B)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,_,w,b)=>{let x=Oe(E,_,e),v=Oe(w,b,e),P=v.x-x.x,A=v.z-x.z,I=Math.hypot(P,A);if(I<1)return;let D=new Fe;D.position.set(x.x,0,x.z),D.rotation.y=Math.atan2(P,A);let W=new F({color:12367272}),L=new F({color:10260096}),U=new F({color:12108490}),q=new T(new ee(.42,.55,I),W);q.position.set(0,.275,I/2),q.castShadow=!0,q.receiveShadow=!0,D.add(q),[.72,1.92,2.28].forEach(z=>{let re=new T(new ee(.09,.08,I),U);re.position.set(0,z,I/2),re.castShadow=!0,D.add(re)});let H=Math.max(2,Math.round(I/5)),J=new ee(.56,2.55,.56),N=new ee(.68,.14,.68);for(let z=0;z<=H;z++){let re=I*z/H,de=new T(J,L);de.position.set(0,1.275,re),de.castShadow=!0;let ve=new T(N,W);ve.position.set(0,2.6,re),D.add(de,ve)}let B=.42,V=new ge(.028,.028,1.9,5),$=new jt(.048,.16,4),ce=new Mn(.14,.024,5,10);for(let z=.35;z<I-.3;z+=B){let re=z%(I/H);if(re<.34||re>I/H-.34)continue;let de=new T(V,U);de.position.set(0,1.5,z),de.castShadow=!0;let ve=new T($,U);if(ve.position.set(0,2.5,z),D.add(de,ve),Math.round(z/B)%2===0){let Ee=new T(ce,U);Ee.rotation.y=Math.PI/2,Ee.position.set(0,2.1,z),D.add(Ee)}}$t.add(D)})(.866,.339,.965,.339)}function SM(i=null){for(;Qi.children.length;)Qi.remove(Qi.children[0]);xc.clear(),Kt.litMaterials.length=0,Kt.foliageMaterials.length=0,Kt.snowMeshes.length=0,Kt.billboards.length=0,Kt.flags.length=0,Kt.smokeEmitters.length=0,Kt.lampCones.length=0;let e=rt.meta.worldSize||600;(rt.buildings||[]).forEach(t=>{let n=Np(t,e,Kt);Qi.add(n),xc.set(t.id,n)}),(rt.props||[]).forEach(t=>{let n=Bp(t,e,Kt);Qi.add(n)}),Kt.billboards.forEach(t=>{t.visible=Du}),$u(Tc,!0),i&&xc.has(i)?Vo(i):si(),Ac(),Lc(),Rc(),Zu()}function TM(){for(;ct.children.length;)ct.remove(ct.children[0]);Uo.length=0;let i=rt.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let a=e[r%e.length],o=Oe(a.u1,a.v1,i),l=Oe(a.u2,a.v2,i),c=Bo(!0);ct.add(c),Uo.push({mesh:c,points:[o,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Oe(.44,.1,i),Oe(.438,.322,i),Oe(.436,.468,i),Oe(.434,.486,i),Oe(.362,.486,i),Oe(.355,.54,i),Oe(.355,.84,i)],[Oe(.69,.322,i),Oe(.44,.322,i),Oe(.436,.468,i),Oe(.442,.505,i),Oe(.442,.562,i),Oe(.655,.562,i)],[Oe(.18,.322,i),Oe(.436,.322,i),Oe(.436,.468,i),Oe(.432,.486,i),Oe(.358,.486,i),Oe(.354,.562,i),Oe(.18,.562,i)]];for(let r=0;r<14;r++){let a=t[r%t.length],o=Bo(!0);ct.add(o);let l=[],c=0;for(let d=0;d<a.length-1;d++){let u=Math.hypot(a[d+1].x-a[d].x,a[d+1].z-a[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;Uo.push({mesh:o,points:a,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let a=Oe(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),o=Oe(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Bo(!1);ct.add(l),Uo.push({mesh:l,points:[a,o],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}RM(i),CM(i),IM(i),DM(i),NM(i),UM(i),OM(i),GM(i),qM(i),Me.mesh=Bo(!1);let s=new T(new ge(.32,.36,.2,10),new F({color:13191477}));s.position.y=2.18,Me.mesh.add(s),Me.mesh.scale.setScalar(1.3),Me.mesh.position.copy(Me.pos),Me.mesh.visible=!1,zn.add(Me.mesh)}function RM(i){gt.players=[];let e=Oe(.794,.398,i),t=Oe(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,a=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:a};let o=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=Up(d,!!f.keeper),p=n+f.rx*r,m=s+f.rz*a;y.position.set(p,0,m),ct.add(y),gt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:p,homeZ:m,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",o),c("blue",l);let h=Fp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function AM(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));gt.ballTarget.set(u,.42,f);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,a=null,o=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<o&&(o=c,a=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===a?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function CM(i){Bu.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let a=Oe(s.u1,s.v1,i),o=Oe(s.u2,s.v2,i),l=(a.x+o.x)/2,c=(a.z+o.z)/2,h=o.x-a.x,d=o.z-a.z,u=[],f=(y,p,m,M)=>{p.forEach((E,_)=>{let w=Op(m,M,s.scale),b=l+E.rx*h,x=c+E.rz*d;w.position.set(b,0,x),ct.add(w),u.push({mesh:w,team:y,roleIdx:_,rx:E.rx,rz:E.rz,speed:4.8+_%3*.7,phase:r*1.7+y*2.1+_*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=kp();g.position.set(l,1.2,c),ct.add(g),Bu.push({bounds:{minX:a.x,maxX:o.x,minZ:a.z,maxZ:o.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new O(l,3.25,a.z+.6),hoopSouth:new O(l,3.25,o.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new O(l,1.2,c),flightEnd:new O(l,1.2,c),nextCarrierIdx:0})})}function PM(i,e){for(let t of Bu){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((a,o)=>{let l=a.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=a.rx*n.cw*(l?.95:.72),d=Math.abs(a.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+a.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+a.phase)*1.15;o===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+a.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-a.mesh.position.x,y=f-a.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,a.speed*i);a.mesh.position.x+=g/p*m,a.mesh.position.z+=y/p*m,a.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+a.phase)*.45;a.mesh.userData.legL.rotation.x=M,a.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;a.mesh.rotation.y=Math.atan2(n.cx-a.mesh.position.x,m-a.mesh.position.z),a.mesh.userData.legL.rotation.x=0,a.mesh.userData.legR.rotation.x=0}if(o===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)a.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,a.mesh.userData.armL.rotation.x=-2.4,a.mesh.userData.armR.rotation.x=-2.4;else{a.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+a.phase)*.25;a.mesh.userData.armL.rotation.x=m,a.mesh.userData.armR.rotation.x=o===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let a=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,o=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+o*.65,.36+a,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function IM(i){Sr.length=0,Uu.length=0,Fu.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,o])=>{let l=Oe(a,o,i);return new O(l.x,0,l.z)}),n=new rr(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,o)=>{let l=Gp(a.color);ct.add(l),l.userData.litMaterials&&Uu.push(...l.userData.litMaterials),l.userData.headlightCones&&Fu.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),Sr.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:o*2.1})})}function LM(i,e){if(!Sr.length)return;let t=.62;for(let n of Sr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let o=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=o;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function DM(i){let e=Oe(.347,.236,i),t=Xt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Xt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Xt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],a=new F({color:16246468}),o=16;for(let E=0;E<o;E++){let _=new T(new ge(.045,.045,1,6),a);ct.add(_),r.push(_)}ct.add(t,n,s),vr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=Oe(.347,.194,i),c=Xt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Xt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=Xt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new F({color:16018565}),new F({color:16240455})].map(E=>{let _=new T(new ge(.032,.032,1,6),E),w=new T(new ge(.032,.032,1,6),E);return ct.add(_,w),{segA:_,segB:w}});ct.add(c,h,d),vr.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=Oe(.3522,.157,i),y=Xt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let p=[Oe(.3522,.157,i),Oe(.347,.156,i),Oe(.3465,.146,i),Oe(.347,.162,i),Oe(.3465,.171,i),Oe(.35,.168,i),Oe(.348,.157,i),Oe(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,_)=>{let w=Oe(E.u,E.v,i),b=Xt(E);return b.position.set(w.x,0,w.z),b.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(b),{mesh:b,baseX:w.x,baseZ:w.z,peekDirX:E.peekDirX,phase:_*1.9}});vr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function Au(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let o=new O(n/a,s/a,r/a);i.quaternion.setFromUnitVectors(new O(0,1,0),o)}function HM(i,e){let t=vr.jumpRope;if(t){let r=e*5,a=Math.sin(r),o=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+o*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+o*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,d=o*.26,u=t.ropeSegs.length,f=[];for(let p=0;p<=u;p++){let m=p/u,M=Math.sin(m*Math.PI),E=l+d+o*1.48*M,_=Math.max(.08,h+.35*M+a*1.38*M),w=c-2.15+4.3*m;f.push(new O(E,_,w))}for(let p=0;p<u;p++)Au(t.ropeSegs[p],f[p],f[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=vr.rubberBand;if(n){let r=e*4.4,a=Math.abs(Math.sin(r)),o=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+o*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-a)*.12;[-.24,.24].forEach((u,f)=>{let g=new O(l+u,h,c-2.28),y=new O(l+u,h,c+2.28),p=f===0&&o<0||f===1&&o>=0?d:0,m=new O(l+u+o*.08,h-p,n.jumper.position.z);Au(n.bands[f].segA,g,m),Au(n.bands[f].segB,m,y)})}let s=vr.hideSeek;if(s){let r=e%14,a=r<5,o=s.seeker;if(a)o.position.set(s.countSpot.x,0,s.countSpot.z),o.rotation.y=Math.PI*.5,o.userData.root.position.y=0,o.userData.armL.rotation.x=-2.25,o.userData.armR.rotation.x=-2.25,o.userData.armL.rotation.z=-.35,o.userData.armR.rotation.z=.35,o.userData.legL.rotation.x=0,o.userData.legR.rotation.x=0,o.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],p=g.x+(y.x-g.x)*f,m=g.z+(y.z-g.z)*f;o.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(o.rotation.y=Math.atan2(M,E));let _=Math.sin(e*11);o.userData.root.position.y=Math.abs(_)*.12,o.userData.legL.rotation.x=_*.65,o.userData.legR.rotation.x=-_*.65,o.userData.armL.rotation.x=-_*.55,o.userData.armR.rotation.x=_*.55,o.userData.armL.rotation.z=.12,o.userData.armR.rotation.z=-.12,o.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(o.position.x-l.baseX,o.position.z-l.baseZ),h=!a&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function NM(i){let e=Oe(.691,.232,i),t=new F({color:14232610}),n=new F({color:16042056}),s=new F({color:3811876}),r=new O(e.x-1.35,0,e.z+.55),a=new T(new ge(.16,.2,.56,10),t);a.position.set(r.x,.28,r.z);let o=new T(new ge(.175,.175,.12,10),n);o.position.set(r.x,.36,r.z),ct.add(a,o);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let B=new T(new at(.095,6,6),new Ft({color:c[N%c.length]}));ct.add(B),l.push({mesh:B,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new O(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let B=new T(new ge(.055,.055,.26,6),t);B.rotation.z=Math.PI/2,B.rotation.y=N%2===0?.55:-.55,B.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),ct.add(B)}for(let N=0;N<20;N++){let B=N*2.399%(Math.PI*2),V=.4+N*37%10*.16,$=new T(new ee(.14,.02,.09),N%4===0?n:t);$.position.set(h.x+Math.cos(B)*V,.02,h.z+Math.sin(B)*V),$.rotation.y=B,ct.add($)}let d=new T(new at(.45,8,8),new Ft({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new T(new dn(.65,1),new F({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(d,u);let f=new O(e.x,0,e.z-.35),g=new T(new ge(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),ct.add(g);let y=new T(new ge(.1,.13,.52,8),new Ft({color:16769126})),p=new T(new jt(.18,1.35,8),new Ft({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),ct.add(y);let m=new T(new at(.75,10,10),new Ft({color:16770170,transparent:!0,opacity:.95}));m.position.set(f.x,.45,f.z),ct.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],_=24;for(let N=0;N<_;N++){let B=Math.acos(1-2*(N+.5)/_),V=Math.PI*(1+Math.sqrt(5))*N,$=Math.sin(B)*Math.cos(V),ce=Math.cos(B),z=Math.sin(B)*Math.sin(V),re=new Ft({color:E[N%E.length],transparent:!0,opacity:1}),de=new T(new at(.24,7,7),re);ct.add(de),M.push({mesh:de,dir:new O($,ce,z),speed:4.8+N%3*.9})}let w=Xt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(w);let x=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,B)=>{let V=Xt({...N,scale:.98}),$=e.x+N.dx,ce=e.z+N.dz;return V.position.set($,0,ce),V.rotation.y=Math.atan2(e.x-$,e.z-ce),ct.add(V),{mesh:V,phase:B*1.15}});ws.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:w,watchers:x};let v=Oe(.691,.192,i),P=new F({color:9403490}),A=new F({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,B])=>{let V=new T(new ge(.24,.28,.04,12),A);V.position.set(v.x+N,.02,v.z+B);let $=new T(new ge(.16,.16,.05,10),P);$.position.set(v.x+N,.025,v.z+B),ct.add(V,$)});let D=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],W=(N,B,V)=>{let $=new T(new at(.115,10,10),new F({color:N,emissive:N,emissiveIntensity:.18}));return $.position.set(B,.115,V),$.castShadow=!0,ct.add($),$},L=W(D[0],v.x-.9,v.z),U=W(D[1],v.x+.15,v.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,B],V)=>{W(D[(V+2)%D.length],v.x+N,v.z+B)});let H=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,B)=>{let V=Xt({...N,scale:.98}),$=1.55,ce=v.x+Math.cos(N.ang)*$,z=v.z+Math.sin(N.ang)*$;return V.position.set(ce,0,z),V.rotation.y=Math.atan2(v.x-ce,v.z-z),V.userData.root.position.y=-.3,V.userData.legL.rotation.x=-.78,V.userData.legR.rotation.x=-.78,ct.add(V),{mesh:V,x:ce,z,phase:B*1.5}});ws.marbles={center:v,kids:H,shooterMarble:L,targetMarble:U},ws.chickenFights=[],[{center:Oe(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Oe(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let B=Xt({...N.a,scale:1.02}),V=Xt({...N.b,scale:1.02});B.rotation.y=0,V.rotation.y=Math.PI,[B,V].forEach($=>{$.userData.legR.rotation.x=-1.32,$.userData.legR.rotation.z=-.45,$.userData.armL.rotation.x=-.95,$.userData.armR.rotation.x=-.95,$.userData.armL.rotation.z=-.22,$.userData.armR.rotation.z=.22}),ct.add(B,V),ws.chickenFights.push({center:N.center,kidA:B,kidB:V,phase:N.phase})})}function BM(i,e){let t=ws.fireworks;if(t){for(let E of t.fountainSparks){let _=(e*1.85+E.seed)%1,w=.56+Math.sin(_*Math.PI)*E.maxH,b=_*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*b,w,t.fountPos.z+Math.sin(E.ang+e*1.4)*b),E.mesh.scale.setScalar(Math.max(.15,(1-_)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let o=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(o<.9){let E=Math.min(1,o/.45);u.position.set(l+(h-l)*E,0,c+(d-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(o<1.55){let E=(o-.9)/.65;u.position.set(h+(l-h)*E,0,d+(c-d)*E),u.rotation.y=Math.PI;let _=Math.sin(e*18);u.userData.root.position.y=Math.abs(_)*.16,u.userData.legL.rotation.x=_*.78,u.userData.legR.rotation.x=-_*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=o>2.55?Math.max(0,Math.sin((o-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=o>=1.5&&o<1.9;if(t.etjGroundFlash.visible=f,f){let E=(o-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=o>=1.72&&o<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(o-1.72)/.8299999999999998,_=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+_*(y-.5),t.etjPos.z)}let p=o>=2.55&&o<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let _=(o-2.55)/1.7000000000000002,w=(1-Math.pow(1-_,2.2))*E.speed,b=_*_*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*w,y+E.dir.y*w-b,t.etjPos.z+E.dir.z*w),E.mesh.scale.setScalar(Math.max(.15,(1-_*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-_*_)}let m=o>=1.35&&o<2.65,M=o>=1.85&&o<4.15;for(let E of t.watchers){let _=E.mesh.userData;m?(_.armL.rotation.x=-2.35,_.armR.rotation.x=-2.35,_.armL.rotation.z=-.35,_.armR.rotation.z=.35):(_.armL.rotation.x=p?-2.7:-.25,_.armR.rotation.x=p?-2.7:-.25,_.armL.rotation.z=p?.45:.15,_.armR.rotation.z=p?-.45:-.15),_.headGroup.rotation.x=M?-.48:0;let w=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;_.root.position.y=w}}let n=ws.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,o=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(o.x-n.center.x)*.62,c=n.center.z+(o.z-n.center.z)*.62,h=n.center.x+(n.center.x-o.x)*.08,d=n.center.z+(n.center.z-o.z)*.08,u=n.center.x+(n.center.x-o.x)*.55,f=n.center.z+(n.center.z-o.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of ws.chickenFights){let r=(e+s.phase)%2.2,a=1.25,o=0,l=0;if(r<1.1){let c=r/1.1;a=1.25-c*.72,o=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,o=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;a=.53+c*.72,o=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=o,s.kidB.userData.root.position.y=o,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function UM(i){ni.barsPlayers=[],ni.ringsPlayer=null,ni.spectators=[];let e=rt&&rt.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Oe(t.u,t.v,i),a=2.26*(t.scale||1.12),o=Xt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;o.position.set(s.x,c,s.z),o.rotation.y=0,o.userData.armL.rotation.z=-.3,o.userData.armR.rotation.z=.3,ct.add(o),ni.barsPlayers.push({mesh:o,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Xt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),ni.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Oe(n.u,n.v,i),r=n.scale||1,a=s.x-2.4*r,o=s.z,l=1.92*r,c=Xt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(a,d,o),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),ni.barsPlayers.push({mesh:c,baseX:a,baseY:d,baseZ:o,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=Xt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(u,m,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),ni.ringsPlayer={mesh:y,baseX:u,baseY:m,baseZ:f};let M=Xt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,f+2.35),M.rotation.y=Math.PI,ct.add(M),ni.spectators.push({mesh:M,phase:2.1})}}function FM(i,e){for(let n of ni.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ni.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ni.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function OM(i){Gn.grannies=[],Gn.iceBuyerKid=null,Gn.coalTrikes=[],Gn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((o,l)=>{let c=Vp(o.variant),h=Oe(o.u,o.v,i);c.position.set(h.x,0,h.z),c.rotation.y=o.rotY,ct.add(c),Gn.grannies.push({mesh:c,phase:l*1.6})});let t=Xt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Oe(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Gn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((o,l)=>{let c=Oe(o.u1,o.v1,i),h=Oe(o.u2,o.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=Wp(o.shirt);ct.add(u),Gn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:o.startT,dir:o.dir,lane:o.lane,speedMps:o.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((o,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?Xt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Xp({...c,scale:c.isElder?.94:1}),u=Oe(o.u1,o.v1,i),f=Oe(o.u2,o.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;ct.add(d),Gn.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:o.t,dir:o.dir,lane:o.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function kM(i,e){for(let t of Gn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Gn.iceBuyerKid){let t=Gn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Gn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of Gn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function GM(i){Ou.length=0;let e=(rt&&rt.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=Oe(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,o)=>{let l=a.kind==="child"?Xt({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):zp({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let d=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,ct.add(l),Ou.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:d,phase:o*1.35})})}function zM(i,e){for(let t of Ou){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ii={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},VM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],WM=(()=>{let i={};return Object.keys(ii).forEach(e=>{i[e]=[]}),VM.forEach(([e,t])=>{let n=ii[e],s=ii[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function _m(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ii)){let a=Math.hypot(r.u-i,r.v-e);a<n&&(n=a,t=s)}return t}function XM(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ii).forEach(o=>{t[o]=1/0}),t[i]=0;;){let o=null,l=1/0;for(let c of Object.keys(ii))!s.has(c)&&t[c]<l&&(l=t[c],o=c);if(!o||o===e)break;s.add(o);for(let c of WM[o]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=o)}}let r=[],a=e;for(;a&&(r.push(a),a!==i);)a=n[a];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function Em(i){if(!rt)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(rt.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let a=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!a)return;let o=n[r.id]||_m(r.u,r.v),l=ii[o],c=Oe(l.u,l.v,i),h=Oe(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:a,nodeId:o,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let a=ii[r.nodeId];a&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:Oe(a.u,a.v,i),lookPos:Oe(r.lookU,r.lookV,i)})}),e}function Ec(i){let e=[...xt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Mm(i){return xt.agents.find(e=>e.id===i)||null}function Rc(){if(!rt||!xt.agents.length)return;let i=rt.meta.worldSize||600;xt.stops=Em(i),xt.agents.forEach(e=>{if(e.targetStop){let t=xt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}Ec(e),Tr(e)}),As()}function Yu(i){if(!i||!xt.stops.length)return;i.queue.length||Ec(i);let e=i.queue.shift();i.queue.length||Ec(i),i.nextPreviewStop=i.queue[0]||null;let t=rt.meta.worldSize||600,n=ac(i.pos.x,i.pos.z,t),s=i.currentNodeId||_m(n.u,n.v),r=XM(s,e.nodeId),a=[];r.forEach((o,l)=>{let c=ii[o];if(!c)return;let h=Oe(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:o})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Tr(i),xt.followedId===i.id&&As()}function Tr(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=bs(i.name),s=bs(e),r=xt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">⭐ 管理员</span><span>${n} · ${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function As(){xt.agents.forEach(Tr);let i=document.getElementById("roamerHud");if(!i)return;let e=xt.followedId?Mm(xt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=bs(e.targetStop?e.targetStop.label:"大院街区"),n=bs(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`⭐ 管理员 · ${bs(e.name)}`:e.isMine?`✨ 我的小人 · ${bs(e.name)}`:`🚶 老街坊 · ${bs(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,o=is()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=xt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${xt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${o}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),d=document.getElementById("btnRoamerOpenMine"),u=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{Yu(e)}),h&&(h.onclick=()=>{let f=xt.agents.findIndex(y=>y.id===e.id),g=xt.agents[(f+1)%xt.agents.length];g&&Cs(g.id)}),d&&(d.onclick=()=>{Gu()}),u&&(u.onclick=()=>{Rr()})}function Cs(i=_c){let e=Mm(i)||xt.agents[0];if(!e||!e.mesh)return;Gt!=="orbit"&&Is("orbit"),si(),xt.followedId=e.id,Ic(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;Bi([t.x+24,24,t.z+30],[t.x,1.8,t.z]),As();let n=e.isAdmin?`管理员 · ${e.name}`:e.name;kt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Rr(i=!1){xt.followedId&&(xt.followedId=null,(bc==="lm_roamer"||bc==="lm_my_roamer")&&Ic(""),As(),i||kt("已退出跟拍，大家会继续在大院里自由溜达"))}function vm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:a}){let o=vu(n?"admin":t);ct.add(o);let l=ii[r]||ii.ew_7,c=Oe(l.u,l.v,a),h=new O(c.x,0,c.z);o.position.copy(h);let d=document.createElement("button");d.className="roamer-pin",d.title=n?"点击跟着管理员「潘强」逛大院":`点击跟着「${e}」逛大院`,d.onclick=f=>{f.stopPropagation(),Cs(i)},document.body.appendChild(d);let u={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:o,pinEl:d,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(Ec(u),n){let f=u.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(f>0){let[g]=u.queue.splice(f,1);u.queue.unshift(g)}}return Yu(u),u}function bm(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function qM(i){xt.agents.forEach(bm),xt.agents=[],xt.stops=Em(i);let e=vm({id:_c,name:"潘强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});xt.agents.push(e),Hi&&Array.isArray(Hi.roamers)&&wm(Hi.roamers)}function wm(i=[]){if(!rt)return;let e=rt.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(o=>o&&!o.hidden).slice(0,20),n=is();n&&!t.some(o=>o.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(Go(null),n=null));let s=n?n.id:null,r=new Set(t.map(o=>o.id)),a=[];xt.agents.forEach(o=>{o.isAdmin||r.has(o.id)?a.push(o):(xt.followedId===o.id&&(xt.followedId=null),bm(o))}),xt.agents=a,t.forEach((o,l)=>{let c=!!(s&&o.id===s);c&&n&&(n.name!==o.name||n.style!==o.style)&&Go({...n,name:o.name,style:o.style});let h=xt.agents.find(d=>d.id===o.id);if(h){if(h.name=o.name,h.isMine=c,h.style!==o.style){h.style=o.style;let d=h.pos.clone(),u=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let f=vu(o.style);f.position.copy(d),f.rotation.y=u,ct.add(f),h.mesh=f}Tr(h)}else{let d=im[l%im.length],u=vm({id:o.id,name:o.name,style:o.style,isAdmin:!1,isMine:c,spawnNodeId:d,W:e});xt.agents.push(u)}}),Lc(),As(),Zu()}function YM(i,e){let t=(n,s,r)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,r)};for(let n of xt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,a=n.pos.x,o=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Tr(n),xt.followedId===n.id&&As();else{let h=c.x-n.pos.x,d=c.z-n.pos.z,u=Math.hypot(h,d),f=n.speed*i;if(u<=f+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Tr(n),xt.followedId===n.id&&As());else{n.pos.x+=h/u*f,n.pos.z+=d/u*f;let y=Math.atan2(h,d);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&Yu(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(xt.followedId===n.id&&Gt==="orbit"){let c=n.pos.x-a,h=n.pos.z-o;nn?(nn.endPos.x+=c,nn.endPos.z+=h,nn.endLook.x+=c,nn.endLook.z+=h):(Pt.position.x+=c,Pt.position.z+=h,Bt.target.x+=c,Bt.target.z+=h)}}}var Ni=document.getElementById("roamerLoginOverlay"),sm=document.getElementById("closeRoamerModalBtn"),dc=document.getElementById("roamerModalTitle"),fc=document.getElementById("roamerModalSub"),pi=document.getElementById("roamerNameInput"),Mc=document.getElementById("roamerStyleGrid"),es=document.getElementById("btnRoamerSave"),_r=document.getElementById("btnRoamerFollowMine"),ts=document.getElementById("btnRoamerLeave"),yc=["blue","red","orange","purple","khaki","green"],Ar="blue",br=!1;function Sm(){Mc&&(Mc.innerHTML=yc.map(i=>{let e=Es[i];return`
      <button type="button" class="roamer-style-chip ${i===Ar?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Gu(){if(!Ni)return;let i=is();if(i)dc&&(dc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),fc&&(fc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),pi&&(pi.value=i.name||""),Ar=yc.includes(i.style)?i.style:"blue",es&&(es.textContent="💾 保存修改"),_r&&(_r.style.display="inline-flex"),ts&&(ts.style.display="inline-flex");else{if(dc&&(dc.textContent="🚶 报到入园 · 起个名字去溜达"),fc&&(fc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),pi){let e=document.getElementById("ugcHomeName");pi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Ar=yc[Math.floor(Math.random()*yc.length)],es&&(es.textContent="🚶 登录并出发溜达"),_r&&(_r.style.display="none"),ts&&(ts.style.display="none")}Sm(),Ni.classList.add("open"),setTimeout(()=>{pi&&pi.focus()},60)}function Ps(){Ni&&Ni.classList.remove("open")}Mc&&Mc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Ar=e.getAttribute("data-rstyle"),Sm())});sm&&(sm.onclick=Ps);Ni&&Ni.addEventListener("click",i=>{i.target===Ni&&Ps()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Ni&&Ni.classList.contains("open")&&Ps()});_r&&(_r.onclick=()=>{let i=is();Ps(),i&&Cs(i.id)});es&&(es.onclick=async()=>{if(br)return;let i=pi?pi.value.trim():"";if(i.length<1||i.length>12){kt("请给自己起个名字（1~12个字）"),pi&&pi.focus();return}let e=is();br=!0,es.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Ar})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");Go({...e,name:n.item.name,style:n.item.style}),await sn.reload(!0),Ps(),Cs(e.id),kt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Ar})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");Go({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await sn.reload(!0),Ps(),Cs(n.item.id),kt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){kt(`操作失败：${t.message}`)}finally{br=!1,es.disabled=!1}});ts&&(ts.onclick=async()=>{let i=is();if(!(!i||br)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){br=!0,ts.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}Go(null),xt.followedId===i.id&&Rr(!0),await sn.reload(!0),Ps(),kt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){kt(`退出失败：${e.message}`)}finally{br=!1,ts.disabled=!1}}});function $M(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Wt;t.setAttribute("position",new ln(e,3));let n=new ir({color:16777215,size:2.3,transparent:!0,opacity:.85});ns=new $r(t,n),ns.visible=!1,zn.add(ns)}function $u(i,e=!1){Tc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;zn.background.setHex(n.sky),zn.fog.color.setHex(n.sky),zn.fog.density=n.fogDensity,Ln.color.setHex(n.sunColor),Ln.intensity=n.sunInt,Ln.position.set(...n.sunPos),pc.color.setHex(n.hemiSky),pc.groundColor.setHex(n.hemiGround),pc.intensity=n.hemiInt,Nu&&Nu.material.color.setHex(n.snow?15199730:15196105),Kt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Kt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),Uu.forEach(r=>{r.emissiveIntensity=n.emissive}),Fu.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Kt.foliageMaterials.forEach((r,a)=>{n.foliageMode==="autumn"?r.color.setHex(s[a%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Kt.snowMeshes.forEach(r=>{r.visible=n.snow}),ns&&(ns.visible=n.snow),dm&&dm.setSeason(i),e||kt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var zo=document.getElementById("pinLayer"),zu=[];function Ac(){if(zo.querySelectorAll(".memory-pin").forEach(e=>e.remove()),zu.length=0,!rt)return;let i=rt.meta.worldSize||600;rt.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,n.onclick=a=>{a.stopPropagation(),Gt==="ugc"?sn.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(Xo(e),Vu(e))},zo.appendChild(n);let{x:s,z:r}=Oe(e.u,e.v,i);zu.push({el:n,pos:new O(s,(e.height||10)+5.5,r),building:e})})}function ZM(i){for(Hi=i||{homes:[],props:[]};vs.children.length;)vs.remove(vs.children[0]);if(gc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),gc.length=0,!rt)return;let e=rt.meta.worldSize||600;(Hi.props||[]).forEach(t=>{if(t.hidden)return;let n=qp(t,e,Kt);vs.add(n)}),(Hi.homes||[]).forEach(t=>{if(t.hidden)return;let n=Yp(t,e);vs.add(n);let s=xr(t.avatar),r=document.createElement("button");r.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,r.onclick=c=>{c.stopPropagation(),sn.openHomeDetail(t);let{x:h,z:d}=Oe(t.u,t.v,e);Bi([h+28,28,d+34],[h,(t.y||4)*.6,d])},zo.appendChild(r);let{x:o,z:l}=Oe(t.u,t.v,e);gc.push({el:r,pos:new O(o,(Number(t.y)||4.2)+2.6,l),item:t})}),wm(Hi.roamers||[]),$u(Tc,!0),Zu()}function JM(){let i=window.innerWidth,e=window.innerHeight,t=new O;for(let n of xt.agents)if(!(!n.pinEl||!n.mesh))if(Gt!=="orbit"&&Gt!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(Pt),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!xm){zo.style.display="none";return}zo.style.display="block";for(let n of zu){if(t.copy(n.pos).project(Pt),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of gc){if(t.copy(n.pos).project(Pt),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Xn=document.getElementById("memoryCard"),Ts=document.getElementById("photoLightbox"),KM=document.getElementById("lightboxImg"),jM=document.getElementById("lightboxCaption"),fn=null,bn=[],mi=0;function Cc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),a=bn[mi]||bn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let o=bn.length>1;t.style.display=o?"block":"none",n.style.display=o?"block":"none",s.style.display=o?"inline-block":"none",s.textContent=`${mi+1} / ${bn.length}`,r.innerHTML="",r.style.display=o?"flex":"none",o&&bn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===mi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{mi=c,Cc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{bn.length<=1||(mi=(mi-1+bn.length)%bn.length,Cc())};document.getElementById("btnNextPhoto").onclick=()=>{bn.length<=1||(mi=(mi+1)%bn.length,Cc())};document.getElementById("memPhoto").onclick=()=>{let i=bn[mi];i&&(KM.src=i.src,jM.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Ts.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Ts.classList.remove("open");Ts.addEventListener("click",i=>{i.target===Ts&&Ts.classList.remove("open")});function Xo(i){fn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Xn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?bn=e.photos:e.photo?bn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:bn=[],mi=0,t&&(t.style.display=bn.length>0?"block":"none"),bn.length>0&&Cc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),r=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=r?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Xn.classList.add("open")}var rm=document.getElementById("btnMemAdminRename"),om=document.getElementById("btnMemAdminDelPin");rm&&(rm.onclick=async()=>{if(!fn)return;let i=fn.pinLabel||fn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){kt("标签名称需为 1~20 字");return}await Im(fn.id,t)&&Xo(fn)});om&&(om.onclick=async()=>{if(!fn)return;if(!!(fn.showPin||fn.pinLabel)){if(!window.confirm(`确认删除地图上「${fn.pinLabel||fn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await Cm(fn.id)&&(Xn.classList.remove("open"),si())}else await Pm(fn.id)&&Xo(fn)});document.getElementById("closeMemoryBtn").onclick=()=>{Xn.classList.remove("open"),si()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ts.classList.contains("open")?Ts.classList.remove("open"):Xn.classList.contains("open")?Xn.classList.remove("open"):Gt==="ugc"&&Is("orbit"),sn.closeDetail())});var am=document.getElementById("btnMarkHomeHere");am&&(am.onclick=()=>{let i=fn;Xn.classList.remove("open"),Is("ugc"),i&&sn.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function si(){ym=null,Fo&&(zn.remove(Fo),Fo=null)}function Vo(i){si(),ym=i;let e=xc.get(i);e&&(Fo=new _o(e,14175285),zn.add(Fo))}var yr=new xo,Cu=new Re,wr={x:0,y:0,button:-1},gi=new Map,vc=!1,Er=0;function Tm(){Rr(!0),Gt==="walk"&&Is("orbit"),si(),Ic("lm_all"),Bi([12,565,445],[12,0,-4]),kt("已显示全院全景")}qt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});qt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});qt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});qt.domElement.addEventListener("pointerdown",i=>{if(nn=null,wr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size>=2){vc=!0,Me.dragging=!1;let e=Array.from(gi.values());Er=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else vc=!1,Gt==="walk"&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY);return}Gt==="walk"&&(i.button===0||i.button===1)&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY)});qt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&gi.has(i.pointerId)&&(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Gt==="walk"&&gi.size===2)){let e=Array.from(gi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(Er>0&&Math.abs(t-Er)>1.5){let n=Er/Math.max(10,t);Me.firstPerson?Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov*n)):Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*n)),Er=t}return}if(Gt==="walk"&&Me.dragging){let e=i.clientX-Me.lastX,t=i.clientY-Me.lastY;Me.lastX=i.clientX,Me.lastY=i.clientY,Me.yaw-=e*.0055,Me.pitch=Math.max(-.55,Math.min(.35,Me.pitch-t*.0035))}});var Rm=i=>{i.pointerType==="touch"?(gi.delete(i.pointerId),gi.size<2&&(Er=0),gi.size===0&&(Me.dragging=!1,setTimeout(()=>{vc=!1},120))):Me.dragging=!1,i.button===2&&wr.button===2&&Math.hypot(i.clientX-wr.x,i.clientY-wr.y)<=8&&i.target===qt.domElement&&Tm()};window.addEventListener("pointerup",Rm);window.addEventListener("pointercancel",Rm);qt.domElement.addEventListener("click",i=>{if(i.button!==0||vc||Math.hypot(i.clientX-wr.x,i.clientY-wr.y)>9)return;let e=qt.domElement.getBoundingClientRect();if(Cu.x=(i.clientX-e.left)/e.width*2-1,Cu.y=-((i.clientY-e.top)/e.height)*2+1,yr.setFromCamera(Cu,Pt),Gt==="ugc"){if(sn.getActiveTab()==="home"){let a=yr.intersectObjects(Qi.children,!0);if(a.length>0){let o=a[0].object;for(;o&&!o.userData.kind;)o=o.parent;if(o&&o.userData.kind==="building"){let l=o.userData.item,c=a[0].point,{u:h,v:d}=ac(c.x,c.z,rt.meta.worldSize);Vo(l.id),sn.handleMapPick({u:h,v:d,y:(l.height||4)+.4,buildingName:l.name});return}}}let r=yr.intersectObjects($t.children,!0);if(r.length>0){let a=r[0].point,{u:o,v:l}=ac(a.x,a.z,rt.meta.worldSize);if(sn.handleMapPick({u:o,v:l,y:.4,buildingName:""}))return}return}let t=yr.intersectObjects(vs.children,!0);if(t.length>0){let s=t[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="ugc_home"){Xn.classList.remove("open"),sn.openHomeDetail(s.userData.item);return}if(s&&s.userData.kind==="ugc_prop"){Xn.classList.remove("open"),sn.openPropDetail(s.userData.item);return}}let n=yr.intersectObjects(Qi.children,!0);if(n.length>0){let s=n[0].object;for(;s&&!s.userData.kind;)s=s.parent;if(s&&s.userData.kind==="building"){let r=s.userData.item;sn.closeDetail(),Vo(r.id),Xo(r);return}}if(Gt==="orbit"&&(si(),sn.closeDetail()),Gt==="walk"){let s=yr.intersectObjects($t.children,!0);if(s.length>0){let r=s[0].point,a=rt.meta.worldSize/2-8;Me.targetPoint=new O(Math.max(-a,Math.min(a,r.x)),0,Math.max(-a,Math.min(a,r.z)))}}});var QM=document.getElementById("walkHint");function Is(i){if(i!=="orbit"&&Rr(!0),Gt=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),sn.show(i==="ugc"),QM.style.display=i==="walk"?"flex":"none",i==="walk")Bt.enabled=!1,Xn.classList.remove("open"),sn.closeDetail(),si(),Me.mesh&&(Me.mesh.visible=!Me.firstPerson,Me.mesh.position.copy(Me.pos)),kt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Bt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Pt.fov-e)>.1&&(Pt.fov=e,Pt.updateProjectionMatrix()),Me.targetPoint=null,Me.mesh&&(Me.mesh.visible=!1),i==="ugc"?(Xn.classList.remove("open"),sn.closeDetail(),kt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):si()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>Is(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(Me.firstPerson=!Me.firstPerson,Me.mesh&&Gt==="walk"&&(Me.mesh.visible=!Me.firstPerson),!Me.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Pt.fov-i)>.1&&(Pt.fov=i,Pt.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=Me.firstPerson?"切第三人称小人":"切第一人称视角"};function Pc(i){if(Gt==="walk")if(Me.firstPerson)Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov+i*5));else{let e=i>0?1.22:.82;Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Pc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Pc(1);qt.domElement.addEventListener("wheel",i=>{if(nn=null,Gt!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Pc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!0,Me.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!0,Me.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!0,Me.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!0,Me.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!1)});function Bi(i,e){if(Gt==="walk"){Me.pos.set(e[0],0,e[2]+18),Me.targetPoint=null;return}nn={startPos:Pt.position.clone(),endPos:new O(...i),startLook:Bt.target.clone(),endLook:new O(...e),t:0}}function Vu(i,e=!0){if(!i)return;let{x:t,z:n}=Oe(i.u,i.v,rt.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,r*.95+16)),o=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));Bi([t+o,l,n+a],[t,s*.42,n]),e&&Gt!=="walk"&&Vo(i.id)}var bc="lm_all";function Ic(i){bc=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Lc(){let i=document.getElementById("landmarkBar");if(!i||!rt)return;i.innerHTML="";let e=rt.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,a,o,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(bc===r?" active":""),d.dataset.lmId=r,d.title=o,d.innerHTML=`<span>${a}</span><span>${o}</span>`,d.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Rr(!0),Ic(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(rt.landmarks||[]).forEach((r,a)=>{let o=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(o=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",o,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(si(),Sr.length>0)){let c=Sr[0].mesh.position;Bi([c.x+30,22,c.z+34],[c.x,2.2,c.z]),kt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){Vu(l,!0);return}Bi(r.cam,r.look),Gt!=="walk"&&Vo(l.id);return}si(),Bi(r.cam,r.look)}),a===0){s("lm_roamer","🚶","跟着潘强溜达",!1,()=>{xt.followedId===_c?Rr():Cs(_c)},"is-roamer");let c=is(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let d=is();d?xt.followedId===d.id?Gu():Cs(d.id):Gu()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let a=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",o=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${r.id}`;s(l,"📌",o,!0,()=>{Vu(r,!0)})})}var Rs=document.getElementById("landmarkBar"),lm=document.getElementById("lmScrollLeft"),cm=document.getElementById("lmScrollRight");lm&&Rs&&(lm.onclick=()=>{Rs.scrollBy({left:-260,behavior:"smooth"})});cm&&Rs&&(cm.onclick=()=>{Rs.scrollBy({left:260,behavior:"smooth"})});Rs&&Rs.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Rs.scrollLeft+=i.deltaY*.9)},{passive:!1});var wc=document.getElementById("toggleSat");function ev(){if(!pn||!pn.userData||pn.userData.satLoaded)return;pn.userData.satLoaded=!0;let e=new ho().load(pn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=pt,e.anisotropy=4,pn.material.map=e,pn.material.needsUpdate=!0}function Am(){let i=mc&&ko>.01;wc&&(wc.checked=i),pn&&(i&&ev(),pn.material.opacity=ko,pn.visible=i)}wc&&wc.addEventListener("change",i=>{mc=i.target.checked,mc&&ko<=.01&&(ko=.52),Am(),kt(mc?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>$u(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{xm=i.target.checked});var hm=document.getElementById("toggleBillboards");hm&&hm.addEventListener("change",i=>{Du=i.target.checked,Kt.billboards.forEach(e=>{e.visible=Du})});var um=null;function kt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(um),um=setTimeout(()=>e.classList.remove("show"),2600)}function Zu(){if(!rt)return;let i=(Hi.homes||[]).filter(s=>!s.hidden).length,e=(Hi.props||[]).filter(s=>!s.hidden).length,t=xt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${rt.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function tv(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let r=new Map(t.buildings.map((a,o)=>[a.id,o]));return Object.entries(s).forEach(([a,o])=>{!o||typeof o!="object"||(r.has(a)?t.buildings[r.get(a)]=o:t.buildings.push(o))}),t}var sn=Jp({showToast:kt,onUgcChanged:i=>ZM(i),onCloseMode:()=>Is("orbit"),onOpenUgcMode:()=>Is("ugc"),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=Oe(i,e,rt.meta.worldSize||566);Bi([t+28,30,n+34],[t,3,n])}});async function Ju(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return kt("请先登录管理员后台后再操作"),!1;if(!rt||!xi)return!1;let e=new Map((xi.buildings||[]).map(o=>[o.id,o])),t=new Set((rt.buildings||[]).map(o=>o.id)),n={};(rt.buildings||[]).forEach(o=>{let l=e.get(o.id);(!l||JSON.stringify(o)!==JSON.stringify(l))&&(n[o.id]=o)});let s=(xi.buildings||[]).filter(o=>!t.has(o.id)).map(o=>o.id),r=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await r.json().catch(()=>({}));if(!r.ok||!a.ok)return kt(`云端同步失败：${a.error||r.status}`),!1;try{localStorage.setItem(Lu,JSON.stringify(rt))}catch{}return!0}function nv(){if(!rt)return[];let i=new Map((xi&&xi.buildings||[]).map(t=>[t.id,t])),e=[];return(rt.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),r=!!(n&&(n.showPin||n.pinLabel));!s&&!r||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function Cm(i){if(!rt)return!1;let e=(rt.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await Ju()?(Ac(),Rc(),kt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function Pm(i){if(!rt)return!1;let e=(rt.buildings||[]).find(r=>r.id===i);if(!e)return!1;let t=(xi&&xi.buildings||[]).find(r=>r.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await Ju()?(Ac(),Rc(),kt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function Im(i,e){if(!rt)return!1;let t=(rt.buildings||[]).find(r=>r.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await Ju()?(Ac(),Lc(),Rc(),kt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var yS=Kp({showToast:kt,onAdminDataChanged:()=>sn.reload(!0),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=Oe(i,e,rt.meta.worldSize||566);Bi([t+28,30,n+34],[t,3,n])},getBuildingPins:nv,onDeleteBuildingPin:Cm,onRestoreBuildingPin:Pm,onRenameBuildingPin:Im,onAdminAuthChanged:()=>{fn&&Xn.classList.contains("open")&&Xo(fn)}}),dm=em({showToast:kt}),fm=new yo,Pu=0;function Lm(){var t;requestAnimationFrame(Lm);let i=Math.min(.05,fm.getDelta()),e=fm.getElapsedTime();if(nn){nn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,nn.t),3);Pt.position.lerpVectors(nn.startPos,nn.endPos,n),Bt.target.lerpVectors(nn.startLook,nn.endLook,n),nn.t>=1&&(nn=null)}if(Gt==="walk"){let n=24*i,s=new O(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),r=new O(Math.cos(Me.yaw),0,-Math.sin(Me.yaw)),a=new O;Me.keys.w&&a.add(s),Me.keys.s&&a.sub(s),Me.keys.a&&a.sub(r),Me.keys.d&&a.add(r);let o=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),Me.pos.add(a),Me.mesh.rotation.y=Math.atan2(a.x,a.z),o=!0;else if(Me.targetPoint){let c=Me.targetPoint.clone().sub(Me.pos),h=c.length();h<1.2?Me.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),Me.pos.add(c),Me.yaw=Math.atan2(-c.x,-c.z),Me.mesh.rotation.y=Math.atan2(c.x,c.z),o=!0)}if(Me.mesh&&Me.mesh.userData&&Me.mesh.userData.legL){let c=Me.mesh.userData,h=o?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=rt==null?void 0:rt.meta)==null?void 0:t.worldSize)||600)/2-8;if(Me.pos.x=Math.max(-l,Math.min(l,Me.pos.x)),Me.pos.z=Math.max(-l,Math.min(l,Me.pos.z)),Me.mesh&&Me.mesh.position.copy(Me.pos),Me.firstPerson){Me.fpFov+=(Me.targetFpFov-Me.fpFov)*Math.min(1,i*10),Math.abs(Pt.fov-Me.fpFov)>.05&&(Pt.fov=Me.fpFov,Pt.updateProjectionMatrix()),Pt.position.set(Me.pos.x,3.2,Me.pos.z);let c=new O(Me.pos.x-Math.sin(Me.yaw)*20,3.2+Math.sin(Me.pitch)*14,Me.pos.z-Math.cos(Me.yaw)*20);Pt.lookAt(c)}else{Me.camDist+=(Me.targetCamDist-Me.camDist)*Math.min(1,i*10);let c=Me.camDist,d=c*.48+1.4-Me.pitch*(c*.55);Pt.position.set(Me.pos.x+Math.sin(Me.yaw)*c,Math.max(2.6,d),Me.pos.z+Math.cos(Me.yaw)*c),Pt.lookAt(Me.pos.x,3,Me.pos.z)}}else Bt.update();for(let n of Uo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,a,o,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,o=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,o=(m.z-p.z)*n.dir}let c=Math.hypot(a,o)||1,h=-o/c,d=a/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,o);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(AM(i,e),PM(i,e),LM(i,e),HM(i,e),BM(i,e),FM(i,e),kM(i,e),zM(i,e),YM(i,e),Pu+=i,Pu>.42&&Kt.smokeEmitters.length>0){Pu=0;for(let n of Kt.smokeEmitters){let s=new T(new dn(2.1,1),new F({color:Tc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Hu.add(s),uc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=uc.length-1;n>=0;n--){let s=uc[n];if(s.age+=i,s.age>=s.life){Hu.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),uc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Kt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),ns&&ns.visible){let n=ns.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,a,r)}n.needsUpdate=!0}JM(),qt.render(zn,Pt)}var Dm=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Dm&&document.body.classList.add("is-touch");var Oo=document.getElementById("hudTopleft"),Ss=document.getElementById("btnHudCollapse"),Iu=document.getElementById("controlTipText"),Mr=document.getElementById("btnTouchGestureMode"),pm=document.getElementById("btnTouchZoomIn"),mm=document.getElementById("btnTouchZoomOut"),gm=document.getElementById("btnTouchOverview"),Wu="rotate",Xu=!1;function Hm(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Nm(i=!1){let e=Wu==="pan";Bt.touches=e?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},Mr&&(Mr.classList.toggle("is-pan",e),Mr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',Mr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Iu&&(Dm||Hm()?Iu.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Iu.textContent="左键点选/按住平移 · 中键旋转 · 滚轮缩放 · 右键全览"),i||kt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Bm(i){if(Gt==="walk"){Pc(i<1?-1:1);return}nn=null;let e=Pt.position.clone().sub(Bt.target),t=Math.max(Bt.minDistance,Math.min(Bt.maxDistance,e.length()*i));e.setLength(t);let n=Bt.target.clone().add(e);nn={startPos:Pt.position.clone(),endPos:n,startLook:Bt.target.clone(),endLook:Bt.target.clone(),t:0}}Mr&&(Mr.onclick=()=>{Wu=Wu==="rotate"?"pan":"rotate",Nm(!1)});pm&&(pm.onclick=()=>Bm(.74));mm&&(mm.onclick=()=>Bm(1.35));gm&&(gm.onclick=()=>Tm());Ss&&Oo&&(Ss.onclick=()=>{Xu=!0;let i=Oo.classList.toggle("is-collapsed");Ss.textContent=i?"☰":"✕"});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),Me.keys[e]=!0,Me.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),Me.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function Wo(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;Pt.aspect=t,Gt==="walk"&&Me.firstPerson||(Pt.fov=t<.85?52:42),Pt.updateProjectionMatrix(),qt.setSize(i,e),qt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Oo&&(Hm()?Xu||(Oo.classList.add("is-collapsed"),Ss&&(Ss.textContent="☰")):(Oo.classList.remove("is-collapsed"),Xu=!1,Ss&&(Ss.textContent="☰"))),Nm(!0)}window.addEventListener("resize",Wo);window.addEventListener("orientationchange",()=>{setTimeout(Wo,120),setTimeout(Wo,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",Wo);Wo();async function iv(){xi=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(xi)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let a=await r.json();if(a&&a.ok&&a.overrides){let o=a.overrides;Object.keys(o.buildings||{}).length+(o.deletedIds||[]).length>0&&(e=tv(xi,o),t=!0)}}}catch{}let n=localStorage.getItem(Lu);if(n&&!t)try{rt=JSON.parse(n)}catch{rt=e}else if(rt=e,t)try{localStorage.setItem(Lu,JSON.stringify(rt))}catch{}wM(rt),SM(),TM(),$M(),Lc(),Am(),sn.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),Lm()}iv().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});sv();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
