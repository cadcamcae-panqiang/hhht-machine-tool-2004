(()=>{var ki=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var jm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Qm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=tr("canvas");return i.style.display="block",i}function Yh(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function Df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=Df(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Df(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gr(...i){let e=i.join(" ");e in pd||(pd[e]=!0,st(...i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function $h(i,e){return(i%e+e)%e}function t0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function n0(i,e,t){return i!==e?(t-i)/(e-i):0}function zr(i,e,t){return(1-t)*i+t*e}function i0(i,e,t,n){return zr(i,e,1-Math.exp(-t*n))}function s0(i,e=1){return e-Math.abs($h(i,e*2)-e)}function r0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function a0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function l0(i,e){return i+Math.random()*(e-i)}function c0(i){return i*(.5-Math.random())}function h0(i){i!==void 0&&(md=i);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function u0(i){return i*Ks}function d0(i){return i*ir}function f0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function p0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bf(i,e){if(e.constructor===Float32Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uf(i,e){if(e.constructor===Float32Array)return i;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function g0(){let i={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qr]:{primaries:e,whitePoint:n,transfer:Yr,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:xd,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Gc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function L0(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ki,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ha),i.getVertexPosition(c,ua);let h=L0(i,e,t,n,ca,ha,ua,Cd);if(h){let d=new G;wi.getBarycoord(Cd,ca,ha,ua,d),s&&(h.uv=wi.getInterpolatedAttribute(s,o,l,c,d,new Pe)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,l,c,d,new Pe)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};wi.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}function xa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(qa.fromBufferAttribute(o,s),Ya.fromBufferAttribute(o,r),t.distanceSqToSegment(qa,Ya,sh,Ld)>n)return;sh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sh);if(!(c<e.near||c>e.far))return{distance:c,point:Ld.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Bd(i,e,t,n,s,r,a){let o=ph.distanceSqToPoint(i);if(o<t){let l=new G;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function Od(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function H0(i,e){let t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function B0(i,e){return i*i*e}function Vr(i,e,t,n){return H0(i,e)+N0(i,t)+B0(i,n)}function U0(i,e){let t=1-i;return t*t*t*e}function F0(i,e){let t=1-i;return 3*t*t*i*e}function O0(i,e){return 3*(1-i)*i*i*e}function k0(i,e){return i*i*i*e}function Wr(i,e,t,n,s){return U0(i,e)+F0(i,t)+O0(i,n)+k0(i,s)}function G0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Of(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=q0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return co(r,a,t,o,l,c,0),a}function Of(i,e,t,n,s){let r;if(s===ig(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=kd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=kd(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(uo(r),r=r.next),r}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ur(t,t.next)||Wt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,s,r,a){if(!i)return;!a&&r&&K0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):z0(i)){e.push(l.i,i.i,c.i),uo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=W0(ms(i),e),co(i,e,t,n,s,r,2)):a===2&&X0(i,e,t,n,s,r):co(ms(i),e,t,n,s,r,1);break}}}function z0(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&kr(s,o,r,l,a,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),p=Math.max(h,d,u),m=gh(f,g,e,t,n),M=gh(y,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&kr(o,h,l,d,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&kr(o,h,l,d,c,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&kr(o,h,l,d,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&kr(o,h,l,d,c,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function W0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ur(n,s)&&Gf(n,t,t.next,s)&&ho(n,s)&&ho(s,n)&&(e.push(n.i,t.i,s.i),uo(t),uo(t.next),t=i=s),t=t.next}while(t!==i);return ms(t)}function X0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eg(a,o)){let l=zf(a,o);a=ms(a,a.next),l=ms(l,l.next),co(a,e,t,n,s,r,0),co(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function q0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Q0(c))}s.sort(Y0);for(let r=0;r<s.length;r++)t=$0(s[r],t);return t}function Y0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function $0(i,e){let t=Z0(i,e);if(!t)return e;let n=zf(t,i);return ms(n,n.next),ms(t,t.next)}function Z0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ur(i,t))return t;do{if(ur(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&kf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ho(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&J0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function J0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function K0(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j0(s)}function j0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Q0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function kf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function kr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&kf(i,e,t,n,s,r,a,o)}function eg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tg(i,e)&&(ho(i,e)&&ho(e,i)&&ng(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||ur(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ur(i,e){return i.x===e.x&&i.y===e.y}function Gf(i,e,t,n){let s=wa(Wt(i,e,t)),r=wa(Wt(i,e,n)),a=wa(Wt(t,n,i)),o=wa(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&ba(i,t,e)||r===0&&ba(i,n,e)||a===0&&ba(t,i,n)||o===0&&ba(t,e,n))}function ba(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wa(i){return i>0?1:i<0?-1:0}function tg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function ng(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zf(i,e){let t=xh(i.i,i.x,i.y),n=xh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function kd(i,e,t,n){let s=xh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Gd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function rg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function og(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vd(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Wf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ug(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Wf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=hg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function qd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function jd(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],e,t,!0)}}function nu(i,e,t,n){let s=Eg(n);switch(t){case kh:return i*e;case zh:return i*e/s.components*s.byteLength;case Sl:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Al:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:case Nl:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Do:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ho:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Eg(i){switch(i){case Pn:case Bh:return{byteLength:1,components:1};case yr:case Uh:case ei:return{byteLength:2,components:1};case bl:case wl:return{byteLength:2,components:4};case jn:case vl:case Qn:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Kn,Rn,Qd,bh,ef,To,xl,mr,Ki,An,Yt,gs,gr,wh,Sh,Th,tf,xs,nf,sf,rf,of,af,lf,cf,hf,Rh,Ah,uf,df,ff,pf,mf,gf,xf,yf,_f,La,Da,Ha,Qs,Na,Ba,Ua,Fa,yl,Ef,Mf,hi,Ch,Ph,Ih,Ro,Lh,Dh,Hh,Nh,ys,xr,_l,El,ai,Cn,Oa,cn,vf,Ao,Tn,Ml,Ii,Pn,Bh,Uh,yr,vl,jn,Qn,ei,bl,wl,_s,Fh,Oh,kh,Gh,ti,Ti,Li,zh,Sl,ji,Tl,Rl,Co,Po,Io,Lo,Al,Cl,Pl,Il,Ll,Dl,Hl,Nl,Bl,Do,Ul,Fl,Ol,kl,Gl,zl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,jl,Ql,ec,tc,nc,Ho,ic,Xr,ka,Ca,hh,uh,dh,fh,bf,sc,wf,Di,pt,qr,Yr,Tt,Pa,Sf,Tf,Rf,Af,Vh,Cf,Pf,Wh,Xh,If,qh,Xn,er,pd,nr,Nf,Jn,xn,md,Ks,ir,Kh,iu,Pe,Bn,su,G,Oc,gd,ru,lt,kc,xd,yd,Et,Us,Ga,x0,sr,y0,zc,_n,ou,kt,za,Un,$r,Va,gl,It,Fs,Yn,_0,E0,Gi,Qo,Dn,_d,Ed,Ri,rr,M0,Md,Os,_i,ea,Nr,v0,b0,vd,bd,wd,Sd,w0,ks,Vc,hn,Ve,S0,or,Ff,zi,ta,nt,yn,Zr,Jr,$n,Ei,Xc,Mi,Gs,zs,Td,qc,Yc,$c,Zc,Jc,Kc,wi,Ai,vi,Zn,na,Vs,Ws,Xs,Vi,Wi,hs,Br,ia,sa,us,Jt,ra,T0,ln,Kr,jr,Mt,R0,Ur,Qc,qi,A0,Wn,eh,qs,Hn,Fr,an,Xt,th,C0,P0,Nn,I0,li,bi,nh,oa,aa,Ci,Ft,Rd,ds,la,Ad,ca,ha,ua,ih,da,Cd,fa,R,Wa,fs,D0,ma,Yi,Pd,Xa,ps,qa,Ya,Id,Or,ga,sh,Ld,$a,Dd,Hd,ar,lr,Nd,ph,ya,_a,Qr,eo,Rt,Pi,to,no,ee,ye,Qt,Za,dn,Ea,Ma,rh,va,io,Fn,cr,Ja,Ud,Fd,oh,ah,lh,hr,so,Ka,ro,ja,oo,Qa,ao,mh,el,lo,En,yh,oi,On,sg,Lt,fo,po,at,Mn,Vf,lg,cg,ci,tl,U,nl,il,$i,sl,rl,ol,al,kn,Zi,ll,cl,hl,mo,Ji,ul,Ia,dl,Xf,dr,$s,fl,go,xo,yo,ch,Yd,$d,pl,Ta,Ra,ri,_o,Xi,Zd,Jd,Sn,Eo,_h,Mo,Zs,Js,fr,ml,eu,dg,tu,fg,pg,mg,gg,xg,yg,_g,Eh,Ut,_v,Kd,vo,bo,pr,au,vh,Aa,wo,So,lu=ki(()=>{Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qd=0,bh=1,ef=2,To=1,xl=2,mr=3,Ki=0,An=1,Yt=2,gs=0,gr=1,wh=2,Sh=3,Th=4,tf=5,xs=100,nf=101,sf=102,rf=103,of=104,af=200,lf=201,cf=202,hf=203,Rh=204,Ah=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,yf=213,_f=214,La=0,Da=1,Ha=2,Qs=3,Na=4,Ba=5,Ua=6,Fa=7,yl=0,Ef=1,Mf=2,hi=0,Ch=1,Ph=2,Ih=3,Ro=4,Lh=5,Dh=6,Hh=7,Nh=300,ys=301,xr=302,_l=303,El=304,ai=1e3,Cn=1001,Oa=1002,cn=1003,vf=1004,Ao=1005,Tn=1006,Ml=1007,Ii=1008,Pn=1009,Bh=1010,Uh=1011,yr=1012,vl=1013,jn=1014,Qn=1015,ei=1016,bl=1017,wl=1018,_s=1020,Fh=35902,Oh=35899,kh=1021,Gh=1022,ti=1023,Ti=1026,Li=1027,zh=1028,Sl=1029,ji=1030,Tl=1031,Rl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Al=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Hl=37496,Nl=37488,Bl=37489,Do=37490,Ul=37491,Fl=37808,Ol=37809,kl=37810,Gl=37811,zl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,$l=37818,Zl=37819,Jl=37820,Kl=37821,jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,Ho=36285,ic=36286,Xr=2300,ka=2301,Ca=2302,hh=2303,uh=2400,dh=2401,fh=2402,bf=3200,sc=0,wf=1,Di="",pt="srgb",qr="srgb-linear",Yr="linear",Tt="srgb",Pa=7680,Sf=519,Tf=512,Rf=513,Af=514,Vh=515,Cf=516,Pf=517,Wh=518,Xh=519,If=35044,qh="300 es",Xn=2e3,er=2001;pd={},nr=null;Nf={[La]:La,[Ha]:Ua,[Na]:Na,[Qs]:Ba,[Da]:Da,[Ua]:Ha,[Fa]:Fa,[Ba]:Qs},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=1234567,Ks=Math.PI/180,ir=180/Math.PI;Kh={DEG2RAD:Ks,RAD2DEG:ir,generateUUID:Es,clamp:ft,euclideanModulo:$h,mapLinear:t0,inverseLerp:n0,lerp:zr,damp:i0,pingpong:s0,smoothstep:r0,smootherstep:o0,randInt:a0,randFloat:l0,randFloatSpread:c0,seededRandom:h0,degToRad:u0,radToDeg:d0,isPowerOfTwo:f0,ceilPowerOfTwo:p0,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:m0,normalize:Uf,denormalize:Bf},iu=class iu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};iu.prototype.isVector2=!0;Pe=iu,Bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*y;p<0&&(u=-u,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},su=class su{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};su.prototype.isVector3=!0;G=su,Oc=new G,gd=new Bn,ru=class ru{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],x=s[7],v=s[2],b=s[5],_=s[8];return r[0]=a*y+o*M+l*v,r[3]=a*p+o*E+l*b,r[6]=a*m+o*x+l*_,r[1]=c*y+h*M+d*v,r[4]=c*p+h*E+d*b,r[7]=c*m+h*x+d*_,r[2]=u*y+f*M+g*v,r[5]=u*p+f*E+g*b,r[8]=u*m+f*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;lt=ru,kc=new lt,xd=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=g0();Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=tr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x0=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gc(s[a].image)):r.push(Gc(s[a]))}else r=Gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};y0=0,zc=new G,_n=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Tn,a=Ii,o=ti,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Es(),this.name="",this.source=new sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Nh;_n.DEFAULT_ANISOTROPY=1;ou=class ou{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,v=(m+1)/2,b=(h+u)/4,_=(d+y)/4,w=(g+p)/4;return E>x&&E>v?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=_/n):x>v?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=w/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=_/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;kt=ou,za=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$r=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Va=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gl=class gl{constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,E0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(n,Dn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(n,Dn)),Gi.normalize(),Qo.crossVectors(Dn,Gi),s[0]=Gi.x,s[4]=Qo.x,s[8]=Dn.x,s[1]=Gi.y,s[5]=Qo.y,s[9]=Dn.y,s[2]=Gi.z,s[6]=Qo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],x=n[11],v=n[15],b=s[0],_=s[4],w=s[8],P=s[12],A=s[1],D=s[5],L=s[9],X=s[13],I=s[2],F=s[6],$=s[10],H=s[14],j=s[3],N=s[7],V=s[11],Y=s[15];return r[0]=a*b+o*A+l*I+c*j,r[4]=a*_+o*D+l*F+c*N,r[8]=a*w+o*L+l*$+c*V,r[12]=a*P+o*X+l*H+c*Y,r[1]=h*b+d*A+u*I+f*j,r[5]=h*_+d*D+u*F+f*N,r[9]=h*w+d*L+u*$+f*V,r[13]=h*P+d*X+u*H+f*Y,r[2]=g*b+y*A+p*I+m*j,r[6]=g*_+y*D+p*F+m*N,r[10]=g*w+y*L+p*$+m*V,r[14]=g*P+y*X+p*H+m*Y,r[3]=M*b+E*A+x*I+v*j,r[7]=M*_+E*D+x*F+v*N,r[11]=M*w+E*L+x*$+v*V,r[15]=M*P+E*X+x*H+v*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*f-c*u,E=o*f-c*d,x=o*u-l*d,v=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return t*(y*M-p*E+m*x)-n*(g*M-p*v+m*b)+s*(g*E-y*v+m*_)-r*(g*x-y*b+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,v=n*l-s*o,b=n*c-r*o,_=s*c-r*l,w=h*y-d*g,P=h*p-u*g,A=h*m-f*g,D=d*p-u*y,L=d*m-f*y,X=u*m-f*p,I=M*X-E*L+x*D+v*A-b*P+_*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return e[0]=(o*X-l*L+c*D)*F,e[1]=(s*L-n*X-r*D)*F,e[2]=(y*_-p*b+m*v)*F,e[3]=(u*b-d*_-f*v)*F,e[4]=(l*A-a*X-c*P)*F,e[5]=(t*X-s*A+r*P)*F,e[6]=(p*x-g*_-m*E)*F,e[7]=(h*_-u*x+f*E)*F,e[8]=(a*L-o*A+c*w)*F,e[9]=(n*A-t*L-r*w)*F,e[10]=(g*b-y*x+m*M)*F,e[11]=(d*x-h*b-f*M)*F,e[12]=(o*P-a*D-l*w)*F,e[13]=(t*D-n*P+s*w)*F,e[14]=(y*E-g*v-p*M)*F,e[15]=(h*v-d*E+u*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,p=a*d,m=o*d,M=l*c,E=l*h,x=l*d,v=n.x,b=n.y,_=n.z;return s[0]=(1-(y+m))*v,s[1]=(f+x)*v,s[2]=(g-E)*v,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+E)*_,s[9]=(p-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,h=1/o,d=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Xn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gl.prototype.isMatrix4=!0;It=gl,Fs=new G,Yn=new It,_0=new G(0,0,0),E0=new G(1,1,1),Gi=new G,Qo=new G,Dn=new G,_d=new It,Ed=new Bn,Ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,Md=new G,Os=new Bn,_i=new It,ea=new G,Nr=new G,v0=new G,b0=new Bn,vd=new G(1,0,0),bd=new G(0,1,0),wd=new G(0,0,1),Sd={type:"added"},w0={type:"removed"},ks={type:"childadded",child:null},Vc={type:"childremoved",child:null},hn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Ri,n=new Bn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new lt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(vd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Nr,ea,this.up):_i.lookAt(ea,Nr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(_i),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),ks.child=e,this.dispatchEvent(ks),ks.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w0),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new G(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ve=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ta={h:0,s:0,l:0};nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=$h(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Ff[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Et.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=pt){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ta);let n=zr(zi.h,ta.h,t),s=zr(zi.s,ta.s,t),r=zr(zi.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new nt;nt.NAMES=Ff;Zr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Jr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new G,Ei=new G,Xc=new G,Mi=new G,Gs=new G,zs=new G,Td=new G,qc=new G,Yc=new G,$c=new G,Zc=new kt,Jc=new kt,Kc=new kt,wi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Ei.subVectors(n,t),Xc.subVectors(e,t);let a=$n.dot($n),o=$n.dot(Ei),l=$n.dot(Xc),c=Ei.dot(Ei),h=Ei.dot(Xc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Ei.subVectors(e,t),$n.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),$n.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),zs.subVectors(r,n),qc.subVectors(e,n);let l=Gs.dot(qc),c=zs.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=Gs.dot(Yc),d=zs.dot(Yc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);$c.subVectors(e,r);let f=Gs.dot($c),g=zs.dot($c);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(zs,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Td.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Td,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(Gs,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),ia.subVectors(this.max,Br),Vs.subVectors(e.a,Br),Ws.subVectors(e.b,Br),Xs.subVectors(e.c,Br),Vi.subVectors(Ws,Vs),Wi.subVectors(Xs,Ws),hs.subVectors(Vs,Xs);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-hs.z,hs.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,hs.z,0,-hs.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-hs.y,hs.x,0];return!jc(t,Vs,Ws,Xs,ia)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,Vs,Ws,Xs,ia))?!1:(sa.crossVectors(Vi,Wi),t=[sa.x,sa.y,sa.z],jc(t,Vs,Ws,Xs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new G,new G,new G,new G,new G,new G,new G,new G],Zn=new G,na=new Ai,Vs=new G,Ws=new G,Xs=new G,Vi=new G,Wi=new G,hs=new G,Br=new G,ia=new G,sa=new G,us=new G;Jt=new G,ra=new Pe,T0=0,ln=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=If,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.array)}},Kr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},jr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},R0=new Ai,Ur=new G,Qc=new G,qi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):R0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Qc)),this.expandByPoint(Ur.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A0=0,Wn=new It,eh=new hn,qs=new G,Hn=new Ai,Fr=new Ai,an=new G,Xt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qm(e)?jr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Fr.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Fr.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Fr.min),Hn.expandByPoint(Fr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),an.add(qs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new G,l[P]=new G;let h=new G,d=new G,u=new G,f=new Pe,g=new Pe,y=new Pe,p=new G,m=new G;function M(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let L=1/(g.x*y.y-y.x*g.y);isFinite(L)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(L),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(L),o[P].add(p),o[A].add(p),o[D].add(p),l[P].add(m),l[A].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let D=E[P],L=D.start,X=D.count;for(let I=L,F=L+X;I<F;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new G,v=new G,b=new G,_=new G;function w(P){b.fromBufferAttribute(s,P),_.copy(b);let A=o[P];x.copy(A),x.sub(b.multiplyScalar(b.dot(A))).normalize(),v.crossVectors(_,A);let L=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,A=n.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new ln(u,h,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new G,C0=new G,P0=new lt,Nn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=th.subVectors(n,t).cross(C0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||P0.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I0=0,li=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=gr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ah,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bi=new G,nh=new G,oa=new G,aa=new G,Ci=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nh.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=aa.dot(this.direction),l=-aa.dot(oa),c=aa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nh).addScaledVector(oa,u),f}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(l),v=Math.abs(c),b=Math.abs(h),_,w,P,A,D,L,X,I,F,$,H,j;if(x>=v&&x>=b?(P=l,L=d,F=g,j=m,l>=0?(_=c,w=h,A=u,D=f,X=y,I=p,$=M,H=E):(_=h,w=c,A=f,D=u,X=p,I=y,$=E,H=M)):v>=b?(P=c,L=u,F=y,j=M,c>=0?(_=h,w=l,A=f,D=d,X=p,I=g,$=E,H=m):(_=l,w=h,A=d,D=f,X=g,I=p,$=m,H=E)):(P=h,L=f,F=p,j=E,h>=0?(_=l,w=c,A=d,D=u,X=g,I=y,$=m,H=M):(_=c,w=l,A=u,D=d,X=y,I=g,$=M,H=m)),P===0)return null;let N=_/P,V=w/P,Y=1/P,J=A-N*L,ce=D-V*L,q=X-N*F,le=I-V*F,pe=$-N*j,xe=H-V*j,Ee=pe*le-xe*q,He=J*xe-ce*pe,Je=q*ce-le*J;if(s){if(Ee<0||He<0||Je<0)return null}else if((Ee<0||He<0||Je<0)&&(Ee>0||He>0||Je>0))return null;let Ue=Ee+He+Je;if(Ue===0)return null;let Te=Y*(Ee*L+He*F+Je*j);return(Ue>0?Te<0:Te>0)?null:this.at(Te/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rd=new It,ds=new Ci,la=new qi,Ad=new G,ca=new G,ha=new G,ua=new G,ih=new G,da=new G,Cd=new G,fa=new G,R=class extends hn{constructor(e=new Xt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ih.fromBufferAttribute(d,e),a?da.addScaledVector(ih,h):da.addScaledVector(ih.sub(t),h))}t.add(da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(la.containsPoint(ds.origin)===!1&&(ds.intersectSphere(la,Ad)===null||ds.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,v=E;x<v;x+=3){let b=o.getX(x),_=o.getX(x+1),w=o.getX(x+2);s=pa(this,m,e,n,c,h,d,b,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),x=o.getX(p+2);s=pa(this,a,e,n,c,h,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,v=E;x<v;x+=3){let b=x,_=x+1,w=x+2;s=pa(this,m,e,n,c,h,d,b,_,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,x=p+2;s=pa(this,a,e,n,c,h,d,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Wa=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fs=new qi,D0=new Pe(.5,.5),ma=new G,Yi=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],x=r[14],v=r[15];if(s[0].setComponents(c-a,f-h,m-g,v-M).normalize(),s[1].setComponents(c+a,f+h,m+g,v+M).normalize(),s[2].setComponents(c+o,f+d,m+y,v+E).normalize(),s[3].setComponents(c-o,f-d,m-y,v-E).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,m-p,v-x).normalize();else if(s[4].setComponents(c-l,f-u,m-p,v-x).normalize(),t===Xn)s[5].setComponents(c+l,f+u,m+p,v+x).normalize();else if(t===er)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=D0.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new It,Xa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ps=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new G,Ya=new G,Id=new It,Or=new Ci,ga=new qi,sh=new G,Ld=new G,$a=class extends hn{constructor(e=new Xt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Ya.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new Mt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;Id.copy(s).invert(),Or.copy(e.ray).applyMatrix4(Id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=xa(this,e,Or,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(f),m=xa(this,e,Or,l,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=c){let m=xa(this,e,Or,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=xa(this,e,Or,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Dd=new G,Hd=new G,ar=class extends $a{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Dd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Dd.distanceTo(Hd);e.setAttribute("lineDistance",new Mt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lr=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new It,ph=new Ci,ya=new qi,_a=new G,Qr=class extends hn{constructor(e=new Xt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Nd.copy(s).invert(),ph.copy(e.ray).applyMatrix4(Nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let p=c.getX(g);_a.fromBufferAttribute(d,p),Bd(_a,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)_a.fromBufferAttribute(d,g),Bd(_a,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};eo=class extends _n{constructor(e=[],t=ys,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rt=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends _n{constructor(e,t,n=jn,s,r,a,o=cn,l=cn,c,h=Ti,d=1){if(h!==Ti&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends Pi{constructor(e,t=jn,n=ys,s,r,a=cn,o=cn,l,c=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ee=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,p,m,M,E,x,v,b,_,w,P){let A=x/_,D=v/w,L=x/2,X=v/2,I=b/2,F=_+1,$=w+1,H=0,j=0,N=new G;for(let V=0;V<$;V++){let Y=V*D-X;for(let J=0;J<F;J++){let ce=J*A-L;N[y]=ce*M,N[p]=Y*E,N[m]=I,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=b>0?1:-1,h.push(N.x,N.y,N.z),d.push(J/_),d.push(1-V/w),H+=1}}for(let V=0;V<w;V++)for(let Y=0;Y<_;Y++){let J=u+Y+F*V,ce=u+Y+F*(V+1),q=u+(Y+1)+F*(V+1),le=u+(Y+1)+F*V;l.push(J,ce,le),l.push(ce,q,le),j+=6}o.addGroup(f,j,P),f+=j,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ye=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function M(){let x=new G,v=new G,b=0,_=(t-e)/n;for(let w=0;w<=r;w++){let P=[],A=w/r,D=A*(t-e)+e;for(let L=0;L<=s;L++){let X=L/s,I=X*l+o,F=Math.sin(I),$=Math.cos(I);v.x=D*F,v.y=-A*n+p,v.z=D*$,d.push(v.x,v.y,v.z),x.set(F,_,$).normalize(),u.push(x.x,x.y,x.z),f.push(X,1-A),P.push(g++)}y.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let A=y[P][w],D=y[P+1][w],L=y[P+1][w+1],X=y[P][w+1];(e>0||P!==0)&&(h.push(A,D,X),b+=3),(t>0||P!==r-1)&&(h.push(D,L,X),b+=3)}c.addGroup(m,b,0),m+=b}function E(x){let v=g,b=new Pe,_=new G,w=0,P=x===!0?e:t,A=x===!0?1:-1;for(let L=1;L<=s;L++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let I=L/s*l+o,F=Math.cos(I),$=Math.sin(I);_.x=P*$,_.y=p*A,_.z=P*F,d.push(_.x,_.y,_.z),u.push(0,A,0),b.x=F*.5+.5,b.y=$*.5*A+.5,f.push(b.x,b.y),g++}for(let L=0;L<s;L++){let X=v+L,I=D+L;x===!0?h.push(I,I+1,X):h.push(I+1,I,X),w+=3}c.addGroup(m,w,x===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class i extends ye{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new G,x=new G,v=new G;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],x),f(t[b+2],v),l(E,x,v,M)}function l(M,E,x,v){let b=v+1,_=[];for(let w=0;w<=b;w++){_[w]=[];let P=M.clone().lerp(x,w/b),A=E.clone().lerp(x,w/b),D=b-w;for(let L=0;L<=D;L++)L===0&&w===b?_[w][L]=P:_[w][L]=P.clone().lerp(A,L/D)}for(let w=0;w<b;w++)for(let P=0;P<2*(b-w)-1;P++){let A=Math.floor(P/2);P%2===0?(u(_[w][A+1]),u(_[w+1][A]),u(_[w][A])):(u(_[w][A+1]),u(_[w+1][A+1]),u(_[w+1][A]))}}function c(M){let E=new G;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let M=new G;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=p(M)/2/Math.PI+.5,v=m(M)/Math.PI+.5;a.push(x,1-v)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],v=a[M+4],b=Math.max(E,x,v),_=Math.min(E,x,v);b>.9&&_<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),v<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let M=new G,E=new G,x=new G,v=new G,b=new Pe,_=new Pe,w=new Pe;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),b.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),v.copy(M).add(E).add(x).divideScalar(3);let D=p(v);y(b,A+0,M,D),y(_,A+2,E,D),y(w,A+4,x,D)}}function y(M,E,x,v){v<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=v/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},dn=class i extends Za{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ea=new G,Ma=new G,rh=new G,va=new wi,io=class extends Xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ks*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=va;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),va.getNormal(rh),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let E=(M+1)%3,x=d[M],v=d[E],b=va[h[M]],_=va[h[E]],w=`${x}_${v}`,P=`${v}_${x}`,A=u.get(P);A?(rh.dot(A.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(_.x,_.y,_.z)),u.set(P,null)):u.has(w)||u.set(w,{index0:c[M],index1:c[E],normal:rh.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:p}=g;Ea.fromBufferAttribute(o,y),Ma.fromBufferAttribute(o,p),f.push(Ea.x,Ea.y,Ea.z),f.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},cr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ja=class extends cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ud=new G,Fd=new G,oh=new jh,ah=new jh,lh=new jh,hr=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),c=Fd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),oh.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,p),ah.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,p),lh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(oh.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ah.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),lh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(oh.calc(l),ah.calc(l),lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};so=class extends Fn{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(e,s.x,r.x,a.x,o.x),Wr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Fn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Wr(e,s.x,r.x,a.x,o.x),Wr(e,s.y,r.y,a.y,o.y),Wr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ro=class extends Fn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Fn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Fn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Fn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vr(e,s.x,r.x,a.x),Vr(e,s.y,r.y,a.y),Vr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Od(o,l.x,c.x,h.x,d.x),Od(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:Ja,CatmullRomCurve3:hr,CubicBezierCurve:so,CubicBezierCurve3:Ka,EllipseCurve:cr,LineCurve:ro,LineCurve3:ja,QuadraticBezierCurve:oo,QuadraticBezierCurve3:Qa,SplineCurve:ao}),el=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lo=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ro(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oo(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new so(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},En=class extends lo{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}};yh=class{static triangulate(e,t,n=2){return G0(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Gd(e),zd(n,e);let a=e.length;t.forEach(Gd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,zd(n,t[l]);let o=yh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};On=class i extends Xt{constructor(e=new En([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:sg,E,x=!1,v,b,_,w;if(m){E=m.getSpacedPoints(h),x=!0,u=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,ae),b=new G,_=new G,w=new G}u||(p=0,f=0,g=0,y=0);let P=o.extractPoints(c),A=P.shape,D=P.holes;if(!oi.isClockWise(A)){A=A.reverse();for(let ae=0,Me=D.length;ae<Me;ae++){let te=D[ae];oi.isClockWise(te)&&(D[ae]=te.reverse())}}function X(ae){let te=10000000000000001e-36,Ae=ae[0];for(let we=1;we<=ae.length;we++){let $e=we%ae.length,Oe=ae[$e],re=Oe.x-Ae.x,Se=Oe.y-Ae.y,Ce=re*re+Se*Se,O=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ae.x),Math.abs(Ae.y)),De=te*O*O;if(Ce<=De){ae.splice($e,1),we--;continue}Ae=Oe}}X(A),D.forEach(X);let I=D.length,F=A;for(let ae=0;ae<I;ae++){let Me=D[ae];A=A.concat(Me)}function $(ae,Me,te){return Me||ot("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(Me,te)}let H=A.length;function j(ae,Me,te){let Ae,we,$e,Oe=ae.x-Me.x,re=ae.y-Me.y,Se=te.x-ae.x,Ce=te.y-ae.y,O=Oe*Oe+re*re,De=Oe*Ce-re*Se;if(Math.abs(De)>Number.EPSILON){let he=Math.sqrt(O),Re=Math.sqrt(Se*Se+Ce*Ce),ie=Me.x-re/he,W=Me.y+Oe/he,Q=te.x-Ce/Re,B=te.y+Se/Re,T=((Q-ie)*Ce-(B-W)*Se)/(Oe*Ce-re*Se);Ae=ie+Oe*T-ae.x,we=W+re*T-ae.y;let S=Ae*Ae+we*we;if(S<=2)return new Pe(Ae,we);$e=Math.sqrt(S/2)}else{let he=!1;Oe>Number.EPSILON?Se>Number.EPSILON&&(he=!0):Oe<-Number.EPSILON?Se<-Number.EPSILON&&(he=!0):Math.sign(re)===Math.sign(Ce)&&(he=!0),he?(Ae=-re,we=Oe,$e=Math.sqrt(O)):(Ae=Oe,we=re,$e=Math.sqrt(O/2))}return new Pe(Ae/$e,we/$e)}let N=[];for(let ae=0,Me=F.length,te=Me-1,Ae=ae+1;ae<Me;ae++,te++,Ae++)te===Me&&(te=0),Ae===Me&&(Ae=0),N[ae]=j(F[ae],F[te],F[Ae]);let V=[],Y,J=N.concat();for(let ae=0,Me=I;ae<Me;ae++){let te=D[ae];Y=[];for(let Ae=0,we=te.length,$e=we-1,Oe=Ae+1;Ae<we;Ae++,$e++,Oe++)$e===we&&($e=0),Oe===we&&(Oe=0),Y[Ae]=j(te[Ae],te[$e],te[Oe]);V.push(Y),J=J.concat(Y)}let ce;if(p===0)ce=oi.triangulateShape(F,D);else{let ae=[],Me=[];for(let te=0;te<p;te++){let Ae=te/p,we=f*Math.cos(Ae*Math.PI/2),$e=g*Math.sin(Ae*Math.PI/2)+y;for(let Oe=0,re=F.length;Oe<re;Oe++){let Se=$(F[Oe],N[Oe],$e);He(Se.x,Se.y,-we),Ae===0&&ae.push(Se)}for(let Oe=0,re=I;Oe<re;Oe++){let Se=D[Oe];Y=V[Oe];let Ce=[];for(let O=0,De=Se.length;O<De;O++){let he=$(Se[O],Y[O],$e);He(he.x,he.y,-we),Ae===0&&Ce.push(he)}Ae===0&&Me.push(Ce)}}ce=oi.triangulateShape(ae,Me)}let q=ce.length,le=g+y;for(let ae=0;ae<H;ae++){let Me=u?$(A[ae],J[ae],le):A[ae];x?(_.copy(v.normals[0]).multiplyScalar(Me.x),b.copy(v.binormals[0]).multiplyScalar(Me.y),w.copy(E[0]).add(_).add(b),He(w.x,w.y,w.z)):He(Me.x,Me.y,0)}for(let ae=1;ae<=h;ae++)for(let Me=0;Me<H;Me++){let te=u?$(A[Me],J[Me],le):A[Me];x?(_.copy(v.normals[ae]).multiplyScalar(te.x),b.copy(v.binormals[ae]).multiplyScalar(te.y),w.copy(E[ae]).add(_).add(b),He(w.x,w.y,w.z)):He(te.x,te.y,d/h*ae)}for(let ae=p-1;ae>=0;ae--){let Me=ae/p,te=f*Math.cos(Me*Math.PI/2),Ae=g*Math.sin(Me*Math.PI/2)+y;for(let we=0,$e=F.length;we<$e;we++){let Oe=$(F[we],N[we],Ae);He(Oe.x,Oe.y,d+te)}for(let we=0,$e=D.length;we<$e;we++){let Oe=D[we];Y=V[we];for(let re=0,Se=Oe.length;re<Se;re++){let Ce=$(Oe[re],Y[re],Ae);x?He(Ce.x,Ce.y+E[h-1].y,E[h-1].x+te):He(Ce.x,Ce.y,d+te)}}}pe(),xe();function pe(){let ae=s.length/3;if(u){let Me=0,te=H*Me;for(let Ae=0;Ae<q;Ae++){let we=ce[Ae];Je(we[2]+te,we[1]+te,we[0]+te)}Me=h+p*2,te=H*Me;for(let Ae=0;Ae<q;Ae++){let we=ce[Ae];Je(we[0]+te,we[1]+te,we[2]+te)}}else{for(let Me=0;Me<q;Me++){let te=ce[Me];Je(te[2],te[1],te[0])}for(let Me=0;Me<q;Me++){let te=ce[Me];Je(te[0]+H*h,te[1]+H*h,te[2]+H*h)}}n.addGroup(ae,s.length/3-ae,0)}function xe(){let ae=s.length/3,Me=0;Ee(F,Me),Me+=F.length;for(let te=0,Ae=D.length;te<Ae;te++){let we=D[te];Ee(we,Me),Me+=we.length}n.addGroup(ae,s.length/3-ae,1)}function Ee(ae,Me){let te=ae.length;for(;--te>=0;){let Ae=te,we=te-1;we<0&&(we=ae.length-1);for(let $e=0,Oe=h+p*2;$e<Oe;$e++){let re=H*$e,Se=H*($e+1),Ce=Me+Ae+re,O=Me+we+re,De=Me+we+Se,he=Me+Ae+Se;Ue(Ce,O,De,he)}}}function He(ae,Me,te){l.push(ae),l.push(Me),l.push(te)}function Je(ae,Me,te){Te(ae),Te(Me),Te(te);let Ae=s.length/3,we=M.generateTopUV(n,s,Ae-3,Ae-2,Ae-1);Ie(we[0]),Ie(we[1]),Ie(we[2])}function Ue(ae,Me,te,Ae){Te(ae),Te(Me),Te(Ae),Te(Me),Te(te),Te(Ae);let we=s.length/3,$e=M.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);Ie($e[0]),Ie($e[1]),Ie($e[3]),Ie($e[1]),Ie($e[2]),Ie($e[3])}function Te(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Ie(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new mh[s.type]().fromJSON(s)),new i(n,e.options)}},sg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-d),new Pe(u,1-g),new Pe(y,1-m)]:[new Pe(o,1-l),new Pe(h,1-d),new Pe(f,1-g),new Pe(p,1-m)]}};Lt=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let x=E*d-r;g.push(x,-M,0),y.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,x=M+c*(m+1),v=M+1+c*(m+1),b=M+1+c*m;f.push(E,x,b),f.push(x,v,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new G,g=new Pe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,x=M+n+1,v=M+n+2,b=M+1;o.push(E,x,b),o.push(x,v,b)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},po=class i extends Xt{constructor(e=new En([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;oi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];oi.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=oi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+d,x=M[1]+d,v=M[2]+d;n.push(E,x,v),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return og(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};at=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new G,u=new G,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,x=a+E*o,v=e*Math.cos(x),b=Math.sqrt(e*e-v*v),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let P=w/t,A=s+P*r;d.x=-b*Math.cos(A),d.y=v,d.z=b*Math.sin(A),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),p.push(P+_,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],x=h[m][M],v=h[m+1][M],b=h[m+1][M+1];(m!==0||a>0)&&f.push(E,x,b),(m!==n-1||l<Math.PI)&&f.push(x,v,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mn=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new G,f=new G,g=new G;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,x=(s+1)*y+p;l.push(m,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Vf={clone:Ms,merge:vn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},U=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=yl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nl=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};$i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=e,o=2*t-n;break;case fh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=e,l=2*n-t;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*y+.5*g,x=f*p-f*y;for(let v=0;v!==o;++v)r[v]=m*a[h+v]+M*a[c+v]+E*a[l+v]+x*a[d+v];return r}},rl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ol=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},al=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=f*u+g*2,M=d[m],E=d[m+1],x=e*u+g*2,v=h[x],b=h[x+1],_=ug(n,t,M,v,s);r[g]=Wf(_,y,E,b,p)}return r}};kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new al(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ot("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&e0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ka;Zi=class extends kn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Xr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;ll=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";cl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";hl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;Ji=class extends kn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Xr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;ul=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";Ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xf=new dl,dr=class{constructor(e){this.manager=e!==void 0?e:Xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";$s=new WeakMap,fl=class extends dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ia.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=$s.get(a);d===void 0&&(d=[],$s.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=tr("img");function l(){h(),t&&t(this);let d=$s.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ia.remove(`image:${e}`);let u=$s.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ia.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},go=class extends dr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},xo=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends xo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new It,Yd=new G,$d=new G,pl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new G,Ra=new Bn,ri=new G,_o=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ra,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ra,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ta,Ra,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ra,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new G,Zd=new Pe,Jd=new Pe,Sn=class extends _o{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Zd,Jd),t.subVectors(Jd,Zd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eo=class extends _o{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends pl{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends xo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zs=-90,Js=1,fr=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Zs,Js,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Zs,Js,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Zs,Js,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Zs,Js,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Zs,Js,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ml=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eu="\\[\\]\\.:\\/",dg=new RegExp("["+eu+"]","g"),tu="[^"+eu+"]",fg="[^"+eu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",tu),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),yg=new RegExp("^"+pg+mg+gg+xg+"$"),_g=["material","materials","bones","map"],Eh=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Eh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_v=new Float32Array(1),Kd=new It,vo=class{constructor(e,t,n=0,s=1/0){this.ray=new Ci(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Kd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kd),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(jd),n}};bo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,st("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},pr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},au=class au{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;vh=au,Aa=new Ai,wo=class extends ar{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Xt;r.setIndex(new ln(n,1)),r.setAttribute("position",new ln(s,3)),super(r,new ps({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Aa.setFromObject(this.object),Aa.isEmpty())return;let e=Aa.min,t=Aa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},So=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function fp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function i_(i,e,t,n,s,r){let a=new nt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let x=M.backgroundBlurriness>0;E=e.get(E,x)}return E}function g(M){let E=!1,x=f(M);x===null?p(a,o):x&&x.isColor&&(p(x,1),E=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let x=f(E);x&&x.isCubeTexture?(c===void 0&&(c=new R(new ee(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ms(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new R(new Lt(2,2),new ci({name:"BackgroundMaterial",uniforms:Ms(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(rc,Qh(i)),t.buffers.color.setClear(rc.r,rc.g,rc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:y,dispose:m}}function s_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,L,X,I,F){let $=!1,H=d(D,I,X,L);r!==H&&(r=H,c(r.object)),$=f(D,I,X,F),$&&g(D,I,X,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(D,L,X,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,L,X,I){let F=I.wireframe===!0,$=n[L.id];$===void 0&&($={},n[L.id]=$);let H=D.isInstancedMesh===!0?D.id:0,j=$[H];j===void 0&&(j={},$[H]=j);let N=j[X.id];N===void 0&&(N={},j[X.id]=N);let V=N[F];return V===void 0&&(V=u(l()),N[F]=V),V}function u(D){let L=[],X=[],I=[];for(let F=0;F<t;F++)L[F]=0,X[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,L,X,I){let F=r.attributes,$=L.attributes,H=0,j=X.getAttributes();for(let N in j)if(j[N].location>=0){let Y=F[N],J=$[N];if(J===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(D,L,X,I){let F={},$=L.attributes,H=0,j=X.getAttributes();for(let N in j)if(j[N].location>=0){let Y=$[N];Y===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),F[N]=J,H++}r.attributes=F,r.attributesNum=H,r.index=I}function y(){let D=r.newAttributes;for(let L=0,X=D.length;L<X;L++)D[L]=0}function p(D){m(D,0)}function m(D,L){let X=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;X[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),F[D]!==L&&(i.vertexAttribDivisor(D,L),F[D]=L)}function M(){let D=r.newAttributes,L=r.enabledAttributes;for(let X=0,I=L.length;X<I;X++)L[X]!==D[X]&&(i.disableVertexAttribArray(X),L[X]=0)}function E(D,L,X,I,F,$,H){H===!0?i.vertexAttribIPointer(D,L,X,F,$):i.vertexAttribPointer(D,L,X,I,F,$)}function x(D,L,X,I){y();let F=I.attributes,$=X.getAttributes(),H=L.defaultAttributeValues;for(let j in $){let N=$[j];if(N.location>=0){let V=F[j];if(V===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let Y=V.normalized,J=V.itemSize,ce=e.get(V);if(ce===void 0)continue;let q=ce.buffer,le=ce.type,pe=ce.bytesPerElement,xe=le===i.INT||le===i.UNSIGNED_INT||V.gpuType===vl;if(V.isInterleavedBufferAttribute){let Ee=V.data,He=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Je=V.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Ue=0;Ue<N.locationSize;Ue++)m(N.location+Ue,Ee.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)p(N.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ue=0;Ue<N.locationSize;Ue++)E(N.location+Ue,J/N.locationSize,le,Y,He*pe,(Je+J/N.locationSize*Ue)*pe,xe)}else{if(V.isInstancedBufferAttribute){for(let Ee=0;Ee<N.locationSize;Ee++)m(N.location+Ee,V.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ee=0;Ee<N.locationSize;Ee++)p(N.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ee=0;Ee<N.locationSize;Ee++)E(N.location+Ee,J/N.locationSize,le,Y,J*pe,J/N.locationSize*Ee*pe,xe)}}else if(H!==void 0){let Y=H[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(N.location,Y);break;case 3:i.vertexAttrib3fv(N.location,Y);break;case 4:i.vertexAttrib4fv(N.location,Y);break;default:i.vertexAttrib1fv(N.location,Y)}}}}M()}function v(){P();for(let D in n){let L=n[D];for(let X in L){let I=L[X];for(let F in I){let $=I[F];for(let H in $)h($[H].object),delete $[H];delete I[F]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let X in L){let I=L[X];for(let F in I){let $=I[F];for(let H in $)h($[H].object),delete $[H];delete I[F]}}delete n[D.id]}function _(D){for(let L in n){let X=n[L];for(let I in X){let F=X[I];if(F[D.id]===void 0)continue;let $=F[D.id];for(let H in $)h($[H].object),delete $[H];delete F[D.id]}}}function w(D){for(let L in n){let X=n[L],I=D.isInstancedMesh===!0?D.id:0,F=X[I];if(F!==void 0){for(let $ in F){let H=F[$];for(let j in H)h(H[j].object),delete H[j];delete F[$]}delete X[I],Object.keys(X).length===0&&delete n[L]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function r_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function o_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==Qn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:v,samples:b}}function a_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,x=m.clippingState||null;l.value=x,x=h(g,u,E,f);for(let v=0;v!==E;++v)x[v]=t[v];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=f+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=f;E!==y;++E,x+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function Yf(i,e,t){return new Uo(i,{minFilter:Ii,generateMipmaps:e,type:ei,colorSpace:qr,depthBuffer:t})}function Oo(i,e,t){return new ci({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:An,blending:gs,depthTest:!1,depthWrite:!1})}function f_(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mp}u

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
	`)}function p_(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function m_(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function $f(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zf(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===_l||f===El)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Uo(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===_l||f===El,y=f===ys||f===xr;if(g||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ac(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new ac(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===_l?u.mapping=ys:f===El&&(u.mapping=xr),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function x_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function y_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?jr:Kr,x=new E(Math.ceil(M/3)*6,1),v=x.array;if(y!==null){let _=y.array;m=y.version;for(let w=0,P=0;w<M;w+=3){let A=_[w+0],D=_[w+1],L=_[w+2];v[P++]=A,v[P++]=D,v[P++]=D,v[P++]=L,v[P++]=L,v[P++]=A}}else{m=p.version;for(let _=0,w=0;_<M;_+=3){let P=_+0,A=_+1,D=_+2;v[w++]=P,v[w++]=A,v[w++]=A,v[w++]=D,v[w++]=D,v[w++]=P}}x.version=m;let b=r.get(g);b&&e.remove(b),r.set(g,x)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function __(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let x=o.attributes.position.count*E,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*v*4*d),_=new $r(b,x,v,d);_.type=Qn,_.needsUpdate=!0;let w=E*4;for(let A=0;A<d;A++){let D=p[A],L=m[A],X=M[A],I=x*v*4*A;for(let F=0;F<D.count;F++){let $=F*w;f===!0&&(s.fromBufferAttribute(D,F),b[I+$+0]=s.x,b[I+$+1]=s.y,b[I+$+2]=s.z,b[I+$+3]=0),g===!0&&(s.fromBufferAttribute(L,F),b[I+$+4]=s.x,b[I+$+5]=s.y,b[I+$+6]=s.z,b[I+$+7]=0),y===!0&&(s.fromBufferAttribute(X,F),b[I+$+8]=s.x,b[I+$+9]=s.y,b[I+$+10]=s.z,b[I+$+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new Pe(x,v)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function v_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function w_(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new R(h,d),f=new Eo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],x=!1;this.setSize=function(v,b){a.setSize(v,b),o!==null&&o.setSize(v,b),l!==null&&l.setSize(v,b);for(let _=0;_<E.length;_++){let w=E[_];w.setSize&&w.setSize(v,b)}},this.setEffects=function(v){E=v,x=E.length>0&&E[0].isRenderPass===!0;let b=a.width,_=a.height;E.length>0&&o===null&&(o=new Un(b,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Un(b,_,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&E.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Pi(b,_),r===!0&&(c.format=Li,c.type=_s)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(b,_),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,b){if(p||v.toneMapping===hi&&E.length===0)return!1;if(M=b,b!==null){let _=b.width,w=b.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return x===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=hi,!0},this.hasRenderPass=function(){return x},this.end=function(v,b){v.toneMapping=m,p=!0;let _=a,w=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(v,w,_,b),A.needsSwap!==!1&&(_=w,w=w===o?l:o))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,d.defines={},Et.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let P=b_[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(M),v.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ep.set(n),i.uniformMatrix2fv(this.addr,!1,ep),tn(t,n)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),tn(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),tn(t,n)}}function L_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function B_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(yp):r=xp,t.setTexture2D(e||r,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(_p):r=vp,t.setTextureCube(e||r,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ep,s)}function W_(i){switch(i){case 5126:return S_;case 35664:return T_;case 35665:return R_;case 35666:return A_;case 35674:return C_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return H_;case 35669:case 35673:return N_;case 5125:return B_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(i,e){i.uniform1fv(this.addr,e)}function q_(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function $_(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function Z_(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J_(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K_(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j_(i,e){i.uniform1iv(this.addr,e)}function Q_(i,e){i.uniform2iv(this.addr,e)}function eE(i,e){i.uniform3iv(this.addr,e)}function tE(i,e){i.uniform4iv(this.addr,e)}function nE(i,e){i.uniform1uiv(this.addr,e)}function iE(i,e){i.uniform2uiv(this.addr,e)}function sE(i,e){i.uniform3uiv(this.addr,e)}function rE(i,e){i.uniform4uiv(this.addr,e)}function oE(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc(yp):a=xp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function aE(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mp,r[a])}function lE(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cc(_p):a=vp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cE(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ep,r[a])}function hE(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return $_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return eE;case 35669:case 35673:return tE;case 5125:return nE;case 36294:return iE;case 36295:return sE;case 36296:return rE;case 35678:case 36198:case 36298:case 36306:case 35682:return oE;case 35679:case 36299:case 36307:return aE;case 35680:case 36300:case 36308:case 36293:return lE;case 36289:case 36303:case 36311:case 36292:return cE}}function tp(i,e){i.seq.push(e),i.map[e.id]=e}function uE(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){tp(t,c===void 0?new uu(o,i,e):new du(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new fu(o),tp(t,d)),t=d}}}function np(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function pE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function mE(i){Et._getMatrix(ip,Et.workingColorSpace,i);let e=`mat3( ${ip.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case Yr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pE(i.getShaderSource(e),o)}else return r}function gE(i,e){let t=mE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function yE(i,e){let t=xE[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _E(){Et.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function ME(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bo(i){return i!==""}function rp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function pu(i){return i.replace(bE,wE)}function wE(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pu(t)}function ap(i){return i.replace(SE,TE)}function TE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function AE(i){return RE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function PE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":CE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function LE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IE[i.combine]||"ENVMAP_BLENDING_NONE"}function DE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=AE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PE(t),d=LE(t),u=EE(t),f=ME(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(y=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?mt.tonemapping_pars_fragment:"",t.toneMapping!==hi?yE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,gE("linearToOutputTexel",t.outputColorSpace),_E(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),a=pu(a),a=rp(a,t),a=op(a,t),o=pu(o),o=rp(o,t),o=op(o,t),a=ap(a),o=ap(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+a,E=m+p+o,x=np(s,s.VERTEX_SHADER,M),v=np(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(x)||"",X=s.getShaderInfoLog(v)||"",I=D.trim(),F=L.trim(),$=X.trim(),H=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,v);else{let N=sp(s,x,"vertex"),V=sp(s,v,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+N+`
`+V)}else I!==""?st("WebGLProgram: Program Info Log:",I):(F===""||$==="")&&(j=!1);j&&(A.diagnostics={runnable:H,programLog:I,vertexShader:{log:F,prefix:y},fragmentShader:{log:$,prefix:p}})}s.deleteShader(x),s.deleteShader(v),_=new _r(s,g),w=vE(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,dE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=v,this}function NE(i){return i===ji||i===Do||i===Ho}function BE(i,e,t,n,s,r){let a=new rr,o=new mu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,P,A,D,L){let X=A.fog,I=D.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||F,$),j=u[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&st("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=V!==void 0?V.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let ce,q,le,pe;if(j){let Xe=di[j];ce=Xe.vertexShader,q=Xe.fragmentShader}else{ce=_.vertexShader,q=_.fragmentShader;let Xe=o.getVertexShaderStage(_),Ct=o.getFragmentShaderStage(_);o.update(_,Xe,Ct),le=Xe.id,pe=Ct.id}let xe=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Je=D.isBatchedMesh===!0,Ue=!!_.map,Te=!!_.matcap,Ie=!!H,ae=Ie&&H.isPMREMTexture===!0,Me=!!_.aoMap,te=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,$e=!!_.displacementMap,Oe=!!_.emissiveMap,re=!!_.metalnessMap,Se=!!_.roughnessMap,Ce=_.anisotropy>0,O=_.clearcoat>0,De=_.diffuseRoughness>0,he=_.dispersion>0,Re=_.retroreflectivity>0,ie=_.iridescence>0,W=_.sheen>0,Q=_.transmission>0,B=Ce&&!!_.anisotropyMap,T=O&&!!_.clearcoatMap,S=O&&!!_.clearcoatNormalMap,k=O&&!!_.clearcoatRoughnessMap,ne=De&&!!_.diffuseRoughnessMap,K=ie&&!!_.iridescenceMap,_e=ie&&!!_.iridescenceThicknessMap,ve=W&&!!_.sheenColorMap,de=W&&!!_.sheenRoughnessMap,me=!!_.specularMap,Ne=!!_.specularColorMap,z=!!_.specularIntensityMap,ge=Q&&!!_.transmissionMap,fe=Q&&!!_.thicknessMap,ke=!!_.gradientMap,Be=!!_.alphaMap,Fe=_.alphaTest>0,tt=!!_.alphaHash,dt=!!_.extensions,Le=hi;_.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Le=i.toneMapping);let it=ae?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ut={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:q,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:Je,batchingColor:Je&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:Te,envMap:Ie,envMapMode:Ie&&H.mapping,envMapPMREM:ae,envMapMaxLod:ae?it.length-1:null,envMapSize:ae?it[0].width:null,aoMap:Me,lightMap:te,bumpMap:Ae,normalMap:we,displacementMap:$e,emissiveMap:Oe,normalMapObjectSpace:we&&_.normalMapType===wf,normalMapTangentSpace:we&&_.normalMapType===sc,packedNormalMap:we&&_.normalMapType===sc&&NE(_.normalMap.format),metalnessMap:re,roughnessMap:Se,anisotropy:Ce,anisotropyMap:B,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:De,diffuseRoughnessMap:ne,dispersion:he,retroreflection:Re,iridescence:ie,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:W,sheenColorMap:ve,sheenRoughnessMap:de,specularMap:me,specularColorMap:Ne,specularIntensityMap:z,transmission:Q,transmissionMap:ge,thicknessMap:fe,gradientMap:ke,opaque:_.transparent===!1&&_.blending===gr&&_.alphaToCoverage===!1,alphaMap:Be,alphaTest:Fe,alphaHash:tt,combine:_.combine,mapUv:Ue&&f(_.map.channel),aoMapUv:Me&&f(_.aoMap.channel),lightMapUv:te&&f(_.lightMap.channel),bumpMapUv:Ae&&f(_.bumpMap.channel),normalMapUv:we&&f(_.normalMap.channel),displacementMapUv:$e&&f(_.displacementMap.channel),emissiveMapUv:Oe&&f(_.emissiveMap.channel),metalnessMapUv:re&&f(_.metalnessMap.channel),roughnessMapUv:Se&&f(_.roughnessMap.channel),anisotropyMapUv:B&&f(_.anisotropyMap.channel),clearcoatMapUv:T&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:de&&f(_.sheenRoughnessMap.channel),specularMapUv:me&&f(_.specularMap.channel),specularColorMapUv:Ne&&f(_.specularColorMap.channel),specularIntensityMapUv:z&&f(_.specularIntensityMap.channel),transmissionMapUv:ge&&f(_.transmissionMap.channel),thicknessMapUv:fe&&f(_.thicknessMap.channel),alphaMapUv:Be&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(we||Ce),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ue||Be),fog:!!X,useFog:_.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:L.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Yt,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:dt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&_.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function y(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(w,_),m(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function p(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function m(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let w=u[_.type],P;if(w){let A=di[w];P=Vf.clone(A.uniforms)}else P=_.uniforms;return P}function E(_,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new DE(i,w,_,s),c.push(P),h.set(w,P)),P}function x(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){o.remove(_)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:b}}function UE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function FE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,f,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(u,f,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,y,p,m){let M=o(u,f,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||FE),n.length>1&&n.sort(f||cp),s.length>1&&s.sort(f||cp)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function OE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new hp,i.set(n,[a])):s>=r.length?(a=new hp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new nt};break;case"SpotLight":t={position:new G,direction:new G,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function GE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function VE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WE(i){let e=new kE,t=GE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new It,a=new It;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,M=0,E=0,x=0,v=0,b=0,_=0,w=0,P=0,A=0;c.sort(VE);for(let L=0,X=c.length;L<X;L++){let I=c[L],F=I.color,$=I.intensity,H=I.distance,j=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ji?j=I.shadow.map.texture:j=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*$,d+=F.g*$,u+=F.b*$;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],$);A++}else if(I.isSunLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=Y,n.sunShadowMap[g]=j;let J=V.getViewportCount();for(let ce=0;ce<J;ce++)n.sunShadowMatrix[y+ce]=V.getMatrix(ce),n.sunShadowCascade[y+ce]=V._cascadeData[ce];y+=J,g++}n.sun[f]=N,f++}else if(I.isDirectionalLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=N,p++}else if(I.isSpotLight){let N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(F).multiplyScalar($),N.distance=H,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[M]=N;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=V.matrix,I.castShadow){let Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=j,_++}M++}else if(I.isRectAreaLight){let N=e.get(I);N.color.copy(F).multiplyScalar($),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=N,E++}else if(I.isPointLight){let N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){let V=I.shadow,Y=t.get(I);Y.shadowIntensity=V.intensity,Y.shadowBias=V.bias,Y.shadowNormalBias=V.normalBias,Y.shadowRadius=V.radius,Y.shadowMapSize=V.mapSize,Y.shadowCameraNear=V.camera.near,Y.shadowCameraFar=V.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=I.shadow.matrix,b++}n.point[m]=N,m++}else if(I.isHemisphereLight){let N=e.get(I);N.skyColor.copy(I.color).multiplyScalar($),N.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[x]=N,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==E||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==v||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==w||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=E,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=v,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=w,D.numLightProbes=A,n.version=zE++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let x=c[M];if(x.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),d++}else if(x.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function up(i){let e=new WE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function XE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new up(i),e.set(s,[o])):r>=a.length?(o=new up(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function JE(i,e,t){let n=new Yi,s=new Pe,r=new Pe,a=new kt,o=new nl,l=new il,c={},h=t.maxTextureSize,d={[Ki]:An,[An]:Ki,[Yt]:Yt},u=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:qE,fragmentShader:YE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new R(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let m=this.type;this.render=function(b,_,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===xl&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(gs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let X=m!==this.type;X&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=b.length;I<F;I++){let $=b[I],H=$.shadow;if(H===void 0){st("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=N,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===mr){if($.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Un(s.x,s.y,{format:ji,type:ei,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Pi(s.x,s.y,Qn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else $.isPointLight?(H.map=new Uo(s.x),H.map.depthTexture=new to(s.x,jn)):(H.map=new Un(s.x,s.y),H.map.depthTexture=new Pi(s.x,s.y,jn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===To?(H.map.depthTexture.compareFunction=N?Wh:Vh,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let V=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,w);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let J=0;J<V;J++){let ce=H.getCamera(J);if($.isPointLight){let q=H.camera,le=H.matrix,pe=$.distance||q.far;pe!==q.far&&(q.far=pe,q.updateProjectionMatrix()),No.setFromMatrixPosition($.matrixWorld),q.position.copy(No),hu.copy(q.position),hu.add($E[J]),q.up.copy(ZE[J]),q.lookAt(hu),q.updateMatrixWorld(),le.makeTranslation(-No.x,-No.y,-No.z),dp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(dp,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,J),i.clear();else{J===0&&(i.setRenderTarget(H.map),i.clear());let q=H.getViewport(J);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}n=H.getFrustum(J),x(_,w,ce,$,Y,this.type)}H.isPointLightShadow!==!0&&this.type===mr&&M(H,w),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,D)};function M(b,_){let w=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:ji,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,w,f,y,null)}function E(b,_,w,P){let A=null,D=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=A.uuid,X=_.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let F=I[X];F===void 0&&(F=A.clone(),I[X]=F,_.addEventListener("dispose",v)),A=F}if(A.visible=_.visible,A.wireframe=_.wireframe,P===mr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=w}return A}function x(b,_,w,P,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let I=e.update(b),F=b.material;if(Array.isArray(F)){let $=I.groups;for(let H=0,j=$.length;H<j;H++){let N=$[H],V=F[N.materialIndex];if(V&&V.visible){let Y=E(b,V,P,D);b.onBeforeShadow(i,b,_,w,I,Y,N),i.renderBufferDirect(w,null,I,Y,b,N),b.onAfterShadow(i,b,_,w,I,Y,N)}}}else if(F.visible){let $=E(b,F,P,D);b.onBeforeShadow(i,b,_,w,I,$,null),i.renderBufferDirect(w,null,I,$,b,null),b.onAfterShadow(i,b,_,w,I,$,null)}}let X=b.children;for(let I=0,F=X.length;I<F;I++)x(X[I],_,w,P,A,D)}function v(b){b.target.removeEventListener("dispose",v);for(let w in c){let P=c[w],A=b.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function KE(i,e){function t(){let z=!1,ge=new kt,fe=null,ke=new kt(0,0,0,0);return{setMask:function(Be){fe!==Be&&!z&&(i.colorMask(Be,Be,Be,Be),fe=Be)},setLocked:function(Be){z=Be},setClear:function(Be,Fe,tt,dt,Le){Le===!0&&(Be*=dt,Fe*=dt,tt*=dt),ge.set(Be,Fe,tt,dt),ke.equals(ge)===!1&&(i.clearColor(Be,Fe,tt,dt),ke.copy(ge))},reset:function(){z=!1,fe=null,ke.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,fe=null,ke=null,Be=null;return{setReversed:function(Fe){if(ge!==Fe){let tt=e.get("EXT_clip_control");Fe?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ge=Fe;let dt=Be;Be=null,this.setClear(dt)}},getReversed:function(){return ge},setTest:function(Fe){Fe?Ee(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Fe){fe!==Fe&&!z&&(i.depthMask(Fe),fe=Fe)},setFunc:function(Fe){if(ge&&(Fe=Nf[Fe]),ke!==Fe){switch(Fe){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=Fe}},setLocked:function(Fe){z=Fe},setClear:function(Fe){Be!==Fe&&(Be=Fe,ge&&(Fe=1-Fe),i.clearDepth(Fe))},reset:function(){z=!1,fe=null,ke=null,Be=null,ge=!1}}}function s(){let z=!1,ge=null,fe=null,ke=null,Be=null,Fe=null,tt=null,dt=null,Le=null;return{setTest:function(it){z||(it?Ee(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(it){ge!==it&&!z&&(i.stencilMask(it),ge=it)},setFunc:function(it,ut,Xe){(fe!==it||ke!==ut||Be!==Xe)&&(i.stencilFunc(it,ut,Xe),fe=it,ke=ut,Be=Xe)},setOp:function(it,ut,Xe){(Fe!==it||tt!==ut||dt!==Xe)&&(i.stencilOp(it,ut,Xe),Fe=it,tt=ut,dt=Xe)},setLocked:function(it){z=it},setClear:function(it){Le!==it&&(i.clearStencil(it),Le=it)},reset:function(){z=!1,ge=null,fe=null,ke=null,Be=null,Fe=null,tt=null,dt=null,Le=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,v=null,b=null,_=null,w=new nt(0,0,0),P=0,A=!1,D=null,L=null,X=null,I=null,F=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(N)[1]),H=j>=1):N.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),H=j>=2);let V=null,Y={},J=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),q=new kt().fromArray(J),le=new kt().fromArray(ce);function pe(z,ge,fe,ke){let Be=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(z,Fe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<fe;tt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(ge+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return Fe}let xe={};xe[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(Qs),Ae(!1),we(bh),Ee(i.CULL_FACE),Me(gs);function Ee(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function He(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Je(z,ge){return u[z]!==ge?(i.bindFramebuffer(z,ge),u[z]=ge,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Ue(z,ge){let fe=g,ke=!1;if(z){fe=f.get(ge),fe===void 0&&(fe=[],f.set(ge,fe));let Be=z.textures;if(fe.length!==Be.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,tt=Be.length;Fe<tt;Fe++)fe[Fe]=i.COLOR_ATTACHMENT0+Fe;fe.length=Be.length,ke=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ke=!0);ke&&i.drawBuffers(fe)}function Te(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let Ie={[xs]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};Ie[rf]=i.MIN,Ie[of]=i.MAX;let ae={[af]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Ah]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(z,ge,fe,ke,Be,Fe,tt,dt,Le,it){if(z===gs){p===!0&&(He(i.BLEND),p=!1);return}if(p===!1&&(Ee(i.BLEND),p=!0),z!==tf){if(z!==m||it!==A){if((M!==xs||v!==xs)&&(i.blendEquation(i.FUNC_ADD),M=xs,v=xs),it)switch(z){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",z);break}else switch(z){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sh:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",z);break}E=null,x=null,b=null,_=null,w.set(0,0,0),P=0,m=z,A=it}return}Be=Be||ge,Fe=Fe||fe,tt=tt||ke,(ge!==M||Be!==v)&&(i.blendEquationSeparate(Ie[ge],Ie[Be]),M=ge,v=Be),(fe!==E||ke!==x||Fe!==b||tt!==_)&&(i.blendFuncSeparate(ae[fe],ae[ke],ae[Fe],ae[tt]),E=fe,x=ke,b=Fe,_=tt),(dt.equals(w)===!1||Le!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Le),w.copy(dt),P=Le),m=z,A=!1}function te(z,ge){z.side===Yt?He(i.CULL_FACE):Ee(i.CULL_FACE);let fe=z.side===An;ge&&(fe=!fe),Ae(fe),z.blending===gr&&z.transparent===!1?Me(gs):Me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ke=z.stencilWrite;o.setTest(ke),ke&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function we(z){z!==Qd?(Ee(i.CULL_FACE),z!==L&&(z===bh?i.cullFace(i.BACK):z===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),L=z}function $e(z){z!==X&&(H&&i.lineWidth(z),X=z)}function Oe(z,ge,fe){z?(Ee(i.POLYGON_OFFSET_FILL),(I!==ge||F!==fe)&&(I=ge,F=fe,a.getReversed()&&(ge=-ge,fe=-fe),i.polygonOffset(ge,fe))):He(i.POLYGON_OFFSET_FILL)}function re(z){z?Ee(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Se(z){z===void 0&&(z=i.TEXTURE0+$-1),V!==z&&(i.activeTexture(z),V=z)}function Ce(z,ge,fe){fe===void 0&&(V===null?fe=i.TEXTURE0+$-1:fe=V);let ke=Y[fe];ke===void 0&&(ke={type:void 0,texture:void 0},Y[fe]=ke),(ke.type!==z||ke.texture!==ge)&&(V!==fe&&(i.activeTexture(fe),V=fe),i.bindTexture(z,ge||xe[z]),ke.type=z,ke.texture=ge)}function O(){let z=Y[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function De(){try{i.compressedTexImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function Re(){try{i.texSubImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function ie(){try{i.texSubImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function B(){try{i.texStorage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function S(){try{i.texImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function k(){try{i.texImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function ne(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function K(z,ge){d[z]!==ge&&(i.pixelStorei(z,ge),d[z]=ge)}function _e(z){q.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function ve(z){le.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),le.copy(z))}function de(z,ge){let fe=c.get(ge);fe===void 0&&(fe=new WeakMap,c.set(ge,fe));let ke=fe.get(z);ke===void 0&&(ke=i.getUniformBlockIndex(ge,z.name),i.uniformBlockBinding(ge,ke,ke),fe.set(z,ke))}function me(z,ge,fe){let Be=c.get(ge).get(z);l[Be]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Be,fe),l[Be]=fe)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,Y={},u={},l={},f=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,v=null,b=null,_=null,w=new nt(0,0,0),P=0,A=!1,D=null,L=null,X=null,I=null,F=null,q.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:He,bindFramebuffer:Je,drawBuffers:Ue,useProgram:Te,setBlending:Me,setMaterial:te,setFlipSided:Ae,setCullFace:we,setLineWidth:$e,setPolygonOffset:Oe,setScissorTest:re,activeTexture:Se,bindTexture:Ce,unbindTexture:O,compressedTexImage2D:De,compressedTexImage3D:he,texImage2D:S,texImage3D:k,pixelStorei:K,getParameter:ne,updateUBOMapping:de,uniformBlockBinding:me,texStorage2D:B,texStorage3D:T,texSubImage2D:Re,texSubImage3D:ie,compressedTexSubImage2D:W,compressedTexSubImage3D:Q,scissor:_e,viewport:ve,reset:Ne}}function jE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return p?new OffscreenCanvas(T,S):tr("canvas")}function M(T,S,k){let ne=1,K=B(T);if((K.width>k||K.height>k)&&(ne=k/Math.max(K.width,K.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let _e=Math.floor(ne*K.width),ve=Math.floor(ne*K.height);u===void 0&&(u=m(_e,ve));let de=S?m(_e,ve):u;return de.width=_e,de.height=ve,de.getContext("2d").drawImage(T,0,0,_e,ve),st("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+_e+"x"+ve+")."),de}else return"data"in T&&st("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function E(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,S,k,ne,K,_e=!1){if(T!==null){if(i[T]!==void 0)return i[T];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ve;ne&&(ve=e.get("EXT_texture_norm16"),ve||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=S;if(S===i.RED&&(k===i.FLOAT&&(de=i.R32F),k===i.HALF_FLOAT&&(de=i.R16F),k===i.UNSIGNED_BYTE&&(de=i.R8),k===i.UNSIGNED_SHORT&&ve&&(de=ve.R16_EXT),k===i.SHORT&&ve&&(de=ve.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(de=i.R8UI),k===i.UNSIGNED_SHORT&&(de=i.R16UI),k===i.UNSIGNED_INT&&(de=i.R32UI),k===i.BYTE&&(de=i.R8I),k===i.SHORT&&(de=i.R16I),k===i.INT&&(de=i.R32I)),S===i.RG&&(k===i.FLOAT&&(de=i.RG32F),k===i.HALF_FLOAT&&(de=i.RG16F),k===i.UNSIGNED_BYTE&&(de=i.RG8),k===i.UNSIGNED_SHORT&&ve&&(de=ve.RG16_EXT),k===i.SHORT&&ve&&(de=ve.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(de=i.RG8UI),k===i.UNSIGNED_SHORT&&(de=i.RG16UI),k===i.UNSIGNED_INT&&(de=i.RG32UI),k===i.BYTE&&(de=i.RG8I),k===i.SHORT&&(de=i.RG16I),k===i.INT&&(de=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(de=i.RGB8UI),k===i.UNSIGNED_SHORT&&(de=i.RGB16UI),k===i.UNSIGNED_INT&&(de=i.RGB32UI),k===i.BYTE&&(de=i.RGB8I),k===i.SHORT&&(de=i.RGB16I),k===i.INT&&(de=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),k===i.UNSIGNED_INT&&(de=i.RGBA32UI),k===i.BYTE&&(de=i.RGBA8I),k===i.SHORT&&(de=i.RGBA16I),k===i.INT&&(de=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&ve&&(de=ve.RGB16_EXT),k===i.SHORT&&ve&&(de=ve.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),S===i.RGBA){let me=_e?Yr:Et.getTransfer(K);k===i.FLOAT&&(de=i.RGBA32F),k===i.HALF_FLOAT&&(de=i.RGBA16F),k===i.UNSIGNED_BYTE&&(de=me===Tt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ve&&(de=ve.RGBA16_EXT),k===i.SHORT&&ve&&(de=ve.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function _(T,S){let k;return T?S===null||S===jn||S===_s?k=i.DEPTH24_STENCIL8:S===Qn?k=i.DEPTH32F_STENCIL8:S===yr&&(k=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===_s?k=i.DEPTH_COMPONENT24:S===Qn?k=i.DEPTH_COMPONENT32F:S===yr&&(k=i.DEPTH_COMPONENT16),k}function w(T,S){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function P(T){let S=new WeakRef(T);n.get(T).__ref=S,g.add(S),y.register(T,S,S)}function A(T){let S=n.get(T).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function D(T){X(T.target)}function L(T){I(T.target)}function X(T){T.removeEventListener("dispose",D),A(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function I(T){T.removeEventListener("dispose",L),A(T),j(T)}function F(){for(let T of g){let S=T.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):X(S))}g.clear(),d.clear()}function $(T){let S=n.get(T);if(S.__webglInit===void 0)return;let k=T.source,ne=f.get(k);if(ne){let K=ne[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(T),Object.keys(ne).length===0&&f.delete(k)}n.remove(T)}function H(T){let S=n.get(T);i.deleteTexture(S.__webglTexture);let k=T.source,ne=f.get(k);delete ne[S.__cacheKey],a.memory.textures--}function j(T){let S=n.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&X(k),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let _e=0;_e<S.__webglFramebuffer[K].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[K][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ne=T.textures;for(let K=0,_e=ne.length;K<_e;K++){let ve=n.get(ne[K]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ne[K])}n.remove(T)}let N=0;function V(){N=0}function Y(){return N}function J(T){N=T}function ce(){let T=N;return T>=s.maxTextures&&st("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,T}function q(T){let S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function le(T,S){let k=n.get(T);if(T.isVideoTexture&&W(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let ne=T.image;if(ne===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{te(k,T,S);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function pe(T,S){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){te(k,T,S);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function xe(T,S){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){te(k,T,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function Ee(T,S){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Ae(k,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let He={[ai]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Je={[cn]:i.NEAREST,[vf]:i.NEAREST_MIPMAP_NEAREST,[Ao]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Ml]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Ue={[Tf]:i.NEVER,[Xh]:i.ALWAYS,[Rf]:i.LESS,[Vh]:i.LEQUAL,[Af]:i.EQUAL,[Wh]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Te(T,S){if(S.type===Qn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===Ml||S.magFilter===Ao||S.magFilter===Ii||S.minFilter===Tn||S.minFilter===Ml||S.minFilter===Ao||S.minFilter===Ii)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,He[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,He[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,He[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Je[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Je[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ue[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===cn||S.minFilter!==Ao&&S.minFilter!==Ii||S.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(T,S){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ne=S.source,K=f.get(ne);K===void 0&&(K={},f.set(ne,K));let _e=q(S);if(_e!==T.__cacheKey){K[_e]===void 0&&(K[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[_e].usedTimes++;let ve=K[T.__cacheKey];ve!==void 0&&(K[T.__cacheKey].usedTimes--,ve.usedTimes===0&&H(S)),T.__cacheKey=_e,T.__webglTexture=K[_e].texture}return k}function ae(T,S,k){return Math.floor(Math.floor(T/k)/S)}function Me(T,S,k,ne){let _e=T.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,ne,S.data);else{_e.sort((z,ge)=>z.start-ge.start);let ve=0;for(let z=1;z<_e.length;z++){let ge=_e[ve],fe=_e[z],ke=ge.start+ge.count,Be=ae(fe.start,S.width,4),Fe=ae(ge.start,S.width,4);fe.start<=ke+1&&Be===Fe&&ae(fe.start+fe.count-1,S.width,4)===Be?ge.count=Math.max(ge.count,fe.start+fe.count-ge.start):(++ve,_e[ve]=fe)}_e.length=ve+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let z=0,ge=_e.length;z<ge;z++){let fe=_e[z],ke=Math.floor(fe.start/4),Be=Math.ceil(fe.count/4),Fe=ke%S.width,tt=Math.floor(ke/S.width),dt=Be,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,Fe,tt,dt,Le,k,ne,S.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function te(T,S,k){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);let K=Ie(T,S),_e=S.source;t.bindTexture(ne,T.__webglTexture,i.TEXTURE0+k);let ve=n.get(_e);if(_e.version!==ve.__version||K===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let Le=Et.getPrimaries(Et.workingColorSpace),it=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),ut=S.colorSpace===Di||Le===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let me=M(S.image,!1,s.maxTextureSize);me=Q(S,me);let Ne=r.convert(S.format,S.colorSpace),z=r.convert(S.type),ge=b(S.internalFormat,Ne,z,S.normalized,S.colorSpace,S.isVideoTexture);Te(ne,S);let fe,ke=S.mipmaps,Be=S.isVideoTexture!==!0,Fe=ve.__version===void 0||K===!0,tt=_e.dataReady,dt=w(S,me);if(S.isDepthTexture)ge=_(S.format===Li,S.type),Fe&&(Be?t.texStorage2D(i.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,Ne,z,null));else if(S.isDataTexture)if(ke.length>0){Be&&Fe&&t.texStorage2D(i.TEXTURE_2D,dt,ge,ke[0].width,ke[0].height);for(let Le=0,it=ke.length;Le<it;Le++)fe=ke[Le],Be?tt&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ne,z,fe.data):t.texImage2D(i.TEXTURE_2D,Le,ge,fe.width,fe.height,0,Ne,z,fe.data);S.generateMipmaps=!1}else Be?(Fe&&t.texStorage2D(i.TEXTURE_2D,dt,ge,me.width,me.height),tt&&Me(S,me,Ne,z)):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,Ne,z,me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Be&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ge,ke[0].width,ke[0].height,me.depth);for(let Le=0,it=ke.length;Le<it;Le++)if(fe=ke[Le],S.format!==ti)if(Ne!==null)if(Be){if(tt)if(S.layerUpdates.size>0){let ut=nu(fe.width,fe.height,S.format,S.type);for(let Xe of S.layerUpdates){let Ct=fe.data.subarray(Xe*ut/fe.data.BYTES_PER_ELEMENT,(Xe+1)*ut/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Xe,fe.width,fe.height,1,Ne,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,fe.width,fe.height,me.depth,Ne,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ge,fe.width,fe.height,me.depth,0,fe.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,fe.width,fe.height,me.depth,Ne,z,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ge,fe.width,fe.height,me.depth,0,Ne,z,fe.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Be&&Fe&&t.texStorage2D(i.TEXTURE_2D,dt,ge,ke[0].width,ke[0].height);for(let Le=0,it=ke.length;Le<it;Le++)fe=ke[Le],S.format!==ti?Ne!==null?Be?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ne,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ge,fe.width,fe.height,0,fe.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?tt&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,fe.width,fe.height,Ne,z,fe.data):t.texImage2D(i.TEXTURE_2D,Le,ge,fe.width,fe.height,0,Ne,z,fe.data)}else if(S.isDataArrayTexture)if(Be){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,ge,me.width,me.height,me.depth),tt)if(S.layerUpdates.size>0){let Le=nu(me.width,me.height,S.format,S.type);for(let it of S.layerUpdates){let ut=me.data.subarray(it*Le/me.data.BYTES_PER_ELEMENT,(it+1)*Le/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,me.width,me.height,1,Ne,z,ut)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,z,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,Ne,z,me.data);else if(S.isData3DTexture)Be?(Fe&&t.texStorage3D(i.TEXTURE_3D,dt,ge,me.width,me.height,me.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,z,me.data)):t.texImage3D(i.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,Ne,z,me.data);else if(S.isFramebufferTexture){if(Fe)if(Be)t.texStorage2D(i.TEXTURE_2D,dt,ge,me.width,me.height);else{let Le=me.width,it=me.height;for(let ut=0;ut<dt;ut++)t.texImage2D(i.TEXTURE_2D,ut,ge,Le,it,0,Ne,z,null),Le>>=1,it>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Le=i.canvas;if(Le.hasAttribute("layoutsubtree")||Le.setAttribute("layoutsubtree","true"),me.parentNode!==Le){Le.appendChild(me),d.add(S),Le.onpaint=it=>{let ut=it.changedElements;for(let Xe of d)ut.includes(Xe.image)&&(Xe.needsUpdate=!0)},Le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{let ut=i.RGBA,Xe=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Xe,Ct,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Be&&Fe){let Le=B(ke[0]);t.texStorage2D(i.TEXTURE_2D,dt,ge,Le.width,Le.height)}for(let Le=0,it=ke.length;Le<it;Le++)fe=ke[Le],Be?tt&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,z,fe):t.texImage2D(i.TEXTURE_2D,Le,ge,Ne,z,fe);S.generateMipmaps=!1}else if(Be){if(Fe){let Le=B(me);t.texStorage2D(i.TEXTURE_2D,dt,ge,Le.width,Le.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,z,me)}else t.texImage2D(i.TEXTURE_2D,0,ge,Ne,z,me);E(S)&&S.mipmapsAutoUpdate===!0&&x(ne),ve.__version=_e.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Ae(T,S,k){if(S.image.length!==6)return;let ne=Ie(T,S),K=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let _e=n.get(K);if(K.version!==_e.__version||ne===!0){t.activeTexture(i.TEXTURE0+k);let ve=Et.getPrimaries(Et.workingColorSpace),de=S.colorSpace===Di?null:Et.getPrimaries(S.colorSpace),me=S.colorSpace===Di||ve===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Ne=S.isCompressedTexture||S.image[0].isCompressedTexture,z=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let Xe=0;Xe<6;Xe++)!Ne&&!z?ge[Xe]=M(S.image[Xe],!0,s.maxCubemapSize):ge[Xe]=z?S.image[Xe].image:S.image[Xe],ge[Xe]=Q(S,ge[Xe]);let fe=ge[0],ke=r.convert(S.format,S.colorSpace),Be=r.convert(S.type),Fe=b(S.internalFormat,ke,Be,S.normalized,S.colorSpace),tt=S.isVideoTexture!==!0,dt=_e.__version===void 0||ne===!0,Le=K.dataReady,it=w(S,fe);Te(i.TEXTURE_CUBE_MAP,S);let ut;if(S.isDepthTexture){if(Fe=_(S.format===Li,S.type),dt)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,fe.width,fe.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,fe.width,fe.height,0,ke,Be,null)}else if(Ne){tt&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Fe,fe.width,fe.height);for(let Xe=0;Xe<6;Xe++){ut=ge[Xe].mipmaps;for(let Ct=0;Ct<ut.length;Ct++){let rn=ut[Ct];S.format!==ti?ke!==null?tt?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,0,0,rn.width,rn.height,ke,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,Fe,rn.width,rn.height,0,rn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,0,0,rn.width,rn.height,ke,Be,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct,Fe,rn.width,rn.height,0,ke,Be,rn.data)}}}else{if(ut=S.mipmaps,tt&&dt){ut.length>0&&it++;let Xe=B(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,Fe,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(z){tt?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,ge[Xe].width,ge[Xe].height,ke,Be,ge[Xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,ge[Xe].width,ge[Xe].height,0,ke,Be,ge[Xe].data);for(let Ct=0;Ct<ut.length;Ct++){let Fi=ut[Ct].image[Xe].image;tt?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,0,0,Fi.width,Fi.height,ke,Be,Fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,Fe,Fi.width,Fi.height,0,ke,Be,Fi.data)}}else{tt?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,ke,Be,ge[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Fe,ke,Be,ge[Xe]);for(let Ct=0;Ct<ut.length;Ct++){let rn=ut[Ct];tt?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,0,0,ke,Be,rn.image[Xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Ct+1,Fe,ke,Be,rn.image[Xe])}}}E(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),_e.__version=K.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function we(T,S,k,ne,K,_e){let ve=r.convert(k.format,k.colorSpace),de=r.convert(k.type),me=b(k.internalFormat,ve,de,k.normalized,k.colorSpace),Ne=n.get(S),z=n.get(k);if(z.__renderTarget=S,!Ne.__hasExternalTextures){let ge=Math.max(1,S.width>>_e),fe=Math.max(1,S.height>>_e);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,_e,me,ge,fe,S.depth,0,ve,de,null):t.texImage2D(K,_e,me,ge,fe,0,ve,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,K,z.__webglTexture,0,Re(S)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,K,z.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(T,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){let ne=S.depthTexture,K=ne&&ne.isDepthTexture?ne.type:null,_e=_(S.stencilBuffer,K),ve=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),_e,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{let ne=S.textures;for(let K=0;K<ne.length;K++){let _e=ne[K],ve=r.convert(_e.format,_e.colorSpace),de=r.convert(_e.type),me=b(_e.internalFormat,ve,de,_e.normalized,_e.colorSpace);ie(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(S),me,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(S),me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(T,S,k){let ne=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(S.depthTexture);K.__renderTarget=S;let _e=ne?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),ne?Ee(S.depthTexture,0):le(S.depthTexture,0);let ve=K.__webglTexture,de=Re(S),me=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,Ne=S.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Ti)ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,me,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,me,ve,0);else if(S.depthTexture.format===Li)ie(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,me,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,me,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(T){let S=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){let ne=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",K)};ne.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=ne}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let ne=0;ne<6;ne++)Oe(S.__webglFramebuffer[ne],T,ne);else T.texture.mipmaps.length>0?Oe(S.__webglFramebuffer[0],T,0):Oe(S.__webglFramebuffer,T,0);else if(k){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),$e(S.__webglDepthbuffer[ne],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_e)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),$e(S.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(T,S,k){let ne=n.get(T);S!==void 0&&we(ne.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&re(T)}function Ce(T){let S=T.texture,k=n.get(T),ne=n.get(S);T.addEventListener("dispose",L),P(T);let K=T.textures,_e=T.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,a.memory.textures++),_e){k.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps.length>0){k.__webglFramebuffer[de]=[];for(let me=0;me<S.mipmaps.length;me++)k.__webglFramebuffer[de][me]=i.createFramebuffer()}else k.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)k.__webglFramebuffer[de]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ve)for(let de=0,me=K.length;de<me;de++){let Ne=n.get(K[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ie(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let de=0;de<K.length;de++){let me=K[de];k.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[de]);let Ne=r.convert(me.format,me.colorSpace),z=r.convert(me.type),ge=b(me.internalFormat,Ne,z,me.normalized,me.colorSpace,T.isXRRenderTarget===!0),fe=Re(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,k.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Te(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)we(k.__webglFramebuffer[de][me],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,me);else we(k.__webglFramebuffer[de],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);E(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let de=0,me=K.length;de<me;de++){let Ne=K[de],z=n.get(Ne),ge=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,z.__webglTexture),Te(ge,Ne),we(k.__webglFramebuffer,T,Ne,i.COLOR_ATTACHMENT0+de,ge,0),E(Ne)&&x(ge)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(de=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),Te(de,S),S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)we(k.__webglFramebuffer[me],T,S,i.COLOR_ATTACHMENT0,de,me);else we(k.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,de,0);E(S)?x(de):S.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&re(T)}function O(T){let S=T.textures;for(let k=0,ne=S.length;k<ne;k++){let K=S[k];if(E(K)&&K.mipmapsAutoUpdate===!0){let _e=v(T),ve=n.get(K).__webglTexture;t.bindTexture(_e,ve),x(_e),t.unbindTexture()}}}let De=[];function he(T){if(T.samples>0){if(ie(T)===!1){let S=T.textures,k=T.width,ne=T.height,K=i.COLOR_BUFFER_BIT,_e=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),de=S.length>1;if(de)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);let z=n.get(S[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,k,ne,0,0,k,ne,K,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+Ne),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&De.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);let z=n.get(S[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Re(T){return Math.min(s.maxSamples,T.samples)}function ie(T){let S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function W(T){let S=a.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Q(T,S){let k=T.colorSpace,ne=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==qr&&k!==Di&&(Et.getTransfer(k)===Tt?(ne!==ti||K!==Pn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",k)),S}function B(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=V,this.getTextureUnits=Y,this.setTextureUnits=J,this.setTexture2D=le,this.setTexture2DArray=pe,this.setTexture3D=xe,this.setTextureCube=Ee,this.rebindTextures=Se,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ie,this.dispose=F}function QE(i,e){function t(n,s=Di){let r,a=Et.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===ti)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===zh)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Hl||n===Nl||n===Bl||n===Do||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===Ho||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function iM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,x=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sM(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,E){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",p));let v=E.program;n.updateUBOMapping(M,v);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),x=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,v),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],x=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,_=x.length;b<_;b++){let w=x[b];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)h(w[P],b,P,v);else h(w,b,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,x,v){if(u(M,E,x,v)===!0){let b=M.__offset,_=M.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){let A=_[P],D=y(A,!0);d(A,M.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function u(M,E,x,v){let b=M.value,_=E+"_"+x;if(Array.isArray(b)){v[_]===void 0&&(v[_]=[]);let w=v[_],P=!1;for(let A=0;A<b.length;A++)f(b[A],w,A)===!0&&(P=!0);return P}return f(b,v,_)}function f(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let v=E[x];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function g(M){let E=M.uniforms,x=0,v=16;for(let _=0,w=E.length;_<w;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,D=P.length;A<D;A++){let L=P[A],X=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(E[_])||Array.isArray(L.value),F=x;for(let H=0,j=X.length;H<j;H++){let N=X[H],V=y(N,I),Y=x%v,J=Y%V.boundary,ce=Y+J;x+=J,ce!==0&&v-ce<V.storage&&(x+=v-ce),H===0&&(F=x),x+=V.storage}let $=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new $((x-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let b=x%v;return b>0&&(x+=v-b),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):st("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function oM(){return ui===null&&(ui=new Wa(rM,16,16,ji,ei),ui.name="DFG_LUT",ui.minFilter=Tn,ui.magFilter=Tn,ui.wrapS=Cn,ui.wrapT=Cn,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var bg,wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Ey,My,vy,by,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,Ny,By,Uy,Fy,Oy,ky,Gy,zy,Vy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,jy,Qy,e_,t_,mt,qe,di,rc,n_,pp,Uo,qf,l_,c_,mp,gp,h_,u_,d_,ac,b_,xp,yp,_p,Ep,Mp,vp,Jf,Kf,jf,Qf,ep,uu,du,fu,cu,_r,dE,fE,ip,xE,oc,bE,SE,RE,CE,IE,HE,mu,gu,zE,qE,YE,$E,ZE,dp,No,hu,eM,tM,xu,yu,nM,bp,rM,ui,Fo,ko=ki(()=>{lu();lu();bg=`#ifdef USE_ALPHAHASH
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zx=`#ifndef FLAT_SHADED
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
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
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
}`,Gy=`#define MATCAP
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
}`,zy=`#define NORMAL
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
}`,mt={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Sg,alphamap_pars_fragment:Tg,alphatest_fragment:Rg,alphatest_pars_fragment:Ag,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Hg,bsdfs:Ng,iridescence_fragment:Bg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Gg,color_fragment:zg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:Xg,common:qg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:$g,displacementmap_vertex:Zg,emissivemap_fragment:Jg,emissivemap_pars_fragment:Kg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:yx,lights_physical_fragment:_x,lights_physical_pars_fragment:Ex,lights_fragment_begin:Mx,lights_fragment_maps:vx,lights_fragment_end:bx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:Tx,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Ax,map_fragment:Cx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Nx,morphcolor_vertex:Bx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:kx,normal_fragment_maps:Gx,normal_pars_fragment:zx,normal_pars_vertex:Vx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Jx,packing:Kx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:Ey,worldpos_vertex:My,background_vert:vy,background_frag:by,backgroundCube_vert:wy,backgroundCube_frag:Sy,cube_vert:Ty,cube_frag:Ry,depth_vert:Ay,depth_frag:Cy,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Hy,linedashed_frag:Ny,meshbasic_vert:By,meshbasic_frag:Uy,meshlambert_vert:Fy,meshlambert_frag:Oy,meshmatcap_vert:ky,meshmatcap_frag:Gy,meshnormal_vert:zy,meshnormal_frag:Vy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:$y,meshtoon_frag:Zy,points_vert:Jy,points_frag:Ky,shadow_vert:jy,shadow_frag:Qy,sprite_vert:e_,sprite_frag:t_},qe={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},di={basic:{uniforms:vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:vn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:vn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:vn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new nt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:vn([qe.points,qe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:vn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:vn([qe.common,qe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:vn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:vn([qe.sprite,qe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:vn([qe.common,qe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:vn([qe.lights,qe.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};di.physical={uniforms:vn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};rc={r:0,b:0,g:0},n_=new It,pp=new lt;pp.set(-1,0,0,0,1,0,0,0,1);Uo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:gs});r.uniforms.tEquirect.value=t;let a=new R(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tn),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},qf=256,l_=3,c_=20,mp=256,gp=16,h_=3,u_=new G,d_=new nt,ac=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new R(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=u_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(d_));let p=new fr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qf,Zh(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===xr?this._setSize(e.image.length===0?qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yf(e,!1,!1),n=Math.log2(e)-l_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ys||e.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=p_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/gp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-h_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(mp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};b_={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Ro]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};xp=new _n,yp=new Pi(1,1),_p=new to(1),Ep=new $r,Mp=new Va,vp=new eo,Jf=[],Kf=[],jf=new Float32Array(16),Qf=new Float32Array(9),ep=new Float32Array(4);uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hE(t.type)}},fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;_r=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);uE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};dE=37297,fE=0;ip=new lt;xE={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Ro]:"ACESFilmic",[Dh]:"AgX",[Hh]:"Neutral",[Lh]:"Custom"};oc=new G;bE=/^[ \t]*#include +<([\w\d./]+)>/gm;SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;RE={[To]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};CE={[xr]:"ENVMAP_MODE_REFRACTION"};IE={[yl]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};HE=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=HE++,this.code=e,this.usedTimes=0}};zE=0;qE=`void main() {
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
}`,$E=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],ZE=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],dp=new It,No=new G,hu=new G;eM=`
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

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new xu,m={},M=t.getContextAttributes(),E=null,x=null,v=[],b=[],_=new Pe,w=null,P=null,A=new Sn;A.viewport=new kt;let D=new Sn;D.viewport=new kt;let L=[A,D],X=new ml,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=v[q];return le===void 0&&(le=new or,v[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=v[q];return le===void 0&&(le=new or,v[q]=le),le.getGripSpace()},this.getHand=function(q){let le=v[q];return le===void 0&&(le=new or,v[q]=le),le.getHandSpace()};function $(q){let le=b.indexOf(q.inputSource);if(le===-1)return;let pe=v[le];pe!==void 0&&(pe.update(q.inputSource,q.frame,c||a),pe.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let q=0;q<v.length;q++){let le=b[q];le!==null&&(b[q]=null,v[q].disconnect(le))}I=null,F=null,p.reset();for(let q in m)delete m[q];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,xe=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=M.stencil?Li:Ti,xe=M.stencil?_s:jn);let He={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Un(u.textureWidth,u.textureHeight,{format:ti,type:Pn,depthTexture:new Pi(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Un(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(q){for(let le=0;le<q.removed.length;le++){let pe=q.removed[le],xe=b.indexOf(pe);xe>=0&&(b[xe]=null,v[xe].disconnect(pe))}for(let le=0;le<q.added.length;le++){let pe=q.added[le],xe=b.indexOf(pe);if(xe===-1){for(let He=0;He<v.length;He++)if(He>=b.length){b.push(pe),xe=He;break}else if(b[He]===null){b[He]=pe,xe=He;break}if(xe===-1)break}let Ee=v[xe];Ee&&Ee.connect(pe)}}function N(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let le=q.near,pe=q.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(pe=p.depthFar)),X.near=D.near=A.near=le,X.far=D.far=A.far=pe,(I!==X.near||F!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,F=X.far),X.layers.mask=q.layers.mask|6,A.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;let xe=q.parent,Ee=X.cameras;N(X,xe);for(let He=0;He<Ee.length;He++)N(Ee[He],xe);X.projectionMatrix.copy(A.projectionMatrix),X.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),V(q,X,xe)};function V(q,le,pe){pe===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(pe.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ir*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(q){return m[q]};let Y=null;function J(q,le){if(h=le.getViewerPose(c||a),g=le,h!==null){let pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let xe=!1;pe.length!==X.cameras.length&&(X.cameras.length=0,xe=!0);for(let Ue=0;Ue<pe.length;Ue++){let Te=pe[Ue],Ie=null;if(f!==null)Ie=f.getViewport(Te);else{let Me=d.getViewSubImage(u,Te);Ie=Me.viewport,Ue===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let ae=L[Ue];ae===void 0&&(ae=new Sn,ae.layers.enable(Ue),ae.viewport=new kt,L[Ue]=ae),ae.matrix.fromArray(Te.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Te.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Ue===0&&(X.matrix.copy(ae.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),xe===!0&&X.cameras.push(ae)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Ue=d.getDepthInformation(pe[0]);Ue&&Ue.isValid&&Ue.texture&&p.init(Ue,s.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<pe.length;Ue++){let Te=pe[Ue].camera;if(Te){let Ie=m[Te];Ie||(Ie=new no,m[Te]=Ie);let ae=d.getCameraImage(Te);Ie.sourceTexture=ae}}}}for(let pe=0;pe<v.length;pe++){let xe=b[pe],Ee=v[pe];xe!==null&&Ee!==void 0&&Ee.update(xe,le,c||a)}Y&&Y(q,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let ce=new fp;ce.setAnimationLoop(J),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}},nM=new It,bp=new lt;bp.set(-1,0,0,0,1,0,0,0,1);rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;Fo=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([Rl,Tl,Sl]),m=new Set([Pn,jn,yr,_s,bl,wl]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},v=null,b=null,_=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,X=null,I=null,F=null;this._outputColorSpace=pt;let $=0,H=0,j=null,N=-1,V=null,Y=new kt,J=new kt,ce=null,q=new nt(0),le=0,pe=t.width,xe=t.height,Ee=1,He=null,Je=null,Ue=new kt(0,0,pe,xe),Te=new kt(0,0,pe,xe),Ie=!1,ae=new Yi,Me=new Xa,te=!1,Ae=!1,we=new It,$e=new G,Oe=new kt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return j===null?Ee:1}let O=n;function De(C,Z){return t.getContext(C,Z)}let he,Re,ie,W,Q,B,T,S,k,ne,K,_e,ve,de,me,Ne,z,ge,fe,ke,Be,Fe,tt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),O===null){let Z="webgl2";if(O=De(Z,C),O===null)throw De(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),ot("WebGLRenderer: "+C.message),C}function dt(){he=new x_(O),he.init(),Be=new QE(O,he),Re=new o_(O,he,e,Be),ie=new KE(O,he),Re.reversedDepthBuffer&&u&&ie.buffers.depth.setReversed(!0),X=O.createFramebuffer(),I=O.createFramebuffer(),F=O.createFramebuffer(),W=new E_(O),Q=new UE,B=new jE(O,he,ie,Q,Re,Be,W),T=new g_(A),S=new vg(O),Fe=new s_(O,S),k=new y_(O,S,W,Fe),ne=new v_(O,k,S,Fe,W),ge=new M_(O,Re,B),me=new a_(Q),K=new BE(A,T,he,Re,Fe,me),_e=new iM(A,Q),ve=new OE,de=new XE(he),z=new i_(A,T,ie,ne,g,l),Ne=new JE(A,ne,Re),tt=new sM(O,W,Re,ie),fe=new r_(O,he,W),ke=new __(O,he,W),W.programs=K.programs,A.capabilities=Re,A.extensions=he,A.properties=Q,A.renderLists=ve,A.shadowMap=Ne,A.state=ie,A.info=W}y!==Pn&&(P=new w_(y,t.width,t.height,o,s,r));let Le=new yu(A,O);this.xr=Le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=he.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=he.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(C){C!==void 0&&(Ee=C,this.setSize(pe,xe,!1))},this.getSize=function(C){return C.set(pe,xe)},this.setSize=function(C,Z,ue=!0){if(Le.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=C,xe=Z,t.width=Math.floor(C*Ee),t.height=Math.floor(Z*Ee),ue===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(pe*Ee,xe*Ee).floor()},this.setDrawingBufferSize=function(C,Z,ue){pe=C,xe=Z,Ee=ue,t.width=Math.floor(C*ue),t.height=Math.floor(Z*ue),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===Pn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Y)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,Z,ue,se){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,Z,ue,se),ie.viewport(Y.copy(Ue).multiplyScalar(Ce()).round())},this.getScissor=function(C){return C.copy(Te)},this.setScissor=function(C,Z,ue,se){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,Z,ue,se),ie.scissor(J.copy(Te).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(C){ie.setScissorTest(Ie=C)},this.setOpaqueSort=function(C){He=C},this.setTransparentSort=function(C){Je=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ue=!0){let se=0;if(C){let oe=!1;if(j!==null){let ze=j.texture.format;oe=p.has(ze)}if(oe){let ze=j.texture.type,Ze=m.has(ze),Ge=z.getClearColor(),Ye=z.getClearAlpha(),Qe=Ge.r,ht=Ge.g,yt=Ge.b;Ze?(M[0]=Qe,M[1]=ht,M[2]=yt,M[3]=Ye,O.clearBufferuiv(O.COLOR,0,M)):(E[0]=Qe,E[1]=ht,E[2]=yt,E[3]=Ye,O.clearBufferiv(O.COLOR,0,E))}else se|=O.COLOR_BUFFER_BIT}Z&&(se|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(se|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&O.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),z.dispose(),ve.dispose(),de.dispose(),B.dispose(),Q.dispose(),T.dispose(),ne.dispose(),k.dispose(),Fe.dispose(),tt.dispose(),K.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",sd),Le.removeEventListener("sessionend",rd),as.stop()};function it(C){C.preventDefault(),Yh("WebGLRenderer: Context Lost."),D=!0}function ut(){Yh("WebGLRenderer: Context Restored."),D=!1;let C=W.autoReset,Z=Ne.enabled,ue=Ne.autoUpdate,se=Ne.needsUpdate,oe=Ne.type;dt(),W.autoReset=C,Ne.enabled=Z,Ne.autoUpdate=ue,Ne.needsUpdate=se,Ne.type=oe}function Xe(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ct(C){let Z=C.target;Z.removeEventListener("dispose",Ct),rn(Z)}function rn(C){Fi(C),Q.remove(C)}function Fi(C){let Z=Q.get(C).programs;Z!==void 0&&(Z.forEach(function(ue){K.releaseProgram(ue)}),C.isShaderMaterial&&K.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ue,se,oe,ze){Z===null&&(Z=re);let Ze=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Ge=Zm(C,Z,ue,se,oe);ie.setMaterial(se,Ze);let Ye=ue.index,Qe=1;if(se.wireframe===!0){if(Ye=k.getWireframeAttribute(ue),Ye===void 0)return;Qe=2}let ht=ue.drawRange,yt=ue.attributes.position,Ke=ht.start*Qe,_t=(ht.start+ht.count)*Qe;ze!==null&&(Ke=Math.max(Ke,ze.start*Qe),_t=Math.min(_t,(ze.start+ze.count)*Qe)),Ye!==null?(Ke=Math.max(Ke,0),_t=Math.min(_t,Ye.count)):yt!=null&&(Ke=Math.max(Ke,0),_t=Math.min(_t,yt.count));let Zt=_t-Ke;if(Zt<0||Zt===1/0)return;Fe.setup(oe,se,Ge,ue,Ye);let Nt,Dt=fe;if(Ye!==null&&(Nt=S.get(Ye),Dt=ke,Dt.setIndex(Nt)),oe.isMesh)se.wireframe===!0?(ie.setLineWidth(se.wireframeLinewidth*Ce()),Dt.setMode(O.LINES)):Dt.setMode(O.TRIANGLES);else if(oe.isLine){let mn=se.linewidth;mn===void 0&&(mn=1),ie.setLineWidth(mn*Ce()),oe.isLineSegments?Dt.setMode(O.LINES):oe.isLineLoop?Dt.setMode(O.LINE_LOOP):Dt.setMode(O.LINE_STRIP)}else oe.isPoints?Dt.setMode(O.POINTS):oe.isSprite&&Dt.setMode(O.TRIANGLES);if(oe.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Dt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let mn=oe._multiDrawStarts,je=oe._multiDrawCounts,wn=oe._multiDrawCount,wt=Ye?S.get(Ye).bytesPerElement:1,ls=Q.get(se).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)ls.setValue(O,"_gl_DrawID",gn),Dt.render(mn[gn]/wt,je[gn])}else if(oe.isInstancedMesh)Dt.renderInstances(Ke,Zt,oe.count);else if(ue.isInstancedBufferGeometry){let mn=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,je=Math.min(ue.instanceCount,mn);Dt.renderInstances(Ke,Zt,je)}else Dt.render(Ke,Zt)};function id(C,Z,ue,se){L!==null&&C.isNodeMaterial&&L.setObject(se,C),te===!0&&me.setState(C,ue,!1),C.transparent===!0&&C.side===Yt&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Hr(C,Z,se),C.side=Ki,C.needsUpdate=!0,Hr(C,Z,se),C.side=Yt):Hr(C,Z,se)}this.compile=function(C,Z,ue=null){ue===null&&(ue=C),L!==null&&L.renderStart(C,Z,ue),b=de.get(ue),b.init(Z),w.push(b),ue.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(b.pushLight(oe),oe.castShadow&&b.pushShadow(oe))}),C!==ue&&C.traverseVisible(function(oe){oe.isLight&&oe.layers.test(Z.layers)&&(b.pushLight(oe),oe.castShadow&&b.pushShadow(oe))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Ae=this.localClippingEnabled,te=me.init(this.clippingPlanes,Ae),te===!0&&me.setGlobalState(this.clippingPlanes,Z),L!==null&&Ne.render(b.state.shadowsArray,ue,Z);let se=new Set;return C.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let ze=oe.material;if(ze)if(Array.isArray(ze))for(let Ze=0;Ze<ze.length;Ze++){let Ge=ze[Ze];id(Ge,ue,Z,oe),se.add(Ge)}else id(ze,ue,Z,oe),se.add(ze)}),b=w.pop(),L!==null&&L.renderEnd(),se},this.compileAsync=function(C,Z,ue=null){let se=this.compile(C,Z,ue);return new Promise(oe=>{function ze(){if(se.forEach(function(Ze){let Ye=Q.get(Ze).currentProgram;(Ye===void 0||Ye.isReady())&&se.delete(Ze)}),se.size===0){oe(C);return}setTimeout(ze,10)}he.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Uc=null;function Ym(C){Uc&&Uc(C)}function sd(){as.stop()}function rd(){as.start()}let as=new fp;as.setAnimationLoop(Ym),typeof self!="undefined"&&as.setContext(self),this.setAnimationLoop=function(C){Uc=C,Le.setAnimationLoop(C),C===null?as.stop():as.start()},Le.addEventListener("sessionstart",sd),Le.addEventListener("sessionend",rd),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(C,Z);let ue=Le.enabled===!0&&Le.isPresenting===!0,se=P!==null&&(j===null||ue)&&P.begin(A,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(Z),Z=Le.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Z,j),b=de.get(C,w.length),b.init(Z),b.state.textureUnits=B.getTextureUnits(),w.push(b),we.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Me.setFromArrayCamera(Z):ae.setFromProjectionMatrix(we,Xn,Z.reversedDepth),Ae=this.localClippingEnabled,te=me.init(this.clippingPlanes,Ae),v=ve.get(C,_.length),v.init(),_.push(v),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=A.xr.getDepthSensingMesh();Ze!==null&&Fc(Ze,Z,-1/0,A.sortObjects)}Fc(C,Z,0,A.sortObjects),v.finish(),L!==null&&L.updateLights(b.state.lightsArray),A.sortObjects===!0&&v.sort(He,Je),Se=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Se&&z.addToRenderList(v,C),this.info.autoReset===!0&&this.info.reset(),te===!0&&me.beginShadows();let oe=b.state.shadowsArray;if(Ne.render(oe,C,Z),te===!0&&me.endShadows(),(se&&P.hasRenderPass())===!1){let Ze=v.opaque,Ge=v.transmissive;if(b.setupLights(),Z.isArrayCamera){let Ye=Z.cameras;if(Ge.length>0)for(let Qe=0,ht=Ye.length;Qe<ht;Qe++){let yt=Ye[Qe];ad(Ze,Ge,C,yt)}Se&&z.render(C);for(let Qe=0,ht=Ye.length;Qe<ht;Qe++){let yt=Ye[Qe];od(v,C,yt,yt.viewport)}}else Ge.length>0&&ad(Ze,Ge,C,Z),Se&&z.render(C),od(v,C,Z)}j!==null&&H===0&&(B.updateMultisampleRenderTarget(j),B.updateRenderTargetMipmap(j)),se&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,Z),Fe.resetDefaultState(),N=-1,V=null,w.pop(),w.length>0?(b=w[w.length-1],B.setTextureUnits(b.state.textureUnits),te===!0&&me.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,L!==null&&L.renderEnd()};function Fc(C,Z,ue,se){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ue=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Ze=Z.isArrayCamera?Me:ae;if(!C.frustumCulled||C.intersectsFrustum(Ze)){se&&Oe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(we);let Ge=ne.update(C),Ye=C.material;Ye.visible&&v.push(C,Ge,Ye,ue,Oe.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Ze=Z.isArrayCamera?Me:ae;if(!C.frustumCulled||C.intersectsFrustum(Ze)){let Ge=ne.update(C),Ye=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Oe.copy(C.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Oe.copy(Ge.boundingSphere.center)),Oe.applyMatrix4(C.matrixWorld).applyMatrix4(we)),Array.isArray(Ye)){let Qe=Ge.groups;for(let ht=0,yt=Qe.length;ht<yt;ht++){let Ke=Qe[ht],_t=Ye[Ke.materialIndex];_t&&_t.visible&&v.push(C,Ge,_t,ue,Oe.z,Ke,Z)}}else Ye.visible&&v.push(C,Ge,Ye,ue,Oe.z,null,Z)}}}let ze=C.children;for(let Ze=0,Ge=ze.length;Ze<Ge;Ze++)Fc(ze[Ze],Z,ue,se)}function od(C,Z,ue,se){let{opaque:oe,transmissive:ze,transparent:Ze}=C;b.setupLightsView(ue),te===!0&&me.setGlobalState(A.clippingPlanes,ue),se&&ie.viewport(Y.copy(se)),oe.length>0&&Ko(oe,Z,ue),ze.length>0&&Ko(ze,Z,ue),Ze.length>0&&Ko(Ze,Z,ue),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function ad(C,Z,ue,se){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[se.id]===void 0){let Ke=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[se.id]=new Un(1,1,{generateMipmaps:!0,type:Ke?ei:Pn,minFilter:Ii,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let ze=b.state.transmissionRenderTarget[se.id],Ze=se.viewport||Y;ze.setSize(Ze.z*A.transmissionResolutionScale,Ze.w*A.transmissionResolutionScale);let Ge=A.getRenderTarget(),Ye=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(ze),A.getClearColor(q),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),Se&&z.render(ue);let ht=A.toneMapping;A.toneMapping=hi;let yt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),b.setupLightsView(se),te===!0&&me.setGlobalState(A.clippingPlanes,se),Ko(C,ue,se),B.updateMultisampleRenderTarget(ze),B.updateRenderTargetMipmap(ze),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let _t=0,Zt=Z.length;_t<Zt;_t++){let Nt=Z[_t],{object:Dt,geometry:mn,material:je,group:wn}=Nt;if(je.side===Yt&&Dt.layers.test(se.layers)){let wt=je.side;je.side=An,je.needsUpdate=!0,ld(Dt,ue,se,mn,je,wn),je.side=wt,je.needsUpdate=!0,Ke=!0}}Ke===!0&&(B.updateMultisampleRenderTarget(ze),B.updateRenderTargetMipmap(ze))}A.setRenderTarget(Ge,Ye,Qe),A.setClearColor(q,le),yt!==void 0&&(se.viewport=yt),A.toneMapping=ht}function Ko(C,Z,ue){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let oe=0,ze=C.length;oe<ze;oe++){let Ze=C[oe],{object:Ge,geometry:Ye,group:Qe}=Ze,ht=Ze.material;ht.allowOverride===!0&&se!==null&&(ht=se),Ge.layers.test(ue.layers)&&ld(Ge,Z,ue,Ye,ht,Qe)}}function ld(C,Z,ue,se,oe,ze){L!==null&&oe.isNodeMaterial&&L.setObject(C,oe),C.onBeforeRender(A,Z,ue,se,oe,ze),C.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),oe.onBeforeRender(A,Z,ue,se,C,ze),oe.transparent===!0&&oe.side===Yt&&oe.forceSinglePass===!1?(oe.side=An,oe.needsUpdate=!0,A.renderBufferDirect(ue,Z,se,oe,C,ze),oe.side=Ki,oe.needsUpdate=!0,A.renderBufferDirect(ue,Z,se,oe,C,ze),oe.side=Yt):A.renderBufferDirect(ue,Z,se,oe,C,ze),C.onAfterRender(A,Z,ue,se,oe,ze)}function cd(C){let Z=0;for(let ue of C)ue.texture!==null&&Z++;return Z}function Hr(C,Z,ue){Z.isScene!==!0&&(Z=re);let se=Q.get(C),oe=b.state.lights,ze=b.state.shadowsArray,Ze=oe.state.version,Ge=K.getParameters(C,oe.state,ze,Z,ue,b.state.lightProbeGridArray),Ye=K.getProgramCacheKey(Ge),Qe=se.programs;se.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,se.fog=Z.fog;let ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;se.envMap=T.get(C.envMap||se.environment,ht),se.envMapRotation=se.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",Ct),Qe=new Map,se.programs=Qe,se.programVariants=new Map);let yt=Qe.get(Ye);if(yt!==void 0){if(se.currentProgram===yt&&se.lightsStateVersion===Ze)return ud(C,Ge),yt}else Ge.uniforms=K.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ue,Ge),C.onBeforeCompile(Ge,A),yt=K.acquireProgram(Ge,Ye),Qe.set(Ye,yt),se.uniforms=Ge.uniforms;let Ke=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=me.uniform),ud(C,Ge),se.needsLights=Km(C),se.lightsStateVersion=Ze,se.needsLights&&(Ke.ambientLightColor.value=oe.state.ambient,Ke.lightProbe.value=oe.state.probe,Ke.sunLights.value=oe.state.sun,Ke.sunLightShadows.value=oe.state.sunShadow,Ke.directionalLights.value=oe.state.directional,Ke.directionalLightShadows.value=oe.state.directionalShadow,Ke.spotLights.value=oe.state.spot,Ke.spotLightShadows.value=oe.state.spotShadow,Ke.rectAreaLights.value=oe.state.rectArea,Ke.ltc_1.value=oe.state.rectAreaLTC1,Ke.ltc_2.value=oe.state.rectAreaLTC2,Ke.pointLights.value=oe.state.point,Ke.pointLightShadows.value=oe.state.pointShadow,Ke.hemisphereLights.value=oe.state.hemi,Ke.sunShadowMatrix.value=oe.state.sunShadowMatrix,Ke.sunShadowCascade.value=oe.state.sunShadowCascade,Ke.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Ke.spotLightMatrix.value=oe.state.spotLightMatrix,Ke.spotLightMap.value=oe.state.spotLightMap,Ke.pointShadowMatrix.value=oe.state.pointShadowMatrix),se.numLightProbeGrids=cd(b.state.lightProbeGridArray),se.currentProgram=yt,se.uniformsList=null,yt}function $m(C,Z,ue,se,oe){let ze=Q.get(C),Ze=ze.currentProgram.id+","+se+","+oe,Ge=ze.programVariants.get(Ze);return Ge===void 0?(Ge=Hr(C,Z,ue),ze.programVariants.set(Ze,Ge)):(ze.currentProgram=Ge,ze.uniformsList=null,ze.outputColorSpace=se,ze.toneMapping=oe),Ge}function hd(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=_r.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function ud(C,Z){let ue=Q.get(C);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function Zm(C,Z,ue,se,oe){Z.isScene!==!0&&(Z=re),B.resetTextureUnits();let ze=Z.fog,Ze=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?Z.environment:null,Ge=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et.workingColorSpace,Ye=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,Qe=T.get(se.envMap||Ze,Ye),ht=se.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,yt=!!ue.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ke=!!ue.morphAttributes.position,_t=!!ue.morphAttributes.normal,Zt=!!ue.morphAttributes.color,Nt=hi;se.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,je=Q.get(se),wn=b.state.lights;if(te===!0&&(Ae===!0||C!==V)){let Vt=C===V&&se.id===N;me.setState(se,C,Vt)}let wt=!1,ls=!1;se.version===je.__version?je.needsLights&&je.lightsStateVersion!==wn.state.version||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==Qe||se.fog===!0&&je.fog!==ze||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==me.numPlanes||je.numIntersection!==me.numIntersection)||je.vertexAlphas!==ht||je.vertexTangents!==yt||je.morphTargets!==Ke||je.morphNormals!==_t||je.morphColors!==Zt||je.morphTargetsCount!==mn||je.numLightProbeGrids!==cd(b.state.lightProbeGridArray)?wt=!0:(je.outputColorSpace!==Ge||je.toneMapping!==Nt)&&(ls=!0):(wt=!0,je.__version=se.version);let gn=je.currentProgram;(wt===!0||ls===!0)&&(gn=ls===!0?$m(se,Z,oe,Ge,Nt):Hr(se,Z,oe),L&&se.isNodeMaterial&&L.onUpdateProgram(se,gn,je));let jo=!1,Oi=!1,cs=!1,vt=gn.getUniforms(),un=je.uniforms;if(ie.useProgram(gn.program)&&(jo=!0,Oi=!0,cs=!0),se.id!==N&&(N=se.id,Oi=!0),jo||V!==C){ie.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(O,"projectionMatrix",C.projectionMatrix),vt.setValue(O,"viewMatrix",C.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(O,$e.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&vt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&vt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,Oi=!0,cs=!0)}if(je.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(O,"sunShadowMap",wn.state.sunShadowMap,B),wn.state.directionalShadowMap.length>0&&vt.setValue(O,"directionalShadowMap",wn.state.directionalShadowMap,B),wn.state.spotShadowMap.length>0&&vt.setValue(O,"spotShadowMap",wn.state.spotShadowMap,B),wn.state.pointShadowMap.length>0&&vt.setValue(O,"pointShadowMap",wn.state.pointShadowMap,B)),oe.isSkinnedMesh){vt.setOptional(O,oe,"bindMatrix"),vt.setOptional(O,oe,"bindMatrixInverse");let Vt=oe.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(O,"boneTexture",Vt.boneTexture,B))}oe.isBatchedMesh&&(vt.setOptional(O,oe,"batchingTexture"),vt.setValue(O,"batchingTexture",oe._matricesTexture,B),vt.setOptional(O,oe,"batchingIdTexture"),vt.setValue(O,"batchingIdTexture",oe._indirectTexture,B),vt.setOptional(O,oe,"batchingColorTexture"),oe._colorsTexture!==null&&vt.setValue(O,"batchingColorTexture",oe._colorsTexture,B));let qn=ue.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ge.update(oe,ue,gn),(Oi||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,vt.setValue(O,"receiveShadow",oe.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&Z.environment!==null&&(un.envMapIntensity.value=Z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=oM()),Oi){if(vt.setValue(O,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&Jm(un,cs),ze&&se.fog===!0&&_e.refreshFogUniforms(un,ze),_e.refreshMaterialUniforms(un,se,Ee,xe,b.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){let Vt=x,on=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(Vt.textures[on]=yi.texture,Vt.min[on]=yi.boundingBox.min,Vt.max[on]=yi.boundingBox.max,Vt.resolution[on]=yi.resolution,on++);for(let yi in Vt)Vt[yi].length=on;un.probesSH.value=Vt.textures,un.probesMin.value=Vt.min,un.probesMax.value=Vt.max,un.probesResolution.value=Vt.resolution}_r.upload(O,hd(je),un,B)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(_r.upload(O,hd(je),un,B),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&vt.setValue(O,"center",oe.center),vt.setValue(O,"modelViewMatrix",oe.modelViewMatrix),vt.setValue(O,"normalMatrix",oe.normalMatrix),vt.setValue(O,"modelMatrix",oe.matrixWorld),se.uniformsGroups!==void 0){let Vt=se.uniformsGroups;for(let on=0,yi=Vt.length;on<yi;on++){let fd=Vt[on];tt.update(fd,gn),tt.bind(fd,gn)}}return gn}function Jm(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Km(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,Z,ue){let se=Q.get(C);se.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Q.get(C.texture).__webglTexture=Z,Q.get(C.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:ue,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ue=Q.get(C);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ue=0){j=C,$=Z,H=ue;let se=null,oe=!1,ze=!1;if(C){let Ge=Q.get(C);if(Ge.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(O.FRAMEBUFFER,Ge.__webglFramebuffer),Y.copy(C.viewport),J.copy(C.scissor),ce=C.scissorTest,ie.viewport(Y),ie.scissor(J),ie.setScissorTest(ce),N=-1;return}else if(Ge.__webglFramebuffer===void 0)B.setupRenderTarget(C);else if(Ge.__hasExternalTextures)B.rebindTextures(C,Q.get(C.texture).__webglTexture,Q.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ht=C.depthTexture;if(Ge.__boundDepthTexture!==ht){if(ht!==null&&Q.has(ht)&&(C.width!==ht.image.width||C.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(C)}}let Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ze=!0);let Qe=Q.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?se=Qe[Z][ue]:se=Qe[Z],oe=!0):C.samples>0&&B.useMultisampledRTT(C)===!1?se=Q.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?se=Qe[ue]:se=Qe,Y.copy(C.viewport),J.copy(C.scissor),ce=C.scissorTest}else Y.copy(Ue).multiplyScalar(Ee).floor(),J.copy(Te).multiplyScalar(Ee).floor(),ce=Ie;if(ue!==0&&(se=X),ie.bindFramebuffer(O.FRAMEBUFFER,se)&&ie.drawBuffers(C,se),ie.viewport(Y),ie.scissor(J),ie.setScissorTest(ce),oe){let Ge=Q.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ge.__webglTexture,ue)}else if(ze){let Ge=Z;for(let Ye=0;Ye<C.textures.length;Ye++){let Qe=Q.get(C.textures[Ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ye,Qe.__webglTexture,ue,Ge)}}else if(C!==null&&ue!==0){let Ge=Q.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ge.__webglTexture,ue)}N=-1};function dd(C){let Z=Q.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=Re.textureFormatReadable(C.format),Z.__typeReadable=Re.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ue,se,oe,ze,Ze,Ge=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){ie.bindFramebuffer(O.FRAMEBUFFER,Ye);try{let Qe=C.textures[Ge],ht=Qe.format,yt=Qe.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ge);let Ke=dd(Qe);if(Ke.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-se&&ue>=0&&ue<=C.height-oe&&O.readPixels(Z,ue,se,oe,Be.convert(ht),Be.convert(yt),ze)}finally{let Qe=j!==null?Q.get(j).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ue,se,oe,ze,Ze,Ge=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Q.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ye=Ye[Ze],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if(Z>=0&&Z<=C.width-se&&ue>=0&&ue<=C.height-oe){ie.bindFramebuffer(O.FRAMEBUFFER,Ye);let Qe=C.textures[Ge],ht=Qe.format,yt=Qe.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ge);let Ke=dd(Qe);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,ze.byteLength,O.STREAM_READ),O.readPixels(Z,ue,se,oe,Be.convert(ht),Be.convert(yt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Zt=j!==null?Q.get(j).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,Zt);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Hf(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ze),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_t),O.deleteSync(Nt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ue=0){let se=Math.pow(2,-ue),oe=Math.floor(C.image.width*se),ze=Math.floor(C.image.height*se),Ze=Z!==null?Z.x:0,Ge=Z!==null?Z.y:0;B.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,ue,0,0,Ze,Ge,oe,ze),ie.unbindTexture()},this.copyTextureToTexture=function(C,Z,ue=null,se=null,oe=0,ze=0){let Ze,Ge,Ye,Qe,ht,yt,Ke,_t,Zt,Nt=C.isCompressedTexture?C.mipmaps[ze]:C.image;if(ue!==null)Ze=ue.max.x-ue.min.x,Ge=ue.max.y-ue.min.y,Ye=ue.isBox3?ue.max.z-ue.min.z:1,Qe=ue.min.x,ht=ue.min.y,yt=ue.isBox3?ue.min.z:0;else{let vt=Math.pow(2,-oe);Ze=Math.floor(Nt.width*vt),Ge=Math.floor(Nt.height*vt),C.isDataArrayTexture?Ye=Nt.depth:C.isData3DTexture?Ye=Math.floor(Nt.depth*vt):Ye=1,Qe=0,ht=0,yt=0}se!==null?(Ke=se.x,_t=se.y,Zt=se.z):(Ke=0,_t=0,Zt=0);let Dt=Be.convert(Z.format),mn=Be.convert(Z.type),je;Z.isData3DTexture?(B.setTexture3D(Z,0),je=O.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(B.setTexture2DArray(Z,0),je=O.TEXTURE_2D_ARRAY):(B.setTexture2D(Z,0),je=O.TEXTURE_2D),ie.activeTexture(O.TEXTURE0),ie.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Z.flipY),ie.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),ie.pixelStorei(O.UNPACK_ALIGNMENT,Z.unpackAlignment);let wn=ie.getParameter(O.UNPACK_ROW_LENGTH),wt=ie.getParameter(O.UNPACK_IMAGE_HEIGHT),ls=ie.getParameter(O.UNPACK_SKIP_PIXELS),gn=ie.getParameter(O.UNPACK_SKIP_ROWS),jo=ie.getParameter(O.UNPACK_SKIP_IMAGES);ie.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),ie.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),ie.pixelStorei(O.UNPACK_SKIP_PIXELS,Qe),ie.pixelStorei(O.UNPACK_SKIP_ROWS,ht),ie.pixelStorei(O.UNPACK_SKIP_IMAGES,yt);let Oi=C.isDataArrayTexture||C.isData3DTexture,cs=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let vt=Q.get(C),un=Q.get(Z),qn=Q.get(vt.__renderTarget),Vt=Q.get(un.__renderTarget);ie.bindFramebuffer(O.READ_FRAMEBUFFER,qn.__webglFramebuffer),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let on=0;on<Ye;on++)Oi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(C).__webglTexture,oe,yt+on),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(Z).__webglTexture,ze,Zt+on)),O.blitFramebuffer(Qe,ht,Qe+Ze,ht+Ge,Ke,_t,Ke+Ze,_t+Ge,O.DEPTH_BUFFER_BIT,O.NEAREST);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(oe!==0||C.isRenderTargetTexture||Q.has(C)){let vt=Q.get(C),un=Q.get(Z);ie.bindFramebuffer(O.READ_FRAMEBUFFER,I),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let qn=0;qn<Ye;qn++)Oi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,vt.__webglTexture,oe,yt+qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,oe),cs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,ze,Zt+qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,ze),oe!==0?O.blitFramebuffer(Qe,ht,Qe+Ze,ht+Ge,Ke,_t,Ke+Ze,_t+Ge,O.COLOR_BUFFER_BIT,O.NEAREST):cs?O.copyTexSubImage3D(je,ze,Ke,_t,Zt+qn,Qe,ht,Ze,Ge):O.copyTexSubImage2D(je,ze,Ke,_t,Qe,ht,Ze,Ge);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else cs?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(je,ze,Ke,_t,Zt,Ze,Ge,Ye,Dt,mn,Nt.data):Z.isCompressedArrayTexture?O.compressedTexSubImage3D(je,ze,Ke,_t,Zt,Ze,Ge,Ye,Dt,Nt.data):O.texSubImage3D(je,ze,Ke,_t,Zt,Ze,Ge,Ye,Dt,mn,Nt):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ze,Ke,_t,Ze,Ge,Dt,mn,Nt.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ze,Ke,_t,Nt.width,Nt.height,Dt,Nt.data):O.texSubImage2D(O.TEXTURE_2D,ze,Ke,_t,Ze,Ge,Dt,mn,Nt);ie.pixelStorei(O.UNPACK_ROW_LENGTH,wn),ie.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt),ie.pixelStorei(O.UNPACK_SKIP_PIXELS,ls),ie.pixelStorei(O.UNPACK_SKIP_ROWS,gn),ie.pixelStorei(O.UNPACK_SKIP_IMAGES,jo),ze===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&O.generateMipmap(je),ie.unbindTexture()},this.initRenderTarget=function(C){Q.get(C).__webglFramebuffer===void 0&&B.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?B.setTextureCube(C,0):C.isData3DTexture?B.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?B.setTexture2DArray(C,0):B.setTexture2D(C,0),ie.unbindTexture()},this.resetState=function(){$=0,H=0,j=null,ie.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function lM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function cM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tp),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function uM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Kn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Kn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Mu)}function dM(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fM(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Mu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tp))}function pM(i){this.enabled!==!1&&this._handleKeyDown(i)}function mM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Mu)}function gM(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function xM(i){this.enabled!==!1&&i.preventDefault()}function yM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _M(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wp,Mu,Tp,hc,Sp,aM,nn,In,St,Eu,uc,Rp=ki(()=>{ko();wp={type:"change"},Mu={type:"start"},Tp={type:"end"},hc=new Ci,Sp=new Nn,aM=Math.cos(70*Kh.DEG2RAD),nn=new G,In=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Eu=1e-6,uc=class extends So{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Bn,this._lastTargetPosition=new G,this._quat=new Bn().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new G,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new G,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=cM.bind(this),this._onPointerDown=lM.bind(this),this._onPointerUp=hM.bind(this),this._onContextMenu=xM.bind(this),this._onMouseWheel=fM.bind(this),this._onKeyDown=pM.bind(this),this._onTouchStart=mM.bind(this),this._onTouchMove=gM.bind(this),this._onMouseDown=uM.bind(this),this._onMouseMove=dM.bind(this),this._interceptControlDown=yM.bind(this),this._interceptControlUp=_M.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wp),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;nn.copy(t).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),t.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=nn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(hc.origin.copy(this.object.position),hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hc.direction))<aM?this.object.lookAt(this.target):(Sp.setFromNormalAndCoplanarPoint(this.object.up,this.target),hc.intersectPlane(Sp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Eu||this._lastTargetPosition.distanceToSquared(this.target)>Eu?(this.dispatchEvent(wp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){nn.setFromMatrixColumn(t,0),nn.multiplyScalar(-e),this._panOffset.add(nn)}_panUp(e,t){this.screenSpacePanning===!0?nn.setFromMatrixColumn(t,1):(nn.setFromMatrixColumn(t,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(e),this._panOffset.add(nn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Pt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function EM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function Go(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Ht.has(n))return Ht.get(n);let s=256,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),o.fillStyle=e,o.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;o.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",o.fillRect(g,y,3,2)}if(o.fillStyle="rgba(72, 68, 62, 0.28)",o.fillRect(0,r-22,s,22),i==="bungalow_plain"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let f=12;f<r-22;f+=14)o.beginPath(),o.moveTo(0,f),o.lineTo(s,f),o.stroke()}else if(i==="bungalow_unit_front"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let v=12;v<r-22;v+=14)o.beginPath(),o.moveTo(0,v),o.lineTo(s,v),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.16)",o.fillRect(0,0,5,r-22),o.fillRect(s-5,0,5,r-22);let f=28,g=r-144,y=56,p=122;o.fillStyle="#3f634f",o.fillRect(f,g,y,p),o.strokeStyle="#e9e1d2",o.lineWidth=3,o.strokeRect(f,g,y,p),o.fillStyle="#3a505c",o.fillRect(f+5,g+5,y-10,22),o.strokeStyle="#e9e1d2",o.lineWidth=1.5,o.beginPath(),o.moveTo(f+y/2,g+5),o.lineTo(f+y/2,g+27),o.stroke();let m=104,M=r-142,E=124,x=74;o.fillStyle="#3c525f",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(m,M,E,x),o.fillStyle="#cfc5b4",o.fillRect(m-4,M+x+1,E+8,7),o.lineWidth=2,o.beginPath(),o.moveTo(m+E/3,M),o.lineTo(m+E/3,M+x),o.moveTo(m+E*2/3,M),o.lineTo(m+E*2/3,M+x),o.moveTo(m,M+x*.32),o.lineTo(m+E,M+x*.32),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(m+4,M+4,E-8,x-8),c.fillRect(f+6,g+6,y-12,20)}else if(i==="bungalow_unit_back"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let m=12;m<r-22;m+=14)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.14)",o.fillRect(0,0,4,r-22),o.fillRect(s-4,0,4,r-22);let f=78,g=r-146,y=100,p=64;o.fillStyle="#3c525f",o.fillRect(f,g,y,p),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(f,g,y,p),o.fillStyle="#cfc5b4",o.fillRect(f-4,g+p+1,y+8,6),o.lineWidth=2,o.beginPath(),o.moveTo(f+y/2,g),o.lineTo(f+y/2,g+p),o.moveTo(f,g+p*.36),o.lineTo(f+y,g+p*.36),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(f+4,g+4,y-8,p-8)}else if(i==="bungalow"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let y=12;y<r-22;y+=14)o.beginPath(),o.moveTo(0,y),o.lineTo(s,y),o.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let p=y*g;if(y===1)o.fillStyle="#4e6c5a",o.fillRect(p+14,r-108,34,86),o.strokeStyle="#33483b",o.lineWidth=2,o.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,x=48;o.fillStyle="#3e5460",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=3,o.strokeRect(m,M,E,x),o.lineWidth=1.5,o.beginPath(),o.moveTo(m+E/2,M),o.lineTo(m+E/2,M+x),o.moveTo(m,M+x*.45),o.lineTo(m+E,M+x*.45),o.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,x-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let m=8;m<r-22;m+=10)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,p=s/g;for(let m=0;m<f;m++){let M=10+m*y;o.fillStyle="rgba(80, 75, 65, 0.14)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=E*p,v=E===1,b=Math.round(p*.54),_=x+(p-b)/2,w=M+6,P=y*.58;o.fillStyle="#435c69",o.fillRect(_,w,b,P),o.strokeStyle="#efe9dc",o.lineWidth=2.2,o.strokeRect(_,w,b,P),o.beginPath(),o.moveTo(_+b/2,w),o.lineTo(_+b/2,w+P),o.stroke(),v&&(o.fillStyle=EM(e,-18),o.fillRect(_-4,w+P*.55,b+8,y*.34),o.strokeStyle="rgba(50,55,52,0.35)",o.lineWidth=1.5,o.strokeRect(_-4,w+P*.55,b+8,y*.34));let A=(m*17+E*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(_+2,w+2,b-4,v?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;o.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",o.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;o.fillStyle="rgba(70, 68, 62, 0.16)",o.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,x=82;o.fillStyle="#3d5159",o.fillRect(m,M,E,x),o.strokeStyle="#cdd6d6",o.lineWidth=1.5,o.strokeRect(m,M,E,x);for(let v=1;v<3;v++)o.beginPath(),o.moveTo(m+E*v/3,M),o.lineTo(m+E*v/3,M+x),o.stroke();for(let v=1;v<4;v++)o.beginPath(),o.moveTo(m,M+x*v/4),o.lineTo(m+E,M+x*v/4),o.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,x-4)),(y===2||y===3)&&(o.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",o.fillRect(p+6,r-96,g-8,96),o.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",o.lineWidth=2,o.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){o.fillStyle="#8b3e36",o.fillRect(0,r-28,s,28),o.fillStyle="#c83b2c",o.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,p=s/g;for(let m=0;m<f;m++){let M=14+m*y;for(let E=0;E<g;E++){let x=E*p+6,v=M+10,b=p-12,_=y*.64;o.fillStyle="#475c66",o.fillRect(x,v,b,_),o.strokeStyle="#8e322b",o.lineWidth=2.5,o.strokeRect(x,v,b,_),o.lineWidth=1.4,o.beginPath(),o.moveTo(x+b/2,v),o.lineTo(x+b/2,v+_),o.moveTo(x,v+_*.36),o.lineTo(x+b,v+_*.36),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(x+2,v+2,b-4,_-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,p=s/g;o.fillStyle=i==="school"?"#b8533b":"#6b7576",o.fillRect(0,0,s,12);for(let m=0;m<f;m++){let M=16+m*y;o.fillStyle="rgba(80, 75, 65, 0.12)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=Math.round(p*.52),v=E*p+(p-x)/2,b=M+6,_=y*.64;o.fillStyle="#3f5a69",o.fillRect(v,b,x,_),o.strokeStyle="#f5f0e6",o.lineWidth=2.4,o.strokeRect(v,b,x,_),o.lineWidth=1.6,o.beginPath(),o.moveTo(v+x/2,b),o.lineTo(v+x/2,b+_),o.moveTo(v,b+_*.35),o.lineTo(v+x,b+_*.35),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(v+2,b+2,x-4,_-4))}}}let h=new Rt(a);h.wrapS=ai,h.wrapT=Cn,h.colorSpace=pt,h.anisotropy=4;let d=new Rt(l);d.wrapS=ai,d.wrapT=Cn;let u={map:h,emissiveMap:d};return Ht.set(n,u),u}function vu(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Ht.has(t))return Ht.get(t);let n=(m,M)=>{let E=Pt(m,M),x=E.getContext("2d");x.fillStyle=i,x.fillRect(0,0,m,M),x.strokeStyle="rgba(92, 50, 38, 0.22)",x.lineWidth=1;for(let v=12;v<M-18;v+=12)x.beginPath(),x.moveTo(0,v),x.lineTo(m,v),x.stroke();return x.fillStyle="#e8e0cf",x.fillRect(0,0,m,10),x.fillStyle="rgba(72, 68, 62, 0.34)",x.fillRect(0,M-18,m,18),{c:E,ctx:x}},s=(m,M,E,x,v,b)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,x+b,v+8,6),m.fillStyle="#38515e",m.fillRect(E,x,v,b),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,x,v,b),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+v/2,x),m.lineTo(E+v/2,x+b),m.moveTo(E,x+b*.36),m.lineTo(E+v,x+b*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,x+3,v-6,b-6))},r=(m,M,E,x,v,b)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,x-4,v+8,b+4),m.fillStyle="#3f6350",m.fillRect(E,x,v,b),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,x,v,b),m.fillStyle="#3a5360",m.fillRect(E+8,x+8,v-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,x+8,v-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,x+9,v-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+v-10,x+b*.54,5,9)},a=256,o=144,{c:l,ctx:c}=n(a,o),h=Pt(a,o),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,a,o),e==="one_door_one_window"?(r(c,d,34,34,62,o-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,a-22-54,42,54,52),r(c,d,104,38,48,o-18-38));let{c:u}=n(a,o),f=new Rt(l);f.colorSpace=pt;let g=new Rt(h);g.colorSpace=pt;let y=new Rt(u);y.colorSpace=pt;let p={frontMap:f,frontEmissive:g,sideMap:y};return Ht.set(t,p),p}function Ap(i="#a54f40"){let e=`exact_school|${i}`;if(Ht.has(e))return Ht.get(e);let t=(H,j,N)=>{H.fillStyle=i,H.fillRect(0,0,j,N);let V=8,Y=18;H.strokeStyle="rgba(235, 224, 206, 0.24)",H.lineWidth=1;for(let J=0;J<N;J+=V){H.beginPath(),H.moveTo(0,J),H.lineTo(j,J),H.stroke();let ce=J/V%2*(Y/2);for(let q=ce;q<j;q+=Y)(q*13+J*7)%11===0?(H.fillStyle="rgba(70, 26, 18, 0.14)",H.fillRect(q+1,J+1,Y-2,V-2)):(q*17+J*5)%13===0&&(H.fillStyle="rgba(215, 130, 102, 0.12)",H.fillRect(q+1,J+1,Y-2,V-2)),H.beginPath(),H.moveTo(q,J),H.lineTo(q,J+V),H.stroke()}H.fillStyle="rgba(55, 20, 16, 0.28)",H.fillRect(0,0,j,10),H.fillStyle="rgba(82, 34, 28, 0.36)",H.fillRect(0,N-16,j,16)},n=(H,j,N,V,Y,J,ce=!0)=>{H.fillStyle="#d6cfc2",H.fillRect(N-2,V+J,Y+4,4),H.fillStyle="#384c57",H.fillRect(N,V,Y,J),H.strokeStyle="#7c251d",H.lineWidth=2.6,H.strokeRect(N,V,Y,J),H.strokeStyle="#923026",H.lineWidth=1.4;for(let q=1;q<3;q++)H.beginPath(),H.moveTo(N+Y*q/3,V),H.lineTo(N+Y*q/3,V+J),H.stroke();for(let q=1;q<4;q++)H.beginPath(),H.moveTo(N,V+J*q/4),H.lineTo(N+Y,V+J*q/4),H.stroke();ce&&j&&(j.fillStyle="#ffd985",j.fillRect(N+3,V+3,Y-6,J-6))},s=1024,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(o,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(H=>{let j=h+H*u-5;o.fillStyle="rgba(220, 198, 178, 0.32)",o.fillRect(j,10,10,r-26),o.strokeStyle="rgba(72, 28, 20, 0.25)",o.lineWidth=1,o.strokeRect(j,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},x={11:"严",12:"肃",13:"活",14:"泼"};for(let H=0;H<16;H++){let j=h+(H+.5)*u,N=j-f/2;if(n(o,c,N,p,f,g,H%3!==1),H===7){let Y=u*1.66,J=104,ce=h+7*u+(u*2-Y)/2,q=r-J-4;o.fillStyle="#2d3538",o.fillRect(ce,q,Y,J),o.strokeStyle="#6d2b22",o.lineWidth=3,o.strokeRect(ce,q,Y,J),o.strokeStyle="#8b999e",o.lineWidth=2,o.beginPath(),o.moveTo(ce+Y/2,q),o.lineTo(ce+Y/2,q+J),o.moveTo(ce,q+28),o.lineTo(ce+Y,q+28),o.stroke(),c.fillStyle="#ffe5a3",c.fillRect(ce+8,q+8,Y-16,J-18)}else H!==8&&n(o,c,N,m,f,y,H%2===0);let V=E[H]||x[H]||null;if(V){let ce=j-21,q=100;o.fillStyle="#f8f4ea",o.fillRect(ce,q,42,42),o.strokeStyle="rgba(130, 118, 102, 0.65)",o.lineWidth=1.6,o.strokeRect(ce,q,42,42),o.fillStyle="#c82b23",o.font='bold 30px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(V,j,q+42/2+1)}}let v=Pt(s,r),b=v.getContext("2d");t(b,s,r);for(let H=0;H<16;H++){let N=h+(H+.5)*u-f/2;n(b,null,N,p,f,g,!1),n(b,null,N,m,f,y,!1)}let _=Pt(256,256),w=_.getContext("2d"),P=Pt(256,256),A=P.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(w,256,256),n(w,A,96,24,64,72,!0),n(w,A,96,148,64,76,!0);let D=Pt(512,256),L=D.getContext("2d"),X=Pt(512,256),I=X.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(L,512,256);for(let H=0;H<5;H++){let j=32+H*94;if(n(L,I,j,24,54,72,H%2===0),H===2){let N=j-6,V=66,Y=104,J=256-Y-4;L.fillStyle="#ebe4d6",L.fillRect(N-5,J-5,V+10,Y+5),L.fillStyle="#335947",L.fillRect(N,J,V,Y),L.strokeStyle="#1f362b",L.lineWidth=3,L.strokeRect(N,J,V,Y),L.fillStyle="#2d434e",L.fillRect(N+5,J+5,V-10,20),L.fillRect(N+6,J+30,V/2-9,40),L.fillRect(N+V/2+3,J+30,V/2-9,40),L.strokeStyle="#ece5d6",L.lineWidth=1.8,L.strokeRect(N+5,J+5,V-10,20),L.strokeRect(N+6,J+30,V/2-9,40),L.strokeRect(N+V/2+3,J+30,V/2-9,40),L.strokeStyle="#1c2f26",L.lineWidth=2.4,L.beginPath(),L.moveTo(N+V/2,J+27),L.lineTo(N+V/2,J+Y),L.stroke(),L.fillStyle="#e6d8b5",L.fillRect(N+V/2-7,J+64,4,12),L.fillRect(N+V/2+3,J+64,4,12),I.fillStyle="#ffd984",I.fillRect(N+6,J+6,V-12,18),I.fillRect(N+7,J+31,V/2-11,38),I.fillRect(N+V/2+4,J+31,V/2-11,38)}else n(L,I,j,148,54,76,H%2===1)}let F=(H,j=!0)=>{let N=new Rt(H);return j&&(N.colorSpace=pt),N.anisotropy=4,N},$={mainFront:F(a,!0),mainEmissive:F(l,!1),mainBack:F(v,!0),wingFront:F(_,!0),wingFrontEmissive:F(P,!1),wingWest:F(D,!0),wingWestEmissive:F(X,!1)};return Ht.set(e,$),$}function Cp(){if(Ht.has("red_brick_fence"))return Ht.get("red_brick_fence");let i=256,e=128,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let o=12;o<e-14;o+=s){n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();let l=Math.floor(o/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,o+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,o+1,r-2,s-2)),n.beginPath(),n.moveTo(h,o),n.lineTo(h,o+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new Rt(t);return a.wrapS=ai,a.wrapT=Cn,a.colorSpace=pt,a.anisotropy=4,Ht.set("red_brick_fence",a),a}function Pp(i="#a6493b"){let e=`auditorium|${i}`;if(Ht.has(e))return Ht.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let x=0;x<m;x+=M){y.beginPath(),y.moveTo(0,x),y.lineTo(p,x),y.stroke();let v=x/M%2*(E/2);for(let b=v;b<p;b+=E)(b*11+x*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(b+1,x+1,E-2,M-2)),y.beginPath(),y.moveTo(b,x),y.lineTo(b,x+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=Pt(512,256),s=n.getContext("2d"),r=Pt(512,256),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let o=6,l=512/o;for(let y=0;y<o;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,x=136,v=E/2,b=_=>{_.beginPath(),_.arc(m+v,M+v,v,Math.PI,0,!1),_.lineTo(m+E,M+x),_.lineTo(m,M+x),_.closePath()};s.fillStyle="#32444f",b(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+v,M),s.lineTo(m+v,M+x);for(let _=1;_<=3;_++)s.moveTo(m,M+v+(x-v)*_/4),s.lineTo(m+E,M+v+(x-v)*_/4);s.stroke(),a.fillStyle="#ffd57a",b(a),a.fill()}let c=Pt(512,256),h=c.getContext("2d"),d=Pt(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,p=!0)=>{let m=new Rt(y);return p&&(m.colorSpace=pt),m.anisotropy=4,m},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Ht.set(e,g),g}function Ip(){if(Ht.has("red_brick_tower"))return Ht.get("red_brick_tower");let i=256,e=256,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let o=new Rt(t);return o.wrapS=ai,o.wrapT=ai,o.colorSpace=pt,o.anisotropy=4,Ht.set("red_brick_tower",o),o}function Lp(i="#c9866b"){let e=`old_shop|${i}`;if(Ht.has(e))return Ht.get(e);let t=512,n=256,s=Pt(t,n),r=s.getContext("2d"),a=Pt(t,n),o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),o.fillStyle="#ffe091",o.fillRect(y+7,p+10,m/2-11,M*.52),o.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),o.fillStyle="#ffd982",o.fillRect(y+3,p+3,m-6,M-6)}}let h=new Rt(s);h.colorSpace=pt,h.anisotropy=4;let d=new Rt(a),u={map:h,emissiveMap:d};return Ht.set(e,u),u}function Dp(){let i=Pt(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let o=new Rt(i);return o.colorSpace=pt,o.anisotropy=4,o}function Hp(){let t=Pt(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let o=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(o,l,4,3)}let s=(a,o,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,o,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,o,l,c);let h=a+l/2,d=o+c/2;n.beginPath(),n.moveTo(a,d),n.lineTo(a+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,o,u,f),n.beginPath(),n.arc(h,o+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,o+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,o+c-f,u,f),n.beginPath(),n.arc(h,o+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,o+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Rt(t);return r.colorSpace=pt,r.anisotropy=4,r}function Np(){let i=Pt(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Rt(i);return t.colorSpace=pt,t}function vs(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(Mr.has(n))return Mr.get(n);let s=Pt(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let a=new Rt(s);return a.colorSpace=pt,Mr.set(n,a),a}function MM(i="2004 记忆档案",e="2004.08"){let t=Pt(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let a=40+r*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Bp(i,e,t,n){let s=Pt(512,360),r=s.getContext("2d"),a=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,x=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(x=h.width/p,M=(h.height-x)/2),r.drawImage(h,m,M,E,x,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},o=new Rt(s);o.colorSpace=pt;let l=i||MM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),o.needsUpdate=!0,n&&n(o)},c.src=l,o}function Up(i="main"){let e=`shaolin_poster|${i}`;if(Ht.has(e))return Ht.get(e);let t=384,n=272,s=Pt(t,n),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),r.fillStyle=a,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let o=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(o,162,108,64),r.beginPath(),r.moveTo(o-18,164),r.lineTo(o+54,132),r.lineTo(o+126,164),r.closePath(),r.fill(),r.fillRect(o+96,112,18,105),r.beginPath(),r.moveTo(o+90,114),r.lineTo(o+105,92),r.lineTo(o+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Rt(s);return h.colorSpace=pt,h.anisotropy=4,Ht.set(e,h),h}function Fp(){let i="auditorium_ticket_window";if(Ht.has(i))return Ht.get(i);let e=256,t=192,n=Pt(e,t),s=n.getContext("2d"),r=Pt(e,t),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let o=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(o,l,c,h),a.fillStyle="#ffd982",a.fillRect(o+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(o,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=o+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(o,l+h-42),s.lineTo(o+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Rt(n);u.colorSpace=pt;let f=new Rt(r);f.colorSpace=pt;let g={map:u,emissiveMap:f};return Ht.set(i,g),g}function Op(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(Mr.has(n))return Mr.get(n);let s=128,r=560,a=Pt(s,r),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s,r),o.strokeStyle="#9c2c22",o.lineWidth=6,o.strokeRect(5,5,s-10,r-10),o.strokeStyle="#d4c8b4",o.lineWidth=2,o.strokeRect(12,12,s-24,r-24),o.fillStyle="#756f66",[22,r-22].forEach(y=>{o.beginPath(),o.arc(s/2,y,4.5,0,Math.PI*2),o.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));o.fillStyle=t,o.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,o.textAlign="center",o.textBaseline="middle",l.forEach((y,p)=>{o.fillText(y,s/2,c+u*(p+.5))});let g=new Rt(a);return g.colorSpace=pt,g.anisotropy=4,Mr.set(n,g),g}var Ht,Mr,bu=ki(()=>{ko();Ht=new Map,Mr=new Map});function wu(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,o=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=a;for(let E=0;E<4;E++){let x=a*3;t[x]=h+m.c[E][0]*f,t[x+1]=d+m.c[E][1]*g,t[x+2]=u+m.c[E][2]*y,n[x]=m.n[0],n[x+1]=m.n[1],n[x+2]=m.n[2],a++}s[o++]=M,s[o++]=M+1,s[o++]=M+2,s[o++]=M,s[o++]=M+2,s[o++]=M+3}}let l=new Xt;return l.setAttribute("position",new ln(t,3)),l.setAttribute("normal",new ln(n,3)),l.setIndex(new ln(s,1)),l}function et(i){let e=new io(i.geometry,28),t=new ar(e,vM);return i.add(t),t}function We(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function dc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function kp(i,e,t){let n=new Ve;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=We(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let a=i.w,o=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",b=vu(i.wallColor||"#c98468",x),_=new U({map:b.frontMap,emissive:new nt(16763248),emissiveMap:b.frontEmissive,emissiveIntensity:0}),w=new U({map:b.sideMap}),P=new U({color:i.roofColor||"#8d5b49"}),A=new U({color:15130576});t.litMaterials.push(_);let D=new R(new ee(a,l,o),[w,w,P,w,_,w]);D.position.y=l/2,D.castShadow=!0,D.receiveShadow=!0,et(D),n.add(D);let L=new R(new ee(a+.5,.42,o+.5),P);L.position.y=l+.21,L.castShadow=!0,et(L),n.add(L);let X=v?-a*.24:0,I=v?Math.min(1.65,a*.42):Math.min(2.6,a*.36),F=new R(new ee(I,.16,.95),A);F.position.set(X,Math.min(2.65,l*.76),o/2+.47),F.castShadow=!0,et(F),n.add(F);let $=new R(new ee(I-.1,.22,.8),A);if($.position.set(X,.11,o/2+.4),$.receiveShadow=!0,n.add($),i.signText){let j=vs(i.signText,"#355c4a","#faf3e1"),N=new R(new Lt(Math.min(2.8,a*.68),.56),new Ft({map:j,side:Yt}));N.position.set(0,l+.18,o/2+.3),n.add(N)}let H=new R(new ee(a-.2,.24,o-.2),new U({color:16054267}));return H.position.y=l+.46,H.visible=!1,n.add(H),t.snowMeshes.push(H),n}if(c==="old_shop"){let x=Lp(i.wallColor||"#c9866b"),v=new U({map:x.map,emissive:new nt(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),b=new U({color:i.wallColor||"#c9866b"}),_=new U({color:i.roofColor||"#8d5b49"}),w=new U({color:"#e6ded0"});t.litMaterials.push(v);let P=new R(new ee(a,l,o),[b,b,_,b,v,b]);P.position.y=l/2,P.castShadow=!0,P.receiveShadow=!0,et(P),n.add(P);let A=new R(new ee(a+.4,.9,.45),w);A.position.set(0,l+.45,o/2-.15),et(A),n.add(A);let D=Math.min(2,o*.26),L=new En;L.moveTo(-o/2-.3,0),L.lineTo(0,D),L.lineTo(o/2+.3,0),L.closePath();let X=new On(L,{depth:a+.5,bevelEnabled:!1});X.translate(0,0,-(a+.5)/2),X.rotateY(Math.PI/2);let I=new R(X,_);I.position.y=l,I.castShadow=!0,et(I),n.add(I);let F=new R(new ee(a-1.2,.22,1.5),new U({color:"#b44332"}));F.position.set(0,3.65,o/2+.72),F.rotation.x=.16,F.castShadow=!0,n.add(F);let $=new R(new ee(a+.6,.4,1.4),new U({color:"#d4ccbc"}));$.position.set(0,.2,o/2+.7),$.receiveShadow=!0,n.add($);let H=I.clone();return H.material=new U({color:16054267}),H.position.y=l+.14,H.visible=!1,n.add(H),t.snowMeshes.push(H),n}if(c==="auditorium"){let x=Pp(i.wallColor||"#a6493b"),v=new U({color:i.wallColor||"#a6493b"}),b=new U({color:i.roofColor||"#c54330"}),_=new U({color:"#ece4d2"}),w=new U({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),P=new U({map:x.sideMap,emissive:new nt(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),A=new U({map:x.frontMap,emissive:new nt(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(P,A);let D=new R(new ee(a,l,o),[P,P,b,v,A,P]);D.position.set(0,l/2,0),D.castShadow=!0,D.receiveShadow=!0,et(D),n.add(D);let L=Math.min(5.6,Math.max(3.6,o*.24)),X=new En;X.moveTo(-o/2-1,0),X.lineTo(0,L),X.lineTo(o/2+1,0),X.closePath();let I=new On(X,{depth:a+1.6,bevelEnabled:!1});I.translate(0,0,-(a+1.6)/2),I.rotateY(Math.PI/2);let F=new R(I,b);F.position.y=l,F.castShadow=!0,F.receiveShadow=!0,et(F),n.add(F);let $=new R(new ee(a+1.8,.45,.65),_);$.position.set(0,l+L+.1,0),n.add($);let H=Math.min(a*.62,19),j=4.6,N=l*.84;for(let S=0;S<3;S++){let k=new R(new ee(H+2.6-S*.7,.35,j+2.2-S*.65),_);k.position.set(0,.175+S*.34,o/2+j/2+.3-S*.15),k.receiveShadow=!0,n.add(k)}[-.42,-.16,.16,.42].forEach(S=>{let k=H*S,ne=new R(new ee(.95,N-1,.95),_);ne.position.set(k,(N-1)/2+.9,o/2+j-.5),ne.castShadow=!0,et(ne),n.add(ne)});let Y=new R(new ee(H+1.4,1.45,j+.6),v);Y.position.set(0,N+.45,o/2+j/2),Y.castShadow=!0,et(Y),n.add(Y);let J=3.2,ce=new En;ce.moveTo(-H/2-.9,0),ce.lineTo(0,J),ce.lineTo(H/2+.9,0),ce.closePath();let q=new On(ce,{depth:j+.8,bevelEnabled:!1});q.translate(0,0,-(j+.8)/2);let le=new R(q,b);le.position.set(0,N+1.15,o/2+j/2),le.castShadow=!0,et(le),n.add(le);let pe=new En;for(let S=0;S<10;S++){let k=S*Math.PI/5-Math.PI/2,ne=S%2===0?1.15:.48,K=Math.cos(k)*ne,_e=-Math.sin(k)*ne;S===0?pe.moveTo(K,_e):pe.lineTo(K,_e)}pe.closePath();let xe=new R(new On(pe,{depth:.25,bevelEnabled:!1}),w);xe.position.set(0,N+2.45,o/2+j+.42),n.add(xe);let Ee=i.signText||"职工大礼堂",He=vs(Ee,"#a82b1e","#ffefbf"),Je=new R(new Lt(Math.min(H-.8,14),1.35),new Ft({map:He}));Je.position.set(0,N+.45,o/2+j+.34),n.add(Je);let Ue=(a-H)/2,Te=Math.min(7.2,Math.max(4.6,Ue*.72)),Ie=Te*(272/384),ae=new U({color:6039068}),Me=new U({color:3885126});[{x:-(H/2+Ue/2),variant:"main"},{x:+(H/2+Ue/2),variant:"schedule"}].forEach(({x:S,variant:k})=>{let ne=new Ve;ne.position.set(S,3.85,o/2+.14);let K=new R(new ee(Te+.55,Ie+.55,.24),ae);K.castShadow=!0,et(K),ne.add(K);let _e=Up(k),ve=new U({map:_e,emissive:new nt(16768928),emissiveMap:_e,emissiveIntensity:0});t.litMaterials.push(ve);let de=new R(new Lt(Te,Ie),ve);de.position.z=.14,ne.add(de);let me=new R(new ee(Te+.9,.16,.72),Me);me.position.set(0,Ie/2+.34,.3),me.rotation.x=.16,me.castShadow=!0,ne.add(me),n.add(ne)});let te=new Ve;te.position.set(a/2,0,Math.min(o*.22,3.6)),te.rotation.y=Math.PI/2;let Ae=Fp(),we=new U({map:Ae.map,emissive:new nt(16764784),emissiveMap:Ae.emissiveMap,emissiveIntensity:0});t.litMaterials.push(we);let $e=new R(new ee(3.6,2.55,.28),_);$e.position.set(0,2.35,.12),$e.castShadow=!0,et($e);let Oe=new R(new Lt(3.25,2.2),we);Oe.position.set(0,2.35,.28),te.add($e,Oe);let re=new R(new ee(3.9,.22,.72),_);re.position.set(0,1.15,.38),re.castShadow=!0,et(re);let Se=new R(new ee(3.5,1.05,.32),new U({color:12366754}));Se.position.set(0,.525,.16),te.add(re,Se);let Ce=vs("售票处 · 少林寺","#b82e20","#fff5d8"),O=new R(new Lt(3.8,.78),new Ft({map:Ce,side:Yt}));O.position.set(0,4.18,.24),te.add(O);let De=new R(new ee(4.5,.18,1.85),b);De.position.set(0,3.72,.96),De.rotation.x=.18,De.castShadow=!0,et(De),te.add(De);let he=new R(new ee(10.5,.14,2.7),new U({color:13946303}));he.position.set(-2.6,.07,1.35),he.receiveShadow=!0,te.add(he);let Re=new U({color:3498316}),ie=8.4,W=-7.2,Q=new R(new ye(.045,.045,ie,6),Re);Q.rotation.z=Math.PI/2,Q.position.set(W+ie/2,1.02,2.38);let B=Q.clone();B.position.y=.56,te.add(Q,B);for(let S=0;S<=4;S++){let k=new R(new ye(.055,.055,1.08,6),Re);k.position.set(W+ie*S/4,.54,2.38),k.castShadow=!0,te.add(k)}n.add(te);let T=F.clone();if(T.material=new U({color:16120060}),T.scale.set(.99,1.03,.99),T.position.y=l+.2,T.visible=!1,n.add(T),t.snowMeshes.push(T),i.memory&&i.memory.showBillboard){let S=Su(i);S.position.set(a*.45,0,o/2+6.5),n.add(S),t.billboards.push(S)}return n}if(c==="school"){let x=Ap(i.wallColor||"#a54f40"),v=new U({color:i.wallColor||"#a54f40"}),b=new U({color:"#8f2d25"}),_=new U({color:"#8d8881"}),w=new U({map:x.mainFront,emissive:new nt(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),P=new U({map:x.mainBack}),A=new U({map:x.wingFront,emissive:new nt(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),D=new U({map:x.wingWest,emissive:new nt(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(w,A,D);let L=Math.max(6.5,a*.13),X=a-L*2,I=3.2,F=o+I,$=new R(new ee(X,l,o),[v,v,_,v,w,P]);$.position.set(0,l/2,0),$.castShadow=!0,$.receiveShadow=!0,et($),n.add($);let H=new R(new ee(X+.8,.48,o+.9),b);H.position.set(0,l+.24,.05),et(H),n.add(H);let j=new R(new ee(X-.6,.16,o-.6),_);j.position.set(0,l+.45,.05),n.add(j);let N=new R(new ee(L,l+.35,F),[v,D,_,v,A,v]);N.position.set(-X/2-L/2,(l+.35)/2,I/2),N.castShadow=!0,N.receiveShadow=!0,et(N),n.add(N);let V=new R(new ee(L+.7,.48,F+.9),b);V.position.set(N.position.x,l+.59,I/2),et(V),n.add(V);let Y=new R(new ee(L-.6,.16,F-.6),_);Y.position.set(N.position.x,l+.8,I/2),n.add(Y);let J=new R(new ee(L,l+.35,F),[D,v,_,v,A,v]);J.position.set(X/2+L/2,(l+.35)/2,I/2),J.castShadow=!0,J.receiveShadow=!0,et(J),n.add(J);let ce=new R(new ee(L+.7,.48,F+.9),b);ce.position.set(J.position.x,l+.59,I/2),et(ce),n.add(ce);let q=new R(new ee(L-.6,.16,F-.6),_);q.position.set(J.position.x,l+.8,I/2),n.add(q);let le=new U({color:14209216});[-1,1].forEach(Ae=>{let we=new Ve;we.position.set(Ae*(a/2),0,I/2),we.rotation.y=Ae>0?Math.PI/2:-Math.PI/2;let $e=new R(new ee(3.2,.24,1.35),b);$e.position.set(0,3.45,.66),$e.castShadow=!0,et($e),we.add($e);let Oe=new R(new ee(3.3,.2,1.45),le);Oe.position.set(0,.1,.72),Oe.receiveShadow=!0;let re=new R(new ee(2.8,.18,.95),le);re.position.set(0,.28,.48),re.receiveShadow=!0,we.add(Oe,re),n.add(we)});let pe=new R(new ee(5.6,.35,2),b);pe.position.set(0,3.8,o/2+1),pe.castShadow=!0,n.add(pe);let xe=new R(new ee(a+1.6,.65,3.2),new U({color:10504765}));xe.position.set(0,.32,o/2+1.6),xe.receiveShadow=!0,n.add(xe);let Ee=new R(new ee(11.5,.9,3.6),new U({color:9518129}));Ee.position.set(1.5,.45,o/2+3.4),Ee.receiveShadow=!0,et(Ee),n.add(Ee);let He=new U({color:13357266}),Je=new R(new ye(.1,.12,1.3,6),new U({color:5593694}));Je.position.set(0,l+1.15,o/2-.8);let Ue=new R(new Qt(.42,.95,8),He);Ue.position.set(-.42,l+1.65,o/2-.5),Ue.rotation.z=Math.PI/2.6;let Te=Ue.clone();Te.position.x=.42,Te.rotation.z=-Math.PI/2.6,n.add(Je,Ue,Te);let Ie=new U({color:16185595}),ae=new R(new ee(X-.4,.3,o-.4),Ie);ae.position.set(0,l+.68,0),ae.visible=!1;let Me=new R(new ee(L-.4,.3,F-.4),Ie);Me.position.set(N.position.x,l+1,I/2),Me.visible=!1;let te=Me.clone();if(te.position.x=J.position.x,n.add(ae,Me,te),t.snowMeshes.push(ae,Me,te),i.memory&&i.memory.showBillboard){let Ae=Su(i);Ae.position.set(-a*.58,0,o/2+6.5),n.add(Ae),t.billboards.push(Ae)}return n}let h=c==="bungalow",d=h?a>=30?8:a>=18?4:a>=10?2:1:1,u=null,f=null,g=null,y=new U({color:i.wallColor||"#dfd5c3"}),p=new U({color:i.roofColor||"#7d8f8e"});if(h){let x=Go("bungalow_unit_front",i.wallColor,1),v=Go("bungalow_unit_back",i.wallColor,1),b=Go("bungalow_plain",i.wallColor,1),_=x.map.clone();_.needsUpdate=!0,_.repeat.set(d,1);let w=x.emissiveMap.clone();w.needsUpdate=!0,w.repeat.set(d,1);let P=v.map.clone();P.needsUpdate=!0,P.repeat.set(d,1);let A=v.emissiveMap.clone();A.needsUpdate=!0,A.repeat.set(d,1),u=new U({map:_,emissive:new nt(16758876),emissiveMap:w,emissiveIntensity:0}),f=new U({map:P,emissive:new nt(16758876),emissiveMap:A,emissiveIntensity:0}),g=new U({map:b.map}),t.litMaterials.push(u,f)}else{let{map:x,emissiveMap:v}=Go(c,i.wallColor,i.floors||1),b=x.clone();b.needsUpdate=!0,b.repeat.set(Math.max(1,Math.round(a/14)),1);let _=v.clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(a/14)),1);let w=x.clone();w.needsUpdate=!0,w.repeat.set(Math.max(1,Math.round(o/14)),1);let P=v.clone();P.needsUpdate=!0,P.repeat.set(Math.max(1,Math.round(o/14)),1),u=new U({map:b,emissive:new nt(16758876),emissiveMap:_,emissiveIntensity:0}),f=u,g=new U({map:w,emissive:new nt(16758876),emissiveMap:P,emissiveIntensity:0}),t.litMaterials.push(u,g)}let m=new ee(a,l,o),M=new R(m,[g,g,p,y,u,f]);M.position.y=l/2,M.castShadow=!0,M.receiveShadow=!0,et(M),n.add(M);let E=(x,v,b=0)=>{let _=new U({color:16185595}),w=new R(x,_);return w.position.y=v,w.rotation.x=b,w.visible=!1,n.add(w),t.snowMeshes.push(w),w};if(c==="apt_red"){let x=Math.min(4.2,o*.24),v=new En;v.moveTo(-o/2-.6,0),v.lineTo(0,x),v.lineTo(o/2+.6,0),v.closePath();let b=new On(v,{depth:a+1,bevelEnabled:!1});b.translate(0,0,-(a+1)/2),b.rotateY(Math.PI/2);let _=new R(b,p);_.position.y=l,_.castShadow=!0,_.receiveShadow=!0,et(_),n.add(_);let w=_.clone();w.material=new U({color:16120060}),w.scale.set(.99,1.03,.99),w.position.y=l+.18,w.visible=!1,n.add(w),t.snowMeshes.push(w)}else if(c==="school"){let x=new R(new ee(a+.6,.95,o+.6),new U({color:15921129}));x.position.y=l+.48,et(x),n.add(x);let v=new R(new ee(a+1.2,.9,2.2),new U({color:10046015}));v.position.set(0,.45,o/2+1.1),n.add(v),E(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,o*.22),v=new En;v.moveTo(-o/2-.3,0),v.lineTo(0,x),v.lineTo(o/2+.3,0),v.closePath();let b=new On(v,{depth:a+.5,bevelEnabled:!1});b.translate(0,0,-(a+.5)/2),b.rotateY(Math.PI/2);let _=new R(b,p);_.position.y=l,_.castShadow=!0,et(_),n.add(_);let w=new U({color:9261635}),P=d>=8?4:Math.max(1,Math.round(d/2));for(let D=0;D<P;D++){let L=-a/2+a/P*(D+.5),X=new R(new ee(.62,1.45,.62),w);X.position.set(L,l+x*.75,-o*.14),n.add(X)}if(o<=8&&!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let L=o,X=.26,I=o/2,F=o/2+L,$=d,H=a/$,j=[],N=[],V=[];for(let xe=0;xe<=$;xe++){let Ee=-a/2+xe*H;j.push({x:Ee,y:1.8/2,z:I+L/2,w:X,h:1.8,d:L+X}),N.push({x:Ee,y:1.8+.04,z:I+L/2,w:X+.08,h:.08,d:L+X+.08})}let Y=Math.min(1.65,H*.36),J=1.72;for(let xe=0;xe<$;xe++){let Ee=-a/2+xe*H,He=Ee+H,Je=(Ee+He)/2,Ue=Je-Y/2,Te=Je+Y/2,Ie=Ue-Ee;Ie>.15&&(j.push({x:(Ee+Ue)/2,y:1.8/2,z:F,w:Ie,h:1.8,d:X}),N.push({x:(Ee+Ue)/2,y:1.8+.04,z:F,w:Ie+.06,h:.08,d:X+.08}));let ae=He-Te;ae>.15&&(j.push({x:(Te+He)/2,y:1.8/2,z:F,w:ae,h:1.8,d:X}),N.push({x:(Te+He)/2,y:1.8+.04,z:F,w:ae+.06,h:.08,d:X+.08})),j.push({x:Ue,y:(1.8+.14)/2,z:F,w:.38,h:1.8+.14,d:.4},{x:Te,y:(1.8+.14)/2,z:F,w:.38,h:1.8+.14,d:.4}),N.push({x:Je,y:1.8+.16,z:F,w:Y+.62,h:.14,d:.48});let Me=(Y-.12)/2;V.push({x:Je-Me/2-.03,y:J/2,z:F,w:Me,h:J,d:.12},{x:Je+Me/2+.03,y:J/2,z:F,w:Me,h:J,d:.12})}let ce=new R(wu(j),bM);ce.castShadow=!0,ce.receiveShadow=!0;let q=new R(wu(N),wM);q.receiveShadow=!0;let le=new R(wu(V),SM);le.castShadow=!0;let pe=new R(new ee(a,.08,L),TM);pe.position.set(0,.04,I+L/2),pe.receiveShadow=!0,n.add(pe,ce,q,le)}let A=_.clone();A.material=new U({color:16054267}),A.position.y=l+.12,A.visible=!1,n.add(A),t.snowMeshes.push(A)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(o/15))),v=o/x,b=Math.min(4.2,v*.28),_=new U({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(_);for(let w=0;w<x;w++){let P=-o/2+v*(w+.5),A=new En;A.moveTo(-v/2,0),A.lineTo(-v/2+v*.18,b),A.lineTo(v/2,0),A.closePath();let D=new On(A,{depth:a-.6,bevelEnabled:!1});D.translate(0,0,-(a-.6)/2),D.rotateY(Math.PI/2);let L=new R(D,p);L.position.set(0,l,P),L.castShadow=!0,et(L),n.add(L);let X=new R(new ee(a-2.4,b*.72,.25),_);X.position.set(0,l+b*.45,P-v*.36),X.rotation.x=-.25,n.add(X);let I=L.clone();I.material=new U({color:15988731}),I.position.y=l+.15,I.visible=!1,n.add(I),t.snowMeshes.push(I)}}else if(c==="apt_grey"){let x=new R(new ee(a+.5,.9,o+.5),y);x.position.y=l+.45,et(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(a/18)));for(let b=0;b<v;b++){let _=-a*.34+a*.68*b/(v-1),w=new R(new ee(4.2,2.5,4.4),y);w.position.set(_,l+1.25,-o*.12),w.castShadow=!0,et(w),n.add(w)}E(new ee(a-.4,.35,o-.4),l+.85)}else if(c==="office_building"){let x=new R(new ee(a+.8,1.1,o+.8),y);x.position.y=l+.55,et(x),n.add(x),E(new ee(a-.4,.35,o-.4),l+.95)}else if(c==="boiler_house"){let x=new R(new ee(a+.6,1.4,o+.6),p);x.position.y=l+.7,et(x),n.add(x);let v=new R(new ee(22,2.6,3.2),new U({color:5659746}));v.position.set(a/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,et(v),n.add(v),E(new ee(a-.5,.35,o-.5),l+1.45)}else{let x=new R(new ee(a+.5,.8,o+.5),p);x.position.y=l+.4,et(x),n.add(x),E(new ee(a-.5,.35,o-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new U({color:15130576}),b=new U({color:x?13620436:9344406}),_=new U({color:x?7286052:c==="apt_red"?3890251:4019550}),w=new U({color:3493210,emissive:16765562,emissiveIntensity:0}),P=new U({color:13946303});t.litMaterials.push(w);let A=Math.min(3.45,Math.max(2.6,l*.34)),D=(L,X,I,F,$)=>{if(F<7.5)return;let H=new Ve;H.position.set(L,0,X),H.rotation.y=I;let j=Math.min(F*.24,$&&x?5.6:3.8),N=$&&x?2.4:1.55,V=new R(new ee(j+1.15,A+.65,.28),v);V.position.set(0,(A+.65)/2,.12),et(V),H.add(V);let Y=(j-.14)/2;[-1,1].forEach(pe=>{let xe=pe*(Y/2+.04),Ee=new R(new ee(Y,A-.12,.12),_);Ee.position.set(xe,(A-.12)/2+.12,.26),H.add(Ee);let He=new R(new ee(Y*.66,A*.44,.05),w);He.position.set(xe,A*.62,.31),H.add(He);let Je=new R(new ee(.08,.36,.08),v);Je.position.set(pe*.18,A*.42,.34),H.add(Je)});let J=new R(new ee(j-.1,.42,.08),w);J.position.set(0,A+.18,.28),H.add(J);let ce=new R(new ee(j+1.7,.28,N),b);ce.position.set(0,A+.66,N/2+.05),ce.castShadow=!0,et(ce),H.add(ce),[-1,1].forEach(pe=>{let xe=new R(new ee(.24,A+.45,.24),v);xe.position.set(pe*(j/2+.62),(A+.45)/2+.12,N-.18),xe.castShadow=!0,H.add(xe)});let q=new R(new ee(j+2.1,.2,N+.55),P);q.position.set(0,.1,(N+.55)/2),q.receiveShadow=!0;let le=new R(new ee(j+1.5,.18,N+.1),P);le.position.set(0,.28,(N+.1)/2),le.receiveShadow=!0,H.add(q,le),n.add(H)};D(0,o/2,0,a,!0),D(0,-o/2,Math.PI,a,!0),D(a/2,0,Math.PI/2,o,!1),D(-a/2,0,-Math.PI/2,o,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),v=2.6,b=c==="office_building"||c==="school"||c==="apt_red",_=vs(i.signText,b?"#b63a28":"#2d4f49","#fff8e8"),w=new R(new ee(x,v,.45),[p,p,p,p,new Ft({map:_}),new Ft({map:_})]),P=c==="apt_red"?l+4.4:l+2.2;w.position.set(0,P,0),n.add(w)}if(i.memory&&i.memory.showBillboard){let x=Su(i);x.position.set(0,0,o/2+5.2),n.add(x),t.billboards.push(x)}return n}function Su(i){let e=new Ve;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new U({color:5981750}),n=new R(new ye(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Bp(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Ft({map:r}),o=new U({color:6440757}),l=new R(new ee(7.2,5.1,.28),[o,o,o,o,a,a]);return l.position.y=5.4,l.castShadow=!0,et(l),e.add(l),e}function Gp(i,e,t){let n=new Ve;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=We(i.u,i.v,e);n.position.set(s,0,r);let a=i.scale||1;if(i.type==="chimney"){let o=new R(new ye(2.8,3.8,6,12),new U({color:8023139}));o.position.y=3,o.castShadow=!0,n.add(o);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new R(new ye(u,d,c,12),new U({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:r}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let o=Ip(),l=o.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=o.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new U({map:l}),d=new U({map:c}),u=new U({color:9275262}),f=new U({color:4145991}),g=new R(new ye(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,et(g),n.add(g);for(let b=0;b<5;b++){let _=3.2+b*2.8,w=2.55-_/16.5*.5+.06,P=new R(new Mn(w,.09,6,18),f);P.rotation.x=Math.PI/2,P.position.y=_,n.add(P)}let y=new R(new ye(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new R(new ye(4.15,2.15,1.8,18),u);p.position.y=20.6,p.castShadow=!0,et(p),n.add(p);let m=new R(new ye(4.2,4.1,5.4,18),d);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,et(m),n.add(m);let M=new R(new ye(4.42,4.35,.55,18),u);M.position.y=27.15,et(M),n.add(M);let E=new R(new Mn(4.15,.06,6,20),f);E.rotation.x=Math.PI/2,E.position.y=28.45;let x=E.clone();x.position.y=27.95,n.add(E,x);for(let b=0;b<12;b++){let _=b/12*Math.PI*2,w=new R(new ye(.045,.045,1.1,5),f);w.position.set(Math.cos(_)*4.15,27.95,Math.sin(_)*4.15),n.add(w)}let v=new R(new ye(.04,.06,3.2,6),f);v.position.set(0,29,0),n.add(v),n.scale.setScalar(a)}else if(i.type==="football_goal"){let o=new U({color:16250352}),l=new U({color:16777215,transparent:!0,opacity:.35,side:Yt}),c=6.8,h=2.6,d=2,u=new R(new ye(.11,.11,h,8),o);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new R(new ye(.11,.11,c+.2,8),o);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new R(new ye(.07,.07,Math.hypot(h,d),6),o);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let p=y.clone();p.position.x=c/2;let m=new R(new Lt(c,Math.hypot(h,d)),l);m.position.set(0,h/2,-d/2),m.rotation.x=Math.atan2(d,h);let M=new En;M.moveTo(0,0),M.lineTo(d,0),M.lineTo(0,h),M.closePath();let E=new po(M),x=new R(E,l);x.rotation.y=Math.PI/2,x.position.set(-c/2,0,0);let v=x.clone();v.position.x=c/2,n.add(u,f,g,y,p,m,x,v),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let o=new U({color:9344410}),l=new U({color:3885134}),c=new U({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new R(new ye(.32,.42,.8,8),new U({color:10262155}));h.position.y=.4;let d=new R(new ye(.11,.2,9.2,8),o);d.position.y=5,d.castShadow=!0;let u=new R(new ee(1.8,.12,.12),o);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new R(new ee(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,et(f);let g=new R(new Lt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ft({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:Yt}),p=new R(new Qt(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,d,u,f,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let o=new U({color:2909094}),l=new U({color:2255042}),c=new U({color:14637096}),h=new R(new ye(.14,.18,3.6,8),o);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new R(new ee(.16,.16,1),o);d.position.set(0,3.5,-.25);let u=new R(new ee(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,et(u);let f=new R(new Mn(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let o=new U({color:3895198}),l=new U({color:16052195}),c=new U({color:14859906}),h=new U({color:15124630}),d=new U({color:14471350}),u=new Ve;u.position.set(1.35,0,0);let f=new R(new ee(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(x=>{let v=new R(new ye(.095,.11,g,8),o);v.position.set(x,g/2,0),v.castShadow=!0,u.add(v),[-1,1].forEach(b=>{let _=new R(new ye(.055,.065,1.8,6),o);_.position.set(x,.72,b*.48),_.rotation.x=-b*.56,_.castShadow=!0,u.add(_)})});let p=new R(new ye(.095,.095,y+.35,8),o);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,u.add(p);let m=2.05;[-.52,.52].forEach(x=>{let v=new R(new ee(.16,.18,.16),o);v.position.set(x,g-.05,0);let b=new R(new ye(.032,.032,m,6),l);b.position.set(x,g-m/2-.08,0),b.castShadow=!0;let _=new R(new Mn(.24,.048,8,16),c);_.position.set(x,g-m-.28,0),_.castShadow=!0,u.add(v,b,_)}),n.add(u);let M=new Ve;M.position.set(-2.4,0,0);let E=new R(new ee(2.2,.12,4.4),d);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([x,v])=>{let b=new R(new ye(.075,.09,1.85,8),o);b.position.set(x,.96,v),b.castShadow=!0,M.add(b)}),[-.45,.45].forEach(x=>{let v=new R(new ye(.07,.07,3.8,8),h);v.rotation.x=Math.PI/2,v.position.set(x,1.92,0),v.castShadow=!0,M.add(v)}),n.add(M),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let o=new U({color:13221547}),l=new U({color:14602936}),c=new U({color:2909084}),h=new U({color:15124630}),d=new R(new ee(6.4,.14,3.4),o);d.position.y=.07,d.receiveShadow=!0;let u=new R(new ee(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new R(new ee(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new R(new ye(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new R(new ee(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new R(new ye(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let o=new U({color:2500652}),l=new U({color:1711135}),c=new R(new Qt(13.5,8.2,7),o);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,et(c),n.add(c);let h=new R(new Qt(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new R(new Qt(7.8,4.4,6),o);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let o=new U({color:10635835}),l=new U({color:14275266}),c=new U({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new U({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(E=>{let x=new R(new ee(f,g,f),o);x.position.set(E,g/2,0),x.castShadow=!0,x.receiveShadow=!0,et(x);let v=new R(new ee(f+.24,.24,f+.24),l);v.position.set(E,g+.12,0),et(v);let b=new R(new at(u?.26:.34,10,10),c);b.position.set(E,g+.48,0),n.add(x,v,b)}),i.plaqueText){let E=Op(i.plaqueText,"#faf6ec","#b8251e"),x=Math.min(.62,f*.68),v=Math.min(2.65,g*.78),b=new R(new ee(x+.06,v+.06,.08),new U({color:15130576}));b.position.set(d/2,g*.52,-f/2-.05),b.castShadow=!0;let _=new R(new Lt(x,v),new Ft({map:E}));_.position.set(d/2,g*.52,-f/2-.1),_.rotation.y=Math.PI,n.add(b,_)}let y=(E,x)=>{let v=new Ve,b=2.75,_=x;[.32,1.75,2.25,b-.1].forEach(P=>{let A=new R(new ee(E,.1,.1),h);A.position.set(_*E/2,P,0),A.castShadow=!0,v.add(A)}),[.06,E-.06].forEach(P=>{let A=new R(new ee(.12,b,.12),h);A.position.set(_*P,b/2+.15,0),v.add(A)});let w=Math.max(6,Math.round(E/.42));for(let P=1;P<w;P++){let A=_*(E*(P/w)),D=new R(new ye(.032,.032,b-.22,6),h);D.position.set(A,b/2+.18,0),D.castShadow=!0,v.add(D);let L=new R(new Qt(.055,.2,4),h);if(L.position.set(A,b+.14,0),v.add(L),P%2===1){let X=new R(new Mn(.18,.028,6,12),h);X.position.set(A,2,0),v.add(X)}}return v},p=d/2-(u?.48:.72),m=y(p,1);m.position.set(-d/2+(u?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(d/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let o=new U({color:15261903}),l=new U({color:11942954}),c=new R(new ee(2.2,7.6,2.2),o);c.position.set(-7.2,3.8,0),c.castShadow=!0,et(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new R(new ee(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,et(d);let u=vs(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new R(new Lt(15.6,2),new Ft({map:u,side:Yt}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=vu("#e4dccb"),p=new U({map:y.frontMap,emissive:new nt(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new U({map:y.sideMap});t.litMaterials.push(p);let M=new R(new ee(5.2,3.6,4.2),[m,m,o,o,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,et(M);let E=new R(new ee(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,d,f,g,M,E),n.scale.setScalar(a)}else if(i.type==="statue"){let o=new U({color:15986403}),l=new U({color:14275010}),c=new U({color:11813938}),h=new U({color:6063438});t.foliageMaterials.push(h);let d=new R(new ee(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,et(d);let u=new R(new ee(6.1,.38,6.1),h);u.position.y=.22;let f=new R(new ee(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,et(f);let g=new R(new ee(3.6,.45,3.6),o);g.position.y=1.03,g.receiveShadow=!0,et(g);let y=new R(new ee(2.3,3.5,2.3),o);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,et(y);let p=new R(new ee(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,et(p);let m=new R(new ee(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new Ve;M.position.y=5.1;let E=new R(new ye(.95,1.05,.32,12),o);E.position.y=.16;let x=new R(new ye(.58,.86,2.35,10),o);x.position.y=1.48,x.castShadow=!0;let v=new R(new ye(.68,.58,1.55,10),o);v.position.y=3.35,v.scale.set(1.15,1,.72),v.castShadow=!0;let b=new R(new ye(.18,.16,1.55,8),o);b.position.set(-.78,3.15,.05),b.rotation.z=.14,b.castShadow=!0;let _=new R(new ye(.19,.17,1.05,8),o);_.position.set(.84,3.85,.32),_.rotation.z=-.68,_.rotation.x=-.45,_.castShadow=!0;let w=new R(new ye(.16,.13,.95,8),o);w.position.set(1.26,4.48,.62),w.rotation.z=-.32,w.rotation.x=-.35,w.castShadow=!0;let P=new R(new ye(.22,.26,.35,8),o);P.position.y=4.25;let A=new R(new at(.46,12,12),o);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,M.add(E,x,v,b,_,w,P,A),n.add(d,u,f,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let o=new R(new ye(7.2,7.6,.8,24),new U({color:14275266}));o.position.y=.4,o.receiveShadow=!0;let l=new R(new ye(6.2,6.2,.9,24),new U({color:7115611}));l.position.y=.55;let c=new R(new dn(2.6,1),new U({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(o,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let o=new R(new ee(5.2,1.04,5.2),new U({color:15130576}));o.position.y=.52,o.receiveShadow=!0;let l=new R(new ye(.14,.2,13.5,8),new U({color:14278112}));l.position.y=7.2;let c=new R(new Lt(3.2,2),new U({color:14169128,side:Yt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(o,l,c)}else if(i.type==="bulletin"){let o=new U({color:6051663}),l=new R(new ee(.3,3.2,.3),o);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new R(new ee(6.8,2.2,.35),new U({color:3497548}));h.position.y=2.4;let d=new R(new ee(7.6,.45,1.4),new U({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let o=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new U({color:l[o]});if(c.userData.summerColor=l[o],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new R(new ye(.24,.42,4.6,7),new U({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new R(new dn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new R(new dn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new R(new dn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new R(new ye(.38,.56,4.4,6),new U({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new R(new dn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new R(new dn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(a)}return n}function zo(i=!1){let e=new Ve,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new U({color:15781800}),r=new U({color:n}),a=new U({color:2897474}),o=new U({color:2435116}),l=new U({color:2301725});if(i){let E=new U({color:2237994}),x=new U({color:13620954}),v=[],b=q=>{let le=new Ve;le.position.set(0,.46,q);let pe=new R(new Mn(.46,.065,6,14),E);pe.rotation.y=Math.PI/2,pe.castShadow=!0;let xe=new R(new ee(.05,.84,.04),x),Ee=new R(new ee(.05,.04,.84),x);le.add(pe,xe,Ee),e.add(le),v.push(le)};b(.76),b(-.76);let _=new R(new ye(.036,.036,1.05,6),E);_.rotation.x=Math.PI/2,_.position.set(0,.94,.05);let w=new R(new ye(.036,.036,.92,6),E);w.rotation.x=-.82,w.position.set(0,.68,.25);let P=new R(new ye(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let A=new R(new ye(.035,.035,.82,6),E);A.rotation.x=-.26,A.position.set(0,.82,.64);let D=new R(new ee(.24,.09,.34),E);D.position.set(0,1.18,-.38);let L=new R(new ye(.032,.032,.74,8),x);L.rotation.z=Math.PI/2,L.position.set(0,1.24,.56),[-.36,.36].forEach(q=>{let le=new R(new ye(.042,.042,.16,6),E);le.rotation.z=Math.PI/2,le.position.set(q,1.24,.52),e.add(le)}),e.add(_,w,P,A,D,L);let X=new Ve;X.position.set(0,1.16,-.28);let I=q=>{let le=new Ve;le.position.set(q,.06,.06);let pe=new R(new ye(.11,.095,.72,7),a);pe.position.y=-.34,pe.castShadow=!0;let xe=new R(new ee(.16,.1,.28),o);return xe.position.set(0,-.7,.08),le.add(pe,xe),le},F=I(-.2),$=I(.2);X.add(F,$);let H=new Ve;H.rotation.x=.24;let j=new R(new ye(.29,.32,.84,8),r);j.position.y=.44,j.castShadow=!0,H.add(j);let N=q=>{let le=new Ve;le.position.set(q*.34,.74,.04);let pe=new R(new ye(.085,.075,.78,7),r);pe.position.y=-.38,pe.castShadow=!0;let xe=new R(new at(.085,7,7),s);return xe.position.y=-.78,le.add(pe,xe),le.rotation.x=-1.16,le.rotation.z=q*.04,le},V=N(-1),Y=N(1);H.add(V,Y);let J=new R(new at(.28,9,9),s);J.position.set(0,1.08,.02),J.castShadow=!0;let ce=new R(new at(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return ce.position.set(0,1.12,.02),H.add(J,ce),X.add(H),e.add(X),e.userData={isCyclist:!0,wheels:v,legL:F,legR:$,armL:V,armR:Y},e}let c=new Ve;e.add(c);let h=E=>{let x=new Ve;x.position.set(E,.76,0);let v=new R(new ye(.12,.1,.74,7),a);v.position.y=-.37,v.castShadow=!0;let b=new R(new ee(.18,.11,.28),o);return b.position.set(0,-.72,.05),x.add(v,b),x},d=h(-.15),u=h(.15),f=new R(new ye(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=E=>{let x=new Ve;x.position.set(E,1.5,0);let v=new R(new ye(.088,.078,.64,7),r);v.position.y=-.31,v.castShadow=!0;let b=new R(new at(.08,7,7),s);return b.position.y=-.65,x.add(v,b),x},y=g(-.37),p=g(.37),m=new R(new at(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new R(new at(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(d,u,f,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:p},e}function zp(i="red",e=!1){let t=new Ve,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new U({color:15847336}),a=new U({color:n}),o=new U({color:s}),l=new U({color:16052712}),c=E=>{let x=new Ve;x.position.set(E,.62,0);let v=new R(new ye(.115,.105,.28,7),o);v.position.y=-.14;let b=new R(new ye(.088,.078,.3,7),r);b.position.y=-.42,b.castShadow=!0;let _=new R(new ee(.17,.1,.27),l);return _.position.set(0,-.58,.05),x.add(v,b,_),x},h=c(-.14),d=c(.14),u=new R(new ye(.27,.32,.78,8),a);u.position.y=1,u.castShadow=!0;let f=E=>{let x=new Ve;x.position.set(E,1.3,0);let v=new R(new ye(.085,.08,.22,6),a);v.position.y=-.1;let b=new R(new ye(.07,.062,.36,6),r);b.position.y=-.36,b.castShadow=!0;let _=new R(new at(.068,6,6),r);return _.position.y=-.56,x.add(v,b,_),x},g=f(-.34),y=f(.34),p=new R(new Qt(.18,.32,4),new U({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new R(new at(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new R(new at(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new U({color:2301982}));return M.position.y=1.71,t.add(h,d,u,g,y,p,m,M),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Vp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Rt(i);t.colorSpace=pt;let n=new R(new at(.42,12,12),new U({map:t}));return n.castShadow=!0,n}function Wp(i=14240568,e=2765885,t=1.05){let n=new Ve,s=new U({color:e}),r=new U({color:15847336}),a=new U({color:i}),o=new U({color:16052712}),l=m=>{let M=new Ve;M.position.set(m,.64,0);let E=new R(new ye(.115,.105,.28,7),s);E.position.y=-.14;let x=new R(new ye(.088,.08,.32,7),r);x.position.y=-.44,x.castShadow=!0;let v=new R(new ee(.17,.1,.28),o);return v.position.set(0,-.6,.05),M.add(E,x,v),M},c=l(-.14),h=l(.14),d=new R(new ye(.28,.33,.84,8),a);d.position.y=1.04,d.castShadow=!0;let u=m=>{let M=new Ve;M.position.set(m*.35,1.36,.04);let E=new R(new ye(.085,.08,.2,6),a);E.position.y=-.09;let x=new R(new ye(.072,.065,.4,6),r);x.position.y=-.36,x.castShadow=!0;let v=new R(new at(.072,6,6),r);return v.position.y=-.58,M.add(E,x,v),M.rotation.z=-m*.2,M},f=u(-1),g=u(1),y=new R(new at(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new R(new at(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new U({color:2236189}));return p.position.y=1.74,n.add(c,h,d,f,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function Xp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Rt(i);t.colorSpace=pt;let n=new R(new at(.36,10,10),new U({map:t}));return n.castShadow=!0,n}function qp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Ve,s=new Ve;n.add(s);let r=[],a=[],o=Te=>{let Me=document.createElement("canvas");Me.width=512,Me.height=192;let te=Me.getContext("2d"),Ae=document.createElement("canvas");Ae.width=512,Ae.height=192;let we=Ae.getContext("2d");we.fillStyle="#000000",we.fillRect(0,0,512,192),te.fillStyle=t.upper,te.fillRect(0,0,512,98),te.fillStyle=t.lower,te.fillRect(0,98,512,68),te.fillStyle=t.skirt,te.fillRect(0,166,512,26),te.fillStyle=t.stripe,te.fillRect(0,106,512,6),te.fillStyle="rgba(255,255,255,0.45)",te.fillRect(0,115,512,2),te.fillStyle="#faf3e2",te.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',te.textAlign="center",te.textBaseline="middle",te.fillText(t.sideText,512*.5,140);let $e=7,Oe=20,re=10,Se=(512-Oe*2-re*($e-1))/$e;for(let De=0;De<$e;De++){let he=Oe+De*(Se+re);if(Te&&(De===0||De===4)){te.fillStyle=t.upper,te.fillRect(he,18,Se,152),te.fillStyle=t.lower,te.fillRect(he,98,Se,72),te.strokeStyle="#474c52",te.lineWidth=3,te.strokeRect(he+1,19,Se-2,150),te.beginPath(),te.moveTo(he+Se*.5,19),te.lineTo(he+Se*.5,169),te.stroke();for(let ie=0;ie<2;ie++){let W=he+5+ie*(Se*.5-2),Q=Se*.5-8;te.fillStyle="#334857",te.fillRect(W,26,Q,66),te.fillStyle="rgba(210,235,248,0.22)",te.fillRect(W+2,28,Q-4,22),we.fillStyle="#ffd984",we.fillRect(W+1,27,Q-2,64)}}else te.fillStyle="#cfd4d8",te.fillRect(he-2,22,Se+4,68),te.fillStyle="#2d4150",te.fillRect(he+2,26,Se-4,60),te.fillStyle="rgba(218, 238, 250, 0.24)",te.fillRect(he+3,27,Se-6,17),te.fillStyle="#aeb6bc",te.fillRect(he+1,45,Se-2,3),te.fillRect(he+Se*.5-1,47,2,39),we.fillStyle="#ffd67a",we.fillRect(he+3,27,Se-6,58)}[118,394].forEach(De=>{te.fillStyle="#232629",te.beginPath(),te.arc(De,192,34,Math.PI,0),te.fill()});let Ce=new Rt(Me);Ce.colorSpace=pt;let O=new Rt(Ae);return O.colorSpace=pt,{map:Ce,emap:O}},l=()=>{let Te=document.createElement("canvas");Te.width=256,Te.height=48;let Ie=Te.getContext("2d");Ie.fillStyle="#fffaf0",Ie.fillRect(0,0,256,48),Ie.strokeStyle="#3d4248",Ie.lineWidth=5,Ie.strokeRect(2,2,252,44),Ie.fillStyle=t.signTextColor,Ie.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Ie.textAlign="center",Ie.textBaseline="middle",Ie.fillText(t.routeText,128,25);let ae=new Rt(Te);return ae.colorSpace=pt,ae},c=o(!0),h=o(!1),d=new U({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new U({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new U({color:t.upperHex}),g=new U({color:t.lowerHex}),y=new U({color:t.skirtHex}),p=new U({color:14015198}),m=new U({color:3225148}),M=new U({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,x=2.95,v=2.72,b=.65,_=[u,d,f,m,f,f],w=new R(new ee(x,v,E),_);w.position.y=b+v/2,w.castShadow=!0,w.receiveShadow=!0,et(w,2762274,.25),s.add(w);let P=new R(new ee(x+.04,1.25,.14),g);P.position.set(0,b+.72,E/2+.02);let A=new R(new ee(x+.05,.34,.16),y);A.position.set(0,b+.17,E/2+.03);let D=new R(new ee(x+.06,.1,.16),f);D.position.set(0,b+1.22,E/2+.03);let L=P.clone();L.position.z=-E/2-.02;let X=A.clone();X.position.z=-E/2-.03;let I=D.clone();I.position.z=-E/2-.03,s.add(P,A,D,L,X,I);let F=new R(new ee(x-.22,.24,E-.24),f);F.position.y=b+v+.12,F.castShadow=!0,et(F,3880496,.2),s.add(F),[-3.2,0,3.1].forEach(Te=>{let Ie=new R(new ee(1.15,.14,.95),f);Ie.position.set(0,b+v+.3,Te),Ie.rotation.x=-.08,et(Ie,4933184,.22),s.add(Ie)}),[-.64,.64].forEach(Te=>{let Ie=new R(new ee(1.16,.92,.08),M);Ie.position.set(Te,b+1.88,E/2+.04),s.add(Ie);let ae=new R(new ee(.05,.45,.04),m);ae.position.set(Te-.18,b+1.62,E/2+.1),ae.rotation.z=-.45,s.add(ae)});let $=new R(new ee(.12,.96,.1),f);$.position.set(0,b+1.88,E/2+.05),s.add($);let H=new U({map:l(),emissive:16770216,emissiveIntensity:0});r.push(H);let j=new R(new ee(1.9,.34,.12),m);j.position.set(0,b+2.52,E/2+.04);let N=new R(new Lt(1.82,.28),H);N.position.set(0,b+2.52,E/2+.11),s.add(j,N);let V=new R(new ee(1.2,.44,.08),m);V.position.set(0,b+.68,E/2+.08);let Y=new R(new ee(.28,.28,.06),p);Y.rotation.z=Math.PI/4,Y.position.set(0,b+1.05,E/2+.1),s.add(V,Y);let J=new U({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(J);let ce=new U({color:15109416}),q=new Ft({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:Yt});[-1.02,1.02].forEach(Te=>{let Ie=new R(new ye(.22,.22,.1,14),p);Ie.rotation.x=Math.PI/2,Ie.position.set(Te,b+.68,E/2+.08);let ae=new R(new ye(.17,.17,.12,14),J);ae.rotation.x=Math.PI/2,ae.position.set(Te,b+.68,E/2+.09);let Me=new R(new ee(.22,.12,.08),ce);Me.position.set(Te*1.18,b+.94,E/2+.08),s.add(Ie,ae,Me);let te=new R(new Qt(1.75,7.2,12,1,!0),q);te.rotation.x=-Math.PI/2-.08,te.position.set(Te,b+.42,E/2+3.7),te.visible=!1,a.push(te),s.add(te)}),[-1,1].forEach(Te=>{let Ie=new R(new ee(.46,.05,.05),m);Ie.position.set(Te*(x/2+.2),b+2.1,E/2+.12);let ae=new R(new ee(.12,.44,.22),m);ae.position.set(Te*(x/2+.42),b+1.92,E/2+.18),s.add(Ie,ae)}),[-.85,0,.85].forEach(Te=>{let Ie=new R(new ee(.74,.78,.08),M);Ie.position.set(Te,b+1.88,-E/2-.04),s.add(Ie)});let le=new U({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(le),[-1.08,1.08].forEach(Te=>{let Ie=new R(new ee(.32,.2,.1),le);Ie.position.set(Te,b+.74,-E/2-.08),s.add(Ie)});let pe=new R(new ee(x+.18,.26,.26),p);pe.position.set(0,b+.12,E/2+.16);let xe=pe.clone();xe.position.z=-E/2-.16,s.add(pe,xe);let Ee=new U({color:2237736}),He=new U({color:14212310}),Je=[];return[[-x/2+.06,.62,3.35],[x/2-.06,.62,3.35],[-x/2+.06,.62,-3.25],[x/2-.06,.62,-3.25]].forEach(([Te,Ie,ae])=>{let Me=new Ve;Me.position.set(Te,Ie,ae);let te=new R(new ye(.62,.62,.36,16),Ee);te.rotation.z=Math.PI/2,te.castShadow=!0;let Ae=new R(new ye(.34,.34,.4,12),He);Ae.rotation.z=Math.PI/2;let we=new R(new ee(.42,.48,.1),m);Me.add(te,Ae,we),n.add(Me),Je.push(Me)}),n.userData.bodyGroup=s,n.userData.wheels=Je,n.userData.litMaterials=r,n.userData.headlightCones=a,n}function qt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:a=1}=i,o=new Ve,l=new Ve;o.add(l);let c=new U({color:16044715}),h=new U({color:e}),d=new U({color:t}),u=new U({color:2301725}),f=new U({color:16052712}),g=w=>{let P=new Ve;P.position.set(w,.56,0);let A=new R(new ye(.1,.085,.5,7),d);A.position.y=-.25,A.castShadow=!0;let D=new R(new ee(.18,.11,.28),f);return D.position.set(0,-.5,.05),P.add(A,D),P},y=g(-.13),p=g(.13);l.add(y,p);let m=new R(new ye(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let w=new R(new Qt(.36,.34,10),d);w.position.y=.62,w.castShadow=!0,l.add(w)}let M=w=>{let P=new Ve;P.position.set(w,1.12,0);let A=new R(new ye(.08,.075,.22,6),h);A.position.y=-.1;let D=new R(new ye(.068,.062,.34,6),c);return D.position.y=-.34,D.castShadow=!0,P.add(A,D),P},E=M(-.3),x=M(.3);l.add(E,x);let v=new Ve;v.position.set(0,1.44,0);let b=new R(new at(.28,10,10),c);b.castShadow=!0;let _=new R(new at(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(_.position.y=.04,v.add(b,_),n){let w=new U({color:15087922});[-1,1].forEach(P=>{let A=new R(new at(.065,6,6),w);A.position.set(P*.28,.08,-.04);let D=new R(new at(.11,7,7),u);D.position.set(P*.36,.02,-.06),D.scale.set(.85,1.25,.85),v.add(A,D)})}else if(s){let w=new U({color:r}),P=new R(new ye(.26,.29,.14,10),w);P.position.y=.22;let A=new R(new ee(.34,.04,.22),w);A.position.set(0,.17,.24),v.add(P,A)}return l.add(v),o.userData={root:l,legL:y,legR:p,armL:E,armR:x,headGroup:v},o.scale.setScalar(a*1.12),o}function Yp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Ve,a=new Ve;r.add(a);let o=new U({color:15847336}),l=new U({color:e}),c=new U({color:t}),h=new U({color:2367518}),d=v=>{let b=new Ve;b.position.set(v,.78,0);let _=new R(new ye(.13,.11,.78,7),c);return _.position.y=-.39,_.castShadow=!0,b.add(_),b},u=d(-.15),f=d(.15);a.add(u,f);let g=new R(new ye(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=v=>{let b=new Ve;b.position.set(v,1.56,0);let _=new R(new ye(.095,.085,.72,6),l);_.position.y=-.34,_.castShadow=!0;let w=new R(new at(.085,6,6),o);return w.position.y=-.72,b.add(_,w),b},p=y(-.4),m=y(.4);a.add(p,m);let M=new Ve;M.position.set(0,1.94,0);let E=new R(new at(.31,10,10),o);E.castShadow=!0;let x=new R(new at(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(x.position.y=.04,M.add(E,x),n){let v=new R(new at(.13,7,7),h);v.position.set(0,-.02,-.32),M.add(v)}return a.add(M),r.userData={root:a,legL:u,legR:f,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function $p(i="bench"){let e=new Ve,t=new U({color:15716522}),n=i==="bench"?4744314:8080472,s=new U({color:n}),r=new U({color:15525592}),a=new U({color:2896957}),o=new U({color:14212320}),l=new U({color:10910290}),c=new U({color:16184298}),h=new U({color:i==="bench"?15660023:16049103}),d=new U({color:14467194}),u=new Ve;if(u.position.set(0,0,.92),i==="cart"){let Y=new U({color:2500909});[-.56,.56].forEach(ce=>{let q=new R(new Mn(.32,.055,6,14),Y);q.rotation.y=Math.PI/2,q.position.set(ce,.34,0),q.castShadow=!0,u.add(q)});let J=new R(new ye(.04,.04,.48,6),l);J.position.set(0,.24,-.45),u.add(J),[-.36,.36].forEach(ce=>{let q=new R(new ye(.035,.035,.72,6),l);q.rotation.x=Math.PI/2-.28,q.position.set(ce,.78,-.62),u.add(q)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([Y,J])=>{let ce=new R(new ee(.08,.52,.08),l);ce.position.set(Y,.26,J),ce.castShadow=!0,u.add(ce)});let f=.68,g=.52+f/2,y=new R(new ee(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,et(y),u.add(y);let p=vs("冰  棍","#f7f4eb","#c82b22"),m=new Ft({map:p,side:Yt}),M=new R(new Lt(.86,.42),m);M.position.set(0,g,.39);let E=new R(new Lt(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let x=E.clone();x.position.x=.52,x.rotation.y=Math.PI/2,u.add(M,E,x);let v=new R(new ee(1.08,.14,.82),h);v.position.set(0,g+f/2+.06,0),v.castShadow=!0,et(v),u.add(v),e.add(u);let b=new Ve,_=i==="bench";if(_){let Y=new R(new ee(.68,.08,.42),l);Y.position.set(0,.52,-.15);let J=new R(new ee(.08,.52,.36),l);J.position.set(-.24,.26,-.15);let ce=J.clone();ce.position.x=.24,e.add(Y,J,ce),b.position.set(0,-.24,-.15)}else b.position.set(0,0,-.18);[-.14,.14].forEach(Y=>{let J=new R(new ye(.11,.095,.68,7),a);J.position.set(Y,_?.54:.34,_?.18:0),_&&(J.rotation.x=-.65),b.add(J)});let w=new R(new ye(.28,.34,.82,8),s);w.position.y=1.06,w.castShadow=!0;let P=new R(new ee(.46,.62,.08),r);P.position.set(0,.96,.3),b.add(w,P);let A=new Ve;A.position.set(-.36,1.38,0);let D=new R(new ye(.085,.075,.62,6),s);D.position.y=-.3,A.add(D),A.rotation.x=-.35;let L=new Ve;L.position.set(.36,1.38,0);let X=new R(new ye(.085,.075,.62,6),s);X.position.y=-.3,L.add(X);let I=new Ve;I.position.set(0,-.62,.08);let F=new R(new ye(.02,.025,.28,5),l);F.rotation.x=Math.PI/2,F.position.z=.12;let $=new R(new ye(.24,.24,.03,12),d);$.rotation.z=Math.PI/2,$.position.set(0,.04,.32),I.add(F,$),L.add(I),L.rotation.x=-.95,b.add(A,L);let H=new Ve;H.position.set(0,1.72,0);let j=new R(new at(.29,10,10),t);j.castShadow=!0;let N=new R(new at(.305,10,7,0,Math.PI*2,0,Math.PI*.58),o);N.position.y=.04;let V=new R(new at(.13,8,8),o);return V.position.set(0,.02,-.3),H.add(j,N,V),b.add(H),e.add(b),e.userData={armR:L,fanGroup:I,headGroup:H},e.scale.setScalar(1.12),e}function Zp(i=4545134){let e=new Ve,t=new U({color:3093819}),n=new U({color:1974564}),s=new U({color:8019008}),r=new U({color:2040358}),a=new U({color:3093562}),o=new U({color:3882820}),l=new U({color:15716522}),c=new U({color:i}),h=new U({color:2502200}),d=[],u=(I,F,$,H)=>{let j=new Ve;j.position.set(F,$,H);let N=new R(new Mn(I,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let V=new R(new ee(.08,I*1.8,.06),t),Y=new R(new ee(.08,.06,I*1.8),t);j.add(N,V,Y),e.add(j),d.push(j)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new R(new ee(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,et(f);let g=new R(new ee(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new R(new ee(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(f,g,y,p,m);let M=new R(new dn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new R(new dn(.52,0),a);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let I=0;I<2;I++)for(let F=0;F<3;F++){let $=new R(new ye(.14,.14,.18,10),o);$.position.set(-.36+F*.32,.84+I*.19,-.05),$.castShadow=!0,e.add($)}let x=new R(new ye(.03,.03,1.15,6),s);x.position.set(.42,1.48,.62),x.rotation.z=-.38,x.rotation.x=.22;let v=new R(new ee(.32,.04,.36),t);v.position.set(.22,1.06,.78),v.rotation.x=.3,e.add(x,v),[-.5,.5].forEach(I=>{let F=new R(new ye(.038,.038,.92,6),t);F.rotation.x=Math.PI/2-.36,F.position.set(I,.98,-.68),e.add(F)});let b=new Ve;b.position.set(0,0,-1.28);let _=I=>{let F=new Ve;F.position.set(I,.78,0);let $=new R(new ye(.12,.1,.78,7),h);return $.position.y=-.39,$.castShadow=!0,F.add($),F},w=_(-.16),P=_(.16),A=new Ve;A.position.y=.78,A.rotation.x=.24;let D=new R(new ye(.3,.33,.86,8),c);D.position.y=.44,D.castShadow=!0,A.add(D),[-.36,.36].forEach(I=>{let F=new R(new ye(.085,.08,.72,6),c);F.position.set(I,.62,.32),F.rotation.x=-1.25,F.castShadow=!0,A.add(F)});let L=new R(new at(.29,10,10),l);L.position.y=1.08,L.castShadow=!0;let X=new R(new ye(.28,.31,.14,10),new U({color:3884109}));return X.position.y=1.32,A.add(L,X),b.add(w,P,A),e.add(b),e.userData={wheels:d,legL:w,legR:P},e.scale.setScalar(1.12),e}function Jp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:a=!1,scale:o=1}=i,l=new Ve,c=new Ve;l.add(c);let h=new U({color:15781800}),d=new U({color:e}),u=new U({color:t}),f=new U({color:s?13817562:2301725}),g=_=>{let w=new Ve;w.position.set(_,.78,0);let P=new R(new ye(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,w.add(P),w},y=g(-.15),p=g(.15);c.add(y,p);let m=new R(new ye(.3,.34,.86,8),d);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=_=>{let w=new Ve;w.position.set(_,1.54,0);let P=new R(new ye(.09,.08,.68,6),d);return P.position.y=-.33,P.castShadow=!0,w.add(P),w},E=M(-.38),x=M(.38);if(c.add(E,x),r){let _=new Ve;_.position.set(.06,-.72,.08);let w=new R(new ye(.22,.16,.28,8),new U({color:13209419})),P=new R(new dn(.17,0),new U({color:5672268}));P.position.y=.16,_.add(w,P),x.add(_)}if(a){let _=new R(new ee(.36,.42,.18),new U({color:6124114}));_.position.set(0,1.22,-.34),c.add(_)}let v=new R(new at(.3,10,10),h);v.position.y=1.92,v.castShadow=!0;let b=new R(new at(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(b.position.y=1.96,c.add(v,b),n){let _=new R(new at(.12,7,7),f);_.position.set(0,1.9,-.3),c.add(_)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:x},l.scale.setScalar(o*1.08),l}function Tu(i="admin"){let e=bs[i]||bs.admin,t=new Ve,n=new Ve;t.add(n);let s=new U({color:16044974}),r=new U({color:e.jacket}),a=new U({color:16447471}),o=new U({color:e.pants}),l=new U({color:15920870}),c=new U({color:2235674}),h=new U({color:e.hat}),d=new U({color:e.hatBand}),u=new U({color:9394996}),f=new R(new fo(.68,.92,24),new Ft({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:Yt,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.14,t.add(f);let g=F=>{let $=new Ve;$.position.set(F,.8,0);let H=new R(new ye(.125,.105,.72,8),o);H.position.y=-.36,H.castShadow=!0;let j=new R(new ee(.22,.14,.34),l);return j.position.set(0,-.73,.06),j.castShadow=!0,$.add(H,j),$},y=g(-.155),p=g(.155);n.add(y,p);let m=new R(new ye(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new R(new ye(.22,.25,.12,8),a);M.position.y=1.7;let E=new R(new ee(.05,.78,.04),a);E.position.set(0,1.24,.34),n.add(m,M,E);let x=new R(new ee(.16,.34,.34),u);x.position.set(-.37,.96,-.02),x.castShadow=!0;let v=new R(new ee(.07,.96,.44),u);v.position.set(-.04,1.32,0),v.rotation.z=.56,n.add(x,v);let b=F=>{let $=new Ve;$.position.set(F,1.56,0);let H=new R(new ye(.095,.082,.6,7),r);H.position.y=-.3,H.castShadow=!0;let j=new R(new at(.09,7,7),s);return j.position.y=-.63,$.add(H,j),$},_=b(-.4),w=b(.4);n.add(_,w);let P=new Ve;P.position.set(0,1.96,0);let A=new R(new at(.31,12,12),s);A.castShadow=!0;let D=new R(new at(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);D.position.y=.03;let L=new R(new ye(.52,.54,.06,14),h);L.position.y=.22,L.castShadow=!0;let X=new R(new ye(.28,.33,.24,12),h);X.position.y=.35,X.castShadow=!0;let I=new R(new ye(.335,.338,.07,12),d);return I.position.y=.27,P.add(A,D,L,X,I),n.add(P),t.userData={root:n,legL:y,legR:p,armL:_,armR:w,headGroup:P,ring:f},t.scale.setScalar(1.28),t}function Kp(i,e,t){let n=new Ve,{x:s,z:r}=We(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let o=new R(new ye(.28,.42,3.8,7),new U({color:8086347}));o.position.y=1.9,o.castShadow=!0;let l=new U({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new R(new Qt(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new R(new Qt(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(o,c,h)}else if(a==="ugc_lawn"){let o=new R(new ee(8.4,.24,5.6),new U({color:12958632}));o.position.y=.12,o.receiveShadow=!0;let l=new U({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new R(new ee(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(o,c);let h=new U({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([d,u])=>{let f=new R(new dn(.62,0),h);f.position.set(d,.56,u),f.castShadow=!0,n.add(f)})}else if(a==="ugc_trashbin"){let o=new R(new ee(1.4,.22,.8),new U({color:12038048}));o.position.y=.11;let l=new U({color:3043158}),c=new R(new ee(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new R(new ee(.54,1.12,.52),new U({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let d=new R(new ee(1.36,.14,.66),new U({color:4674650}));d.position.y=1.56,d.castShadow=!0,[-.58,.58].forEach(u=>{let f=new R(new ee(.08,1.4,.08),new U({color:3818311}));f.position.set(u,.88,0),n.add(f)}),n.add(o,c,h,d)}else if(a==="ugc_bench"){let o=new U({color:10771e3}),l=new U({color:3028283}),c=new R(new ee(2.8,.14,.72),o);c.position.set(0,.68,.04),c.castShadow=!0;let h=new R(new ee(2.8,.56,.12),o);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(d=>{let u=new R(new ee(.12,.68,.12),l);u.position.set(d,.34,.28);let f=new R(new ee(.12,1.16,.12),l);f.position.set(d,.58,-.26),n.add(u,f)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let o=new R(new ye(1.9,2,.56,10),new U({color:11030331}));o.position.y=.28,o.castShadow=!0;let l=new R(new ye(1.64,1.64,.14,10),new U({color:6048314}));l.position.y=.52;let c=new U({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new R(new at(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(o,l,h);let d=[15227471,16041038,15237032,16751426];for(let u=0;u<8;u++){let f=u/8*Math.PI*2,g=u%2===0?.92:.45,y=new R(new at(.22,6,6),new U({color:d[u%d.length]}));y.position.set(Math.cos(f)*g,.98+u%2*.22,Math.sin(f)*g),n.add(y)}}else if(a==="ugc_stonetable"){let o=new U({color:14209733}),l=new U({color:12169892}),c=new R(new ye(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new R(new ye(1.18,1.18,.18,14),o);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let d=0;d<4;d++){let u=d/4*Math.PI*2+Math.PI/4,f=new R(new ye(.36,.34,.56,10),o);f.position.set(Math.cos(u)*1.62,.28,Math.sin(u)*1.62),f.castShadow=!0,n.add(f)}}else if(a==="ugc_lamp"){let o=new U({color:4542550}),l=new R(new ye(.08,.13,6.2,8),o);l.position.y=3.1,l.castShadow=!0;let c=new R(new ee(1.2,.09,.09),o);c.position.set(.55,6.05,0);let h=new U({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let d=new R(new at(.26,8,8),h);d.position.set(1.08,5.88,0);let u=new R(new Qt(2.6,5.8,12,1,!0),new Ft({color:16769689,transparent:!0,opacity:.16,side:Yt,depthWrite:!1}));u.position.set(1.08,2.95,0),u.visible=!1,t&&t.lampCones&&t.lampCones.push(u),n.add(l,c,d,u)}else if(a==="ugc_bike"){let o=new U({color:1974822}),l=new U({color:13620956}),c=y=>{let p=new Ve;p.position.set(0,.44,y);let m=new R(new Mn(.4,.055,6,14),o);m.rotation.y=Math.PI/2;let M=new R(new Mn(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new R(new ye(.032,.032,1.18,6),o);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let d=new R(new ye(.03,.03,.84,6),o);d.position.set(0,.72,-.32);let u=new R(new ee(.24,.09,.34),new U({color:6044452}));u.position.set(0,1.15,-.34);let f=new R(new ye(.03,.03,.96,6),l);f.position.set(0,.84,.62),f.rotation.x=-.22;let g=new R(new ye(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,d,u,f,g),n.scale.setScalar(1.22)}return n}function jp(i,e){let t=new Ve,{x:n,z:s}=We(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new R(new ye(.09,.11,2.2,6),new U({color:13191477}));a.position.y=1.1;let o=new R(new at(.26,10,10),new U({color:16041038}));return o.position.y=2.25,t.add(a,o),t}var vM,bM,wM,SM,TM,bs,Ru=ki(()=>{ko();bu();vM=new ps({color:3551274,transparent:!0,opacity:.34}),bM=new U({color:11955284}),wM=new U({color:13616822}),SM=new U({color:3826768}),TM=new U({color:14274750});bs={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function vr(i){return RM.get(i)||Cu[0]}function ws(i){return AM.get(i)||Pu[0]}function fi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function fc(){try{let i=localStorage.getItem(Au),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function Qp(i,e){if(!i||!e)return;let t=fc();t[i]=e;try{localStorage.setItem(Au,JSON.stringify(t))}catch{}}function CM(i){let e=fc();delete e[i];try{localStorage.setItem(Au,JSON.stringify(e))}catch{}}function em(i){return fc()[i]||""}function tm({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),o=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),d=document.getElementById("ugcAvatarGrid"),u=document.getElementById("ugcHomeName"),f=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),x=document.getElementById("ugcPropRot"),v=document.getElementById("ugcPropPickTip"),b=document.getElementById("ugcPropEditRow"),_=document.getElementById("btnSavePropEdit"),w=document.getElementById("btnCancelPropEdit"),P=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),D=document.getElementById("ugcMyList"),L=document.getElementById("ugcDetailCard"),X=document.getElementById("closeUgcDetailBtn"),I=document.getElementById("ugcDetailAvatar"),F=document.getElementById("ugcDetailTitle"),$=document.getElementById("ugcDetailSub"),H=document.getElementById("ugcDetailBody"),j=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),V=document.getElementById("btnUgcDetailEdit"),Y=document.getElementById("btnUgcDetailDelete"),J="home",ce="boy",q="ugc_poplar",le=null,pe=null,xe=null,Ee=null,He=null,Je=!1,Ue=!1,Te={homes:[],props:[],roamers:[]};function Ie(B="",T={}){let S={...T},k=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(k&&(S.Authorization=`Bearer ${k}`),B){let ne=em(B);ne&&(S["X-Owner-Token"]=ne)}return S}function ae(B){return!!(em(B)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function Me(){d&&(d.innerHTML=Cu.map(B=>`
      <button type="button" class="avatar-chip ${B.key===ce?"active":""}" data-avatar="${B.key}" title="${B.label}">
        <span class="av-ico" style="background:${B.bg}">${B.emoji}</span>
        <span class="av-lbl">${B.label}</span>
      </button>
    `).join(""))}function te(){m&&(m.innerHTML=Pu.map(B=>`
      <button type="button" class="ugc-prop-chip ${B.type===q?"active":""}" data-proptype="${B.type}" title="${B.desc}">
        <span class="up-ico">${B.icon}</span>
        <span class="up-lbl">${B.label}</span>
      </button>
    `).join(""))}function Ae(){if(!P||!D)return;let B=fc(),T=(Te.homes||[]).filter(K=>!K.hidden&&B[K.id]),S=(Te.props||[]).filter(K=>!K.hidden&&B[K.id]),k=T.length+S.length;if(k===0){P.style.display="none";return}P.style.display="block",A&&(A.textContent=`${k} 项`);let ne=[];T.forEach(K=>{let _e=vr(K.avatar),ve=K.address?`${K.name} · ${K.address}`:K.name;ne.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${_e.bg}">${_e.emoji}</span>
            <span class="ugc-my-name" title="${fi(ve)}">${fi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${fi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${fi(K.id)}">删除</button>
          </div>
        </div>
      `)}),S.forEach(K=>{let _e=ws(K.propType),ve=K.note?`${_e.label}（${K.note}）`:_e.label;ne.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${_e.icon}</span>
            <span class="ugc-my-name" title="${fi(ve)}">${fi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${K.u},${K.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${fi(K.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${fi(K.id)}">删除</button>
          </div>
        </div>
      `)}),D.innerHTML=ne.join("")}function we(){xe=null,Ee=null,le=null,pe=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),b&&(b.style.display="none"),Oe()}function $e(B){J=B,o.forEach(T=>T.classList.toggle("active",T.dataset.ugcTab===B)),l&&(l.style.display=B==="home"?"block":"none"),c&&(c.style.display=B==="prop"?"block":"none"),Oe()}function Oe(){if(h)if(xe){let B=le&&le.buildingName?`（${le.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${B}：可改头像/文字，也可双击地图换位置，改完点「保存修改」`}else if(le){let B=le.buildingName?`（${le.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${B}，填写下方信息后点「挂上我家门牌」（也可重新双击地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里双击你家所在的房子或院子位置";if(v){let B=ws(q);Ee?v.textContent=`✏️ 正在修改「${B.icon} ${B.label}」：可换物件样式/改角度/改备注，双击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:v.textContent=`👆 当前已选「${B.icon} ${B.label}」，双击 3D 大院里的任意地面即可种下/摆放！`}}async function re(B=!0){try{let T=await fetch("/api/ugc",{headers:Ie(),cache:"no-store"}),S=await T.json();if(!T.ok||!S.ok)throw new Error(S.error||"加载失败");return Te={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]},Ae(),e&&e(Te),Te}catch(T){return!B&&i&&i(`加载玩家标注失败：${T.message}`),Te}}function Se(B){B&&(Q(),n&&!Je&&n(),Ee=null,b&&(b.style.display="none"),xe=B.id,ce=B.avatar||"boy",le={u:B.u,v:B.v,y:B.y||4.2,buildingName:B.buildingName||""},u&&(u.value=B.name||""),f&&(f.value=B.address||""),g&&(g.value=B.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),Me(),$e("home"),u&&u.focus())}function Ce(B){B&&(Q(),n&&!Je&&n(),xe=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),Ee=B.id,q=B.propType||"ugc_poplar",pe={u:B.u,v:B.v},M&&(M.value=B.author||""),E&&(E.value=B.note||""),x&&(x.value=String(Math.round((B.rot||0)*180/Math.PI))),b&&(b.style.display="flex"),te(),$e("prop"))}async function O(){if(Ue)return;if(!le){i("请先在 3D 大院画面里点一下你家所在的位置");return}let B=u.value.trim(),T=f.value.trim(),S=g.value.trim();if(!B){i("请填写你的称呼或家庭名称"),u.focus();return}Ue=!0,y.disabled=!0,y.textContent=xe?"保存中…":"提交中…";try{let k={name:B,address:T,story:S,avatar:ce,u:le.u,v:le.v,y:le.y,buildingName:le.buildingName||""};if(xe){let ne=await fetch(`/api/ugc/home/${encodeURIComponent(xe)}`,{method:"PUT",headers:Ie(xe,{"Content-Type":"application/json"}),body:JSON.stringify(k)}),K=await ne.json();if(!ne.ok||!K.ok)throw new Error(K.error||"修改失败");let _e=Te.homes.findIndex(ve=>ve.id===xe);_e>=0&&(Te.homes[_e]=K.item),u.value="",f.value="",g.value="",we(),Ae(),e&&e(Te),i(`✅ 已更新「${K.item.name}」的家庭门牌！`)}else{let ne=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(k)}),K=await ne.json();if(!ne.ok||!K.ok)throw new Error(K.error||"保存失败");K.editToken&&Qp(K.item.id,K.editToken),Te.homes.unshift(K.item),le=null,u.value="",f.value="",g.value="",Oe(),Ae(),e&&e(Te),i(`🏡 已挂上「${K.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(k){i(`操作失败：${k.message}`)}finally{Ue=!1,y.disabled=!1,y.textContent=xe?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function De(){if(Ue||!Ee)return;let B=ws(q),T=M?M.value.trim():"",S=E?E.value.trim():"",k=(Number(x?x.value:0)||0)*Math.PI/180;Ue=!0,_&&(_.disabled=!0,_.textContent="保存中…");try{let ne={propType:q,author:T||"热心老街坊",note:S,rot:k};pe&&(ne.u=pe.u,ne.v=pe.v);let K=await fetch(`/api/ugc/prop/${encodeURIComponent(Ee)}`,{method:"PUT",headers:Ie(Ee,{"Content-Type":"application/json"}),body:JSON.stringify(ne)}),_e=await K.json();if(!K.ok||!_e.ok)throw new Error(_e.error||"修改失败");let ve=Te.props.findIndex(de=>de.id===Ee);ve>=0&&(Te.props[ve]=_e.item),we(),Ae(),e&&e(Te),i(`✅ 已更新「${B.icon} ${B.label}」！`)}catch(ne){i(`修改失败：${ne.message}`)}finally{Ue=!1,_&&(_.disabled=!1,_.textContent="💾 保存物件修改")}}async function he(B,T){if(Ue)return!1;let S=ws(q),k=M?M.value.trim():"",ne=E?E.value.trim():"",K=(Number(x?x.value:0)||0)*Math.PI/180;Ue=!0;try{let _e=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:q,author:k||"热心老街坊",note:ne,u:B,v:T,rot:K})}),ve=await _e.json();if(!_e.ok||!ve.ok)throw new Error(ve.error||"摆放失败");return ve.editToken&&Qp(ve.item.id,ve.editToken),Te.props.unshift(ve.item),Ae(),e&&e(Te),i(`已添置「${S.icon} ${S.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(_e){return i(`添置失败：${_e.message}`),!1}finally{Ue=!1}}async function Re(B,T){if(window.confirm("确认删除你添加的这一项吗？"))try{let S=await fetch(`/api/ugc/${B}/${encodeURIComponent(T)}`,{method:"DELETE",headers:Ie(T)}),k=await S.json();if(!S.ok||!k.ok)throw new Error(k.error||"删除失败");CM(T),B==="home"?(Te.homes=Te.homes.filter(ne=>ne.id!==T),xe===T&&we()):(Te.props=Te.props.filter(ne=>ne.id!==T),Ee===T&&we()),He&&He.item&&He.item.id===T&&Q(),Ae(),e&&e(Te),i("已删除你添加的内容")}catch(S){i(`删除失败：${S.message}`)}}function ie(B){if(!L||!B)return;He={kind:"home",item:B};let T=vr(B.avatar);I.textContent=T.emoji,I.style.background=T.bg,F.textContent=B.name,$.textContent=[B.address,B.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",H.innerHTML=B.story?fi(B.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',j.textContent=B.updatedAt?`标注于 ${B.createdAt||""} · 更新于 ${B.updatedAt}`:`标注于 ${B.createdAt||"老厂记忆"}`,N&&(N.style.display=ae(B.id)?"flex":"none"),L.classList.add("open")}function W(B){if(!L||!B)return;He={kind:"prop",item:B};let T=ws(B.propType);I.textContent=T.icon,I.style.background="#e8f5ee",F.textContent=T.label,$.textContent=`由「${B.author||"热心老街坊"}」添置`,H.innerHTML=B.note?fi(B.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${T.desc}，让老厂大院更有烟火气。</span>`,j.textContent=B.updatedAt?`添置于 ${B.createdAt||""} · 更新于 ${B.updatedAt}`:`添置于 ${B.createdAt||"老厂记忆"}`,N&&(N.style.display=ae(B.id)?"flex":"none"),L.classList.add("open")}function Q(){He=null,L&&L.classList.remove("open")}return o.forEach(B=>{B.onclick=()=>$e(B.dataset.ugcTab)}),d&&d.addEventListener("click",B=>{let T=B.target.closest("[data-avatar]");T&&(ce=T.getAttribute("data-avatar"),Me())}),m&&m.addEventListener("click",B=>{let T=B.target.closest("[data-proptype]");T&&(q=T.getAttribute("data-proptype"),te(),Oe())}),y&&(y.onclick=O),p&&(p.onclick=()=>{u.value="",f.value="",g.value="",we()}),_&&(_.onclick=De),w&&(w.onclick=()=>we()),a&&(a.onclick=()=>{t&&t()}),X&&(X.onclick=Q),V&&(V.onclick=()=>{He&&(He.kind==="home"?Se(He.item):Ce(He.item))}),Y&&(Y.onclick=()=>{He&&Re(He.kind,He.item.id)}),D&&D.addEventListener("click",B=>{let T=B.target.closest("[data-my-loc]");if(T&&s){let[ne,K]=T.getAttribute("data-my-loc").split(",").map(Number);s(ne,K);return}let S=B.target.closest("[data-my-edit]");if(S){let[ne,K]=S.getAttribute("data-my-edit").split(":"),ve=(ne==="home"?Te.homes:Te.props).find(de=>de.id===K);ve&&(ne==="home"?Se(ve):Ce(ve));return}let k=B.target.closest("[data-my-del]");if(k){let[ne,K]=k.getAttribute("data-my-del").split(":");Re(ne,K)}}),Me(),te(),$e("home"),{show(B){Je=!!B,r&&r.classList.toggle("open",Je),Je?Ae():we(),Oe()},isOpen:()=>Je,getActiveTab:()=>J,getState:()=>Te,reload:re,openHomeDetail:ie,openPropDetail:W,closeDetail:Q,handleMapPick({u:B,v:T,y:S,buildingName:k}){return Je?J==="home"?(le={u:B,v:T,y:S||4.2,buildingName:k||""},Oe(),i(xe?"已更新门牌新位置，点击「保存我家修改」生效":k?`已选中「${k}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),u&&u.focus(),!0):J==="prop"?Ee?(pe={u:B,v:T},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(he(B,T),!0):!1:!1}}}var Au,Cu,Pu,RM,AM,Iu=ki(()=>{Au="hhht_my_ugc_tokens_v1",Cu=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Pu=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],RM=new Map(Cu.map(i=>[i.key,i])),AM=new Map(Pu.map(i=>[i.type,i]))});function bt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function mc(i){return bt(i).replace(/\r?\n/g,"<br>")}function nm({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:r,onRenameBuildingPin:a,onAdminAuthChanged:o}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),d=document.getElementById("guestbookOverlay"),u=document.getElementById("closeGuestbookBtn"),f=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),M=document.getElementById("btnAdminLoginSubmit"),E=document.getElementById("btnAdminLoginCancel"),x=document.getElementById("gbAdminTabs"),v=document.querySelectorAll(".gb-admin-tab"),b=document.getElementById("gbMessagesView"),_=document.getElementById("gbAdminHomesView"),w=document.getElementById("gbAdminPropsView"),P=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),D=document.getElementById("gbAdminHomesList"),L=document.getElementById("gbAdminPropsList"),X=document.getElementById("gbAdminRoamersList"),I=document.getElementById("gbAdminPinsList"),F=document.getElementById("gbAdminPinSearch"),$=document.getElementById("gbForm"),H=document.getElementById("gbName"),j=document.getElementById("gbContent"),N=document.getElementById("gbSubmitBtn"),V=document.getElementById("gbList"),Y=document.getElementById("gbListCount"),J=sessionStorage.getItem(pc)||"",ce=!1,q="messages",le=null,pe=[],xe={homes:[],props:[],roamers:[]},Ee=null,He=!1;function Je(W={}){let Q={...W};return J&&(Q.Authorization=`Bearer ${J}`),Q}function Ue(W){q=W,v.forEach(Q=>Q.classList.toggle("active",Q.dataset.adminTab===W)),b&&(b.style.display=W==="messages"?"flex":"none"),_&&(_.style.display=W==="homes"?"flex":"none"),A&&(A.style.display=W==="pins"?"flex":"none"),w&&(w.style.display=W==="props"?"flex":"none"),P&&(P.style.display=W==="roamers"?"flex":"none"),W==="pins"&&te()}function Te(){f&&(f.style.display=ce?"none":"inline-flex"),g&&(g.style.display=ce?"inline-flex":"none"),ce&&p&&(p.style.display="none"),x&&(x.style.display=ce?"flex":"none"),c&&(c.classList.toggle("is-admin",ce),c.innerHTML=ce?"🛡️<span>管理</span>":"🔑<span>管理</span>",c.title=ce?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),ce||Ue("messages"),o&&o(ce)}function Ie(){let W=pe.filter(K=>!K.hidden).length;if(h&&(h.textContent=W>99?"99+":String(W),h.style.display=W>0?"inline-flex":"none"),Y){let K=pe.filter(_e=>_e.hidden).length;Y.textContent=ce&&K>0?`共 ${pe.length} 条（含 ${K} 条已屏蔽）`:`共 ${pe.length} 条留言`}let Q=document.querySelector('[data-admin-tab="messages"]'),B=document.querySelector('[data-admin-tab="homes"]'),T=document.querySelector('[data-admin-tab="pins"]'),S=document.querySelector('[data-admin-tab="props"]'),k=document.querySelector('[data-admin-tab="roamers"]'),ne=n?n().filter(K=>K.visible).length:0;Q&&(Q.textContent=`💬 留言 (${pe.length})`),B&&(B.textContent=`🏡 家庭标签 (${xe.homes.length})`),T&&(T.textContent=`🏷️ 建筑标签 (${ne})`),S&&(S.textContent=`🌱 玩家物件 (${xe.props.length})`),k&&(k.textContent=`🚶 溜达小人 (${xe.roamers.length})`)}function ae(){if(Ie(),!!V){if(pe.length===0){V.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}V.innerHTML=pe.map(W=>{let Q=ce&&W.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",B=ce?`
          <button type="button" class="gb-hide-btn ${W.hidden?"is-restore":""}" data-hide-msg="${bt(W.id)}">
            ${W.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${bt(W.id)}">删除</button>
        `:"",T="";W.adminReply?T=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${bt(W.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${mc(W.adminReply)}</div>
          </div>
        `:ce||(T='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let S="";return ce&&(Ee===W.id?S=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${bt(W.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${bt(W.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${bt(W.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:S=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${bt(W.id)}">
                ${W.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${W.hidden?"is-hidden":""}" data-id="${bt(W.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${bt((W.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${bt(W.name)}</strong>
              ${Q}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${bt(W.createdAt||"")}</span>
              ${B}
            </div>
          </div>
          <div class="gb-item-content">${mc(W.content)}</div>
          ${T}
          ${S}
        </article>
      `}).join("")}}function Me(){Ie(),D&&(xe.homes.length?D.innerHTML=xe.homes.map(W=>{let Q=vr(W.avatar),B=W.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${W.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${Q.bg}">${Q.emoji}</span>
                  <strong class="gb-author-name">${bt(W.name)}</strong>
                  ${W.address?`<span class="gb-contact-chip">${bt(W.address)}</span>`:""}
                  ${B}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(W.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${W.u}" data-locate-v="${W.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${W.hidden?"is-restore":""}" data-ugc-hide="home:${bt(W.id)}">${W.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${bt(W.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${W.story?mc(W.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):D.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),L&&(xe.props.length?L.innerHTML=xe.props.map(W=>{let Q=ws(W.propType),B=W.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${W.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${Q.icon}</span>
                  <strong class="gb-author-name">${Q.label}</strong>
                  <span class="gb-contact-chip">by ${bt(W.author||"热心老街坊")}</span>
                  ${B}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(W.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${W.u}" data-locate-v="${W.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${W.hidden?"is-restore":""}" data-ugc-hide="prop:${bt(W.id)}">${W.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${bt(W.id)}">删除</button>
                </div>
              </div>
              ${W.note?`<div class="gb-item-content">${mc(W.note)}</div>`:""}
            </article>
          `}).join(""):L.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),X&&(xe.roamers.length?X.innerHTML=xe.roamers.map(W=>{let Q=bs[W.style]||bs.blue,B=W.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${W.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${Q.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${bt(W.name)}</strong>
                  <span class="gb-contact-chip">${bt(Q.label)}</span>
                  ${B}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(W.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${W.hidden?"is-restore":""}" data-ugc-hide="roamer:${bt(W.id)}">${W.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${bt(W.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):X.innerHTML='<div class="gb-empty">目前仅有常驻「小强」在院里溜达，还没有其他老街坊派出小人。</div>'),te()}function te(){if(!I||!n)return;let W=(F?F.value:"").trim().toLowerCase(),Q=n(),B=W?Q.filter(T=>(T.label||"").toLowerCase().includes(W)||(T.name||"").toLowerCase().includes(W)||(T.zone||"").toLowerCase().includes(W)):Q;if(!B.length){I.innerHTML=`<div class="gb-empty">${W?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}I.innerHTML=B.map(T=>{let S=T.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
        <article class="gb-item ${T.visible?"":"is-hidden"}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${T.visible?"#fdebe7":"#e6dfd1"};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${bt(T.label||T.name)}</strong>
              ${T.zone?`<span class="gb-contact-chip">${bt(T.zone)}</span>`:""}
              ${S}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${T.u}" data-locate-v="${T.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${bt(T.id)}" data-pin-cur="${bt(T.label||T.name)}">改名</button>
              ${T.visible?`<button type="button" class="gb-del-btn" data-pin-del="${bt(T.id)}">删除标签</button>`:`<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${bt(T.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function Ae(W=!1){try{let[Q,B]=await Promise.all([fetch("/api/guestbook",{headers:Je(),cache:"no-store"}),fetch("/api/ugc",{headers:Je(),cache:"no-store"})]),T=await Q.json();if(!Q.ok||!T.ok)throw new Error(T.error||"加载失败");if(ce=!!T.isAdmin,!ce&&J&&(J="",sessionStorage.removeItem(pc)),pe=Array.isArray(T.messages)?T.messages:[],B.ok){let S=await B.json();S&&S.ok&&(xe={homes:Array.isArray(S.homes)?S.homes:[],props:Array.isArray(S.props)?S.props:[],roamers:Array.isArray(S.roamers)?S.roamers:[]})}Te(),ae(),ce&&Me()}catch(Q){!W&&i&&i(`留言板加载失败：${Q.message}`)}}async function we(W){if(W.preventDefault(),He)return;let Q=H.value.trim(),B=j.value.trim();if(!Q){i("请填写你的名字或称呼"),H.focus();return}if(B.length<2){i("请至少写 2 个字"),j.focus();return}He=!0,N.disabled=!0,N.textContent="提交中…";try{let T=await fetch("/api/guestbook",{method:"POST",headers:Je({"Content-Type":"application/json"}),body:JSON.stringify({name:Q,content:B})}),S=await T.json();if(!T.ok||!S.ok)throw new Error(S.error||"提交失败");pe.unshift(S.message),H.value="",j.value="",ae(),i("留言成功！管理员看到后会为您回复")}catch(T){i(`提交失败：${T.message}`)}finally{He=!1,N.disabled=!1,N.textContent="📮 发留言"}}async function $e(){let W=m.value.trim();if(!W){i("请输入管理员口令"),m.focus();return}M.disabled=!0;try{let Q=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:W})}),B=await Q.json();if(!Q.ok||!B.ok)throw new Error(B.error||"口令错误");J=B.token,sessionStorage.setItem(pc,J),m.value="",await Ae(!0),e&&e(),le?(Ue(le),le=null):Ue("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(Q){i(Q.message||"口令验证失败"),m.select()}finally{M.disabled=!1}}async function Oe(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:Je()})}catch{}J="",ce=!1,Ee=null,sessionStorage.removeItem(pc),await Ae(!0),e&&e(),i("已退出管理员模式")}async function re(W,Q){let B=String(Q||"").trim();if(!B){i("请输入回复内容");return}try{let T=await fetch(`/api/guestbook/${encodeURIComponent(W)}/reply`,{method:"POST",headers:Je({"Content-Type":"application/json"}),body:JSON.stringify({reply:B})}),S=await T.json();if(!T.ok||!S.ok)throw new Error(S.error||"回复失败");let k=pe.findIndex(ne=>ne.id===W);k>=0&&(pe[k]=S.message),Ee=null,ae(),i("管理员回复已发布")}catch(T){i(`回复失败：${T.message}`)}}async function Se(W){try{let Q=await fetch(`/api/guestbook/${encodeURIComponent(W)}/hide`,{method:"POST",headers:Je({"Content-Type":"application/json"}),body:JSON.stringify({})}),B=await Q.json();if(!Q.ok||!B.ok)throw new Error(B.error||"操作失败");let T=pe.findIndex(S=>S.id===W);T>=0&&(pe[T]=B.message),ae(),i(B.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(Q){i(`操作失败：${Q.message}`)}}async function Ce(W){if(window.confirm("确认彻底删除这条留言吗？"))try{let Q=await fetch(`/api/guestbook/${encodeURIComponent(W)}`,{method:"DELETE",headers:Je()}),B=await Q.json();if(!Q.ok||!B.ok)throw new Error(B.error||"删除失败");pe=pe.filter(T=>T.id!==W),ae(),i("已彻底删除该留言")}catch(Q){i(`删除失败：${Q.message}`)}}async function O(W,Q){try{let B=await fetch(`/api/ugc/${W}/${encodeURIComponent(Q)}/hide`,{method:"POST",headers:Je({"Content-Type":"application/json"}),body:JSON.stringify({})}),T=await B.json();if(!B.ok||!T.ok)throw new Error(T.error||"操作失败");let S=W==="home"?xe.homes:W==="prop"?xe.props:xe.roamers,k=S.findIndex(ne=>ne.id===Q);k>=0&&(S[k]=T.item),Me(),e&&e(),i(T.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(B){i(`操作失败：${B.message}`)}}async function De(W,Q){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let B=await fetch(`/api/ugc/${W}/${encodeURIComponent(Q)}`,{method:"DELETE",headers:Je()}),T=await B.json();if(!B.ok||!T.ok)throw new Error(T.error||"删除失败");W==="home"?xe.homes=xe.homes.filter(S=>S.id!==Q):W==="prop"?xe.props=xe.props.filter(S=>S.id!==Q):xe.roamers=xe.roamers.filter(S=>S.id!==Q),Me(),e&&e(),i("已彻底删除")}catch(B){i(`删除失败：${B.message}`)}}function he(W=null){d&&(d.classList.add("open"),Ae(!1).then(()=>{ce&&W&&Ue(W)}))}function Re(W="homes"){d&&(d.classList.add("open"),le=W,Ae(!1).then(()=>{ce?(Ue(W),le=null):p&&(p.style.display="flex",m&&m.focus())}))}function ie(){d&&(d.classList.remove("open"),Ee=null,le=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>he("messages")),c&&(c.onclick=()=>Re("homes")),F&&F.addEventListener("input",te),u&&(u.onclick=ie),d&&d.addEventListener("click",W=>{W.target===d&&ie()}),window.addEventListener("keydown",W=>{W.key==="Escape"&&d&&d.classList.contains("open")&&ie()}),$&&$.addEventListener("submit",we),v.forEach(W=>{W.onclick=()=>Ue(W.dataset.adminTab)}),f&&p&&(f.onclick=()=>{let W=p.style.display==="flex";p.style.display=W?"none":"flex",!W&&m&&m.focus()}),E&&p&&(E.onclick=()=>{p.style.display="none"}),M&&(M.onclick=$e),m&&m.addEventListener("keydown",W=>{W.key==="Enter"&&(W.preventDefault(),$e())}),y&&(y.onclick=Oe),V&&V.addEventListener("click",W=>{let Q=W.target.closest("[data-open-reply]");if(Q&&ce){Ee=Q.getAttribute("data-open-reply"),ae();let k=V.querySelector(`[data-reply-input="${CSS.escape(Ee)}"]`);k&&k.focus();return}if(W.target.closest("[data-reply-cancel]")){Ee=null,ae();return}let B=W.target.closest("[data-reply-save]");if(B&&ce){let k=B.getAttribute("data-reply-save"),ne=V.querySelector(`[data-reply-input="${CSS.escape(k)}"]`);re(k,ne?ne.value:"");return}let T=W.target.closest("[data-hide-msg]");if(T&&ce){Se(T.getAttribute("data-hide-msg"));return}let S=W.target.closest("[data-del-id]");S&&ce&&Ce(S.getAttribute("data-del-id"))}),[D,L,X,I].forEach(W=>{W&&W.addEventListener("click",async Q=>{let B=Q.target.closest("[data-locate-u]");if(B&&t){let _e=Number(B.getAttribute("data-locate-u")),ve=Number(B.getAttribute("data-locate-v"));ie(),t(_e,ve);return}let T=Q.target.closest("[data-pin-del]");if(T&&ce&&s){let _e=T.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(_e)&&(Ie(),te());return}let S=Q.target.closest("[data-pin-restore]");if(S&&ce&&r){let _e=S.getAttribute("data-pin-restore");await r(_e)&&(Ie(),te());return}let k=Q.target.closest("[data-pin-rename]");if(k&&ce&&a){let _e=k.getAttribute("data-pin-rename"),ve=k.getAttribute("data-pin-cur")||"",de=window.prompt("请输入新的建筑标签名称（1~20字）：",ve);if(de===null)return;let me=de.trim();if(!me||me.length>20){i("标签名称需为 1~20 字");return}await a(_e,me)&&(Ie(),te());return}let ne=Q.target.closest("[data-ugc-hide]");if(ne&&ce){let[_e,ve]=ne.getAttribute("data-ugc-hide").split(":");O(_e,ve);return}let K=Q.target.closest("[data-ugc-del]");if(K&&ce){let[_e,ve]=K.getAttribute("data-ugc-del").split(":");De(_e,ve)}})}),Ae(!0),{open:he,openAdminDesk:Re,close:ie,reload:()=>Ae(!0),refreshPins:te}}var pc,im=ki(()=>{Iu();Ru();pc="hhht_guestbook_admin_token"});function Qi(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=PM[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function IM(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,o[c]=l*h*.65}}return r}function LM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,d=.55*d+p*.5329522,u=-.7616*u-p*.016898,a[y]=(o+l+c+h+d+u+f+p*.5362)*.06,f=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function sm({showToast:i}){let e=null,t=null,n=null,s=null,r=null,a=null,o=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,p=!0,m=!0,M=.58,E=.52,x="summer",v=null,b=0,_=0,w=0,P=0,A=document.getElementById("btnAudioToggle"),D=document.getElementById("audioFabLabel"),L=document.getElementById("audioPanel"),X=document.getElementById("closeAudioPanelBtn"),I=document.getElementById("btnAudioPlayPause"),F=document.getElementById("btnAudioPrev"),$=document.getElementById("btnAudioNext"),H=document.getElementById("audioTrackTitle"),j=document.getElementById("audioTrackSub"),N=document.getElementById("chkAudioMusic"),V=document.getElementById("chkAudioLeaves"),Y=document.getElementById("rngAudioMusic"),J=document.getElementById("rngAudioLeaves");function ce(){if(e)return e;let re=window.AudioContext||window.webkitAudioContext;if(!re)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new re,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=IM(e,2.2,2.5);let Se=e.createGain();return Se.gain.value=.34,r.connect(Se),Se.connect(t),n=e.createGain(),n.gain.value=p?M:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=m?E:0,s.connect(t),a=LM(e,7),e}function q(re,Se,Ce,O=.9,De=0){if(!e||!re||Ce<=.04)return;let he=Se,Re=he+Ce,ie=e.createGain(),W=Math.min(.095,Ce*.22),Q=Math.min(.18,Ce*.28),B=.22*Math.max(.45,Math.min(1.2,O));ie.gain.setValueAtTime(1e-4,he),ie.gain.linearRampToValueAtTime(B,he+W),ie.gain.setValueAtTime(B*.88,Math.max(he+W+.01,Re-Q)),ie.gain.exponentialRampToValueAtTime(1e-4,Re+.04);let T=e.createBiquadFilter();T.type="bandpass",T.frequency.setValueAtTime(Math.min(2050,Math.max(760,re*(1.85+O*.18))),he),T.Q.value=1.35;let S=e.createBiquadFilter();S.type="lowpass",S.frequency.setValueAtTime(1950+O*550,he),S.Q.value=.7,S.connect(ie),T.connect(ie),ie.connect(n);let k=e.createOscillator(),ne=e.createOscillator(),K=e.createOscillator();k.type="sawtooth",ne.type="sawtooth",K.type="triangle";let _e=De&&De>0?De:re*.994,ve=De&&De>0?Math.min(.085,Ce*.22):.055;k.frequency.setValueAtTime(_e,he),k.frequency.exponentialRampToValueAtTime(re,he+ve),ne.frequency.setValueAtTime(_e,he),ne.frequency.exponentialRampToValueAtTime(re,he+ve),ne.detune.setValueAtTime(7.8,he),K.frequency.setValueAtTime(_e,he),K.frequency.exponentialRampToValueAtTime(re,he+ve);let de=e.createGain();de.gain.value=.34;let me=e.createGain();me.gain.value=.34;let Ne=e.createGain();if(Ne.gain.value=.56,k.connect(de),de.connect(T),de.connect(S),ne.connect(me),me.connect(T),me.connect(S),K.connect(Ne),Ne.connect(S),Ce>.55){let z=e.createOscillator(),ge=e.createGain();z.frequency.value=5.1,ge.gain.setValueAtTime(0,he),ge.gain.linearRampToValueAtTime(3.2,he+.32),z.connect(ge),ge.connect(k.detune),ge.connect(ne.detune),z.start(he),z.stop(Re+.06)}if(a){let z=e.createBufferSource();z.buffer=a;let ge=e.createBiquadFilter();ge.type="bandpass",ge.frequency.value=1450,ge.Q.value=2;let fe=e.createGain();fe.gain.setValueAtTime(1e-4,he),fe.gain.linearRampToValueAtTime(.032,he+.04),fe.gain.exponentialRampToValueAtTime(1e-4,Math.min(Re,he+.18)),z.connect(ge),ge.connect(fe),fe.connect(n),z.start(he,Math.random()*4,Math.min(.22,Ce))}k.start(he),ne.start(he),K.start(he),k.stop(Re+.06),ne.stop(Re+.06),K.stop(Re+.06)}function le(re,Se,Ce,O=.75){if(!e||!re)return;let De=Se,he=Math.max(1.2,Ce*1.6),Re=e.createOscillator(),ie=e.createOscillator();Re.type="sine",ie.type="triangle",Re.frequency.setValueAtTime(re,De),ie.frequency.setValueAtTime(re*2,De);let W=e.createGain();W.gain.setValueAtTime(1e-4,De),W.gain.linearRampToValueAtTime(.16*O,De+.01),W.gain.exponentialRampToValueAtTime(1e-4,De+he);let Q=e.createGain();Q.gain.setValueAtTime(1e-4,De),Q.gain.linearRampToValueAtTime(.045*O,De+.008),Q.gain.exponentialRampToValueAtTime(1e-4,De+he*.45),Re.connect(W),W.connect(n),ie.connect(Q),Q.connect(n),Re.start(De),ie.start(De),Re.stop(De+he+.05),ie.stop(De+he*.5+.05)}function pe(re,Se,Ce,O=.09,De=1850){if(!e||!re)return;let he=Se,Re=e.createOscillator();Re.type="triangle",Re.frequency.setValueAtTime(re,he);let ie=e.createOscillator();ie.type="sawtooth",ie.frequency.setValueAtTime(re,he),ie.detune.setValueAtTime(2.4,he);let W=e.createBiquadFilter();W.type="lowpass",W.frequency.setValueAtTime(De,he),W.frequency.exponentialRampToValueAtTime(Math.max(260,De*.22),he+Ce),W.Q.value=.85;let Q=e.createGain();Q.gain.value=.78;let B=e.createGain();B.gain.setValueAtTime(.26,he),B.gain.exponentialRampToValueAtTime(.012,he+Math.min(.24,Ce));let T=e.createGain();if(T.gain.setValueAtTime(1e-4,he),T.gain.linearRampToValueAtTime(O,he+.01),T.gain.exponentialRampToValueAtTime(1e-4,he+Ce),Re.connect(Q),Q.connect(W),ie.connect(B),B.connect(W),W.connect(T),e.createStereoPanner){let S=e.createStereoPanner();S.pan.value=-.18,T.connect(S),S.connect(n)}else T.connect(n);Re.start(he),ie.start(he),Re.stop(he+Ce+.05),ie.stop(he+Ce+.05)}function xe(re,Se,Ce,O=.17){let De=Qi(re);if(!e||!De)return;let he=De>150?De*.5:De,Re=Se,ie=e.createOscillator();ie.type="triangle",ie.frequency.setValueAtTime(he,Re);let W=e.createOscillator();W.type="sine",W.frequency.setValueAtTime(he,Re);let Q=e.createBiquadFilter();Q.type="lowpass",Q.frequency.setValueAtTime(340,Re),Q.frequency.exponentialRampToValueAtTime(160,Re+Ce);let B=e.createGain();B.gain.setValueAtTime(1e-4,Re),B.gain.linearRampToValueAtTime(O,Re+.028),B.gain.setValueAtTime(O*.72,Re+Ce*.55),B.gain.exponentialRampToValueAtTime(1e-4,Re+Ce),ie.connect(Q),W.connect(Q),Q.connect(B),B.connect(n),ie.start(Re),W.start(Re),ie.stop(Re+Ce+.05),W.stop(Re+Ce+.05)}function Ee(re,Se,Ce,O=.038){if(!e||!re||!re.length)return;let De=re.slice(1,4),he=Se,Re=Math.min(.75,Ce*.32),ie=Math.min(.95,Ce*.36),W=e.createBiquadFilter();W.type="lowpass",W.frequency.setValueAtTime(1050,he);let Q=e.createGain();Q.gain.setValueAtTime(1e-4,he),Q.gain.linearRampToValueAtTime(O,he+Re),Q.gain.setValueAtTime(O*.88,Math.max(he+Re+.05,he+Ce-ie)),Q.gain.exponentialRampToValueAtTime(1e-4,he+Ce+.25),W.connect(Q),Q.connect(n),De.forEach((B,T)=>{let S=Qi(B);if(!S)return;let k=e.createOscillator(),ne=e.createOscillator();k.type="sawtooth",ne.type="triangle",k.frequency.setValueAtTime(S,he),ne.frequency.setValueAtTime(S,he),k.detune.setValueAtTime(T%2===0?-4.5:4.5,he),ne.detune.setValueAtTime(T%2===0?3.5:-3.5,he);let K=e.createGain();K.gain.value=.36,k.connect(K),ne.connect(K),K.connect(W),k.start(he),ne.start(he),k.stop(he+Ce+.3),ne.stop(he+Ce+.3)})}function He(re,Se,Ce="light"){if(!e)return;let O=Se/4,De=(ie,W)=>{let Q=e.createOscillator();Q.type="sine",Q.frequency.setValueAtTime(102,ie),Q.frequency.exponentialRampToValueAtTime(46,ie+.13);let B=e.createGain();B.gain.setValueAtTime(1e-4,ie),B.gain.linearRampToValueAtTime(W,ie+.008),B.gain.exponentialRampToValueAtTime(1e-4,ie+.19),Q.connect(B),B.connect(n),Q.start(ie),Q.stop(ie+.22)},he=(ie,W)=>{if(!a)return;let Q=e.createBufferSource();Q.buffer=a;let B=e.createBiquadFilter();B.type="bandpass",B.frequency.value=1850,B.Q.value=1.6;let T=e.createGain();if(T.gain.setValueAtTime(1e-4,ie),T.gain.linearRampToValueAtTime(W,ie+.004),T.gain.exponentialRampToValueAtTime(1e-4,ie+.085),Q.connect(B),B.connect(T),e.createStereoPanner){let S=e.createStereoPanner();S.pan.value=.16,T.connect(S),S.connect(n)}else T.connect(n);Q.start(ie,Math.random()*4,.12)},Re=(ie,W)=>{if(!a)return;let Q=e.createBufferSource();Q.buffer=a;let B=e.createBiquadFilter();B.type="highpass",B.frequency.value=5200;let T=e.createGain();T.gain.setValueAtTime(1e-4,ie),T.gain.linearRampToValueAtTime(W,ie+.012),T.gain.exponentialRampToValueAtTime(1e-4,ie+.065),Q.connect(B),B.connect(T),T.connect(n),Q.start(ie,Math.random()*4,.08)};if(Ce==="light")De(re,.11),he(re+O*1,.045),De(re+O*2.5,.08),he(re+O*3,.05);else{De(re,.16),he(re+O*1,.072),De(re+O*2.5,.13),he(re+O*3,.078);for(let ie=0;ie<8;ie++)Re(re+O*(ie*.5),ie%2===0?.022:.014)}}function Je(re,Se,Ce){if(!e||!re||!re.length)return;let O=Ce/4;[{off:0,dir:"down",vol:.088,bright:2100},{off:1,dir:"down",vol:.068,bright:1850},{off:1.5,dir:"up",vol:.052,bright:2300},{off:2.5,dir:"up",vol:.058,bright:2250},{off:3,dir:"down",vol:.076,bright:1950},{off:3.5,dir:"up",vol:.05,bright:2200}].forEach(he=>{let Re=Se+he.off*O,ie=he.dir==="down"?re:[...re].slice(1).reverse(),W=he.dir==="down"?.02:.015;ie.forEach((Q,B)=>{let T=Qi(Q);T&&pe(T,Re+B*W,.85,he.vol*(B===0?1.12:.92),he.bright)})})}function Ue(re,Se,Ce,O=""){if(!e||!re||!re.length)return;if(O==="intro"||O==="outro"||O==="bridge"){let Re=O==="outro"?[0,1,2,Math.min(3,re.length-1),re.length-1]:[0,1,2,Math.min(3,re.length-1),2,1,Math.min(4,re.length-1),2],ie=Ce/Re.length;Re.forEach((W,Q)=>{let B=Qi(re[W]);B&&pe(B,Se+Q*ie,1.85,Q===0?.11:.072,1950)}),O==="bridge"&&(xe(re[0],Se,Ce*.96,.14),Ee(re,Se,Ce,.042));return}if(O==="verse"||O==="verse_groove"){let Re=re.length,ie=[{off:0,idx:0,vol:.115},{off:.5,idx:Math.min(2,Re-1),vol:.072},{off:1,idx:Math.min(3,Re-1),vol:.082},{off:1.5,idx:Math.min(1,Re-1),vol:.068},{off:2,idx:Math.min(4,Re-1),vol:.085},{off:2.5,idx:Math.min(2,Re-1),vol:.072},{off:3,idx:Math.min(1,Re-1),vol:.076},{off:3.5,idx:Math.min(3,Re-1),vol:.07}],W=Ce/4;ie.forEach(Q=>{let B=Qi(re[Q.idx]);B&&pe(B,Se+Q.off*W,1.45,Q.vol,1900)}),xe(re[0],Se,W*2.4,.15),xe(re[Math.min(1,Re-1)],Se+W*2.5,W*1.45,.11),O==="verse_groove"&&He(Se,Ce,"light");return}if(O==="chorus"){let Re=Ce/4;Je(re,Se,Ce),xe(re[0],Se,Re*2.4,.18),xe(re[0],Se+Re*2.5,Re*1.45,.14),He(Se,Ce,"full"),Ee(re,Se,Ce,.044);return}let De=Math.min(.45,Ce/Math.max(3,re.length+1));(re.length>=3?[re[0],re[1],re[2],re[1]]:re).forEach((Re,ie)=>{let W=Qi(Re);if(!W)return;let Q=Se+ie*De;if(Q>=Se+Ce)return;let B=Math.min(Ce-ie*De+.45,1.75);pe(W,Q,B,ie===0?.095:.064,1350)}),xe(re[0],Se,Ce*.88,.11)}function Te(){if(!e||o)return;o=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let re=e.createBufferSource();re.buffer=a,re.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let Se=e.createGain();Se.gain.value=.72,re.connect(d),d.connect(Se),Se.connect(h);let Ce=e.createBufferSource();Ce.buffer=a,Ce.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let O=e.createGain();O.gain.value=.46,Ce.connect(u),u.connect(O),O.connect(h);let De=e.createBufferSource();De.buffer=a,De.loop=!0;let he=e.createBiquadFilter();he.type="highpass",he.frequency.value=4400;let Re=e.createGain();Re.gain.value=.16,De.connect(he),he.connect(Re),Re.connect(h),re.start(0,.2),Ce.start(0,2.4),De.start(0,4.1),l.push(re,Ce,De);let ie=()=>{if(!o||!e)return;let W=e.currentTime,Q=.5+.24*Math.sin(W*.41)+.16*Math.sin(W*.19+1.4)+.1*Math.sin(W*.93+.7),B=Math.max(.16,Math.min(1,Q)),T=2650,S=760,k=1;x==="autumn"?(T=3100,S=880,k=1.12):x==="winter"?(T=1650,S=520,k=.78):x==="dusk"&&(T=2350,S=680,k=.94),h&&h.gain.setTargetAtTime(B*.65*k,W,.18),d&&d.frequency.setTargetAtTime(T+B*950,W,.2),u&&u.frequency.setTargetAtTime(S+B*320,W,.25),f&&f.pan.setTargetAtTime(Math.sin(W*.23)*.42,W,.3),c=requestAnimationFrame(ie)};c=requestAnimationFrame(ie)}function Ie(){o=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(re=>{try{re.stop()}catch{}}),l=[]}function ae(){if(!g||!e)return;let re=Hi[y],Se=60/re.bpm,Ce=e.currentTime+.28;for(;_<Ce;){let[O,De,he]=re.melody[b],Re=De*Se;if(p&&O&&O!=="R"){let ie=Qi(O),W=he&&he.vel||.9;if(he&&he.inst==="bell")le(ie,_,Re,W);else{let Q=he&&he.grace?Qi(he.grace):0;q(ie,_,Re*.94,W,Q)}}if(_+=Re,b++,b>=re.melody.length){y=(y+1)%Hi.length,b=0,w=0,_+=1.6,P=_,Oe();break}}for(;P<Ce;){let O=Hi[y],De=O.chords;if(!De||!De.length)break;let[he,Re,ie]=De[w%De.length],W=Re*Se;p&&Ue(he,P,W,ie||O.guitarStyle||""),P+=W,w++}}function Me(){if(!e)return;let re=e.currentTime;n&&n.gain.setTargetAtTime(p?M:1e-4,re,.08),s&&s.gain.setTargetAtTime(m?E:1e-4,re,.12)}function te(){let re=ce();if(!re)return;re.state==="suspended"&&re.resume(),g=!0,Me(),Te(),b=0,w=0;let Se=re.currentTime+.08;_=Se,P=Se,clearInterval(v),v=setInterval(ae,90),ae(),Oe()}function Ae(){g=!1,clearInterval(v),v=null,Ie(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),Oe()}function we(re){if(y=(y+re+Hi.length)%Hi.length,b=0,w=0,g&&e){let Se=e.currentTime+.06;_=Se,P=Se}else te();Oe(),i&&i(`正在演奏：${Hi[y].title}`)}function $e(re){x=re||"summer"}function Oe(){let re=Hi[y];A&&(A.classList.toggle("playing",g),A.title=g?`正在演奏：${re.title}`:"怀旧民谣吉他口琴与白杨树叶沙沙声"),D&&(D.textContent=g?"演奏":"音乐"),I&&(I.textContent=g?"⏸ 暂停":"▶ 播放"),H&&(H.textContent=re.title),j&&(j.textContent=re.subtitle),N&&(N.checked=p),V&&(V.checked=m)}return A&&L&&(A.onclick=re=>{re.stopPropagation();let Se=!L.classList.contains("open");if(L.classList.toggle("open",Se),!g&&Se){te();let Ce=Hi[y].title.split(" · ")[0];i&&i(`🎵 已开启《${Ce}》民谣吉他口琴与白杨树叶沙沙声`)}}),X&&L&&(X.onclick=()=>L.classList.remove("open")),document.addEventListener("click",re=>{!L||!L.classList.contains("open")||L.contains(re.target)||A&&A.contains(re.target)||L.classList.remove("open")}),I&&(I.onclick=()=>{g?(Ae(),i&&i("已暂停怀旧口琴与风声")):(te(),i&&i(`🎵 正在演奏：${Hi[y].title}`))}),F&&(F.onclick=()=>we(-1)),$&&($.onclick=()=>we(1)),N&&(N.onchange=re=>{p=re.target.checked,Me()}),V&&(V.onchange=re=>{m=re.target.checked,Me()}),Y&&(Y.value=String(Math.round(M*100)),Y.oninput=re=>{M=Number(re.target.value)/100,M>.01&&!p&&(p=!0,N&&(N.checked=!0)),Me()}),J&&(J.value=String(Math.round(E*100)),J.oninput=re=>{E=Number(re.target.value)/100,E>.01&&!m&&(m=!0,V&&(V.checked=!0)),Me()}),Oe(),{startPlayback:te,stopPlayback:Ae,setSeason:$e,isPlaying:()=>g}}var PM,Hi,rm=ki(()=>{PM={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Hi=[{id:"laoyuan_folk",title:"老院记事 · 民谣室内乐",subtitle:"指弹与扫弦吉他 · 复音口琴 · 轻箱鼓 · 暖弦乐",bpm:84,melody:[["B4",1,{inst:"bell",vel:.72}],["D5",.5,{inst:"bell",vel:.76}],["G5",1.5,{inst:"bell",vel:.85}],["F#5",1,{inst:"bell",vel:.74}],["E5",.5,{inst:"bell",vel:.75}],["D5",1,{inst:"bell",vel:.72}],["A4",1.5,{inst:"bell",vel:.7}],["B4",1,{inst:"bell",vel:.7}],["G4",.5,{inst:"bell",vel:.68}],["B4",.5,{inst:"bell",vel:.74}],["E5",1.5,{inst:"bell",vel:.84}],["D5",.5,{inst:"bell",vel:.75}],["B4",1,{inst:"bell",vel:.72}],["A4",2,{inst:"bell",vel:.76}],["R",1.5],["D4",.5,{vel:.72}],["G4",.75,{vel:.8}],["A4",.25,{vel:.78}],["B4",1,{vel:.88,grace:"A4"}],["D5",.5,{vel:.9}],["B4",1,{vel:.84}],["A4",.5,{vel:.78}],["A4",1.5,{vel:.84}],["G4",.5,{vel:.78}],["F#4",1,{vel:.8}],["D4",1,{vel:.74}],["E4",.5,{vel:.76}],["G4",.5,{vel:.82}],["B4",1.5,{vel:.9,grace:"A4"}],["A4",.5,{vel:.82}],["G4",1,{vel:.8}],["F#4",1.5,{vel:.82}],["A4",.5,{vel:.84}],["B4",1.5,{vel:.86}],["R",.5],["E4",.5,{vel:.78}],["G4",.5,{vel:.84}],["C5",1.25,{vel:.92,grace:"B4"}],["B4",.25,{vel:.82}],["A4",.5,{vel:.82}],["G4",1,{vel:.8}],["B4",1.5,{vel:.88}],["D5",.5,{vel:.9}],["B4",1.25,{vel:.84}],["G4",.75,{vel:.78}],["A4",.5,{vel:.8}],["C5",1,{vel:.88}],["B4",.5,{vel:.84}],["A4",1,{vel:.82}],["G4",1,{vel:.78}],["A4",2.5,{vel:.88,grace:"G4"}],["R",1],["D4",.5,{vel:.75}],["G4",.5,{vel:.84}],["B4",.5,{vel:.88}],["D5",1.25,{vel:.96,grace:"C5"}],["E5",.25,{vel:.92}],["D5",.5,{vel:.9}],["B4",1,{vel:.86}],["A4",.75,{vel:.86}],["B4",.25,{vel:.86}],["A4",1,{vel:.84}],["F#4",1,{vel:.82}],["D4",1,{vel:.78}],["G4",.5,{vel:.84}],["B4",.5,{vel:.88}],["E5",1.5,{vel:.98,grace:"D5"}],["D5",.5,{vel:.9}],["B4",1,{vel:.86}],["D5",1,{vel:.92}],["B4",.5,{vel:.86}],["A4",.5,{vel:.84}],["F#4",1.5,{vel:.82}],["R",.5],["G4",.5,{vel:.86}],["C5",.5,{vel:.92}],["E5",1,{vel:.98}],["D5",.5,{vel:.92}],["C5",.5,{vel:.88}],["B4",1,{vel:.86}],["A4",.5,{vel:.86}],["B4",.5,{vel:.88}],["D5",1.5,{vel:.94}],["C5",.5,{vel:.88}],["A4",1,{vel:.84}],["G4",2.5,{vel:.9}],["R",1.5],["R",1.5],["G4",.5,{vel:.86}],["A4",.5,{vel:.9}],["B4",.5,{vel:.94}],["D5",1,{vel:.98}],["E5",1.5,{vel:1.04,grace:"D5"}],["G5",.5,{vel:1.08}],["E5",1,{vel:1}],["D5",.5,{vel:.94}],["C5",.5,{vel:.92}],["D5",1.25,{vel:1.02}],["E5",.25,{vel:.98}],["D5",.5,{vel:.96}],["A4",2,{vel:.92}],["B4",.5,{vel:.92}],["D5",.5,{vel:.98}],["F#5",1.5,{vel:1.06,grace:"E5"}],["E5",.5,{vel:1}],["D5",1,{vel:.96}],["B4",1.5,{vel:.94}],["A4",.5,{vel:.88}],["G4",1.5,{vel:.88}],["R",.5],["A4",.5,{vel:.9}],["C5",.5,{vel:.96}],["E5",1.5,{vel:1.04,grace:"D5"}],["D5",.5,{vel:.96}],["C5",1,{vel:.94}],["D5",1,{vel:1}],["E5",.5,{vel:1.02}],["F#5",.5,{vel:1.04}],["D5",2,{vel:.98}],["G5",1.5,{vel:1.1,grace:"F#5"}],["F#5",.5,{vel:1.02}],["E5",1,{vel:1}],["D5",1,{vel:.96}],["D5",2,{vel:.96}],["R",.5],["B4",.5,{vel:.92}],["C5",.5,{vel:.96}],["D5",.5,{vel:1}],["E5",1.5,{vel:1.06}],["G5",.5,{vel:1.08}],["A5",1,{vel:1.1}],["G5",1,{vel:1.02}],["G5",1,{vel:1.02}],["Eb5",1.5,{vel:1.04,grace:"D5"}],["D5",.5,{vel:.94}],["C5",1,{vel:.92}],["B4",1,{vel:.92}],["D5",1,{vel:.98}],["G5",1.5,{vel:1.04}],["D5",.5,{vel:.92}],["A4",1,{vel:.9}],["B4",.5,{vel:.92}],["C5",.5,{vel:.94}],["A4",2,{vel:.9}],["B4",2,{vel:.86,grace:"A4"}],["G4",1,{vel:.8}],["E4",1,{vel:.78}],["F#4",1.5,{vel:.82}],["A4",.5,{vel:.84}],["B4",2,{vel:.86}],["C5",1.5,{vel:.88}],["D5",.5,{vel:.9}],["E5",1.5,{vel:.92}],["C5",.5,{vel:.84}],["D5",3,{vel:.9}],["R",1],["E5",1,{vel:.8}],["D5",.5,{vel:.76}],["C5",.5,{vel:.74}],["B4",2,{vel:.78}],["A4",1.5,{vel:.74}],["G4",.5,{vel:.72}],["F#4",2,{vel:.72}],["G4",2,{vel:.74}],["D5",1,{inst:"bell",vel:.7}],["G5",1,{inst:"bell",vel:.74}],["B5",2,{inst:"bell",vel:.65}],["R",2]],chords:[[["G2","D3","G3","B3","D4"],4,"intro"],[["F#2","D3","A3","D4","F#4"],4,"intro"],[["E2","B2","G3","B3","D4"],4,"intro"],[["D2","A2","D3","G3","A3"],4,"intro"],[["G2","D3","G3","B3","D4"],4,"verse"],[["F#2","D3","A3","D4","F#4"],4,"verse"],[["E2","B2","G3","B3","D4"],4,"verse"],[["B2","F#3","A3","D4","F#4"],4,"verse"],[["C3","G3","C4","E4","G4"],4,"verse"],[["B2","G3","B3","D4","G4"],4,"verse"],[["A2","E3","G3","C4","E4"],4,"verse"],[["D2","A2","D3","F#3","C4"],4,"verse"],[["G2","D3","G3","B3","D4"],4,"verse_groove"],[["F#2","D3","A3","D4","F#4"],4,"verse_groove"],[["E2","B2","G3","B3","D4"],4,"verse_groove"],[["B2","F#3","A3","D4","F#4"],4,"verse_groove"],[["C3","G3","C4","E4","G4"],4,"verse_groove"],[["D2","A2","D3","F#3","A3"],4,"verse_groove"],[["G2","D3","G3","B3","D4"],4,"verse_groove"],[["G2","D3","F3","B3","D4"],4,"verse_groove"],[["C3","G3","C4","E4","G4"],4,"chorus"],[["D2","A2","D3","F#3","A3"],4,"chorus"],[["B2","F#3","A3","D4","F#4"],4,"chorus"],[["E2","B2","G3","B3","D4"],4,"chorus"],[["A2","E3","G3","C4","E4"],4,"chorus"],[["D2","A2","D3","F#3","C4"],4,"chorus"],[["G2","D3","G3","B3","D4"],4,"chorus"],[["G2","D3","F3","B3","D4"],4,"chorus"],[["C3","G3","C4","E4","G4"],4,"chorus"],[["C3","G3","A3","Eb4","G4"],4,"chorus"],[["B2","G3","B3","D4","G4"],4,"chorus"],[["D2","A2","D3","F#3","C4"],4,"chorus"],[["E2","B2","G3","B3","D4"],4,"bridge"],[["B2","F#3","A3","D4","F#4"],4,"bridge"],[["C3","G3","C4","E4","G4"],4,"bridge"],[["D2","A2","D3","G3","A3"],4,"bridge"],[["C3","G3","B3","E4"],4,"outro"],[["D2","A2","D3","F#3","C4"],4,"outro"],[["G2","D3","G3","B3","D4"],4,"outro"],[["G2","D3","G3","B3","G4"],4,"outro"]]},{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var xv=jm(()=>{ko();Rp();Ru();bu();im();rm();Iu();var Nu="hhht_machine_tool_2004_v30",DM=document.getElementById("canvasWrap"),zn=new Jr;zn.background=new nt(15722712);zn.fog=new Zr(15722712,72e-5);var At=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);At.position.set(295,290,325);var Ju=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),zt;try{zt=new Fo({antialias:!Ju,powerPreference:"high-performance"})}catch{zt=new Fo({antialias:!1})}zt.setSize(window.innerWidth,window.innerHeight);zt.setPixelRatio(Math.min(window.devicePixelRatio||1,Ju?1.5:2));zt.shadowMap.enabled=!0;zt.shadowMap.type=xl;zt.toneMapping=Ro;zt.toneMappingExposure=1.06;DM.appendChild(zt.domElement);var Bt=new uc(At,zt.domElement);Bt.enableDamping=!0;Bt.dampingFactor=.07;Bt.maxPolarAngle=Math.PI/2-.04;Bt.minDistance=16;Bt.maxDistance=880;Bt.screenSpacePanning=!1;Bt.zoomToCursor=!0;Bt.mouseButtons={LEFT:Kn.PAN,MIDDLE:Kn.ROTATE,RIGHT:null};Bt.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};Bt.rotateSpeed=.78;Bt.panSpeed=.95;Bt.target.set(0,0,10);var _c=new yo(16775659,10195070,.92);zn.add(_c);var Ln=new Mo(16773590,1.45);Ln.position.set(220,310,190);Ln.castShadow=!0;var om=Ju?1024:2048;Ln.shadow.mapSize.set(om,om);Ln.shadow.camera.near=40;Ln.shadow.camera.far=1100;var Cc=360;Ln.shadow.camera.left=-Cc;Ln.shadow.camera.right=Cc;Ln.shadow.camera.top=Cc;Ln.shadow.camera.bottom=-Cc;Ln.shadow.bias=-45e-5;zn.add(Ln);var xi=null,rt=null,Ot="orbit",Pc="summer",Xo=.52,Ec=!1,Sm=!0,Bu=!0,Tm=null,Wo=null,$t=new Ve,es=new Ve,Ss=new Ve,ct=new Ve,Uu=new Ve;zn.add($t,es,Ss,ct,Uu);var Mc=[],Ni={homes:[],props:[]},pn=null,Fu=null,is=null,Kt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},vc=new Map,gc=[],Vo=[],gt={players:[],ball:null,ballPos:new G,ballTarget:new G,ballStart:new G,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Ou=[],Pr=[],ku=[],Gu=[],Tr={jumpRope:null,rubberBand:null,hideSeek:null},Ps={fireworks:null,marbles:null,chickenFights:[]},ni={barsPlayers:[],ringsPlayer:null,spectators:[]},Gn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},zu=[],wc="admin_panqiang",Vu="hhht_my_roamer_v1",am=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],xt={agents:[],stops:[],followedId:null};function ss(){try{let i=localStorage.getItem(Vu);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function qo(i){try{i?localStorage.setItem(Vu,JSON.stringify(i)):localStorage.removeItem(Vu)}catch{}}function Ts(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var be={mesh:null,pos:new G(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},sn=null;function HM(i){for(;$t.children.length;)$t.remove($t.children[0]);let e=i.meta.worldSize||600,t=new Lt(e*4,e*4),n=new U({color:15196105}),s=new R(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,$t.add(s),Fu=s;let r=new R(new ee(e+12,8,e+12),new U({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,$t.add(r);let a=new R(new Lt(e,e),new U({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},$t.add(a),pn=new R(new Lt(e,e),new U({color:16777215,transparent:!0,opacity:Xo,depthWrite:!1})),pn.rotation.x=-Math.PI/2,pn.position.y=.04,pn.receiveShadow=!0,pn.visible=!1,pn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},$t.add(pn);let o=new U({color:12367528,transparent:!0,opacity:.72}),l=new U({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let x=We(E.u1,E.v1,e),v=We(E.u2,E.v2,e),b=v.x-x.x,_=v.z-x.z,w=Math.hypot(b,_),P=new R(new Lt(E.width||10,w),E.style==="avenue"?o:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(b,_),P.position.set((x.x+v.x)/2,.09,(x.z+v.z)/2),P.receiveShadow=!0,$t.add(P)});let c=Dp(),h=Hp(),d=Np();(i.zones||[]).forEach(E=>{let x=((E.u1+E.u2)/2-.5)*e,v=((E.v1+E.v2)/2-.5)*e,b=Math.abs(E.u2-E.u1)*e,_=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let w=new R(new Lt(b,_),new U({map:c,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="basketball_courts"){let w=new R(new Lt(b,_),new U({map:h,transparent:!0,opacity:.94}));w.rotation.x=-Math.PI/2,w.position.set(x,.15,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="coal_yard"){let w=new R(new Lt(b,_),new U({map:d,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(x,.14,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="plaza"){let w=new R(new Lt(b,_),new U({color:14274487,transparent:!0,opacity:.8}));w.rotation.x=-Math.PI/2,w.position.set(x,.12,v),w.receiveShadow=!0,$t.add(w)}else if(E.type==="triangle_garden"){let w=new En;w.moveTo(-b/2,-_/2),w.lineTo(b/2,-_/2),w.lineTo(b/2,_/2),w.closePath();let P=new On(w,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let A=new U({color:6786902});Kt.foliageMaterials.push(A);let D=new R(P,A);D.position.set(x,.55,v),D.receiveShadow=!0,$t.add(D)}});let u=Cp(),f=new U({color:9585461}),g=new U({color:8614760}),y=3,p=(E,x,v,b)=>{let _=We(E,x,e),w=We(v,b,e),P=w.x-_.x,A=w.z-_.z,D=Math.hypot(P,A);if(D<1)return;let L=u.clone();L.needsUpdate=!0,L.repeat.set(Math.max(1,Math.round(D/8)),1);let X=new U({map:L}),I=new R(new ee(.65,y,D),[X,X,g,f,f,f]);I.position.set((_.x+w.x)/2,y/2,(_.z+w.z)/2),I.rotation.y=Math.atan2(P,A),I.castShadow=!0,I.receiveShadow=!0,$t.add(I);let F=Math.max(2,Math.floor(D/12)+1),$=new ee(.95,y+.18,.95);for(let H=0;H<F;H++){let j=H/(F-1),N=new R($,f);N.position.set(_.x+P*j,(y+.18)/2,_.z+A*j),N.castShadow=!0,$t.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,x,v,b,_=2.2)=>{let w=We(E,x,e),P=We(v,b,e),A=P.x-w.x,D=P.z-w.z,L=Math.hypot(A,D);if(L<.8)return;let X=u.clone();X.needsUpdate=!0,X.repeat.set(Math.max(1,Math.round(L/7)),1);let I=new U({map:X}),F=new R(new ee(.45,_,L),[I,I,g,f,f,f]);F.position.set((w.x+P.x)/2,_/2,(w.z+P.z)/2),F.rotation.y=Math.atan2(A,D),F.castShadow=!0,F.receiveShadow=!0,$t.add(F);let $=Math.max(2,Math.floor(L/10)+1),H=new ee(.68,_+.14,.68);for(let j=0;j<$;j++){let N=j/($-1),V=new R(H,f);V.position.set(w.x+A*N,(_+.14)/2,w.z+D*N),V.castShadow=!0,$t.add(V)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,x,v,b)=>{let _=We(E,x,e),w=We(v,b,e),P=w.x-_.x,A=w.z-_.z,D=Math.hypot(P,A);if(D<1)return;let L=new Ve;L.position.set(_.x,0,_.z),L.rotation.y=Math.atan2(P,A);let X=new U({color:12367272}),I=new U({color:10260096}),F=new U({color:12108490}),$=new R(new ee(.42,.55,D),X);$.position.set(0,.275,D/2),$.castShadow=!0,$.receiveShadow=!0,L.add($),[.72,1.92,2.28].forEach(q=>{let le=new R(new ee(.09,.08,D),F);le.position.set(0,q,D/2),le.castShadow=!0,L.add(le)});let H=Math.max(2,Math.round(D/5)),j=new ee(.56,2.55,.56),N=new ee(.68,.14,.68);for(let q=0;q<=H;q++){let le=D*q/H,pe=new R(j,I);pe.position.set(0,1.275,le),pe.castShadow=!0;let xe=new R(N,X);xe.position.set(0,2.6,le),L.add(pe,xe)}let V=.42,Y=new ye(.028,.028,1.9,5),J=new Qt(.048,.16,4),ce=new Mn(.14,.024,5,10);for(let q=.35;q<D-.3;q+=V){let le=q%(D/H);if(le<.34||le>D/H-.34)continue;let pe=new R(Y,F);pe.position.set(0,1.5,q),pe.castShadow=!0;let xe=new R(J,F);if(xe.position.set(0,2.5,q),L.add(pe,xe),Math.round(q/V)%2===0){let Ee=new R(ce,F);Ee.rotation.y=Math.PI/2,Ee.position.set(0,2.1,q),L.add(Ee)}}$t.add(L)})(.866,.339,.965,.339)}function NM(i=null){for(;es.children.length;)es.remove(es.children[0]);vc.clear(),Kt.litMaterials.length=0,Kt.foliageMaterials.length=0,Kt.snowMeshes.length=0,Kt.billboards.length=0,Kt.flags.length=0,Kt.smokeEmitters.length=0,Kt.lampCones.length=0;let e=rt.meta.worldSize||600;(rt.buildings||[]).forEach(t=>{let n=kp(t,e,Kt);es.add(n),vc.set(t.id,n)}),(rt.props||[]).forEach(t=>{let n=Gp(t,e,Kt);es.add(n)}),Kt.billboards.forEach(t=>{t.visible=Bu}),ju(Pc,!0),i&&vc.has(i)?$o(i):si(),Lc(),Bc(),Ic(),Qu()}function BM(){for(;ct.children.length;)ct.remove(ct.children[0]);Vo.length=0;let i=rt.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let a=e[r%e.length],o=We(a.u1,a.v1,i),l=We(a.u2,a.v2,i),c=zo(!0);ct.add(c),Vo.push({mesh:c,points:[o,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[We(.44,.1,i),We(.438,.322,i),We(.436,.468,i),We(.434,.486,i),We(.362,.486,i),We(.355,.54,i),We(.355,.84,i)],[We(.69,.322,i),We(.44,.322,i),We(.436,.468,i),We(.442,.505,i),We(.442,.562,i),We(.655,.562,i)],[We(.18,.322,i),We(.436,.322,i),We(.436,.468,i),We(.432,.486,i),We(.358,.486,i),We(.354,.562,i),We(.18,.562,i)]];for(let r=0;r<14;r++){let a=t[r%t.length],o=zo(!0);ct.add(o);let l=[],c=0;for(let d=0;d<a.length-1;d++){let u=Math.hypot(a[d+1].x-a[d].x,a[d+1].z-a[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;Vo.push({mesh:o,points:a,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let a=We(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),o=We(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=zo(!1);ct.add(l),Vo.push({mesh:l,points:[a,o],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}UM(i),OM(i),GM(i),VM(i),XM(i),YM(i),ZM(i),KM(i),nv(i),be.mesh=zo(!1);let s=new R(new ye(.32,.36,.2,10),new U({color:13191477}));s.position.y=2.18,be.mesh.add(s),be.mesh.scale.setScalar(1.3),be.mesh.position.copy(be.pos),be.mesh.visible=!1,zn.add(be.mesh)}function UM(i){gt.players=[];let e=We(.794,.398,i),t=We(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,a=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:a};let o=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=zp(d,!!f.keeper),p=n+f.rx*r,m=s+f.rz*a;y.position.set(p,0,m),ct.add(y),gt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:p,homeZ:m,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",o),c("blue",l);let h=Vp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function FM(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));gt.ballTarget.set(u,.42,f);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,a=null,o=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<o&&(o=c,a=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===a?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function OM(i){Ou.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let a=We(s.u1,s.v1,i),o=We(s.u2,s.v2,i),l=(a.x+o.x)/2,c=(a.z+o.z)/2,h=o.x-a.x,d=o.z-a.z,u=[],f=(y,p,m,M)=>{p.forEach((E,x)=>{let v=Wp(m,M,s.scale),b=l+E.rx*h,_=c+E.rz*d;v.position.set(b,0,_),ct.add(v),u.push({mesh:v,team:y,roleIdx:x,rx:E.rx,rz:E.rz,speed:4.8+x%3*.7,phase:r*1.7+y*2.1+x*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=Xp();g.position.set(l,1.2,c),ct.add(g),Ou.push({bounds:{minX:a.x,maxX:o.x,minZ:a.z,maxZ:o.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new G(l,3.25,a.z+.6),hoopSouth:new G(l,3.25,o.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new G(l,1.2,c),flightEnd:new G(l,1.2,c),nextCarrierIdx:0})})}function kM(i,e){for(let t of Ou){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((a,o)=>{let l=a.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=a.rx*n.cw*(l?.95:.72),d=Math.abs(a.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+a.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+a.phase)*1.15;o===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+a.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-a.mesh.position.x,y=f-a.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,a.speed*i);a.mesh.position.x+=g/p*m,a.mesh.position.z+=y/p*m,a.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+a.phase)*.45;a.mesh.userData.legL.rotation.x=M,a.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;a.mesh.rotation.y=Math.atan2(n.cx-a.mesh.position.x,m-a.mesh.position.z),a.mesh.userData.legL.rotation.x=0,a.mesh.userData.legR.rotation.x=0}if(o===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)a.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,a.mesh.userData.armL.rotation.x=-2.4,a.mesh.userData.armR.rotation.x=-2.4;else{a.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+a.phase)*.25;a.mesh.userData.armL.rotation.x=m,a.mesh.userData.armR.rotation.x=o===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let a=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,o=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+o*.65,.36+a,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function GM(i){Pr.length=0,ku.length=0,Gu.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,o])=>{let l=We(a,o,i);return new G(l.x,0,l.z)}),n=new hr(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,o)=>{let l=qp(a.color);ct.add(l),l.userData.litMaterials&&ku.push(...l.userData.litMaterials),l.userData.headlightCones&&Gu.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),Pr.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:o*2.1})})}function zM(i,e){if(!Pr.length)return;let t=.62;for(let n of Pr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let o=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=o;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function VM(i){let e=We(.347,.236,i),t=qt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=qt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=qt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],a=new U({color:16246468}),o=16;for(let E=0;E<o;E++){let x=new R(new ye(.045,.045,1,6),a);ct.add(x),r.push(x)}ct.add(t,n,s),Tr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=We(.347,.194,i),c=qt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=qt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=qt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new U({color:16018565}),new U({color:16240455})].map(E=>{let x=new R(new ye(.032,.032,1,6),E),v=new R(new ye(.032,.032,1,6),E);return ct.add(x,v),{segA:x,segB:v}});ct.add(c,h,d),Tr.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=We(.3522,.157,i),y=qt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let p=[We(.3522,.157,i),We(.347,.156,i),We(.3465,.146,i),We(.347,.162,i),We(.3465,.171,i),We(.35,.168,i),We(.348,.157,i),We(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,x)=>{let v=We(E.u,E.v,i),b=qt(E);return b.position.set(v.x,0,v.z),b.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(b),{mesh:b,baseX:v.x,baseZ:v.z,peekDirX:E.peekDirX,phase:x*1.9}});Tr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function Lu(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let o=new G(n/a,s/a,r/a);i.quaternion.setFromUnitVectors(new G(0,1,0),o)}function WM(i,e){let t=Tr.jumpRope;if(t){let r=e*5,a=Math.sin(r),o=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+o*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+o*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,d=o*.26,u=t.ropeSegs.length,f=[];for(let p=0;p<=u;p++){let m=p/u,M=Math.sin(m*Math.PI),E=l+d+o*1.48*M,x=Math.max(.08,h+.35*M+a*1.38*M),v=c-2.15+4.3*m;f.push(new G(E,x,v))}for(let p=0;p<u;p++)Lu(t.ropeSegs[p],f[p],f[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Tr.rubberBand;if(n){let r=e*4.4,a=Math.abs(Math.sin(r)),o=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+o*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-a)*.12;[-.24,.24].forEach((u,f)=>{let g=new G(l+u,h,c-2.28),y=new G(l+u,h,c+2.28),p=f===0&&o<0||f===1&&o>=0?d:0,m=new G(l+u+o*.08,h-p,n.jumper.position.z);Lu(n.bands[f].segA,g,m),Lu(n.bands[f].segB,m,y)})}let s=Tr.hideSeek;if(s){let r=e%14,a=r<5,o=s.seeker;if(a)o.position.set(s.countSpot.x,0,s.countSpot.z),o.rotation.y=Math.PI*.5,o.userData.root.position.y=0,o.userData.armL.rotation.x=-2.25,o.userData.armR.rotation.x=-2.25,o.userData.armL.rotation.z=-.35,o.userData.armR.rotation.z=.35,o.userData.legL.rotation.x=0,o.userData.legR.rotation.x=0,o.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],p=g.x+(y.x-g.x)*f,m=g.z+(y.z-g.z)*f;o.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(o.rotation.y=Math.atan2(M,E));let x=Math.sin(e*11);o.userData.root.position.y=Math.abs(x)*.12,o.userData.legL.rotation.x=x*.65,o.userData.legR.rotation.x=-x*.65,o.userData.armL.rotation.x=-x*.55,o.userData.armR.rotation.x=x*.55,o.userData.armL.rotation.z=.12,o.userData.armR.rotation.z=-.12,o.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(o.position.x-l.baseX,o.position.z-l.baseZ),h=!a&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function XM(i){let e=We(.691,.232,i),t=new U({color:14232610}),n=new U({color:16042056}),s=new U({color:3811876}),r=new G(e.x-1.35,0,e.z+.55),a=new R(new ye(.16,.2,.56,10),t);a.position.set(r.x,.28,r.z);let o=new R(new ye(.175,.175,.12,10),n);o.position.set(r.x,.36,r.z),ct.add(a,o);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let V=new R(new at(.095,6,6),new Ft({color:c[N%c.length]}));ct.add(V),l.push({mesh:V,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new G(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let V=new R(new ye(.055,.055,.26,6),t);V.rotation.z=Math.PI/2,V.rotation.y=N%2===0?.55:-.55,V.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),ct.add(V)}for(let N=0;N<20;N++){let V=N*2.399%(Math.PI*2),Y=.4+N*37%10*.16,J=new R(new ee(.14,.02,.09),N%4===0?n:t);J.position.set(h.x+Math.cos(V)*Y,.02,h.z+Math.sin(V)*Y),J.rotation.y=V,ct.add(J)}let d=new R(new at(.45,8,8),new Ft({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new R(new dn(.65,1),new U({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(d,u);let f=new G(e.x,0,e.z-.35),g=new R(new ye(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),ct.add(g);let y=new R(new ye(.1,.13,.52,8),new Ft({color:16769126})),p=new R(new Qt(.18,1.35,8),new Ft({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),ct.add(y);let m=new R(new at(.75,10,10),new Ft({color:16770170,transparent:!0,opacity:.95}));m.position.set(f.x,.45,f.z),ct.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],x=24;for(let N=0;N<x;N++){let V=Math.acos(1-2*(N+.5)/x),Y=Math.PI*(1+Math.sqrt(5))*N,J=Math.sin(V)*Math.cos(Y),ce=Math.cos(V),q=Math.sin(V)*Math.sin(Y),le=new Ft({color:E[N%E.length],transparent:!0,opacity:1}),pe=new R(new at(.24,7,7),le);ct.add(pe),M.push({mesh:pe,dir:new G(J,ce,q),speed:4.8+N%3*.9})}let v=qt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(v);let _=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,V)=>{let Y=qt({...N,scale:.98}),J=e.x+N.dx,ce=e.z+N.dz;return Y.position.set(J,0,ce),Y.rotation.y=Math.atan2(e.x-J,e.z-ce),ct.add(Y),{mesh:Y,phase:V*1.15}});Ps.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:v,watchers:_};let w=We(.691,.192,i),P=new U({color:9403490}),A=new U({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,V])=>{let Y=new R(new ye(.24,.28,.04,12),A);Y.position.set(w.x+N,.02,w.z+V);let J=new R(new ye(.16,.16,.05,10),P);J.position.set(w.x+N,.025,w.z+V),ct.add(Y,J)});let L=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],X=(N,V,Y)=>{let J=new R(new at(.115,10,10),new U({color:N,emissive:N,emissiveIntensity:.18}));return J.position.set(V,.115,Y),J.castShadow=!0,ct.add(J),J},I=X(L[0],w.x-.9,w.z),F=X(L[1],w.x+.15,w.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,V],Y)=>{X(L[(Y+2)%L.length],w.x+N,w.z+V)});let H=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,V)=>{let Y=qt({...N,scale:.98}),J=1.55,ce=w.x+Math.cos(N.ang)*J,q=w.z+Math.sin(N.ang)*J;return Y.position.set(ce,0,q),Y.rotation.y=Math.atan2(w.x-ce,w.z-q),Y.userData.root.position.y=-.3,Y.userData.legL.rotation.x=-.78,Y.userData.legR.rotation.x=-.78,ct.add(Y),{mesh:Y,x:ce,z:q,phase:V*1.5}});Ps.marbles={center:w,kids:H,shooterMarble:I,targetMarble:F},Ps.chickenFights=[],[{center:We(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:We(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let V=qt({...N.a,scale:1.02}),Y=qt({...N.b,scale:1.02});V.rotation.y=0,Y.rotation.y=Math.PI,[V,Y].forEach(J=>{J.userData.legR.rotation.x=-1.32,J.userData.legR.rotation.z=-.45,J.userData.armL.rotation.x=-.95,J.userData.armR.rotation.x=-.95,J.userData.armL.rotation.z=-.22,J.userData.armR.rotation.z=.22}),ct.add(V,Y),Ps.chickenFights.push({center:N.center,kidA:V,kidB:Y,phase:N.phase})})}function qM(i,e){let t=Ps.fireworks;if(t){for(let E of t.fountainSparks){let x=(e*1.85+E.seed)%1,v=.56+Math.sin(x*Math.PI)*E.maxH,b=x*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*b,v,t.fountPos.z+Math.sin(E.ang+e*1.4)*b),E.mesh.scale.setScalar(Math.max(.15,(1-x)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let o=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(o<.9){let E=Math.min(1,o/.45);u.position.set(l+(h-l)*E,0,c+(d-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(o<1.55){let E=(o-.9)/.65;u.position.set(h+(l-h)*E,0,d+(c-d)*E),u.rotation.y=Math.PI;let x=Math.sin(e*18);u.userData.root.position.y=Math.abs(x)*.16,u.userData.legL.rotation.x=x*.78,u.userData.legR.rotation.x=-x*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=o>2.55?Math.max(0,Math.sin((o-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=o>=1.5&&o<1.9;if(t.etjGroundFlash.visible=f,f){let E=(o-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=o>=1.72&&o<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(o-1.72)/.8299999999999998,x=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+x*(y-.5),t.etjPos.z)}let p=o>=2.55&&o<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let x=(o-2.55)/1.7000000000000002,v=(1-Math.pow(1-x,2.2))*E.speed,b=x*x*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*v,y+E.dir.y*v-b,t.etjPos.z+E.dir.z*v),E.mesh.scale.setScalar(Math.max(.15,(1-x*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-x*x)}let m=o>=1.35&&o<2.65,M=o>=1.85&&o<4.15;for(let E of t.watchers){let x=E.mesh.userData;m?(x.armL.rotation.x=-2.35,x.armR.rotation.x=-2.35,x.armL.rotation.z=-.35,x.armR.rotation.z=.35):(x.armL.rotation.x=p?-2.7:-.25,x.armR.rotation.x=p?-2.7:-.25,x.armL.rotation.z=p?.45:.15,x.armR.rotation.z=p?-.45:-.15),x.headGroup.rotation.x=M?-.48:0;let v=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;x.root.position.y=v}}let n=Ps.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,o=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(o.x-n.center.x)*.62,c=n.center.z+(o.z-n.center.z)*.62,h=n.center.x+(n.center.x-o.x)*.08,d=n.center.z+(n.center.z-o.z)*.08,u=n.center.x+(n.center.x-o.x)*.55,f=n.center.z+(n.center.z-o.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of Ps.chickenFights){let r=(e+s.phase)%2.2,a=1.25,o=0,l=0;if(r<1.1){let c=r/1.1;a=1.25-c*.72,o=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,o=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;a=.53+c*.72,o=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=o,s.kidB.userData.root.position.y=o,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function YM(i){ni.barsPlayers=[],ni.ringsPlayer=null,ni.spectators=[];let e=rt&&rt.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=We(t.u,t.v,i),a=2.26*(t.scale||1.12),o=qt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;o.position.set(s.x,c,s.z),o.rotation.y=0,o.userData.armL.rotation.z=-.3,o.userData.armR.rotation.z=.3,ct.add(o),ni.barsPlayers.push({mesh:o,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=qt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),ni.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=We(n.u,n.v,i),r=n.scale||1,a=s.x-2.4*r,o=s.z,l=1.92*r,c=qt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(a,d,o),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),ni.barsPlayers.push({mesh:c,baseX:a,baseY:d,baseZ:o,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=qt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(u,m,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),ni.ringsPlayer={mesh:y,baseX:u,baseY:m,baseZ:f};let M=qt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,f+2.35),M.rotation.y=Math.PI,ct.add(M),ni.spectators.push({mesh:M,phase:2.1})}}function $M(i,e){for(let n of ni.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ni.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ni.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function ZM(i){Gn.grannies=[],Gn.iceBuyerKid=null,Gn.coalTrikes=[],Gn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((o,l)=>{let c=$p(o.variant),h=We(o.u,o.v,i);c.position.set(h.x,0,h.z),c.rotation.y=o.rotY,ct.add(c),Gn.grannies.push({mesh:c,phase:l*1.6})});let t=qt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=We(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Gn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((o,l)=>{let c=We(o.u1,o.v1,i),h=We(o.u2,o.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=Zp(o.shirt);ct.add(u),Gn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:o.startT,dir:o.dir,lane:o.lane,speedMps:o.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((o,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?qt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Jp({...c,scale:c.isElder?.94:1}),u=We(o.u1,o.v1,i),f=We(o.u2,o.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;ct.add(d),Gn.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:o.t,dir:o.dir,lane:o.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function JM(i,e){for(let t of Gn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Gn.iceBuyerKid){let t=Gn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Gn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of Gn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function KM(i){zu.length=0;let e=(rt&&rt.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=We(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,o)=>{let l=a.kind==="child"?qt({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):Yp({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let d=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,ct.add(l),zu.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:d,phase:o*1.35})})}function jM(i,e){for(let t of zu){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ii={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},QM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],ev=(()=>{let i={};return Object.keys(ii).forEach(e=>{i[e]=[]}),QM.forEach(([e,t])=>{let n=ii[e],s=ii[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function Rm(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ii)){let a=Math.hypot(r.u-i,r.v-e);a<n&&(n=a,t=s)}return t}function tv(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ii).forEach(o=>{t[o]=1/0}),t[i]=0;;){let o=null,l=1/0;for(let c of Object.keys(ii))!s.has(c)&&t[c]<l&&(l=t[c],o=c);if(!o||o===e)break;s.add(o);for(let c of ev[o]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=o)}}let r=[],a=e;for(;a&&(r.push(a),a!==i);)a=n[a];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function Am(i){if(!rt)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(rt.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let a=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!a)return;let o=n[r.id]||Rm(r.u,r.v),l=ii[o],c=We(l.u,l.v,i),h=We(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:a,nodeId:o,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let a=ii[r.nodeId];a&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:We(a.u,a.v,i),lookPos:We(r.lookU,r.lookV,i)})}),e}function Sc(i){let e=[...xt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Cm(i){return xt.agents.find(e=>e.id===i)||null}function Ic(){if(!rt||!xt.agents.length)return;let i=rt.meta.worldSize||600;xt.stops=Am(i),xt.agents.forEach(e=>{if(e.targetStop){let t=xt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}Sc(e),Ir(e)}),Hs()}function Ku(i){if(!i||!xt.stops.length)return;i.queue.length||Sc(i);let e=i.queue.shift();i.queue.length||Sc(i),i.nextPreviewStop=i.queue[0]||null;let t=rt.meta.worldSize||600,n=dc(i.pos.x,i.pos.z,t),s=i.currentNodeId||Rm(n.u,n.v),r=tv(s,e.nodeId),a=[];r.forEach((o,l)=>{let c=ii[o];if(!c)return;let h=We(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:o})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Ir(i),xt.followedId===i.id&&Hs()}function Ir(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=Ts(i.name),s=Ts(e),r=xt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">${n}</span><span>${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Hs(){xt.agents.forEach(Ir);let i=document.getElementById("roamerHud");if(!i)return;let e=xt.followedId?Cm(xt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=Ts(e.targetStop?e.targetStop.label:"大院街区"),n=Ts(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`🚶 ${Ts(e.name)}`:e.isMine?`✨ 我的小人 · ${Ts(e.name)}`:`🚶 老街坊 · ${Ts(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,o=ss()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=xt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${xt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${o}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),d=document.getElementById("btnRoamerOpenMine"),u=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{Ku(e)}),h&&(h.onclick=()=>{let f=xt.agents.findIndex(y=>y.id===e.id),g=xt.agents[(f+1)%xt.agents.length];g&&Ns(g.id)}),d&&(d.onclick=()=>{Wu()}),u&&(u.onclick=()=>{Lr()})}function Ns(i=wc){let e=Cm(i)||xt.agents[0];if(!e||!e.mesh)return;Ot!=="orbit"&&rs("orbit"),si(),xt.followedId=e.id,Nc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;Ui([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Hs();let n=e.name;Gt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Lr(i=!1){xt.followedId&&(xt.followedId=null,(Rc==="lm_roamer"||Rc==="lm_my_roamer")&&Nc(""),Hs(),i||Gt("已退出跟拍，大家会继续在大院里自由溜达"))}function Pm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:a}){let o=Tu(n?"admin":t);ct.add(o);let l=ii[r]||ii.ew_7,c=We(l.u,l.v,a),h=new G(c.x,0,c.z);o.position.copy(h);let d=document.createElement("button");d.className="roamer-pin",d.title=`点击跟着「${e}」逛大院`,d.onclick=f=>{f.stopPropagation(),Ns(i)},document.body.appendChild(d);let u={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:o,pinEl:d,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(Sc(u),n){let f=u.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(f>0){let[g]=u.queue.splice(f,1);u.queue.unshift(g)}}return Ku(u),u}function Im(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function nv(i){xt.agents.forEach(Im),xt.agents=[],xt.stops=Am(i);let e=Pm({id:wc,name:"小强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});xt.agents.push(e),Ni&&Array.isArray(Ni.roamers)&&Lm(Ni.roamers)}function Lm(i=[]){if(!rt)return;let e=rt.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(o=>o&&!o.hidden).slice(0,20),n=ss();n&&!t.some(o=>o.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(qo(null),n=null));let s=n?n.id:null,r=new Set(t.map(o=>o.id)),a=[];xt.agents.forEach(o=>{o.isAdmin||r.has(o.id)?a.push(o):(xt.followedId===o.id&&(xt.followedId=null),Im(o))}),xt.agents=a,t.forEach((o,l)=>{let c=!!(s&&o.id===s);c&&n&&(n.name!==o.name||n.style!==o.style)&&qo({...n,name:o.name,style:o.style});let h=xt.agents.find(d=>d.id===o.id);if(h){if(h.name=o.name,h.isMine=c,h.style!==o.style){h.style=o.style;let d=h.pos.clone(),u=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let f=Tu(o.style);f.position.copy(d),f.rotation.y=u,ct.add(f),h.mesh=f}Ir(h)}else{let d=am[l%am.length],u=Pm({id:o.id,name:o.name,style:o.style,isAdmin:!1,isMine:c,spawnNodeId:d,W:e});xt.agents.push(u)}}),Bc(),Hs(),Qu()}function iv(i,e){let t=(n,s,r)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,r)};for(let n of xt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,a=n.pos.x,o=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Ir(n),xt.followedId===n.id&&Hs();else{let h=c.x-n.pos.x,d=c.z-n.pos.z,u=Math.hypot(h,d),f=n.speed*i;if(u<=f+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Ir(n),xt.followedId===n.id&&Hs());else{n.pos.x+=h/u*f,n.pos.z+=d/u*f;let y=Math.atan2(h,d);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&Ku(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(xt.followedId===n.id&&Ot==="orbit"){let c=n.pos.x-a,h=n.pos.z-o;sn?(sn.endPos.x+=c,sn.endPos.z+=h,sn.endLook.x+=c,sn.endLook.z+=h):(At.position.x+=c,At.position.z+=h,Bt.target.x+=c,Bt.target.z+=h)}}}var Bi=document.getElementById("roamerLoginOverlay"),lm=document.getElementById("closeRoamerModalBtn"),xc=document.getElementById("roamerModalTitle"),yc=document.getElementById("roamerModalSub"),pi=document.getElementById("roamerNameInput"),Tc=document.getElementById("roamerStyleGrid"),ts=document.getElementById("btnRoamerSave"),br=document.getElementById("btnRoamerFollowMine"),ns=document.getElementById("btnRoamerLeave"),bc=["blue","red","orange","purple","khaki","green"],Dr="blue",Rr=!1;function Dm(){Tc&&(Tc.innerHTML=bc.map(i=>{let e=bs[i];return`
      <button type="button" class="roamer-style-chip ${i===Dr?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Wu(){if(!Bi)return;let i=ss();if(i)xc&&(xc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),yc&&(yc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),pi&&(pi.value=i.name||""),Dr=bc.includes(i.style)?i.style:"blue",ts&&(ts.textContent="💾 保存修改"),br&&(br.style.display="inline-flex"),ns&&(ns.style.display="inline-flex");else{if(xc&&(xc.textContent="🚶 报到入园 · 起个名字去溜达"),yc&&(yc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),pi){let e=document.getElementById("ugcHomeName");pi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Dr=bc[Math.floor(Math.random()*bc.length)],ts&&(ts.textContent="🚶 登录并出发溜达"),br&&(br.style.display="none"),ns&&(ns.style.display="none")}Dm(),Bi.classList.add("open"),setTimeout(()=>{pi&&pi.focus()},60)}function Bs(){Bi&&Bi.classList.remove("open")}Tc&&Tc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Dr=e.getAttribute("data-rstyle"),Dm())});lm&&(lm.onclick=Bs);Bi&&Bi.addEventListener("click",i=>{i.target===Bi&&Bs()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Bi&&Bi.classList.contains("open")&&Bs()});br&&(br.onclick=()=>{let i=ss();Bs(),i&&Ns(i.id)});ts&&(ts.onclick=async()=>{if(Rr)return;let i=pi?pi.value.trim():"";if(i.length<1||i.length>12){Gt("请给自己起个名字（1~12个字）"),pi&&pi.focus();return}let e=ss();Rr=!0,ts.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Dr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");qo({...e,name:n.item.name,style:n.item.style}),await jt.reload(!0),Bs(),Ns(e.id),Gt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Dr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");qo({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await jt.reload(!0),Bs(),Ns(n.item.id),Gt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){Gt(`操作失败：${t.message}`)}finally{Rr=!1,ts.disabled=!1}});ns&&(ns.onclick=async()=>{let i=ss();if(!(!i||Rr)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){Rr=!0,ns.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}qo(null),xt.followedId===i.id&&Lr(!0),await jt.reload(!0),Bs(),Gt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){Gt(`退出失败：${e.message}`)}finally{Rr=!1,ns.disabled=!1}}});function sv(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Xt;t.setAttribute("position",new ln(e,3));let n=new lr({color:16777215,size:2.3,transparent:!0,opacity:.85});is=new Qr(t,n),is.visible=!1,zn.add(is)}function ju(i,e=!1){Pc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;zn.background.setHex(n.sky),zn.fog.color.setHex(n.sky),zn.fog.density=n.fogDensity,Ln.color.setHex(n.sunColor),Ln.intensity=n.sunInt,Ln.position.set(...n.sunPos),_c.color.setHex(n.hemiSky),_c.groundColor.setHex(n.hemiGround),_c.intensity=n.hemiInt,Fu&&Fu.material.color.setHex(n.snow?15199730:15196105),Kt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Kt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),ku.forEach(r=>{r.emissiveIntensity=n.emissive}),Gu.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Kt.foliageMaterials.forEach((r,a)=>{n.foliageMode==="autumn"?r.color.setHex(s[a%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Kt.snowMeshes.forEach(r=>{r.visible=n.snow}),is&&(is.visible=n.snow),ym&&ym.setSeason(i),e||Gt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var Yo=document.getElementById("pinLayer"),Xu=[];function Hm(i,e){let t=0,n=0,s=r=>{let a=performance.now();a-n<260||(n=a,t=0,e(r))};i.addEventListener("dblclick",r=>{r.stopPropagation(),s(r)}),i.addEventListener("click",r=>{r.stopPropagation();let a=performance.now();a-t<=480&&a-n>=260?s(r):t=a})}function Lc(){if(Yo.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Xu.length=0,!rt)return;let i=rt.meta.worldSize||600;rt.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.title="双击查看建筑记忆或填写标注",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,Hm(n,()=>{Ot==="ugc"?jt.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(Jo(e),$u(e))}),Yo.appendChild(n);let{x:s,z:r}=We(e.u,e.v,i);Xu.push({el:n,pos:new G(s,(e.height||10)+5.5,r),building:e})})}function rv(i){for(Ni=i||{homes:[],props:[]};Ss.children.length;)Ss.remove(Ss.children[0]);if(Mc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),Mc.length=0,!rt)return;let e=rt.meta.worldSize||600;(Ni.props||[]).forEach(t=>{if(t.hidden)return;let n=Kp(t,e,Kt);Ss.add(n)}),(Ni.homes||[]).forEach(t=>{if(t.hidden)return;let n=jp(t,e);Ss.add(n);let s=vr(t.avatar),r=document.createElement("button");r.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;r.title="双击查看或修改家庭标注",r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,Hm(r,()=>{jt.openHomeDetail(t);let{x:c,z:h}=We(t.u,t.v,e);Ui([c+28,28,h+34],[c,(t.y||4)*.6,h])}),Yo.appendChild(r);let{x:o,z:l}=We(t.u,t.v,e);Mc.push({el:r,pos:new G(o,(Number(t.y)||4.2)+2.6,l),item:t})}),Lm(Ni.roamers||[]),ju(Pc,!0),Qu()}function ov(){let i=window.innerWidth,e=window.innerHeight,t=new G;for(let n of xt.agents)if(!(!n.pinEl||!n.mesh))if(Ot!=="orbit"&&Ot!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(At),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!Sm){Yo.style.display="none";return}Yo.style.display="block";for(let n of Xu){if(t.copy(n.pos).project(At),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of Mc){if(t.copy(n.pos).project(At),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Vn=document.getElementById("memoryCard"),Ls=document.getElementById("photoLightbox"),av=document.getElementById("lightboxImg"),lv=document.getElementById("lightboxCaption"),fn=null,bn=[],mi=0;function Dc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),a=bn[mi]||bn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let o=bn.length>1;t.style.display=o?"block":"none",n.style.display=o?"block":"none",s.style.display=o?"inline-block":"none",s.textContent=`${mi+1} / ${bn.length}`,r.innerHTML="",r.style.display=o?"flex":"none",o&&bn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===mi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{mi=c,Dc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{bn.length<=1||(mi=(mi-1+bn.length)%bn.length,Dc())};document.getElementById("btnNextPhoto").onclick=()=>{bn.length<=1||(mi=(mi+1)%bn.length,Dc())};document.getElementById("memPhoto").onclick=()=>{let i=bn[mi];i&&(av.src=i.src,lv.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Ls.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Ls.classList.remove("open");Ls.addEventListener("click",i=>{i.target===Ls&&Ls.classList.remove("open")});function Jo(i){fn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Vn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?bn=e.photos:e.photo?bn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:bn=[],mi=0,t&&(t.style.display=bn.length>0?"block":"none"),bn.length>0&&Dc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),r=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=r?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Vn.classList.add("open")}var cm=document.getElementById("btnMemAdminRename"),hm=document.getElementById("btnMemAdminDelPin");cm&&(cm.onclick=async()=>{if(!fn)return;let i=fn.pinLabel||fn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){Gt("标签名称需为 1~20 字");return}await Gm(fn.id,t)&&Jo(fn)});hm&&(hm.onclick=async()=>{if(!fn)return;if(!!(fn.showPin||fn.pinLabel)){if(!window.confirm(`确认删除地图上「${fn.pinLabel||fn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await Om(fn.id)&&(Vn.classList.remove("open"),si())}else await km(fn.id)&&Jo(fn)});document.getElementById("closeMemoryBtn").onclick=()=>{Vn.classList.remove("open"),si()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ls.classList.contains("open")?Ls.classList.remove("open"):Vn.classList.contains("open")?Vn.classList.remove("open"):Ot==="ugc"&&rs("orbit"),jt.closeDetail())});var um=document.getElementById("btnMarkHomeHere");um&&(um.onclick=()=>{let i=fn;Vn.classList.remove("open"),rs("ugc"),i&&jt.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function si(){Tm=null,Wo&&(zn.remove(Wo),Wo=null)}function $o(i){si(),Tm=i;let e=vc.get(i);e&&(Wo=new wo(e,14175285),zn.add(Wo))}var Rs=new vo,Ar=new Pe,Cr={x:0,y:0,button:-1},gi=new Map,Zo=!1,wr=0;function Nm(){Lr(!0),Ot==="walk"&&rs("orbit"),si(),Nc("lm_all"),Ui([12,565,445],[12,0,-4]),Gt("已显示全院全景")}zt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});zt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});zt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});zt.domElement.addEventListener("pointerdown",i=>{if(sn=null,Cr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size>=2){Zo=!0,be.dragging=!1;let e=Array.from(gi.values());wr=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else Zo=!1,Ot==="walk"&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY);return}Ot==="walk"&&(i.button===0||i.button===1)&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY)});zt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&gi.has(i.pointerId)&&(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ot==="walk"&&gi.size===2)){let e=Array.from(gi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(wr>0&&Math.abs(t-wr)>1.5){let n=wr/Math.max(10,t);be.firstPerson?be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov*n)):be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*n)),wr=t}return}if(Ot==="walk"&&be.dragging){let e=i.clientX-be.lastX,t=i.clientY-be.lastY;be.lastX=i.clientX,be.lastY=i.clientY,be.yaw-=e*.0055,be.pitch=Math.max(-.55,Math.min(.35,be.pitch-t*.0035))}});var Bm=i=>{i.pointerType==="touch"?(gi.delete(i.pointerId),gi.size<2&&(wr=0),gi.size===0&&(be.dragging=!1,setTimeout(()=>{Zo=!1},120))):be.dragging=!1,i.button===2&&Cr.button===2&&Math.hypot(i.clientX-Cr.x,i.clientY-Cr.y)<=8&&i.target===zt.domElement&&Nm()};window.addEventListener("pointerup",Bm);window.addEventListener("pointercancel",Bm);var qu=0,dm=0,fm=0,Yu=0;function Um(i,e){let t=performance.now();t-Yu<260||(Yu=t,qu=0,cv(i,e))}zt.domElement.addEventListener("dblclick",i=>{i.button!==0||Zo||Um(i.clientX,i.clientY)});function cv(i,e){if(document.body.classList.contains("is-zen-preview"))return;let t=zt.domElement.getBoundingClientRect();if(Ar.x=(i-t.left)/t.width*2-1,Ar.y=-((e-t.top)/t.height)*2+1,Rs.setFromCamera(Ar,At),Ot==="ugc"){if(jt.getActiveTab()==="home"){let o=Rs.intersectObjects(es.children,!0);if(o.length>0){let l=o[0].object;for(;l&&!l.userData.kind;)l=l.parent;if(l&&l.userData.kind==="building"){let c=l.userData.item,h=o[0].point,{u:d,v:u}=dc(h.x,h.z,rt.meta.worldSize);$o(c.id),jt.handleMapPick({u:d,v:u,y:(c.height||4)+.4,buildingName:c.name});return}}}let a=Rs.intersectObjects($t.children,!0);if(a.length>0){let o=a[0].point,{u:l,v:c}=dc(o.x,o.z,rt.meta.worldSize);if(jt.handleMapPick({u:l,v:c,y:.4,buildingName:""}))return}return}let n=Rs.intersectObjects(Ss.children,!0);if(n.length>0){let r=n[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="ugc_home"){Vn.classList.remove("open"),jt.openHomeDetail(r.userData.item);return}if(r&&r.userData.kind==="ugc_prop"){Vn.classList.remove("open"),jt.openPropDetail(r.userData.item);return}}let s=Rs.intersectObjects(es.children,!0);if(s.length>0){let r=s[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="building"){let a=r.userData.item;jt.closeDetail(),$o(a.id),Jo(a);return}}}zt.domElement.addEventListener("click",i=>{if(i.button!==0||Zo||Math.hypot(i.clientX-Cr.x,i.clientY-Cr.y)>9)return;let e=performance.now();if(e-qu<=480&&e-Yu>=260&&Math.hypot(i.clientX-dm,i.clientY-fm)<=24){Um(i.clientX,i.clientY);return}if(qu=e,dm=i.clientX,fm=i.clientY,Ot==="orbit"&&(si(),jt.closeDetail()),Ot==="walk"){let n=zt.domElement.getBoundingClientRect();Ar.x=(i.clientX-n.left)/n.width*2-1,Ar.y=-((i.clientY-n.top)/n.height)*2+1,Rs.setFromCamera(Ar,At);let s=Rs.intersectObjects($t.children,!0);if(s.length>0){let r=s[0].point,a=rt.meta.worldSize/2-8;be.targetPoint=new G(Math.max(-a,Math.min(a,r.x)),0,Math.max(-a,Math.min(a,r.z)))}}});var hv=document.getElementById("walkHint");function rs(i){if(i!=="orbit"&&Lr(!0),Ot=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),jt.show(i==="ugc"),hv.style.display=i==="walk"?"flex":"none",i==="walk")Bt.enabled=!1,Vn.classList.remove("open"),jt.closeDetail(),si(),be.mesh&&(be.mesh.visible=!be.firstPerson,be.mesh.position.copy(be.pos)),Gt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Bt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(At.fov-e)>.1&&(At.fov=e,At.updateProjectionMatrix()),be.targetPoint=null,be.mesh&&(be.mesh.visible=!1),i==="ugc"?(Vn.classList.remove("open"),jt.closeDetail(),Gt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):si()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>rs(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(be.firstPerson=!be.firstPerson,be.mesh&&Ot==="walk"&&(be.mesh.visible=!be.firstPerson),!be.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(At.fov-i)>.1&&(At.fov=i,At.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=be.firstPerson?"切第三人称小人":"切第一人称视角"};function Hc(i){if(Ot==="walk")if(be.firstPerson)be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov+i*5));else{let e=i>0?1.22:.82;be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Hc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Hc(1);zt.domElement.addEventListener("wheel",i=>{if(sn=null,Ot!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Hc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!0,be.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!0,be.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!0,be.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!0,be.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!1)});function Ui(i,e){if(Ot==="walk"){be.pos.set(e[0],0,e[2]+18),be.targetPoint=null;return}sn={startPos:At.position.clone(),endPos:new G(...i),startLook:Bt.target.clone(),endLook:new G(...e),t:0}}function $u(i,e=!0){if(!i)return;let{x:t,z:n}=We(i.u,i.v,rt.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,r*.95+16)),o=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));Ui([t+o,l,n+a],[t,s*.42,n]),e&&Ot!=="walk"&&$o(i.id)}var Rc="lm_all";function Nc(i){Rc=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Bc(){let i=document.getElementById("landmarkBar");if(!i||!rt)return;i.innerHTML="";let e=rt.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,a,o,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Rc===r?" active":""),d.dataset.lmId=r,d.title=o,d.innerHTML=`<span>${a}</span><span>${o}</span>`,d.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Lr(!0),Nc(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(rt.landmarks||[]).forEach((r,a)=>{let o=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(o=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",o,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(si(),Pr.length>0)){let c=Pr[0].mesh.position;Ui([c.x+30,22,c.z+34],[c.x,2.2,c.z]),Gt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){$u(l,!0);return}Ui(r.cam,r.look),Ot!=="walk"&&$o(l.id);return}si(),Ui(r.cam,r.look)}),a===0){s("lm_roamer","🚶","跟着小强溜达",!1,()=>{xt.followedId===wc?Lr():Ns(wc)},"is-roamer");let c=ss(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let d=ss();d?xt.followedId===d.id?Wu():Ns(d.id):Wu()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let a=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",o=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${r.id}`;s(l,"📌",o,!0,()=>{$u(r,!0)})})}var Ds=document.getElementById("landmarkBar"),pm=document.getElementById("lmScrollLeft"),mm=document.getElementById("lmScrollRight");pm&&Ds&&(pm.onclick=()=>{Ds.scrollBy({left:-260,behavior:"smooth"})});mm&&Ds&&(mm.onclick=()=>{Ds.scrollBy({left:260,behavior:"smooth"})});Ds&&Ds.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ds.scrollLeft+=i.deltaY*.9)},{passive:!1});var Ac=document.getElementById("toggleSat");function uv(){if(!pn||!pn.userData||pn.userData.satLoaded)return;pn.userData.satLoaded=!0;let e=new go().load(pn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=pt,e.anisotropy=4,pn.material.map=e,pn.material.needsUpdate=!0}function Fm(){let i=Ec&&Xo>.01;Ac&&(Ac.checked=i),pn&&(i&&uv(),pn.material.opacity=Xo,pn.visible=i)}Ac&&Ac.addEventListener("change",i=>{Ec=i.target.checked,Ec&&Xo<=.01&&(Xo=.52),Fm(),Gt(Ec?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>ju(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{Sm=i.target.checked});var gm=document.getElementById("toggleBillboards");gm&&gm.addEventListener("change",i=>{Bu=i.target.checked,Kt.billboards.forEach(e=>{e.visible=Bu})});var xm=null;function Gt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(xm),xm=setTimeout(()=>e.classList.remove("show"),2600)}function Qu(){if(!rt)return;let i=(Ni.homes||[]).filter(s=>!s.hidden).length,e=(Ni.props||[]).filter(s=>!s.hidden).length,t=xt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${rt.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function dv(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let r=new Map(t.buildings.map((a,o)=>[a.id,o]));return Object.entries(s).forEach(([a,o])=>{!o||typeof o!="object"||(r.has(a)?t.buildings[r.get(a)]=o:t.buildings.push(o))}),t}var jt=tm({showToast:Gt,onUgcChanged:i=>rv(i),onCloseMode:()=>rs("orbit"),onOpenUgcMode:()=>rs("ugc"),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=We(i,e,rt.meta.worldSize||566);Ui([t+28,30,n+34],[t,3,n])}});async function ed(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return Gt("请先登录管理员后台后再操作"),!1;if(!rt||!xi)return!1;let e=new Map((xi.buildings||[]).map(o=>[o.id,o])),t=new Set((rt.buildings||[]).map(o=>o.id)),n={};(rt.buildings||[]).forEach(o=>{let l=e.get(o.id);(!l||JSON.stringify(o)!==JSON.stringify(l))&&(n[o.id]=o)});let s=(xi.buildings||[]).filter(o=>!t.has(o.id)).map(o=>o.id),r=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await r.json().catch(()=>({}));if(!r.ok||!a.ok)return Gt(`云端同步失败：${a.error||r.status}`),!1;try{localStorage.setItem(Nu,JSON.stringify(rt))}catch{}return!0}function fv(){if(!rt)return[];let i=new Map((xi&&xi.buildings||[]).map(t=>[t.id,t])),e=[];return(rt.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),r=!!(n&&(n.showPin||n.pinLabel));!s&&!r||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function Om(i){if(!rt)return!1;let e=(rt.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await ed()?(Lc(),Ic(),Gt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function km(i){if(!rt)return!1;let e=(rt.buildings||[]).find(r=>r.id===i);if(!e)return!1;let t=(xi&&xi.buildings||[]).find(r=>r.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await ed()?(Lc(),Ic(),Gt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function Gm(i,e){if(!rt)return!1;let t=(rt.buildings||[]).find(r=>r.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await ed()?(Lc(),Bc(),Ic(),Gt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var IS=nm({showToast:Gt,onAdminDataChanged:()=>jt.reload(!0),onLocateUV:(i,e)=>{if(!rt)return;let{x:t,z:n}=We(i,e,rt.meta.worldSize||566);Ui([t+28,30,n+34],[t,3,n])},getBuildingPins:fv,onDeleteBuildingPin:Om,onRestoreBuildingPin:km,onRenameBuildingPin:Gm,onAdminAuthChanged:()=>{fn&&Vn.classList.contains("open")&&Jo(fn)}}),ym=sm({showToast:Gt}),_m=new bo,Du=0;function zm(){var t;requestAnimationFrame(zm);let i=Math.min(.05,_m.getDelta()),e=_m.getElapsedTime();if(sn){sn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,sn.t),3);At.position.lerpVectors(sn.startPos,sn.endPos,n),Bt.target.lerpVectors(sn.startLook,sn.endLook,n),sn.t>=1&&(sn=null)}if(Ot==="walk"){let n=24*i,s=new G(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),r=new G(Math.cos(be.yaw),0,-Math.sin(be.yaw)),a=new G;be.keys.w&&a.add(s),be.keys.s&&a.sub(s),be.keys.a&&a.sub(r),be.keys.d&&a.add(r);let o=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),be.pos.add(a),be.mesh.rotation.y=Math.atan2(a.x,a.z),o=!0;else if(be.targetPoint){let c=be.targetPoint.clone().sub(be.pos),h=c.length();h<1.2?be.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),be.pos.add(c),be.yaw=Math.atan2(-c.x,-c.z),be.mesh.rotation.y=Math.atan2(c.x,c.z),o=!0)}if(be.mesh&&be.mesh.userData&&be.mesh.userData.legL){let c=be.mesh.userData,h=o?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=rt==null?void 0:rt.meta)==null?void 0:t.worldSize)||600)/2-8;if(be.pos.x=Math.max(-l,Math.min(l,be.pos.x)),be.pos.z=Math.max(-l,Math.min(l,be.pos.z)),be.mesh&&be.mesh.position.copy(be.pos),be.firstPerson){be.fpFov+=(be.targetFpFov-be.fpFov)*Math.min(1,i*10),Math.abs(At.fov-be.fpFov)>.05&&(At.fov=be.fpFov,At.updateProjectionMatrix()),At.position.set(be.pos.x,3.2,be.pos.z);let c=new G(be.pos.x-Math.sin(be.yaw)*20,3.2+Math.sin(be.pitch)*14,be.pos.z-Math.cos(be.yaw)*20);At.lookAt(c)}else{be.camDist+=(be.targetCamDist-be.camDist)*Math.min(1,i*10);let c=be.camDist,d=c*.48+1.4-be.pitch*(c*.55);At.position.set(be.pos.x+Math.sin(be.yaw)*c,Math.max(2.6,d),be.pos.z+Math.cos(be.yaw)*c),At.lookAt(be.pos.x,3,be.pos.z)}}else Bt.update();for(let n of Vo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,a,o,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,o=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,o=(m.z-p.z)*n.dir}let c=Math.hypot(a,o)||1,h=-o/c,d=a/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,o);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(FM(i,e),kM(i,e),zM(i,e),WM(i,e),qM(i,e),$M(i,e),JM(i,e),jM(i,e),iv(i,e),Du+=i,Du>.42&&Kt.smokeEmitters.length>0){Du=0;for(let n of Kt.smokeEmitters){let s=new R(new dn(2.1,1),new U({color:Pc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Uu.add(s),gc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=gc.length-1;n>=0;n--){let s=gc[n];if(s.age+=i,s.age>=s.life){Uu.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),gc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Kt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),is&&is.visible){let n=is.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,a,r)}n.needsUpdate=!0}ov(),zt.render(zn,At)}var Vm=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Vm&&document.body.classList.add("is-touch");var As=document.getElementById("hudTopleft"),Cs=document.getElementById("btnHudCollapse"),Hu=document.getElementById("controlTipText"),Sr=document.getElementById("btnTouchGestureMode"),Em=document.getElementById("btnTouchZoomIn"),Mm=document.getElementById("btnTouchZoomOut"),vm=document.getElementById("btnTouchOverview"),Zu="rotate";function pv(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Wm(i=!1){let e=Zu==="pan";Bt.touches=e?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},Sr&&(Sr.classList.toggle("is-pan",e),Sr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',Sr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Hu&&(Vm||pv()?Hu.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Hu.textContent="左键拖动平移 · 双击建筑/标签查看填写 · 中键旋转 · 滚轮缩放 · 右键全览"),i||Gt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Xm(i){if(Ot==="walk"){Hc(i<1?-1:1);return}sn=null;let e=At.position.clone().sub(Bt.target),t=Math.max(Bt.minDistance,Math.min(Bt.maxDistance,e.length()*i));e.setLength(t);let n=Bt.target.clone().add(e);sn={startPos:At.position.clone(),endPos:n,startLook:Bt.target.clone(),endLook:Bt.target.clone(),t:0}}Sr&&(Sr.onclick=()=>{Zu=Zu==="rotate"?"pan":"rotate",Wm(!1)});Em&&(Em.onclick=()=>Xm(.74));Mm&&(Mm.onclick=()=>Xm(1.35));vm&&(vm.onclick=()=>Nm());Cs&&As&&(Cs.onclick=i=>{i.stopPropagation();let e=As.classList.toggle("is-collapsed");Cs.classList.toggle("active",!e)},document.addEventListener("pointerdown",i=>{As.classList.contains("is-collapsed")||As.contains(i.target)||Cs.contains(i.target)||(As.classList.add("is-collapsed"),Cs.classList.remove("active"))}));var bm=document.getElementById("btnZenFullscreen"),wm=document.getElementById("btnExitZen"),Is=!1;function td(){return document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement||null}function mv(){As&&As.classList.add("is-collapsed"),Cs&&Cs.classList.remove("active");let i=document.getElementById("audioPanel");i&&i.classList.remove("open"),Vn.classList.remove("open"),jt.closeDetail(),Ot==="ugc"&&rs("orbit"),document.body.classList.add("is-zen-preview"),Is=!1;let e=document.documentElement,t=e.requestFullscreen||e.webkitRequestFullscreen||e.msRequestFullscreen;if(t&&!td())try{let n=t.call(e);Is=!0,n&&typeof n.catch=="function"&&n.catch(()=>{Is=!1})}catch{Is=!1}setTimeout(os,80)}function nd(){if(document.body.classList.remove("is-zen-preview"),Is=!1,td()){let i=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen;if(i)try{let e=i.call(document);e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}setTimeout(os,80)}bm&&(bm.onclick=()=>{document.body.classList.contains("is-zen-preview")?nd():mv()});wm&&(wm.onclick=()=>nd());var qm=()=>{!td()&&Is&&document.body.classList.contains("is-zen-preview")&&(document.body.classList.remove("is-zen-preview"),Is=!1),setTimeout(os,80)};document.addEventListener("fullscreenchange",qm);document.addEventListener("webkitfullscreenchange",qm);window.addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("is-zen-preview")&&nd()});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),be.keys[e]=!0,be.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),be.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function os(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;At.aspect=t,Ot==="walk"&&be.firstPerson||(At.fov=t<.85?52:42),At.updateProjectionMatrix(),zt.setSize(i,e),zt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Wm(!0)}window.addEventListener("resize",os);window.addEventListener("orientationchange",()=>{setTimeout(os,120),setTimeout(os,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",os);os();async function gv(){xi=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(xi)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let a=await r.json();if(a&&a.ok&&a.overrides){let o=a.overrides;Object.keys(o.buildings||{}).length+(o.deletedIds||[]).length>0&&(e=dv(xi,o),t=!0)}}}catch{}let n=localStorage.getItem(Nu);if(n&&!t)try{rt=JSON.parse(n)}catch{rt=e}else if(rt=e,t)try{localStorage.setItem(Nu,JSON.stringify(rt))}catch{}HM(rt),NM(),BM(),sv(),Bc(),Fm(),jt.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),zm()}gv().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});xv();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
