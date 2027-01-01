(()=>{var Oi=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var jm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Qm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=er("canvas");return i.style.display="block",i}function Yh(...i){let e="THREE."+i.shift();tr?tr("log",e,...i):console.log(e,...i)}function Hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Hf(i);let e="THREE."+i.shift();if(tr)tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Hf(i);let e="THREE."+i.shift();if(tr)tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Or(...i){let e=i.join(" ");e in mu||(mu[e]=!0,tt(...i))}function Nf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function $h(i,e){return(i%e+e)%e}function t0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n0(i,e,t){return i!==e?(t-i)/(e-i):0}function kr(i,e,t){return(1-t)*i+t*e}function i0(i,e,t,n){return kr(i,e,1-Math.exp(-t*n))}function s0(i,e=1){return e-Math.abs($h(i,e*2)-e)}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function a0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(gu=i);let e=gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(i){return i*Js}function u0(i){return i*nr}function f0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uf(i,e){if(e.constructor===Float32Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ff(i,e){if(e.constructor===Float32Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function g0(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:yu,fromXYZ:_u,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function zc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function L0(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ji,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function fa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,la),i.getVertexPosition(l,ca),i.getVertexPosition(c,ha);let h=L0(i,e,t,n,la,ca,ha,Pu);if(h){let f=new F;Si.getBarycoord(Pu,la,ca,ha,f),s&&(h.uv=Si.getInterpolatedAttribute(s,o,l,c,f,new Te)),r&&(h.uv1=Si.getInterpolatedAttribute(r,o,l,c,f,new Te)),a&&(h.normal=Si.getInterpolatedAttribute(a,o,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Si.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=f}return h}function ga(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Xa.fromBufferAttribute(o,s),qa.fromBufferAttribute(o,r),t.distanceSqToSegment(Xa,qa,sh,Du)>n)return;sh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sh);if(!(c<e.near||c>e.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Uu(i,e,t,n,s,r,a){let o=ph.distanceSqToPoint(i);if(o<t){let l=new F;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function ku(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function H0(i,e){let t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function B0(i,e){return i*i*e}function zr(i,e,t,n){return H0(i,e)+N0(i,t)+B0(i,n)}function U0(i,e){let t=1-i;return t*t*t*e}function F0(i,e){let t=1-i;return 3*t*t*i*e}function O0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function Gr(i,e,t,n,s){return U0(i,e)+F0(i,t)+O0(i,n)+k0(i,s)}function z0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=q0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ao(r,a,t,o,l,c,0),a}function kf(i,e,t,n,s){let r;if(s===ig(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=zu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=zu(a/n|0,i[a],i[a+1],r);return r&&hr(r,r.next)&&(co(r),r=r.next),r}function fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,s,r,a){if(!i)return;!a&&r&&K0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):G0(i)){e.push(l.i,i.i,c.i),co(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=W0(fs(i),e),ao(i,e,t,n,s,r,2)):a===2&&X0(i,e,t,n,s,r):ao(fs(i),e,t,n,s,r,1);break}}}function G0(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Fr(s,o,r,l,a,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),y=Math.max(o,l,c),p=Math.max(h,f,d),m=gh(u,g,e,t,n),M=gh(y,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=M;){if(E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Fr(o,h,l,f,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=u&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Fr(o,h,l,f,c,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=u&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Fr(o,h,l,f,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=u&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Fr(o,h,l,f,c,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!hr(n,s)&&Gf(n,t,t.next,s)&&lo(n,s)&&lo(s,n)&&(e.push(n.i,t.i,s.i),co(t),co(t.next),t=i=s),t=t.next}while(t!==i);return fs(t)}function X0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eg(a,o)){let l=Vf(a,o);a=fs(a,a.next),l=fs(l,l.next),ao(a,e,t,n,s,r,0),ao(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function q0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=kf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Q0(c))}s.sort(Y0);for(let r=0;r<s.length;r++)t=$0(s[r],t);return t}function Y0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $0(i,e){let t=Z0(i,e);if(!t)return e;let n=Vf(t,i);return fs(n,n.next),fs(t,t.next)}function Z0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(hr(i,t))return t;do{if(hr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&zf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);lo(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&J0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function J0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function K0(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j0(s)}function j0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function zf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Fr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&zf(i,e,t,n,s,r,a,o)}function eg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tg(i,e)&&(lo(i,e)&&lo(e,i)&&ng(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||hr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hr(i,e){return i.x===e.x&&i.y===e.y}function Gf(i,e,t,n){let s=ba(Wt(i,e,t)),r=ba(Wt(i,e,n)),a=ba(Wt(t,n,i)),o=ba(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&va(i,t,e)||r===0&&va(i,n,e)||a===0&&va(t,i,n)||o===0&&va(t,e,n))}function va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function tg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lo(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function ng(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vf(i,e){let t=xh(i.i,i.x,i.y),n=xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zu(i,e,t,n){let s=xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function og(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function _s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wu(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=_s(i[t]);for(let s in n)e[s]=n[s]}return e}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Yu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Qu(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],e,t,!0)}}function nd(i,e,t,n){let s=Eg(n);switch(t){case kh:return i*e;case Gh:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case Ki:return i*e*2/s.components*s.byteLength;case Sl:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case Tl:return i*e*4/s.components*s.byteLength;case Ro:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case Rl:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Hl:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Io:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lo:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Eg(i){switch(i){case Pn:case Bh:return{byteLength:1,components:1};case xr:case Uh:case ei:return{byteLength:2,components:1};case vl:case bl:return{byteLength:2,components:4};case jn:case Ml:case Qn:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Kn,Rn,ef,bh,tf,wo,gl,pr,Ji,An,Yt,ps,mr,wh,Sh,Th,nf,ms,sf,rf,of,af,lf,cf,hf,df,Rh,Ah,uf,ff,pf,mf,gf,xf,yf,_f,Ef,Ia,La,Da,js,Ha,Na,Ba,Ua,xl,Mf,vf,di,Ch,Ph,Ih,So,Lh,Dh,Hh,Nh,gs,gr,yl,_l,li,Cn,Fa,cn,bf,To,Tn,El,Li,Pn,Bh,Uh,xr,Ml,jn,Qn,ei,vl,bl,xs,Fh,Oh,kh,zh,ti,Ri,Di,Gh,wl,Ki,Sl,Tl,Ro,Ao,Co,Po,Rl,Al,Cl,Pl,Il,Ll,Dl,Hl,Nl,Io,Bl,Ul,Fl,Ol,kl,zl,Gl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,jl,Ql,ec,tc,Lo,nc,Vr,Oa,Aa,hh,dh,uh,fh,wf,ic,Sf,Hi,ut,Wr,Xr,Tt,Ca,Tf,Rf,Af,Cf,Vh,Pf,If,Wh,Xh,Lf,qh,Xn,Qs,mu,tr,Bf,Jn,xn,gu,Js,nr,Kh,id,Te,Bn,sd,F,Oc,xu,rd,rt,kc,yu,_u,Et,Bs,ka,x0,ir,y0,Gc,_n,od,kt,za,Un,qr,Ga,ml,It,Us,Yn,_0,E0,ki,jo,Dn,Eu,Mu,Ai,sr,M0,vu,Fs,Ei,Qo,Dr,v0,b0,bu,wu,Su,Tu,w0,Os,Vc,hn,Ue,S0,rr,Of,zi,ea,Qe,yn,Yr,$r,$n,Mi,Xc,vi,ks,zs,Ru,qc,Yc,$c,Zc,Jc,Kc,Si,Ci,bi,Zn,ta,Gs,Vs,Ws,Gi,Vi,ls,Hr,na,ia,cs,Jt,sa,T0,ln,Zr,Jr,Mt,R0,Nr,Qc,Xi,A0,Wn,eh,Xs,Hn,Br,an,Xt,th,C0,P0,Nn,I0,ci,wi,nh,ra,oa,Pi,Ft,Au,hs,aa,Cu,la,ca,ha,ih,da,Pu,ua,T,Va,ds,D0,pa,qi,Iu,Wa,us,Xa,qa,Lu,Ur,ma,sh,Du,Ya,Hu,Nu,or,ar,Bu,ph,xa,ya,Kr,jr,Rt,Ii,Qr,eo,j,pe,Qt,$a,un,_a,Ea,rh,Ma,to,Fn,lr,Za,Fu,Ou,oh,ah,lh,cr,no,Ja,io,Ka,so,ja,ro,mh,Qa,oo,En,yh,ai,On,sg,Lt,ho,uo,st,Mn,Wf,lg,cg,hi,el,U,tl,nl,Yi,il,sl,rl,ol,kn,$i,al,ll,cl,fo,Zi,hl,Pa,dl,qf,dr,Ys,ul,po,mo,go,ch,$u,Zu,fl,Sa,Ta,oi,xo,Wi,Ju,Ku,Sn,yo,_h,_o,$s,Zs,ur,pl,ed,ug,td,fg,pg,mg,gg,xg,yg,_g,Eh,Ut,gv,ju,Eo,Mo,fr,ad,vh,Ra,vo,bo,ld=Oi(()=>{Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ef=0,bh=1,tf=2,wo=1,gl=2,pr=3,Ji=0,An=1,Yt=2,ps=0,mr=1,wh=2,Sh=3,Th=4,nf=5,ms=100,sf=101,rf=102,of=103,af=104,lf=200,cf=201,hf=202,df=203,Rh=204,Ah=205,uf=206,ff=207,pf=208,mf=209,gf=210,xf=211,yf=212,_f=213,Ef=214,Ia=0,La=1,Da=2,js=3,Ha=4,Na=5,Ba=6,Ua=7,xl=0,Mf=1,vf=2,di=0,Ch=1,Ph=2,Ih=3,So=4,Lh=5,Dh=6,Hh=7,Nh=300,gs=301,gr=302,yl=303,_l=304,li=1e3,Cn=1001,Fa=1002,cn=1003,bf=1004,To=1005,Tn=1006,El=1007,Li=1008,Pn=1009,Bh=1010,Uh=1011,xr=1012,Ml=1013,jn=1014,Qn=1015,ei=1016,vl=1017,bl=1018,xs=1020,Fh=35902,Oh=35899,kh=1021,zh=1022,ti=1023,Ri=1026,Di=1027,Gh=1028,wl=1029,Ki=1030,Sl=1031,Tl=1033,Ro=33776,Ao=33777,Co=33778,Po=33779,Rl=35840,Al=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Hl=37488,Nl=37489,Io=37490,Bl=37491,Ul=37808,Fl=37809,Ol=37810,kl=37811,zl=37812,Gl=37813,Vl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,ec=36283,tc=36284,Lo=36285,nc=36286,Vr=2300,Oa=2301,Aa=2302,hh=2303,dh=2400,uh=2401,fh=2402,wf=3200,ic=0,Sf=1,Hi="",ut="srgb",Wr="srgb-linear",Xr="linear",Tt="srgb",Ca=7680,Tf=519,Rf=512,Af=513,Cf=514,Vh=515,Pf=516,If=517,Wh=518,Xh=519,Lf=35044,qh="300 es",Xn=2e3,Qs=2001;mu={},tr=null;Bf={[Ia]:Ia,[Da]:Ba,[Ha]:Ha,[js]:Na,[La]:La,[Ba]:Da,[Ua]:Ua,[Na]:js},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=1234567,Js=Math.PI/180,nr=180/Math.PI;Kh={DEG2RAD:Js,RAD2DEG:nr,generateUUID:ys,clamp:dt,euclideanModulo:$h,mapLinear:t0,inverseLerp:n0,lerp:kr,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:d0,radToDeg:u0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:m0,normalize:Ff,denormalize:Uf},id=class id{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};id.prototype.isVector2=!0;Te=id,Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*y;p<0&&(d=-d,u=-u,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+y*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+g*o,f=f*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-o*u,e[t+2]=c*g+h*u+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sd=class sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;F=sd,Oc=new F,xu=new Bn,rd=class rd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],x=s[7],v=s[2],b=s[5],_=s[8];return r[0]=a*y+o*M+l*v,r[3]=a*p+o*E+l*b,r[6]=a*m+o*x+l*_,r[1]=c*y+h*M+f*v,r[4]=c*p+h*E+f*b,r[7]=c*m+h*x+f*_,r[2]=d*y+u*M+g*v,r[5]=d*p+u*E+g*b,r[8]=d*m+u*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=u*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return Or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return Or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rd.prototype.isMatrix3=!0;rt=rd,kc=new rt,yu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=g0();ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=er("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x0=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};y0=0,Gc=new F,_n=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Tn,a=Li,o=ti,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ys(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case li:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case li:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Nh;_n.DEFAULT_ANISOTROPY=1;od=class od{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(u+1)/2,v=(m+1)/2,b=(h+d)/4,_=(f+y)/4,w=(g+p)/4;return E>x&&E>v?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=_/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};od.prototype.isVector4=!0;kt=od,za=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ga=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ml=class ml{constructor(e,t,n,s,r,a,o,l,c,h,f,d,u,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,f,d,u,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,g=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,y=c*f;t[0]=d+y*o,t[4]=g*o-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,y=c*f;t[0]=d-y*o,t[4]=-a*f,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=o*h,y=o*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=u*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=o*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,E0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ki.crossVectors(n,Dn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ki.crossVectors(n,Dn)),ki.normalize(),jo.crossVectors(Dn,ki),s[0]=ki.x,s[4]=jo.x,s[8]=Dn.x,s[1]=ki.y,s[5]=jo.y,s[9]=Dn.y,s[2]=ki.z,s[6]=jo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],x=n[11],v=n[15],b=s[0],_=s[4],w=s[8],P=s[12],A=s[1],L=s[5],H=s[9],z=s[13],I=s[2],B=s[6],Y=s[10],D=s[14],J=s[3],N=s[7],O=s[11],W=s[15];return r[0]=a*b+o*A+l*I+c*J,r[4]=a*_+o*L+l*B+c*N,r[8]=a*w+o*H+l*Y+c*O,r[12]=a*P+o*z+l*D+c*W,r[1]=h*b+f*A+d*I+u*J,r[5]=h*_+f*L+d*B+u*N,r[9]=h*w+f*H+d*Y+u*O,r[13]=h*P+f*z+d*D+u*W,r[2]=g*b+y*A+p*I+m*J,r[6]=g*_+y*L+p*B+m*N,r[10]=g*w+y*H+p*Y+m*O,r[14]=g*P+y*z+p*D+m*W,r[3]=M*b+E*A+x*I+v*J,r[7]=M*_+E*L+x*B+v*N,r[11]=M*w+E*H+x*Y+v*O,r[15]=M*P+E*z+x*D+v*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*u-c*d,E=o*u-c*f,x=o*d-l*f,v=a*u-c*h,b=a*d-l*h,_=a*f-o*h;return t*(y*M-p*E+m*x)-n*(g*M-p*v+m*b)+s*(g*E-y*v+m*_)-r*(g*x-y*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,v=n*l-s*o,b=n*c-r*o,_=s*c-r*l,w=h*y-f*g,P=h*p-d*g,A=h*m-u*g,L=f*p-d*y,H=f*m-u*y,z=d*m-u*p,I=M*z-E*H+x*L+v*A-b*P+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return e[0]=(o*z-l*H+c*L)*B,e[1]=(s*H-n*z-r*L)*B,e[2]=(y*_-p*b+m*v)*B,e[3]=(d*b-f*_-u*v)*B,e[4]=(l*A-a*z-c*P)*B,e[5]=(t*z-s*A+r*P)*B,e[6]=(p*x-g*_-m*E)*B,e[7]=(h*_-d*x+u*E)*B,e[8]=(a*H-o*A+c*w)*B,e[9]=(n*A-t*H-r*w)*B,e[10]=(g*b-y*x+m*M)*B,e[11]=(f*x-h*b-u*M)*B,e[12]=(o*P-a*L-l*w)*B,e[13]=(t*L-n*P+s*w)*B,e[14]=(y*E-g*v-p*M)*B,e[15]=(h*v-f*E+d*M)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,y=a*h,p=a*f,m=o*f,M=l*c,E=l*h,x=l*f,v=n.x,b=n.y,_=n.z;return s[0]=(1-(y+m))*v,s[1]=(u+x)*v,s[2]=(g-E)*v,s[3]=0,s[4]=(u-x)*b,s[5]=(1-(d+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+E)*_,s[9]=(p-M)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,f=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Xn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ml.prototype.isMatrix4=!0;It=ml,Us=new F,Yn=new It,_0=new F(0,0,0),E0=new F(1,1,1),ki=new F,jo=new F,Dn=new F,Eu=new It,Mu=new Bn,Ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,vu=new F,Fs=new Bn,Ei=new It,Qo=new F,Dr=new F,v0=new F,b0=new Bn,bu=new F(1,0,0),wu=new F(0,1,0),Su=new F(0,0,1),Tu={type:"added"},w0={type:"removed"},Os={type:"childadded",child:null},Vc={type:"childremoved",child:null},hn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ai,n=new Bn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new rt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(bu,e)}rotateY(e){return this.rotateOnAxis(wu,e)}rotateZ(e){return this.rotateOnAxis(Su,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bu,e)}translateY(e){return this.translateOnAxis(wu,e)}translateZ(e){return this.translateOnAxis(Su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Dr,Qo,this.up):Ei.lookAt(Qo,Dr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Os.child=e,this.dispatchEvent(Os),Os.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new F(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ue=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ea={h:0,s:0,l:0};Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=$h(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Et.workingToColorSpace(yn.copy(this),e),Math.round(dt(yn.r*255,0,255))*65536+Math.round(dt(yn.g*255,0,255))*256+Math.round(dt(yn.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ut){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ea);let n=kr(zi.h,ea.h,t),s=kr(zi.s,ea.s,t),r=kr(zi.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Qe;Qe.NAMES=Of;Yr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},$r=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new F,Mi=new F,Xc=new F,vi=new F,ks=new F,zs=new F,Ru=new F,qc=new F,Yc=new F,$c=new F,Zc=new kt,Jc=new kt,Kc=new kt,Si=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Mi.subVectors(n,t),Xc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Mi),l=$n.dot(Xc),c=Mi.dot(Mi),h=Mi.dot(Xc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Mi.subVectors(e,t),$n.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$n.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),zs.subVectors(r,n),qc.subVectors(e,n);let l=ks.dot(qc),c=zs.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=ks.dot(Yc),f=zs.dot(Yc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ks,a);$c.subVectors(e,r);let u=ks.dot($c),g=zs.dot($c);if(g>=0&&u<=g)return t.copy(r);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(zs,o);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return Ru.subVectors(r,s),o=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Ru,o);let m=1/(p+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(ks,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),na.subVectors(this.max,Hr),Gs.subVectors(e.a,Hr),Vs.subVectors(e.b,Hr),Ws.subVectors(e.c,Hr),Gi.subVectors(Vs,Gs),Vi.subVectors(Ws,Vs),ls.subVectors(Gs,Ws);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ls.z,ls.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ls.z,0,-ls.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ls.y,ls.x,0];return!jc(t,Gs,Vs,Ws,na)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Gs,Vs,Ws,na))?!1:(ia.crossVectors(Gi,Vi),t=[ia.x,ia.y,ia.z],jc(t,Gs,Vs,Ws,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,ta=new Ci,Gs=new F,Vs=new F,Ws=new F,Gi=new F,Vi=new F,ls=new F,Hr=new F,na=new F,ia=new F,cs=new F;Jt=new F,sa=new Te,T0=0,ln=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ff(e,this.array)}},Zr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Jr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new Ci,Nr=new F,Qc=new F,Xi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);let t=Nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(Qc)),this.expandByPoint(Nr.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,Wn=new It,eh=new hn,Xs=new F,Hn=new Ci,Br=new Ci,an=new F,Xt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qm(e)?Jr:Zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Br.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Br.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Br.min),Hn.expandByPoint(Br.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),an.add(Xs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;let h=new F,f=new F,d=new F,u=new Te,g=new Te,y=new Te,p=new F,m=new F;function M(P,A,L){c[P]=c[A]=c[L]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),u.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),f.sub(h),d.sub(h),g.sub(u),y.sub(u);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(H),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(H),o[P].add(p),o[A].add(p),o[L].add(p),l[P].add(m),l[A].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let L=E[P],H=L.start,z=L.count;for(let I=H,B=H+z;I<B;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new F,v=new F,b=new F,_=new F;function w(P){b.fromBufferAttribute(s,P),_.copy(b);let A=o[P];x.copy(A),x.sub(b.multiplyScalar(b.dot(A))).normalize(),v.crossVectors(_,A);let H=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,H)}for(let P=0,A=n.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new ln(d,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new F,C0=new F,P0=new rt,Nn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=th.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P0.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,ci=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=mr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ah,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=new F,nh=new F,ra=new F,oa=new F,Pi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let y=1/h;f*=y,d*=y,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nh).addScaledVector(ra,d),u}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(l),v=Math.abs(c),b=Math.abs(h),_,w,P,A,L,H,z,I,B,Y,D,J;if(x>=v&&x>=b?(P=l,H=f,B=g,J=m,l>=0?(_=c,w=h,A=d,L=u,z=y,I=p,Y=M,D=E):(_=h,w=c,A=u,L=d,z=p,I=y,Y=E,D=M)):v>=b?(P=c,H=d,B=y,J=M,c>=0?(_=h,w=l,A=u,L=f,z=p,I=g,Y=E,D=m):(_=l,w=h,A=f,L=u,z=g,I=p,Y=m,D=E)):(P=h,H=u,B=p,J=E,h>=0?(_=l,w=c,A=f,L=d,z=g,I=y,Y=m,D=M):(_=c,w=l,A=d,L=f,z=y,I=g,Y=M,D=m)),P===0)return null;let N=_/P,O=w/P,W=1/P,Z=A-N*H,se=L-O*H,G=z-N*B,re=I-O*B,le=Y-N*J,me=D-O*J,fe=le*re-me*G,Ce=Z*me-se*le,Ve=G*se-re*Z;if(s){if(fe<0||Ce<0||Ve<0)return null}else if((fe<0||Ce<0||Ve<0)&&(fe>0||Ce>0||Ve>0))return null;let _e=fe+Ce+Ve;if(_e===0)return null;let Ee=W*(fe*H+Ce*B+Ve*J);return(_e>0?Ee<0:Ee>0)?null:this.at(Ee/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Au=new It,hs=new Pi,aa=new Xi,Cu=new F,la=new F,ca=new F,ha=new F,ih=new F,da=new F,Pu=new F,ua=new F,T=class extends hn{constructor(e=new Xt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(ih.fromBufferAttribute(f,e),a?da.addScaledVector(ih,h):da.addScaledVector(ih.sub(t),h))}t.add(da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(aa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(aa,Cu)===null||hs.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Au.copy(r).invert(),hs.copy(e.ray).applyMatrix4(Au),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),E=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,v=E;x<v;x+=3){let b=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);s=fa(this,m,e,n,c,h,f,b,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),x=o.getX(p+2);s=fa(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],M=Math.max(p.start,u.start),E=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=M,v=E;x<v;x+=3){let b=x,_=x+1,w=x+2;s=fa(this,m,e,n,c,h,f,b,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,x=p+2;s=fa(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Va=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,h=cn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ds=new Xi,D0=new Te(.5,.5),pa=new F,qi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],x=r[14],v=r[15];if(s[0].setComponents(c-a,u-h,m-g,v-M).normalize(),s[1].setComponents(c+a,u+h,m+g,v+M).normalize(),s[2].setComponents(c+o,u+f,m+y,v+E).normalize(),s[3].setComponents(c-o,u-f,m-y,v-E).normalize(),n)s[4].setComponents(l,d,p,x).normalize(),s[5].setComponents(c-l,u-d,m-p,v-x).normalize();else if(s[4].setComponents(c-l,u-d,m-p,v-x).normalize(),t===Xn)s[5].setComponents(c+l,u+d,m+p,v+x).normalize();else if(t===Qs)s[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=D0.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new It,Wa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},us=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new F,qa=new F,Lu=new It,Ur=new Pi,ma=new Xi,sh=new F,Du=new F,Ya=class extends hn{constructor(e=new Xt,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new Mt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;Lu.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Lu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=u,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=ga(this,e,Ur,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(u),m=ga(this,e,Ur,l,y,p,g-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=u,p=g-1;y<p;y+=c){let m=ga(this,e,Ur,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ga(this,e,Ur,l,g-1,u,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Hu=new F,Nu=new F,or=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hu.fromBufferAttribute(t,s),Nu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Nu);e.setAttribute("lineDistance",new Mt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ar=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bu=new It,ph=new Pi,xa=new Xi,ya=new F,Kr=class extends hn{constructor(e=new Xt,t=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Bu.copy(s).invert(),ph.copy(e.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,y=u;g<y;g++){let p=c.getX(g);ya.fromBufferAttribute(f,p),Uu(ya,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,y=u;g<y;g++)ya.fromBufferAttribute(f,g),Uu(ya,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};jr=class extends _n{constructor(e=[],t=gs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rt=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ii=class extends _n{constructor(e,t,n=jn,s,r,a,o=cn,l=cn,c,h=Ri,f=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qr=class extends Ii{constructor(e,t=jn,n=gs,s,r,a=cn,o=cn,l,c=Ri){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},j=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function g(y,p,m,M,E,x,v,b,_,w,P){let A=x/_,L=v/w,H=x/2,z=v/2,I=b/2,B=_+1,Y=w+1,D=0,J=0,N=new F;for(let O=0;O<Y;O++){let W=O*L-z;for(let Z=0;Z<B;Z++){let se=Z*A-H;N[y]=se*M,N[p]=W*E,N[m]=I,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=b>0?1:-1,h.push(N.x,N.y,N.z),f.push(Z/_),f.push(1-O/w),D+=1}}for(let O=0;O<w;O++)for(let W=0;W<_;W++){let Z=d+W+B*O,se=d+W+B*(O+1),G=d+(W+1)+B*(O+1),re=d+(W+1)+B*O;l.push(Z,se,re),l.push(se,G,re),J+=6}o.addGroup(u,J,P),u+=J,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pe=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,y=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(u,2));function M(){let x=new F,v=new F,b=0,_=(t-e)/n;for(let w=0;w<=r;w++){let P=[],A=w/r,L=A*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,I=z*l+o,B=Math.sin(I),Y=Math.cos(I);v.x=L*B,v.y=-A*n+p,v.z=L*Y,f.push(v.x,v.y,v.z),x.set(B,_,Y).normalize(),d.push(x.x,x.y,x.z),u.push(z,1-A),P.push(g++)}y.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let A=y[P][w],L=y[P+1][w],H=y[P+1][w+1],z=y[P][w+1];(e>0||P!==0)&&(h.push(A,L,z),b+=3),(t>0||P!==r-1)&&(h.push(L,H,z),b+=3)}c.addGroup(m,b,0),m+=b}function E(x){let v=g,b=new Te,_=new F,w=0,P=x===!0?e:t,A=x===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,p*A,0),d.push(0,A,0),u.push(.5,.5),g++;let L=g;for(let H=0;H<=s;H++){let I=H/s*l+o,B=Math.cos(I),Y=Math.sin(I);_.x=P*Y,_.y=p*A,_.z=P*B,f.push(_.x,_.y,_.z),d.push(0,A,0),b.x=B*.5+.5,b.y=Y*.5*A+.5,u.push(b.x,b.y),g++}for(let H=0;H<s;H++){let z=v+H,I=L+H;x===!0?h.push(I,I+1,z):h.push(I+1,I,z),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class i extends pe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$a=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new F,x=new F,v=new F;for(let b=0;b<t.length;b+=3)u(t[b+0],E),u(t[b+1],x),u(t[b+2],v),l(E,x,v,M)}function l(M,E,x,v){let b=v+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let P=M.clone().lerp(x,w/b),A=E.clone().lerp(x,w/b),L=b-w;for(let H=0;H<=L;H++)H===0&&w===b?_[w][H]=P:_[w][H]=P.clone().lerp(A,H/L)}for(let w=0;w<b;w++)for(let P=0;P<2*(b-w)-1;P++){let A=Math.floor(P/2);P%2===0?(d(_[w][A+1]),d(_[w+1][A]),d(_[w][A])):(d(_[w][A+1]),d(_[w+1][A+1]),d(_[w+1][A]))}}function c(M){let E=new F;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let M=new F;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=p(M)/2/Math.PI+.5,v=m(M)/Math.PI+.5;a.push(x,1-v)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],v=a[M+4],b=Math.max(E,x,v),_=Math.min(E,x,v);b>.9&&_<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),v<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let M=new F,E=new F,x=new F,v=new F,b=new Te,_=new Te,w=new Te;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),b.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),v.copy(M).add(E).add(x).divideScalar(3);let L=p(v);y(b,A+0,M,L),y(_,A+2,E,L),y(w,A+4,x,L)}}function y(M,E,x,v){v<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=v/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},un=class i extends $a{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_a=new F,Ea=new F,rh=new F,Ma=new Si,to=class extends Xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Js*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d=new Map,u=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=Ma;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ma.getNormal(rh),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let E=(M+1)%3,x=f[M],v=f[E],b=Ma[h[M]],_=Ma[h[E]],w=`${x}_${v}`,P=`${v}_${x}`,A=d.get(P);A?(rh.dot(A.normal)<=r&&(u.push(b.x,b.y,b.z),u.push(_.x,_.y,_.z)),d.set(P,null)):d.has(w)||d.set(w,{index0:c[M],index1:c[E],normal:rh.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:p}=g;_a.fromBufferAttribute(o,y),Ea.fromBufferAttribute(o,p),u.push(_a.x,_a.y,_a.z),u.push(Ea.x,Ea.y,Ea.z)}this.setAttribute("position",new Mt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new It;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(dt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(dt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Za=class extends lr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Fu=new F,Ou=new F,oh=new jh,ah=new jh,lh=new jh,cr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),c=Ou);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),oh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,y,p),ah.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,y,p),lh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),ah.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),lh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(oh.calc(l),ah.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};no=class extends Fn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Fn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y),Gr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends Fn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Fn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends Fn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Fn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(e,s.x,r.x,a.x),zr(e,s.y,r.y,a.y),zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ku(o,l.x,c.x,h.x,f.x),ku(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:Za,CatmullRomCurve3:cr,CubicBezierCurve:no,CubicBezierCurve3:Ja,EllipseCurve:lr,LineCurve:io,LineCurve3:Ka,QuadraticBezierCurve:so,QuadraticBezierCurve3:ja,SplineCurve:ro}),Qa=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new so(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new no(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new lr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},En=class extends oo{constructor(e){super(e),this.uuid=ys(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new oo().fromJSON(s))}return this}};yh=class{static triangulate(e,t,n=2){return z0(e,t,n)}},ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gu(e),Vu(n,e);let a=e.length;t.forEach(Gu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vu(n,t[l]);let o=yh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};On=class i extends Xt{constructor(e=new En([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sg,E,x=!1,v,b,_,w;if(m){E=m.getSpacedPoints(h),x=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,ne),b=new F,_=new F,w=new F}d||(p=0,u=0,g=0,y=0);let P=o.extractPoints(c),A=P.shape,L=P.holes;if(!ai.isClockWise(A)){A=A.reverse();for(let ne=0,ye=L.length;ne<ye;ne++){let Q=L[ne];ai.isClockWise(Q)&&(L[ne]=Q.reverse())}}function z(ne){let Q=10000000000000001e-36,be=ne[0];for(let we=1;we<=ne.length;we++){let Ge=we%ne.length,He=ne[Ge],Ke=He.x-be.x,We=He.y-be.y,lt=Ke*Ke+We*We,q=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(be.x),Math.abs(be.y)),gt=Q*q*q;if(lt<=gt){ne.splice(Ge,1),we--;continue}be=He}}z(A),L.forEach(z);let I=L.length,B=A;for(let ne=0;ne<I;ne++){let ye=L[ne];A=A.concat(ye)}function Y(ne,ye,Q){return ye||it("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ye,Q)}let D=A.length;function J(ne,ye,Q){let be,we,Ge,He=ne.x-ye.x,Ke=ne.y-ye.y,We=Q.x-ne.x,lt=Q.y-ne.y,q=He*He+Ke*Ke,gt=He*lt-Ke*We;if(Math.abs(gt)>Number.EPSILON){let $e=Math.sqrt(q),xt=Math.sqrt(We*We+lt*lt),Re=ye.x-Ke/$e,ee=ye.y+He/$e,he=Q.x-lt/xt,X=Q.y+We/xt,R=((he-Re)*lt-(X-ee)*We)/(He*lt-Ke*We);be=Re+He*R-ne.x,we=ee+Ke*R-ne.y;let S=be*be+we*we;if(S<=2)return new Te(be,we);Ge=Math.sqrt(S/2)}else{let $e=!1;He>Number.EPSILON?We>Number.EPSILON&&($e=!0):He<-Number.EPSILON?We<-Number.EPSILON&&($e=!0):Math.sign(Ke)===Math.sign(lt)&&($e=!0),$e?(be=-Ke,we=He,Ge=Math.sqrt(q)):(be=He,we=Ke,Ge=Math.sqrt(q/2))}return new Te(be/Ge,we/Ge)}let N=[];for(let ne=0,ye=B.length,Q=ye-1,be=ne+1;ne<ye;ne++,Q++,be++)Q===ye&&(Q=0),be===ye&&(be=0),N[ne]=J(B[ne],B[Q],B[be]);let O=[],W,Z=N.concat();for(let ne=0,ye=I;ne<ye;ne++){let Q=L[ne];W=[];for(let be=0,we=Q.length,Ge=we-1,He=be+1;be<we;be++,Ge++,He++)Ge===we&&(Ge=0),He===we&&(He=0),W[be]=J(Q[be],Q[Ge],Q[He]);O.push(W),Z=Z.concat(W)}let se;if(p===0)se=ai.triangulateShape(B,L);else{let ne=[],ye=[];for(let Q=0;Q<p;Q++){let be=Q/p,we=u*Math.cos(be*Math.PI/2),Ge=g*Math.sin(be*Math.PI/2)+y;for(let He=0,Ke=B.length;He<Ke;He++){let We=Y(B[He],N[He],Ge);Ce(We.x,We.y,-we),be===0&&ne.push(We)}for(let He=0,Ke=I;He<Ke;He++){let We=L[He];W=O[He];let lt=[];for(let q=0,gt=We.length;q<gt;q++){let $e=Y(We[q],W[q],Ge);Ce($e.x,$e.y,-we),be===0&&lt.push($e)}be===0&&ye.push(lt)}}se=ai.triangulateShape(ne,ye)}let G=se.length,re=g+y;for(let ne=0;ne<D;ne++){let ye=d?Y(A[ne],Z[ne],re):A[ne];x?(_.copy(v.normals[0]).multiplyScalar(ye.x),b.copy(v.binormals[0]).multiplyScalar(ye.y),w.copy(E[0]).add(_).add(b),Ce(w.x,w.y,w.z)):Ce(ye.x,ye.y,0)}for(let ne=1;ne<=h;ne++)for(let ye=0;ye<D;ye++){let Q=d?Y(A[ye],Z[ye],re):A[ye];x?(_.copy(v.normals[ne]).multiplyScalar(Q.x),b.copy(v.binormals[ne]).multiplyScalar(Q.y),w.copy(E[ne]).add(_).add(b),Ce(w.x,w.y,w.z)):Ce(Q.x,Q.y,f/h*ne)}for(let ne=p-1;ne>=0;ne--){let ye=ne/p,Q=u*Math.cos(ye*Math.PI/2),be=g*Math.sin(ye*Math.PI/2)+y;for(let we=0,Ge=B.length;we<Ge;we++){let He=Y(B[we],N[we],be);Ce(He.x,He.y,f+Q)}for(let we=0,Ge=L.length;we<Ge;we++){let He=L[we];W=O[we];for(let Ke=0,We=He.length;Ke<We;Ke++){let lt=Y(He[Ke],W[Ke],be);x?Ce(lt.x,lt.y+E[h-1].y,E[h-1].x+Q):Ce(lt.x,lt.y,f+Q)}}}le(),me();function le(){let ne=s.length/3;if(d){let ye=0,Q=D*ye;for(let be=0;be<G;be++){let we=se[be];Ve(we[2]+Q,we[1]+Q,we[0]+Q)}ye=h+p*2,Q=D*ye;for(let be=0;be<G;be++){let we=se[be];Ve(we[0]+Q,we[1]+Q,we[2]+Q)}}else{for(let ye=0;ye<G;ye++){let Q=se[ye];Ve(Q[2],Q[1],Q[0])}for(let ye=0;ye<G;ye++){let Q=se[ye];Ve(Q[0]+D*h,Q[1]+D*h,Q[2]+D*h)}}n.addGroup(ne,s.length/3-ne,0)}function me(){let ne=s.length/3,ye=0;fe(B,ye),ye+=B.length;for(let Q=0,be=L.length;Q<be;Q++){let we=L[Q];fe(we,ye),ye+=we.length}n.addGroup(ne,s.length/3-ne,1)}function fe(ne,ye){let Q=ne.length;for(;--Q>=0;){let be=Q,we=Q-1;we<0&&(we=ne.length-1);for(let Ge=0,He=h+p*2;Ge<He;Ge++){let Ke=D*Ge,We=D*(Ge+1),lt=ye+be+Ke,q=ye+we+Ke,gt=ye+we+We,$e=ye+be+We;_e(lt,q,gt,$e)}}}function Ce(ne,ye,Q){l.push(ne),l.push(ye),l.push(Q)}function Ve(ne,ye,Q){Ee(ne),Ee(ye),Ee(Q);let be=s.length/3,we=M.generateTopUV(n,s,be-3,be-2,be-1);Se(we[0]),Se(we[1]),Se(we[2])}function _e(ne,ye,Q,be){Ee(ne),Ee(ye),Ee(be),Ee(ye),Ee(Q),Ee(be);let we=s.length/3,Ge=M.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);Se(Ge[0]),Se(Ge[1]),Se(Ge[3]),Se(Ge[1]),Se(Ge[2]),Se(Ge[3])}function Ee(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Se(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mh[s.type]().fromJSON(s)),new i(n,e.options)}},sg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-f),new Te(d,1-g),new Te(y,1-m)]:[new Te(o,1-l),new Te(h,1-f),new Te(u,1-g),new Te(p,1-m)]}};Lt=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,u=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*d-a;for(let E=0;E<c;E++){let x=E*f-r;g.push(x,-M,0),y.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,x=M+c*(m+1),v=M+1+c*(m+1),b=M+1+c*m;u.push(E,x,b),u.push(x,v,b)}this.setIndex(u),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ho=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new F,g=new Te;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,x=M+n+1,v=M+n+2,b=M+1;o.push(E,x,b),o.push(x,v,b)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},uo=class i extends Xt{constructor(e=new En([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;ai.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];ai.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=ai.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];u=u.concat(M)}for(let p=0,m=u.length;p<m;p++){let M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+f,x=M[1]+f,v=M[2]+f;n.push(E,x,v),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return og(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};st=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,d=new F,u=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,x=a+E*o,v=e*Math.cos(x),b=Math.sqrt(e*e-v*v),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let P=w/t,A=s+P*r;f.x=-b*Math.cos(A),f.y=v,f.z=b*Math.sin(A),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),p.push(P+_,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],x=h[m][M],v=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&u.push(E,x,b),(m!==n-1||l<Math.PI)&&u.push(x,v,b)}this.setIndex(u),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mn=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new F,u=new F,g=new F;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;u.x=(e+t*Math.cos(p))*Math.cos(M),u.y=(e+t*Math.cos(p))*Math.sin(M),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,x=(s+1)*y+p;l.push(m,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Wf={clone:_s,merge:vn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends hi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},U=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=e,o=2*t-n;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,l=2*n-t;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,M=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,E=(-1-u)*p+(1.5+u)*y+.5*g,x=u*p-u*y;for(let v=0;v!==o;++v)r[v]=m*a[h+v]+M*a[c+v]+E*a[l+v]+x*a[f+v];return r}},sl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},rl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends Yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let d=o*2,u=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=u*d+g*2,M=f[m],E=f[m+1],x=e*d+g*2,v=h[x],b=h[x+1],_=dg(n,t,M,v,s);r[g]=Xf(_,y,E,b,p)}return r}};kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wa(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wa(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wa(this.settings)&&(qu(this.settings.inTangents,e),qu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&e0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[u+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Oa;$i=class extends kn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Vr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";ll=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="number";cl=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;Zi=class extends kn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Vr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;hl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new dl,dr=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ys=new WeakMap,ul=class extends dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Pa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ys.get(a);f===void 0&&(f=[],Ys.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=er("img");function l(){h(),t&&t(this);let f=Ys.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Pa.remove(`image:${e}`);let d=Ys.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},po=class extends dr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mo=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},go=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new It,$u=new F,Zu=new F,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Zu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new F,Ta=new Bn,oi=new F,xo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,Ta,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ta,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sa,Ta,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ta,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new F,Ju=new Te,Ku=new Te,Sn=class extends xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Ku),t.subVectors(Ku,Ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=class extends xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends fl{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$s=-90,Zs=1,ur=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn($s,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Sn($s,Zs,e,t);r.layers=this.layers,this.add(r);let a=new Sn($s,Zs,e,t);a.layers=this.layers,this.add(a);let o=new Sn($s,Zs,e,t);o.layers=this.layers,this.add(o);let l=new Sn($s,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Sn($s,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},pl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ed="\\[\\]\\.:\\/",ug=new RegExp("["+ed+"]","g"),td="[^"+ed+"]",fg="[^"+ed.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",td),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",td),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",td),yg=new RegExp("^"+pg+mg+gg+xg+"$"),_g=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Eh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];gv=new Float32Array(1),ju=new It,Eo=class{constructor(e,t,n=0,s=1/0){this.ray=new Pi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(Qu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(Qu),n}};Mo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,tt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},fr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ad=class ad{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ad.prototype.isMatrix2=!0;vh=ad,Ra=new Ci,vo=class extends or{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Xt;r.setIndex(new ln(n,1)),r.setAttribute("position",new ln(s,3)),super(r,new us({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ra.setFromObject(this.object),Ra.isEmpty())return;let e=Ra.min,t=Ra.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},bo=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],y=f[u];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let y=f[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function i_(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let x=M.backgroundBlurriness>0;E=e.get(E,x)}return E}function g(M){let E=!1,x=u(M);x===null?p(a,o):x&&x.isColor&&(p(x,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let x=u(E);x&&x.isCubeTexture?(c===void 0&&(c=new T(new j(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:_s(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new T(new Lt(2,2),new hi({name:"BackgroundMaterial",uniforms:_s(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(sc,Qh(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:y,dispose:m}}function s_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,H,z,I,B){let Y=!1,D=f(L,I,z,H);r!==D&&(r=D,c(r.object)),Y=u(L,I,z,B),Y&&g(L,I,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(L,H,z,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,H,z,I){let B=I.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let D=L.isInstancedMesh===!0?L.id:0,J=Y[D];J===void 0&&(J={},Y[D]=J);let N=J[z.id];N===void 0&&(N={},J[z.id]=N);let O=N[B];return O===void 0&&(O=d(l()),N[B]=O),O}function d(L){let H=[],z=[],I=[];for(let B=0;B<t;B++)H[B]=0,z[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:I,object:L,attributes:{},index:null}}function u(L,H,z,I){let B=r.attributes,Y=H.attributes,D=0,J=z.getAttributes();for(let N in J)if(J[N].location>=0){let W=B[N],Z=Y[N];if(Z===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function g(L,H,z,I){let B={},Y=H.attributes,D=0,J=z.getAttributes();for(let N in J)if(J[N].location>=0){let W=Y[N];W===void 0&&(N==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),N==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),B[N]=Z,D++}r.attributes=B,r.attributesNum=D,r.index=I}function y(){let L=r.newAttributes;for(let H=0,z=L.length;H<z;H++)L[H]=0}function p(L){m(L,0)}function m(L,H){let z=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;z[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),B[L]!==H&&(i.vertexAttribDivisor(L,H),B[L]=H)}function M(){let L=r.newAttributes,H=r.enabledAttributes;for(let z=0,I=H.length;z<I;z++)H[z]!==L[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function E(L,H,z,I,B,Y,D){D===!0?i.vertexAttribIPointer(L,H,z,B,Y):i.vertexAttribPointer(L,H,z,I,B,Y)}function x(L,H,z,I){y();let B=I.attributes,Y=z.getAttributes(),D=H.defaultAttributeValues;for(let J in Y){let N=Y[J];if(N.location>=0){let O=B[J];if(O===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(O=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(O=L.instanceColor)),O!==void 0){let W=O.normalized,Z=O.itemSize,se=e.get(O);if(se===void 0)continue;let G=se.buffer,re=se.type,le=se.bytesPerElement,me=re===i.INT||re===i.UNSIGNED_INT||O.gpuType===Ml;if(O.isInterleavedBufferAttribute){let fe=O.data,Ce=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ve=O.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let _e=0;_e<N.locationSize;_e++)m(N.location+_e,fe.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let _e=0;_e<N.locationSize;_e++)p(N.location+_e);i.bindBuffer(i.ARRAY_BUFFER,G);for(let _e=0;_e<N.locationSize;_e++)E(N.location+_e,Z/N.locationSize,re,W,Ce*le,(Ve+Z/N.locationSize*_e)*le,me)}else{if(O.isInstancedBufferAttribute){for(let fe=0;fe<N.locationSize;fe++)m(N.location+fe,O.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let fe=0;fe<N.locationSize;fe++)p(N.location+fe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let fe=0;fe<N.locationSize;fe++)E(N.location+fe,Z/N.locationSize,re,W,Z*le,Z/N.locationSize*fe*le,me)}}else if(D!==void 0){let W=D[J];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}M()}function v(){P();for(let L in n){let H=n[L];for(let z in H){let I=H[z];for(let B in I){let Y=I[B];for(let D in Y)h(Y[D].object),delete Y[D];delete I[B]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let H=n[L.id];for(let z in H){let I=H[z];for(let B in I){let Y=I[B];for(let D in Y)h(Y[D].object),delete Y[D];delete I[B]}}delete n[L.id]}function _(L){for(let H in n){let z=n[H];for(let I in z){let B=z[I];if(B[L.id]===void 0)continue;let Y=B[L.id];for(let D in Y)h(Y[D].object),delete Y[D];delete B[L.id]}}}function w(L){for(let H in n){let z=n[H],I=L.isInstancedMesh===!0?L.id:0,B=z[I];if(B!==void 0){for(let Y in B){let D=B[Y];for(let J in D)h(D[J].object),delete D[J];delete B[Y]}delete z[I],Object.keys(z).length===0&&delete n[H]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function r_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==Qn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:v,samples:b}}function a_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,x=m.clippingState||null;l.value=x,x=h(g,d,E,u);for(let v=0;v!==E;++v)x[v]=t[v];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=u+y*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=u;E!==y;++E,x+=4)a.copy(f[E]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function $f(i,e,t){return new No(i,{minFilter:Li,generateMipmaps:e,type:ei,colorSpace:Wr,depthBuffer:t})}function Uo(i,e,t){return new hi({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:An,blending:ps,depthTest:!1,depthWrite:!1})}function f_(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function p_(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function m_(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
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
	`)}function Zf(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===yl||u===_l)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new No(g.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===yl||u===_l,y=u===gs||u===gr;if(g||y){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new oc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new oc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===yl?d.mapping=gs:u===_l&&(d.mapping=gr),d}function l(d){let u=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function x_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Or("WebGLRenderer: "+n+" extension not supported."),s}}}function y_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?Jr:Zr,x=new E(Math.ceil(M/3)*6,1),v=x.array;if(y!==null){let _=y.array;m=y.version;for(let w=0,P=0;w<M;w+=3){let A=_[w+0],L=_[w+1],H=_[w+2];v[P++]=A,v[P++]=L,v[P++]=L,v[P++]=H,v[P++]=H,v[P++]=A}}else{m=p.version;for(let _=0,w=0;_<M;_+=3){let P=_+0,A=_+1,L=_+2;v[w++]=P,v[w++]=A,v[w++]=A,v[w++]=L,v[w++]=L,v[w++]=P}}x.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,x)}function d(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function __(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let y=0;for(let p=0;p<u;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;u===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let x=o.attributes.position.count*E,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*v*4*f),_=new qr(b,x,v,f);_.type=Qn,_.needsUpdate=!0;let w=E*4;for(let A=0;A<f;A++){let L=p[A],H=m[A],z=M[A],I=x*v*4*A;for(let B=0;B<L.count;B++){let Y=B*w;u===!0&&(s.fromBufferAttribute(L,B),b[I+Y+0]=s.x,b[I+Y+1]=s.y,b[I+Y+2]=s.z,b[I+Y+3]=0),g===!0&&(s.fromBufferAttribute(H,B),b[I+Y+4]=s.x,b[I+Y+5]=s.y,b[I+Y+6]=s.z,b[I+Y+7]=0),y===!0&&(s.fromBufferAttribute(z,B),b[I+Y+8]=s.x,b[I+Y+9]=s.y,b[I+Y+10]=s.z,b[I+Y+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Te(x,v)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function v_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function w_(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new T(h,f),u=new yo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],x=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let _=0;_<E.length;_++){let w=E[_];w.setSize&&w.setSize(v,b)}},this.setEffects=function(v){E=v,x=E.length>0&&E[0].isRenderPass===!0;let b=a.width,_=a.height;E.length>0&&o===null&&(o=new Un(b,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Un(b,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ii(b,_),r===!0&&(c.format=Di,c.type=xs)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(b,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,b){if(p||v.toneMapping===di&&E.length===0)return!1;if(M=b,b!==null){let _=b.width,w=b.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return x===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=di,!0},this.hasRenderPass=function(){return x},this.end=function(v,b){v.toneMapping=m,p=!0;let _=a,w=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(v,w,_,b),A.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,f.defines={},Et.getTransfer(g)===Tt&&(f.defines.SRGB_TRANSFER="");let P=b_[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(d,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ac(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),tn(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),tn(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),tn(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function lc(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(_p):r=yp,t.setTexture2D(e||r,s)}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Ep):r=bp,t.setTextureCube(e||r,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mp,s)}function W_(i){switch(i){case 5126:return S_;case 35664:return T_;case 35665:return R_;case 35666:return A_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return H_;case 35669:case 35673:return N_;case 5125:return B_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function $_(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j_(i,e){i.uniform1iv(this.addr,e)}function Q_(i,e){i.uniform2iv(this.addr,e)}function eE(i,e){i.uniform3iv(this.addr,e)}function tE(i,e){i.uniform4iv(this.addr,e)}function nE(i,e){i.uniform1uiv(this.addr,e)}function iE(i,e){i.uniform2uiv(this.addr,e)}function sE(i,e){i.uniform3uiv(this.addr,e)}function rE(i,e){i.uniform4uiv(this.addr,e)}function oE(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(_p):a=yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function aE(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function lE(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Ep):a=bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cE(i,e,t){let n=this.cache,s=e.length,r=ac(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mp,r[a])}function hE(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return sE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}function np(i,e){i.seq.push(e),i.map[e.id]=e}function dE(i,e,t){let n=i.name,s=n.length;for(cd.lastIndex=0;;){let r=cd.exec(n),a=cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new dd(o,i,e):new ud(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new fd(o),np(t,f)),t=f}}}function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function pE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function mE(i){Et._getMatrix(sp,Et.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pE(i.getShaderSource(e),o)}else return r}function gE(i,e){let t=mE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function yE(i,e){let t=xE[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _E(){Et.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function ME(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ho(i){return i!==""}function op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function pd(i){return i.replace(bE,wE)}function wE(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(t)}function lp(i){return i.replace(SE,TE)}function TE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function AE(i){return RE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function PE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":CE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function LE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IE[i.combine]||"ENVMAP_BLENDING_NONE"}function DE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=AE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PE(t),f=LE(t),d=EE(t),u=ME(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ho).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ho).join(`
`),p.length>0&&(p+=`
`)):(y=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?ft.tonemapping_pars_fragment:"",t.toneMapping!==di?yE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,gE("linearToOutputTexel",t.outputColorSpace),_E(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ho).join(`
`)),a=pd(a),a=op(a,t),a=ap(a,t),o=pd(o),o=op(o,t),o=ap(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+a,E=m+p+o,x=ip(s,s.VERTEX_SHADER,M),v=ip(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(x)||"",z=s.getShaderInfoLog(v)||"",I=L.trim(),B=H.trim(),Y=z.trim(),D=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,v);else{let N=rp(s,x,"vertex"),O=rp(s,v,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+N+`
`+O)}else I!==""?tt("WebGLProgram: Program Info Log:",I):(B===""||Y==="")&&(J=!1);J&&(A.diagnostics={runnable:D,programLog:I,vertexShader:{log:B,prefix:y},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(x),s.deleteShader(v),_=new yr(s,g),w=vE(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,uE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=v,this}function NE(i){return i===Ki||i===Io||i===Lo}function BE(i,e,t,n,s,r){let a=new sr,o=new md,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,P,A,L,H){let z=A.fog,I=L.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||B,Y),J=d[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,W=O!==void 0?O.length:0,Z=0;I.morphAttributes.position!==void 0&&(Z=1),I.morphAttributes.normal!==void 0&&(Z=2),I.morphAttributes.color!==void 0&&(Z=3);let se,G,re,le;if(J){let Oe=fi[J];se=Oe.vertexShader,G=Oe.fragmentShader}else{se=_.vertexShader,G=_.fragmentShader;let Oe=o.getVertexShaderStage(_),Ct=o.getFragmentShaderStage(_);o.update(_,Oe,Ct),re=Oe.id,le=Ct.id}let me=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,Ve=L.isBatchedMesh===!0,_e=!!_.map,Ee=!!_.matcap,Se=!!D,ne=Se&&D.isPMREMTexture===!0,ye=!!_.aoMap,Q=!!_.lightMap,be=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,Ge=!!_.displacementMap,He=!!_.emissiveMap,Ke=!!_.metalnessMap,We=!!_.roughnessMap,lt=_.anisotropy>0,q=_.clearcoat>0,gt=_.diffuseRoughness>0,$e=_.dispersion>0,xt=_.retroreflectivity>0,Re=_.iridescence>0,ee=_.sheen>0,he=_.transmission>0,X=lt&&!!_.anisotropyMap,R=q&&!!_.clearcoatMap,S=q&&!!_.clearcoatNormalMap,V=q&&!!_.clearcoatRoughnessMap,oe=gt&&!!_.diffuseRoughnessMap,K=Re&&!!_.iridescenceMap,ge=Re&&!!_.iridescenceThicknessMap,ve=ee&&!!_.sheenColorMap,ce=ee&&!!_.sheenRoughnessMap,de=!!_.specularMap,Ie=!!_.specularColorMap,k=!!_.specularIntensityMap,xe=he&&!!_.transmissionMap,ue=he&&!!_.thicknessMap,De=!!_.gradientMap,Pe=!!_.alphaMap,Le=_.alphaTest>0,je=!!_.alphaHash,ht=!!_.extensions,Ae=di;_.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let et=ne?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ct={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:G,defines:_.defines,customVertexShaderID:re,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Ve,batchingColor:Ve&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:Ee,envMap:Se,envMapMode:Se&&D.mapping,envMapPMREM:ne,envMapMaxLod:ne?et.length-1:null,envMapSize:ne?et[0].width:null,aoMap:ye,lightMap:Q,bumpMap:be,normalMap:we,displacementMap:Ge,emissiveMap:He,normalMapObjectSpace:we&&_.normalMapType===Sf,normalMapTangentSpace:we&&_.normalMapType===ic,packedNormalMap:we&&_.normalMapType===ic&&NE(_.normalMap.format),metalnessMap:Ke,roughnessMap:We,anisotropy:lt,anisotropyMap:X,clearcoat:q,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:gt,diffuseRoughnessMap:oe,dispersion:$e,retroreflection:xt,iridescence:Re,iridescenceMap:K,iridescenceThicknessMap:ge,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:ce,specularMap:de,specularColorMap:Ie,specularIntensityMap:k,transmission:he,transmissionMap:xe,thicknessMap:ue,gradientMap:De,opaque:_.transparent===!1&&_.blending===mr&&_.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Le,alphaHash:je,combine:_.combine,mapUv:_e&&u(_.map.channel),aoMapUv:ye&&u(_.aoMap.channel),lightMapUv:Q&&u(_.lightMap.channel),bumpMapUv:be&&u(_.bumpMap.channel),normalMapUv:we&&u(_.normalMap.channel),displacementMapUv:Ge&&u(_.displacementMap.channel),emissiveMapUv:He&&u(_.emissiveMap.channel),metalnessMapUv:Ke&&u(_.metalnessMap.channel),roughnessMapUv:We&&u(_.roughnessMap.channel),anisotropyMapUv:X&&u(_.anisotropyMap.channel),clearcoatMapUv:R&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:ce&&u(_.sheenRoughnessMap.channel),specularMapUv:de&&u(_.specularMap.channel),specularColorMapUv:Ie&&u(_.specularColorMap.channel),specularIntensityMapUv:k&&u(_.specularIntensityMap.channel),transmissionMapUv:xe&&u(_.transmissionMap.channel),thicknessMapUv:ue&&u(_.thicknessMap.channel),alphaMapUv:Pe&&u(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(we||lt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(_e||Pe),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:H.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:He&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yt,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ht&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&_.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=d[_.type],P;if(w){let A=fi[w];P=Wf.clone(A.uniforms)}else P=_.uniforms;return P}function E(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new DE(i,w,_,s),c.push(P),h.set(w,P)),P}function x(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:b}}function UE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function FE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,y,p,m){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[e]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=g,M.materialVariant=a(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=p,M.group=m),e++,M}function l(d,u,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(d,u,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(d,u,g,y,p,m){let M=o(d,u,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,u){t.length>1&&t.sort(d||FE),n.length>1&&n.sort(u||hp),s.length>1&&s.sort(u||hp)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function OE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dp,i.set(n,[a])):s>=r.length?(a=new dp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Qe};break;case"SpotLight":t={position:new F,direction:new F,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function zE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function VE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WE(i){let e=new kE,t=zE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new It,a=new It;function o(c){let h=0,f=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let u=0,g=0,y=0,p=0,m=0,M=0,E=0,x=0,v=0,b=0,_=0,w=0,P=0,A=0;c.sort(VE);for(let H=0,z=c.length;H<z;H++){let I=c[H],B=I.color,Y=I.intensity,D=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*Y,f+=B.g*Y,d+=B.b*Y;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],Y);A++}else if(I.isSunLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,W=t.get(I);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=J;let Z=O.getViewportCount();for(let se=0;se<Z;se++)n.sunShadowMatrix[y+se]=O.getMatrix(se),n.sunShadowCascade[y+se]=O._cascadeData[se];y+=Z,g++}n.sun[u]=N,u++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,W=t.get(I);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(B).multiplyScalar(Y),N.distance=D,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[M]=N;let O=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,O.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=O.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=J,_++}M++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(B).multiplyScalar(Y),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=N,E++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let O=I.shadow,W=t.get(I);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(Y),N.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[x]=N,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let L=n.hash;(L.sunLength!==u||L.directionalLength!==p||L.pointLength!==m||L.spotLength!==M||L.rectAreaLength!==E||L.hemiLength!==x||L.numSunShadows!==g||L.numDirectionalShadows!==v||L.numPointShadows!==b||L.numSpotShadows!==_||L.numSpotMaps!==w||L.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,L.sunLength=u,L.directionalLength=p,L.pointLength=m,L.spotLength=M,L.rectAreaLength=E,L.hemiLength=x,L.numSunShadows=g,L.numDirectionalShadows=v,L.numPointShadows=b,L.numSpotShadows=_,L.numSpotMaps=w,L.numLightProbes=A,n.version=GE++)}function l(c,h){let f=0,d=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let x=c[M];if(x.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function up(i){let e=new WE(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function XE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new up(i),e.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function JE(i,e,t){let n=new qi,s=new Te,r=new Te,a=new kt,o=new tl,l=new nl,c={},h=t.maxTextureSize,f={[Ji]:An,[An]:Ji,[Yt]:Yt},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:qE,fragmentShader:YE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new T(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let m=this.type;this.render=function(b,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===gl&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ps),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=b.length;I<B;I++){let Y=b[I],D=Y.shadow;if(D===void 0){tt("WebGLShadowMap:",Y,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let J=D.getFrameExtents();s.multiply(J),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,D.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=N,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===pr){if(Y.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Un(s.x,s.y,{format:Ki,type:ei,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),D.map.texture.name=Y.name+".shadowMap",D.map.depthTexture=new Ii(s.x,s.y,Qn),D.map.depthTexture.name=Y.name+".shadowMapDepth",D.map.depthTexture.format=Ri,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn}else Y.isPointLight?(D.map=new No(s.x),D.map.depthTexture=new Qr(s.x,jn)):(D.map=new Un(s.x,s.y),D.map.depthTexture=new Ii(s.x,s.y,jn)),D.map.depthTexture.name=Y.name+".shadowMap",D.map.depthTexture.format=Ri,this.type===wo?(D.map.depthTexture.compareFunction=N?Wh:Vh,D.map.depthTexture.minFilter=Tn,D.map.depthTexture.magFilter=Tn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=cn,D.map.depthTexture.magFilter=cn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();Y.isPointLight!==!0&&D.updateMatrices(Y,w);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let Z=0;Z<O;Z++){let se=D.getCamera(Z);if(Y.isPointLight){let G=D.camera,re=D.matrix,le=Y.distance||G.far;le!==G.far&&(G.far=le,G.updateProjectionMatrix()),Do.setFromMatrixPosition(Y.matrixWorld),G.position.copy(Do),hd.copy(G.position),hd.add($E[Z]),G.up.copy(ZE[Z]),G.lookAt(hd),G.updateMatrixWorld(),re.makeTranslation(-Do.x,-Do.y,-Do.z),fp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(fp,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(D.map),i.clear());let G=D.getViewport(Z);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),H.viewport(a)}n=D.getFrustum(Z),x(_,w,se,Y,W,this.type)}D.isPointLightShadow!==!0&&this.type===pr&&M(D,w),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,L)};function M(b,_){let w=e.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:Ki,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,d,y,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,u,y,null)}function E(b,_,w,P){let A=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=A.uuid,z=_.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let B=I[z];B===void 0&&(B=A.clone(),I[z]=B,_.addEventListener("dispose",v)),A=B}if(A.visible=_.visible,A.wireframe=_.wireframe,P===pr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=w}return A}function x(b,_,w,P,A,L){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let I=e.update(b),B=b.material;if(Array.isArray(B)){let Y=I.groups;for(let D=0,J=Y.length;D<J;D++){let N=Y[D],O=B[N.materialIndex];if(O&&O.visible){let W=E(b,O,P,L);b.onBeforeShadow(i,b,_,w,I,W,N),i.renderBufferDirect(w,null,I,W,b,N),b.onAfterShadow(i,b,_,w,I,W,N)}}}else if(B.visible){let Y=E(b,B,P,L);b.onBeforeShadow(i,b,_,w,I,Y,null),i.renderBufferDirect(w,null,I,Y,b,null),b.onAfterShadow(i,b,_,w,I,Y,null)}}let z=b.children;for(let I=0,B=z.length;I<B;I++)x(z[I],_,w,P,A,L)}function v(b){b.target.removeEventListener("dispose",v);for(let w in c){let P=c[w],A=b.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function KE(i,e){function t(){let k=!1,xe=new kt,ue=null,De=new kt(0,0,0,0);return{setMask:function(Pe){ue!==Pe&&!k&&(i.colorMask(Pe,Pe,Pe,Pe),ue=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,Le,je,ht,Ae){Ae===!0&&(Pe*=ht,Le*=ht,je*=ht),xe.set(Pe,Le,je,ht),De.equals(xe)===!1&&(i.clearColor(Pe,Le,je,ht),De.copy(xe))},reset:function(){k=!1,ue=null,De.set(-1,0,0,0)}}}function n(){let k=!1,xe=!1,ue=null,De=null,Pe=null;return{setReversed:function(Le){if(xe!==Le){let je=e.get("EXT_clip_control");Le?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),xe=Le;let ht=Pe;Pe=null,this.setClear(ht)}},getReversed:function(){return xe},setTest:function(Le){Le?fe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Le){ue!==Le&&!k&&(i.depthMask(Le),ue=Le)},setFunc:function(Le){if(xe&&(Le=Bf[Le]),De!==Le){switch(Le){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Da:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Le}},setLocked:function(Le){k=Le},setClear:function(Le){Pe!==Le&&(Pe=Le,xe&&(Le=1-Le),i.clearDepth(Le))},reset:function(){k=!1,ue=null,De=null,Pe=null,xe=!1}}}function s(){let k=!1,xe=null,ue=null,De=null,Pe=null,Le=null,je=null,ht=null,Ae=null;return{setTest:function(et){k||(et?fe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(et){xe!==et&&!k&&(i.stencilMask(et),xe=et)},setFunc:function(et,ct,Oe){(ue!==et||De!==ct||Pe!==Oe)&&(i.stencilFunc(et,ct,Oe),ue=et,De=ct,Pe=Oe)},setOp:function(et,ct,Oe){(Le!==et||je!==ct||ht!==Oe)&&(i.stencilOp(et,ct,Oe),Le=et,je=ct,ht=Oe)},setLocked:function(et){k=et},setClear:function(et){Ae!==et&&(i.clearStencil(et),Ae=et)},reset:function(){k=!1,xe=null,ue=null,De=null,Pe=null,Le=null,je=null,ht=null,Ae=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,v=null,b=null,_=null,w=new Qe(0,0,0),P=0,A=!1,L=null,H=null,z=null,I=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=J>=1):N.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=J>=2);let O=null,W={},Z=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),G=new kt().fromArray(Z),re=new kt().fromArray(se);function le(k,xe,ue,De){let Pe=new Uint8Array(4),Le=i.createTexture();i.bindTexture(k,Le),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<ue;je++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(xe+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Le}let me={};me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(js),be(!1),we(bh),fe(i.CULL_FACE),ye(ps);function fe(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ce(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ve(k,xe){return d[k]!==xe?(i.bindFramebuffer(k,xe),d[k]=xe,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xe),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function _e(k,xe){let ue=g,De=!1;if(k){ue=u.get(xe),ue===void 0&&(ue=[],u.set(xe,ue));let Pe=k.textures;if(ue.length!==Pe.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,je=Pe.length;Le<je;Le++)ue[Le]=i.COLOR_ATTACHMENT0+Le;ue.length=Pe.length,De=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,De=!0);De&&i.drawBuffers(ue)}function Ee(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let Se={[ms]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};Se[of]=i.MIN,Se[af]=i.MAX;let ne={[lf]:i.ZERO,[cf]:i.ONE,[hf]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[uf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(k,xe,ue,De,Pe,Le,je,ht,Ae,et){if(k===ps){p===!0&&(Ce(i.BLEND),p=!1);return}if(p===!1&&(fe(i.BLEND),p=!0),k!==nf){if(k!==m||et!==A){if((M!==ms||v!==ms)&&(i.blendEquation(i.FUNC_ADD),M=ms,v=ms),et)switch(k){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",k);break}else switch(k){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",k);break}E=null,x=null,b=null,_=null,w.set(0,0,0),P=0,m=k,A=et}return}Pe=Pe||xe,Le=Le||ue,je=je||De,(xe!==M||Pe!==v)&&(i.blendEquationSeparate(Se[xe],Se[Pe]),M=xe,v=Pe),(ue!==E||De!==x||Le!==b||je!==_)&&(i.blendFuncSeparate(ne[ue],ne[De],ne[Le],ne[je]),E=ue,x=De,b=Le,_=je),(ht.equals(w)===!1||Ae!==P)&&(i.blendColor(ht.r,ht.g,ht.b,Ae),w.copy(ht),P=Ae),m=k,A=!1}function Q(k,xe){k.side===Yt?Ce(i.CULL_FACE):fe(i.CULL_FACE);let ue=k.side===An;xe&&(ue=!ue),be(ue),k.blending===mr&&k.transparent===!1?ye(ps):ye(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let De=k.stencilWrite;o.setTest(De),De&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),He(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function we(k){k!==ef?(fe(i.CULL_FACE),k!==H&&(k===bh?i.cullFace(i.BACK):k===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),H=k}function Ge(k){k!==z&&(D&&i.lineWidth(k),z=k)}function He(k,xe,ue){k?(fe(i.POLYGON_OFFSET_FILL),(I!==xe||B!==ue)&&(I=xe,B=ue,a.getReversed()&&(xe=-xe,ue=-ue),i.polygonOffset(xe,ue))):Ce(i.POLYGON_OFFSET_FILL)}function Ke(k){k?fe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function We(k){k===void 0&&(k=i.TEXTURE0+Y-1),O!==k&&(i.activeTexture(k),O=k)}function lt(k,xe,ue){ue===void 0&&(O===null?ue=i.TEXTURE0+Y-1:ue=O);let De=W[ue];De===void 0&&(De={type:void 0,texture:void 0},W[ue]=De),(De.type!==k||De.texture!==xe)&&(O!==ue&&(i.activeTexture(ue),O=ue),i.bindTexture(k,xe||me[k]),De.type=k,De.texture=xe)}function q(){let k=W[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function xt(){try{i.texSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function Re(){try{i.texSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function X(){try{i.texStorage2D(...arguments)}catch(k){it("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){it("WebGLState:",k)}}function S(){try{i.texImage2D(...arguments)}catch(k){it("WebGLState:",k)}}function V(){try{i.texImage3D(...arguments)}catch(k){it("WebGLState:",k)}}function oe(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function K(k,xe){f[k]!==xe&&(i.pixelStorei(k,xe),f[k]=xe)}function ge(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function ve(k){re.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function ce(k,xe){let ue=c.get(xe);ue===void 0&&(ue=new WeakMap,c.set(xe,ue));let De=ue.get(k);De===void 0&&(De=i.getUniformBlockIndex(xe,k.name),i.uniformBlockBinding(xe,De,De),ue.set(k,De))}function de(k,xe,ue){let Pe=c.get(xe).get(k);l[Pe]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,ue),l[Pe]=ue)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},O=null,W={},d={},l={},u=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,v=null,b=null,_=null,w=new Qe(0,0,0),P=0,A=!1,L=null,H=null,z=null,I=null,B=null,G.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ce,bindFramebuffer:Ve,drawBuffers:_e,useProgram:Ee,setBlending:ye,setMaterial:Q,setFlipSided:be,setCullFace:we,setLineWidth:Ge,setPolygonOffset:He,setScissorTest:Ke,activeTexture:We,bindTexture:lt,unbindTexture:q,compressedTexImage2D:gt,compressedTexImage3D:$e,texImage2D:S,texImage3D:V,pixelStorei:K,getParameter:oe,updateUBOMapping:ce,uniformBlockBinding:de,texStorage2D:X,texStorage3D:R,texSubImage2D:xt,texSubImage3D:Re,compressedTexSubImage2D:ee,compressedTexSubImage3D:he,scissor:ge,viewport:ve,reset:Ie}}function jE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,S){return p?new OffscreenCanvas(R,S):er("canvas")}function M(R,S,V){let oe=1,K=X(R);if((K.width>V||K.height>V)&&(oe=V/Math.max(K.width,K.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ge=Math.floor(oe*K.width),ve=Math.floor(oe*K.height);d===void 0&&(d=m(ge,ve));let ce=S?m(ge,ve):d;return ce.width=ge,ce.height=ve,ce.getContext("2d").drawImage(R,0,0,ge,ve),tt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ge+"x"+ve+")."),ce}else return"data"in R&&tt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function E(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,S,V,oe,K,ge=!1){if(R!==null){if(i[R]!==void 0)return i[R];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;oe&&(ve=e.get("EXT_texture_norm16"),ve||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=S;if(S===i.RED&&(V===i.FLOAT&&(ce=i.R32F),V===i.HALF_FLOAT&&(ce=i.R16F),V===i.UNSIGNED_BYTE&&(ce=i.R8),V===i.UNSIGNED_SHORT&&ve&&(ce=ve.R16_EXT),V===i.SHORT&&ve&&(ce=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.R8UI),V===i.UNSIGNED_SHORT&&(ce=i.R16UI),V===i.UNSIGNED_INT&&(ce=i.R32UI),V===i.BYTE&&(ce=i.R8I),V===i.SHORT&&(ce=i.R16I),V===i.INT&&(ce=i.R32I)),S===i.RG&&(V===i.FLOAT&&(ce=i.RG32F),V===i.HALF_FLOAT&&(ce=i.RG16F),V===i.UNSIGNED_BYTE&&(ce=i.RG8),V===i.UNSIGNED_SHORT&&ve&&(ce=ve.RG16_EXT),V===i.SHORT&&ve&&(ce=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RG8UI),V===i.UNSIGNED_SHORT&&(ce=i.RG16UI),V===i.UNSIGNED_INT&&(ce=i.RG32UI),V===i.BYTE&&(ce=i.RG8I),V===i.SHORT&&(ce=i.RG16I),V===i.INT&&(ce=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),V===i.UNSIGNED_INT&&(ce=i.RGB32UI),V===i.BYTE&&(ce=i.RGB8I),V===i.SHORT&&(ce=i.RGB16I),V===i.INT&&(ce=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),V===i.UNSIGNED_INT&&(ce=i.RGBA32UI),V===i.BYTE&&(ce=i.RGBA8I),V===i.SHORT&&(ce=i.RGBA16I),V===i.INT&&(ce=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ve&&(ce=ve.RGB16_EXT),V===i.SHORT&&ve&&(ce=ve.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),S===i.RGBA){let de=ge?Xr:Et.getTransfer(K);V===i.FLOAT&&(ce=i.RGBA32F),V===i.HALF_FLOAT&&(ce=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ce=de===Tt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ve&&(ce=ve.RGBA16_EXT),V===i.SHORT&&ve&&(ce=ve.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(R,S){let V;return R?S===null||S===jn||S===xs?V=i.DEPTH24_STENCIL8:S===Qn?V=i.DEPTH32F_STENCIL8:S===xr&&(V=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===xs?V=i.DEPTH_COMPONENT24:S===Qn?V=i.DEPTH_COMPONENT32F:S===xr&&(V=i.DEPTH_COMPONENT16),V}function w(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);n.get(R).__ref=S,g.add(S),y.register(R,S,S)}function A(R){let S=n.get(R).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function L(R){z(R.target)}function H(R){I(R.target)}function z(R){R.removeEventListener("dispose",L),A(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function I(R){R.removeEventListener("dispose",H),A(R),J(R)}function B(){for(let R of g){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):z(S))}g.clear(),f.clear()}function Y(R){let S=n.get(R);if(S.__webglInit===void 0)return;let V=R.source,oe=u.get(V);if(oe){let K=oe[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&D(R),Object.keys(oe).length===0&&u.delete(V)}n.remove(R)}function D(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let V=R.source,oe=u.get(V);delete oe[S.__cacheKey],a.memory.textures--}function J(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&z(V),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ge=0;ge<S.__webglFramebuffer[K].length;ge++)i.deleteFramebuffer(S.__webglFramebuffer[K][ge]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let oe=R.textures;for(let K=0,ge=oe.length;K<ge;K++){let ve=n.get(oe[K]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(oe[K])}n.remove(R)}let N=0;function O(){N=0}function W(){return N}function Z(R){N=R}function se(){let R=N;return R>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function G(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function re(R,S){let V=n.get(R);if(R.isVideoTexture&&ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let oe=R.image;if(oe===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,R,S);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function le(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Q(V,R,S);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function me(R,S){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Q(V,R,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function fe(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){be(V,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let Ce={[li]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},Ve={[cn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},_e={[Rf]:i.NEVER,[Xh]:i.ALWAYS,[Af]:i.LESS,[Vh]:i.LEQUAL,[Cf]:i.EQUAL,[Wh]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function Ee(R,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===El||S.magFilter===To||S.magFilter===Li||S.minFilter===Tn||S.minFilter===El||S.minFilter===To||S.minFilter===Li)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ce[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ce[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ce[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ve[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ve[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,_e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==To&&S.minFilter!==Li||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L),P(S));let oe=S.source,K=u.get(oe);K===void 0&&(K={},u.set(oe,K));let ge=G(S);if(ge!==R.__cacheKey){K[ge]===void 0&&(K[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[ge].usedTimes++;let ve=K[R.__cacheKey];ve!==void 0&&(K[R.__cacheKey].usedTimes--,ve.usedTimes===0&&D(S)),R.__cacheKey=ge,R.__webglTexture=K[ge].texture}return V}function ne(R,S,V){return Math.floor(Math.floor(R/V)/S)}function ye(R,S,V,oe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,oe,S.data);else{ge.sort((k,xe)=>k.start-xe.start);let ve=0;for(let k=1;k<ge.length;k++){let xe=ge[ve],ue=ge[k],De=xe.start+xe.count,Pe=ne(ue.start,S.width,4),Le=ne(xe.start,S.width,4);ue.start<=De+1&&Pe===Le&&ne(ue.start+ue.count-1,S.width,4)===Pe?xe.count=Math.max(xe.count,ue.start+ue.count-xe.start):(++ve,ge[ve]=ue)}ge.length=ve+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let k=0,xe=ge.length;k<xe;k++){let ue=ge[k],De=Math.floor(ue.start/4),Pe=Math.ceil(ue.count/4),Le=De%S.width,je=Math.floor(De/S.width),ht=Pe,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Le,je,ht,Ae,V,oe,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function Q(R,S,V){let oe=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(oe=i.TEXTURE_3D);let K=Se(R,S),ge=S.source;t.bindTexture(oe,R.__webglTexture,i.TEXTURE0+V);let ve=n.get(ge);if(ge.version!==ve.__version||K===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Ae=Et.getPrimaries(Et.workingColorSpace),et=S.colorSpace===Hi?null:Et.getPrimaries(S.colorSpace),ct=S.colorSpace===Hi||Ae===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let de=M(S.image,!1,s.maxTextureSize);de=he(S,de);let Ie=r.convert(S.format,S.colorSpace),k=r.convert(S.type),xe=b(S.internalFormat,Ie,k,S.normalized,S.colorSpace,S.isVideoTexture);Ee(oe,S);let ue,De=S.mipmaps,Pe=S.isVideoTexture!==!0,Le=ve.__version===void 0||K===!0,je=ge.dataReady,ht=w(S,de);if(S.isDepthTexture)xe=_(S.format===Di,S.type),Le&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,xe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,xe,de.width,de.height,0,Ie,k,null));else if(S.isDataTexture)if(De.length>0){Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,ht,xe,De[0].width,De[0].height);for(let Ae=0,et=De.length;Ae<et;Ae++)ue=De[Ae],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ue.width,ue.height,Ie,k,ue.data):t.texImage2D(i.TEXTURE_2D,Ae,xe,ue.width,ue.height,0,Ie,k,ue.data);S.generateMipmaps=!1}else Pe?(Le&&t.texStorage2D(i.TEXTURE_2D,ht,xe,de.width,de.height),je&&ye(S,de,Ie,k)):t.texImage2D(i.TEXTURE_2D,0,xe,de.width,de.height,0,Ie,k,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Pe&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,xe,De[0].width,De[0].height,de.depth);for(let Ae=0,et=De.length;Ae<et;Ae++)if(ue=De[Ae],S.format!==ti)if(Ie!==null)if(Pe){if(je)if(S.layerUpdates.size>0){let ct=nd(ue.width,ue.height,S.format,S.type);for(let Oe of S.layerUpdates){let Ct=ue.data.subarray(Oe*ct/ue.data.BYTES_PER_ELEMENT,(Oe+1)*ct/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Oe,ue.width,ue.height,1,Ie,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ue.width,ue.height,de.depth,Ie,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,xe,ue.width,ue.height,de.depth,0,ue.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ue.width,ue.height,de.depth,Ie,k,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,xe,ue.width,ue.height,de.depth,0,Ie,k,ue.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Pe&&Le&&t.texStorage2D(i.TEXTURE_2D,ht,xe,De[0].width,De[0].height);for(let Ae=0,et=De.length;Ae<et;Ae++)ue=De[Ae],S.format!==ti?Ie!==null?Pe?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,ue.width,ue.height,Ie,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,xe,ue.width,ue.height,0,ue.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ue.width,ue.height,Ie,k,ue.data):t.texImage2D(i.TEXTURE_2D,Ae,xe,ue.width,ue.height,0,Ie,k,ue.data)}else if(S.isDataArrayTexture)if(Pe){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,xe,de.width,de.height,de.depth),je)if(S.layerUpdates.size>0){let Ae=nd(de.width,de.height,S.format,S.type);for(let et of S.layerUpdates){let ct=de.data.subarray(et*Ae/de.data.BYTES_PER_ELEMENT,(et+1)*Ae/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,de.width,de.height,1,Ie,k,ct)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ie,k,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,de.width,de.height,de.depth,0,Ie,k,de.data);else if(S.isData3DTexture)Pe?(Le&&t.texStorage3D(i.TEXTURE_3D,ht,xe,de.width,de.height,de.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ie,k,de.data)):t.texImage3D(i.TEXTURE_3D,0,xe,de.width,de.height,de.depth,0,Ie,k,de.data);else if(S.isFramebufferTexture){if(Le)if(Pe)t.texStorage2D(i.TEXTURE_2D,ht,xe,de.width,de.height);else{let Ae=de.width,et=de.height;for(let ct=0;ct<ht;ct++)t.texImage2D(i.TEXTURE_2D,ct,xe,Ae,et,0,Ie,k,null),Ae>>=1,et>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),de.parentNode!==Ae){Ae.appendChild(de),f.add(S),Ae.onpaint=et=>{let ct=et.changedElements;for(let Oe of f)ct.includes(Oe.image)&&(Oe.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let ct=i.RGBA,Oe=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Oe,Ct,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Pe&&Le){let Ae=X(De[0]);t.texStorage2D(i.TEXTURE_2D,ht,xe,Ae.width,Ae.height)}for(let Ae=0,et=De.length;Ae<et;Ae++)ue=De[Ae],Pe?je&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Ie,k,ue):t.texImage2D(i.TEXTURE_2D,Ae,xe,Ie,k,ue);S.generateMipmaps=!1}else if(Pe){if(Le){let Ae=X(de);t.texStorage2D(i.TEXTURE_2D,ht,xe,Ae.width,Ae.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,k,de)}else t.texImage2D(i.TEXTURE_2D,0,xe,Ie,k,de);E(S)&&S.mipmapsAutoUpdate===!0&&x(oe),ve.__version=ge.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function be(R,S,V){if(S.image.length!==6)return;let oe=Se(R,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let ge=n.get(K);if(K.version!==ge.__version||oe===!0){t.activeTexture(i.TEXTURE0+V);let ve=Et.getPrimaries(Et.workingColorSpace),ce=S.colorSpace===Hi?null:Et.getPrimaries(S.colorSpace),de=S.colorSpace===Hi||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,xe=[];for(let Oe=0;Oe<6;Oe++)!Ie&&!k?xe[Oe]=M(S.image[Oe],!0,s.maxCubemapSize):xe[Oe]=k?S.image[Oe].image:S.image[Oe],xe[Oe]=he(S,xe[Oe]);let ue=xe[0],De=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),Le=b(S.internalFormat,De,Pe,S.normalized,S.colorSpace),je=S.isVideoTexture!==!0,ht=ge.__version===void 0||oe===!0,Ae=K.dataReady,et=w(S,ue);Ee(i.TEXTURE_CUBE_MAP,S);let ct;if(S.isDepthTexture){if(Le=_(S.format===Di,S.type),ht)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ue.width,ue.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,ue.width,ue.height,0,De,Pe,null)}else if(Ie){je&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Le,ue.width,ue.height);for(let Oe=0;Oe<6;Oe++){ct=xe[Oe].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){let rn=ct[Ct];S.format!==ti?De!==null?je?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,0,0,rn.width,rn.height,De,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,Le,rn.width,rn.height,0,rn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,0,0,rn.width,rn.height,De,Pe,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,Le,rn.width,rn.height,0,De,Pe,rn.data)}}}else{if(ct=S.mipmaps,je&&ht){ct.length>0&&et++;let Oe=X(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Le,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(k){je?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,xe[Oe].width,xe[Oe].height,De,Pe,xe[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,xe[Oe].width,xe[Oe].height,0,De,Pe,xe[Oe].data);for(let Ct=0;Ct<ct.length;Ct++){let Ui=ct[Ct].image[Oe].image;je?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,0,0,Ui.width,Ui.height,De,Pe,Ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,Le,Ui.width,Ui.height,0,De,Pe,Ui.data)}}else{je?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,De,Pe,xe[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Le,De,Pe,xe[Oe]);for(let Ct=0;Ct<ct.length;Ct++){let rn=ct[Ct];je?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,0,0,De,Pe,rn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,Le,De,Pe,rn.image[Oe])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ge.__version=K.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function we(R,S,V,oe,K,ge){let ve=r.convert(V.format,V.colorSpace),ce=r.convert(V.type),de=b(V.internalFormat,ve,ce,V.normalized,V.colorSpace),Ie=n.get(S),k=n.get(V);if(k.__renderTarget=S,!Ie.__hasExternalTextures){let xe=Math.max(1,S.width>>ge),ue=Math.max(1,S.height>>ge);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ge,de,xe,ue,S.depth,0,ve,ce,null):t.texImage2D(K,ge,de,xe,ue,0,ve,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,K,k.__webglTexture,0,xt(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,K,k.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let oe=S.depthTexture,K=oe&&oe.isDepthTexture?oe.type:null,ge=_(S.stencilBuffer,K),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),ge,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),ge,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ge,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let oe=S.textures;for(let K=0;K<oe.length;K++){let ge=oe[K],ve=r.convert(ge.format,ge.colorSpace),ce=r.convert(ge.type),de=b(ge.internalFormat,ve,ce,ge.normalized,ge.colorSpace);Re(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),de,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(R,S,V){let oe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let ge=oe?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||ge.width!==S.width||ge.height!==S.height)&&(ge.width=S.width,ge.height=S.height,S.depthTexture.needsUpdate=!0),oe?fe(S.depthTexture,0):re(S.depthTexture,0);let ve=K.__webglTexture,ce=xt(S),de=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Ie=S.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ri)Re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,de,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,de,ve,0);else if(S.depthTexture.format===Di)Re(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ie,de,ve,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ie,de,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(R){let S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),oe){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,oe.removeEventListener("dispose",K)};oe.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=oe}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let oe=0;oe<6;oe++)He(S.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?He(S.__webglFramebuffer[0],R,0):He(S.__webglFramebuffer,R,0);else if(V){S.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[oe]),S.__webglDepthbuffer[oe]===void 0)S.__webglDepthbuffer[oe]=i.createRenderbuffer(),Ge(S.__webglDepthbuffer[oe],R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ge(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(R,S,V){let oe=n.get(R);S!==void 0&&we(oe.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ke(R)}function lt(R){let S=R.texture,V=n.get(R),oe=n.get(S);R.addEventListener("dispose",H),P(R);let K=R.textures,ge=R.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=S.version,a.memory.textures++),ge){V.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0){V.__webglFramebuffer[ce]=[];for(let de=0;de<S.mipmaps.length;de++)V.__webglFramebuffer[ce][de]=i.createFramebuffer()}else V.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)V.__webglFramebuffer[ce]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ve)for(let ce=0,de=K.length;ce<de;ce++){let Ie=n.get(K[ce]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Re(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ce=0;ce<K.length;ce++){let de=K[ce];V.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ce]);let Ie=r.convert(de.format,de.colorSpace),k=r.convert(de.type),xe=b(de.internalFormat,Ie,k,de.normalized,de.colorSpace,R.isXRRenderTarget===!0),ue=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,xe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,V.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)we(V.__webglFramebuffer[ce][de],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,de);else we(V.__webglFramebuffer[ce],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let ce=0,de=K.length;ce<de;ce++){let Ie=K[ce],k=n.get(Ie),xe=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,k.__webglTexture),Ee(xe,Ie),we(V.__webglFramebuffer,R,Ie,i.COLOR_ATTACHMENT0+ce,xe,0),E(Ie)&&x(xe)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,oe.__webglTexture),Ee(ce,S),S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)we(V.__webglFramebuffer[de],R,S,i.COLOR_ATTACHMENT0,ce,de);else we(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ce,0);E(S)?x(ce):S.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ke(R)}function q(R){let S=R.textures;for(let V=0,oe=S.length;V<oe;V++){let K=S[V];if(E(K)&&K.mipmapsAutoUpdate===!0){let ge=v(R),ve=n.get(K).__webglTexture;t.bindTexture(ge,ve),x(ge),t.unbindTexture()}}}let gt=[];function $e(R){if(R.samples>0){if(Re(R)===!1){let S=R.textures,V=R.width,oe=R.height,K=i.COLOR_BUFFER_BIT,ge=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),ce=S.length>1;if(ce)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let k=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,V,oe,0,0,V,oe,K,i.NEAREST),l===!0&&(gt.length=0,gt.push(i.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ie]);let k=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function Re(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ee(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function he(R,S){let V=R.colorSpace,oe=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Wr&&V!==Hi&&(Et.getTransfer(V)===Tt?(oe!==ti||K!==Pn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",V)),S}function X(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=Z,this.setTexture2D=re,this.setTexture2DArray=le,this.setTexture3D=me,this.setTextureCube=fe,this.rebindTextures=We,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Re,this.dispose=B}function QE(i,e){function t(n,s=Hi){let r,a=Et.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===zh)return i.RGB;if(n===ti)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Sl)return i.RG_INTEGER;if(n===Tl)return i.RGBA_INTEGER;if(n===Ro||n===Ao||n===Co||n===Po)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Al||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Hl||n===Nl||n===Io||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ul||n===Fl||n===Ol||n===kl||n===zl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Lo||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function iM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,x=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sM(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,E){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",p));let v=E.program;n.updateUBOMapping(M,v);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),x=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,v),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],x=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=x.length;b<_;b++){let w=x[b];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)h(w[P],b,P,v);else h(w,b,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,x,v){if(d(M,E,x,v)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let A=_[P],L=y(A,!0);f(A,M.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function d(M,E,x,v){let b=M.value,_=E+"_"+x;if(Array.isArray(b)){v[_]===void 0&&(v[_]=[]);let w=v[_],P=!1;for(let A=0;A<b.length;A++)u(b[A],w,A)===!0&&(P=!0);return P}return u(b,v,_)}function u(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let v=E[x];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function g(M){let E=M.uniforms,x=0,v=16;for(let _=0,w=E.length;_<w;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,L=P.length;A<L;A++){let H=P[A],z=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(E[_])||Array.isArray(H.value),B=x;for(let D=0,J=z.length;D<J;D++){let N=z[D],O=y(N,I),W=x%v,Z=W%O.boundary,se=W+Z;x+=Z,se!==0&&v-se<O.storage&&(x+=v-se),D===0&&(B=x),x+=O.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((x-B)/Float32Array.BYTES_PER_ELEMENT),H.__offset=B}}let b=x%v;return b>0&&(x+=v-b),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function oM(){return ui===null&&(ui=new Va(rM,16,16,Ki,ei),ui.name="DFG_LUT",ui.minFilter=Tn,ui.magFilter=Tn,ui.wrapS=Cn,ui.wrapT=Cn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var bg,wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,zg,Gg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,dx,ux,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,zx,Gx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,dy,uy,fy,py,my,gy,xy,yy,_y,Ey,My,vy,by,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,Ny,By,Uy,Fy,Oy,ky,zy,Gy,Vy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,jy,Qy,e_,t_,ft,ke,fi,sc,n_,mp,No,Yf,l_,c_,gp,xp,h_,d_,u_,oc,b_,yp,_p,Ep,Mp,vp,bp,Kf,jf,Qf,ep,tp,dd,ud,fd,cd,yr,uE,fE,sp,xE,rc,bE,SE,RE,CE,IE,HE,md,gd,GE,qE,YE,$E,ZE,fp,Do,hd,eM,tM,xd,yd,nM,wp,rM,ui,Bo,Fo=Oi(()=>{ld();ld();bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform float backgroundBlurriness;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,Oy=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,zy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Zy=`#define TOON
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
}`,Jy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Sg,alphamap_pars_fragment:Tg,alphatest_fragment:Rg,alphatest_pars_fragment:Ag,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Hg,bsdfs:Ng,iridescence_fragment:Bg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:zg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:$g,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:ux,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:yx,lights_physical_fragment:_x,lights_physical_pars_fragment:Ex,lights_fragment_begin:Mx,lights_fragment_maps:vx,lights_fragment_end:bx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Ax,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Nx,morphcolor_vertex:Bx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:kx,normal_fragment_maps:zx,normal_pars_fragment:Gx,normal_pars_vertex:Vx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Jx,packing:Kx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:dy,specularmap_fragment:uy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:Ey,worldpos_vertex:My,background_vert:vy,background_frag:by,backgroundCube_vert:wy,backgroundCube_frag:Sy,cube_vert:Ty,cube_frag:Ry,depth_vert:Ay,depth_frag:Cy,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Hy,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:Uy,meshlambert_vert:Fy,meshlambert_frag:Oy,meshmatcap_vert:ky,meshmatcap_frag:zy,meshnormal_vert:Gy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:$y,meshtoon_frag:Zy,points_vert:Jy,points_frag:Ky,shadow_vert:jy,shadow_frag:Qy,sprite_vert:e_,sprite_frag:t_},ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},fi={basic:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:vn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:vn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:vn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:vn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:vn([ke.points,ke.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:vn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:vn([ke.common,ke.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:vn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:vn([ke.sprite,ke.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:vn([ke.common,ke.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:vn([ke.lights,ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:vn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};sc={r:0,b:0,g:0},n_=new It,mp=new rt;mp.set(-1,0,0,0,1,0,0,0,1);No=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new j(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:ps});r.uniforms.tEquirect.value=t;let a=new T(s,r),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=Tn),new ur(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yf=256,l_=3,c_=20,gp=256,xp=16,h_=3,d_=new F,u_=new Qe,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ur(1,10,null),this._boxMesh=new T(new j(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=d_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(u_));let p=new ur(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,Zh(e))}_fromTexture(e,t){e.mapping===gs||e.mapping===gr?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-l_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===gs||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=p_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-h_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};b_={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};yp=new _n,_p=new Ii(1,1),Ep=new Qr(1),Mp=new qr,vp=new Ga,bp=new jr,Kf=[],jf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hE(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cd=/(\w+)(\])?(\[|\.)?/g;yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);dE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};uE=37297,fE=0;sp=new rt;xE={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[So]:"ACESFilmic",[Dh]:"AgX",[Hh]:"Neutral",[Lh]:"Custom"};rc=new F;bE=/^[ \t]*#include +<([\w\d./]+)>/gm;SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;RE={[wo]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};CE={[gr]:"ENVMAP_MODE_REFRACTION"};IE={[xl]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};HE=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=HE++,this.code=e,this.usedTimes=0}};GE=0;qE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YE=`uniform sampler2D shadow_pass;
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
}`,$E=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ZE=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],fp=new It,Do=new F,hd=new F;eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new T(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new xd,m={},M=t.getContextAttributes(),E=null,x=null,v=[],b=[],_=new Te,w=null,P=null,A=new Sn;A.viewport=new kt;let L=new Sn;L.viewport=new kt;let H=[A,L],z=new pl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let re=v[G];return re===void 0&&(re=new rr,v[G]=re),re.getTargetRaySpace()},this.getControllerGrip=function(G){let re=v[G];return re===void 0&&(re=new rr,v[G]=re),re.getGripSpace()},this.getHand=function(G){let re=v[G];return re===void 0&&(re=new rr,v[G]=re),re.getHandSpace()};function Y(G){let re=b.indexOf(G.inputSource);if(re===-1)return;let le=v[re];le!==void 0&&(le.update(G.inputSource,G.frame,c||a),le.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",J);for(let G=0;G<v.length;G++){let re=b[G];re!==null&&(b[G]=null,v[G].disconnect(re))}I=null,B=null,p.reset();for(let G in m)delete m[G];if(e.setRenderTarget(E),u=null,d=null,f=null,s=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){let G=P.camera;G.fov=P.fov,G.zoom=P.zoom,G.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",D),s.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,me=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?Di:Ri,me=M.stencil?xs:jn);let Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Un(d.textureWidth,d.textureHeight,{format:ti,type:Pn,depthTexture:new Ii(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Un(u.framebufferWidth,u.framebufferHeight,{format:ti,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(G){for(let re=0;re<G.removed.length;re++){let le=G.removed[re],me=b.indexOf(le);me>=0&&(b[me]=null,v[me].disconnect(le))}for(let re=0;re<G.added.length;re++){let le=G.added[re],me=b.indexOf(le);if(me===-1){for(let Ce=0;Ce<v.length;Ce++)if(Ce>=b.length){b.push(le),me=Ce;break}else if(b[Ce]===null){b[Ce]=le,me=Ce;break}if(me===-1)break}let fe=v[me];fe&&fe.connect(le)}}function N(G,re){re===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(re.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let re=G.near,le=G.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(le=p.depthFar)),z.near=L.near=A.near=re,z.far=L.far=A.far=le,(I!==z.near||B!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,B=z.far),z.layers.mask=G.layers.mask|6,A.layers.mask=z.layers.mask&-5,L.layers.mask=z.layers.mask&-3;let me=G.parent,fe=z.cameras;N(z,me);for(let Ce=0;Ce<fe.length;Ce++)N(fe[Ce],me);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&G.isPerspectiveCamera&&(P={camera:G,fov:G.fov,zoom:G.zoom}),O(G,z,me)};function O(G,re,le){le===null?G.matrix.copy(re.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(re.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(re.projectionMatrix),G.projectionMatrixInverse.copy(re.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=nr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(G){return m[G]};let W=null;function Z(G,re){if(h=re.getViewerPose(c||a),g=re,h!==null){let le=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let me=!1;le.length!==z.cameras.length&&(z.cameras.length=0,me=!0);for(let _e=0;_e<le.length;_e++){let Ee=le[_e],Se=null;if(u!==null)Se=u.getViewport(Ee);else{let ye=f.getViewSubImage(d,Ee);Se=ye.viewport,_e===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let ne=H[_e];ne===void 0&&(ne=new Sn,ne.layers.enable(_e),ne.viewport=new kt,H[_e]=ne),ne.matrix.fromArray(Ee.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ee.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Se.x,Se.y,Se.width,Se.height),_e===0&&(z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),me===!0&&z.cameras.push(ne)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let _e=f.getDepthInformation(le[0]);_e&&_e.isValid&&_e.texture&&p.init(_e,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let _e=0;_e<le.length;_e++){let Ee=le[_e].camera;if(Ee){let Se=m[Ee];Se||(Se=new eo,m[Ee]=Se);let ne=f.getCameraImage(Ee);Se.sourceTexture=ne}}}}for(let le=0;le<v.length;le++){let me=b[le],fe=v[le];me!==null&&fe!==void 0&&fe.update(me,re,c||a)}W&&W(G,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let se=new pp;se.setAnimationLoop(Z),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},nM=new It,wp=new rt;wp.set(-1,0,0,0,1,0,0,0,1);rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;Bo=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=u,p=new Set([Tl,Sl,wl]),m=new Set([Pn,jn,xr,xs,vl,bl]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},v=null,b=null,_=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,H=null,z=null,I=null,B=null;this._outputColorSpace=ut;let Y=0,D=0,J=null,N=-1,O=null,W=new kt,Z=new kt,se=null,G=new Qe(0),re=0,le=t.width,me=t.height,fe=1,Ce=null,Ve=null,_e=new kt(0,0,le,me),Ee=new kt(0,0,le,me),Se=!1,ne=new qi,ye=new Wa,Q=!1,be=!1,we=new It,Ge=new F,He=new kt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function lt(){return J===null?fe:1}let q=n;function gt(C,$){return t.getContext(C,$)}let $e,xt,Re,ee,he,X,R,S,V,oe,K,ge,ve,ce,de,Ie,k,xe,ue,De,Pe,Le,je;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),q===null){let $="webgl2";if(q=gt($,C),q===null)throw gt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(C){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),it("WebGLRenderer: "+C.message),C}function ht(){$e=new x_(q),$e.init(),Pe=new QE(q,$e),xt=new o_(q,$e,e,Pe),Re=new KE(q,$e),xt.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),z=q.createFramebuffer(),I=q.createFramebuffer(),B=q.createFramebuffer(),ee=new E_(q),he=new UE,X=new jE(q,$e,Re,he,xt,Pe,ee),R=new g_(A),S=new vg(q),Le=new s_(q,S),V=new y_(q,S,ee,Le),oe=new v_(q,V,S,Le,ee),xe=new M_(q,xt,X),de=new a_(he),K=new BE(A,R,$e,xt,Le,de),ge=new iM(A,he),ve=new OE,ce=new XE($e),k=new i_(A,R,Re,oe,g,l),Ie=new JE(A,oe,xt),je=new sM(q,ee,xt,Re),ue=new r_(q,$e,ee),De=new __(q,$e,ee),ee.programs=K.programs,A.capabilities=xt,A.extensions=$e,A.properties=he,A.renderLists=ve,A.shadowMap=Ie,A.state=Re,A.info=ee}y!==Pn&&(P=new w_(y,t.width,t.height,o,s,r));let Ae=new yd(A,q);this.xr=Ae,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=$e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=$e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C!==void 0&&(fe=C,this.setSize(le,me,!1))},this.getSize=function(C){return C.set(le,me)},this.setSize=function(C,$,ae=!0){if(Ae.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}le=C,me=$,t.width=Math.floor(C*fe),t.height=Math.floor($*fe),ae===!0&&(t.style.width=C+"px",t.style.height=$+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(le*fe,me*fe).floor()},this.setDrawingBufferSize=function(C,$,ae){le=C,me=$,fe=ae,t.width=Math.floor(C*ae),t.height=Math.floor($*ae),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(y===Pn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(_e)},this.setViewport=function(C,$,ae,te){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,$,ae,te),Re.viewport(W.copy(_e).multiplyScalar(lt()).round())},this.getScissor=function(C){return C.copy(Ee)},this.setScissor=function(C,$,ae,te){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,$,ae,te),Re.scissor(Z.copy(Ee).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){Re.setScissorTest(Se=C)},this.setOpaqueSort=function(C){Ce=C},this.setTransparentSort=function(C){Ve=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ae=!0){let te=0;if(C){let ie=!1;if(J!==null){let Be=J.texture.format;ie=p.has(Be)}if(ie){let Be=J.texture.type,Xe=m.has(Be),Ne=k.getClearColor(),ze=k.getClearAlpha(),Ze=Ne.r,at=Ne.g,yt=Ne.b;Xe?(M[0]=Ze,M[1]=at,M[2]=yt,M[3]=ze,q.clearBufferuiv(q.COLOR,0,M)):(E[0]=Ze,E[1]=at,E[2]=yt,E[3]=ze,q.clearBufferiv(q.COLOR,0,E))}else te|=q.COLOR_BUFFER_BIT}$&&(te|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&q.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),H=C},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),k.dispose(),ve.dispose(),ce.dispose(),X.dispose(),he.dispose(),R.dispose(),oe.dispose(),V.dispose(),Le.dispose(),je.dispose(),K.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",ru),Ae.removeEventListener("sessionend",ou),rs.stop()};function et(C){C.preventDefault(),Yh("WebGLRenderer: Context Lost."),L=!0}function ct(){Yh("WebGLRenderer: Context Restored."),L=!1;let C=ee.autoReset,$=Ie.enabled,ae=Ie.autoUpdate,te=Ie.needsUpdate,ie=Ie.type;ht(),ee.autoReset=C,Ie.enabled=$,Ie.autoUpdate=ae,Ie.needsUpdate=te,Ie.type=ie}function Oe(C){it("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ct(C){let $=C.target;$.removeEventListener("dispose",Ct),rn($)}function rn(C){Ui(C),he.remove(C)}function Ui(C){let $=he.get(C).programs;$!==void 0&&($.forEach(function(ae){K.releaseProgram(ae)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ae,te,ie,Be){$===null&&($=Ke);let Xe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=Zm(C,$,ae,te,ie);Re.setMaterial(te,Xe);let ze=ae.index,Ze=1;if(te.wireframe===!0){if(ze=V.getWireframeAttribute(ae),ze===void 0)return;Ze=2}let at=ae.drawRange,yt=ae.attributes.position,qe=at.start*Ze,_t=(at.start+at.count)*Ze;Be!==null&&(qe=Math.max(qe,Be.start*Ze),_t=Math.min(_t,(Be.start+Be.count)*Ze)),ze!==null?(qe=Math.max(qe,0),_t=Math.min(_t,ze.count)):yt!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,yt.count));let Zt=_t-qe;if(Zt<0||Zt===1/0)return;Le.setup(ie,te,Ne,ae,ze);let Nt,Dt=ue;if(ze!==null&&(Nt=S.get(ze),Dt=De,Dt.setIndex(Nt)),ie.isMesh)te.wireframe===!0?(Re.setLineWidth(te.wireframeLinewidth*lt()),Dt.setMode(q.LINES)):Dt.setMode(q.TRIANGLES);else if(ie.isLine){let mn=te.linewidth;mn===void 0&&(mn=1),Re.setLineWidth(mn*lt()),ie.isLineSegments?Dt.setMode(q.LINES):ie.isLineLoop?Dt.setMode(q.LINE_LOOP):Dt.setMode(q.LINE_STRIP)}else ie.isPoints?Dt.setMode(q.POINTS):ie.isSprite&&Dt.setMode(q.TRIANGLES);if(ie.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let mn=ie._multiDrawStarts,Ye=ie._multiDrawCounts,wn=ie._multiDrawCount,wt=ze?S.get(ze).bytesPerElement:1,os=he.get(te).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)os.setValue(q,"_gl_DrawID",gn),Dt.render(mn[gn]/wt,Ye[gn])}else if(ie.isInstancedMesh)Dt.renderInstances(qe,Zt,ie.count);else if(ae.isInstancedBufferGeometry){let mn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ye=Math.min(ae.instanceCount,mn);Dt.renderInstances(qe,Zt,Ye)}else Dt.render(qe,Zt)};function su(C,$,ae,te){H!==null&&C.isNodeMaterial&&H.setObject(te,C),Q===!0&&de.setState(C,ae,!1),C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Lr(C,$,te),C.side=Ji,C.needsUpdate=!0,Lr(C,$,te),C.side=Yt):Lr(C,$,te)}this.compile=function(C,$,ae=null){ae===null&&(ae=C),H!==null&&H.renderStart(C,$,ae),b=ce.get(ae),b.init($),w.push(b),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),C!==ae&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),be=this.localClippingEnabled,Q=de.init(this.clippingPlanes,be),Q===!0&&de.setGlobalState(this.clippingPlanes,$),H!==null&&Ie.render(b.state.shadowsArray,ae,$);let te=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Be=ie.material;if(Be)if(Array.isArray(Be))for(let Xe=0;Xe<Be.length;Xe++){let Ne=Be[Xe];su(Ne,ae,$,ie),te.add(Ne)}else su(Be,ae,$,ie),te.add(Be)}),b=w.pop(),H!==null&&H.renderEnd(),te},this.compileAsync=function(C,$,ae=null){let te=this.compile(C,$,ae);return new Promise(ie=>{function Be(){if(te.forEach(function(Xe){let ze=he.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&te.delete(Xe)}),te.size===0){ie(C);return}setTimeout(Be,10)}$e.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Uc=null;function Ym(C){Uc&&Uc(C)}function ru(){rs.stop()}function ou(){rs.start()}let rs=new pp;rs.setAnimationLoop(Ym),typeof self!="undefined"&&rs.setContext(self),this.setAnimationLoop=function(C){Uc=C,Ae.setAnimationLoop(C),C===null?rs.stop():rs.start()},Ae.addEventListener("sessionstart",ru),Ae.addEventListener("sessionend",ou),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H!==null&&H.renderStart(C,$);let ae=Ae.enabled===!0&&Ae.isPresenting===!0,te=P!==null&&(J===null||ae)&&P.begin(A,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera($),$=Ae.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,$,J),b=ce.get(C,w.length),b.init($),b.state.textureUnits=X.getTextureUnits(),w.push(b),we.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ye.setFromArrayCamera($):ne.setFromProjectionMatrix(we,Xn,$.reversedDepth),be=this.localClippingEnabled,Q=de.init(this.clippingPlanes,be),v=ve.get(C,_.length),v.init(),_.push(v),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Xe=A.xr.getDepthSensingMesh();Xe!==null&&Fc(Xe,$,-1/0,A.sortObjects)}Fc(C,$,0,A.sortObjects),v.finish(),H!==null&&H.updateLights(b.state.lightsArray),A.sortObjects===!0&&v.sort(Ce,Ve),We=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,We&&k.addToRenderList(v,C),this.info.autoReset===!0&&this.info.reset(),Q===!0&&de.beginShadows();let ie=b.state.shadowsArray;if(Ie.render(ie,C,$),Q===!0&&de.endShadows(),(te&&P.hasRenderPass())===!1){let Xe=v.opaque,Ne=v.transmissive;if(b.setupLights(),$.isArrayCamera){let ze=$.cameras;if(Ne.length>0)for(let Ze=0,at=ze.length;Ze<at;Ze++){let yt=ze[Ze];lu(Xe,Ne,C,yt)}We&&k.render(C);for(let Ze=0,at=ze.length;Ze<at;Ze++){let yt=ze[Ze];au(v,C,yt,yt.viewport)}}else Ne.length>0&&lu(Xe,Ne,C,$),We&&k.render(C),au(v,C,$)}J!==null&&D===0&&(X.updateMultisampleRenderTarget(J),X.updateRenderTargetMipmap(J)),te&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,$),Le.resetDefaultState(),N=-1,O=null,w.pop(),w.length>0?(b=w[w.length-1],X.setTextureUnits(b.state.textureUnits),Q===!0&&de.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,H!==null&&H.renderEnd()};function Fc(C,$,ae,te){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Xe=$.isArrayCamera?ye:ne;if(!C.frustumCulled||C.intersectsFrustum(Xe)){te&&He.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let Ne=oe.update(C),ze=C.material;ze.visible&&v.push(C,Ne,ze,ae,He.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=$.isArrayCamera?ye:ne;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let Ne=oe.update(C),ze=C.material;if(te&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),He.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),He.copy(Ne.boundingSphere.center)),He.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(ze)){let Ze=Ne.groups;for(let at=0,yt=Ze.length;at<yt;at++){let qe=Ze[at],_t=ze[qe.materialIndex];_t&&_t.visible&&v.push(C,Ne,_t,ae,He.z,qe,$)}}else ze.visible&&v.push(C,Ne,ze,ae,He.z,null,$)}}}let Be=C.children;for(let Xe=0,Ne=Be.length;Xe<Ne;Xe++)Fc(Be[Xe],$,ae,te)}function au(C,$,ae,te){let{opaque:ie,transmissive:Be,transparent:Xe}=C;b.setupLightsView(ae),Q===!0&&de.setGlobalState(A.clippingPlanes,ae),te&&Re.viewport(W.copy(te)),ie.length>0&&Jo(ie,$,ae),Be.length>0&&Jo(Be,$,ae),Xe.length>0&&Jo(Xe,$,ae),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function lu(C,$,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[te.id]===void 0){let qe=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[te.id]=new Un(1,1,{generateMipmaps:!0,type:qe?ei:Pn,minFilter:Li,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Be=b.state.transmissionRenderTarget[te.id],Xe=te.viewport||W;Be.setSize(Xe.z*A.transmissionResolutionScale,Xe.w*A.transmissionResolutionScale);let Ne=A.getRenderTarget(),ze=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Be),A.getClearColor(G),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),We&&k.render(ae);let at=A.toneMapping;A.toneMapping=di;let yt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),b.setupLightsView(te),Q===!0&&de.setGlobalState(A.clippingPlanes,te),Jo(C,ae,te),X.updateMultisampleRenderTarget(Be),X.updateRenderTargetMipmap(Be),$e.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,Zt=$.length;_t<Zt;_t++){let Nt=$[_t],{object:Dt,geometry:mn,material:Ye,group:wn}=Nt;if(Ye.side===Yt&&Dt.layers.test(te.layers)){let wt=Ye.side;Ye.side=An,Ye.needsUpdate=!0,cu(Dt,ae,te,mn,Ye,wn),Ye.side=wt,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(X.updateMultisampleRenderTarget(Be),X.updateRenderTargetMipmap(Be))}A.setRenderTarget(Ne,ze,Ze),A.setClearColor(G,re),yt!==void 0&&(te.viewport=yt),A.toneMapping=at}function Jo(C,$,ae){let te=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,Be=C.length;ie<Be;ie++){let Xe=C[ie],{object:Ne,geometry:ze,group:Ze}=Xe,at=Xe.material;at.allowOverride===!0&&te!==null&&(at=te),Ne.layers.test(ae.layers)&&cu(Ne,$,ae,ze,at,Ze)}}function cu(C,$,ae,te,ie,Be){H!==null&&ie.isNodeMaterial&&H.setObject(C,ie),C.onBeforeRender(A,$,ae,te,ie,Be),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(A,$,ae,te,C,Be),ie.transparent===!0&&ie.side===Yt&&ie.forceSinglePass===!1?(ie.side=An,ie.needsUpdate=!0,A.renderBufferDirect(ae,$,te,ie,C,Be),ie.side=Ji,ie.needsUpdate=!0,A.renderBufferDirect(ae,$,te,ie,C,Be),ie.side=Yt):A.renderBufferDirect(ae,$,te,ie,C,Be),C.onAfterRender(A,$,ae,te,ie,Be)}function hu(C){let $=0;for(let ae of C)ae.texture!==null&&$++;return $}function Lr(C,$,ae){$.isScene!==!0&&($=Ke);let te=he.get(C),ie=b.state.lights,Be=b.state.shadowsArray,Xe=ie.state.version,Ne=K.getParameters(C,ie.state,Be,$,ae,b.state.lightProbeGridArray),ze=K.getProgramCacheKey(Ne),Ze=te.programs;te.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,te.fog=$.fog;let at=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;te.envMap=R.get(C.envMap||te.environment,at),te.envMapRotation=te.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",Ct),Ze=new Map,te.programs=Ze,te.programVariants=new Map);let yt=Ze.get(ze);if(yt!==void 0){if(te.currentProgram===yt&&te.lightsStateVersion===Xe)return uu(C,Ne),yt}else Ne.uniforms=K.getUniforms(C),H!==null&&C.isNodeMaterial&&H.build(C,ae,Ne),C.onBeforeCompile(Ne,A),yt=K.acquireProgram(Ne,ze),Ze.set(ze,yt),te.uniforms=Ne.uniforms;let qe=te.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(qe.clippingPlanes=de.uniform),uu(C,Ne),te.needsLights=Km(C),te.lightsStateVersion=Xe,te.needsLights&&(qe.ambientLightColor.value=ie.state.ambient,qe.lightProbe.value=ie.state.probe,qe.sunLights.value=ie.state.sun,qe.sunLightShadows.value=ie.state.sunShadow,qe.directionalLights.value=ie.state.directional,qe.directionalLightShadows.value=ie.state.directionalShadow,qe.spotLights.value=ie.state.spot,qe.spotLightShadows.value=ie.state.spotShadow,qe.rectAreaLights.value=ie.state.rectArea,qe.ltc_1.value=ie.state.rectAreaLTC1,qe.ltc_2.value=ie.state.rectAreaLTC2,qe.pointLights.value=ie.state.point,qe.pointLightShadows.value=ie.state.pointShadow,qe.hemisphereLights.value=ie.state.hemi,qe.sunShadowMatrix.value=ie.state.sunShadowMatrix,qe.sunShadowCascade.value=ie.state.sunShadowCascade,qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,qe.spotLightMatrix.value=ie.state.spotLightMatrix,qe.spotLightMap.value=ie.state.spotLightMap,qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=hu(b.state.lightProbeGridArray),te.currentProgram=yt,te.uniformsList=null,yt}function $m(C,$,ae,te,ie){let Be=he.get(C),Xe=Be.currentProgram.id+","+te+","+ie,Ne=Be.programVariants.get(Xe);return Ne===void 0?(Ne=Lr(C,$,ae),Be.programVariants.set(Xe,Ne)):(Be.currentProgram=Ne,Be.uniformsList=null,Be.outputColorSpace=te,Be.toneMapping=ie),Ne}function du(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=yr.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function uu(C,$){let ae=he.get(C);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function Zm(C,$,ae,te,ie){$.isScene!==!0&&($=Ke),X.resetTextureUnits();let Be=$.fog,Xe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?$.environment:null,Ne=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Et.workingColorSpace,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ze=R.get(te.envMap||Xe,ze),at=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,yt=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,Zt=!!ae.morphAttributes.color,Nt=di;te.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,Ye=he.get(te),wn=b.state.lights;if(Q===!0&&(be===!0||C!==O)){let Vt=C===O&&te.id===N;de.setState(te,C,Vt)}let wt=!1,os=!1;te.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==wn.state.version||ie.isBatchedMesh&&Ye.batching===!1||!ie.isBatchedMesh&&Ye.batching===!0||ie.isBatchedMesh&&Ye.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ye.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ye.instancing===!1||!ie.isInstancedMesh&&Ye.instancing===!0||ie.isSkinnedMesh&&Ye.skinning===!1||!ie.isSkinnedMesh&&Ye.skinning===!0||ie.isInstancedMesh&&Ye.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ye.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ye.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ye.instancingMorph===!1&&ie.morphTexture!==null||Ye.envMap!==Ze||te.fog===!0&&Ye.fog!==Be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==de.numPlanes||Ye.numIntersection!==de.numIntersection)||Ye.vertexAlphas!==at||Ye.vertexTangents!==yt||Ye.morphTargets!==qe||Ye.morphNormals!==_t||Ye.morphColors!==Zt||Ye.morphTargetsCount!==mn||Ye.numLightProbeGrids!==hu(b.state.lightProbeGridArray)?wt=!0:(Ye.outputColorSpace!==Ne||Ye.toneMapping!==Nt)&&(os=!0):(wt=!0,Ye.__version=te.version);let gn=Ye.currentProgram;(wt===!0||os===!0)&&(gn=os===!0?$m(te,$,ie,Ne,Nt):Lr(te,$,ie),H&&te.isNodeMaterial&&H.onUpdateProgram(te,gn,Ye));let Ko=!1,Fi=!1,as=!1,vt=gn.getUniforms(),dn=Ye.uniforms;if(Re.useProgram(gn.program)&&(Ko=!0,Fi=!0,as=!0),te.id!==N&&(N=te.id,Fi=!0),Ko||O!==C){Re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(q,"projectionMatrix",C.projectionMatrix),vt.setValue(q,"viewMatrix",C.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(q,Ge.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&vt.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&vt.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),O!==C&&(O=C,Fi=!0,as=!0)}if(Ye.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(q,"sunShadowMap",wn.state.sunShadowMap,X),wn.state.directionalShadowMap.length>0&&vt.setValue(q,"directionalShadowMap",wn.state.directionalShadowMap,X),wn.state.spotShadowMap.length>0&&vt.setValue(q,"spotShadowMap",wn.state.spotShadowMap,X),wn.state.pointShadowMap.length>0&&vt.setValue(q,"pointShadowMap",wn.state.pointShadowMap,X)),ie.isSkinnedMesh){vt.setOptional(q,ie,"bindMatrix"),vt.setOptional(q,ie,"bindMatrixInverse");let Vt=ie.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(q,"boneTexture",Vt.boneTexture,X))}ie.isBatchedMesh&&(vt.setOptional(q,ie,"batchingTexture"),vt.setValue(q,"batchingTexture",ie._matricesTexture,X),vt.setOptional(q,ie,"batchingIdTexture"),vt.setValue(q,"batchingIdTexture",ie._indirectTexture,X),vt.setOptional(q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&vt.setValue(q,"batchingColorTexture",ie._colorsTexture,X));let qn=ae.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&xe.update(ie,ae,gn),(Fi||Ye.receiveShadow!==ie.receiveShadow)&&(Ye.receiveShadow=ie.receiveShadow,vt.setValue(q,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&$.environment!==null&&(dn.envMapIntensity.value=$.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=oM()),Fi){if(vt.setValue(q,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&Jm(dn,as),Be&&te.fog===!0&&ge.refreshFogUniforms(dn,Be),ge.refreshMaterialUniforms(dn,te,fe,me,b.state.transmissionRenderTarget[C.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Vt=x,on=0;for(let _i of b.state.lightProbeGridArray)_i.texture!==null&&(Vt.textures[on]=_i.texture,Vt.min[on]=_i.boundingBox.min,Vt.max[on]=_i.boundingBox.max,Vt.resolution[on]=_i.resolution,on++);for(let _i in Vt)Vt[_i].length=on;dn.probesSH.value=Vt.textures,dn.probesMin.value=Vt.min,dn.probesMax.value=Vt.max,dn.probesResolution.value=Vt.resolution}yr.upload(q,du(Ye),dn,X)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(yr.upload(q,du(Ye),dn,X),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&vt.setValue(q,"center",ie.center),vt.setValue(q,"modelViewMatrix",ie.modelViewMatrix),vt.setValue(q,"normalMatrix",ie.normalMatrix),vt.setValue(q,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Vt=te.uniformsGroups;for(let on=0,_i=Vt.length;on<_i;on++){let pu=Vt[on];je.update(pu,gn),je.bind(pu,gn)}}return gn}function Jm(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Km(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,$,ae){let te=he.get(C);te.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),he.get(C.texture).__webglTexture=$,he.get(C.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let ae=he.get(C);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ae=0){J=C,Y=$,D=ae;let te=null,ie=!1,Be=!1;if(C){let Ne=he.get(C);if(Ne.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(q.FRAMEBUFFER,Ne.__webglFramebuffer),W.copy(C.viewport),Z.copy(C.scissor),se=C.scissorTest,Re.viewport(W),Re.scissor(Z),Re.setScissorTest(se),N=-1;return}else if(Ne.__webglFramebuffer===void 0)X.setupRenderTarget(C);else if(Ne.__hasExternalTextures)X.rebindTextures(C,he.get(C.texture).__webglTexture,he.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&he.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(C)}}let ze=C.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Be=!0);let Ze=he.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[$])?te=Ze[$][ae]:te=Ze[$],ie=!0):C.samples>0&&X.useMultisampledRTT(C)===!1?te=he.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?te=Ze[ae]:te=Ze,W.copy(C.viewport),Z.copy(C.scissor),se=C.scissorTest}else W.copy(_e).multiplyScalar(fe).floor(),Z.copy(Ee).multiplyScalar(fe).floor(),se=Se;if(ae!==0&&(te=z),Re.bindFramebuffer(q.FRAMEBUFFER,te)&&Re.drawBuffers(C,te),Re.viewport(W),Re.scissor(Z),Re.setScissorTest(se),ie){let Ne=he.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ne.__webglTexture,ae)}else if(Be){let Ne=$;for(let ze=0;ze<C.textures.length;ze++){let Ze=he.get(C.textures[ze]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ze,Ze.__webglTexture,ae,Ne)}}else if(C!==null&&ae!==0){let Ne=he.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ne.__webglTexture,ae)}N=-1};function fu(C){let $=he.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=xt.textureFormatReadable(C.format),$.__typeReadable=xt.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ae,te,ie,Be,Xe,Ne=0){if(!(C&&C.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze){Re.bindFramebuffer(q.FRAMEBUFFER,ze);try{let Ze=C.textures[Ne],at=Ze.format,yt=Ze.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let qe=fu(Ze);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-te&&ae>=0&&ae<=C.height-ie&&q.readPixels($,ae,te,ie,Pe.convert(at),Pe.convert(yt),Be)}finally{let Ze=J!==null?he.get(J).__webglFramebuffer:null;Re.bindFramebuffer(q.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,$,ae,te,ie,Be,Xe,Ne=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=he.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze)if($>=0&&$<=C.width-te&&ae>=0&&ae<=C.height-ie){Re.bindFramebuffer(q.FRAMEBUFFER,ze);let Ze=C.textures[Ne],at=Ze.format,yt=Ze.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ne);let qe=fu(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.bufferData(q.PIXEL_PACK_BUFFER,Be.byteLength,q.STREAM_READ),q.readPixels($,ae,te,ie,Pe.convert(at),Pe.convert(yt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Zt=J!==null?he.get(J).__webglFramebuffer:null;Re.bindFramebuffer(q.FRAMEBUFFER,Zt);let Nt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Nf(q,Nt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Be),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(_t),q.deleteSync(Nt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ae=0){let te=Math.pow(2,-ae),ie=Math.floor(C.image.width*te),Be=Math.floor(C.image.height*te),Xe=$!==null?$.x:0,Ne=$!==null?$.y:0;X.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Xe,Ne,ie,Be),Re.unbindTexture()},this.copyTextureToTexture=function(C,$,ae=null,te=null,ie=0,Be=0){let Xe,Ne,ze,Ze,at,yt,qe,_t,Zt,Nt=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(ae!==null)Xe=ae.max.x-ae.min.x,Ne=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,Ze=ae.min.x,at=ae.min.y,yt=ae.isBox3?ae.min.z:0;else{let vt=Math.pow(2,-ie);Xe=Math.floor(Nt.width*vt),Ne=Math.floor(Nt.height*vt),C.isDataArrayTexture?ze=Nt.depth:C.isData3DTexture?ze=Math.floor(Nt.depth*vt):ze=1,Ze=0,at=0,yt=0}te!==null?(qe=te.x,_t=te.y,Zt=te.z):(qe=0,_t=0,Zt=0);let Dt=Pe.convert($.format),mn=Pe.convert($.type),Ye;$.isData3DTexture?(X.setTexture3D($,0),Ye=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(X.setTexture2DArray($,0),Ye=q.TEXTURE_2D_ARRAY):(X.setTexture2D($,0),Ye=q.TEXTURE_2D),Re.activeTexture(q.TEXTURE0),Re.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),Re.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Re.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let wn=Re.getParameter(q.UNPACK_ROW_LENGTH),wt=Re.getParameter(q.UNPACK_IMAGE_HEIGHT),os=Re.getParameter(q.UNPACK_SKIP_PIXELS),gn=Re.getParameter(q.UNPACK_SKIP_ROWS),Ko=Re.getParameter(q.UNPACK_SKIP_IMAGES);Re.pixelStorei(q.UNPACK_ROW_LENGTH,Nt.width),Re.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt.height),Re.pixelStorei(q.UNPACK_SKIP_PIXELS,Ze),Re.pixelStorei(q.UNPACK_SKIP_ROWS,at),Re.pixelStorei(q.UNPACK_SKIP_IMAGES,yt);let Fi=C.isDataArrayTexture||C.isData3DTexture,as=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let vt=he.get(C),dn=he.get($),qn=he.get(vt.__renderTarget),Vt=he.get(dn.__renderTarget);Re.bindFramebuffer(q.READ_FRAMEBUFFER,qn.__webglFramebuffer),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let on=0;on<ze;on++)Fi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,he.get(C).__webglTexture,ie,yt+on),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,he.get($).__webglTexture,Be,Zt+on)),q.blitFramebuffer(Ze,at,Ze+Xe,at+Ne,qe,_t,qe+Xe,_t+Ne,q.DEPTH_BUFFER_BIT,q.NEAREST);Re.bindFramebuffer(q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||he.has(C)){let vt=he.get(C),dn=he.get($);Re.bindFramebuffer(q.READ_FRAMEBUFFER,I),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,B);for(let qn=0;qn<ze;qn++)Fi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,vt.__webglTexture,ie,yt+qn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,vt.__webglTexture,ie),as?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,dn.__webglTexture,Be,Zt+qn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,dn.__webglTexture,Be),ie!==0?q.blitFramebuffer(Ze,at,Ze+Xe,at+Ne,qe,_t,qe+Xe,_t+Ne,q.COLOR_BUFFER_BIT,q.NEAREST):as?q.copyTexSubImage3D(Ye,Be,qe,_t,Zt+qn,Ze,at,Xe,Ne):q.copyTexSubImage2D(Ye,Be,qe,_t,Ze,at,Xe,Ne);Re.bindFramebuffer(q.READ_FRAMEBUFFER,null),Re.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else as?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Ye,Be,qe,_t,Zt,Xe,Ne,ze,Dt,mn,Nt.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Be,qe,_t,Zt,Xe,Ne,ze,Dt,Nt.data):q.texSubImage3D(Ye,Be,qe,_t,Zt,Xe,Ne,ze,Dt,mn,Nt):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Be,qe,_t,Xe,Ne,Dt,mn,Nt.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Be,qe,_t,Nt.width,Nt.height,Dt,Nt.data):q.texSubImage2D(q.TEXTURE_2D,Be,qe,_t,Xe,Ne,Dt,mn,Nt);Re.pixelStorei(q.UNPACK_ROW_LENGTH,wn),Re.pixelStorei(q.UNPACK_IMAGE_HEIGHT,wt),Re.pixelStorei(q.UNPACK_SKIP_PIXELS,os),Re.pixelStorei(q.UNPACK_SKIP_ROWS,gn),Re.pixelStorei(q.UNPACK_SKIP_IMAGES,Ko),Be===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&q.generateMipmap(Ye),Re.unbindTexture()},this.initRenderTarget=function(C){he.get(C).__webglFramebuffer===void 0&&X.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?X.setTextureCube(C,0):C.isData3DTexture?X.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?X.setTexture2DArray(C,0):X.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){Y=0,D=0,J=null,Re.reset(),Le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function lM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rp),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Md)}function uM(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fM(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Md),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rp))}function pM(i){this.enabled!==!1&&this._handleKeyDown(i)}function mM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Md)}function gM(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function xM(i){this.enabled!==!1&&i.preventDefault()}function yM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _M(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Sp,Md,Rp,cc,Tp,aM,nn,In,St,Ed,hc,Ap=Oi(()=>{Fo();Sp={type:"change"},Md={type:"start"},Rp={type:"end"},cc=new Pi,Tp=new Nn,aM=Math.cos(70*Kh.DEG2RAD),nn=new F,In=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ed=1e-6,hc=class extends bo{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Bn,this._lastTargetPosition=new F,this._quat=new Bn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fr,this._sphericalDelta=new fr,this._scale=1,this._panOffset=new F,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new F,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cM.bind(this),this._onPointerDown=lM.bind(this),this._onPointerUp=hM.bind(this),this._onContextMenu=xM.bind(this),this._onMouseWheel=fM.bind(this),this._onKeyDown=pM.bind(this),this._onTouchStart=mM.bind(this),this._onTouchMove=gM.bind(this),this._onMouseDown=dM.bind(this),this._onMouseMove=uM.bind(this),this._interceptControlDown=yM.bind(this),this._interceptControlUp=_M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sp),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=nn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(cc.origin.copy(this.object.position),cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cc.direction))<aM?this.object.lookAt(this.target):(Tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),cc.intersectPlane(Tp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ed||this._lastTargetPosition.distanceToSquared(this.target)>Ed?(this.dispatchEvent(Sp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Pt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function EM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function Oo(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Ht.has(n))return Ht.get(n);let s=256,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),o.fillStyle=e,o.fillRect(0,0,s,r);for(let u=0;u<480;u++){let g=u*73%s,y=u*137%r;o.fillStyle=u%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",o.fillRect(g,y,3,2)}if(o.fillStyle="rgba(72, 68, 62, 0.28)",o.fillRect(0,r-22,s,22),i==="bungalow_plain"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let u=12;u<r-22;u+=14)o.beginPath(),o.moveTo(0,u),o.lineTo(s,u),o.stroke()}else if(i==="bungalow_unit_front"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let v=12;v<r-22;v+=14)o.beginPath(),o.moveTo(0,v),o.lineTo(s,v),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.16)",o.fillRect(0,0,5,r-22),o.fillRect(s-5,0,5,r-22);let u=28,g=r-144,y=56,p=122;o.fillStyle="#3f634f",o.fillRect(u,g,y,p),o.strokeStyle="#e9e1d2",o.lineWidth=3,o.strokeRect(u,g,y,p),o.fillStyle="#3a505c",o.fillRect(u+5,g+5,y-10,22),o.strokeStyle="#e9e1d2",o.lineWidth=1.5,o.beginPath(),o.moveTo(u+y/2,g+5),o.lineTo(u+y/2,g+27),o.stroke();let m=104,M=r-142,E=124,x=74;o.fillStyle="#3c525f",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(m,M,E,x),o.fillStyle="#cfc5b4",o.fillRect(m-4,M+x+1,E+8,7),o.lineWidth=2,o.beginPath(),o.moveTo(m+E/3,M),o.lineTo(m+E/3,M+x),o.moveTo(m+E*2/3,M),o.lineTo(m+E*2/3,M+x),o.moveTo(m,M+x*.32),o.lineTo(m+E,M+x*.32),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(m+4,M+4,E-8,x-8),c.fillRect(u+6,g+6,y-12,20)}else if(i==="bungalow_unit_back"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let m=12;m<r-22;m+=14)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.14)",o.fillRect(0,0,4,r-22),o.fillRect(s-4,0,4,r-22);let u=78,g=r-146,y=100,p=64;o.fillStyle="#3c525f",o.fillRect(u,g,y,p),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(u,g,y,p),o.fillStyle="#cfc5b4",o.fillRect(u-4,g+p+1,y+8,6),o.lineWidth=2,o.beginPath(),o.moveTo(u+y/2,g),o.lineTo(u+y/2,g+p),o.moveTo(u,g+p*.36),o.lineTo(u+y,g+p*.36),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(u+4,g+4,y-8,p-8)}else if(i==="bungalow"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let y=12;y<r-22;y+=14)o.beginPath(),o.moveTo(0,y),o.lineTo(s,y),o.stroke();let u=4,g=s/u;for(let y=0;y<u;y++){let p=y*g;if(y===1)o.fillStyle="#4e6c5a",o.fillRect(p+14,r-108,34,86),o.strokeStyle="#33483b",o.lineWidth=2,o.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,x=48;o.fillStyle="#3e5460",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=3,o.strokeRect(m,M,E,x),o.lineWidth=1.5,o.beginPath(),o.moveTo(m+E/2,M),o.lineTo(m+E/2,M+x),o.moveTo(m,M+x*.45),o.lineTo(m+E,M+x*.45),o.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,x-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let m=8;m<r-22;m+=10)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke()}let u=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/u,p=s/g;for(let m=0;m<u;m++){let M=10+m*y;o.fillStyle="rgba(80, 75, 65, 0.14)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=E*p,v=E===1,b=Math.round(p*.54),_=x+(p-b)/2,w=M+6,P=y*.58;o.fillStyle="#435c69",o.fillRect(_,w,b,P),o.strokeStyle="#efe9dc",o.lineWidth=2.2,o.strokeRect(_,w,b,P),o.beginPath(),o.moveTo(_+b/2,w),o.lineTo(_+b/2,w+P),o.stroke(),v&&(o.fillStyle=EM(e,-18),o.fillRect(_-4,w+P*.55,b+8,y*.34),o.strokeStyle="rgba(50,55,52,0.35)",o.lineWidth=1.5,o.strokeRect(_-4,w+P*.55,b+8,y*.34));let A=(m*17+E*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(_+2,w+2,b-4,v?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;o.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",o.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;o.fillStyle="rgba(70, 68, 62, 0.16)",o.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,x=82;o.fillStyle="#3d5159",o.fillRect(m,M,E,x),o.strokeStyle="#cdd6d6",o.lineWidth=1.5,o.strokeRect(m,M,E,x);for(let v=1;v<3;v++)o.beginPath(),o.moveTo(m+E*v/3,M),o.lineTo(m+E*v/3,M+x),o.stroke();for(let v=1;v<4;v++)o.beginPath(),o.moveTo(m,M+x*v/4),o.lineTo(m+E,M+x*v/4),o.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,x-4)),(y===2||y===3)&&(o.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",o.fillRect(p+6,r-96,g-8,96),o.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",o.lineWidth=2,o.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){o.fillStyle="#8b3e36",o.fillRect(0,r-28,s,28),o.fillStyle="#c83b2c",o.fillRect(0,0,s,10);let u=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/u,p=s/g;for(let m=0;m<u;m++){let M=14+m*y;for(let E=0;E<g;E++){let x=E*p+6,v=M+10,b=p-12,_=y*.64;o.fillStyle="#475c66",o.fillRect(x,v,b,_),o.strokeStyle="#8e322b",o.lineWidth=2.5,o.strokeRect(x,v,b,_),o.lineWidth=1.4,o.beginPath(),o.moveTo(x+b/2,v),o.lineTo(x+b/2,v+_),o.moveTo(x,v+_*.36),o.lineTo(x+b,v+_*.36),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(x+2,v+2,b-4,_-4))}}}else{let u=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/u,p=s/g;o.fillStyle=i==="school"?"#b8533b":"#6b7576",o.fillRect(0,0,s,12);for(let m=0;m<u;m++){let M=16+m*y;o.fillStyle="rgba(80, 75, 65, 0.12)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=Math.round(p*.52),v=E*p+(p-x)/2,b=M+6,_=y*.64;o.fillStyle="#3f5a69",o.fillRect(v,b,x,_),o.strokeStyle="#f5f0e6",o.lineWidth=2.4,o.strokeRect(v,b,x,_),o.lineWidth=1.6,o.beginPath(),o.moveTo(v+x/2,b),o.lineTo(v+x/2,b+_),o.moveTo(v,b+_*.35),o.lineTo(v+x,b+_*.35),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(v+2,b+2,x-4,_-4))}}}let h=new Rt(a);h.wrapS=li,h.wrapT=Cn,h.colorSpace=ut,h.anisotropy=4;let f=new Rt(l);f.wrapS=li,f.wrapT=Cn;let d={map:h,emissiveMap:f};return Ht.set(n,d),d}function vd(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Ht.has(t))return Ht.get(t);let n=(m,M)=>{let E=Pt(m,M),x=E.getContext("2d");x.fillStyle=i,x.fillRect(0,0,m,M),x.strokeStyle="rgba(92, 50, 38, 0.22)",x.lineWidth=1;for(let v=12;v<M-18;v+=12)x.beginPath(),x.moveTo(0,v),x.lineTo(m,v),x.stroke();return x.fillStyle="#e8e0cf",x.fillRect(0,0,m,10),x.fillStyle="rgba(72, 68, 62, 0.34)",x.fillRect(0,M-18,m,18),{c:E,ctx:x}},s=(m,M,E,x,v,b)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,x+b,v+8,6),m.fillStyle="#38515e",m.fillRect(E,x,v,b),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,x,v,b),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+v/2,x),m.lineTo(E+v/2,x+b),m.moveTo(E,x+b*.36),m.lineTo(E+v,x+b*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,x+3,v-6,b-6))},r=(m,M,E,x,v,b)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,x-4,v+8,b+4),m.fillStyle="#3f6350",m.fillRect(E,x,v,b),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,x,v,b),m.fillStyle="#3a5360",m.fillRect(E+8,x+8,v-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,x+8,v-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,x+9,v-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+v-10,x+b*.54,5,9)},a=256,o=144,{c:l,ctx:c}=n(a,o),h=Pt(a,o),f=h.getContext("2d");f.fillStyle="#000000",f.fillRect(0,0,a,o),e==="one_door_one_window"?(r(c,f,34,34,62,o-18-34),s(c,f,134,40,84,58)):(s(c,f,22,42,54,52),s(c,f,a-22-54,42,54,52),r(c,f,104,38,48,o-18-38));let{c:d}=n(a,o),u=new Rt(l);u.colorSpace=ut;let g=new Rt(h);g.colorSpace=ut;let y=new Rt(d);y.colorSpace=ut;let p={frontMap:u,frontEmissive:g,sideMap:y};return Ht.set(t,p),p}function Cp(i="#a54f40"){let e=`exact_school|${i}`;if(Ht.has(e))return Ht.get(e);let t=(D,J,N)=>{D.fillStyle=i,D.fillRect(0,0,J,N);let O=8,W=18;D.strokeStyle="rgba(235, 224, 206, 0.24)",D.lineWidth=1;for(let Z=0;Z<N;Z+=O){D.beginPath(),D.moveTo(0,Z),D.lineTo(J,Z),D.stroke();let se=Z/O%2*(W/2);for(let G=se;G<J;G+=W)(G*13+Z*7)%11===0?(D.fillStyle="rgba(70, 26, 18, 0.14)",D.fillRect(G+1,Z+1,W-2,O-2)):(G*17+Z*5)%13===0&&(D.fillStyle="rgba(215, 130, 102, 0.12)",D.fillRect(G+1,Z+1,W-2,O-2)),D.beginPath(),D.moveTo(G,Z),D.lineTo(G,Z+O),D.stroke()}D.fillStyle="rgba(55, 20, 16, 0.28)",D.fillRect(0,0,J,10),D.fillStyle="rgba(82, 34, 28, 0.36)",D.fillRect(0,N-16,J,16)},n=(D,J,N,O,W,Z,se=!0)=>{D.fillStyle="#d6cfc2",D.fillRect(N-2,O+Z,W+4,4),D.fillStyle="#384c57",D.fillRect(N,O,W,Z),D.strokeStyle="#7c251d",D.lineWidth=2.6,D.strokeRect(N,O,W,Z),D.strokeStyle="#923026",D.lineWidth=1.4;for(let G=1;G<3;G++)D.beginPath(),D.moveTo(N+W*G/3,O),D.lineTo(N+W*G/3,O+Z),D.stroke();for(let G=1;G<4;G++)D.beginPath(),D.moveTo(N,O+Z*G/4),D.lineTo(N+W,O+Z*G/4),D.stroke();se&&J&&(J.fillStyle="#ffd985",J.fillRect(N+3,O+3,W-6,Z-6))},s=1024,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(o,s,r);let h=24,d=(s-h*2)/16,u=d*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(D=>{let J=h+D*d-5;o.fillStyle="rgba(220, 198, 178, 0.32)",o.fillRect(J,10,10,r-26),o.strokeStyle="rgba(72, 28, 20, 0.25)",o.lineWidth=1,o.strokeRect(J,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},x={11:"严",12:"肃",13:"活",14:"泼"};for(let D=0;D<16;D++){let J=h+(D+.5)*d,N=J-u/2;if(n(o,c,N,p,u,g,D%3!==1),D===7){let W=d*1.66,Z=104,se=h+7*d+(d*2-W)/2,G=r-Z-4;o.fillStyle="#2d3538",o.fillRect(se,G,W,Z),o.strokeStyle="#6d2b22",o.lineWidth=3,o.strokeRect(se,G,W,Z),o.strokeStyle="#8b999e",o.lineWidth=2,o.beginPath(),o.moveTo(se+W/2,G),o.lineTo(se+W/2,G+Z),o.moveTo(se,G+28),o.lineTo(se+W,G+28),o.stroke(),c.fillStyle="#ffe5a3",c.fillRect(se+8,G+8,W-16,Z-18)}else D!==8&&n(o,c,N,m,u,y,D%2===0);let O=E[D]||x[D]||null;if(O){let se=J-21,G=100;o.fillStyle="#f8f4ea",o.fillRect(se,G,42,42),o.strokeStyle="rgba(130, 118, 102, 0.65)",o.lineWidth=1.6,o.strokeRect(se,G,42,42),o.fillStyle="#c82b23",o.font='bold 30px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(O,J,G+42/2+1)}}let v=Pt(s,r),b=v.getContext("2d");t(b,s,r);for(let D=0;D<16;D++){let N=h+(D+.5)*d-u/2;n(b,null,N,p,u,g,!1),n(b,null,N,m,u,y,!1)}let _=Pt(256,256),w=_.getContext("2d"),P=Pt(256,256),A=P.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(w,256,256),n(w,A,96,24,64,72,!0),n(w,A,96,148,64,76,!0);let L=Pt(512,256),H=L.getContext("2d"),z=Pt(512,256),I=z.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(H,512,256);for(let D=0;D<5;D++){let J=32+D*94;if(n(H,I,J,24,54,72,D%2===0),D===2){let N=J-6,O=66,W=104,Z=256-W-4;H.fillStyle="#ebe4d6",H.fillRect(N-5,Z-5,O+10,W+5),H.fillStyle="#335947",H.fillRect(N,Z,O,W),H.strokeStyle="#1f362b",H.lineWidth=3,H.strokeRect(N,Z,O,W),H.fillStyle="#2d434e",H.fillRect(N+5,Z+5,O-10,20),H.fillRect(N+6,Z+30,O/2-9,40),H.fillRect(N+O/2+3,Z+30,O/2-9,40),H.strokeStyle="#ece5d6",H.lineWidth=1.8,H.strokeRect(N+5,Z+5,O-10,20),H.strokeRect(N+6,Z+30,O/2-9,40),H.strokeRect(N+O/2+3,Z+30,O/2-9,40),H.strokeStyle="#1c2f26",H.lineWidth=2.4,H.beginPath(),H.moveTo(N+O/2,Z+27),H.lineTo(N+O/2,Z+W),H.stroke(),H.fillStyle="#e6d8b5",H.fillRect(N+O/2-7,Z+64,4,12),H.fillRect(N+O/2+3,Z+64,4,12),I.fillStyle="#ffd984",I.fillRect(N+6,Z+6,O-12,18),I.fillRect(N+7,Z+31,O/2-11,38),I.fillRect(N+O/2+4,Z+31,O/2-11,38)}else n(H,I,J,148,54,76,D%2===1)}let B=(D,J=!0)=>{let N=new Rt(D);return J&&(N.colorSpace=ut),N.anisotropy=4,N},Y={mainFront:B(a,!0),mainEmissive:B(l,!1),mainBack:B(v,!0),wingFront:B(_,!0),wingFrontEmissive:B(P,!1),wingWest:B(L,!0),wingWestEmissive:B(z,!1)};return Ht.set(e,Y),Y}function Pp(){if(Ht.has("red_brick_fence"))return Ht.get("red_brick_fence");let i=256,e=128,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let o=12;o<e-14;o+=s){n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();let l=Math.floor(o/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let f=(l*17+Math.abs(h)*13)%11;f<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,o+1,r-2,s-2)):f>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,o+1,r-2,s-2)),n.beginPath(),n.moveTo(h,o),n.lineTo(h,o+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new Rt(t);return a.wrapS=li,a.wrapT=Cn,a.colorSpace=ut,a.anisotropy=4,Ht.set("red_brick_fence",a),a}function Ip(i="#a6493b"){let e=`auditorium|${i}`;if(Ht.has(e))return Ht.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let x=0;x<m;x+=M){y.beginPath(),y.moveTo(0,x),y.lineTo(p,x),y.stroke();let v=x/M%2*(E/2);for(let b=v;b<p;b+=E)(b*11+x*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(b+1,x+1,E-2,M-2)),y.beginPath(),y.moveTo(b,x),y.lineTo(b,x+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=Pt(512,256),s=n.getContext("2d"),r=Pt(512,256),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let o=6,l=512/o;for(let y=0;y<o;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,x=136,v=E/2,b=_=>{_.beginPath(),_.arc(m+v,M+v,v,Math.PI,0,!1),_.lineTo(m+E,M+x),_.lineTo(m,M+x),_.closePath()};s.fillStyle="#32444f",b(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+v,M),s.lineTo(m+v,M+x);for(let _=1;_<=3;_++)s.moveTo(m,M+v+(x-v)*_/4),s.lineTo(m+E,M+v+(x-v)*_/4);s.stroke(),a.fillStyle="#ffd57a",b(a),a.fill()}let c=Pt(512,256),h=c.getContext("2d"),f=Pt(512,256),d=f.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),d.fillStyle="#ffe194",d.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),d.fillStyle="#ffd67d",d.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),d.fillStyle="#ffd57a",d.fillRect(y+15,49,48,64)});let u=(y,p=!0)=>{let m=new Rt(y);return p&&(m.colorSpace=ut),m.anisotropy=4,m},g={sideMap:u(n,!0),sideEmissive:u(r,!1),frontMap:u(c,!0),frontEmissive:u(f,!1)};return Ht.set(e,g),g}function Lp(){if(Ht.has("red_brick_tower"))return Ht.get("red_brick_tower");let i=256,e=256,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let f=h-r;f<i;f+=r){let d=(c*19+Math.abs(f)*13)%13;d<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(f+1,l+1,r-2,s-2)):d>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(f+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(f,l),n.lineTo(f,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let o=new Rt(t);return o.wrapS=li,o.wrapT=li,o.colorSpace=ut,o.anisotropy=4,Ht.set("red_brick_tower",o),o}function Dp(i="#c9866b"){let e=`old_shop|${i}`;if(Ht.has(e))return Ht.get(e);let t=512,n=256,s=Pt(t,n),r=s.getContext("2d"),a=Pt(t,n),o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let u=12;u<n;u+=10)r.beginPath(),r.moveTo(0,u),r.lineTo(t,u),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let u=0;u<l;u++){let g=u*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),u===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),o.fillStyle="#ffe091",o.fillRect(y+7,p+10,m/2-11,M*.52),o.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),o.fillStyle="#ffd982",o.fillRect(y+3,p+3,m-6,M-6)}}let h=new Rt(s);h.colorSpace=ut,h.anisotropy=4;let f=new Rt(a),d={map:h,emissiveMap:f};return Ht.set(e,d),d}function Hp(){let i=Pt(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let o=new Rt(i);return o.colorSpace=ut,o.anisotropy=4,o}function Np(){let t=Pt(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let o=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(o,l,4,3)}let s=(a,o,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,o,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,o,l,c);let h=a+l/2,f=o+c/2;n.beginPath(),n.moveTo(a,f),n.lineTo(a+l,f),n.stroke(),n.beginPath(),n.arc(h,f,30,0,Math.PI*2),n.stroke();let d=74,u=92;n.strokeRect(h-d/2,o,d,u),n.beginPath(),n.arc(h,o+u,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,o+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-d/2,o+c-u,d,u),n.beginPath(),n.arc(h,o+c-u,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,o+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Rt(t);return r.colorSpace=ut,r.anisotropy=4,r}function Bp(){let i=Pt(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Rt(i);return t.colorSpace=ut,t}function Es(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(Er.has(n))return Er.get(n);let s=Pt(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let a=new Rt(s);return a.colorSpace=ut,Er.set(n,a),a}function MM(i="2004 记忆档案",e="2004.08"){let t=Pt(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let a=40+r*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Up(i,e,t,n){let s=Pt(512,360),r=s.getContext("2d"),a=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,x=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(x=h.width/p,M=(h.height-x)/2),r.drawImage(h,m,M,E,x,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},o=new Rt(s);o.colorSpace=ut;let l=i||MM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),o.needsUpdate=!0,n&&n(o)},c.src=l,o}function Fp(i="main"){let e=`shaolin_poster|${i}`;if(Ht.has(e))return Ht.get(e);let t=384,n=272,s=Pt(t,n),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),r.fillStyle=a,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let o=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(o,162,108,64),r.beginPath(),r.moveTo(o-18,164),r.lineTo(o+54,132),r.lineTo(o+126,164),r.closePath(),r.fill(),r.fillRect(o+96,112,18,105),r.beginPath(),r.moveTo(o+90,114),r.lineTo(o+105,92),r.lineTo(o+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Rt(s);return h.colorSpace=ut,h.anisotropy=4,Ht.set(e,h),h}function Op(){let i="auditorium_ticket_window";if(Ht.has(i))return Ht.get(i);let e=256,t=192,n=Pt(e,t),s=n.getContext("2d"),r=Pt(e,t),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let o=18,l=18,c=e-36,h=t-36,f=s.createLinearGradient(0,l,0,l+h);f.addColorStop(0,"#5a6a68"),f.addColorStop(1,"#364446"),s.fillStyle=f,s.fillRect(o,l,c,h),a.fillStyle="#ffd982",a.fillRect(o+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(o,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=o+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(o,l+h-42),s.lineTo(o+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let d=new Rt(n);d.colorSpace=ut;let u=new Rt(r);u.colorSpace=ut;let g={map:d,emissiveMap:u};return Ht.set(i,g),g}function kp(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(Er.has(n))return Er.get(n);let s=128,r=560,a=Pt(s,r),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s,r),o.strokeStyle="#9c2c22",o.lineWidth=6,o.strokeRect(5,5,s-10,r-10),o.strokeStyle="#d4c8b4",o.lineWidth=2,o.strokeRect(12,12,s-24,r-24),o.fillStyle="#756f66",[22,r-22].forEach(y=>{o.beginPath(),o.arc(s/2,y,4.5,0,Math.PI*2),o.fill()});let l=Array.from(i),c=36,d=(r-c-36)/Math.max(1,l.length),u=Math.min(44,Math.floor(d*.86));o.fillStyle=t,o.font=`bold ${u}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,o.textAlign="center",o.textBaseline="middle",l.forEach((y,p)=>{o.fillText(y,s/2,c+d*(p+.5))});let g=new Rt(a);return g.colorSpace=ut,g.anisotropy=4,Er.set(n,g),g}var Ht,Er,bd=Oi(()=>{Fo();Ht=new Map,Er=new Map});function wd(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,o=0;for(let c=0;c<e;c++){let{x:h,y:f,z:d,w:u,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=a;for(let E=0;E<4;E++){let x=a*3;t[x]=h+m.c[E][0]*u,t[x+1]=f+m.c[E][1]*g,t[x+2]=d+m.c[E][2]*y,n[x]=m.n[0],n[x+1]=m.n[1],n[x+2]=m.n[2],a++}s[o++]=M,s[o++]=M+1,s[o++]=M+2,s[o++]=M,s[o++]=M+2,s[o++]=M+3}}let l=new Xt;return l.setAttribute("position",new ln(t,3)),l.setAttribute("normal",new ln(n,3)),l.setIndex(new ln(s,1)),l}function Je(i){let e=new to(i.geometry,28),t=new or(e,vM);return i.add(t),t}function Fe(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function dc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function zp(i,e,t){let n=new Ue;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=Fe(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let a=i.w,o=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",b=vd(i.wallColor||"#c98468",x),_=new U({map:b.frontMap,emissive:new Qe(16763248),emissiveMap:b.frontEmissive,emissiveIntensity:0}),w=new U({map:b.sideMap}),P=new U({color:i.roofColor||"#8d5b49"}),A=new U({color:15130576});t.litMaterials.push(_);let L=new T(new j(a,l,o),[w,w,P,w,_,w]);L.position.y=l/2,L.castShadow=!0,L.receiveShadow=!0,Je(L),n.add(L);let H=new T(new j(a+.5,.42,o+.5),P);H.position.y=l+.21,H.castShadow=!0,Je(H),n.add(H);let z=v?-a*.24:0,I=v?Math.min(1.65,a*.42):Math.min(2.6,a*.36),B=new T(new j(I,.16,.95),A);B.position.set(z,Math.min(2.65,l*.76),o/2+.47),B.castShadow=!0,Je(B),n.add(B);let Y=new T(new j(I-.1,.22,.8),A);if(Y.position.set(z,.11,o/2+.4),Y.receiveShadow=!0,n.add(Y),i.signText){let J=Es(i.signText,"#355c4a","#faf3e1"),N=new T(new Lt(Math.min(2.8,a*.68),.56),new Ft({map:J,side:Yt}));N.position.set(0,l+.18,o/2+.3),n.add(N)}let D=new T(new j(a-.2,.24,o-.2),new U({color:16054267}));return D.position.y=l+.46,D.visible=!1,n.add(D),t.snowMeshes.push(D),n}if(c==="old_shop"){let x=Dp(i.wallColor||"#c9866b"),v=new U({map:x.map,emissive:new Qe(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),b=new U({color:i.wallColor||"#c9866b"}),_=new U({color:i.roofColor||"#8d5b49"}),w=new U({color:"#e6ded0"});t.litMaterials.push(v);let P=new T(new j(a,l,o),[b,b,_,b,v,b]);P.position.y=l/2,P.castShadow=!0,P.receiveShadow=!0,Je(P),n.add(P);let A=new T(new j(a+.4,.9,.45),w);A.position.set(0,l+.45,o/2-.15),Je(A),n.add(A);let L=Math.min(2,o*.26),H=new En;H.moveTo(-o/2-.3,0),H.lineTo(0,L),H.lineTo(o/2+.3,0),H.closePath();let z=new On(H,{depth:a+.5,bevelEnabled:!1});z.translate(0,0,-(a+.5)/2),z.rotateY(Math.PI/2);let I=new T(z,_);I.position.y=l,I.castShadow=!0,Je(I),n.add(I);let B=new T(new j(a-1.2,.22,1.5),new U({color:"#b44332"}));B.position.set(0,3.65,o/2+.72),B.rotation.x=.16,B.castShadow=!0,n.add(B);let Y=new T(new j(a+.6,.4,1.4),new U({color:"#d4ccbc"}));Y.position.set(0,.2,o/2+.7),Y.receiveShadow=!0,n.add(Y);let D=I.clone();return D.material=new U({color:16054267}),D.position.y=l+.14,D.visible=!1,n.add(D),t.snowMeshes.push(D),n}if(c==="auditorium"){let x=Ip(i.wallColor||"#a6493b"),v=new U({color:i.wallColor||"#a6493b"}),b=new U({color:i.roofColor||"#c54330"}),_=new U({color:"#ece4d2"}),w=new U({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),P=new U({map:x.sideMap,emissive:new Qe(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),A=new U({map:x.frontMap,emissive:new Qe(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(P,A);let L=new T(new j(a,l,o),[P,P,b,v,A,P]);L.position.set(0,l/2,0),L.castShadow=!0,L.receiveShadow=!0,Je(L),n.add(L);let H=Math.min(5.6,Math.max(3.6,o*.24)),z=new En;z.moveTo(-o/2-1,0),z.lineTo(0,H),z.lineTo(o/2+1,0),z.closePath();let I=new On(z,{depth:a+1.6,bevelEnabled:!1});I.translate(0,0,-(a+1.6)/2),I.rotateY(Math.PI/2);let B=new T(I,b);B.position.y=l,B.castShadow=!0,B.receiveShadow=!0,Je(B),n.add(B);let Y=new T(new j(a+1.8,.45,.65),_);Y.position.set(0,l+H+.1,0),n.add(Y);let D=Math.min(a*.62,19),J=4.6,N=l*.84;for(let S=0;S<3;S++){let V=new T(new j(D+2.6-S*.7,.35,J+2.2-S*.65),_);V.position.set(0,.175+S*.34,o/2+J/2+.3-S*.15),V.receiveShadow=!0,n.add(V)}[-.42,-.16,.16,.42].forEach(S=>{let V=D*S,oe=new T(new j(.95,N-1,.95),_);oe.position.set(V,(N-1)/2+.9,o/2+J-.5),oe.castShadow=!0,Je(oe),n.add(oe)});let W=new T(new j(D+1.4,1.45,J+.6),v);W.position.set(0,N+.45,o/2+J/2),W.castShadow=!0,Je(W),n.add(W);let Z=3.2,se=new En;se.moveTo(-D/2-.9,0),se.lineTo(0,Z),se.lineTo(D/2+.9,0),se.closePath();let G=new On(se,{depth:J+.8,bevelEnabled:!1});G.translate(0,0,-(J+.8)/2);let re=new T(G,b);re.position.set(0,N+1.15,o/2+J/2),re.castShadow=!0,Je(re),n.add(re);let le=new En;for(let S=0;S<10;S++){let V=S*Math.PI/5-Math.PI/2,oe=S%2===0?1.15:.48,K=Math.cos(V)*oe,ge=-Math.sin(V)*oe;S===0?le.moveTo(K,ge):le.lineTo(K,ge)}le.closePath();let me=new T(new On(le,{depth:.25,bevelEnabled:!1}),w);me.position.set(0,N+2.45,o/2+J+.42),n.add(me);let fe=i.signText||"职工大礼堂",Ce=Es(fe,"#a82b1e","#ffefbf"),Ve=new T(new Lt(Math.min(D-.8,14),1.35),new Ft({map:Ce}));Ve.position.set(0,N+.45,o/2+J+.34),n.add(Ve);let _e=(a-D)/2,Ee=Math.min(7.2,Math.max(4.6,_e*.72)),Se=Ee*(272/384),ne=new U({color:6039068}),ye=new U({color:3885126});[{x:-(D/2+_e/2),variant:"main"},{x:+(D/2+_e/2),variant:"schedule"}].forEach(({x:S,variant:V})=>{let oe=new Ue;oe.position.set(S,3.85,o/2+.14);let K=new T(new j(Ee+.55,Se+.55,.24),ne);K.castShadow=!0,Je(K),oe.add(K);let ge=Fp(V),ve=new U({map:ge,emissive:new Qe(16768928),emissiveMap:ge,emissiveIntensity:0});t.litMaterials.push(ve);let ce=new T(new Lt(Ee,Se),ve);ce.position.z=.14,oe.add(ce);let de=new T(new j(Ee+.9,.16,.72),ye);de.position.set(0,Se/2+.34,.3),de.rotation.x=.16,de.castShadow=!0,oe.add(de),n.add(oe)});let Q=new Ue;Q.position.set(a/2,0,Math.min(o*.22,3.6)),Q.rotation.y=Math.PI/2;let be=Op(),we=new U({map:be.map,emissive:new Qe(16764784),emissiveMap:be.emissiveMap,emissiveIntensity:0});t.litMaterials.push(we);let Ge=new T(new j(3.6,2.55,.28),_);Ge.position.set(0,2.35,.12),Ge.castShadow=!0,Je(Ge);let He=new T(new Lt(3.25,2.2),we);He.position.set(0,2.35,.28),Q.add(Ge,He);let Ke=new T(new j(3.9,.22,.72),_);Ke.position.set(0,1.15,.38),Ke.castShadow=!0,Je(Ke);let We=new T(new j(3.5,1.05,.32),new U({color:12366754}));We.position.set(0,.525,.16),Q.add(Ke,We);let lt=Es("售票处 · 少林寺","#b82e20","#fff5d8"),q=new T(new Lt(3.8,.78),new Ft({map:lt,side:Yt}));q.position.set(0,4.18,.24),Q.add(q);let gt=new T(new j(4.5,.18,1.85),b);gt.position.set(0,3.72,.96),gt.rotation.x=.18,gt.castShadow=!0,Je(gt),Q.add(gt);let $e=new T(new j(10.5,.14,2.7),new U({color:13946303}));$e.position.set(-2.6,.07,1.35),$e.receiveShadow=!0,Q.add($e);let xt=new U({color:3498316}),Re=8.4,ee=-7.2,he=new T(new pe(.045,.045,Re,6),xt);he.rotation.z=Math.PI/2,he.position.set(ee+Re/2,1.02,2.38);let X=he.clone();X.position.y=.56,Q.add(he,X);for(let S=0;S<=4;S++){let V=new T(new pe(.055,.055,1.08,6),xt);V.position.set(ee+Re*S/4,.54,2.38),V.castShadow=!0,Q.add(V)}n.add(Q);let R=B.clone();if(R.material=new U({color:16120060}),R.scale.set(.99,1.03,.99),R.position.y=l+.2,R.visible=!1,n.add(R),t.snowMeshes.push(R),i.memory&&i.memory.showBillboard){let S=Sd(i);S.position.set(a*.45,0,o/2+6.5),n.add(S),t.billboards.push(S)}return n}if(c==="school"){let x=Cp(i.wallColor||"#a54f40"),v=new U({color:i.wallColor||"#a54f40"}),b=new U({color:"#8f2d25"}),_=new U({color:"#8d8881"}),w=new U({map:x.mainFront,emissive:new Qe(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),P=new U({map:x.mainBack}),A=new U({map:x.wingFront,emissive:new Qe(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),L=new U({map:x.wingWest,emissive:new Qe(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(w,A,L);let H=Math.max(6.5,a*.13),z=a-H*2,I=3.2,B=o+I,Y=new T(new j(z,l,o),[v,v,_,v,w,P]);Y.position.set(0,l/2,0),Y.castShadow=!0,Y.receiveShadow=!0,Je(Y),n.add(Y);let D=new T(new j(z+.8,.48,o+.9),b);D.position.set(0,l+.24,.05),Je(D),n.add(D);let J=new T(new j(z-.6,.16,o-.6),_);J.position.set(0,l+.45,.05),n.add(J);let N=new T(new j(H,l+.35,B),[v,L,_,v,A,v]);N.position.set(-z/2-H/2,(l+.35)/2,I/2),N.castShadow=!0,N.receiveShadow=!0,Je(N),n.add(N);let O=new T(new j(H+.7,.48,B+.9),b);O.position.set(N.position.x,l+.59,I/2),Je(O),n.add(O);let W=new T(new j(H-.6,.16,B-.6),_);W.position.set(N.position.x,l+.8,I/2),n.add(W);let Z=new T(new j(H,l+.35,B),[L,v,_,v,A,v]);Z.position.set(z/2+H/2,(l+.35)/2,I/2),Z.castShadow=!0,Z.receiveShadow=!0,Je(Z),n.add(Z);let se=new T(new j(H+.7,.48,B+.9),b);se.position.set(Z.position.x,l+.59,I/2),Je(se),n.add(se);let G=new T(new j(H-.6,.16,B-.6),_);G.position.set(Z.position.x,l+.8,I/2),n.add(G);let re=new U({color:14209216});[-1,1].forEach(be=>{let we=new Ue;we.position.set(be*(a/2),0,I/2),we.rotation.y=be>0?Math.PI/2:-Math.PI/2;let Ge=new T(new j(3.2,.24,1.35),b);Ge.position.set(0,3.45,.66),Ge.castShadow=!0,Je(Ge),we.add(Ge);let He=new T(new j(3.3,.2,1.45),re);He.position.set(0,.1,.72),He.receiveShadow=!0;let Ke=new T(new j(2.8,.18,.95),re);Ke.position.set(0,.28,.48),Ke.receiveShadow=!0,we.add(He,Ke),n.add(we)});let le=new T(new j(5.6,.35,2),b);le.position.set(0,3.8,o/2+1),le.castShadow=!0,n.add(le);let me=new T(new j(a+1.6,.65,3.2),new U({color:10504765}));me.position.set(0,.32,o/2+1.6),me.receiveShadow=!0,n.add(me);let fe=new T(new j(11.5,.9,3.6),new U({color:9518129}));fe.position.set(1.5,.45,o/2+3.4),fe.receiveShadow=!0,Je(fe),n.add(fe);let Ce=new U({color:13357266}),Ve=new T(new pe(.1,.12,1.3,6),new U({color:5593694}));Ve.position.set(0,l+1.15,o/2-.8);let _e=new T(new Qt(.42,.95,8),Ce);_e.position.set(-.42,l+1.65,o/2-.5),_e.rotation.z=Math.PI/2.6;let Ee=_e.clone();Ee.position.x=.42,Ee.rotation.z=-Math.PI/2.6,n.add(Ve,_e,Ee);let Se=new U({color:16185595}),ne=new T(new j(z-.4,.3,o-.4),Se);ne.position.set(0,l+.68,0),ne.visible=!1;let ye=new T(new j(H-.4,.3,B-.4),Se);ye.position.set(N.position.x,l+1,I/2),ye.visible=!1;let Q=ye.clone();if(Q.position.x=Z.position.x,n.add(ne,ye,Q),t.snowMeshes.push(ne,ye,Q),i.memory&&i.memory.showBillboard){let be=Sd(i);be.position.set(-a*.58,0,o/2+6.5),n.add(be),t.billboards.push(be)}return n}let h=c==="bungalow",f=h?a>=30?8:a>=18?4:a>=10?2:1:1,d=null,u=null,g=null,y=new U({color:i.wallColor||"#dfd5c3"}),p=new U({color:i.roofColor||"#7d8f8e"});if(h){let x=Oo("bungalow_unit_front",i.wallColor,1),v=Oo("bungalow_unit_back",i.wallColor,1),b=Oo("bungalow_plain",i.wallColor,1),_=x.map.clone();_.needsUpdate=!0,_.repeat.set(f,1);let w=x.emissiveMap.clone();w.needsUpdate=!0,w.repeat.set(f,1);let P=v.map.clone();P.needsUpdate=!0,P.repeat.set(f,1);let A=v.emissiveMap.clone();A.needsUpdate=!0,A.repeat.set(f,1),d=new U({map:_,emissive:new Qe(16758876),emissiveMap:w,emissiveIntensity:0}),u=new U({map:P,emissive:new Qe(16758876),emissiveMap:A,emissiveIntensity:0}),g=new U({map:b.map}),t.litMaterials.push(d,u)}else{let{map:x,emissiveMap:v}=Oo(c,i.wallColor,i.floors||1),b=x.clone();b.needsUpdate=!0,b.repeat.set(Math.max(1,Math.round(a/14)),1);let _=v.clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(a/14)),1);let w=x.clone();w.needsUpdate=!0,w.repeat.set(Math.max(1,Math.round(o/14)),1);let P=v.clone();P.needsUpdate=!0,P.repeat.set(Math.max(1,Math.round(o/14)),1),d=new U({map:b,emissive:new Qe(16758876),emissiveMap:_,emissiveIntensity:0}),u=d,g=new U({map:w,emissive:new Qe(16758876),emissiveMap:P,emissiveIntensity:0}),t.litMaterials.push(d,g)}let m=new j(a,l,o),M=new T(m,[g,g,p,y,d,u]);M.position.y=l/2,M.castShadow=!0,M.receiveShadow=!0,Je(M),n.add(M);let E=(x,v,b=0)=>{let _=new U({color:16185595}),w=new T(x,_);return w.position.y=v,w.rotation.x=b,w.visible=!1,n.add(w),t.snowMeshes.push(w),w};if(c==="apt_red"){let x=Math.min(4.2,o*.24),v=new En;v.moveTo(-o/2-.6,0),v.lineTo(0,x),v.lineTo(o/2+.6,0),v.closePath();let b=new On(v,{depth:a+1,bevelEnabled:!1});b.translate(0,0,-(a+1)/2),b.rotateY(Math.PI/2);let _=new T(b,p);_.position.y=l,_.castShadow=!0,_.receiveShadow=!0,Je(_),n.add(_);let w=_.clone();w.material=new U({color:16120060}),w.scale.set(.99,1.03,.99),w.position.y=l+.18,w.visible=!1,n.add(w),t.snowMeshes.push(w)}else if(c==="school"){let x=new T(new j(a+.6,.95,o+.6),new U({color:15921129}));x.position.y=l+.48,Je(x),n.add(x);let v=new T(new j(a+1.2,.9,2.2),new U({color:10046015}));v.position.set(0,.45,o/2+1.1),n.add(v),E(new j(a-.4,.35,o-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,o*.22),v=new En;v.moveTo(-o/2-.3,0),v.lineTo(0,x),v.lineTo(o/2+.3,0),v.closePath();let b=new On(v,{depth:a+.5,bevelEnabled:!1});b.translate(0,0,-(a+.5)/2),b.rotateY(Math.PI/2);let _=new T(b,p);_.position.y=l,_.castShadow=!0,Je(_),n.add(_);let w=new U({color:9261635}),P=f>=8?4:Math.max(1,Math.round(f/2));for(let L=0;L<P;L++){let H=-a/2+a/P*(L+.5),z=new T(new j(.62,1.45,.62),w);z.position.set(H,l+x*.75,-o*.14),n.add(z)}if(o<=8&&!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let H=o,z=.26,I=o/2,B=o/2+H,Y=f,D=a/Y,J=[],N=[],O=[];for(let me=0;me<=Y;me++){let fe=-a/2+me*D;J.push({x:fe,y:1.8/2,z:I+H/2,w:z,h:1.8,d:H+z}),N.push({x:fe,y:1.8+.04,z:I+H/2,w:z+.08,h:.08,d:H+z+.08})}let W=Math.min(1.65,D*.36),Z=1.72;for(let me=0;me<Y;me++){let fe=-a/2+me*D,Ce=fe+D,Ve=(fe+Ce)/2,_e=Ve-W/2,Ee=Ve+W/2,Se=_e-fe;Se>.15&&(J.push({x:(fe+_e)/2,y:1.8/2,z:B,w:Se,h:1.8,d:z}),N.push({x:(fe+_e)/2,y:1.8+.04,z:B,w:Se+.06,h:.08,d:z+.08}));let ne=Ce-Ee;ne>.15&&(J.push({x:(Ee+Ce)/2,y:1.8/2,z:B,w:ne,h:1.8,d:z}),N.push({x:(Ee+Ce)/2,y:1.8+.04,z:B,w:ne+.06,h:.08,d:z+.08})),J.push({x:_e,y:(1.8+.14)/2,z:B,w:.38,h:1.8+.14,d:.4},{x:Ee,y:(1.8+.14)/2,z:B,w:.38,h:1.8+.14,d:.4}),N.push({x:Ve,y:1.8+.16,z:B,w:W+.62,h:.14,d:.48});let ye=(W-.12)/2;O.push({x:Ve-ye/2-.03,y:Z/2,z:B,w:ye,h:Z,d:.12},{x:Ve+ye/2+.03,y:Z/2,z:B,w:ye,h:Z,d:.12})}let se=new T(wd(J),bM);se.castShadow=!0,se.receiveShadow=!0;let G=new T(wd(N),wM);G.receiveShadow=!0;let re=new T(wd(O),SM);re.castShadow=!0;let le=new T(new j(a,.08,H),TM);le.position.set(0,.04,I+H/2),le.receiveShadow=!0,n.add(le,se,G,re)}let A=_.clone();A.material=new U({color:16054267}),A.position.y=l+.12,A.visible=!1,n.add(A),t.snowMeshes.push(A)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(o/15))),v=o/x,b=Math.min(4.2,v*.28),_=new U({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(_);for(let w=0;w<x;w++){let P=-o/2+v*(w+.5),A=new En;A.moveTo(-v/2,0),A.lineTo(-v/2+v*.18,b),A.lineTo(v/2,0),A.closePath();let L=new On(A,{depth:a-.6,bevelEnabled:!1});L.translate(0,0,-(a-.6)/2),L.rotateY(Math.PI/2);let H=new T(L,p);H.position.set(0,l,P),H.castShadow=!0,Je(H),n.add(H);let z=new T(new j(a-2.4,b*.72,.25),_);z.position.set(0,l+b*.45,P-v*.36),z.rotation.x=-.25,n.add(z);let I=H.clone();I.material=new U({color:15988731}),I.position.y=l+.15,I.visible=!1,n.add(I),t.snowMeshes.push(I)}}else if(c==="apt_grey"){let x=new T(new j(a+.5,.9,o+.5),y);x.position.y=l+.45,Je(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(a/18)));for(let b=0;b<v;b++){let _=-a*.34+a*.68*b/(v-1),w=new T(new j(4.2,2.5,4.4),y);w.position.set(_,l+1.25,-o*.12),w.castShadow=!0,Je(w),n.add(w)}E(new j(a-.4,.35,o-.4),l+.85)}else if(c==="office_building"){let x=new T(new j(a+.8,1.1,o+.8),y);x.position.y=l+.55,Je(x),n.add(x),E(new j(a-.4,.35,o-.4),l+.95)}else if(c==="boiler_house"){let x=new T(new j(a+.6,1.4,o+.6),p);x.position.y=l+.7,Je(x),n.add(x);let v=new T(new j(22,2.6,3.2),new U({color:5659746}));v.position.set(a/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,Je(v),n.add(v),E(new j(a-.5,.35,o-.5),l+1.45)}else{let x=new T(new j(a+.5,.8,o+.5),p);x.position.y=l+.4,Je(x),n.add(x),E(new j(a-.5,.35,o-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new U({color:15130576}),b=new U({color:x?13620436:9344406}),_=new U({color:x?7286052:c==="apt_red"?3890251:4019550}),w=new U({color:3493210,emissive:16765562,emissiveIntensity:0}),P=new U({color:13946303});t.litMaterials.push(w);let A=Math.min(3.45,Math.max(2.6,l*.34)),L=(H,z,I,B,Y)=>{if(B<7.5)return;let D=new Ue;D.position.set(H,0,z),D.rotation.y=I;let J=Math.min(B*.24,Y&&x?5.6:3.8),N=Y&&x?2.4:1.55,O=new T(new j(J+1.15,A+.65,.28),v);O.position.set(0,(A+.65)/2,.12),Je(O),D.add(O);let W=(J-.14)/2;[-1,1].forEach(le=>{let me=le*(W/2+.04),fe=new T(new j(W,A-.12,.12),_);fe.position.set(me,(A-.12)/2+.12,.26),D.add(fe);let Ce=new T(new j(W*.66,A*.44,.05),w);Ce.position.set(me,A*.62,.31),D.add(Ce);let Ve=new T(new j(.08,.36,.08),v);Ve.position.set(le*.18,A*.42,.34),D.add(Ve)});let Z=new T(new j(J-.1,.42,.08),w);Z.position.set(0,A+.18,.28),D.add(Z);let se=new T(new j(J+1.7,.28,N),b);se.position.set(0,A+.66,N/2+.05),se.castShadow=!0,Je(se),D.add(se),[-1,1].forEach(le=>{let me=new T(new j(.24,A+.45,.24),v);me.position.set(le*(J/2+.62),(A+.45)/2+.12,N-.18),me.castShadow=!0,D.add(me)});let G=new T(new j(J+2.1,.2,N+.55),P);G.position.set(0,.1,(N+.55)/2),G.receiveShadow=!0;let re=new T(new j(J+1.5,.18,N+.1),P);re.position.set(0,.28,(N+.1)/2),re.receiveShadow=!0,D.add(G,re),n.add(D)};L(0,o/2,0,a,!0),L(0,-o/2,Math.PI,a,!0),L(a/2,0,Math.PI/2,o,!1),L(-a/2,0,-Math.PI/2,o,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),v=2.6,b=c==="office_building"||c==="school"||c==="apt_red",_=Es(i.signText,b?"#b63a28":"#2d4f49","#fff8e8"),w=new T(new j(x,v,.45),[p,p,p,p,new Ft({map:_}),new Ft({map:_})]),P=c==="apt_red"?l+4.4:l+2.2;w.position.set(0,P,0),n.add(w)}if(i.memory&&i.memory.showBillboard){let x=Sd(i);x.position.set(0,0,o/2+5.2),n.add(x),t.billboards.push(x)}return n}function Sd(i){let e=new Ue;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new U({color:5981750}),n=new T(new pe(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Up(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Ft({map:r}),o=new U({color:6440757}),l=new T(new j(7.2,5.1,.28),[o,o,o,o,a,a]);return l.position.y=5.4,l.castShadow=!0,Je(l),e.add(l),e}function Gp(i,e,t){let n=new Ue;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=Fe(i.u,i.v,e);n.position.set(s,0,r);let a=i.scale||1;if(i.type==="chimney"){let o=new T(new pe(2.8,3.8,6,12),new U({color:8023139}));o.position.y=3,o.castShadow=!0,n.add(o);let l=6,c=4.8;for(let h=0;h<l;h++){let f=2.65-h*.22,d=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new T(new pe(d,f,c,12),new U({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:r}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let o=Lp(),l=o.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=o.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new U({map:l}),f=new U({map:c}),d=new U({color:9275262}),u=new U({color:4145991}),g=new T(new pe(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Je(g),n.add(g);for(let b=0;b<5;b++){let _=3.2+b*2.8,w=2.55-_/16.5*.5+.06,P=new T(new Mn(w,.09,6,18),u);P.rotation.x=Math.PI/2,P.position.y=_,n.add(P)}let y=new T(new pe(2.1,2.08,3.2,16),d);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new T(new pe(4.15,2.15,1.8,18),d);p.position.y=20.6,p.castShadow=!0,Je(p),n.add(p);let m=new T(new pe(4.2,4.1,5.4,18),f);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,Je(m),n.add(m);let M=new T(new pe(4.42,4.35,.55,18),d);M.position.y=27.15,Je(M),n.add(M);let E=new T(new Mn(4.15,.06,6,20),u);E.rotation.x=Math.PI/2,E.position.y=28.45;let x=E.clone();x.position.y=27.95,n.add(E,x);for(let b=0;b<12;b++){let _=b/12*Math.PI*2,w=new T(new pe(.045,.045,1.1,5),u);w.position.set(Math.cos(_)*4.15,27.95,Math.sin(_)*4.15),n.add(w)}let v=new T(new pe(.04,.06,3.2,6),u);v.position.set(0,29,0),n.add(v),n.scale.setScalar(a)}else if(i.type==="football_goal"){let o=new U({color:16250352}),l=new U({color:16777215,transparent:!0,opacity:.35,side:Yt}),c=6.8,h=2.6,f=2,d=new T(new pe(.11,.11,h,8),o);d.position.set(-c/2,h/2,0),d.castShadow=!0;let u=d.clone();u.position.x=c/2;let g=new T(new pe(.11,.11,c+.2,8),o);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new T(new pe(.07,.07,Math.hypot(h,f),6),o);y.position.set(-c/2,h/2,-f/2),y.rotation.x=Math.atan2(f,h);let p=y.clone();p.position.x=c/2;let m=new T(new Lt(c,Math.hypot(h,f)),l);m.position.set(0,h/2,-f/2),m.rotation.x=Math.atan2(f,h);let M=new En;M.moveTo(0,0),M.lineTo(f,0),M.lineTo(0,h),M.closePath();let E=new uo(M),x=new T(E,l);x.rotation.y=Math.PI/2,x.position.set(-c/2,0,0);let v=x.clone();v.position.x=c/2,n.add(d,u,g,y,p,m,x,v),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let o=new U({color:9344410}),l=new U({color:3885134}),c=new U({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new T(new pe(.32,.42,.8,8),new U({color:10262155}));h.position.y=.4;let f=new T(new pe(.11,.2,9.2,8),o);f.position.y=5,f.castShadow=!0;let d=new T(new j(1.8,.12,.12),o);d.position.set(.85,9.3,0),d.rotation.z=.14;let u=new T(new j(1.1,.36,1.45),l);u.position.set(1.65,9.38,0),u.rotation.z=-.35,Je(u);let g=new T(new Lt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ft({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:Yt}),p=new T(new Qt(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,f,d,u,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let o=new U({color:2909094}),l=new U({color:2255042}),c=new U({color:14637096}),h=new T(new pe(.14,.18,3.6,8),o);h.position.set(0,1.8,-.7),h.castShadow=!0;let f=new T(new j(.16,.16,1),o);f.position.set(0,3.5,-.25);let d=new T(new j(2.1,1.35,.14),l);d.position.set(0,3.65,.25),d.castShadow=!0,Je(d);let u=new T(new Mn(.3,.05,6,12),c);u.rotation.x=Math.PI/2,u.position.set(0,3.22,.62),n.add(h,f,d,u),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let o=new U({color:3895198}),l=new U({color:16052195}),c=new U({color:14859906}),h=new U({color:15124630}),f=new U({color:14471350}),d=new Ue;d.position.set(1.35,0,0);let u=new T(new j(4.2,.12,2.4),f);u.position.y=.06,u.receiveShadow=!0,d.add(u);let g=4.4,y=3.4;[-y/2,y/2].forEach(x=>{let v=new T(new pe(.095,.11,g,8),o);v.position.set(x,g/2,0),v.castShadow=!0,d.add(v),[-1,1].forEach(b=>{let _=new T(new pe(.055,.065,1.8,6),o);_.position.set(x,.72,b*.48),_.rotation.x=-b*.56,_.castShadow=!0,d.add(_)})});let p=new T(new pe(.095,.095,y+.35,8),o);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,d.add(p);let m=2.05;[-.52,.52].forEach(x=>{let v=new T(new j(.16,.18,.16),o);v.position.set(x,g-.05,0);let b=new T(new pe(.032,.032,m,6),l);b.position.set(x,g-m/2-.08,0),b.castShadow=!0;let _=new T(new Mn(.24,.048,8,16),c);_.position.set(x,g-m-.28,0),_.castShadow=!0,d.add(v,b,_)}),n.add(d);let M=new Ue;M.position.set(-2.4,0,0);let E=new T(new j(2.2,.12,4.4),f);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([x,v])=>{let b=new T(new pe(.075,.09,1.85,8),o);b.position.set(x,.96,v),b.castShadow=!0,M.add(b)}),[-.45,.45].forEach(x=>{let v=new T(new pe(.07,.07,3.8,8),h);v.rotation.x=Math.PI/2,v.position.set(x,1.92,0),v.castShadow=!0,M.add(v)}),n.add(M),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let o=new U({color:13221547}),l=new U({color:14602936}),c=new U({color:2909084}),h=new U({color:15124630}),f=new T(new j(6.4,.14,3.4),o);f.position.y=.07,f.receiveShadow=!0;let d=new T(new j(5.9,.16,2.9),l);d.position.y=.08,d.receiveShadow=!0,n.add(f,d),[-1.75,1.75].forEach(g=>{let y=new T(new j(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new T(new pe(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new T(new j(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new T(new pe(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let o=new U({color:2500652}),l=new U({color:1711135}),c=new T(new Qt(13.5,8.2,7),o);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Je(c),n.add(c);let h=new T(new Qt(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let f=new T(new Qt(7.8,4.4,6),o);f.position.set(-7.5,2.2,-3.5),f.castShadow=!0,n.add(f),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let o=new U({color:10635835}),l=new U({color:14275266}),c=new U({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new U({color:i.barColor||3884107}),f=i.span||12.6,d=f<8,u=d?.92:1.35,g=d?3.35:3.8;if([-f/2,f/2].forEach(E=>{let x=new T(new j(u,g,u),o);x.position.set(E,g/2,0),x.castShadow=!0,x.receiveShadow=!0,Je(x);let v=new T(new j(u+.24,.24,u+.24),l);v.position.set(E,g+.12,0),Je(v);let b=new T(new st(d?.26:.34,10,10),c);b.position.set(E,g+.48,0),n.add(x,v,b)}),i.plaqueText){let E=kp(i.plaqueText,"#faf6ec","#b8251e"),x=Math.min(.62,u*.68),v=Math.min(2.65,g*.78),b=new T(new j(x+.06,v+.06,.08),new U({color:15130576}));b.position.set(f/2,g*.52,-u/2-.05),b.castShadow=!0;let _=new T(new Lt(x,v),new Ft({map:E}));_.position.set(f/2,g*.52,-u/2-.1),_.rotation.y=Math.PI,n.add(b,_)}let y=(E,x)=>{let v=new Ue,b=2.75,_=x;[.32,1.75,2.25,b-.1].forEach(P=>{let A=new T(new j(E,.1,.1),h);A.position.set(_*E/2,P,0),A.castShadow=!0,v.add(A)}),[.06,E-.06].forEach(P=>{let A=new T(new j(.12,b,.12),h);A.position.set(_*P,b/2+.15,0),v.add(A)});let w=Math.max(6,Math.round(E/.42));for(let P=1;P<w;P++){let A=_*(E*(P/w)),L=new T(new pe(.032,.032,b-.22,6),h);L.position.set(A,b/2+.18,0),L.castShadow=!0,v.add(L);let H=new T(new Qt(.055,.2,4),h);if(H.position.set(A,b+.14,0),v.add(H),P%2===1){let z=new T(new Mn(.18,.028,6,12),h);z.position.set(A,2,0),v.add(z)}}return v},p=f/2-(d?.48:.72),m=y(p,1);m.position.set(-f/2+(d?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(f/2-(d?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let o=new U({color:15261903}),l=new U({color:11942954}),c=new T(new j(2.2,7.6,2.2),o);c.position.set(-7.2,3.8,0),c.castShadow=!0,Je(c);let h=c.clone();h.position.set(7.2,3.8,0);let f=new T(new j(17.6,2.4,2.6),l);f.position.set(0,7.6,0),f.castShadow=!0,Je(f);let d=Es(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),u=new T(new Lt(15.6,2),new Ft({map:d,side:Yt}));u.position.set(0,7.6,1.36);let g=u.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=vd("#e4dccb"),p=new U({map:y.frontMap,emissive:new Qe(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new U({map:y.sideMap});t.litMaterials.push(p);let M=new T(new j(5.2,3.6,4.2),[m,m,o,o,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,Je(M);let E=new T(new j(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,f,u,g,M,E),n.scale.setScalar(a)}else if(i.type==="statue"){let o=new U({color:15986403}),l=new U({color:14275010}),c=new U({color:11813938}),h=new U({color:6063438});t.foliageMaterials.push(h);let f=new T(new j(6.8,.35,6.8),l);f.position.y=.175,f.receiveShadow=!0,Je(f);let d=new T(new j(6.1,.38,6.1),h);d.position.y=.22;let u=new T(new j(4.8,.45,4.8),l);u.position.y=.58,u.receiveShadow=!0,Je(u);let g=new T(new j(3.6,.45,3.6),o);g.position.y=1.03,g.receiveShadow=!0,Je(g);let y=new T(new j(2.3,3.5,2.3),o);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Je(y);let p=new T(new j(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,Je(p);let m=new T(new j(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new Ue;M.position.y=5.1;let E=new T(new pe(.95,1.05,.32,12),o);E.position.y=.16;let x=new T(new pe(.58,.86,2.35,10),o);x.position.y=1.48,x.castShadow=!0;let v=new T(new pe(.68,.58,1.55,10),o);v.position.y=3.35,v.scale.set(1.15,1,.72),v.castShadow=!0;let b=new T(new pe(.18,.16,1.55,8),o);b.position.set(-.78,3.15,.05),b.rotation.z=.14,b.castShadow=!0;let _=new T(new pe(.19,.17,1.05,8),o);_.position.set(.84,3.85,.32),_.rotation.z=-.68,_.rotation.x=-.45,_.castShadow=!0;let w=new T(new pe(.16,.13,.95,8),o);w.position.set(1.26,4.48,.62),w.rotation.z=-.32,w.rotation.x=-.35,w.castShadow=!0;let P=new T(new pe(.22,.26,.35,8),o);P.position.y=4.25;let A=new T(new st(.46,12,12),o);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,M.add(E,x,v,b,_,w,P,A),n.add(f,d,u,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let o=new T(new pe(7.2,7.6,.8,24),new U({color:14275266}));o.position.y=.4,o.receiveShadow=!0;let l=new T(new pe(6.2,6.2,.9,24),new U({color:7115611}));l.position.y=.55;let c=new T(new un(2.6,1),new U({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(o,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let o=new T(new j(5.2,1.04,5.2),new U({color:15130576}));o.position.y=.52,o.receiveShadow=!0;let l=new T(new pe(.14,.2,13.5,8),new U({color:14278112}));l.position.y=7.2;let c=new T(new Lt(3.2,2),new U({color:14169128,side:Yt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(o,l,c)}else if(i.type==="bulletin"){let o=new U({color:6051663}),l=new T(new j(.3,3.2,.3),o);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new T(new j(6.8,2.2,.35),new U({color:3497548}));h.position.y=2.4;let f=new T(new j(7.6,.45,1.4),new U({color:12075824}));f.position.y=3.7,n.add(l,c,h,f)}else if(i.type==="tree"){let o=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new U({color:l[o]});if(c.userData.summerColor=l[o],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new T(new pe(.24,.42,4.6,7),new U({color:10195588}));h.position.y=2.3,h.castShadow=!0;let f=new T(new un(2.15,1),c);f.position.set(0,4.9,0),f.scale.set(.88,1.35,.88),f.castShadow=!0;let d=new T(new un(1.75,1),c);d.position.set(0,6.9,0),d.scale.set(.82,1.35,.82),d.castShadow=!0;let u=new T(new un(1.15,1),c);u.position.set(0,8.3,0),u.scale.set(.75,1.25,.75),u.castShadow=!0,n.add(h,f,d,u)}else{let h=new T(new pe(.38,.56,4.4,6),new U({color:8151629}));h.position.y=2.2,h.castShadow=!0;let f=new T(new un(3.1,1),c);f.position.set(0,6.2,0),f.scale.set(1,1.25,1),f.castShadow=!0;let d=new T(new un(2.2,1),c);d.position.set(1.2,4.8,.8),d.castShadow=!0,n.add(h,f,d)}n.scale.setScalar(a)}return n}function ko(i=!1){let e=new Ue,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new U({color:15781800}),r=new U({color:n}),a=new U({color:2897474}),o=new U({color:2435116}),l=new U({color:2301725});if(i){let E=new U({color:2237994}),x=new U({color:13620954}),v=[],b=G=>{let re=new Ue;re.position.set(0,.46,G);let le=new T(new Mn(.46,.065,6,14),E);le.rotation.y=Math.PI/2,le.castShadow=!0;let me=new T(new j(.05,.84,.04),x),fe=new T(new j(.05,.04,.84),x);re.add(le,me,fe),e.add(re),v.push(re)};b(.76),b(-.76);let _=new T(new pe(.036,.036,1.05,6),E);_.rotation.x=Math.PI/2,_.position.set(0,.94,.05);let w=new T(new pe(.036,.036,.92,6),E);w.rotation.x=-.82,w.position.set(0,.68,.25);let P=new T(new pe(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let A=new T(new pe(.035,.035,.82,6),E);A.rotation.x=-.26,A.position.set(0,.82,.64);let L=new T(new j(.24,.09,.34),E);L.position.set(0,1.18,-.38);let H=new T(new pe(.032,.032,.74,8),x);H.rotation.z=Math.PI/2,H.position.set(0,1.24,.56),[-.36,.36].forEach(G=>{let re=new T(new pe(.042,.042,.16,6),E);re.rotation.z=Math.PI/2,re.position.set(G,1.24,.52),e.add(re)}),e.add(_,w,P,A,L,H);let z=new Ue;z.position.set(0,1.16,-.28);let I=G=>{let re=new Ue;re.position.set(G,.06,.06);let le=new T(new pe(.11,.095,.72,7),a);le.position.y=-.34,le.castShadow=!0;let me=new T(new j(.16,.1,.28),o);return me.position.set(0,-.7,.08),re.add(le,me),re},B=I(-.2),Y=I(.2);z.add(B,Y);let D=new Ue;D.rotation.x=.24;let J=new T(new pe(.29,.32,.84,8),r);J.position.y=.44,J.castShadow=!0,D.add(J);let N=G=>{let re=new Ue;re.position.set(G*.34,.74,.04);let le=new T(new pe(.085,.075,.78,7),r);le.position.y=-.38,le.castShadow=!0;let me=new T(new st(.085,7,7),s);return me.position.y=-.78,re.add(le,me),re.rotation.x=-1.16,re.rotation.z=G*.04,re},O=N(-1),W=N(1);D.add(O,W);let Z=new T(new st(.28,9,9),s);Z.position.set(0,1.08,.02),Z.castShadow=!0;let se=new T(new st(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return se.position.set(0,1.12,.02),D.add(Z,se),z.add(D),e.add(z),e.userData={isCyclist:!0,wheels:v,legL:B,legR:Y,armL:O,armR:W},e}let c=new Ue;e.add(c);let h=E=>{let x=new Ue;x.position.set(E,.76,0);let v=new T(new pe(.12,.1,.74,7),a);v.position.y=-.37,v.castShadow=!0;let b=new T(new j(.18,.11,.28),o);return b.position.set(0,-.72,.05),x.add(v,b),x},f=h(-.15),d=h(.15),u=new T(new pe(.3,.34,.84,8),r);u.position.y=1.18,u.castShadow=!0;let g=E=>{let x=new Ue;x.position.set(E,1.5,0);let v=new T(new pe(.088,.078,.64,7),r);v.position.y=-.31,v.castShadow=!0;let b=new T(new st(.08,7,7),s);return b.position.y=-.65,x.add(v,b),x},y=g(-.37),p=g(.37),m=new T(new st(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new T(new st(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(f,d,u,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:f,legR:d,armL:y,armR:p},e}function Vp(i="red",e=!1){let t=new Ue,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new U({color:15847336}),a=new U({color:n}),o=new U({color:s}),l=new U({color:16052712}),c=E=>{let x=new Ue;x.position.set(E,.62,0);let v=new T(new pe(.115,.105,.28,7),o);v.position.y=-.14;let b=new T(new pe(.088,.078,.3,7),r);b.position.y=-.42,b.castShadow=!0;let _=new T(new j(.17,.1,.27),l);return _.position.set(0,-.58,.05),x.add(v,b,_),x},h=c(-.14),f=c(.14),d=new T(new pe(.27,.32,.78,8),a);d.position.y=1,d.castShadow=!0;let u=E=>{let x=new Ue;x.position.set(E,1.3,0);let v=new T(new pe(.085,.08,.22,6),a);v.position.y=-.1;let b=new T(new pe(.07,.062,.36,6),r);b.position.y=-.36,b.castShadow=!0;let _=new T(new st(.068,6,6),r);return _.position.y=-.56,x.add(v,b,_),x},g=u(-.34),y=u(.34),p=new T(new Qt(.18,.32,4),new U({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new T(new st(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new T(new st(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new U({color:2301982}));return M.position.y=1.71,t.add(h,f,d,g,y,p,m,M),t.userData.legL=h,t.userData.legR=f,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Wp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Rt(i);t.colorSpace=ut;let n=new T(new st(.42,12,12),new U({map:t}));return n.castShadow=!0,n}function Xp(i=14240568,e=2765885,t=1.05){let n=new Ue,s=new U({color:e}),r=new U({color:15847336}),a=new U({color:i}),o=new U({color:16052712}),l=m=>{let M=new Ue;M.position.set(m,.64,0);let E=new T(new pe(.115,.105,.28,7),s);E.position.y=-.14;let x=new T(new pe(.088,.08,.32,7),r);x.position.y=-.44,x.castShadow=!0;let v=new T(new j(.17,.1,.28),o);return v.position.set(0,-.6,.05),M.add(E,x,v),M},c=l(-.14),h=l(.14),f=new T(new pe(.28,.33,.84,8),a);f.position.y=1.04,f.castShadow=!0;let d=m=>{let M=new Ue;M.position.set(m*.35,1.36,.04);let E=new T(new pe(.085,.08,.2,6),a);E.position.y=-.09;let x=new T(new pe(.072,.065,.4,6),r);x.position.y=-.36,x.castShadow=!0;let v=new T(new st(.072,6,6),r);return v.position.y=-.58,M.add(E,x,v),M.rotation.z=-m*.2,M},u=d(-1),g=d(1),y=new T(new st(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new T(new st(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new U({color:2236189}));return p.position.y=1.74,n.add(c,h,f,u,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=u,n.userData.armR=g,n.scale.setScalar(t),n}function qp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Rt(i);t.colorSpace=ut;let n=new T(new st(.36,10,10),new U({map:t}));return n.castShadow=!0,n}function Yp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Ue,s=new Ue;n.add(s);let r=[],a=[],o=Ee=>{let ye=document.createElement("canvas");ye.width=512,ye.height=192;let Q=ye.getContext("2d"),be=document.createElement("canvas");be.width=512,be.height=192;let we=be.getContext("2d");we.fillStyle="#000000",we.fillRect(0,0,512,192),Q.fillStyle=t.upper,Q.fillRect(0,0,512,98),Q.fillStyle=t.lower,Q.fillRect(0,98,512,68),Q.fillStyle=t.skirt,Q.fillRect(0,166,512,26),Q.fillStyle=t.stripe,Q.fillRect(0,106,512,6),Q.fillStyle="rgba(255,255,255,0.45)",Q.fillRect(0,115,512,2),Q.fillStyle="#faf3e2",Q.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText(t.sideText,512*.5,140);let Ge=7,He=20,Ke=10,We=(512-He*2-Ke*(Ge-1))/Ge;for(let gt=0;gt<Ge;gt++){let $e=He+gt*(We+Ke);if(Ee&&(gt===0||gt===4)){Q.fillStyle=t.upper,Q.fillRect($e,18,We,152),Q.fillStyle=t.lower,Q.fillRect($e,98,We,72),Q.strokeStyle="#474c52",Q.lineWidth=3,Q.strokeRect($e+1,19,We-2,150),Q.beginPath(),Q.moveTo($e+We*.5,19),Q.lineTo($e+We*.5,169),Q.stroke();for(let Re=0;Re<2;Re++){let ee=$e+5+Re*(We*.5-2),he=We*.5-8;Q.fillStyle="#334857",Q.fillRect(ee,26,he,66),Q.fillStyle="rgba(210,235,248,0.22)",Q.fillRect(ee+2,28,he-4,22),we.fillStyle="#ffd984",we.fillRect(ee+1,27,he-2,64)}}else Q.fillStyle="#cfd4d8",Q.fillRect($e-2,22,We+4,68),Q.fillStyle="#2d4150",Q.fillRect($e+2,26,We-4,60),Q.fillStyle="rgba(218, 238, 250, 0.24)",Q.fillRect($e+3,27,We-6,17),Q.fillStyle="#aeb6bc",Q.fillRect($e+1,45,We-2,3),Q.fillRect($e+We*.5-1,47,2,39),we.fillStyle="#ffd67a",we.fillRect($e+3,27,We-6,58)}[118,394].forEach(gt=>{Q.fillStyle="#232629",Q.beginPath(),Q.arc(gt,192,34,Math.PI,0),Q.fill()});let lt=new Rt(ye);lt.colorSpace=ut;let q=new Rt(be);return q.colorSpace=ut,{map:lt,emap:q}},l=()=>{let Ee=document.createElement("canvas");Ee.width=256,Ee.height=48;let Se=Ee.getContext("2d");Se.fillStyle="#fffaf0",Se.fillRect(0,0,256,48),Se.strokeStyle="#3d4248",Se.lineWidth=5,Se.strokeRect(2,2,252,44),Se.fillStyle=t.signTextColor,Se.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Se.textAlign="center",Se.textBaseline="middle",Se.fillText(t.routeText,128,25);let ne=new Rt(Ee);return ne.colorSpace=ut,ne},c=o(!0),h=o(!1),f=new U({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),d=new U({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(f,d);let u=new U({color:t.upperHex}),g=new U({color:t.lowerHex}),y=new U({color:t.skirtHex}),p=new U({color:14015198}),m=new U({color:3225148}),M=new U({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,x=2.95,v=2.72,b=.65,_=[d,f,u,m,u,u],w=new T(new j(x,v,E),_);w.position.y=b+v/2,w.castShadow=!0,w.receiveShadow=!0,Je(w,2762274,.25),s.add(w);let P=new T(new j(x+.04,1.25,.14),g);P.position.set(0,b+.72,E/2+.02);let A=new T(new j(x+.05,.34,.16),y);A.position.set(0,b+.17,E/2+.03);let L=new T(new j(x+.06,.1,.16),u);L.position.set(0,b+1.22,E/2+.03);let H=P.clone();H.position.z=-E/2-.02;let z=A.clone();z.position.z=-E/2-.03;let I=L.clone();I.position.z=-E/2-.03,s.add(P,A,L,H,z,I);let B=new T(new j(x-.22,.24,E-.24),u);B.position.y=b+v+.12,B.castShadow=!0,Je(B,3880496,.2),s.add(B),[-3.2,0,3.1].forEach(Ee=>{let Se=new T(new j(1.15,.14,.95),u);Se.position.set(0,b+v+.3,Ee),Se.rotation.x=-.08,Je(Se,4933184,.22),s.add(Se)}),[-.64,.64].forEach(Ee=>{let Se=new T(new j(1.16,.92,.08),M);Se.position.set(Ee,b+1.88,E/2+.04),s.add(Se);let ne=new T(new j(.05,.45,.04),m);ne.position.set(Ee-.18,b+1.62,E/2+.1),ne.rotation.z=-.45,s.add(ne)});let Y=new T(new j(.12,.96,.1),u);Y.position.set(0,b+1.88,E/2+.05),s.add(Y);let D=new U({map:l(),emissive:16770216,emissiveIntensity:0});r.push(D);let J=new T(new j(1.9,.34,.12),m);J.position.set(0,b+2.52,E/2+.04);let N=new T(new Lt(1.82,.28),D);N.position.set(0,b+2.52,E/2+.11),s.add(J,N);let O=new T(new j(1.2,.44,.08),m);O.position.set(0,b+.68,E/2+.08);let W=new T(new j(.28,.28,.06),p);W.rotation.z=Math.PI/4,W.position.set(0,b+1.05,E/2+.1),s.add(O,W);let Z=new U({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(Z);let se=new U({color:15109416}),G=new Ft({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:Yt});[-1.02,1.02].forEach(Ee=>{let Se=new T(new pe(.22,.22,.1,14),p);Se.rotation.x=Math.PI/2,Se.position.set(Ee,b+.68,E/2+.08);let ne=new T(new pe(.17,.17,.12,14),Z);ne.rotation.x=Math.PI/2,ne.position.set(Ee,b+.68,E/2+.09);let ye=new T(new j(.22,.12,.08),se);ye.position.set(Ee*1.18,b+.94,E/2+.08),s.add(Se,ne,ye);let Q=new T(new Qt(1.75,7.2,12,1,!0),G);Q.rotation.x=-Math.PI/2-.08,Q.position.set(Ee,b+.42,E/2+3.7),Q.visible=!1,a.push(Q),s.add(Q)}),[-1,1].forEach(Ee=>{let Se=new T(new j(.46,.05,.05),m);Se.position.set(Ee*(x/2+.2),b+2.1,E/2+.12);let ne=new T(new j(.12,.44,.22),m);ne.position.set(Ee*(x/2+.42),b+1.92,E/2+.18),s.add(Se,ne)}),[-.85,0,.85].forEach(Ee=>{let Se=new T(new j(.74,.78,.08),M);Se.position.set(Ee,b+1.88,-E/2-.04),s.add(Se)});let re=new U({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(re),[-1.08,1.08].forEach(Ee=>{let Se=new T(new j(.32,.2,.1),re);Se.position.set(Ee,b+.74,-E/2-.08),s.add(Se)});let le=new T(new j(x+.18,.26,.26),p);le.position.set(0,b+.12,E/2+.16);let me=le.clone();me.position.z=-E/2-.16,s.add(le,me);let fe=new U({color:2237736}),Ce=new U({color:14212310}),Ve=[];return[[-x/2+.06,.62,3.35],[x/2-.06,.62,3.35],[-x/2+.06,.62,-3.25],[x/2-.06,.62,-3.25]].forEach(([Ee,Se,ne])=>{let ye=new Ue;ye.position.set(Ee,Se,ne);let Q=new T(new pe(.62,.62,.36,16),fe);Q.rotation.z=Math.PI/2,Q.castShadow=!0;let be=new T(new pe(.34,.34,.4,12),Ce);be.rotation.z=Math.PI/2;let we=new T(new j(.42,.48,.1),m);ye.add(Q,be,we),n.add(ye),Ve.push(ye)}),n.userData.bodyGroup=s,n.userData.wheels=Ve,n.userData.litMaterials=r,n.userData.headlightCones=a,n}function qt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:a=1}=i,o=new Ue,l=new Ue;o.add(l);let c=new U({color:16044715}),h=new U({color:e}),f=new U({color:t}),d=new U({color:2301725}),u=new U({color:16052712}),g=w=>{let P=new Ue;P.position.set(w,.56,0);let A=new T(new pe(.1,.085,.5,7),f);A.position.y=-.25,A.castShadow=!0;let L=new T(new j(.18,.11,.28),u);return L.position.set(0,-.5,.05),P.add(A,L),P},y=g(-.13),p=g(.13);l.add(y,p);let m=new T(new pe(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let w=new T(new Qt(.36,.34,10),f);w.position.y=.62,w.castShadow=!0,l.add(w)}let M=w=>{let P=new Ue;P.position.set(w,1.12,0);let A=new T(new pe(.08,.075,.22,6),h);A.position.y=-.1;let L=new T(new pe(.068,.062,.34,6),c);return L.position.y=-.34,L.castShadow=!0,P.add(A,L),P},E=M(-.3),x=M(.3);l.add(E,x);let v=new Ue;v.position.set(0,1.44,0);let b=new T(new st(.28,10,10),c);b.castShadow=!0;let _=new T(new st(.295,10,7,0,Math.PI*2,0,Math.PI*.56),d);if(_.position.y=.04,v.add(b,_),n){let w=new U({color:15087922});[-1,1].forEach(P=>{let A=new T(new st(.065,6,6),w);A.position.set(P*.28,.08,-.04);let L=new T(new st(.11,7,7),d);L.position.set(P*.36,.02,-.06),L.scale.set(.85,1.25,.85),v.add(A,L)})}else if(s){let w=new U({color:r}),P=new T(new pe(.26,.29,.14,10),w);P.position.y=.22;let A=new T(new j(.34,.04,.22),w);A.position.set(0,.17,.24),v.add(P,A)}return l.add(v),o.userData={root:l,legL:y,legR:p,armL:E,armR:x,headGroup:v},o.scale.setScalar(a*1.12),o}function $p(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Ue,a=new Ue;r.add(a);let o=new U({color:15847336}),l=new U({color:e}),c=new U({color:t}),h=new U({color:2367518}),f=v=>{let b=new Ue;b.position.set(v,.78,0);let _=new T(new pe(.13,.11,.78,7),c);return _.position.y=-.39,_.castShadow=!0,b.add(_),b},d=f(-.15),u=f(.15);a.add(d,u);let g=new T(new pe(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=v=>{let b=new Ue;b.position.set(v,1.56,0);let _=new T(new pe(.095,.085,.72,6),l);_.position.y=-.34,_.castShadow=!0;let w=new T(new st(.085,6,6),o);return w.position.y=-.72,b.add(_,w),b},p=y(-.4),m=y(.4);a.add(p,m);let M=new Ue;M.position.set(0,1.94,0);let E=new T(new st(.31,10,10),o);E.castShadow=!0;let x=new T(new st(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(x.position.y=.04,M.add(E,x),n){let v=new T(new st(.13,7,7),h);v.position.set(0,-.02,-.32),M.add(v)}return a.add(M),r.userData={root:a,legL:d,legR:u,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function Zp(i="bench"){let e=new Ue,t=new U({color:15716522}),n=i==="bench"?4744314:8080472,s=new U({color:n}),r=new U({color:15525592}),a=new U({color:2896957}),o=new U({color:14212320}),l=new U({color:10910290}),c=new U({color:16184298}),h=new U({color:i==="bench"?15660023:16049103}),f=new U({color:14467194}),d=new Ue;if(d.position.set(0,0,.92),i==="cart"){let W=new U({color:2500909});[-.56,.56].forEach(se=>{let G=new T(new Mn(.32,.055,6,14),W);G.rotation.y=Math.PI/2,G.position.set(se,.34,0),G.castShadow=!0,d.add(G)});let Z=new T(new pe(.04,.04,.48,6),l);Z.position.set(0,.24,-.45),d.add(Z),[-.36,.36].forEach(se=>{let G=new T(new pe(.035,.035,.72,6),l);G.rotation.x=Math.PI/2-.28,G.position.set(se,.78,-.62),d.add(G)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([W,Z])=>{let se=new T(new j(.08,.52,.08),l);se.position.set(W,.26,Z),se.castShadow=!0,d.add(se)});let u=.68,g=.52+u/2,y=new T(new j(1.02,u,.76),c);y.position.y=g,y.castShadow=!0,Je(y),d.add(y);let p=Es("冰  棍","#f7f4eb","#c82b22"),m=new Ft({map:p,side:Yt}),M=new T(new Lt(.86,.42),m);M.position.set(0,g,.39);let E=new T(new Lt(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let x=E.clone();x.position.x=.52,x.rotation.y=Math.PI/2,d.add(M,E,x);let v=new T(new j(1.08,.14,.82),h);v.position.set(0,g+u/2+.06,0),v.castShadow=!0,Je(v),d.add(v),e.add(d);let b=new Ue,_=i==="bench";if(_){let W=new T(new j(.68,.08,.42),l);W.position.set(0,.52,-.15);let Z=new T(new j(.08,.52,.36),l);Z.position.set(-.24,.26,-.15);let se=Z.clone();se.position.x=.24,e.add(W,Z,se),b.position.set(0,-.24,-.15)}else b.position.set(0,0,-.18);[-.14,.14].forEach(W=>{let Z=new T(new pe(.11,.095,.68,7),a);Z.position.set(W,_?.54:.34,_?.18:0),_&&(Z.rotation.x=-.65),b.add(Z)});let w=new T(new pe(.28,.34,.82,8),s);w.position.y=1.06,w.castShadow=!0;let P=new T(new j(.46,.62,.08),r);P.position.set(0,.96,.3),b.add(w,P);let A=new Ue;A.position.set(-.36,1.38,0);let L=new T(new pe(.085,.075,.62,6),s);L.position.y=-.3,A.add(L),A.rotation.x=-.35;let H=new Ue;H.position.set(.36,1.38,0);let z=new T(new pe(.085,.075,.62,6),s);z.position.y=-.3,H.add(z);let I=new Ue;I.position.set(0,-.62,.08);let B=new T(new pe(.02,.025,.28,5),l);B.rotation.x=Math.PI/2,B.position.z=.12;let Y=new T(new pe(.24,.24,.03,12),f);Y.rotation.z=Math.PI/2,Y.position.set(0,.04,.32),I.add(B,Y),H.add(I),H.rotation.x=-.95,b.add(A,H);let D=new Ue;D.position.set(0,1.72,0);let J=new T(new st(.29,10,10),t);J.castShadow=!0;let N=new T(new st(.305,10,7,0,Math.PI*2,0,Math.PI*.58),o);N.position.y=.04;let O=new T(new st(.13,8,8),o);return O.position.set(0,.02,-.3),D.add(J,N,O),b.add(D),e.add(b),e.userData={armR:H,fanGroup:I,headGroup:D},e.scale.setScalar(1.12),e}function Jp(i=4545134){let e=new Ue,t=new U({color:3093819}),n=new U({color:1974564}),s=new U({color:8019008}),r=new U({color:2040358}),a=new U({color:3093562}),o=new U({color:3882820}),l=new U({color:15716522}),c=new U({color:i}),h=new U({color:2502200}),f=[],d=(I,B,Y,D)=>{let J=new Ue;J.position.set(B,Y,D);let N=new T(new Mn(I,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let O=new T(new j(.08,I*1.8,.06),t),W=new T(new j(.08,.06,I*1.8),t);J.add(N,O,W),e.add(J),f.push(J)};d(.46,-.78,.46,.85),d(.46,.78,.46,.85),d(.32,0,.32,-.68);let u=new T(new j(1.42,.14,1.95),s);u.position.set(0,.66,.65),u.castShadow=!0,Je(u);let g=new T(new j(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new T(new j(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(u,g,y,p,m);let M=new T(new un(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new T(new un(.52,0),a);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let I=0;I<2;I++)for(let B=0;B<3;B++){let Y=new T(new pe(.14,.14,.18,10),o);Y.position.set(-.36+B*.32,.84+I*.19,-.05),Y.castShadow=!0,e.add(Y)}let x=new T(new pe(.03,.03,1.15,6),s);x.position.set(.42,1.48,.62),x.rotation.z=-.38,x.rotation.x=.22;let v=new T(new j(.32,.04,.36),t);v.position.set(.22,1.06,.78),v.rotation.x=.3,e.add(x,v),[-.5,.5].forEach(I=>{let B=new T(new pe(.038,.038,.92,6),t);B.rotation.x=Math.PI/2-.36,B.position.set(I,.98,-.68),e.add(B)});let b=new Ue;b.position.set(0,0,-1.28);let _=I=>{let B=new Ue;B.position.set(I,.78,0);let Y=new T(new pe(.12,.1,.78,7),h);return Y.position.y=-.39,Y.castShadow=!0,B.add(Y),B},w=_(-.16),P=_(.16),A=new Ue;A.position.y=.78,A.rotation.x=.24;let L=new T(new pe(.3,.33,.86,8),c);L.position.y=.44,L.castShadow=!0,A.add(L),[-.36,.36].forEach(I=>{let B=new T(new pe(.085,.08,.72,6),c);B.position.set(I,.62,.32),B.rotation.x=-1.25,B.castShadow=!0,A.add(B)});let H=new T(new st(.29,10,10),l);H.position.y=1.08,H.castShadow=!0;let z=new T(new pe(.28,.31,.14,10),new U({color:3884109}));return z.position.y=1.32,A.add(H,z),b.add(w,P,A),e.add(b),e.userData={wheels:f,legL:w,legR:P},e.scale.setScalar(1.12),e}function Kp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:a=!1,scale:o=1}=i,l=new Ue,c=new Ue;l.add(c);let h=new U({color:15781800}),f=new U({color:e}),d=new U({color:t}),u=new U({color:s?13817562:2301725}),g=_=>{let w=new Ue;w.position.set(_,.78,0);let P=new T(new pe(.12,.1,.78,7),d);return P.position.y=-.39,P.castShadow=!0,w.add(P),w},y=g(-.15),p=g(.15);c.add(y,p);let m=new T(new pe(.3,.34,.86,8),f);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=_=>{let w=new Ue;w.position.set(_,1.54,0);let P=new T(new pe(.09,.08,.68,6),f);return P.position.y=-.33,P.castShadow=!0,w.add(P),w},E=M(-.38),x=M(.38);if(c.add(E,x),r){let _=new Ue;_.position.set(.06,-.72,.08);let w=new T(new pe(.22,.16,.28,8),new U({color:13209419})),P=new T(new un(.17,0),new U({color:5672268}));P.position.y=.16,_.add(w,P),x.add(_)}if(a){let _=new T(new j(.36,.42,.18),new U({color:6124114}));_.position.set(0,1.22,-.34),c.add(_)}let v=new T(new st(.3,10,10),h);v.position.y=1.92,v.castShadow=!0;let b=new T(new st(.315,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(b.position.y=1.96,c.add(v,b),n){let _=new T(new st(.12,7,7),u);_.position.set(0,1.9,-.3),c.add(_)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:x},l.scale.setScalar(o*1.08),l}function Td(i="admin"){let e=Ms[i]||Ms.admin,t=new Ue,n=new Ue;t.add(n);let s=new U({color:16044974}),r=new U({color:e.jacket}),a=new U({color:16447471}),o=new U({color:e.pants}),l=new U({color:15920870}),c=new U({color:2235674}),h=new U({color:e.hat}),f=new U({color:e.hatBand}),d=new U({color:9394996}),u=new T(new ho(.68,.92,24),new Ft({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:Yt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.14,t.add(u);let g=B=>{let Y=new Ue;Y.position.set(B,.8,0);let D=new T(new pe(.125,.105,.72,8),o);D.position.y=-.36,D.castShadow=!0;let J=new T(new j(.22,.14,.34),l);return J.position.set(0,-.73,.06),J.castShadow=!0,Y.add(D,J),Y},y=g(-.155),p=g(.155);n.add(y,p);let m=new T(new pe(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new T(new pe(.22,.25,.12,8),a);M.position.y=1.7;let E=new T(new j(.05,.78,.04),a);E.position.set(0,1.24,.34),n.add(m,M,E);let x=new T(new j(.16,.34,.34),d);x.position.set(-.37,.96,-.02),x.castShadow=!0;let v=new T(new j(.07,.96,.44),d);v.position.set(-.04,1.32,0),v.rotation.z=.56,n.add(x,v);let b=B=>{let Y=new Ue;Y.position.set(B,1.56,0);let D=new T(new pe(.095,.082,.6,7),r);D.position.y=-.3,D.castShadow=!0;let J=new T(new st(.09,7,7),s);return J.position.y=-.63,Y.add(D,J),Y},_=b(-.4),w=b(.4);n.add(_,w);let P=new Ue;P.position.set(0,1.96,0);let A=new T(new st(.31,12,12),s);A.castShadow=!0;let L=new T(new st(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);L.position.y=.03;let H=new T(new pe(.52,.54,.06,14),h);H.position.y=.22,H.castShadow=!0;let z=new T(new pe(.28,.33,.24,12),h);z.position.y=.35,z.castShadow=!0;let I=new T(new pe(.335,.338,.07,12),f);return I.position.y=.27,P.add(A,L,H,z,I),n.add(P),t.userData={root:n,legL:y,legR:p,armL:_,armR:w,headGroup:P,ring:u},t.scale.setScalar(1.28),t}function jp(i,e,t){let n=new Ue,{x:s,z:r}=Fe(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let o=new T(new pe(.28,.42,3.8,7),new U({color:8086347}));o.position.y=1.9,o.castShadow=!0;let l=new U({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new Qt(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new T(new Qt(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(o,c,h)}else if(a==="ugc_lawn"){let o=new T(new j(8.4,.24,5.6),new U({color:12958632}));o.position.y=.12,o.receiveShadow=!0;let l=new U({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new T(new j(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(o,c);let h=new U({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([f,d])=>{let u=new T(new un(.62,0),h);u.position.set(f,.56,d),u.castShadow=!0,n.add(u)})}else if(a==="ugc_trashbin"){let o=new T(new j(1.4,.22,.8),new U({color:12038048}));o.position.y=.11;let l=new U({color:3043158}),c=new T(new j(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new T(new j(.54,1.12,.52),new U({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let f=new T(new j(1.36,.14,.66),new U({color:4674650}));f.position.y=1.56,f.castShadow=!0,[-.58,.58].forEach(d=>{let u=new T(new j(.08,1.4,.08),new U({color:3818311}));u.position.set(d,.88,0),n.add(u)}),n.add(o,c,h,f)}else if(a==="ugc_bench"){let o=new U({color:10771e3}),l=new U({color:3028283}),c=new T(new j(2.8,.14,.72),o);c.position.set(0,.68,.04),c.castShadow=!0;let h=new T(new j(2.8,.56,.12),o);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(f=>{let d=new T(new j(.12,.68,.12),l);d.position.set(f,.34,.28);let u=new T(new j(.12,1.16,.12),l);u.position.set(f,.58,-.26),n.add(d,u)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let o=new T(new pe(1.9,2,.56,10),new U({color:11030331}));o.position.y=.28,o.castShadow=!0;let l=new T(new pe(1.64,1.64,.14,10),new U({color:6048314}));l.position.y=.52;let c=new U({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new T(new st(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(o,l,h);let f=[15227471,16041038,15237032,16751426];for(let d=0;d<8;d++){let u=d/8*Math.PI*2,g=d%2===0?.92:.45,y=new T(new st(.22,6,6),new U({color:f[d%f.length]}));y.position.set(Math.cos(u)*g,.98+d%2*.22,Math.sin(u)*g),n.add(y)}}else if(a==="ugc_stonetable"){let o=new U({color:14209733}),l=new U({color:12169892}),c=new T(new pe(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new T(new pe(1.18,1.18,.18,14),o);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let f=0;f<4;f++){let d=f/4*Math.PI*2+Math.PI/4,u=new T(new pe(.36,.34,.56,10),o);u.position.set(Math.cos(d)*1.62,.28,Math.sin(d)*1.62),u.castShadow=!0,n.add(u)}}else if(a==="ugc_lamp"){let o=new U({color:4542550}),l=new T(new pe(.08,.13,6.2,8),o);l.position.y=3.1,l.castShadow=!0;let c=new T(new j(1.2,.09,.09),o);c.position.set(.55,6.05,0);let h=new U({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let f=new T(new st(.26,8,8),h);f.position.set(1.08,5.88,0);let d=new T(new Qt(2.6,5.8,12,1,!0),new Ft({color:16769689,transparent:!0,opacity:.16,side:Yt,depthWrite:!1}));d.position.set(1.08,2.95,0),d.visible=!1,t&&t.lampCones&&t.lampCones.push(d),n.add(l,c,f,d)}else if(a==="ugc_bike"){let o=new U({color:1974822}),l=new U({color:13620956}),c=y=>{let p=new Ue;p.position.set(0,.44,y);let m=new T(new Mn(.4,.055,6,14),o);m.rotation.y=Math.PI/2;let M=new T(new Mn(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new T(new pe(.032,.032,1.18,6),o);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let f=new T(new pe(.03,.03,.84,6),o);f.position.set(0,.72,-.32);let d=new T(new j(.24,.09,.34),new U({color:6044452}));d.position.set(0,1.15,-.34);let u=new T(new pe(.03,.03,.96,6),l);u.position.set(0,.84,.62),u.rotation.x=-.22;let g=new T(new pe(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,f,d,u,g),n.scale.setScalar(1.22)}return n}function Qp(i,e){let t=new Ue,{x:n,z:s}=Fe(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new T(new pe(.09,.11,2.2,6),new U({color:13191477}));a.position.y=1.1;let o=new T(new st(.26,10,10),new U({color:16041038}));return o.position.y=2.25,t.add(a,o),t}var vM,bM,wM,SM,TM,Ms,Rd=Oi(()=>{Fo();bd();vM=new us({color:3551274,transparent:!0,opacity:.34}),bM=new U({color:11955284}),wM=new U({color:13616822}),SM=new U({color:3826768}),TM=new U({color:14274750});Ms={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function Mr(i){return RM.get(i)||Cd[0]}function vs(i){return AM.get(i)||Pd[0]}function pi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function uc(){try{let i=localStorage.getItem(Ad),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function em(i,e){if(!i||!e)return;let t=uc();t[i]=e;try{localStorage.setItem(Ad,JSON.stringify(t))}catch{}}function CM(i){let e=uc();delete e[i];try{localStorage.setItem(Ad,JSON.stringify(e))}catch{}}function tm(i){return uc()[i]||""}function nm({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),o=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),f=document.getElementById("ugcAvatarGrid"),d=document.getElementById("ugcHomeName"),u=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),x=document.getElementById("ugcPropRot"),v=document.getElementById("ugcPropPickTip"),b=document.getElementById("ugcPropEditRow"),_=document.getElementById("btnSavePropEdit"),w=document.getElementById("btnCancelPropEdit"),P=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),L=document.getElementById("ugcMyList"),H=document.getElementById("ugcDetailCard"),z=document.getElementById("closeUgcDetailBtn"),I=document.getElementById("ugcDetailAvatar"),B=document.getElementById("ugcDetailTitle"),Y=document.getElementById("ugcDetailSub"),D=document.getElementById("ugcDetailBody"),J=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),O=document.getElementById("btnUgcDetailEdit"),W=document.getElementById("btnUgcDetailDelete"),Z="home",se="boy",G="ugc_poplar",re=null,le=null,me=null,fe=null,Ce=null,Ve=!1,_e=!1,Ee={homes:[],props:[],roamers:[]};function Se(X="",R={}){let S={...R},V=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(V&&(S.Authorization=`Bearer ${V}`),X){let oe=tm(X);oe&&(S["X-Owner-Token"]=oe)}return S}function ne(X){return!!(tm(X)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function ye(){f&&(f.innerHTML=Cd.map(X=>`
      <button type="button" class="avatar-chip ${X.key===se?"active":""}" data-avatar="${X.key}" title="${X.label}">
        <span class="av-ico" style="background:${X.bg}">${X.emoji}</span>
        <span class="av-lbl">${X.label}</span>
      </button>
    `).join(""))}function Q(){m&&(m.innerHTML=Pd.map(X=>`
      <button type="button" class="ugc-prop-chip ${X.type===G?"active":""}" data-proptype="${X.type}" title="${X.desc}">
        <span class="up-ico">${X.icon}</span>
        <span class="up-lbl">${X.label}</span>
      </button>
    `).join(""))}function be(){if(!P||!L)return;let X=uc(),R=(Ee.homes||[]).filter(K=>!K.hidden&&X[K.id]),S=(Ee.props||[]).filter(K=>!K.hidden&&X[K.id]),V=R.length+S.length;if(V===0){P.style.display="none";return}P.style.display="block",A&&(A.textContent=`${V} 项`);let oe=[];R.forEach(K=>{let ge=Mr(K.avatar),ve=K.address?`${K.name} · ${K.address}`:K.name;oe.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${ge.bg}">${ge.emoji}</span>
            <span class="ugc-my-name" title="${pi(ve)}">${pi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${pi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${pi(K.id)}">删除</button>
          </div>
        </div>
      `)}),S.forEach(K=>{let ge=vs(K.propType),ve=K.note?`${ge.label}（${K.note}）`:ge.label;oe.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${ge.icon}</span>
            <span class="ugc-my-name" title="${pi(ve)}">${pi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${pi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${pi(K.id)}">删除</button>
          </div>
        </div>
      `)}),L.innerHTML=oe.join("")}function we(){me=null,fe=null,re=null,le=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),b&&(b.style.display="none"),He()}function Ge(X){Z=X,o.forEach(R=>R.classList.toggle("active",R.dataset.ugcTab===X)),l&&(l.style.display=X==="home"?"block":"none"),c&&(c.style.display=X==="prop"?"block":"none"),He()}function He(){if(h)if(me){let X=re&&re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${X}：可改头像/文字，也可双击地图换位置，改完点「保存修改」`}else if(re){let X=re.buildingName?`（${re.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${X}，填写下方信息后点「挂上我家门牌」（也可重新双击地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里双击你家所在的房子或院子位置";if(v){let X=vs(G);fe?v.textContent=`✏️ 正在修改「${X.icon} ${X.label}」：可换物件样式/改角度/改备注，双击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:v.textContent=`👆 当前已选「${X.icon} ${X.label}」，双击 3D 大院里的任意地面即可种下/摆放！`}}async function Ke(X=!0){try{let R=await fetch("/api/ugc",{headers:Se(),cache:"no-store"}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"加载失败");return Ee={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]},be(),e&&e(Ee),Ee}catch(R){return!X&&i&&i(`加载玩家标注失败：${R.message}`),Ee}}function We(X){X&&(he(),n&&!Ve&&n(),fe=null,b&&(b.style.display="none"),me=X.id,se=X.avatar||"boy",re={u:X.u,v:X.v,y:X.y||4.2,buildingName:X.buildingName||""},d&&(d.value=X.name||""),u&&(u.value=X.address||""),g&&(g.value=X.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),ye(),Ge("home"),d&&d.focus())}function lt(X){X&&(he(),n&&!Ve&&n(),me=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),fe=X.id,G=X.propType||"ugc_poplar",le={u:X.u,v:X.v},M&&(M.value=X.author||""),E&&(E.value=X.note||""),x&&(x.value=String(Math.round((X.rot||0)*180/Math.PI))),b&&(b.style.display="flex"),Q(),Ge("prop"))}async function q(){if(_e)return;if(!re){i("请先在 3D 大院画面里点一下你家所在的位置");return}let X=d.value.trim(),R=u.value.trim(),S=g.value.trim();if(!X){i("请填写你的称呼或家庭名称"),d.focus();return}_e=!0,y.disabled=!0,y.textContent=me?"保存中…":"提交中…";try{let V={name:X,address:R,story:S,avatar:se,u:re.u,v:re.v,y:re.y,buildingName:re.buildingName||""};if(me){let oe=await fetch(`/api/ugc/home/${encodeURIComponent(me)}`,{method:"PUT",headers:Se(me,{"Content-Type":"application/json"}),body:JSON.stringify(V)}),K=await oe.json();if(!oe.ok||!K.ok)throw new Error(K.error||"修改失败");let ge=Ee.homes.findIndex(ve=>ve.id===me);ge>=0&&(Ee.homes[ge]=K.item),d.value="",u.value="",g.value="",we(),be(),e&&e(Ee),i(`✅ 已更新「${K.item.name}」的家庭门牌！`)}else{let oe=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(V)}),K=await oe.json();if(!oe.ok||!K.ok)throw new Error(K.error||"保存失败");K.editToken&&em(K.item.id,K.editToken),Ee.homes.unshift(K.item),re=null,d.value="",u.value="",g.value="",He(),be(),e&&e(Ee),i(`🏡 已挂上「${K.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(V){i(`操作失败：${V.message}`)}finally{_e=!1,y.disabled=!1,y.textContent=me?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function gt(){if(_e||!fe)return;let X=vs(G),R=M?M.value.trim():"",S=E?E.value.trim():"",V=(Number(x?x.value:0)||0)*Math.PI/180;_e=!0,_&&(_.disabled=!0,_.textContent="保存中…");try{let oe={propType:G,author:R||"热心老街坊",note:S,rot:V};le&&(oe.u=le.u,oe.v=le.v);let K=await fetch(`/api/ugc/prop/${encodeURIComponent(fe)}`,{method:"PUT",headers:Se(fe,{"Content-Type":"application/json"}),body:JSON.stringify(oe)}),ge=await K.json();if(!K.ok||!ge.ok)throw new Error(ge.error||"修改失败");let ve=Ee.props.findIndex(ce=>ce.id===fe);ve>=0&&(Ee.props[ve]=ge.item),we(),be(),e&&e(Ee),i(`✅ 已更新「${X.icon} ${X.label}」！`)}catch(oe){i(`修改失败：${oe.message}`)}finally{_e=!1,_&&(_.disabled=!1,_.textContent="💾 保存物件修改")}}async function $e(X,R){if(_e)return!1;let S=vs(G),V=M?M.value.trim():"",oe=E?E.value.trim():"",K=(Number(x?x.value:0)||0)*Math.PI/180;_e=!0;try{let ge=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:G,author:V||"热心老街坊",note:oe,u:X,v:R,rot:K})}),ve=await ge.json();if(!ge.ok||!ve.ok)throw new Error(ve.error||"摆放失败");return ve.editToken&&em(ve.item.id,ve.editToken),Ee.props.unshift(ve.item),be(),e&&e(Ee),i(`已添置「${S.icon} ${S.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(ge){return i(`添置失败：${ge.message}`),!1}finally{_e=!1}}async function xt(X,R){if(window.confirm("确认删除你添加的这一项吗？"))try{let S=await fetch(`/api/ugc/${X}/${encodeURIComponent(R)}`,{method:"DELETE",headers:Se(R)}),V=await S.json();if(!S.ok||!V.ok)throw new Error(V.error||"删除失败");CM(R),X==="home"?(Ee.homes=Ee.homes.filter(oe=>oe.id!==R),me===R&&we()):(Ee.props=Ee.props.filter(oe=>oe.id!==R),fe===R&&we()),Ce&&Ce.item&&Ce.item.id===R&&he(),be(),e&&e(Ee),i("已删除你添加的内容")}catch(S){i(`删除失败：${S.message}`)}}function Re(X){if(!H||!X)return;Ce={kind:"home",item:X};let R=Mr(X.avatar);I.textContent=R.emoji,I.style.background=R.bg,B.textContent=X.name,Y.textContent=[X.address,X.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",D.innerHTML=X.story?pi(X.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',J.textContent=X.updatedAt?`标注于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`标注于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ne(X.id)?"flex":"none"),H.classList.add("open")}function ee(X){if(!H||!X)return;Ce={kind:"prop",item:X};let R=vs(X.propType);I.textContent=R.icon,I.style.background="#e8f5ee",B.textContent=R.label,Y.textContent=`由「${X.author||"热心老街坊"}」添置`,D.innerHTML=X.note?pi(X.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${R.desc}，让老厂大院更有烟火气。</span>`,J.textContent=X.updatedAt?`添置于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`添置于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ne(X.id)?"flex":"none"),H.classList.add("open")}function he(){Ce=null,H&&H.classList.remove("open")}return o.forEach(X=>{X.onclick=()=>Ge(X.dataset.ugcTab)}),f&&f.addEventListener("click",X=>{let R=X.target.closest("[data-avatar]");R&&(se=R.getAttribute("data-avatar"),ye())}),m&&m.addEventListener("click",X=>{let R=X.target.closest("[data-proptype]");R&&(G=R.getAttribute("data-proptype"),Q(),He())}),y&&(y.onclick=q),p&&(p.onclick=()=>{d.value="",u.value="",g.value="",we()}),_&&(_.onclick=gt),w&&(w.onclick=()=>we()),a&&(a.onclick=()=>{t&&t()}),z&&(z.onclick=he),O&&(O.onclick=()=>{Ce&&(Ce.kind==="home"?We(Ce.item):lt(Ce.item))}),W&&(W.onclick=()=>{Ce&&xt(Ce.kind,Ce.item.id)}),L&&L.addEventListener("click",X=>{let R=X.target.closest("[data-my-loc]");if(R&&s){let[oe,K]=R.getAttribute("data-my-loc").split(",").map(Number);s(oe,K);return}let S=X.target.closest("[data-my-edit]");if(S){let[oe,K]=S.getAttribute("data-my-edit").split(":"),ve=(oe==="home"?Ee.homes:Ee.props).find(ce=>ce.id===K);ve&&(oe==="home"?We(ve):lt(ve));return}let V=X.target.closest("[data-my-del]");if(V){let[oe,K]=V.getAttribute("data-my-del").split(":");xt(oe,K)}}),ye(),Q(),Ge("home"),{show(X){Ve=!!X,r&&r.classList.toggle("open",Ve),Ve?be():we(),He()},isOpen:()=>Ve,getActiveTab:()=>Z,getState:()=>Ee,reload:Ke,openHomeDetail:Re,openPropDetail:ee,closeDetail:he,handleMapPick({u:X,v:R,y:S,buildingName:V}){return Ve?Z==="home"?(re={u:X,v:R,y:S||4.2,buildingName:V||""},He(),i(me?"已更新门牌新位置，点击「保存我家修改」生效":V?`已选中「${V}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),d&&d.focus(),!0):Z==="prop"?fe?(le={u:X,v:R},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):($e(X,R),!0):!1:!1}}}var Ad,Cd,Pd,RM,AM,Id=Oi(()=>{Ad="hhht_my_ugc_tokens_v1",Cd=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Pd=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],RM=new Map(Cd.map(i=>[i.key,i])),AM=new Map(Pd.map(i=>[i.type,i]))});function bt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pc(i){return bt(i).replace(/\r?\n/g,"<br>")}function im({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:r,onRenameBuildingPin:a,onAdminAuthChanged:o}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),f=document.getElementById("guestbookOverlay"),d=document.getElementById("closeGuestbookBtn"),u=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),M=document.getElementById("btnAdminLoginSubmit"),E=document.getElementById("btnAdminLoginCancel"),x=document.getElementById("gbAdminTabs"),v=document.querySelectorAll(".gb-admin-tab"),b=document.getElementById("gbMessagesView"),_=document.getElementById("gbAdminHomesView"),w=document.getElementById("gbAdminPropsView"),P=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),L=document.getElementById("gbAdminHomesList"),H=document.getElementById("gbAdminPropsList"),z=document.getElementById("gbAdminRoamersList"),I=document.getElementById("gbAdminPinsList"),B=document.getElementById("gbAdminPinSearch"),Y=document.getElementById("gbForm"),D=document.getElementById("gbName"),J=document.getElementById("gbContent"),N=document.getElementById("gbSubmitBtn"),O=document.getElementById("gbList"),W=document.getElementById("gbListCount"),Z=sessionStorage.getItem(fc)||"",se=!1,G="messages",re=null,le=[],me={homes:[],props:[],roamers:[]},fe=null,Ce=!1;function Ve(ee={}){let he={...ee};return Z&&(he.Authorization=`Bearer ${Z}`),he}function _e(ee){G=ee,v.forEach(he=>he.classList.toggle("active",he.dataset.adminTab===ee)),b&&(b.style.display=ee==="messages"?"flex":"none"),_&&(_.style.display=ee==="homes"?"flex":"none"),A&&(A.style.display=ee==="pins"?"flex":"none"),w&&(w.style.display=ee==="props"?"flex":"none"),P&&(P.style.display=ee==="roamers"?"flex":"none"),ee==="pins"&&Q()}function Ee(){u&&(u.style.display=se?"none":"inline-flex"),g&&(g.style.display=se?"inline-flex":"none"),se&&p&&(p.style.display="none"),x&&(x.style.display=se?"flex":"none"),c&&(c.classList.toggle("is-admin",se),c.innerHTML=se?"🛡️<span>管理</span>":"🔑<span>管理</span>",c.title=se?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),se||_e("messages"),o&&o(se)}function Se(){let ee=le.filter(K=>!K.hidden).length;if(h&&(h.textContent=ee>99?"99+":String(ee),h.style.display=ee>0?"inline-flex":"none"),W){let K=le.filter(ge=>ge.hidden).length;W.textContent=se&&K>0?`共 ${le.length} 条（含 ${K} 条已屏蔽）`:`共 ${le.length} 条留言`}let he=document.querySelector('[data-admin-tab="messages"]'),X=document.querySelector('[data-admin-tab="homes"]'),R=document.querySelector('[data-admin-tab="pins"]'),S=document.querySelector('[data-admin-tab="props"]'),V=document.querySelector('[data-admin-tab="roamers"]'),oe=n?n().filter(K=>K.visible).length:0;he&&(he.textContent=`💬 留言 (${le.length})`),X&&(X.textContent=`🏡 家庭标签 (${me.homes.length})`),R&&(R.textContent=`🏷️ 建筑标签 (${oe})`),S&&(S.textContent=`🌱 玩家物件 (${me.props.length})`),V&&(V.textContent=`🚶 溜达小人 (${me.roamers.length})`)}function ne(){if(Se(),!!O){if(le.length===0){O.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}O.innerHTML=le.map(ee=>{let he=se&&ee.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",X=se?`
          <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-hide-msg="${bt(ee.id)}">
            ${ee.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${bt(ee.id)}">删除</button>
        `:"",R="";ee.adminReply?R=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${bt(ee.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${pc(ee.adminReply)}</div>
          </div>
        `:se||(R='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let S="";return se&&(fe===ee.id?S=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${bt(ee.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${bt(ee.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${bt(ee.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:S=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${bt(ee.id)}">
                ${ee.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${ee.hidden?"is-hidden":""}" data-id="${bt(ee.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${bt((ee.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${bt(ee.name)}</strong>
              ${he}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${bt(ee.createdAt||"")}</span>
              ${X}
            </div>
          </div>
          <div class="gb-item-content">${pc(ee.content)}</div>
          ${R}
          ${S}
        </article>
      `}).join("")}}function ye(){Se(),L&&(me.homes.length?L.innerHTML=me.homes.map(ee=>{let he=Mr(ee.avatar),X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${he.bg}">${he.emoji}</span>
                  <strong class="gb-author-name">${bt(ee.name)}</strong>
                  ${ee.address?`<span class="gb-contact-chip">${bt(ee.address)}</span>`:""}
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${ee.u}" data-locate-v="${ee.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="home:${bt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${bt(ee.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${ee.story?pc(ee.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):L.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),H&&(me.props.length?H.innerHTML=me.props.map(ee=>{let he=vs(ee.propType),X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${he.icon}</span>
                  <strong class="gb-author-name">${he.label}</strong>
                  <span class="gb-contact-chip">by ${bt(ee.author||"热心老街坊")}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${ee.u}" data-locate-v="${ee.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="prop:${bt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${bt(ee.id)}">删除</button>
                </div>
              </div>
              ${ee.note?`<div class="gb-item-content">${pc(ee.note)}</div>`:""}
            </article>
          `}).join(""):H.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),z&&(me.roamers.length?z.innerHTML=me.roamers.map(ee=>{let he=Ms[ee.style]||Ms.blue,X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${he.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${bt(ee.name)}</strong>
                  <span class="gb-contact-chip">${bt(he.label)}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="roamer:${bt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${bt(ee.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):z.innerHTML='<div class="gb-empty">目前仅有常驻「小强」在院里溜达，还没有其他老街坊派出小人。</div>'),Q()}function Q(){if(!I||!n)return;let ee=(B?B.value:"").trim().toLowerCase(),he=n(),X=ee?he.filter(R=>(R.label||"").toLowerCase().includes(ee)||(R.name||"").toLowerCase().includes(ee)||(R.zone||"").toLowerCase().includes(ee)):he;if(!X.length){I.innerHTML=`<div class="gb-empty">${ee?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}I.innerHTML=X.map(R=>{let S=R.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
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
      `}).join("")}async function be(ee=!1){try{let[he,X]=await Promise.all([fetch("/api/guestbook",{headers:Ve(),cache:"no-store"}),fetch("/api/ugc",{headers:Ve(),cache:"no-store"})]),R=await he.json();if(!he.ok||!R.ok)throw new Error(R.error||"加载失败");if(se=!!R.isAdmin,!se&&Z&&(Z="",sessionStorage.removeItem(fc)),le=Array.isArray(R.messages)?R.messages:[],X.ok){let S=await X.json();S&&S.ok&&(me={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]})}Ee(),ne(),se&&ye()}catch(he){!ee&&i&&i(`留言板加载失败：${he.message}`)}}async function we(ee){if(ee.preventDefault(),Ce)return;let he=D.value.trim(),X=J.value.trim();if(!he){i("请填写你的名字或称呼"),D.focus();return}if(X.length<2){i("请至少写 2 个字"),J.focus();return}Ce=!0,N.disabled=!0,N.textContent="提交中…";try{let R=await fetch("/api/guestbook",{method:"POST",headers:Ve({"Content-Type":"application/json"}),body:JSON.stringify({name:he,content:X})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"提交失败");le.unshift(S.message),D.value="",J.value="",ne(),i("留言成功！管理员看到后会为您回复")}catch(R){i(`提交失败：${R.message}`)}finally{Ce=!1,N.disabled=!1,N.textContent="📮 发留言"}}async function Ge(){let ee=m.value.trim();if(!ee){i("请输入管理员口令"),m.focus();return}M.disabled=!0;try{let he=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:ee})}),X=await he.json();if(!he.ok||!X.ok)throw new Error(X.error||"口令错误");Z=X.token,sessionStorage.setItem(fc,Z),m.value="",await be(!0),e&&e(),re?(_e(re),re=null):_e("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(he){i(he.message||"口令验证失败"),m.select()}finally{M.disabled=!1}}async function He(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:Ve()})}catch{}Z="",se=!1,fe=null,sessionStorage.removeItem(fc),await be(!0),e&&e(),i("已退出管理员模式")}async function Ke(ee,he){let X=String(he||"").trim();if(!X){i("请输入回复内容");return}try{let R=await fetch(`/api/guestbook/${encodeURIComponent(ee)}/reply`,{method:"POST",headers:Ve({"Content-Type":"application/json"}),body:JSON.stringify({reply:X})}),S=await R.json();if(!R.ok||!S.ok)throw new Error(S.error||"回复失败");let V=le.findIndex(oe=>oe.id===ee);V>=0&&(le[V]=S.message),fe=null,ne(),i("管理员回复已发布")}catch(R){i(`回复失败：${R.message}`)}}async function We(ee){try{let he=await fetch(`/api/guestbook/${encodeURIComponent(ee)}/hide`,{method:"POST",headers:Ve({"Content-Type":"application/json"}),body:JSON.stringify({})}),X=await he.json();if(!he.ok||!X.ok)throw new Error(X.error||"操作失败");let R=le.findIndex(S=>S.id===ee);R>=0&&(le[R]=X.message),ne(),i(X.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(he){i(`操作失败：${he.message}`)}}async function lt(ee){if(window.confirm("确认彻底删除这条留言吗？"))try{let he=await fetch(`/api/guestbook/${encodeURIComponent(ee)}`,{method:"DELETE",headers:Ve()}),X=await he.json();if(!he.ok||!X.ok)throw new Error(X.error||"删除失败");le=le.filter(R=>R.id!==ee),ne(),i("已彻底删除该留言")}catch(he){i(`删除失败：${he.message}`)}}async function q(ee,he){try{let X=await fetch(`/api/ugc/${ee}/${encodeURIComponent(he)}/hide`,{method:"POST",headers:Ve({"Content-Type":"application/json"}),body:JSON.stringify({})}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"操作失败");let S=ee==="home"?me.homes:ee==="prop"?me.props:me.roamers,V=S.findIndex(oe=>oe.id===he);V>=0&&(S[V]=R.item),ye(),e&&e(),i(R.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(X){i(`操作失败：${X.message}`)}}async function gt(ee,he){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let X=await fetch(`/api/ugc/${ee}/${encodeURIComponent(he)}`,{method:"DELETE",headers:Ve()}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"删除失败");ee==="home"?me.homes=me.homes.filter(S=>S.id!==he):ee==="prop"?me.props=me.props.filter(S=>S.id!==he):me.roamers=me.roamers.filter(S=>S.id!==he),ye(),e&&e(),i("已彻底删除")}catch(X){i(`删除失败：${X.message}`)}}function $e(ee=null){f&&(f.classList.add("open"),be(!1).then(()=>{se&&ee&&_e(ee)}))}function xt(ee="homes"){f&&(f.classList.add("open"),re=ee,be(!1).then(()=>{se?(_e(ee),re=null):p&&(p.style.display="flex",m&&m.focus())}))}function Re(){f&&(f.classList.remove("open"),fe=null,re=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>$e("messages")),c&&(c.onclick=()=>xt("homes")),B&&B.addEventListener("input",Q),d&&(d.onclick=Re),f&&f.addEventListener("click",ee=>{ee.target===f&&Re()}),window.addEventListener("keydown",ee=>{ee.key==="Escape"&&f&&f.classList.contains("open")&&Re()}),Y&&Y.addEventListener("submit",we),v.forEach(ee=>{ee.onclick=()=>_e(ee.dataset.adminTab)}),u&&p&&(u.onclick=()=>{let ee=p.style.display==="flex";p.style.display=ee?"none":"flex",!ee&&m&&m.focus()}),E&&p&&(E.onclick=()=>{p.style.display="none"}),M&&(M.onclick=Ge),m&&m.addEventListener("keydown",ee=>{ee.key==="Enter"&&(ee.preventDefault(),Ge())}),y&&(y.onclick=He),O&&O.addEventListener("click",ee=>{let he=ee.target.closest("[data-open-reply]");if(he&&se){fe=he.getAttribute("data-open-reply"),ne();let V=O.querySelector(`[data-reply-input="${CSS.escape(fe)}"]`);V&&V.focus();return}if(ee.target.closest("[data-reply-cancel]")){fe=null,ne();return}let X=ee.target.closest("[data-reply-save]");if(X&&se){let V=X.getAttribute("data-reply-save"),oe=O.querySelector(`[data-reply-input="${CSS.escape(V)}"]`);Ke(V,oe?oe.value:"");return}let R=ee.target.closest("[data-hide-msg]");if(R&&se){We(R.getAttribute("data-hide-msg"));return}let S=ee.target.closest("[data-del-id]");S&&se&&lt(S.getAttribute("data-del-id"))}),[L,H,z,I].forEach(ee=>{ee&&ee.addEventListener("click",async he=>{let X=he.target.closest("[data-locate-u]");if(X&&t){let ge=Number(X.getAttribute("data-locate-u")),ve=Number(X.getAttribute("data-locate-v"));Re(),t(ge,ve);return}let R=he.target.closest("[data-pin-del]");if(R&&se&&s){let ge=R.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(ge)&&(Se(),Q());return}let S=he.target.closest("[data-pin-restore]");if(S&&se&&r){let ge=S.getAttribute("data-pin-restore");await r(ge)&&(Se(),Q());return}let V=he.target.closest("[data-pin-rename]");if(V&&se&&a){let ge=V.getAttribute("data-pin-rename"),ve=V.getAttribute("data-pin-cur")||"",ce=window.prompt("请输入新的建筑标签名称（1~20字）：",ve);if(ce===null)return;let de=ce.trim();if(!de||de.length>20){i("标签名称需为 1~20 字");return}await a(ge,de)&&(Se(),Q());return}let oe=he.target.closest("[data-ugc-hide]");if(oe&&se){let[ge,ve]=oe.getAttribute("data-ugc-hide").split(":");q(ge,ve);return}let K=he.target.closest("[data-ugc-del]");if(K&&se){let[ge,ve]=K.getAttribute("data-ugc-del").split(":");gt(ge,ve)}})}),be(!0),{open:$e,openAdminDesk:xt,close:Re,reload:()=>be(!0),refreshPins:Q}}var fc,sm=Oi(()=>{Id();Rd();fc="hhht_guestbook_admin_token"});function PM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0,l=0,c=0,h=0,f=0,d=0,u=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,f=.55*f+p*.5329522,d=-.7616*d-p*.016898,a[y]=(o+l+c+h+f+d+u+p*.5362)*.06,u=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function rm({showToast:i}){let e=new Audio;e.preload="none",e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline","");let t=null,n=null,s=null,r=!1,a=[],o=null,l=null,c=null,h=null,f=null,d=!1,u=!1,g=!1,y=0,p=-1,m=!0,M=!0,E=.5,x=.38,v="summer",b=document.getElementById("btnAudioToggle"),_=document.getElementById("audioFabLabel"),w=document.getElementById("audioPanel"),P=document.getElementById("closeAudioPanelBtn"),A=document.getElementById("btnAudioPlayPause"),L=document.getElementById("btnAudioPrev"),H=document.getElementById("btnAudioNext"),z=document.getElementById("audioTrackTitle"),I=document.getElementById("audioTrackSub"),B=document.getElementById("chkAudioMusic"),Y=document.getElementById("chkAudioLeaves"),D=document.getElementById("rngAudioMusic"),J=document.getElementById("rngAudioLeaves");function N(){if(t)return t;let _e=window.AudioContext||window.webkitAudioContext;return _e?(t=new _e,n=t.createGain(),n.gain.value=M?x:0,n.connect(t.destination),s=PM(t,7),t):null}function O(){if(!M)return;let _e=N();if(!_e||(_e.state==="suspended"&&_e.resume().catch(()=>{}),r))return;r=!0,a=[],l=_e.createGain(),l.gain.value=.36,f=_e.createStereoPanner?_e.createStereoPanner():null,f?(l.connect(f),f.connect(n)):l.connect(n);let Ee=_e.createBufferSource();Ee.buffer=s,Ee.loop=!0,c=_e.createBiquadFilter(),c.type="bandpass",c.frequency.value=2850,c.Q.value=1.15;let Se=_e.createGain();Se.gain.value=.65,Ee.connect(c),c.connect(Se),Se.connect(l);let ne=_e.createBufferSource();ne.buffer=s,ne.loop=!0,h=_e.createBiquadFilter(),h.type="bandpass",h.frequency.value=820,h.Q.value=.85;let ye=_e.createGain();ye.gain.value=.42,ne.connect(h),h.connect(ye),ye.connect(l),Ee.start(0,.2),ne.start(0,2.4),a.push(Ee,ne);let Q=()=>{if(!r||!t)return;let be=t.currentTime,we=.48+.24*Math.sin(be*.41)+.16*Math.sin(be*.19+1.4)+.1*Math.sin(be*.93+.7),Ge=Math.max(.16,Math.min(1,we)),He=2650,Ke=760,We=1;v==="autumn"?(He=3100,Ke=880,We=1.12):v==="winter"?(He=1650,Ke=520,We=.78):v==="dusk"&&(He=2350,Ke=680,We=.94),l&&l.gain.setTargetAtTime(Ge*.56*We,be,.18),c&&c.frequency.setTargetAtTime(He+Ge*900,be,.2),h&&h.frequency.setTargetAtTime(Ke+Ge*300,be,.25),f&&f.pan.setTargetAtTime(Math.sin(be*.23)*.42,be,.3),o=requestAnimationFrame(Q)};o=requestAnimationFrame(Q)}function W(){r=!1,o&&(cancelAnimationFrame(o),o=null),a.forEach(_e=>{try{_e.stop()}catch{}}),a=[]}function Z(){e.volume=m?Math.max(0,Math.min(1,E)):0,t&&n&&n.gain.setTargetAtTime(M?x:1e-4,t.currentTime,.12)}function se(){let _e=zo[y];b&&(b.classList.toggle("playing",d),b.title=d?`正在播放：${_e.title}`:"怀旧口琴音乐盒（6首自动循环 · 音量50%）"),_&&(_.textContent=d?"演奏":"音乐"),A&&(A.textContent=d?"⏸ 暂停":"▶ 播放"),z&&(z.textContent=_e.title),I&&(I.textContent=_e.subtitle)}function G(_e=!0){let Ee=zo[y];if(p!==y||!e.src)e.src=Ee.src,p=y;else if(_e)try{e.currentTime=0}catch{}Z(),se()}function re(){g&&(g=!1,window.removeEventListener("pointerdown",le,!0),window.removeEventListener("touchstart",le,!0),window.removeEventListener("keydown",le,!0))}function le(){re(),!(u||d)&&fe(!0)}function me(){g||u||(g=!0,window.addEventListener("pointerdown",le,!0),window.addEventListener("touchstart",le,!0),window.addEventListener("keydown",le,!0))}async function fe(_e=!1){u=!1,G(!1),Z();try{return await e.play(),d=!0,re(),M&&O(),se(),!0}catch{return d=!1,se(),_e?me():i&&i("请点击「▶ 播放」开启口琴音乐"),!1}}function Ce(_e=!0){_e&&(u=!0,re()),d=!1;try{e.pause()}catch{}W(),se()}function Ve(_e,Ee=!1){y=(y+_e+zo.length)%zo.length,G(!0),d||!u?fe(Ee):se(),!Ee&&i&&i(`🎵 已切换：${zo[y].title}`)}return e.addEventListener("ended",()=>{u||Ve(1,!0)}),e.addEventListener("error",()=>{!d||u||setTimeout(()=>{u||Ve(1,!0)},800)}),b&&w&&(b.onclick=_e=>{_e.stopPropagation();let Ee=!w.classList.contains("open");w.classList.toggle("open",Ee),!d&&Ee&&fe(!1)}),P&&w&&(P.onclick=()=>w.classList.remove("open")),A&&(A.onclick=()=>{d?Ce(!0):fe(!1)}),L&&(L.onclick=()=>Ve(-1)),H&&(H.onclick=()=>Ve(1)),B&&(B.onchange=()=>{m=B.checked,Z()}),Y&&(Y.onchange=()=>{M=Y.checked,M&&d?O():W(),Z()}),D&&(D.value=String(Math.round(E*100)),D.oninput=()=>{E=Math.max(0,Math.min(1,Number(D.value)/100)),Z()}),J&&(J.value=String(Math.round(x*100)),J.oninput=()=>{x=Math.max(0,Math.min(1,Number(J.value)/100)),Z()}),document.addEventListener("pointerdown",_e=>{!w||!w.classList.contains("open")||w.contains(_e.target)||b&&b.contains(_e.target)||w.classList.remove("open")}),document.addEventListener("WeixinJSBridgeReady",()=>{!u&&!d&&fe(!0)},!1),se(),{startAutoPlay:()=>{!u&&!d&&fe(!0)},setSeason:_e=>{v=_e||"summer"},isPlaying:()=>d,play:()=>fe(!1),pause:()=>Ce(!0)}}var zo,om=Oi(()=>{zo=[{id:"houlai",title:"后来 · 口琴演奏",subtitle:"吹口琴的小园园 · 怀旧口琴独奏 (1/6)",src:"./assets/music/01_houlai.mp3"},{id:"canon",title:"卡农 Canon · 口琴演奏",subtitle:"经典治愈旋律 · 吹口琴的小园园 (2/6)",src:"./assets/music/02_canon.mp3"},{id:"xiayu",title:"下雨的时候 · 口琴演奏",subtitle:"如诗如梦的时光 · 吹口琴的小园园 (3/6)",src:"./assets/music/03_xiayu.mp3"},{id:"silence_full",title:"寂静之声 · 口琴完整版",subtitle:"经典怀旧口琴演奏 (4/6)",src:"./assets/music/04_silence_full.mp3"},{id:"silence_graduate",title:"寂静之声 · 毕业生主题曲",subtitle:"吹口琴的小园园 · 经典口琴演绎 (5/6)",src:"./assets/music/05_silence_graduate.mp3"},{id:"houhuiwuqi",title:"后会无期 · 口琴演奏",subtitle:"吹口琴的小园园 · 告别与重逢 (6/6)",src:"./assets/music/06_houhuiwuqi.mp3"}]});var pv=jm(()=>{Fo();Ap();Rd();bd();sm();om();Id();var Nd="hhht_machine_tool_2004_v30",IM=document.getElementById("canvasWrap"),Gn=new $r;Gn.background=new Qe(15722712);Gn.fog=new Yr(15722712,72e-5);var At=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);At.position.set(295,290,325);var Ac=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),Gt;try{Gt=new Bo({antialias:!Ac,powerPreference:"high-performance"})}catch{Gt=new Bo({antialias:!1})}Gt.setSize(window.innerWidth,window.innerHeight);Gt.setPixelRatio(Math.min(window.devicePixelRatio||1,Ac?1.5:2));Gt.shadowMap.enabled=!0;Gt.shadowMap.type=gl;Gt.toneMapping=So;Gt.toneMappingExposure=1.06;IM.appendChild(Gt.domElement);var Bt=new hc(At,Gt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.07;Bt.maxPolarAngle=Math.PI/2-.04;Bt.minDistance=16;Bt.maxDistance=880;Bt.screenSpacePanning=!1;Bt.zoomToCursor=!0;Bt.mouseButtons={LEFT:Kn.PAN,MIDDLE:Kn.ROTATE,RIGHT:null};Bt.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};Bt.rotateSpeed=.78;Bt.panSpeed=.95;Bt.target.set(0,0,10);var yc=new go(16775659,10195070,.92);Gn.add(yc);var Ln=new _o(16773590,1.45);Ln.position.set(220,310,190);Ln.castShadow=!0;var am=Ac?1024:2048;Ln.shadow.mapSize.set(am,am);Ln.shadow.camera.near=40;Ln.shadow.camera.far=1100;var Cc=360;Ln.shadow.camera.left=-Cc;Ln.shadow.camera.right=Cc;Ln.shadow.camera.top=Cc;Ln.shadow.camera.bottom=-Cc;Ln.shadow.bias=-45e-5;Gn.add(Ln);var yi=null,nt=null,Ot="orbit",Pc="summer",Wo=.52,_c=!1,Sm=!0,Bd=!0,Tm=null,Vo=null,$t=new Ue,ji=new Ue,bs=new Ue,ot=new Ue,Ud=new Ue;Gn.add($t,ji,bs,ot,Ud);var Ec=[],Ni={homes:[],props:[]},pn=null,Fd=null,ts=null,Kt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},Mc=new Map,mc=[],Go=[],pt={players:[],ball:null,ballPos:new F,ballTarget:new F,ballStart:new F,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Od=[],Cr=[],kd=[],zd=[],Sr={jumpRope:null,rubberBand:null,hideSeek:null},As={fireworks:null,marbles:null,chickenFights:[]},ni={barsPlayers:[],ringsPlayer:null,spectators:[]},zn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},Gd=[],bc="admin_panqiang",Vd="hhht_my_roamer_v1",lm=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],mt={agents:[],stops:[],followedId:null};function ns(){try{let i=localStorage.getItem(Vd);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function Xo(i){try{i?localStorage.setItem(Vd,JSON.stringify(i)):localStorage.removeItem(Vd)}catch{}}function ws(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Me={mesh:null,pos:new F(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},sn=null;function LM(i){for(;$t.children.length;)$t.remove($t.children[0]);let e=i.meta.worldSize||600,t=new Lt(e*4,e*4),n=new U({color:15196105}),s=new T(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,$t.add(s),Fd=s;let r=new T(new j(e+12,8,e+12),new U({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,$t.add(r);let a=new T(new Lt(e,e),new U({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},$t.add(a),pn=new T(new Lt(e,e),new U({color:16777215,transparent:!0,opacity:Wo,depthWrite:!1})),pn.rotation.x=-Math.PI/2,pn.position.y=.04,pn.receiveShadow=!0,pn.visible=!1,pn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},$t.add(pn);let o=new U({color:12367528,transparent:!0,opacity:.72}),l=new U({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let x=Fe(E.u1,E.v1,e),v=Fe(E.u2,E.v2,e),b=v.x-x.x,_=v.z-x.z,w=Math.hypot(b,_),P=new T(new Lt(E.width||10,w),E.style==="avenue"?o:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(b,_),P.position.set((x.x+v.x)/2,.09,(x.z+v.z)/2),P.receiveShadow=!0,$t.add(P)});let c=Hp(),h=Np(),f=Bp();(i.zones||[]).forEach(E=>{let x=((E.u1+E.u2)/2-.5)*e,v=((E.v1+E.v2)/2-.5)*e,b=Math.abs(E.u2-E.u1)*e,_=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let w=new T(new Lt(b,_),new U({map:c,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="basketball_courts"){let w=new T(new Lt(b,_),new U({map:h,transparent:!0,opacity:.94}));w.rotation.x=-Math.PI/2,w.position.set(x,.15,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="coal_yard"){let w=new T(new Lt(b,_),new U({map:f,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="plaza"){let w=new T(new Lt(b,_),new U({color:14274487,transparent:!0,opacity:.8}));w.rotation.x=-Math.PI/2,w.position.set(x,.12,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="triangle_garden"){let w=new En;w.moveTo(-b/2,-_/2),w.lineTo(b/2,-_/2),w.lineTo(b/2,_/2),w.closePath();let P=new On(w,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let A=new U({color:6786902});Kt.foliageMaterials.push(A);let L=new T(P,A);L.position.set(x,.55,v),L.receiveShadow=!0,$t.add(L)}});let d=Pp(),u=new U({color:9585461}),g=new U({color:8614760}),y=3,p=(E,x,v,b)=>{let _=Fe(E,x,e),w=Fe(v,b,e),P=w.x-_.x,A=w.z-_.z,L=Math.hypot(P,A);if(L<1)return;let H=d.clone();H.needsUpdate=!0,H.repeat.set(Math.max(1,Math.round(L/8)),1);let z=new U({map:H}),I=new T(new j(.65,y,L),[z,z,g,u,u,u]);I.position.set((_.x+w.x)/2,y/2,(_.z+w.z)/2),I.rotation.y=Math.atan2(P,A),I.castShadow=!0,I.receiveShadow=!0,$t.add(I);let B=Math.max(2,Math.floor(L/12)+1),Y=new j(.95,y+.18,.95);for(let D=0;D<B;D++){let J=D/(B-1),N=new T(Y,u);N.position.set(_.x+P*J,(y+.18)/2,_.z+A*J),N.castShadow=!0,$t.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,x,v,b,_=2.2)=>{let w=Fe(E,x,e),P=Fe(v,b,e),A=P.x-w.x,L=P.z-w.z,H=Math.hypot(A,L);if(H<.8)return;let z=d.clone();z.needsUpdate=!0,z.repeat.set(Math.max(1,Math.round(H/7)),1);let I=new U({map:z}),B=new T(new j(.45,_,H),[I,I,g,u,u,u]);B.position.set((w.x+P.x)/2,_/2,(w.z+P.z)/2),B.rotation.y=Math.atan2(A,L),B.castShadow=!0,B.receiveShadow=!0,$t.add(B);let Y=Math.max(2,Math.floor(H/10)+1),D=new j(.68,_+.14,.68);for(let J=0;J<Y;J++){let N=J/(Y-1),O=new T(D,u);O.position.set(w.x+A*N,(_+.14)/2,w.z+L*N),O.castShadow=!0,$t.add(O)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,x,v,b)=>{let _=Fe(E,x,e),w=Fe(v,b,e),P=w.x-_.x,A=w.z-_.z,L=Math.hypot(P,A);if(L<1)return;let H=new Ue;H.position.set(_.x,0,_.z),H.rotation.y=Math.atan2(P,A);let z=new U({color:12367272}),I=new U({color:10260096}),B=new U({color:12108490}),Y=new T(new j(.42,.55,L),z);Y.position.set(0,.275,L/2),Y.castShadow=!0,Y.receiveShadow=!0,H.add(Y),[.72,1.92,2.28].forEach(G=>{let re=new T(new j(.09,.08,L),B);re.position.set(0,G,L/2),re.castShadow=!0,H.add(re)});let D=Math.max(2,Math.round(L/5)),J=new j(.56,2.55,.56),N=new j(.68,.14,.68);for(let G=0;G<=D;G++){let re=L*G/D,le=new T(J,I);le.position.set(0,1.275,re),le.castShadow=!0;let me=new T(N,z);me.position.set(0,2.6,re),H.add(le,me)}let O=.42,W=new pe(.028,.028,1.9,5),Z=new Qt(.048,.16,4),se=new Mn(.14,.024,5,10);for(let G=.35;G<L-.3;G+=O){let re=G%(L/D);if(re<.34||re>L/D-.34)continue;let le=new T(W,B);le.position.set(0,1.5,G),le.castShadow=!0;let me=new T(Z,B);if(me.position.set(0,2.5,G),H.add(le,me),Math.round(G/O)%2===0){let fe=new T(se,B);fe.rotation.y=Math.PI/2,fe.position.set(0,2.1,G),H.add(fe)}}$t.add(H)})(.866,.339,.965,.339)}function DM(i=null){for(;ji.children.length;)ji.remove(ji.children[0]);Mc.clear(),Kt.litMaterials.length=0,Kt.foliageMaterials.length=0,Kt.snowMeshes.length=0,Kt.billboards.length=0,Kt.flags.length=0,Kt.smokeEmitters.length=0,Kt.lampCones.length=0;let e=nt.meta.worldSize||600;(nt.buildings||[]).forEach(t=>{let n=zp(t,e,Kt);ji.add(n),Mc.set(t.id,n)}),(nt.props||[]).forEach(t=>{let n=Gp(t,e,Kt);ji.add(n)}),Kt.billboards.forEach(t=>{t.visible=Bd}),jd(Pc,!0),i&&Mc.has(i)?Yo(i):ri(),Lc(),Bc(),Ic(),Qd()}function HM(){for(;ot.children.length;)ot.remove(ot.children[0]);Go.length=0;let i=nt.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let a=e[r%e.length],o=Fe(a.u1,a.v1,i),l=Fe(a.u2,a.v2,i),c=ko(!0);ot.add(c),Go.push({mesh:c,points:[o,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Fe(.44,.1,i),Fe(.438,.322,i),Fe(.436,.468,i),Fe(.434,.486,i),Fe(.362,.486,i),Fe(.355,.54,i),Fe(.355,.84,i)],[Fe(.69,.322,i),Fe(.44,.322,i),Fe(.436,.468,i),Fe(.442,.505,i),Fe(.442,.562,i),Fe(.655,.562,i)],[Fe(.18,.322,i),Fe(.436,.322,i),Fe(.436,.468,i),Fe(.432,.486,i),Fe(.358,.486,i),Fe(.354,.562,i),Fe(.18,.562,i)]];for(let r=0;r<14;r++){let a=t[r%t.length],o=ko(!0);ot.add(o);let l=[],c=0;for(let f=0;f<a.length-1;f++){let d=Math.hypot(a[f+1].x-a[f].x,a[f+1].z-a[f].z);l.push(d),c+=d}let h=r%2===0?1:-1;Go.push({mesh:o,points:a,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let a=Fe(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),o=Fe(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=ko(!1);ot.add(l),Go.push({mesh:l,points:[a,o],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}NM(i),UM(i),OM(i),zM(i),VM(i),XM(i),YM(i),ZM(i),ev(i),Me.mesh=ko(!1);let s=new T(new pe(.32,.36,.2,10),new U({color:13191477}));s.position.y=2.18,Me.mesh.add(s),Me.mesh.scale.setScalar(1.3),Me.mesh.position.copy(Me.pos),Me.mesh.visible=!1,Gn.add(Me.mesh)}function NM(i){pt.players=[];let e=Fe(.794,.398,i),t=Fe(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,a=t.z-e.z;pt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:a};let o=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(f,d)=>{d.forEach((u,g)=>{let y=Vp(f,!!u.keeper),p=n+u.rx*r,m=s+u.rz*a;y.position.set(p,0,m),ot.add(y),pt.players.push({mesh:y,team:f,isKeeper:!!u.keeper,homeX:p,homeZ:m,speed:u.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(f==="blue"?.5:0)})})};c("red",o),c("blue",l);let h=Wp();pt.ball=h,pt.ballPos.set(n,.42,s),pt.ballStart.copy(pt.ballPos),pt.ballTarget.set(n+12,.42,s-5),pt.passT=0,pt.passDur=1.4,h.position.copy(pt.ballPos),ot.add(h)}function BM(i,e){if(!pt.ball||!pt.bounds)return;let t=pt.bounds;if(pt.pauseTimer>0)pt.pauseTimer-=i;else if(pt.passT+=i/pt.passDur,pt.passT>=1){pt.passT=0,pt.ballStart.copy(pt.ballTarget);let l=pt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,f=(Math.random()-.5)*8,d=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),u=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+f));pt.ballTarget.set(d,.42,u);let g=pt.ballStart.distanceTo(pt.ballTarget);pt.passDur=Math.max(.85,Math.min(2.2,g/15)),pt.pauseTimer=.25+Math.random()*.35}else{let l=pt.passT;pt.ballPos.lerpVectors(pt.ballStart,pt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;pt.ballPos.y=.42+c,pt.ball.position.copy(pt.ballPos),pt.ball.rotation.x+=i*7,pt.ball.rotation.z+=i*5}let n=pt.ballPos,s=null,r=1/0,a=null,o=1/0;for(let l of pt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<o&&(o=c,a=l)}for(let l of pt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===a?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let f=c-l.mesh.position.x,d=h-l.mesh.position.z,u=Math.hypot(f,d);if(u>.35){let g=Math.min(u,l.speed*i);l.mesh.position.x+=f/u*g,l.mesh.position.z+=d/u*g,l.mesh.rotation.y=Math.atan2(f,d);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function UM(i){Od.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let a=Fe(s.u1,s.v1,i),o=Fe(s.u2,s.v2,i),l=(a.x+o.x)/2,c=(a.z+o.z)/2,h=o.x-a.x,f=o.z-a.z,d=[],u=(y,p,m,M)=>{p.forEach((E,x)=>{let v=Xp(m,M,s.scale),b=l+E.rx*h,_=c+E.rz*f;v.position.set(b,0,_),ot.add(v),d.push({mesh:v,team:y,roleIdx:x,rx:E.rx,rz:E.rz,speed:4.8+x%3*.7,phase:r*1.7+y*2.1+x*.9})})};u(0,t,s.teamA,2699834),u(1,n,s.teamB,15986662);let g=qp();g.position.set(l,1.2,c),ot.add(g),Od.push({bounds:{minX:a.x,maxX:o.x,minZ:a.z,maxZ:o.z,cx:l,cz:c,cw:h,ch:f},hoopNorth:new F(l,3.25,a.z+.6),hoopSouth:new F(l,3.25,o.z-.6),players:d,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new F(l,1.2,c),flightEnd:new F(l,1.2,c),nextCarrierIdx:0})})}function FM(i,e){for(let t of Od){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((a,o)=>{let l=a.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=a.rx*n.cw*(l?.95:.72),f=Math.abs(a.rz)*n.ch*.58*s,d=n.cx+h+Math.sin(e*1.45+a.phase)*1.35,u=n.cz+c*.35+f+Math.cos(e*1.3+a.phase)*1.15;o===t.carrierIdx&&t.mode==="dribble"&&(d=n.cx+Math.sin(e*1.2+a.phase)*(n.cw*.28),u=n.cz+s*(n.ch*.26)),d=Math.max(n.minX+.8,Math.min(n.maxX-.8,d)),u=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,u));let g=d-a.mesh.position.x,y=u-a.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,a.speed*i);a.mesh.position.x+=g/p*m,a.mesh.position.z+=y/p*m,a.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+a.phase)*.45;a.mesh.userData.legL.rotation.x=M,a.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;a.mesh.rotation.y=Math.atan2(n.cx-a.mesh.position.x,m-a.mesh.position.z),a.mesh.userData.legL.rotation.x=0,a.mesh.userData.legR.rotation.x=0}if(o===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)a.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,a.mesh.userData.armL.rotation.x=-2.4,a.mesh.userData.armR.rotation.x=-2.4;else{a.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+a.phase)*.25;a.mesh.userData.armL.rotation.x=m,a.mesh.userData.armR.rotation.x=o===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let a=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,o=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+o*.65,.36+a,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let f=t.players[h];t.flightEnd.set(f.mesh.position.x,1.35,f.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function OM(i){Cr.length=0,kd.length=0,zd.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,o])=>{let l=Fe(a,o,i);return new F(l.x,0,l.z)}),n=new cr(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,o)=>{let l=Yp(a.color);ot.add(l),l.userData.litMaterials&&kd.push(...l.userData.litMaterials),l.userData.headlightCones&&zd.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),Cr.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:o*2.1})})}function kM(i,e){if(!Cr.length)return;let t=.62;for(let n of Cr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let o=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=o;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function zM(i){let e=Fe(.347,.236,i),t=qt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=qt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=qt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],a=new U({color:16246468}),o=16;for(let E=0;E<o;E++){let x=new T(new pe(.045,.045,1,6),a);ot.add(x),r.push(x)}ot.add(t,n,s),Sr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=Fe(.347,.194,i),c=qt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=qt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let f=qt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});f.position.set(l.x,0,l.z),f.rotation.y=Math.PI*.5;let u=[new U({color:16018565}),new U({color:16240455})].map(E=>{let x=new T(new pe(.032,.032,1,6),E),v=new T(new pe(.032,.032,1,6),E);return ot.add(x,v),{segA:x,segB:v}});ot.add(c,h,f),Sr.rubberBand={center:l,holderN:c,holderS:h,jumper:f,bands:u};let g=Fe(.3522,.157,i),y=qt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ot.add(y);let p=[Fe(.3522,.157,i),Fe(.347,.156,i),Fe(.3465,.146,i),Fe(.347,.162,i),Fe(.3465,.171,i),Fe(.35,.168,i),Fe(.348,.157,i),Fe(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,x)=>{let v=Fe(E.u,E.v,i),b=qt(E);return b.position.set(v.x,0,v.z),b.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ot.add(b),{mesh:b,baseX:v.x,baseZ:v.z,peekDirX:E.peekDirX,phase:x*1.9}});Sr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function Ld(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let o=new F(n/a,s/a,r/a);i.quaternion.setFromUnitVectors(new F(0,1,0),o)}function GM(i,e){let t=Sr.jumpRope;if(t){let r=e*5,a=Math.sin(r),o=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+o*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+o*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,f=o*.26,d=t.ropeSegs.length,u=[];for(let p=0;p<=d;p++){let m=p/d,M=Math.sin(m*Math.PI),E=l+f+o*1.48*M,x=Math.max(.08,h+.35*M+a*1.38*M),v=c-2.15+4.3*m;u.push(new F(E,x,v))}for(let p=0;p<d;p++)Ld(t.ropeSegs[p],u[p],u[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Sr.rubberBand;if(n){let r=e*4.4,a=Math.abs(Math.sin(r)),o=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+o*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,f=(1-a)*.12;[-.24,.24].forEach((d,u)=>{let g=new F(l+d,h,c-2.28),y=new F(l+d,h,c+2.28),p=u===0&&o<0||u===1&&o>=0?f:0,m=new F(l+d+o*.08,h-p,n.jumper.position.z);Ld(n.bands[u].segA,g,m),Ld(n.bands[u].segB,m,y)})}let s=Sr.hideSeek;if(s){let r=e%14,a=r<5,o=s.seeker;if(a)o.position.set(s.countSpot.x,0,s.countSpot.z),o.rotation.y=Math.PI*.5,o.userData.root.position.y=0,o.userData.armL.rotation.x=-2.25,o.userData.armR.rotation.x=-2.25,o.userData.armL.rotation.z=-.35,o.userData.armR.rotation.z=.35,o.userData.legL.rotation.x=0,o.userData.legR.rotation.x=0,o.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,f=Math.min(h-1e-4,l*h),d=Math.floor(f),u=f-d,g=c[d],y=c[d+1],p=g.x+(y.x-g.x)*u,m=g.z+(y.z-g.z)*u;o.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(o.rotation.y=Math.atan2(M,E));let x=Math.sin(e*11);o.userData.root.position.y=Math.abs(x)*.12,o.userData.legL.rotation.x=x*.65,o.userData.legR.rotation.x=-x*.65,o.userData.armL.rotation.x=-x*.55,o.userData.armR.rotation.x=x*.55,o.userData.armL.rotation.z=.12,o.userData.armR.rotation.z=-.12,o.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(o.position.x-l.baseX,o.position.z-l.baseZ),h=!a&&c<7.2,f=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let d=l.baseX+l.peekDirX*(.35+f*.65);l.mesh.position.x+=(d-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function VM(i){let e=Fe(.691,.232,i),t=new U({color:14232610}),n=new U({color:16042056}),s=new U({color:3811876}),r=new F(e.x-1.35,0,e.z+.55),a=new T(new pe(.16,.2,.56,10),t);a.position.set(r.x,.28,r.z);let o=new T(new pe(.175,.175,.12,10),n);o.position.set(r.x,.36,r.z),ot.add(a,o);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let O=new T(new st(.095,6,6),new Ft({color:c[N%c.length]}));ot.add(O),l.push({mesh:O,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new F(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let O=new T(new pe(.055,.055,.26,6),t);O.rotation.z=Math.PI/2,O.rotation.y=N%2===0?.55:-.55,O.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),ot.add(O)}for(let N=0;N<20;N++){let O=N*2.399%(Math.PI*2),W=.4+N*37%10*.16,Z=new T(new j(.14,.02,.09),N%4===0?n:t);Z.position.set(h.x+Math.cos(O)*W,.02,h.z+Math.sin(O)*W),Z.rotation.y=O,ot.add(Z)}let f=new T(new st(.45,8,8),new Ft({color:16765514,transparent:!0,opacity:.9}));f.position.set(h.x,.28,h.z);let d=new T(new un(.65,1),new U({color:15461092,transparent:!0,opacity:.45}));d.position.set(h.x,.9,h.z),ot.add(f,d);let u=new F(e.x,0,e.z-.35),g=new T(new pe(.12,.12,.46,8),t);g.position.set(u.x,.23,u.z),ot.add(g);let y=new T(new pe(.1,.13,.52,8),new Ft({color:16769126})),p=new T(new Qt(.18,1.35,8),new Ft({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),ot.add(y);let m=new T(new st(.75,10,10),new Ft({color:16770170,transparent:!0,opacity:.95}));m.position.set(u.x,.45,u.z),ot.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],x=24;for(let N=0;N<x;N++){let O=Math.acos(1-2*(N+.5)/x),W=Math.PI*(1+Math.sqrt(5))*N,Z=Math.sin(O)*Math.cos(W),se=Math.cos(O),G=Math.sin(O)*Math.sin(W),re=new Ft({color:E[N%E.length],transparent:!0,opacity:1}),le=new T(new st(.24,7,7),re);ot.add(le),M.push({mesh:le,dir:new F(Z,se,G),speed:4.8+N%3*.9})}let v=qt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ot.add(v);let _=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,O)=>{let W=qt({...N,scale:.98}),Z=e.x+N.dx,se=e.z+N.dz;return W.position.set(Z,0,se),W.rotation.y=Math.atan2(e.x-Z,e.z-se),ot.add(W),{mesh:W,phase:O*1.15}});As.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:f,crackerSmoke:d,etjPos:u,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:v,watchers:_};let w=Fe(.691,.192,i),P=new U({color:9403490}),A=new U({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,O])=>{let W=new T(new pe(.24,.28,.04,12),A);W.position.set(w.x+N,.02,w.z+O);let Z=new T(new pe(.16,.16,.05,10),P);Z.position.set(w.x+N,.025,w.z+O),ot.add(W,Z)});let H=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],z=(N,O,W)=>{let Z=new T(new st(.115,10,10),new U({color:N,emissive:N,emissiveIntensity:.18}));return Z.position.set(O,.115,W),Z.castShadow=!0,ot.add(Z),Z},I=z(H[0],w.x-.9,w.z),B=z(H[1],w.x+.15,w.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,O],W)=>{z(H[(W+2)%H.length],w.x+N,w.z+O)});let D=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,O)=>{let W=qt({...N,scale:.98}),Z=1.55,se=w.x+Math.cos(N.ang)*Z,G=w.z+Math.sin(N.ang)*Z;return W.position.set(se,0,G),W.rotation.y=Math.atan2(w.x-se,w.z-G),W.userData.root.position.y=-.3,W.userData.legL.rotation.x=-.78,W.userData.legR.rotation.x=-.78,ot.add(W),{mesh:W,x:se,z:G,phase:O*1.5}});As.marbles={center:w,kids:D,shooterMarble:I,targetMarble:B},As.chickenFights=[],[{center:Fe(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Fe(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let O=qt({...N.a,scale:1.02}),W=qt({...N.b,scale:1.02});O.rotation.y=0,W.rotation.y=Math.PI,[O,W].forEach(Z=>{Z.userData.legR.rotation.x=-1.32,Z.userData.legR.rotation.z=-.45,Z.userData.armL.rotation.x=-.95,Z.userData.armR.rotation.x=-.95,Z.userData.armL.rotation.z=-.22,Z.userData.armR.rotation.z=.22}),ot.add(O,W),As.chickenFights.push({center:N.center,kidA:O,kidB:W,phase:N.phase})})}function WM(i,e){let t=As.fireworks;if(t){for(let E of t.fountainSparks){let x=(e*1.85+E.seed)%1,v=.56+Math.sin(x*Math.PI)*E.maxH,b=x*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*b,v,t.fountPos.z+Math.sin(E.ang+e*1.4)*b),E.mesh.scale.setScalar(Math.max(.15,(1-x)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let o=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,f=t.etjPos.z-.85,d=t.lighter;if(o<.9){let E=Math.min(1,o/.45);d.position.set(l+(h-l)*E,0,c+(f-c)*E),d.rotation.y=Math.atan2(t.etjPos.x-d.position.x,t.etjPos.z-d.position.z),d.userData.root.position.y=-.22*E,d.userData.armR.rotation.x=-1.25,d.userData.armL.rotation.x=-.3,d.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),d.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(o<1.55){let E=(o-.9)/.65;d.position.set(h+(l-h)*E,0,f+(c-f)*E),d.rotation.y=Math.PI;let x=Math.sin(e*18);d.userData.root.position.y=Math.abs(x)*.16,d.userData.legL.rotation.x=x*.78,d.userData.legR.rotation.x=-x*.78,d.userData.armL.rotation.x=-2.4,d.userData.armR.rotation.x=-2.4}else{d.position.set(l,0,c),d.rotation.y=0,d.userData.legL.rotation.x=0,d.userData.legR.rotation.x=0;let E=o>2.55?Math.max(0,Math.sin((o-2.55)*10)):0;d.userData.root.position.y=E*.34,d.userData.armL.rotation.x=-2.55,d.userData.armR.rotation.x=-2.55,d.userData.headGroup.rotation.x=-.45}let u=o>=1.5&&o<1.9;if(t.etjGroundFlash.visible=u,u){let E=(o-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=o>=1.72&&o<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(o-1.72)/.8299999999999998,x=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+x*(y-.5),t.etjPos.z)}let p=o>=2.55&&o<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let x=(o-2.55)/1.7000000000000002,v=(1-Math.pow(1-x,2.2))*E.speed,b=x*x*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*v,y+E.dir.y*v-b,t.etjPos.z+E.dir.z*v),E.mesh.scale.setScalar(Math.max(.15,(1-x*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-x*x)}let m=o>=1.35&&o<2.65,M=o>=1.85&&o<4.15;for(let E of t.watchers){let x=E.mesh.userData;m?(x.armL.rotation.x=-2.35,x.armR.rotation.x=-2.35,x.armL.rotation.z=-.35,x.armR.rotation.z=.35):(x.armL.rotation.x=p?-2.7:-.25,x.armR.rotation.x=p?-2.7:-.25,x.armL.rotation.z=p?.45:.15,x.armR.rotation.z=p?-.45:-.15),x.headGroup.rotation.x=M?-.48:0;let v=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;x.root.position.y=v}}let n=As.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,o=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(o.x-n.center.x)*.62,c=n.center.z+(o.z-n.center.z)*.62,h=n.center.x+(n.center.x-o.x)*.08,f=n.center.z+(n.center.z-o.z)*.08,d=n.center.x+(n.center.x-o.x)*.55,u=n.center.z+(n.center.z-o.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,f);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(f-c)*g),n.targetMarble.position.set(h,.115,f)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,f),n.targetMarble.position.set(h+(d-h)*y,.115,f+(u-f)*y)}}for(let s of As.chickenFights){let r=(e+s.phase)%2.2,a=1.25,o=0,l=0;if(r<1.1){let c=r/1.1;a=1.25-c*.72,o=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,o=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;a=.53+c*.72,o=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=o,s.kidB.userData.root.position.y=o,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function XM(i){ni.barsPlayers=[],ni.ringsPlayer=null,ni.spectators=[];let e=nt&&nt.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Fe(t.u,t.v,i),a=2.26*(t.scale||1.12),o=qt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;o.position.set(s.x,c,s.z),o.rotation.y=0,o.userData.armL.rotation.z=-.3,o.userData.armR.rotation.z=.3,ot.add(o),ni.barsPlayers.push({mesh:o,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=qt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ot.add(h),ni.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Fe(n.u,n.v,i),r=n.scale||1,a=s.x-2.4*r,o=s.z,l=1.92*r,c=qt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,f=l-.62*h;c.position.set(a,f,o),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ot.add(c),ni.barsPlayers.push({mesh:c,baseX:a,baseY:f,baseZ:o,phase:1.7,swingAmp:.85,travelAmp:.35});let d=s.x+1.35*r,u=s.z,g=1.89*r,y=qt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(d,m,u),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ot.add(y),ni.ringsPlayer={mesh:y,baseX:d,baseY:m,baseZ:u};let M=qt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(d+.2,0,u+2.35),M.rotation.y=Math.PI,ot.add(M),ni.spectators.push({mesh:M,phase:2.1})}}function qM(i,e){for(let n of ni.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ni.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ni.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function YM(i){zn.grannies=[],zn.iceBuyerKid=null,zn.coalTrikes=[],zn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((o,l)=>{let c=Zp(o.variant),h=Fe(o.u,o.v,i);c.position.set(h.x,0,h.z),c.rotation.y=o.rotY,ot.add(c),zn.grannies.push({mesh:c,phase:l*1.6})});let t=qt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Fe(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ot.add(t),zn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((o,l)=>{let c=Fe(o.u1,o.v1,i),h=Fe(o.u2,o.v2,i),f=Math.hypot(h.x-c.x,h.z-c.z)||1,d=Jp(o.shirt);ot.add(d),zn.coalTrikes.push({mesh:d,p1:c,p2:h,totalLen:f,t:o.startT,dir:o.dir,lane:o.lane,speedMps:o.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((o,l)=>{let c=r[l%r.length],h=l===0||l===6,f=h?qt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Kp({...c,scale:c.isElder?.94:1}),d=Fe(o.u1,o.v1,i),u=Fe(o.u2,o.v2,i),g=Math.hypot(u.x-d.x,u.z-d.z)||1;ot.add(f),zn.pedestrians.push({mesh:f,p1:d,p2:u,totalLen:g,t:o.t,dir:o.dir,lane:o.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function $M(i,e){for(let t of zn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(zn.iceBuyerKid){let t=zn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of zn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let f=t.mesh.userData;if(f.wheels){let u=n/.44;for(let g of f.wheels)g.rotation.x+=u}let d=Math.sin(e*5.6+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=d*.52,f.legR.rotation.x=-d*.52)}for(let t of zn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let f=t.mesh.userData,d=Math.sin(e*5.8+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=d*.48,f.legR.rotation.x=-d*.48),f.armL&&f.armR&&(f.armL.rotation.x=-d*.34,f.armR.rotation.x=d*.28),f.root&&(f.root.position.y=Math.abs(d)*.05)}}function ZM(i){Gd.length=0;let e=(nt&&nt.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=Fe(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,o)=>{let l=a.kind==="child"?qt({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):$p({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let f=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=f,ot.add(l),Gd.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:f,phase:o*1.35})})}function JM(i,e){for(let t of Gd){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ii={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},KM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],jM=(()=>{let i={};return Object.keys(ii).forEach(e=>{i[e]=[]}),KM.forEach(([e,t])=>{let n=ii[e],s=ii[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function Rm(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ii)){let a=Math.hypot(r.u-i,r.v-e);a<n&&(n=a,t=s)}return t}function QM(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ii).forEach(o=>{t[o]=1/0}),t[i]=0;;){let o=null,l=1/0;for(let c of Object.keys(ii))!s.has(c)&&t[c]<l&&(l=t[c],o=c);if(!o||o===e)break;s.add(o);for(let c of jM[o]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=o)}}let r=[],a=e;for(;a&&(r.push(a),a!==i);)a=n[a];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function Am(i){if(!nt)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(nt.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let a=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!a)return;let o=n[r.id]||Rm(r.u,r.v),l=ii[o],c=Fe(l.u,l.v,i),h=Fe(r.u,r.v,i),f=`b_${r.id}`;t.has(f)||(t.add(f),e.push({id:f,label:a,nodeId:o,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let a=ii[r.nodeId];a&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:Fe(a.u,a.v,i),lookPos:Fe(r.lookU,r.lookV,i)})}),e}function wc(i){let e=[...mt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Cm(i){return mt.agents.find(e=>e.id===i)||null}function Ic(){if(!nt||!mt.agents.length)return;let i=nt.meta.worldSize||600;mt.stops=Am(i),mt.agents.forEach(e=>{if(e.targetStop){let t=mt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}wc(e),Pr(e)}),Ls()}function Kd(i){if(!i||!mt.stops.length)return;i.queue.length||wc(i);let e=i.queue.shift();i.queue.length||wc(i),i.nextPreviewStop=i.queue[0]||null;let t=nt.meta.worldSize||600,n=dc(i.pos.x,i.pos.z,t),s=i.currentNodeId||Rm(n.u,n.v),r=QM(s,e.nodeId),a=[];r.forEach((o,l)=>{let c=ii[o];if(!c)return;let h=Fe(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:o})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Pr(i),mt.followedId===i.id&&Ls()}function Pr(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=ws(i.name),s=ws(e),r=mt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">${n}</span><span>${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Ls(){mt.agents.forEach(Pr);let i=document.getElementById("roamerHud");if(!i)return;let e=mt.followedId?Cm(mt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=ws(e.targetStop?e.targetStop.label:"大院街区"),n=ws(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`🚶 ${ws(e.name)}`:e.isMine?`✨ 我的小人 · ${ws(e.name)}`:`🚶 老街坊 · ${ws(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,o=ns()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=mt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${mt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${o}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),f=document.getElementById("btnRoamerOpenMine"),d=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{Kd(e)}),h&&(h.onclick=()=>{let u=mt.agents.findIndex(y=>y.id===e.id),g=mt.agents[(u+1)%mt.agents.length];g&&Ds(g.id)}),f&&(f.onclick=()=>{Wd()}),d&&(d.onclick=()=>{Hs()})}function Ds(i=bc){let e=Cm(i)||mt.agents[0];if(!e||!e.mesh)return;Ot!=="orbit"&&is("orbit"),ri(),mt.followedId=e.id,Nc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;si([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Ls();let n=e.name;zt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Hs(i=!1){mt.followedId&&(mt.followedId=null,(Tc==="lm_roamer"||Tc==="lm_my_roamer")&&Nc(""),Ls(),i||zt("已退出跟拍，大家会继续在大院里自由溜达"))}function Pm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:a}){let o=Td(n?"admin":t);ot.add(o);let l=ii[r]||ii.ew_7,c=Fe(l.u,l.v,a),h=new F(c.x,0,c.z);o.position.copy(h);let f=document.createElement("button");f.className="roamer-pin",f.title=`点击跟着「${e}」逛大院`,f.onclick=u=>{u.stopPropagation(),Ds(i)},document.body.appendChild(f);let d={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:o,pinEl:f,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(wc(d),n){let u=d.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(u>0){let[g]=d.queue.splice(u,1);d.queue.unshift(g)}}return Kd(d),d}function Im(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function ev(i){mt.agents.forEach(Im),mt.agents=[],mt.stops=Am(i);let e=Pm({id:bc,name:"小强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});mt.agents.push(e),Ni&&Array.isArray(Ni.roamers)&&Lm(Ni.roamers)}function Lm(i=[]){if(!nt)return;let e=nt.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(o=>o&&!o.hidden).slice(0,20),n=ns();n&&!t.some(o=>o.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(Xo(null),n=null));let s=n?n.id:null,r=new Set(t.map(o=>o.id)),a=[];mt.agents.forEach(o=>{o.isAdmin||r.has(o.id)?a.push(o):(mt.followedId===o.id&&(mt.followedId=null),Im(o))}),mt.agents=a,t.forEach((o,l)=>{let c=!!(s&&o.id===s);c&&n&&(n.name!==o.name||n.style!==o.style)&&Xo({...n,name:o.name,style:o.style});let h=mt.agents.find(f=>f.id===o.id);if(h){if(h.name=o.name,h.isMine=c,h.style!==o.style){h.style=o.style;let f=h.pos.clone(),d=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let u=Td(o.style);u.position.copy(f),u.rotation.y=d,ot.add(u),h.mesh=u}Pr(h)}else{let f=lm[l%lm.length],d=Pm({id:o.id,name:o.name,style:o.style,isAdmin:!1,isMine:c,spawnNodeId:f,W:e});mt.agents.push(d)}}),Bc(),Ls(),Qd()}function tv(i,e){let t=(n,s,r)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,r)};for(let n of mt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,a=n.pos.x,o=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Pr(n),mt.followedId===n.id&&Ls();else{let h=c.x-n.pos.x,f=c.z-n.pos.z,d=Math.hypot(h,f),u=n.speed*i;if(d<=u+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Pr(n),mt.followedId===n.id&&Ls());else{n.pos.x+=h/d*u,n.pos.z+=f/d*u;let y=Math.atan2(h,f);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&Kd(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(mt.followedId===n.id&&Ot==="orbit"){let c=n.pos.x-a,h=n.pos.z-o;sn?(sn.endPos.x+=c,sn.endPos.z+=h,sn.endLook.x+=c,sn.endLook.z+=h):(At.position.x+=c,At.position.z+=h,Bt.target.x+=c,Bt.target.z+=h)}}}var Bi=document.getElementById("roamerLoginOverlay"),cm=document.getElementById("closeRoamerModalBtn"),gc=document.getElementById("roamerModalTitle"),xc=document.getElementById("roamerModalSub"),mi=document.getElementById("roamerNameInput"),Sc=document.getElementById("roamerStyleGrid"),Qi=document.getElementById("btnRoamerSave"),vr=document.getElementById("btnRoamerFollowMine"),es=document.getElementById("btnRoamerLeave"),vc=["blue","red","orange","purple","khaki","green"],Ir="blue",Tr=!1;function Dm(){Sc&&(Sc.innerHTML=vc.map(i=>{let e=Ms[i];return`
      <button type="button" class="roamer-style-chip ${i===Ir?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Wd(){if(!Bi)return;let i=ns();if(i)gc&&(gc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),xc&&(xc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),mi&&(mi.value=i.name||""),Ir=vc.includes(i.style)?i.style:"blue",Qi&&(Qi.textContent="💾 保存修改"),vr&&(vr.style.display="inline-flex"),es&&(es.style.display="inline-flex");else{if(gc&&(gc.textContent="🚶 报到入园 · 起个名字去溜达"),xc&&(xc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),mi){let e=document.getElementById("ugcHomeName");mi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Ir=vc[Math.floor(Math.random()*vc.length)],Qi&&(Qi.textContent="🚶 登录并出发溜达"),vr&&(vr.style.display="none"),es&&(es.style.display="none")}Dm(),Bi.classList.add("open"),setTimeout(()=>{mi&&mi.focus()},60)}function Ns(){Bi&&Bi.classList.remove("open")}Sc&&Sc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Ir=e.getAttribute("data-rstyle"),Dm())});cm&&(cm.onclick=Ns);Bi&&Bi.addEventListener("click",i=>{i.target===Bi&&Ns()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Bi&&Bi.classList.contains("open")&&Ns()});vr&&(vr.onclick=()=>{let i=ns();Ns(),i&&Ds(i.id)});Qi&&(Qi.onclick=async()=>{if(Tr)return;let i=mi?mi.value.trim():"";if(i.length<1||i.length>12){zt("请给自己起个名字（1~12个字）"),mi&&mi.focus();return}let e=ns();Tr=!0,Qi.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Ir})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");Xo({...e,name:n.item.name,style:n.item.style}),await jt.reload(!0),Ns(),Ds(e.id),zt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Ir})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");Xo({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await jt.reload(!0),Ns(),Ds(n.item.id),zt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){zt(`操作失败：${t.message}`)}finally{Tr=!1,Qi.disabled=!1}});es&&(es.onclick=async()=>{let i=ns();if(!(!i||Tr)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){Tr=!0,es.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}Xo(null),mt.followedId===i.id&&Hs(!0),await jt.reload(!0),Ns(),zt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){zt(`退出失败：${e.message}`)}finally{Tr=!1,es.disabled=!1}}});function nv(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Xt;t.setAttribute("position",new ln(e,3));let n=new ar({color:16777215,size:2.3,transparent:!0,opacity:.85});ts=new Kr(t,n),ts.visible=!1,Gn.add(ts)}function jd(i,e=!1){Pc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;Gn.background.setHex(n.sky),Gn.fog.color.setHex(n.sky),Gn.fog.density=n.fogDensity,Ln.color.setHex(n.sunColor),Ln.intensity=n.sunInt,Ln.position.set(...n.sunPos),yc.color.setHex(n.hemiSky),yc.groundColor.setHex(n.hemiGround),yc.intensity=n.hemiInt,Fd&&Fd.material.color.setHex(n.snow?15199730:15196105),Kt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Kt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),kd.forEach(r=>{r.emissiveIntensity=n.emissive}),zd.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Kt.foliageMaterials.forEach((r,a)=>{n.foliageMode==="autumn"?r.color.setHex(s[a%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Kt.snowMeshes.forEach(r=>{r.visible=n.snow}),ts&&(ts.visible=n.snow),Zd&&Zd.setSeason(i),e||zt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var qo=document.getElementById("pinLayer"),Xd=[];function Hm(i,e){let t=0,n=0,s=r=>{let a=performance.now();a-n<260||(n=a,t=0,e(r))};i.addEventListener("dblclick",r=>{r.stopPropagation(),s(r)}),i.addEventListener("click",r=>{r.stopPropagation();let a=performance.now();a-t<=480&&a-n>=260?s(r):t=a})}function Lc(){if(qo.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Xd.length=0,!nt)return;let i=nt.meta.worldSize||600;nt.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.title="双击查看建筑记忆或填写标注",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,Hm(n,()=>{Ot==="ugc"?jt.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(Zo(e),$d(e))}),qo.appendChild(n);let{x:s,z:r}=Fe(e.u,e.v,i);Xd.push({el:n,pos:new F(s,(e.height||10)+5.5,r),building:e})})}function iv(i){for(Ni=i||{homes:[],props:[]};bs.children.length;)bs.remove(bs.children[0]);if(Ec.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),Ec.length=0,!nt)return;let e=nt.meta.worldSize||600;(Ni.props||[]).forEach(t=>{if(t.hidden)return;let n=jp(t,e,Kt);bs.add(n)}),(Ni.homes||[]).forEach(t=>{if(t.hidden)return;let n=Qp(t,e);bs.add(n);let s=Mr(t.avatar),r=document.createElement("button");r.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;r.title="双击查看或修改家庭标注",r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,Hm(r,()=>{jt.openHomeDetail(t);let{x:c,z:h}=Fe(t.u,t.v,e);si([c+28,28,h+34],[c,(t.y||4)*.6,h])}),qo.appendChild(r);let{x:o,z:l}=Fe(t.u,t.v,e);Ec.push({el:r,pos:new F(o,(Number(t.y)||4.2)+2.6,l),item:t})}),Lm(Ni.roamers||[]),jd(Pc,!0),Qd()}function sv(){let i=window.innerWidth,e=window.innerHeight,t=new F;for(let n of mt.agents)if(!(!n.pinEl||!n.mesh))if(Ot!=="orbit"&&Ot!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(At),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!Sm){qo.style.display="none";return}qo.style.display="block";for(let n of Xd){if(t.copy(n.pos).project(At),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of Ec){if(t.copy(n.pos).project(At),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Vn=document.getElementById("memoryCard"),Ps=document.getElementById("photoLightbox"),rv=document.getElementById("lightboxImg"),ov=document.getElementById("lightboxCaption"),fn=null,bn=[],gi=0;function Dc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),a=bn[gi]||bn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let o=bn.length>1;t.style.display=o?"block":"none",n.style.display=o?"block":"none",s.style.display=o?"inline-block":"none",s.textContent=`${gi+1} / ${bn.length}`,r.innerHTML="",r.style.display=o?"flex":"none",o&&bn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===gi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{gi=c,Dc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{bn.length<=1||(gi=(gi-1+bn.length)%bn.length,Dc())};document.getElementById("btnNextPhoto").onclick=()=>{bn.length<=1||(gi=(gi+1)%bn.length,Dc())};document.getElementById("memPhoto").onclick=()=>{let i=bn[gi];i&&(rv.src=i.src,ov.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Ps.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Ps.classList.remove("open");Ps.addEventListener("click",i=>{i.target===Ps&&Ps.classList.remove("open")});function Zo(i){fn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Vn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?bn=e.photos:e.photo?bn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:bn=[],gi=0,t&&(t.style.display=bn.length>0?"block":"none"),bn.length>0&&Dc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),r=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=r?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Vn.classList.add("open")}var hm=document.getElementById("btnMemAdminRename"),dm=document.getElementById("btnMemAdminDelPin");hm&&(hm.onclick=async()=>{if(!fn)return;let i=fn.pinLabel||fn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){zt("标签名称需为 1~20 字");return}await zm(fn.id,t)&&Zo(fn)});dm&&(dm.onclick=async()=>{if(!fn)return;if(!!(fn.showPin||fn.pinLabel)){if(!window.confirm(`确认删除地图上「${fn.pinLabel||fn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await Om(fn.id)&&(Vn.classList.remove("open"),ri())}else await km(fn.id)&&Zo(fn)});document.getElementById("closeMemoryBtn").onclick=()=>{Vn.classList.remove("open"),ri()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ps.classList.contains("open")?Ps.classList.remove("open"):Vn.classList.contains("open")?Vn.classList.remove("open"):Ot==="ugc"&&is("orbit"),jt.closeDetail())});var um=document.getElementById("btnMarkHomeHere");um&&(um.onclick=()=>{let i=fn;Vn.classList.remove("open"),is("ugc"),i&&jt.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function ri(){Tm=null,Vo&&(Gn.remove(Vo),Vo=null)}function Yo(i){ri(),Tm=i;let e=Mc.get(i);e&&(Vo=new vo(e,14175285),Gn.add(Vo))}var Ss=new Eo,Rr=new Te,Ar={x:0,y:0,button:-1},xi=new Map,$o=!1,br=0;function Nm(){Hs(!0),Ot==="walk"&&is("orbit"),ri(),Nc("lm_all"),si([12,565,445],[12,0,-4]),zt("已显示全院全景")}Gt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});Gt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});Gt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});Gt.domElement.addEventListener("pointerdown",i=>{if(sn=null,Ar={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(xi.set(i.pointerId,{x:i.clientX,y:i.clientY}),xi.size>=2){$o=!0,Me.dragging=!1;let e=Array.from(xi.values());br=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else $o=!1,Ot==="walk"&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY);return}Ot==="walk"&&(i.button===0||i.button===1)&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY)});Gt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&xi.has(i.pointerId)&&(xi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ot==="walk"&&xi.size===2)){let e=Array.from(xi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(br>0&&Math.abs(t-br)>1.5){let n=br/Math.max(10,t);Me.firstPerson?Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov*n)):Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*n)),br=t}return}if(Ot==="walk"&&Me.dragging){let e=i.clientX-Me.lastX,t=i.clientY-Me.lastY;Me.lastX=i.clientX,Me.lastY=i.clientY,Me.yaw-=e*.0055,Me.pitch=Math.max(-.55,Math.min(.35,Me.pitch-t*.0035))}});var Bm=i=>{i.pointerType==="touch"?(xi.delete(i.pointerId),xi.size<2&&(br=0),xi.size===0&&(Me.dragging=!1,setTimeout(()=>{$o=!1},120))):Me.dragging=!1,i.button===2&&Ar.button===2&&Math.hypot(i.clientX-Ar.x,i.clientY-Ar.y)<=8&&i.target===Gt.domElement&&Nm()};window.addEventListener("pointerup",Bm);window.addEventListener("pointercancel",Bm);var qd=0,fm=0,pm=0,Yd=0;function Um(i,e){let t=performance.now();t-Yd<260||(Yd=t,qd=0,av(i,e))}Gt.domElement.addEventListener("dblclick",i=>{i.button!==0||$o||Um(i.clientX,i.clientY)});function av(i,e){if(document.body.classList.contains("is-zen-preview"))return;let t=Gt.domElement.getBoundingClientRect();if(Rr.x=(i-t.left)/t.width*2-1,Rr.y=-((e-t.top)/t.height)*2+1,Ss.setFromCamera(Rr,At),Ot==="ugc"){if(jt.getActiveTab()==="home"){let o=Ss.intersectObjects(ji.children,!0);if(o.length>0){let l=o[0].object;for(;l&&!l.userData.kind;)l=l.parent;if(l&&l.userData.kind==="building"){let c=l.userData.item,h=o[0].point,{u:f,v:d}=dc(h.x,h.z,nt.meta.worldSize);Yo(c.id),jt.handleMapPick({u:f,v:d,y:(c.height||4)+.4,buildingName:c.name});return}}}let a=Ss.intersectObjects($t.children,!0);if(a.length>0){let o=a[0].point,{u:l,v:c}=dc(o.x,o.z,nt.meta.worldSize);if(jt.handleMapPick({u:l,v:c,y:.4,buildingName:""}))return}return}let n=Ss.intersectObjects(bs.children,!0);if(n.length>0){let r=n[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="ugc_home"){Vn.classList.remove("open"),jt.openHomeDetail(r.userData.item);return}if(r&&r.userData.kind==="ugc_prop"){Vn.classList.remove("open"),jt.openPropDetail(r.userData.item);return}}let s=Ss.intersectObjects(ji.children,!0);if(s.length>0){let r=s[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="building"){let a=r.userData.item;jt.closeDetail(),Yo(a.id),Zo(a);return}}}Gt.domElement.addEventListener("click",i=>{if(i.button!==0||$o||Math.hypot(i.clientX-Ar.x,i.clientY-Ar.y)>9)return;let e=performance.now();if(e-qd<=480&&e-Yd>=260&&Math.hypot(i.clientX-fm,i.clientY-pm)<=24){Um(i.clientX,i.clientY);return}if(qd=e,fm=i.clientX,pm=i.clientY,Ot==="orbit"&&(ri(),jt.closeDetail()),Ot==="walk"){let n=Gt.domElement.getBoundingClientRect();Rr.x=(i.clientX-n.left)/n.width*2-1,Rr.y=-((i.clientY-n.top)/n.height)*2+1,Ss.setFromCamera(Rr,At);let s=Ss.intersectObjects($t.children,!0);if(s.length>0){let r=s[0].point,a=nt.meta.worldSize/2-8;Me.targetPoint=new F(Math.max(-a,Math.min(a,r.x)),0,Math.max(-a,Math.min(a,r.z)))}}});var lv=document.getElementById("walkHint");function is(i){if(i!=="orbit"&&Hs(!0),Ot=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),jt.show(i==="ugc"),lv.style.display=i==="walk"?"flex":"none",i==="walk")Bt.enabled=!1,Vn.classList.remove("open"),jt.closeDetail(),ri(),Me.mesh&&(Me.mesh.visible=!Me.firstPerson,Me.mesh.position.copy(Me.pos)),zt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Bt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(At.fov-e)>.1&&(At.fov=e,At.updateProjectionMatrix()),Me.targetPoint=null,Me.mesh&&(Me.mesh.visible=!1),i==="ugc"?(Vn.classList.remove("open"),jt.closeDetail(),zt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):ri()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>is(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(Me.firstPerson=!Me.firstPerson,Me.mesh&&Ot==="walk"&&(Me.mesh.visible=!Me.firstPerson),!Me.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(At.fov-i)>.1&&(At.fov=i,At.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=Me.firstPerson?"切第三人称小人":"切第一人称视角"};function Hc(i){if(Ot==="walk")if(Me.firstPerson)Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov+i*5));else{let e=i>0?1.22:.82;Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Hc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Hc(1);Gt.domElement.addEventListener("wheel",i=>{if(sn=null,Ot!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Hc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!0,Me.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!0,Me.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!0,Me.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!0,Me.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!1)});function si(i,e){if(Ot==="walk"){Me.pos.set(e[0],0,e[2]+18),Me.targetPoint=null;return}sn={startPos:At.position.clone(),endPos:new F(...i),startLook:Bt.target.clone(),endLook:new F(...e),t:0}}function $d(i,e=!0){if(!i)return;let{x:t,z:n}=Fe(i.u,i.v,nt.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,r*.95+16)),o=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));si([t+o,l,n+a],[t,s*.42,n]),e&&Ot!=="walk"&&Yo(i.id)}var Tc="lm_all";function Nc(i){Tc=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Bc(){let i=document.getElementById("landmarkBar");if(!i||!nt)return;i.innerHTML="";let e=nt.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,a,o,l,c,h="")=>{let f=document.createElement("button");f.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Tc===r?" active":""),f.dataset.lmId=r,f.title=o,f.innerHTML=`<span>${a}</span><span>${o}</span>`,f.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Hs(!0),Nc(r),f.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(f)};(nt.landmarks||[]).forEach((r,a)=>{let o=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(o=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",o,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(ri(),Cr.length>0)){let c=Cr[0].mesh.position;si([c.x+30,22,c.z+34],[c.x,2.2,c.z]),zt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){$d(l,!0);return}si(r.cam,r.look),Ot!=="walk"&&Yo(l.id);return}ri(),si(r.cam,r.look)}),a===0){s("lm_roamer","🚶","跟着小强溜达",!1,()=>{mt.followedId===bc?Hs():Ds(bc)},"is-roamer");let c=ns(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let f=ns();f?mt.followedId===f.id?Wd():Ds(f.id):Wd()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let a=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",o=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${r.id}`;s(l,"📌",o,!0,()=>{$d(r,!0)})})}var Is=document.getElementById("landmarkBar"),mm=document.getElementById("lmScrollLeft"),gm=document.getElementById("lmScrollRight");mm&&Is&&(mm.onclick=()=>{Is.scrollBy({left:-260,behavior:"smooth"})});gm&&Is&&(gm.onclick=()=>{Is.scrollBy({left:260,behavior:"smooth"})});Is&&Is.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Is.scrollLeft+=i.deltaY*.9)},{passive:!1});var Rc=document.getElementById("toggleSat");function cv(){if(!pn||!pn.userData||pn.userData.satLoaded)return;pn.userData.satLoaded=!0;let e=new po().load(pn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=ut,e.anisotropy=4,pn.material.map=e,pn.material.needsUpdate=!0}function Fm(){let i=_c&&Wo>.01;Rc&&(Rc.checked=i),pn&&(i&&cv(),pn.material.opacity=Wo,pn.visible=i)}Rc&&Rc.addEventListener("change",i=>{_c=i.target.checked,_c&&Wo<=.01&&(Wo=.52),Fm(),zt(_c?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>jd(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{Sm=i.target.checked});var xm=document.getElementById("toggleBillboards");xm&&xm.addEventListener("change",i=>{Bd=i.target.checked,Kt.billboards.forEach(e=>{e.visible=Bd})});var ym=null;function zt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(ym),ym=setTimeout(()=>e.classList.remove("show"),2600)}function Qd(){if(!nt)return;let i=(Ni.homes||[]).filter(s=>!s.hidden).length,e=(Ni.props||[]).filter(s=>!s.hidden).length,t=mt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${nt.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function hv(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let r=new Map(t.buildings.map((a,o)=>[a.id,o]));return Object.entries(s).forEach(([a,o])=>{!o||typeof o!="object"||(r.has(a)?t.buildings[r.get(a)]=o:t.buildings.push(o))}),t}var jt=nm({showToast:zt,onUgcChanged:i=>iv(i),onCloseMode:()=>is("orbit"),onOpenUgcMode:()=>is("ugc"),onLocateUV:(i,e)=>{if(!nt)return;let{x:t,z:n}=Fe(i,e,nt.meta.worldSize||566);si([t+28,30,n+34],[t,3,n])}});async function eu(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return zt("请先登录管理员后台后再操作"),!1;if(!nt||!yi)return!1;let e=new Map((yi.buildings||[]).map(o=>[o.id,o])),t=new Set((nt.buildings||[]).map(o=>o.id)),n={};(nt.buildings||[]).forEach(o=>{let l=e.get(o.id);(!l||JSON.stringify(o)!==JSON.stringify(l))&&(n[o.id]=o)});let s=(yi.buildings||[]).filter(o=>!t.has(o.id)).map(o=>o.id),r=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await r.json().catch(()=>({}));if(!r.ok||!a.ok)return zt(`云端同步失败：${a.error||r.status}`),!1;try{localStorage.setItem(Nd,JSON.stringify(nt))}catch{}return!0}function dv(){if(!nt)return[];let i=new Map((yi&&yi.buildings||[]).map(t=>[t.id,t])),e=[];return(nt.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),r=!!(n&&(n.showPin||n.pinLabel));!s&&!r||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function Om(i){if(!nt)return!1;let e=(nt.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await eu()?(Lc(),Ic(),zt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function km(i){if(!nt)return!1;let e=(nt.buildings||[]).find(r=>r.id===i);if(!e)return!1;let t=(yi&&yi.buildings||[]).find(r=>r.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await eu()?(Lc(),Ic(),zt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function zm(i,e){if(!nt)return!1;let t=(nt.buildings||[]).find(r=>r.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await eu()?(Lc(),Bc(),Ic(),zt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var AS=im({showToast:zt,onAdminDataChanged:()=>jt.reload(!0),onLocateUV:(i,e)=>{if(!nt)return;let{x:t,z:n}=Fe(i,e,nt.meta.worldSize||566);si([t+28,30,n+34],[t,3,n])},getBuildingPins:dv,onDeleteBuildingPin:Om,onRestoreBuildingPin:km,onRenameBuildingPin:zm,onAdminAuthChanged:()=>{fn&&Vn.classList.contains("open")&&Zo(fn)}}),Zd=rm({showToast:zt}),_m=new Mo,Dd=0;function Gm(){var t;requestAnimationFrame(Gm);let i=Math.min(.05,_m.getDelta()),e=_m.getElapsedTime();if(sn){sn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,sn.t),3);At.position.lerpVectors(sn.startPos,sn.endPos,n),Bt.target.lerpVectors(sn.startLook,sn.endLook,n),sn.t>=1&&(sn=null)}if(Ot==="walk"){let n=24*i,s=new F(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),r=new F(Math.cos(Me.yaw),0,-Math.sin(Me.yaw)),a=new F;Me.keys.w&&a.add(s),Me.keys.s&&a.sub(s),Me.keys.a&&a.sub(r),Me.keys.d&&a.add(r);let o=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),Me.pos.add(a),Me.mesh.rotation.y=Math.atan2(a.x,a.z),o=!0;else if(Me.targetPoint){let c=Me.targetPoint.clone().sub(Me.pos),h=c.length();h<1.2?Me.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),Me.pos.add(c),Me.yaw=Math.atan2(-c.x,-c.z),Me.mesh.rotation.y=Math.atan2(c.x,c.z),o=!0)}if(Me.mesh&&Me.mesh.userData&&Me.mesh.userData.legL){let c=Me.mesh.userData,h=o?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=nt==null?void 0:nt.meta)==null?void 0:t.worldSize)||600)/2-8;if(Me.pos.x=Math.max(-l,Math.min(l,Me.pos.x)),Me.pos.z=Math.max(-l,Math.min(l,Me.pos.z)),Me.mesh&&Me.mesh.position.copy(Me.pos),Me.firstPerson){Me.fpFov+=(Me.targetFpFov-Me.fpFov)*Math.min(1,i*10),Math.abs(At.fov-Me.fpFov)>.05&&(At.fov=Me.fpFov,At.updateProjectionMatrix()),At.position.set(Me.pos.x,3.2,Me.pos.z);let c=new F(Me.pos.x-Math.sin(Me.yaw)*20,3.2+Math.sin(Me.pitch)*14,Me.pos.z-Math.cos(Me.yaw)*20);At.lookAt(c)}else{Me.camDist+=(Me.targetCamDist-Me.camDist)*Math.min(1,i*10);let c=Me.camDist,f=c*.48+1.4-Me.pitch*(c*.55);At.position.set(Me.pos.x+Math.sin(Me.yaw)*c,Math.max(2.6,f),Me.pos.z+Math.cos(Me.yaw)*c),At.lookAt(Me.pos.x,3,Me.pos.z)}}else Bt.update();for(let n of Go){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,a,o,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,o=(l[1].z-l[0].z)*n.dir;else{let u=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&u>n.segLens[g];)u-=n.segLens[g],g++;let y=n.segLens[g]>0?u/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,o=(m.z-p.z)*n.dir}let c=Math.hypot(a,o)||1,h=-o/c,f=a/c;n.mesh.position.set(s+h*n.laneOffset,0,r+f*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,o);let d=n.mesh.userData;if(d){if(d.isCyclist){let u=e*9+n.laneOffset;if(d.wheels)for(let g of d.wheels)g.rotation.x+=i*16;d.legL&&d.legR&&(d.legL.rotation.x=-.35+Math.sin(u)*.48,d.legR.rotation.x=-.35-Math.sin(u)*.48)}else if(d.legL&&d.legR){let u=Math.sin(e*6+n.t*15)*.46;d.legL.rotation.x=u,d.legR.rotation.x=-u,d.armL&&d.armR&&(d.armL.rotation.x=-u*.72,d.armR.rotation.x=u*.72)}}}if(BM(i,e),FM(i,e),kM(i,e),GM(i,e),WM(i,e),qM(i,e),$M(i,e),JM(i,e),tv(i,e),Dd+=i,Dd>.42&&Kt.smokeEmitters.length>0){Dd=0;for(let n of Kt.smokeEmitters){let s=new T(new un(2.1,1),new U({color:Pc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Ud.add(s),mc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=mc.length-1;n>=0;n--){let s=mc[n];if(s.age+=i,s.age>=s.life){Ud.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),mc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Kt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),ts&&ts.visible){let n=ts.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,a,r)}n.needsUpdate=!0}sv(),Gt.render(Gn,At)}var tu=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);tu&&document.body.classList.add("is-touch");var Ts=document.getElementById("hudTopleft"),Rs=document.getElementById("btnHudCollapse"),Hd=document.getElementById("controlTipText"),wr=document.getElementById("btnTouchGestureMode"),Em=document.getElementById("btnTouchZoomIn"),Mm=document.getElementById("btnTouchZoomOut"),vm=document.getElementById("btnTouchOverview"),Jd="rotate";function Vm(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Wm(i=!1){let e=Jd==="pan";Bt.touches=e?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},wr&&(wr.classList.toggle("is-pan",e),wr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',wr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Hd&&(tu||Vm()?Hd.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Hd.textContent="左键拖动平移 · 双击建筑/标签查看填写 · 中键旋转 · 滚轮缩放 · 右键全览"),i||zt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Xm(i){if(Ot==="walk"){Hc(i<1?-1:1);return}sn=null;let e=At.position.clone().sub(Bt.target),t=Math.max(Bt.minDistance,Math.min(Bt.maxDistance,e.length()*i));e.setLength(t);let n=Bt.target.clone().add(e);sn={startPos:At.position.clone(),endPos:n,startLook:Bt.target.clone(),endLook:Bt.target.clone(),t:0}}wr&&(wr.onclick=()=>{Jd=Jd==="rotate"?"pan":"rotate",Wm(!1)});Em&&(Em.onclick=()=>Xm(.74));Mm&&(Mm.onclick=()=>Xm(1.35));vm&&(vm.onclick=()=>Nm());Rs&&Ts&&(Rs.onclick=i=>{i.stopPropagation();let e=Ts.classList.toggle("is-collapsed");Rs.classList.toggle("active",!e)},document.addEventListener("pointerdown",i=>{Ts.classList.contains("is-collapsed")||Ts.contains(i.target)||Rs.contains(i.target)||(Ts.classList.add("is-collapsed"),Rs.classList.remove("active"))}));var bm=document.getElementById("btnZenFullscreen"),wm=document.getElementById("btnExitZen"),Cs=!1;function nu(){return document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement||null}function uv(){Ts&&Ts.classList.add("is-collapsed"),Rs&&Rs.classList.remove("active");let i=document.getElementById("audioPanel");if(i&&i.classList.remove("open"),Vn.classList.remove("open"),jt.closeDetail(),Hs(!0),Ot!=="orbit"&&is("orbit"),document.body.classList.add("is-zen-preview"),Cs=!1,window.innerHeight>window.innerWidth?si([186,56,14],[182,4,-82]):si([185,38,-14],[182,4,-82]),!(Ac||tu||Vm())){let n=document.documentElement,s=n.requestFullscreen||n.webkitRequestFullscreen||n.msRequestFullscreen;if(s&&!nu())try{let r=s.call(n);Cs=!0,r&&typeof r.catch=="function"&&r.catch(()=>{Cs=!1})}catch{Cs=!1}}setTimeout(ss,80)}function iu(){if(document.body.classList.remove("is-zen-preview"),Cs=!1,nu()){let i=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen;if(i)try{let e=i.call(document);e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}setTimeout(ss,80)}bm&&(bm.onclick=()=>{document.body.classList.contains("is-zen-preview")?iu():uv()});wm&&(wm.onclick=()=>iu());var qm=()=>{!nu()&&Cs&&document.body.classList.contains("is-zen-preview")&&(document.body.classList.remove("is-zen-preview"),Cs=!1),setTimeout(ss,80)};document.addEventListener("fullscreenchange",qm);document.addEventListener("webkitfullscreenchange",qm);window.addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("is-zen-preview")&&iu()});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),Me.keys[e]=!0,Me.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),Me.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function ss(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;At.aspect=t,Ot==="walk"&&Me.firstPerson||(At.fov=t<.85?52:42),At.updateProjectionMatrix(),Gt.setSize(i,e),Gt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Wm(!0)}window.addEventListener("resize",ss);window.addEventListener("orientationchange",()=>{setTimeout(ss,120),setTimeout(ss,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",ss);ss();async function fv(){yi=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(yi)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let a=await r.json();if(a&&a.ok&&a.overrides){let o=a.overrides;Object.keys(o.buildings||{}).length+(o.deletedIds||[]).length>0&&(e=hv(yi,o),t=!0)}}}catch{}let n=localStorage.getItem(Nd);if(n&&!t)try{nt=JSON.parse(n)}catch{nt=e}else if(nt=e,t)try{localStorage.setItem(Nd,JSON.stringify(nt))}catch{}LM(nt),DM(),HM(),nv(),Bc(),Fm(),jt.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),Gm(),Zd.startAutoPlay()}fv().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});pv();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
