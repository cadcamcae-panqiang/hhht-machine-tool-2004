(()=>{var Gi=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Qm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function e0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function t0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){let i=nr("canvas");return i.style.display="block",i}function Zh(...i){let e="THREE."+i.shift();ir?ir("log",e,...i):console.log(e,...i)}function Hf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Hf(i);let e="THREE."+i.shift();if(ir)ir("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Hf(i);let e="THREE."+i.shift();if(ir)ir("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zr(...i){let e=i.join(" ");e in md||(md[e]=!0,nt(...i))}function Bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Jh(i,e){return(i%e+e)%e}function n0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function i0(i,e,t){return i!==e?(t-i)/(e-i):0}function Vr(i,e,t){return(1-t)*i+t*e}function s0(i,e,t,n){return Vr(i,e,1-Math.exp(-t*n))}function r0(i,e=1){return e-Math.abs(Jh(i,e*2)-e)}function o0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function a0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function l0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function c0(i,e){return i+Math.random()*(e-i)}function h0(i){return i*(.5-Math.random())}function u0(i){i!==void 0&&(gd=i);let e=gd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function d0(i){return i*js}function f0(i){return i*sr}function p0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function m0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function g0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uf(i,e){if(e.constructor===Float32Array)return i;let t=jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function x0(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:yd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Vc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function eh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function D0(i,e,t,n,s,r,a,o){let l;if(e.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ji,o),l===null)return null;pa.copy(o),pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:i}}function ma(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ha),i.getVertexPosition(l,ua),i.getVertexPosition(c,da);let h=D0(i,e,t,n,ha,ua,da,Pd);if(h){let f=new z;Ri.getBarycoord(Pd,ha,ua,da,f),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,l,c,f,new Pe)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,l,c,f,new Pe)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,l,c,f,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};Ri.getNormal(ha,ua,da,u.normal),h.face=u,h.barycoord=f}return h}function ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ya.fromBufferAttribute(o,s),$a.fromBufferAttribute(o,r),t.distanceSqToSegment(Ya,$a,oh,Dd)>n)return;oh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(oh);if(!(c<e.near||c>e.far))return{distance:c,point:Dd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Fd(i,e,t,n,s,r,a){let o=gh.distanceSqToPoint(i);if(o<t){let l=new z;gh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function eu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}function kd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function B0(i,e){let t=1-i;return t*t*e}function N0(i,e){return 2*(1-i)*i*e}function F0(i,e){return i*i*e}function Wr(i,e,t,n){return B0(i,e)+N0(i,t)+F0(i,n)}function U0(i,e){let t=1-i;return t*t*t*e}function O0(i,e){let t=1-i;return 3*t*t*i*e}function k0(i,e){return 3*(1-i)*i*i*e}function G0(i,e){return i*i*i*e}function Xr(i,e,t,n,s){return U0(i,e)+O0(i,t)+k0(i,n)+G0(i,s)}function z0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=kf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Y0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let u=t;u<s;u+=t){let d=i[u],g=i[u+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ho(r,a,t,o,l,c,0),a}function kf(i,e,t,n,s){let r;if(s===sg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gd(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(fo(r),r=r.next),r}function ms(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ho(i,e,t,n,s,r,a){if(!i)return;!a&&r&&j0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?W0(i,n,s,r):V0(i)){e.push(l.i,i.i,c.i),fo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=X0(ms(i),e),ho(i,e,t,n,s,r,2)):a===2&&q0(i,e,t,n,s,r):ho(ms(i),e,t,n,s,r,1);break}}}function V0(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Gr(s,o,r,l,a,c,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(h,f,u),y=Math.max(o,l,c),p=Math.max(h,f,u),m=yh(d,g,e,t,n),M=yh(y,p,e,t,n),E=i.prevZ,x=i.nextZ;for(;E&&E.z>=m&&x&&x.z<=M;){if(E.x>=d&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Gr(o,h,l,f,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Gr(o,h,l,f,c,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=y&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&Gr(o,h,l,f,c,u,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Gr(o,h,l,f,c,u,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function X0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&zf(n,t,t.next,s)&&uo(n,s)&&uo(s,n)&&(e.push(n.i,t.i,s.i),fo(t),fo(t.next),t=i=s),t=t.next}while(t!==i);return ms(t)}function q0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tg(a,o)){let l=Vf(a,o);a=ms(a,a.next),l=ms(l,l.next),ho(a,e,t,n,s,r,0),ho(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=kf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(eg(c))}s.sort($0);for(let r=0;r<s.length;r++)t=Z0(s[r],t);return t}function $0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Z0(i,e){let t=J0(i,e);if(!t)return e;let n=Vf(t,i);return ms(n,n.next),ms(t,t.next)}function J0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);uo(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&K0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function K0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function j0(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function eg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Gf(i,e,t,n,s,r,a,o)}function tg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ng(i,e)&&(uo(i,e)&&uo(e,i)&&ig(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||dr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function zf(i,e,t,n){let s=Sa(Wt(i,e,t)),r=Sa(Wt(i,e,n)),a=Sa(Wt(t,n,i)),o=Sa(Wt(t,n,e));return!!(s!==r&&a!==o||s===0&&wa(i,t,e)||r===0&&wa(i,n,e)||a===0&&wa(t,i,n)||o===0&&wa(t,e,n))}function wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sa(i){return i>0?1:i<0?-1:0}function ng(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uo(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function ig(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Vf(i,e){let t=_h(i.i,i.x,i.y),n=_h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gd(i,e,t,n){let s=_h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function zd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function og(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ag(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Wd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ug(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=ug(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Yd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Qd(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bh(r[a],e,t,!0)}}function su(i,e,t,n){let s=Mg(n);switch(t){case zh:return i*e;case Wh:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case Qi:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pl:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Il:return Math.max(i,8)*Math.max(e,8)/2;case Dl:case Hl:case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Ho:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mg(i){switch(i){case Pn:case Uh:return{byteLength:1,components:1};case _r:case Oh:case ti:return{byteLength:2,components:1};case wl:case Sl:return{byteLength:2,components:4};case Qn:case bl:case ei:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var jn,Rn,ef,Sh,tf,Ro,yl,gr,ji,An,$t,gs,xr,Th,Rh,Ah,nf,xs,sf,rf,of,af,lf,cf,hf,uf,Ch,Ph,df,ff,pf,mf,gf,xf,yf,_f,Ef,Da,Ha,Ba,er,Na,Fa,Ua,Oa,_l,Mf,vf,di,Ih,Lh,Dh,Ao,Hh,Bh,Nh,Fh,ys,yr,El,Ml,ci,Cn,ka,cn,bf,Co,Tn,vl,Hi,Pn,Uh,Oh,_r,bl,Qn,ei,ti,wl,Sl,_s,kh,Gh,zh,Vh,ni,Ci,Bi,Wh,Tl,Qi,Rl,Al,Po,Io,Lo,Do,Cl,Pl,Il,Ll,Dl,Hl,Bl,Nl,Fl,Ho,Ul,Ol,kl,Gl,zl,Vl,Wl,Xl,ql,Yl,$l,Zl,Jl,Kl,jl,Ql,ec,tc,nc,ic,Bo,sc,qr,Ga,Pa,dh,fh,ph,mh,wf,rc,Sf,Ni,pt,Yr,$r,Rt,Ia,Tf,Rf,Af,Cf,Xh,Pf,If,qh,Yh,Lf,$h,Xn,tr,md,ir,Nf,Kn,xn,gd,js,sr,Qh,ru,Pe,Nn,ou,z,Gc,xd,au,at,zc,yd,_d,Et,Us,za,y0,rr,_0,Wc,_n,lu,kt,Va,Fn,Zr,Wa,xl,It,Os,$n,E0,M0,zi,ea,Dn,Ed,Md,Pi,or,v0,vd,ks,vi,ta,Nr,b0,w0,bd,wd,Sd,Td,S0,Gs,Xc,hn,ke,T0,ar,Of,Vi,na,tt,yn,Jr,Kr,Zn,bi,Yc,wi,zs,Vs,Rd,$c,Zc,Jc,Kc,jc,Qc,Ri,Ii,Si,Jn,ia,Ws,Xs,qs,Wi,Xi,hs,Fr,sa,ra,us,Kt,oa,R0,ln,jr,Qr,Mt,A0,Ur,th,Yi,C0,Wn,nh,Ys,Hn,Or,an,Xt,ih,P0,I0,Bn,L0,hi,Ti,sh,aa,la,Li,Ut,Ad,ds,ca,Cd,ha,ua,da,rh,fa,Pd,pa,R,Xa,fs,H0,ga,$i,Id,qa,ps,Ya,$a,Ld,kr,xa,oh,Dd,Za,Hd,Bd,lr,cr,Nd,gh,_a,Ea,eo,to,At,Di,no,io,se,xe,en,Ja,dn,Ma,va,ah,ba,so,Un,hr,Ka,Ud,Od,lh,ch,hh,ur,ro,ja,oo,Qa,ao,el,lo,xh,tl,co,En,Eh,li,On,rg,Lt,po,mo,ot,Mn,Wf,cg,hg,ui,nl,U,il,sl,Zi,rl,ol,al,ll,kn,Ji,cl,hl,ul,go,Ki,dl,La,fl,qf,fr,Zs,pl,xo,yo,_o,uh,$d,Zd,ml,Ra,Aa,ai,Eo,qi,Jd,Kd,Sn,Mo,Mh,vo,Js,Ks,pr,gl,nu,fg,iu,pg,mg,gg,xg,yg,_g,Eg,vh,Ft,_v,jd,bo,wo,mr,cu,wh,Ca,So,To,hu=Gi(()=>{jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Rn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ef=0,Sh=1,tf=2,Ro=1,yl=2,gr=3,ji=0,An=1,$t=2,gs=0,xr=1,Th=2,Rh=3,Ah=4,nf=5,xs=100,sf=101,rf=102,of=103,af=104,lf=200,cf=201,hf=202,uf=203,Ch=204,Ph=205,df=206,ff=207,pf=208,mf=209,gf=210,xf=211,yf=212,_f=213,Ef=214,Da=0,Ha=1,Ba=2,er=3,Na=4,Fa=5,Ua=6,Oa=7,_l=0,Mf=1,vf=2,di=0,Ih=1,Lh=2,Dh=3,Ao=4,Hh=5,Bh=6,Nh=7,Fh=300,ys=301,yr=302,El=303,Ml=304,ci=1e3,Cn=1001,ka=1002,cn=1003,bf=1004,Co=1005,Tn=1006,vl=1007,Hi=1008,Pn=1009,Uh=1010,Oh=1011,_r=1012,bl=1013,Qn=1014,ei=1015,ti=1016,wl=1017,Sl=1018,_s=1020,kh=35902,Gh=35899,zh=1021,Vh=1022,ni=1023,Ci=1026,Bi=1027,Wh=1028,Tl=1029,Qi=1030,Rl=1031,Al=1033,Po=33776,Io=33777,Lo=33778,Do=33779,Cl=35840,Pl=35841,Il=35842,Ll=35843,Dl=36196,Hl=37492,Bl=37496,Nl=37488,Fl=37489,Ho=37490,Ul=37491,Ol=37808,kl=37809,Gl=37810,zl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,$l=37817,Zl=37818,Jl=37819,Kl=37820,jl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,Bo=36285,sc=36286,qr=2300,Ga=2301,Pa=2302,dh=2303,fh=2400,ph=2401,mh=2402,wf=3200,rc=0,Sf=1,Ni="",pt="srgb",Yr="srgb-linear",$r="linear",Rt="srgb",Ia=7680,Tf=519,Rf=512,Af=513,Cf=514,Xh=515,Pf=516,If=517,qh=518,Yh=519,Lf=35044,$h="300 es",Xn=2e3,tr=2001;md={},ir=null;Nf={[Da]:Da,[Ba]:Ua,[Na]:Na,[er]:Fa,[Ha]:Ha,[Ua]:Ba,[Oa]:Oa,[Fa]:er},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=1234567,js=Math.PI/180,sr=180/Math.PI;Qh={DEG2RAD:js,RAD2DEG:sr,generateUUID:Es,clamp:ft,euclideanModulo:Jh,mapLinear:n0,inverseLerp:i0,lerp:Vr,damp:s0,pingpong:r0,smoothstep:o0,smootherstep:a0,randInt:l0,randFloat:c0,randFloatSpread:h0,seededRandom:u0,degToRad:d0,radToDeg:f0,isPowerOfTwo:p0,ceilPowerOfTwo:m0,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:g0,normalize:Uf,denormalize:Ff},ru=class ru{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;Pe=ru,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*y;p<0&&(u=-u,d=-d,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),E=Math.sin(M);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E,l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+y*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+g*o,f=f*m+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*d-c*u,e[t+1]=l*g+h*u+c*f-o*d,e[t+2]=c*g+h*d+o*u-l*f,e[t+3]=h*g-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;z=ou,Gc=new z,xd=new Nn,au=class au{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],M=s[1],E=s[4],x=s[7],b=s[2],w=s[5],_=s[8];return r[0]=a*y+o*M+l*b,r[3]=a*p+o*E+l*w,r[6]=a*m+o*x+l*_,r[1]=c*y+h*M+f*b,r[4]=c*p+h*E+f*w,r[7]=c*m+h*x+f*_,r[2]=u*y+d*M+g*b,r[5]=u*p+d*E+g*w,r[8]=u*m+d*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;at=au,zc=new at,yd=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Et=x0();za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=nr("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y0=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};_0=0,Wc=new z,_n=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Tn,a=Hi,o=ni,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Es(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Fh;_n.DEFAULT_ANISOTROPY=1;lu=class lu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(d+1)/2,b=(m+1)/2,w=(h+u)/4,_=(f+y)/4,S=(g+p)/4;return E>x&&E>b?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=_/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;kt=lu,Va=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xl=class xl{constructor(e,t,n,s,r,a,o,l,c,h,f,u,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,y,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,g=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,g=c*h,y=c*f;t[0]=u+y*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,g=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,g=o*h,y=o*f;t[0]=l*h,t[4]=g*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+g,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,d=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(E0,e,M0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),zi.crossVectors(n,Dn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),zi.crossVectors(n,Dn)),zi.normalize(),ea.crossVectors(Dn,zi),s[0]=zi.x,s[4]=ea.x,s[8]=Dn.x,s[1]=zi.y,s[5]=ea.y,s[9]=Dn.y,s[2]=zi.z,s[6]=ea.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],M=n[3],E=n[7],x=n[11],b=n[15],w=s[0],_=s[4],S=s[8],P=s[12],A=s[1],D=s[5],H=s[9],Y=s[13],I=s[2],O=s[6],J=s[10],B=s[14],ee=s[3],F=s[7],X=s[11],$=s[15];return r[0]=a*w+o*A+l*I+c*ee,r[4]=a*_+o*D+l*O+c*F,r[8]=a*S+o*H+l*J+c*X,r[12]=a*P+o*Y+l*B+c*$,r[1]=h*w+f*A+u*I+d*ee,r[5]=h*_+f*D+u*O+d*F,r[9]=h*S+f*H+u*J+d*X,r[13]=h*P+f*Y+u*B+d*$,r[2]=g*w+y*A+p*I+m*ee,r[6]=g*_+y*D+p*O+m*F,r[10]=g*S+y*H+p*J+m*X,r[14]=g*P+y*Y+p*B+m*$,r[3]=M*w+E*A+x*I+b*ee,r[7]=M*_+E*D+x*O+b*F,r[11]=M*S+E*H+x*J+b*X,r[15]=M*P+E*Y+x*B+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15],M=l*d-c*u,E=o*d-c*f,x=o*u-l*f,b=a*d-c*h,w=a*u-l*h,_=a*f-o*h;return t*(y*M-p*E+m*x)-n*(g*M-p*b+m*w)+s*(g*E-y*b+m*_)-r*(g*x-y*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],M=t*o-n*a,E=t*l-s*a,x=t*c-r*a,b=n*l-s*o,w=n*c-r*o,_=s*c-r*l,S=h*y-f*g,P=h*p-u*g,A=h*m-d*g,D=f*p-u*y,H=f*m-d*y,Y=u*m-d*p,I=M*Y-E*H+x*D+b*A-w*P+_*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(o*Y-l*H+c*D)*O,e[1]=(s*H-n*Y-r*D)*O,e[2]=(y*_-p*w+m*b)*O,e[3]=(u*w-f*_-d*b)*O,e[4]=(l*A-a*Y-c*P)*O,e[5]=(t*Y-s*A+r*P)*O,e[6]=(p*x-g*_-m*E)*O,e[7]=(h*_-u*x+d*E)*O,e[8]=(a*H-o*A+c*S)*O,e[9]=(n*A-t*H-r*S)*O,e[10]=(g*w-y*x+m*M)*O,e[11]=(f*x-h*w-d*M)*O,e[12]=(o*P-a*D-l*S)*O,e[13]=(t*D-n*P+s*S)*O,e[14]=(y*E-g*b-p*M)*O,e[15]=(h*b-f*E+u*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,g=r*f,y=a*h,p=a*f,m=o*f,M=l*c,E=l*h,x=l*f,b=n.x,w=n.y,_=n.z;return s[0]=(1-(y+m))*b,s[1]=(d+x)*b,s[2]=(g-E)*b,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(u+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+E)*_,s[9]=(p-M)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Xn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===tr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xl.prototype.isMatrix4=!0;It=xl,Os=new z,$n=new It,E0=new z(0,0,0),M0=new z(1,1,1),zi=new z,ea=new z,Dn=new z,Ed=new It,Md=new Nn,Pi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ed.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ed,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},v0=0,vd=new z,ks=new Nn,vi=new It,ta=new z,Nr=new z,b0=new z,w0=new Nn,bd=new z(1,0,0),wd=new z(0,1,0),Sd=new z(0,0,1),Td={type:"added"},S0={type:"removed"},Gs={type:"childadded",child:null},Xc={type:"childremoved",child:null},hn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Pi,n=new Nn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new at}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return vd.copy(e).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Nr,ta,this.up):vi.lookAt(ta,Nr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(vi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S0),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new z(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ke=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},na={h:0,s:0,l:0};tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=Jh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qc(a,r,e+1/3),this.g=qc(a,r,e),this.b=qc(a,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Et.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=pt){Et.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(na);let n=Vr(Vi.h,na.h,t),s=Vr(Vi.s,na.s,t),r=Vr(Vi.l,na.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new tt;tt.NAMES=Of;Jr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Kr=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new z,bi=new z,Yc=new z,wi=new z,zs=new z,Vs=new z,Rd=new z,$c=new z,Zc=new z,Jc=new z,Kc=new kt,jc=new kt,Qc=new kt,Ri=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),bi.subVectors(n,t),Yc.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(bi),l=Zn.dot(Yc),c=bi.dot(bi),h=bi.dot(Yc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Kc.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),bi.subVectors(e,t),Zn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),Vs.subVectors(r,n),$c.subVectors(e,n);let l=zs.dot($c),c=Vs.dot($c);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let h=zs.dot(Zc),f=Vs.dot(Zc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zs,a);Jc.subVectors(e,r);let d=zs.dot(Jc),g=Vs.dot(Jc);if(g>=0&&d<=g)return t.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return Rd.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Rd,o);let m=1/(p+y+u);return a=y*m,o=u*m,t.copy(n).addScaledVector(zs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fr),sa.subVectors(this.max,Fr),Ws.subVectors(e.a,Fr),Xs.subVectors(e.b,Fr),qs.subVectors(e.c,Fr),Wi.subVectors(Xs,Ws),Xi.subVectors(qs,Xs),hs.subVectors(Ws,qs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-hs.z,hs.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,hs.z,0,-hs.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-hs.y,hs.x,0];return!eh(t,Ws,Xs,qs,sa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Ws,Xs,qs,sa))?!1:(ra.crossVectors(Wi,Xi),t=[ra.x,ra.y,ra.z],eh(t,Ws,Xs,qs,sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new z,new z,new z,new z,new z,new z,new z,new z],Jn=new z,ia=new Ii,Ws=new z,Xs=new z,qs=new z,Wi=new z,Xi=new z,hs=new z,Fr=new z,sa=new z,ra=new z,us=new z;Kt=new z,oa=new Pe,R0=0,ln=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ff(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uf(e,this.array)}},jr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},A0=new Ii,Ur=new z,th=new z,Yi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(th)),this.expandByPoint(Ur.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},C0=0,Wn=new It,nh=new hn,Ys=new z,Hn=new Ii,Or=new Ii,an=new z,Xt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(e0(e)?Qr:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Or.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Or.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Or.min),Hn.expandByPoint(Or.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),an.add(Ys)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new z,l[P]=new z;let h=new z,f=new z,u=new z,d=new Pe,g=new Pe,y=new Pe,p=new z,m=new z;function M(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,D),f.sub(h),u.sub(h),g.sub(d),y.sub(d);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(H),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(H),o[P].add(p),o[A].add(p),o[D].add(p),l[P].add(m),l[A].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,A=E.length;P<A;++P){let D=E[P],H=D.start,Y=D.count;for(let I=H,O=H+Y;I<O;I+=3)M(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new z,b=new z,w=new z,_=new z;function S(P){w.fromBufferAttribute(s,P),_.copy(w);let A=o[P];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(_,A);let H=b.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,H)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,f=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new ln(u,h,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ih=new z,P0=new z,I0=new at,Bn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(P0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||I0.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},L0=0,hi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=xr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=new z,sh=new z,aa=new z,la=new z,Li=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),o=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),h=Math.abs(1-a*a),f,u,d,g;if(h>0)if(f=a*l-o,u=a*o-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sh).addScaledVector(aa,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(l),b=Math.abs(c),w=Math.abs(h),_,S,P,A,D,H,Y,I,O,J,B,ee;if(x>=b&&x>=w?(P=l,H=f,O=g,ee=m,l>=0?(_=c,S=h,A=u,D=d,Y=y,I=p,J=M,B=E):(_=h,S=c,A=d,D=u,Y=p,I=y,J=E,B=M)):b>=w?(P=c,H=u,O=y,ee=M,c>=0?(_=h,S=l,A=d,D=f,Y=p,I=g,J=E,B=m):(_=l,S=h,A=f,D=d,Y=g,I=p,J=m,B=E)):(P=h,H=d,O=p,ee=E,h>=0?(_=l,S=c,A=f,D=u,Y=g,I=y,J=m,B=M):(_=c,S=l,A=u,D=f,Y=y,I=g,J=M,B=m)),P===0)return null;let F=_/P,X=S/P,$=1/P,Q=A-F*H,ue=D-X*H,q=Y-F*O,de=I-X*O,ge=J-F*ee,_e=B-X*ee,Ee=ge*de-_e*q,He=Q*_e-ue*ge,Ye=q*ue-de*Q;if(s){if(Ee<0||He<0||Ye<0)return null}else if((Ee<0||He<0||Ye<0)&&(Ee>0||He>0||Ye>0))return null;let Be=Ee+He+Ye;if(Be===0)return null;let we=$*(Ee*H+He*O+Ye*ee);return(Be>0?we<0:we>0)?null:this.at(we/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ad=new It,ds=new Li,ca=new Yi,Cd=new z,ha=new z,ua=new z,da=new z,rh=new z,fa=new z,Pd=new z,pa=new z,R=class extends hn{constructor(e=new Xt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(rh.fromBufferAttribute(f,e),a?fa.addScaledVector(rh,h):fa.addScaledVector(rh.sub(t),h))}t.add(fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(ca.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ca,Cd)===null||ds.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Ad.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),E=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,b=E;x<b;x+=3){let w=o.getX(x),_=o.getX(x+1),S=o.getX(x+2);s=ma(this,m,e,n,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let M=o.getX(p),E=o.getX(p+1),x=o.getX(p+2);s=ma(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),E=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=M,b=E;x<b;x+=3){let w=x,_=x+1,S=x+2;s=ma(this,m,e,n,c,h,f,w,_,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let M=p,E=p+1,x=p+2;s=ma(this,a,e,n,c,h,f,M,E,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Xa=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=cn,h=cn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fs=new Yi,H0=new Pe(.5,.5),ga=new z,$i=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],M=r[12],E=r[13],x=r[14],b=r[15];if(s[0].setComponents(c-a,d-h,m-g,b-M).normalize(),s[1].setComponents(c+a,d+h,m+g,b+M).normalize(),s[2].setComponents(c+o,d+f,m+y,b+E).normalize(),s[3].setComponents(c-o,d-f,m-y,b-E).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,d-u,m-p,b-x).normalize();else if(s[4].setComponents(c-l,d-u,m-p,b-x).normalize(),t===Xn)s[5].setComponents(c+l,d+u,m+p,b+x).normalize();else if(t===tr)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=H0.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Id=new It,qa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(Id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ps=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ya=new z,$a=new z,Ld=new It,kr=new Li,xa=new Yi,oh=new z,Dd=new z,Za=class extends hn{constructor(e=new Xt,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ya.fromBufferAttribute(t,s-1),$a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ya.distanceTo($a);e.setAttribute("lineDistance",new Mt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Ld.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=h.getX(y),M=h.getX(y+1),E=ya(this,e,kr,l,m,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(d),m=ya(this,e,kr,l,y,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=ya(this,e,kr,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ya(this,e,kr,l,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Hd=new z,Bd=new z,lr=class extends Za{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hd.fromBufferAttribute(t,s),Bd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hd.distanceTo(Bd);e.setAttribute("lineDistance",new Mt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},cr=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nd=new It,gh=new Li,_a=new Yi,Ea=new z,eo=class extends hn{constructor(e=new Xt,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Nd.copy(s).invert(),gh.copy(e.ray).applyMatrix4(Nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=u,y=d;g<y;g++){let p=c.getX(g);Ea.fromBufferAttribute(f,p),Fd(Ea,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,y=d;g<y;g++)Ea.fromBufferAttribute(f,g),Fd(Ea,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};to=class extends _n{constructor(e=[],t=ys,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},At=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends _n{constructor(e,t,n=Qn,s,r,a,o=cn,l=cn,c,h=Ci,f=1){if(h!==Ci&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends Di{constructor(e,t=Qn,n=ys,s,r,a=cn,o=cn,l,c=Ci){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},se=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2));function g(y,p,m,M,E,x,b,w,_,S,P){let A=x/_,D=b/S,H=x/2,Y=b/2,I=w/2,O=_+1,J=S+1,B=0,ee=0,F=new z;for(let X=0;X<J;X++){let $=X*D-Y;for(let Q=0;Q<O;Q++){let ue=Q*A-H;F[y]=ue*M,F[p]=$*E,F[m]=I,c.push(F.x,F.y,F.z),F[y]=0,F[p]=0,F[m]=w>0?1:-1,h.push(F.x,F.y,F.z),f.push(Q/_),f.push(1-X/S),B+=1}}for(let X=0;X<S;X++)for(let $=0;$<_;$++){let Q=u+$+O*X,ue=u+$+O*(X+1),q=u+($+1)+O*(X+1),de=u+($+1)+O*X;l.push(Q,ue,de),l.push(ue,q,de),ee+=6}o.addGroup(d,ee,P),d+=ee,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xe=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,y=[],p=n/2,m=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(d,2));function M(){let x=new z,b=new z,w=0,_=(t-e)/n;for(let S=0;S<=r;S++){let P=[],A=S/r,D=A*(t-e)+e;for(let H=0;H<=s;H++){let Y=H/s,I=Y*l+o,O=Math.sin(I),J=Math.cos(I);b.x=D*O,b.y=-A*n+p,b.z=D*J,f.push(b.x,b.y,b.z),x.set(O,_,J).normalize(),u.push(x.x,x.y,x.z),d.push(Y,1-A),P.push(g++)}y.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let A=y[P][S],D=y[P+1][S],H=y[P+1][S+1],Y=y[P][S+1];(e>0||P!==0)&&(h.push(A,D,Y),w+=3),(t>0||P!==r-1)&&(h.push(D,H,Y),w+=3)}c.addGroup(m,w,0),m+=w}function E(x){let b=g,w=new Pe,_=new z,S=0,P=x===!0?e:t,A=x===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,p*A,0),u.push(0,A,0),d.push(.5,.5),g++;let D=g;for(let H=0;H<=s;H++){let I=H/s*l+o,O=Math.cos(I),J=Math.sin(I);_.x=P*J,_.y=p*A,_.z=P*O,f.push(_.x,_.y,_.z),u.push(0,A,0),w.x=O*.5+.5,w.y=J*.5*A+.5,d.push(w.x,w.y),g++}for(let H=0;H<s;H++){let Y=b+H,I=D+H;x===!0?h.push(I,I+1,Y):h.push(I+1,I,Y),S+=3}c.addGroup(m,S,x===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class i extends xe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new z,x=new z,b=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],E),d(t[w+1],x),d(t[w+2],b),l(E,x,b,M)}function l(M,E,x,b){let w=b+1,_=[];for(let S=0;S<=w;S++){_[S]=[];let P=M.clone().lerp(x,S/w),A=E.clone().lerp(x,S/w),D=w-S;for(let H=0;H<=D;H++)H===0&&S===w?_[S][H]=P:_[S][H]=P.clone().lerp(A,H/D)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let A=Math.floor(P/2);P%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(M){let E=new z;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){let M=new z;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=p(M)/2/Math.PI+.5,b=m(M)/Math.PI+.5;a.push(x,1-b)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],b=a[M+4],w=Math.max(E,x,b),_=Math.min(E,x,b);w>.9&&_<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function g(){let M=new z,E=new z,x=new z,b=new z,w=new Pe,_=new Pe,S=new Pe;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),b.copy(M).add(E).add(x).divideScalar(3);let D=p(b);y(w,A+0,M,D),y(_,A+2,E,D),y(S,A+4,x,D)}}function y(M,E,x,b){b<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=b/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},dn=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ma=new z,va=new z,ah=new z,ba=new Ri,so=class extends Xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(js*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=ba;if(y.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ba.getNormal(ah),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let E=(M+1)%3,x=f[M],b=f[E],w=ba[h[M]],_=ba[h[E]],S=`${x}_${b}`,P=`${b}_${x}`,A=u.get(P);A?(ah.dot(A.normal)<=r&&(d.push(w.x,w.y,w.z),d.push(_.x,_.y,_.z)),u.set(P,null)):u.has(S)||u.set(S,{index0:c[M],index1:c[E],normal:ah.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:p}=g;Ma.fromBufferAttribute(o,y),va.fromBufferAttribute(o,p),d.push(Ma.x,Ma.y,Ma.z),d.push(va.x,va.y,va.z)}this.setAttribute("position",new Mt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Pe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new It;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ka=class extends hr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ud=new z,Od=new z,lh=new eu,ch=new eu,hh=new eu,ur=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Od.subVectors(s[0],s[1]).add(s[0]),c=Od);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),lh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,y,p),ch.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,y,p),hh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ch.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),hh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ro=class extends Un{constructor(e=new Pe,t=new Pe,n=new Pe,s=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends Un{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(e,s.x,r.x,a.x,o.x),Xr(e,s.y,r.y,a.y,o.y),Xr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends Un{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Un{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Un{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Un{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(e,s.x,r.x,a.x),Wr(e,s.y,r.y,a.y),Wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(kd(o,l.x,c.x,h.x,f.x),kd(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Pe().fromArray(s))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:Ka,CatmullRomCurve3:ur,CubicBezierCurve:ro,CubicBezierCurve3:ja,EllipseCurve:hr,LineCurve:oo,LineCurve3:Qa,QuadraticBezierCurve:ao,QuadraticBezierCurve3:el,SplineCurve:lo}),tl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},co=class extends tl{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oo(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ao(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ro(this.currentPoint.clone(),new Pe(e,t),new Pe(n,s),new Pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new hr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},En=class extends co{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new co().fromJSON(s))}return this}};Eh=class{static triangulate(e,t,n=2){return z0(e,t,n)}},li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];zd(e),Vd(n,e);let a=e.length;t.forEach(zd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vd(n,t[l]);let o=Eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};On=class i extends Xt{constructor(e=new En([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:rg,E,x=!1,b,w,_,S;if(m){E=m.getSpacedPoints(h),x=!0,u=!1;let ce=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,ce),w=new z,_=new z,S=new z}u||(p=0,d=0,g=0,y=0);let P=o.extractPoints(c),A=P.shape,D=P.holes;if(!li.isClockWise(A)){A=A.reverse();for(let ce=0,ve=D.length;ce<ve;ce++){let re=D[ce];li.isClockWise(re)&&(D[ce]=re.reverse())}}function Y(ce){let re=10000000000000001e-36,Re=ce[0];for(let Se=1;Se<=ce.length;Se++){let Xe=Se%ce.length,Ne=ce[Xe],et=Ne.x-Re.x,Je=Ne.y-Re.y,lt=et*et+Je*Je,Z=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Re.x),Math.abs(Re.y)),ht=re*Z*Z;if(lt<=ht){ce.splice(Xe,1),Se--;continue}Re=Ne}}Y(A),D.forEach(Y);let I=D.length,O=A;for(let ce=0;ce<I;ce++){let ve=D[ce];A=A.concat(ve)}function J(ce,ve,re){return ve||st("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ve,re)}let B=A.length;function ee(ce,ve,re){let Re,Se,Xe,Ne=ce.x-ve.x,et=ce.y-ve.y,Je=re.x-ce.x,lt=re.y-ce.y,Z=Ne*Ne+et*et,ht=Ne*lt-et*Je;if(Math.abs(ht)>Number.EPSILON){let te=Math.sqrt(Z),Te=Math.sqrt(Je*Je+lt*lt),ne=ve.x-et/te,V=ve.y+Ne/te,j=re.x-lt/Te,L=re.y+Je/Te,T=((j-ne)*lt-(L-V)*Je)/(Ne*lt-et*Je);Re=ne+Ne*T-ce.x,Se=V+et*T-ce.y;let v=Re*Re+Se*Se;if(v<=2)return new Pe(Re,Se);Xe=Math.sqrt(v/2)}else{let te=!1;Ne>Number.EPSILON?Je>Number.EPSILON&&(te=!0):Ne<-Number.EPSILON?Je<-Number.EPSILON&&(te=!0):Math.sign(et)===Math.sign(lt)&&(te=!0),te?(Re=-et,Se=Ne,Xe=Math.sqrt(Z)):(Re=Ne,Se=et,Xe=Math.sqrt(Z/2))}return new Pe(Re/Xe,Se/Xe)}let F=[];for(let ce=0,ve=O.length,re=ve-1,Re=ce+1;ce<ve;ce++,re++,Re++)re===ve&&(re=0),Re===ve&&(Re=0),F[ce]=ee(O[ce],O[re],O[Re]);let X=[],$,Q=F.concat();for(let ce=0,ve=I;ce<ve;ce++){let re=D[ce];$=[];for(let Re=0,Se=re.length,Xe=Se-1,Ne=Re+1;Re<Se;Re++,Xe++,Ne++)Xe===Se&&(Xe=0),Ne===Se&&(Ne=0),$[Re]=ee(re[Re],re[Xe],re[Ne]);X.push($),Q=Q.concat($)}let ue;if(p===0)ue=li.triangulateShape(O,D);else{let ce=[],ve=[];for(let re=0;re<p;re++){let Re=re/p,Se=d*Math.cos(Re*Math.PI/2),Xe=g*Math.sin(Re*Math.PI/2)+y;for(let Ne=0,et=O.length;Ne<et;Ne++){let Je=J(O[Ne],F[Ne],Xe);He(Je.x,Je.y,-Se),Re===0&&ce.push(Je)}for(let Ne=0,et=I;Ne<et;Ne++){let Je=D[Ne];$=X[Ne];let lt=[];for(let Z=0,ht=Je.length;Z<ht;Z++){let te=J(Je[Z],$[Z],Xe);He(te.x,te.y,-Se),Re===0&&lt.push(te)}Re===0&&ve.push(lt)}}ue=li.triangulateShape(ce,ve)}let q=ue.length,de=g+y;for(let ce=0;ce<B;ce++){let ve=u?J(A[ce],Q[ce],de):A[ce];x?(_.copy(b.normals[0]).multiplyScalar(ve.x),w.copy(b.binormals[0]).multiplyScalar(ve.y),S.copy(E[0]).add(_).add(w),He(S.x,S.y,S.z)):He(ve.x,ve.y,0)}for(let ce=1;ce<=h;ce++)for(let ve=0;ve<B;ve++){let re=u?J(A[ve],Q[ve],de):A[ve];x?(_.copy(b.normals[ce]).multiplyScalar(re.x),w.copy(b.binormals[ce]).multiplyScalar(re.y),S.copy(E[ce]).add(_).add(w),He(S.x,S.y,S.z)):He(re.x,re.y,f/h*ce)}for(let ce=p-1;ce>=0;ce--){let ve=ce/p,re=d*Math.cos(ve*Math.PI/2),Re=g*Math.sin(ve*Math.PI/2)+y;for(let Se=0,Xe=O.length;Se<Xe;Se++){let Ne=J(O[Se],F[Se],Re);He(Ne.x,Ne.y,f+re)}for(let Se=0,Xe=D.length;Se<Xe;Se++){let Ne=D[Se];$=X[Se];for(let et=0,Je=Ne.length;et<Je;et++){let lt=J(Ne[et],$[et],Re);x?He(lt.x,lt.y+E[h-1].y,E[h-1].x+re):He(lt.x,lt.y,f+re)}}}ge(),_e();function ge(){let ce=s.length/3;if(u){let ve=0,re=B*ve;for(let Re=0;Re<q;Re++){let Se=ue[Re];Ye(Se[2]+re,Se[1]+re,Se[0]+re)}ve=h+p*2,re=B*ve;for(let Re=0;Re<q;Re++){let Se=ue[Re];Ye(Se[0]+re,Se[1]+re,Se[2]+re)}}else{for(let ve=0;ve<q;ve++){let re=ue[ve];Ye(re[2],re[1],re[0])}for(let ve=0;ve<q;ve++){let re=ue[ve];Ye(re[0]+B*h,re[1]+B*h,re[2]+B*h)}}n.addGroup(ce,s.length/3-ce,0)}function _e(){let ce=s.length/3,ve=0;Ee(O,ve),ve+=O.length;for(let re=0,Re=D.length;re<Re;re++){let Se=D[re];Ee(Se,ve),ve+=Se.length}n.addGroup(ce,s.length/3-ce,1)}function Ee(ce,ve){let re=ce.length;for(;--re>=0;){let Re=re,Se=re-1;Se<0&&(Se=ce.length-1);for(let Xe=0,Ne=h+p*2;Xe<Ne;Xe++){let et=B*Xe,Je=B*(Xe+1),lt=ve+Re+et,Z=ve+Se+et,ht=ve+Se+Je,te=ve+Re+Je;Be(lt,Z,ht,te)}}}function He(ce,ve,re){l.push(ce),l.push(ve),l.push(re)}function Ye(ce,ve,re){we(ce),we(ve),we(re);let Re=s.length/3,Se=M.generateTopUV(n,s,Re-3,Re-2,Re-1);Ce(Se[0]),Ce(Se[1]),Ce(Se[2])}function Be(ce,ve,re,Re){we(ce),we(ve),we(Re),we(ve),we(re),we(Re);let Se=s.length/3,Xe=M.generateSideWallUV(n,s,Se-6,Se-3,Se-2,Se-1);Ce(Xe[0]),Ce(Xe[1]),Ce(Xe[3]),Ce(Xe[1]),Ce(Xe[2]),Ce(Xe[3])}function we(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Ce(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return og(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xh[s.type]().fromJSON(s)),new i(n,e.options)}},rg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Pe(r,a),new Pe(o,l),new Pe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Pe(a,1-l),new Pe(c,1-f),new Pe(u,1-g),new Pe(y,1-m)]:[new Pe(o,1-l),new Pe(h,1-f),new Pe(d,1-g),new Pe(p,1-m)]}};Lt=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let E=0;E<c;E++){let x=E*f-r;g.push(x,-M,0),y.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let E=M+c*m,x=M+c*(m+1),b=M+1+c*(m+1),w=M+1+c*m;d.push(E,x,w),d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},po=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new z,g=new Pe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let M=m+p,E=M,x=M+n+1,b=M+n+2,w=M+1;o.push(E,x,w),o.push(x,b,w)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mo=class i extends Xt{constructor(e=new En([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(a,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,g=u.holes;li.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let M=g[p];li.isClockWise(M)===!0&&(g[p]=M.reverse())}let y=li.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let M=g[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,m=y.length;p<m;p++){let M=y[p],E=M[0]+f,x=M[1]+f,b=M[2]+f;n.push(E,x,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ag(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};ot=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new z,u=new z,d=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let M=[],E=m/n,x=a+E*o,b=e*Math.cos(x),w=Math.sqrt(e*e-b*b),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let P=S/t,A=s+P*r;f.x=-w*Math.cos(A),f.y=b,f.z=w*Math.sin(A),g.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(P+_,1-E),M.push(c++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let E=h[m][M+1],x=h[m][M],b=h[m+1][M],w=h[m+1][M+1];(m!==0||a>0)&&d.push(E,x,w),(m!==n-1||l<Math.PI)&&d.push(x,b,w)}this.setIndex(d),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mn=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new z,d=new z,g=new z;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,M=(s+1)*(y-1)+p-1,E=(s+1)*(y-1)+p,x=(s+1)*y+p;l.push(m,M,x),l.push(M,E,x)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Wf={clone:Ms,merge:vn},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},U=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=e,o=2*t-n;break;case mh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=e,l=2*n-t;break;case mh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-u*p+2*u*y-u*g,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-d)*p+(1.5+d)*y+.5*g,x=d*p-d*y;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+M*a[c+b]+E*a[l+b]+x*a[f+b];return r}},ol=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},al=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=d*u+g*2,M=f[m],E=f[m+1],x=e*u+g*2,b=h[x],w=h[x+1],_=dg(n,t,M,b,s);r[g]=Xf(_,y,E,w,p)}return r}};kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break;case dh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(qd(this.settings.inTangents,e),qd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&t0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[u+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ga;Ji=class extends kn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=qr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;cl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="color";hl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="number";ul=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},go=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;Ki=class extends kn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=qr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;dl=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="vector";La={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};fl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qf=new fl,fr=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fr.DEFAULT_MATERIAL_NAME="__DEFAULT";Zs=new WeakMap,pl=class extends fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=La.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Zs.get(a);f===void 0&&(f=[],Zs.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=nr("img");function l(){h(),t&&t(this);let f=Zs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),La.remove(`image:${e}`);let u=Zs.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),La.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xo=class extends fr{constructor(e){super(e)}load(e,t,n,s){let r=new _n,a=new pl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},yo=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_o=class extends yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uh=new It,$d=new z,Zd=new z,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ra=new z,Aa=new Nn,ai=new z,Eo=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ra,Aa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Aa,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ra,Aa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Aa,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qi=new z,Jd=new Pe,Kd=new Pe,Sn=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Kd),t.subVectors(Kd,Jd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mo=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mh=class extends ml{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Js=-90,Ks=1,pr=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Sn(Js,Ks,e,t);r.layers=this.layers,this.add(r);let a=new Sn(Js,Ks,e,t);a.layers=this.layers,this.add(a);let o=new Sn(Js,Ks,e,t);o.layers=this.layers,this.add(o);let l=new Sn(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nu="\\[\\]\\.:\\/",fg=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",pg="[^"+nu.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",iu),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),_g=new RegExp("^"+mg+gg+xg+yg+"$"),Eg=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=vh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];_v=new Float32Array(1),jd=new It,bo=class{constructor(e,t,n=0,s=1/0){this.ray=new Li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jd),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Qd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Qd),n}};wo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},mr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},cu=class cu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cu.prototype.isMatrix2=!0;wh=cu,Ca=new Ii,So=class extends lr{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new Xt;r.setIndex(new ln(n,1)),r.setAttribute("position",new ln(s,3)),super(r,new ps({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Ca.setFromObject(this.object),Ca.isEmpty())return;let e=Ca.min,t=Ca.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},To=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function pp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],y=f[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function s_(i,e,t,n,s,r){let a=new tt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let x=M.backgroundBlurriness>0;E=e.get(E,x)}return E}function g(M){let E=!1,x=d(M);x===null?p(a,o):x&&x.isColor&&(p(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let x=d(E);x&&x.isCubeTexture?(c===void 0&&(c=new R(new se(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Ms(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(i_.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mp),c.material.toneMapped=Et.getTransfer(x.colorSpace)!==Rt,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new R(new Lt(2,2),new ui({name:"BackgroundMaterial",uniforms:Ms(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Et.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,E){M.getRGB(oc,tu(i)),t.buffers.color.setClear(oc.r,oc.g,oc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:y,dispose:m}}function r_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,H,Y,I,O){let J=!1,B=f(D,I,Y,H);r!==B&&(r=B,c(r.object)),J=d(D,I,Y,O),J&&g(D,I,Y,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,x(D,H,Y,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,H,Y,I){let O=I.wireframe===!0,J=n[H.id];J===void 0&&(J={},n[H.id]=J);let B=D.isInstancedMesh===!0?D.id:0,ee=J[B];ee===void 0&&(ee={},J[B]=ee);let F=ee[Y.id];F===void 0&&(F={},ee[Y.id]=F);let X=F[O];return X===void 0&&(X=u(l()),F[O]=X),X}function u(D){let H=[],Y=[],I=[];for(let O=0;O<t;O++)H[O]=0,Y[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Y,attributeDivisors:I,object:D,attributes:{},index:null}}function d(D,H,Y,I){let O=r.attributes,J=H.attributes,B=0,ee=Y.getAttributes();for(let F in ee)if(ee[F].location>=0){let $=O[F],Q=J[F];if(Q===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(D,H,Y,I){let O={},J=H.attributes,B=0,ee=Y.getAttributes();for(let F in ee)if(ee[F].location>=0){let $=J[F];$===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),O[F]=Q,B++}r.attributes=O,r.attributesNum=B,r.index=I}function y(){let D=r.newAttributes;for(let H=0,Y=D.length;H<Y;H++)D[H]=0}function p(D){m(D,0)}function m(D,H){let Y=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;Y[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),O[D]!==H&&(i.vertexAttribDivisor(D,H),O[D]=H)}function M(){let D=r.newAttributes,H=r.enabledAttributes;for(let Y=0,I=H.length;Y<I;Y++)H[Y]!==D[Y]&&(i.disableVertexAttribArray(Y),H[Y]=0)}function E(D,H,Y,I,O,J,B){B===!0?i.vertexAttribIPointer(D,H,Y,O,J):i.vertexAttribPointer(D,H,Y,I,O,J)}function x(D,H,Y,I){y();let O=I.attributes,J=Y.getAttributes(),B=H.defaultAttributeValues;for(let ee in J){let F=J[ee];if(F.location>=0){let X=O[ee];if(X===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),X!==void 0){let $=X.normalized,Q=X.itemSize,ue=e.get(X);if(ue===void 0)continue;let q=ue.buffer,de=ue.type,ge=ue.bytesPerElement,_e=de===i.INT||de===i.UNSIGNED_INT||X.gpuType===bl;if(X.isInterleavedBufferAttribute){let Ee=X.data,He=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Ye=X.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Be=0;Be<F.locationSize;Be++)m(F.location+Be,Ee.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Be=0;Be<F.locationSize;Be++)p(F.location+Be);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Be=0;Be<F.locationSize;Be++)E(F.location+Be,Q/F.locationSize,de,$,He*ge,(Ye+Q/F.locationSize*Be)*ge,_e)}else{if(X.isInstancedBufferAttribute){for(let Ee=0;Ee<F.locationSize;Ee++)m(F.location+Ee,X.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)p(F.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ee=0;Ee<F.locationSize;Ee++)E(F.location+Ee,Q/F.locationSize,de,$,Q*ge,Q/F.locationSize*Ee*ge,_e)}}else if(B!==void 0){let $=B[ee];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}M()}function b(){P();for(let D in n){let H=n[D];for(let Y in H){let I=H[Y];for(let O in I){let J=I[O];for(let B in J)h(J[B].object),delete J[B];delete I[O]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let Y in H){let I=H[Y];for(let O in I){let J=I[O];for(let B in J)h(J[B].object),delete J[B];delete I[O]}}delete n[D.id]}function _(D){for(let H in n){let Y=n[H];for(let I in Y){let O=Y[I];if(O[D.id]===void 0)continue;let J=O[D.id];for(let B in J)h(J[B].object),delete J[B];delete O[D.id]}}}function S(D){for(let H in n){let Y=n[H],I=D.isInstancedMesh===!0?D.id:0,O=Y[I];if(O!==void 0){for(let J in O){let B=O[J];for(let ee in B)h(B[ee].object),delete B[ee];delete O[J]}delete Y[I],Object.keys(Y).length===0&&delete n[H]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function o_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Pn&&_!==ei&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:b,samples:w}}function l_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bn,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,E=M*4,x=m.clippingState||null;l.value=x,x=h(g,u,E,d);for(let b=0;b!==E;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,x=d;E!==y;++E,x+=4)a.copy(f[E]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function $f(i,e,t){return new Uo(i,{minFilter:Hi,generateMipmaps:e,type:ti,colorSpace:Yr,depthBuffer:t})}function ko(i,e,t){return new ui({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:An,blending:gs,depthTest:!1,depthWrite:!1})}function p_(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function m_(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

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
	`)}function g_(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h_}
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
	`)}function Zf(){return ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(){return ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===El||d===Ml)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Uo(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===El||d===Ml,y=d===ys||d===yr;if(g||y){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new lc(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new lc(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===El?u.mapping=ys:d===Ml&&(u.mapping=yr),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zr("WebGLRenderer: "+n+" extension not supported."),s}}}function __(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?Qr:jr,x=new E(Math.ceil(M/3)*6,1),b=x.array;if(y!==null){let _=y.array;m=y.version;for(let S=0,P=0;S<M;S+=3){let A=_[S+0],D=_[S+1],H=_[S+2];b[P++]=A,b[P++]=D,b[P++]=D,b[P++]=H,b[P++]=H,b[P++]=A}}else{m=p.version;for(let _=0,S=0;_<M;_+=3){let P=_+0,A=_+1,D=_+2;b[S++]=P,b[S++]=A,b[S++]=A,b[S++]=D,b[S++]=D,b[S++]=P}}x.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,x)}function u(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function E_(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let y=0;for(let p=0;p<d;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function M_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let x=o.attributes.position.count*E,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*b*4*f),_=new Zr(w,x,b,f);_.type=ei,_.needsUpdate=!0;let S=E*4;for(let A=0;A<f;A++){let D=p[A],H=m[A],Y=M[A],I=x*b*4*A;for(let O=0;O<D.count;O++){let J=O*S;d===!0&&(s.fromBufferAttribute(D,O),w[I+J+0]=s.x,w[I+J+1]=s.y,w[I+J+2]=s.z,w[I+J+3]=0),g===!0&&(s.fromBufferAttribute(H,O),w[I+J+4]=s.x,w[I+J+5]=s.y,w[I+J+6]=s.z,w[I+J+7]=0),y===!0&&(s.fromBufferAttribute(Y,O),w[I+J+8]=s.x,w[I+J+9]=s.y,w[I+J+10]=s.z,w[I+J+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new Pe(x,b)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function S_(i,e,t,n,s,r){let a=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new R(h,f),d=new Mo(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,M=null,E=[],x=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let _=0;_<E.length;_++){let S=E[_];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){E=b,x=E.length>0&&E[0].isRenderPass===!0;let w=a.width,_=a.height;E.length>0&&o===null&&(o=new Fn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Di(w,_),r===!0&&(c.format=Bi,c.type=_s)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<E.length;P++){let A=E[P];A.setSize&&A.setSize(w,_),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(p||b.toneMapping===di&&E.length===0)return!1;if(M=w,w!==null){let _=w.width,S=w.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return x===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=di,!0},this.hasRenderPass=function(){return x},this.end=function(b,w){b.toneMapping=m,p=!0;let _=a,S=o;for(let P=0;P<E.length;P++){let A=E[P];A.enabled!==!1&&(A.render(b,S,_,w),A.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,f.defines={},Et.getTransfer(g)===Rt&&(f.defines.SRGB_TRANSFER="");let P=w_[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(M),b.render(u,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cc(i,e){let t=jf[e];t===void 0&&(t=new Int32Array(e),jf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function P_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),nn(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),nn(t,n)}}function L_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Qf.set(n),i.uniformMatrix4fv(this.addr,!1,Qf),nn(t,n)}}function D_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hc(_p):r=yp,t.setTexture2D(e||r,s)}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vp,s)}function V_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hc(Ep):r=bp,t.setTextureCube(e||r,s)}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mp,s)}function X_(i){switch(i){case 5126:return T_;case 35664:return R_;case 35665:return A_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return H_;case 35668:case 35672:return B_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return U_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,e){i.uniform1fv(this.addr,e)}function Y_(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Z_(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function J_(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function K_(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j_(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q_(i,e){i.uniform1iv(this.addr,e)}function eE(i,e){i.uniform2iv(this.addr,e)}function tE(i,e){i.uniform3iv(this.addr,e)}function nE(i,e){i.uniform4iv(this.addr,e)}function iE(i,e){i.uniform1uiv(this.addr,e)}function sE(i,e){i.uniform2uiv(this.addr,e)}function rE(i,e){i.uniform3uiv(this.addr,e)}function oE(i,e){i.uniform4uiv(this.addr,e)}function aE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hc(_p):a=yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function lE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vp,r[a])}function cE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hc(Ep):a=bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function hE(i,e,t){let n=this.cache,s=e.length,r=cc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mp,r[a])}function uE(i){switch(i){case 5126:return q_;case 35664:return Y_;case 35665:return $_;case 35666:return Z_;case 35674:return J_;case 35675:return K_;case 35676:return j_;case 5124:case 35670:return Q_;case 35667:case 35671:return eE;case 35668:case 35672:return tE;case 35669:case 35673:return nE;case 5125:return iE;case 36294:return sE;case 36295:return rE;case 36296:return oE;case 35678:case 36198:case 36298:case 36306:case 35682:return aE;case 35679:case 36299:case 36307:return lE;case 35680:case 36300:case 36308:case 36293:return cE;case 36289:case 36303:case 36311:case 36292:return hE}}function np(i,e){i.seq.push(e),i.map[e.id]=e}function dE(i,e,t){let n=i.name,s=n.length;for(uu.lastIndex=0;;){let r=uu.exec(n),a=uu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){np(t,c===void 0?new fu(o,i,e):new pu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new mu(o),np(t,f)),t=f}}}function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function mE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function gE(i){Et._getMatrix(sp,Et.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mE(i.getShaderSource(e),o)}else return r}function xE(i,e){let t=gE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function _E(i,e){let t=yE[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function EE(){Et.getLuminanceCoefficients(ac);let i=ac.x.toFixed(4),e=ac.y.toFixed(4),t=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ME(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function vE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Fo(i){return i!==""}function op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gu(i){return i.replace(wE,SE)}function SE(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gu(t)}function lp(i){return i.replace(TE,RE)}function RE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function CE(i){return AE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function IE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function DE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LE[i.combine]||"ENVMAP_BLENDING_NONE"}function HE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=CE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=IE(t),f=DE(t),u=ME(t),d=vE(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(y=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?mt.tonemapping_pars_fragment:"",t.toneMapping!==di?_E("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,xE("linearToOutputTexel",t.outputColorSpace),EE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=gu(a),a=op(a,t),a=ap(a,t),o=gu(o),o=op(o,t),o=ap(o,t),a=lp(a),o=lp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+y+a,E=m+p+o,x=ip(s,s.VERTEX_SHADER,M),b=ip(s,s.FRAGMENT_SHADER,E);s.attachShader(g,x),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(x)||"",Y=s.getShaderInfoLog(b)||"",I=D.trim(),O=H.trim(),J=Y.trim(),B=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,b);else{let F=rp(s,x,"vertex"),X=rp(s,b,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+F+`
`+X)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(O===""||J==="")&&(ee=!1);ee&&(A.diagnostics={runnable:B,programLog:I,vertexShader:{log:O,prefix:y},fragmentShader:{log:J,prefix:p}})}s.deleteShader(x),s.deleteShader(b),_=new Er(s,g),S=bE(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,fE)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pE++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=b,this}function NE(i){return i===Qi||i===Ho||i===Bo}function FE(i,e,t,n,s,r){let a=new or,o=new xu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,P,A,D,H){let Y=A.fog,I=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||O,J),ee=u[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=X!==void 0?X.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let ue,q,de,ge;if(ee){let Oe=pi[ee];ue=Oe.vertexShader,q=Oe.fragmentShader}else{ue=_.vertexShader,q=_.fragmentShader;let Oe=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Oe,wt),de=Oe.id,ge=wt.id}let _e=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),He=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,Be=!!_.map,we=!!_.matcap,Ce=!!B,ce=Ce&&B.isPMREMTexture===!0,ve=!!_.aoMap,re=!!_.lightMap,Re=!!_.bumpMap&&_.wireframe===!1,Se=!!_.normalMap,Xe=!!_.displacementMap,Ne=!!_.emissiveMap,et=!!_.metalnessMap,Je=!!_.roughnessMap,lt=_.anisotropy>0,Z=_.clearcoat>0,ht=_.diffuseRoughness>0,te=_.dispersion>0,Te=_.retroreflectivity>0,ne=_.iridescence>0,V=_.sheen>0,j=_.transmission>0,L=lt&&!!_.anisotropyMap,T=Z&&!!_.clearcoatMap,v=Z&&!!_.clearcoatNormalMap,N=Z&&!!_.clearcoatRoughnessMap,G=ht&&!!_.diffuseRoughnessMap,k=ne&&!!_.iridescenceMap,ie=ne&&!!_.iridescenceThicknessMap,fe=V&&!!_.sheenColorMap,oe=V&&!!_.sheenRoughnessMap,he=!!_.specularMap,Ae=!!_.specularColorMap,W=!!_.specularIntensityMap,ye=j&&!!_.transmissionMap,me=j&&!!_.thicknessMap,De=!!_.gradientMap,Le=!!_.alphaMap,Ie=_.alphaTest>0,We=!!_.alphaHash,rt=!!_.extensions,be=di;_.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(be=i.toneMapping);let Ke=ce?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,dt={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:q,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:He,instancingColor:He&&D.instanceColor!==null,instancingMorph:He&&D.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:we,envMap:Ce,envMapMode:Ce&&B.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ke.length-1:null,envMapSize:ce?Ke[0].width:null,aoMap:ve,lightMap:re,bumpMap:Re,normalMap:Se,displacementMap:Xe,emissiveMap:Ne,normalMapObjectSpace:Se&&_.normalMapType===Sf,normalMapTangentSpace:Se&&_.normalMapType===rc,packedNormalMap:Se&&_.normalMapType===rc&&NE(_.normalMap.format),metalnessMap:et,roughnessMap:Je,anisotropy:lt,anisotropyMap:L,clearcoat:Z,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:ht,diffuseRoughnessMap:G,dispersion:te,retroreflection:Te,iridescence:ne,iridescenceMap:k,iridescenceThicknessMap:ie,sheen:V,sheenColorMap:fe,sheenRoughnessMap:oe,specularMap:he,specularColorMap:Ae,specularIntensityMap:W,transmission:j,transmissionMap:ye,thicknessMap:me,gradientMap:De,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ie,alphaHash:We,combine:_.combine,mapUv:Be&&d(_.map.channel),aoMapUv:ve&&d(_.aoMap.channel),lightMapUv:re&&d(_.lightMap.channel),bumpMapUv:Re&&d(_.bumpMap.channel),normalMapUv:Se&&d(_.normalMap.channel),displacementMapUv:Xe&&d(_.displacementMap.channel),emissiveMapUv:Ne&&d(_.emissiveMap.channel),metalnessMapUv:et&&d(_.metalnessMap.channel),roughnessMapUv:Je&&d(_.roughnessMap.channel),anisotropyMapUv:L&&d(_.anisotropyMap.channel),clearcoatMapUv:T&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:k&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&d(_.sheenRoughnessMap.channel),specularMapUv:he&&d(_.specularMap.channel),specularColorMapUv:Ae&&d(_.specularColorMap.channel),specularIntensityMapUv:W&&d(_.specularIntensityMap.channel),transmissionMapUv:ye&&d(_.transmissionMap.channel),thicknessMapUv:me&&d(_.thicknessMap.channel),alphaMapUv:Le&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Se||lt),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Be||Le),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Se===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:H.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&Et.getTransfer(_.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ne&&_.emissiveMap.isVideoTexture===!0&&Et.getTransfer(_.emissiveMap.colorSpace)===Rt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===$t,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let S=u[_.type],P;if(S){let A=pi[S];P=Wf.clone(A.uniforms)}else P=_.uniforms;return P}function E(_,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new HE(i,S,_,s),c.push(P),h.set(S,P)),P}function x(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:w}}function UE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function OE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function up(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function l(u,d,g,y,p,m,M){M.reversedDepth===!0&&(p=-p);let E=o(u,d,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,d,g,y,p,m){let M=o(u,d,g,y,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||OE),n.length>1&&n.sort(d||hp),s.length>1&&s.sort(d||hp)}function f(){for(let u=e,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function kE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new up,i.set(n,[a])):s>=r.length?(a=new up,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function GE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new tt};break;case"SpotLight":t={position:new z,direction:new z,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function zE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function WE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XE(i){let e=new GE,t=zE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new It,a=new It;function o(c){let h=0,f=0,u=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,M=0,E=0,x=0,b=0,w=0,_=0,S=0,P=0,A=0;c.sort(WE);for(let H=0,Y=c.length;H<Y;H++){let I=c[H],O=I.color,J=I.intensity,B=I.distance,ee=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Qi?ee=I.shadow.map.texture:ee=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*J,f+=O.g*J,u+=O.b*J;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],J);A++}else if(I.isSunLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=ee;let Q=X.getViewportCount();for(let ue=0;ue<Q;ue++)n.sunShadowMatrix[y+ue]=X.getMatrix(ue),n.sunShadowCascade[y+ue]=X._cascadeData[ue];y+=Q,g++}n.sun[d]=F,d++}else if(I.isDirectionalLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=F,p++}else if(I.isSpotLight){let F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(O).multiplyScalar(J),F.distance=B,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[M]=F;let X=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,X.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[M]=X.matrix,I.castShadow){let $=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[M]=$,n.spotShadowMap[M]=ee,_++}M++}else if(I.isRectAreaLight){let F=e.get(I);F.color.copy(O).multiplyScalar(J),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=F,E++}else if(I.isPointLight){let F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){let X=I.shadow,$=t.get(I);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=F,m++}else if(I.isHemisphereLight){let F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(J),F.groundColor.copy(I.groundColor).multiplyScalar(J),n.hemi[x]=F,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==E||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==w||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=E,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=E,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=w,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=A,n.version=VE++)}function l(c,h){let f=0,u=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let x=c[M];if(x.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(x.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function dp(i){let e=new XE(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dp(i),e.set(s,[o])):r>=a.length?(o=new dp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function KE(i,e,t){let n=new $i,s=new Pe,r=new Pe,a=new kt,o=new il,l=new sl,c={},h=t.maxTextureSize,f={[ji]:An,[An]:ji,[$t]:$t},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:YE,fragmentShader:$E}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Xt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new R(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let m=this.type;this.render=function(w,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===yl&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(gs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=m!==this.type;Y&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=w.length;I<O;I++){let J=w[I],B=J.shadow;if(B===void 0){nt("WebGLShadowMap:",J,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ee=B.getFrameExtents();s.multiply(ee),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,B.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=F,B.map===null||Y===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===gr){if(J.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Fn(s.x,s.y,{format:Qi,type:ti,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),B.map.texture.name=J.name+".shadowMap",B.map.depthTexture=new Di(s.x,s.y,ei),B.map.depthTexture.name=J.name+".shadowMapDepth",B.map.depthTexture.format=Ci,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn}else J.isPointLight?(B.map=new Uo(s.x),B.map.depthTexture=new no(s.x,Qn)):(B.map=new Fn(s.x,s.y),B.map.depthTexture=new Di(s.x,s.y,Qn)),B.map.depthTexture.name=J.name+".shadowMap",B.map.depthTexture.format=Ci,this.type===Ro?(B.map.depthTexture.compareFunction=F?qh:Xh,B.map.depthTexture.minFilter=Tn,B.map.depthTexture.magFilter=Tn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=cn,B.map.depthTexture.magFilter=cn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let X=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();J.isPointLight!==!0&&B.updateMatrices(J,S);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let Q=0;Q<X;Q++){let ue=B.getCamera(Q);if(J.isPointLight){let q=B.camera,de=B.matrix,ge=J.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),No.setFromMatrixPosition(J.matrixWorld),q.position.copy(No),du.copy(q.position),du.add(ZE[Q]),q.up.copy(JE[Q]),q.lookAt(du),q.updateMatrixWorld(),de.makeTranslation(-No.x,-No.y,-No.z),fp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fp,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(Q);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(a)}n=B.getFrustum(Q),x(_,S,ue,J,$,this.type)}B.isPointLightShadow!==!0&&this.type===gr&&M(B,S),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,D)};function M(w,_){let S=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fn(s.x,s.y,{format:Qi,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,y,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,S,d,y,null)}function E(w,_,S,P){let A=null,D=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=A.uuid,Y=_.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let O=I[Y];O===void 0&&(O=A.clone(),I[Y]=O,_.addEventListener("dispose",b)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,P===gr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=S}return A}function x(w,_,S,P,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===gr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=e.update(w),O=w.material;if(Array.isArray(O)){let J=I.groups;for(let B=0,ee=J.length;B<ee;B++){let F=J[B],X=O[F.materialIndex];if(X&&X.visible){let $=E(w,X,P,D);w.onBeforeShadow(i,w,_,S,I,$,F),i.renderBufferDirect(S,null,I,$,w,F),w.onAfterShadow(i,w,_,S,I,$,F)}}}else if(O.visible){let J=E(w,O,P,D);w.onBeforeShadow(i,w,_,S,I,J,null),i.renderBufferDirect(S,null,I,J,w,null),w.onAfterShadow(i,w,_,S,I,J,null)}}let Y=w.children;for(let I=0,O=Y.length;I<O;I++)x(Y[I],_,S,P,A,D)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let P=c[S],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function jE(i,e){function t(){let W=!1,ye=new kt,me=null,De=new kt(0,0,0,0);return{setMask:function(Le){me!==Le&&!W&&(i.colorMask(Le,Le,Le,Le),me=Le)},setLocked:function(Le){W=Le},setClear:function(Le,Ie,We,rt,be){be===!0&&(Le*=rt,Ie*=rt,We*=rt),ye.set(Le,Ie,We,rt),De.equals(ye)===!1&&(i.clearColor(Le,Ie,We,rt),De.copy(ye))},reset:function(){W=!1,me=null,De.set(-1,0,0,0)}}}function n(){let W=!1,ye=!1,me=null,De=null,Le=null;return{setReversed:function(Ie){if(ye!==Ie){let We=e.get("EXT_clip_control");Ie?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),ye=Ie;let rt=Le;Le=null,this.setClear(rt)}},getReversed:function(){return ye},setTest:function(Ie){Ie?Ee(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Ie){me!==Ie&&!W&&(i.depthMask(Ie),me=Ie)},setFunc:function(Ie){if(ye&&(Ie=Nf[Ie]),De!==Ie){switch(Ie){case Da:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Ie}},setLocked:function(Ie){W=Ie},setClear:function(Ie){Le!==Ie&&(Le=Ie,ye&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){W=!1,me=null,De=null,Le=null,ye=!1}}}function s(){let W=!1,ye=null,me=null,De=null,Le=null,Ie=null,We=null,rt=null,be=null;return{setTest:function(Ke){W||(Ke?Ee(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(Ke){ye!==Ke&&!W&&(i.stencilMask(Ke),ye=Ke)},setFunc:function(Ke,dt,Oe){(me!==Ke||De!==dt||Le!==Oe)&&(i.stencilFunc(Ke,dt,Oe),me=Ke,De=dt,Le=Oe)},setOp:function(Ke,dt,Oe){(Ie!==Ke||We!==dt||rt!==Oe)&&(i.stencilOp(Ke,dt,Oe),Ie=Ke,We=dt,rt=Oe)},setLocked:function(Ke){W=Ke},setClear:function(Ke){be!==Ke&&(i.clearStencil(Ke),be=Ke)},reset:function(){W=!1,ye=null,me=null,De=null,Le=null,Ie=null,We=null,rt=null,be=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,b=null,w=null,_=null,S=new tt(0,0,0),P=0,A=!1,D=null,H=null,Y=null,I=null,O=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ee=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=ee>=1):F.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=ee>=2);let X=null,$={},Q=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),q=new kt().fromArray(Q),de=new kt().fromArray(ue);function ge(W,ye,me,De){let Le=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(W,Ie),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<me;We++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ye+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ie}let _e={};_e[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ee(i.DEPTH_TEST),a.setFunc(er),Re(!1),Se(Sh),Ee(i.CULL_FACE),ve(gs);function Ee(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function He(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Ye(W,ye){return u[W]!==ye?(i.bindFramebuffer(W,ye),u[W]=ye,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Be(W,ye){let me=g,De=!1;if(W){me=d.get(ye),me===void 0&&(me=[],d.set(ye,me));let Le=W.textures;if(me.length!==Le.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,We=Le.length;Ie<We;Ie++)me[Ie]=i.COLOR_ATTACHMENT0+Ie;me.length=Le.length,De=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,De=!0);De&&i.drawBuffers(me)}function we(W){return y!==W?(i.useProgram(W),y=W,!0):!1}let Ce={[xs]:i.FUNC_ADD,[sf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};Ce[of]=i.MIN,Ce[af]=i.MAX;let ce={[lf]:i.ZERO,[cf]:i.ONE,[hf]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[gf]:i.SRC_ALPHA_SATURATE,[pf]:i.DST_COLOR,[df]:i.DST_ALPHA,[uf]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[mf]:i.ONE_MINUS_DST_COLOR,[ff]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(W,ye,me,De,Le,Ie,We,rt,be,Ke){if(W===gs){p===!0&&(He(i.BLEND),p=!1);return}if(p===!1&&(Ee(i.BLEND),p=!0),W!==nf){if(W!==m||Ke!==A){if((M!==xs||b!==xs)&&(i.blendEquation(i.FUNC_ADD),M=xs,b=xs),Ke)switch(W){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",W);break}else switch(W){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",W);break}E=null,x=null,w=null,_=null,S.set(0,0,0),P=0,m=W,A=Ke}return}Le=Le||ye,Ie=Ie||me,We=We||De,(ye!==M||Le!==b)&&(i.blendEquationSeparate(Ce[ye],Ce[Le]),M=ye,b=Le),(me!==E||De!==x||Ie!==w||We!==_)&&(i.blendFuncSeparate(ce[me],ce[De],ce[Ie],ce[We]),E=me,x=De,w=Ie,_=We),(rt.equals(S)===!1||be!==P)&&(i.blendColor(rt.r,rt.g,rt.b,be),S.copy(rt),P=be),m=W,A=!1}function re(W,ye){W.side===$t?He(i.CULL_FACE):Ee(i.CULL_FACE);let me=W.side===An;ye&&(me=!me),Re(me),W.blending===xr&&W.transparent===!1?ve(gs):ve(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let De=W.stencilWrite;o.setTest(De),De&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ne(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(W){D!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),D=W)}function Se(W){W!==ef?(Ee(i.CULL_FACE),W!==H&&(W===Sh?i.cullFace(i.BACK):W===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),H=W}function Xe(W){W!==Y&&(B&&i.lineWidth(W),Y=W)}function Ne(W,ye,me){W?(Ee(i.POLYGON_OFFSET_FILL),(I!==ye||O!==me)&&(I=ye,O=me,a.getReversed()&&(ye=-ye,me=-me),i.polygonOffset(ye,me))):He(i.POLYGON_OFFSET_FILL)}function et(W){W?Ee(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function Je(W){W===void 0&&(W=i.TEXTURE0+J-1),X!==W&&(i.activeTexture(W),X=W)}function lt(W,ye,me){me===void 0&&(X===null?me=i.TEXTURE0+J-1:me=X);let De=$[me];De===void 0&&(De={type:void 0,texture:void 0},$[me]=De),(De.type!==W||De.texture!==ye)&&(X!==me&&(i.activeTexture(me),X=me),i.bindTexture(W,ye||_e[W]),De.type=W,De.texture=ye)}function Z(){let W=$[X];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function Te(){try{i.texSubImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function ne(){try{i.texSubImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function L(){try{i.texStorage2D(...arguments)}catch(W){st("WebGLState:",W)}}function T(){try{i.texStorage3D(...arguments)}catch(W){st("WebGLState:",W)}}function v(){try{i.texImage2D(...arguments)}catch(W){st("WebGLState:",W)}}function N(){try{i.texImage3D(...arguments)}catch(W){st("WebGLState:",W)}}function G(W){return f[W]!==void 0?f[W]:i.getParameter(W)}function k(W,ye){f[W]!==ye&&(i.pixelStorei(W,ye),f[W]=ye)}function ie(W){q.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),q.copy(W))}function fe(W){de.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),de.copy(W))}function oe(W,ye){let me=c.get(ye);me===void 0&&(me=new WeakMap,c.set(ye,me));let De=me.get(W);De===void 0&&(De=i.getUniformBlockIndex(ye,W.name),i.uniformBlockBinding(ye,De,De),me.set(W,De))}function he(W,ye,me){let Le=c.get(ye).get(W);l[Le]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,me),l[Le]=me)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,$={},u={},l={},d=new WeakMap,g=[],y=null,p=!1,m=null,M=null,E=null,x=null,b=null,w=null,_=null,S=new tt(0,0,0),P=0,A=!1,D=null,H=null,Y=null,I=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ee,disable:He,bindFramebuffer:Ye,drawBuffers:Be,useProgram:we,setBlending:ve,setMaterial:re,setFlipSided:Re,setCullFace:Se,setLineWidth:Xe,setPolygonOffset:Ne,setScissorTest:et,activeTexture:Je,bindTexture:lt,unbindTexture:Z,compressedTexImage2D:ht,compressedTexImage3D:te,texImage2D:v,texImage3D:N,pixelStorei:k,getParameter:G,updateUBOMapping:oe,uniformBlockBinding:he,texStorage2D:L,texStorage3D:T,texSubImage2D:Te,texSubImage3D:ne,compressedTexSubImage2D:V,compressedTexSubImage3D:j,scissor:ie,viewport:fe,reset:Ae}}function QE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return p?new OffscreenCanvas(T,v):nr("canvas")}function M(T,v,N){let G=1,k=L(T);if((k.width>N||k.height>N)&&(G=N/Math.max(k.width,k.height)),G<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let ie=Math.floor(G*k.width),fe=Math.floor(G*k.height);u===void 0&&(u=m(ie,fe));let oe=v?m(ie,fe):u;return oe.width=ie,oe.height=fe,oe.getContext("2d").drawImage(T,0,0,ie,fe),nt("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ie+"x"+fe+")."),oe}else return"data"in T&&nt("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),T;return T}function E(T){return T.generateMipmaps}function x(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,N,G,k,ie=!1){if(T!==null){if(i[T]!==void 0)return i[T];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let fe;G&&(fe=e.get("EXT_texture_norm16"),fe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=v;if(v===i.RED&&(N===i.FLOAT&&(oe=i.R32F),N===i.HALF_FLOAT&&(oe=i.R16F),N===i.UNSIGNED_BYTE&&(oe=i.R8),N===i.UNSIGNED_SHORT&&fe&&(oe=fe.R16_EXT),N===i.SHORT&&fe&&(oe=fe.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(oe=i.R8UI),N===i.UNSIGNED_SHORT&&(oe=i.R16UI),N===i.UNSIGNED_INT&&(oe=i.R32UI),N===i.BYTE&&(oe=i.R8I),N===i.SHORT&&(oe=i.R16I),N===i.INT&&(oe=i.R32I)),v===i.RG&&(N===i.FLOAT&&(oe=i.RG32F),N===i.HALF_FLOAT&&(oe=i.RG16F),N===i.UNSIGNED_BYTE&&(oe=i.RG8),N===i.UNSIGNED_SHORT&&fe&&(oe=fe.RG16_EXT),N===i.SHORT&&fe&&(oe=fe.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(oe=i.RG8UI),N===i.UNSIGNED_SHORT&&(oe=i.RG16UI),N===i.UNSIGNED_INT&&(oe=i.RG32UI),N===i.BYTE&&(oe=i.RG8I),N===i.SHORT&&(oe=i.RG16I),N===i.INT&&(oe=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),N===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),N===i.UNSIGNED_INT&&(oe=i.RGB32UI),N===i.BYTE&&(oe=i.RGB8I),N===i.SHORT&&(oe=i.RGB16I),N===i.INT&&(oe=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),N===i.UNSIGNED_INT&&(oe=i.RGBA32UI),N===i.BYTE&&(oe=i.RGBA8I),N===i.SHORT&&(oe=i.RGBA16I),N===i.INT&&(oe=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&fe&&(oe=fe.RGB16_EXT),N===i.SHORT&&fe&&(oe=fe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),v===i.RGBA){let he=ie?$r:Et.getTransfer(k);N===i.FLOAT&&(oe=i.RGBA32F),N===i.HALF_FLOAT&&(oe=i.RGBA16F),N===i.UNSIGNED_BYTE&&(oe=he===Rt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&fe&&(oe=fe.RGBA16_EXT),N===i.SHORT&&fe&&(oe=fe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(T,v){let N;return T?v===null||v===Qn||v===_s?N=i.DEPTH24_STENCIL8:v===ei?N=i.DEPTH32F_STENCIL8:v===_r&&(N=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===_s?N=i.DEPTH_COMPONENT24:v===ei?N=i.DEPTH_COMPONENT32F:v===_r&&(N=i.DEPTH_COMPONENT16),N}function S(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),y.register(T,v,v)}function A(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),y.unregister(v))}function D(T){Y(T.target)}function H(T){I(T.target)}function Y(T){T.removeEventListener("dispose",D),A(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function I(T){T.removeEventListener("dispose",H),A(T),ee(T)}function O(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):Y(v))}g.clear(),f.clear()}function J(T){let v=n.get(T);if(v.__webglInit===void 0)return;let N=T.source,G=d.get(N);if(G){let k=G[v.__cacheKey];k.usedTimes--,k.usedTimes===0&&B(T),Object.keys(G).length===0&&d.delete(N)}n.remove(T)}function B(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let N=T.source,G=d.get(N);delete G[v.__cacheKey],a.memory.textures--}function ee(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=T.depthTexture;if(N&&N.renderTarget===T&&Y(N),T.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let ie=0;ie<v.__webglFramebuffer[k].length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[k][ie]);else i.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)i.deleteFramebuffer(v.__webglFramebuffer[k]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=T.textures;for(let k=0,ie=G.length;k<ie;k++){let fe=n.get(G[k]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(G[k])}n.remove(T)}let F=0;function X(){F=0}function $(){return F}function Q(T){F=T}function ue(){let T=F;return T>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function q(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function de(T,v){let N=n.get(T);if(T.isVideoTexture&&V(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let G=T.image;if(G===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(N,T,v);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function ge(T,v){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){re(N,T,v);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function _e(T,v){let N=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){re(N,T,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function Ee(T,v){let N=n.get(T);if(T.version>0&&N.__version!==T.version){Re(N,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let He={[ci]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},Ye={[cn]:i.NEAREST,[bf]:i.NEAREST_MIPMAP_NEAREST,[Co]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[vl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Be={[Rf]:i.NEVER,[Yh]:i.ALWAYS,[Af]:i.LESS,[Xh]:i.LEQUAL,[Cf]:i.EQUAL,[qh]:i.GEQUAL,[Pf]:i.GREATER,[If]:i.NOTEQUAL};function we(T,v){if(v.type===ei&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Tn||v.magFilter===vl||v.magFilter===Co||v.magFilter===Hi||v.minFilter===Tn||v.minFilter===vl||v.minFilter===Co||v.minFilter===Hi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,He[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,He[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,He[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ye[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ye[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===cn||v.minFilter!==Co&&v.minFilter!==Hi||v.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ce(T,v){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",D),P(v));let G=v.source,k=d.get(G);k===void 0&&(k={},d.set(G,k));let ie=q(v);if(ie!==T.__cacheKey){k[ie]===void 0&&(k[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),k[ie].usedTimes++;let fe=k[T.__cacheKey];fe!==void 0&&(k[T.__cacheKey].usedTimes--,fe.usedTimes===0&&B(v)),T.__cacheKey=ie,T.__webglTexture=k[ie].texture}return N}function ce(T,v,N){return Math.floor(Math.floor(T/N)/v)}function ve(T,v,N,G){let ie=T.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,G,v.data);else{ie.sort((W,ye)=>W.start-ye.start);let fe=0;for(let W=1;W<ie.length;W++){let ye=ie[fe],me=ie[W],De=ye.start+ye.count,Le=ce(me.start,v.width,4),Ie=ce(ye.start,v.width,4);me.start<=De+1&&Le===Ie&&ce(me.start+me.count-1,v.width,4)===Le?ye.count=Math.max(ye.count,me.start+me.count-ye.start):(++fe,ie[fe]=me)}ie.length=fe+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let W=0,ye=ie.length;W<ye;W++){let me=ie[W],De=Math.floor(me.start/4),Le=Math.ceil(me.count/4),Ie=De%v.width,We=Math.floor(De/v.width),rt=Le,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ie,We,rt,be,N,G,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function re(T,v,N){let G=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(G=i.TEXTURE_3D);let k=Ce(T,v),ie=v.source;t.bindTexture(G,T.__webglTexture,i.TEXTURE0+N);let fe=n.get(ie);if(ie.version!==fe.__version||k===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let be=Et.getPrimaries(Et.workingColorSpace),Ke=v.colorSpace===Ni?null:Et.getPrimaries(v.colorSpace),dt=v.colorSpace===Ni||be===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let he=M(v.image,!1,s.maxTextureSize);he=j(v,he);let Ae=r.convert(v.format,v.colorSpace),W=r.convert(v.type),ye=w(v.internalFormat,Ae,W,v.normalized,v.colorSpace,v.isVideoTexture);we(G,v);let me,De=v.mipmaps,Le=v.isVideoTexture!==!0,Ie=fe.__version===void 0||k===!0,We=ie.dataReady,rt=S(v,he);if(v.isDepthTexture)ye=_(v.format===Bi,v.type),Ie&&(Le?t.texStorage2D(i.TEXTURE_2D,1,ye,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ye,he.width,he.height,0,Ae,W,null));else if(v.isDataTexture)if(De.length>0){Le&&Ie&&t.texStorage2D(i.TEXTURE_2D,rt,ye,De[0].width,De[0].height);for(let be=0,Ke=De.length;be<Ke;be++)me=De[be],Le?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,Ae,W,me.data):t.texImage2D(i.TEXTURE_2D,be,ye,me.width,me.height,0,Ae,W,me.data);v.generateMipmaps=!1}else Le?(Ie&&t.texStorage2D(i.TEXTURE_2D,rt,ye,he.width,he.height),We&&ve(v,he,Ae,W)):t.texImage2D(i.TEXTURE_2D,0,ye,he.width,he.height,0,Ae,W,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Le&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ye,De[0].width,De[0].height,he.depth);for(let be=0,Ke=De.length;be<Ke;be++)if(me=De[be],v.format!==ni)if(Ae!==null)if(Le){if(We)if(v.layerUpdates.size>0){let dt=su(me.width,me.height,v.format,v.type);for(let Oe of v.layerUpdates){let wt=me.data.subarray(Oe*dt/me.data.BYTES_PER_ELEMENT,(Oe+1)*dt/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Oe,me.width,me.height,1,Ae,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,me.width,me.height,he.depth,Ae,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ye,me.width,me.height,he.depth,0,me.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,me.width,me.height,he.depth,Ae,W,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ye,me.width,me.height,he.depth,0,Ae,W,me.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Le&&Ie&&t.texStorage2D(i.TEXTURE_2D,rt,ye,De[0].width,De[0].height);for(let be=0,Ke=De.length;be<Ke;be++)me=De[be],v.format!==ni?Ae!==null?Le?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,Ae,me.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ye,me.width,me.height,0,me.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,me.width,me.height,Ae,W,me.data):t.texImage2D(i.TEXTURE_2D,be,ye,me.width,me.height,0,Ae,W,me.data)}else if(v.isDataArrayTexture)if(Le){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ye,he.width,he.height,he.depth),We)if(v.layerUpdates.size>0){let be=su(he.width,he.height,v.format,v.type);for(let Ke of v.layerUpdates){let dt=he.data.subarray(Ke*be/he.data.BYTES_PER_ELEMENT,(Ke+1)*be/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,he.width,he.height,1,Ae,W,dt)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,W,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,he.width,he.height,he.depth,0,Ae,W,he.data);else if(v.isData3DTexture)Le?(Ie&&t.texStorage3D(i.TEXTURE_3D,rt,ye,he.width,he.height,he.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,W,he.data)):t.texImage3D(i.TEXTURE_3D,0,ye,he.width,he.height,he.depth,0,Ae,W,he.data);else if(v.isFramebufferTexture){if(Ie)if(Le)t.texStorage2D(i.TEXTURE_2D,rt,ye,he.width,he.height);else{let be=he.width,Ke=he.height;for(let dt=0;dt<rt;dt++)t.texImage2D(i.TEXTURE_2D,dt,ye,be,Ke,0,Ae,W,null),be>>=1,Ke>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),he.parentNode!==be){be.appendChild(he),f.add(v),be.onpaint=Ke=>{let dt=Ke.changedElements;for(let Oe of f)dt.includes(Oe.image)&&(Oe.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let dt=i.RGBA,Oe=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,Oe,wt,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Le&&Ie){let be=L(De[0]);t.texStorage2D(i.TEXTURE_2D,rt,ye,be.width,be.height)}for(let be=0,Ke=De.length;be<Ke;be++)me=De[be],Le?We&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Ae,W,me):t.texImage2D(i.TEXTURE_2D,be,ye,Ae,W,me);v.generateMipmaps=!1}else if(Le){if(Ie){let be=L(he);t.texStorage2D(i.TEXTURE_2D,rt,ye,be.width,be.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,W,he)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ae,W,he);E(v)&&v.mipmapsAutoUpdate===!0&&x(G),fe.__version=ie.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Re(T,v,N){if(v.image.length!==6)return;let G=Ce(T,v),k=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+N);let ie=n.get(k);if(k.version!==ie.__version||G===!0){t.activeTexture(i.TEXTURE0+N);let fe=Et.getPrimaries(Et.workingColorSpace),oe=v.colorSpace===Ni?null:Et.getPrimaries(v.colorSpace),he=v.colorSpace===Ni||fe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ae=v.isCompressedTexture||v.image[0].isCompressedTexture,W=v.image[0]&&v.image[0].isDataTexture,ye=[];for(let Oe=0;Oe<6;Oe++)!Ae&&!W?ye[Oe]=M(v.image[Oe],!0,s.maxCubemapSize):ye[Oe]=W?v.image[Oe].image:v.image[Oe],ye[Oe]=j(v,ye[Oe]);let me=ye[0],De=r.convert(v.format,v.colorSpace),Le=r.convert(v.type),Ie=w(v.internalFormat,De,Le,v.normalized,v.colorSpace),We=v.isVideoTexture!==!0,rt=ie.__version===void 0||G===!0,be=k.dataReady,Ke=S(v,me);we(i.TEXTURE_CUBE_MAP,v);let dt;if(v.isDepthTexture){if(Ie=_(v.format===Bi,v.type),rt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,me.width,me.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ie,me.width,me.height,0,De,Le,null)}else if(Ae){We&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ie,me.width,me.height);for(let Oe=0;Oe<6;Oe++){dt=ye[Oe].mipmaps;for(let wt=0;wt<dt.length;wt++){let qt=dt[wt];v.format!==ni?De!==null?We?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt,0,0,qt.width,qt.height,De,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt,Ie,qt.width,qt.height,0,qt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt,0,0,qt.width,qt.height,De,Le,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt,Ie,qt.width,qt.height,0,De,Le,qt.data)}}}else{if(dt=v.mipmaps,We&&rt){dt.length>0&&Ke++;let Oe=L(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Ie,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(W){We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ye[Oe].width,ye[Oe].height,De,Le,ye[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ie,ye[Oe].width,ye[Oe].height,0,De,Le,ye[Oe].data);for(let wt=0;wt<dt.length;wt++){let qn=dt[wt].image[Oe].image;We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt+1,0,0,qn.width,qn.height,De,Le,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt+1,Ie,qn.width,qn.height,0,De,Le,qn.data)}}else{We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,De,Le,ye[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ie,De,Le,ye[Oe]);for(let wt=0;wt<dt.length;wt++){let qt=dt[wt];We?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt+1,0,0,De,Le,qt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,wt+1,Ie,De,Le,qt.image[Oe])}}}E(v)&&v.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ie.__version=k.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Se(T,v,N,G,k,ie){let fe=r.convert(N.format,N.colorSpace),oe=r.convert(N.type),he=w(N.internalFormat,fe,oe,N.normalized,N.colorSpace),Ae=n.get(v),W=n.get(N);if(W.__renderTarget=v,!Ae.__hasExternalTextures){let ye=Math.max(1,v.width>>ie),me=Math.max(1,v.height>>ie);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,ie,he,ye,me,v.depth,0,fe,oe,null):t.texImage2D(k,ie,he,ye,me,0,fe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,k,W.__webglTexture,0,Te(v)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,k,W.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let G=v.depthTexture,k=G&&G.isDepthTexture?G.type:null,ie=_(v.stencilBuffer,k),fe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(v),ie,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,T)}else{let G=v.textures;for(let k=0;k<G.length;k++){let ie=G[k],fe=r.convert(ie.format,ie.colorSpace),oe=r.convert(ie.type),he=w(ie.internalFormat,fe,oe,ie.normalized,ie.colorSpace);ne(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(v),he,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(T,v,N){let G=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(v.depthTexture);k.__renderTarget=v;let ie=G?v.depthTexture.image[0]:v.depthTexture.image;(!k.__webglTexture||ie.width!==v.width||ie.height!==v.height)&&(ie.width=v.width,ie.height=v.height,v.depthTexture.needsUpdate=!0),G?Ee(v.depthTexture,0):de(v.depthTexture,0);let fe=k.__webglTexture,oe=Te(v),he=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Ae=v.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ci)ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,fe,0);else if(v.depthTexture.format===Bi)ne(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,he,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,he,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(T){let v=n.get(T),N=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let G=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),G){let k=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,G.removeEventListener("dispose",k)};G.addEventListener("dispose",k),v.__depthDisposeCallback=k}v.__boundDepthTexture=G}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let G=0;G<6;G++)Ne(v.__webglFramebuffer[G],T,G);else T.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],T,0):Ne(v.__webglFramebuffer,T,0);else if(N){v.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[G]),v.__webglDepthbuffer[G]===void 0)v.__webglDepthbuffer[G]=i.createRenderbuffer(),Xe(v.__webglDepthbuffer[G],T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ie)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Xe(v.__webglDepthbuffer,T,!1);else{let k=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(T,v,N){let G=n.get(T);v!==void 0&&Se(G.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&et(T)}function lt(T){let v=T.texture,N=n.get(T),G=n.get(v);T.addEventListener("dispose",H),P(T);let k=T.textures,ie=T.isWebGLCubeRenderTarget===!0,fe=k.length>1;if(fe||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=v.version,a.memory.textures++),ie){N.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0){N.__webglFramebuffer[oe]=[];for(let he=0;he<v.mipmaps.length;he++)N.__webglFramebuffer[oe][he]=i.createFramebuffer()}else N.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let oe=0;oe<v.mipmaps.length;oe++)N.__webglFramebuffer[oe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(fe)for(let oe=0,he=k.length;oe<he;oe++){let Ae=n.get(k[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ne(T)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let oe=0;oe<k.length;oe++){let he=k[oe];N.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[oe]);let Ae=r.convert(he.format,he.colorSpace),W=r.convert(he.type),ye=w(he.internalFormat,Ae,W,he.normalized,he.colorSpace,T.isXRRenderTarget===!0),me=Te(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,N.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),we(i.TEXTURE_CUBE_MAP,v);for(let oe=0;oe<6;oe++)if(v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)Se(N.__webglFramebuffer[oe][he],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,he);else Se(N.__webglFramebuffer[oe],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);E(v)?x(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let oe=0,he=k.length;oe<he;oe++){let Ae=k[oe],W=n.get(Ae),ye=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ye=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,W.__webglTexture),we(ye,Ae),Se(N.__webglFramebuffer,T,Ae,i.COLOR_ATTACHMENT0+oe,ye,0),E(Ae)&&x(ye)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,G.__webglTexture),we(oe,v),v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)Se(N.__webglFramebuffer[he],T,v,i.COLOR_ATTACHMENT0,oe,he);else Se(N.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,oe,0);E(v)?x(oe):v.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&et(T)}function Z(T){let v=T.textures;for(let N=0,G=v.length;N<G;N++){let k=v[N];if(E(k)&&k.mipmapsAutoUpdate===!0){let ie=b(T),fe=n.get(k).__webglTexture;t.bindTexture(ie,fe),x(ie),t.unbindTexture()}}}let ht=[];function te(T){if(T.samples>0){if(ne(T)===!1){let v=T.textures,N=T.width,G=T.height,k=i.COLOR_BUFFER_BIT,ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(T),oe=v.length>1;if(oe)for(let Ae=0;Ae<v.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ae=0;Ae<v.length;Ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let W=n.get(v[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,N,G,0,0,N,G,k,i.NEAREST),l===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+Ae),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&ht.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<v.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Ae]);let W=n.get(v[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,W,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Te(T){return Math.min(s.maxSamples,T.samples)}function ne(T){let v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function V(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function j(T,v){let N=T.colorSpace,G=T.format,k=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Yr&&N!==Ni&&(Et.getTransfer(N)===Rt?(G!==ni||k!==Pn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",N)),v}function L(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=Q,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=_e,this.setTextureCube=Ee,this.rebindTextures=Je,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=ne,this.dispose=O}function eM(i,e){function t(n,s=Ni){let r,a=Et.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===zh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===ni)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Do)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Hl||n===Bl||n===Nl||n===Fl||n===Ho||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Hl)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ho)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===Bo||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function sM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,tu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,E,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),E=M.envMap,x=M.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rM(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function o(M,E){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",p));let b=E.program;n.updateUBOMapping(M,b);let w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){let E=i.createBuffer(),x=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,b),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],x=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,_=x.length;w<_;w++){let S=x[w];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],w,P,b);else h(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,x,b){if(u(M,E,x,b)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){let A=_[P],D=y(A,!0);f(A,M.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function f(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function u(M,E,x,b){let w=M.value,_=E+"_"+x;if(Array.isArray(w)){b[_]===void 0&&(b[_]=[]);let S=b[_],P=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(P=!0);return P}return d(w,b,_)}function d(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let b=E[x];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function g(M){let E=M.uniforms,x=0,b=16;for(let _=0,S=E.length;_<S;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let A=0,D=P.length;A<D;A++){let H=P[A],Y=Array.isArray(H.value)?H.value:[H.value],I=Array.isArray(E[_])||Array.isArray(H.value),O=x;for(let B=0,ee=Y.length;B<ee;B++){let F=Y[B],X=y(F,I),$=x%b,Q=$%X.boundary,ue=$+Q;x+=Q,ue!==0&&b-ue<X.storage&&(x+=b-ue),B===0&&(O=x),x+=X.storage}let J=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new J((x-O)/Float32Array.BYTES_PER_ELEMENT),H.__offset=O}}let w=x%b;return w>0&&(x+=b-w),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){let E=M.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function aM(){return fi===null&&(fi=new Xa(oM,16,16,Qi,ti),fi.name="DFG_LUT",fi.minFilter=Tn,fi.magFilter=Tn,fi.wrapS=Cn,fi.wrapT=Cn,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var wg,Sg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Bg,Ng,Fg,Ug,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,wx,Sx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Bx,Nx,Fx,Ux,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Ey,My,vy,by,wy,Sy,Ty,Ry,Ay,Cy,Py,Iy,Ly,Dy,Hy,By,Ny,Fy,Uy,Oy,ky,Gy,zy,Vy,Wy,Xy,qy,Yy,$y,Zy,Jy,Ky,jy,Qy,e_,t_,n_,mt,ze,pi,oc,i_,mp,Uo,Yf,c_,h_,gp,xp,u_,d_,f_,lc,w_,yp,_p,Ep,Mp,vp,bp,Kf,jf,Qf,ep,tp,fu,pu,mu,uu,Er,fE,pE,sp,yE,ac,wE,TE,AE,PE,LE,BE,xu,yu,VE,YE,$E,ZE,JE,fp,No,du,tM,nM,_u,Eu,iM,wp,oM,fi,Oo,Go=Gi(()=>{hu();hu();wg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pg=`#ifdef USE_AOMAP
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
#endif`,Ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lg=`#ifdef USE_BATCHING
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
#endif`,Dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,Mx=`uniform sampler2D dfgLUT;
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
}`,vx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,cy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,py=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,my=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wy=`uniform sampler2D t2D;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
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
}`,Fy=`#include <common>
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
}`,Oy=`#define LAMBERT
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
}`,ky=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Vy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define PHONG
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
}`,qy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Zy=`#define TOON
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
}`,Jy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,e_=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:wg,alphahash_pars_fragment:Sg,alphamap_fragment:Tg,alphamap_pars_fragment:Rg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Pg,aomap_pars_fragment:Ig,batching_pars_vertex:Lg,batching_vertex:Dg,begin_vertex:Hg,beginnormal_vertex:Bg,bsdfs:Ng,iridescence_fragment:Fg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Og,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:zg,color_fragment:Vg,color_pars_fragment:Wg,color_pars_vertex:Xg,color_vertex:qg,common:Yg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Zg,displacementmap_vertex:Jg,emissivemap_fragment:Kg,emissivemap_pars_fragment:jg,colorspace_fragment:Qg,colorspace_pars_fragment:ex,envmap_fragment:tx,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ox,fog_pars_vertex:ax,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:dx,lights_lambert_pars_fragment:fx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:yx,lights_phong_pars_fragment:_x,lights_physical_fragment:Ex,lights_physical_pars_fragment:Mx,lights_fragment_begin:vx,lights_fragment_maps:bx,lights_fragment_end:wx,lightprobes_pars_fragment:Sx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Hx,metalnessmap_pars_fragment:Bx,morphinstance_vertex:Nx,morphcolor_vertex:Fx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Ox,morphtarget_vertex:kx,normal_fragment_begin:Gx,normal_fragment_maps:zx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:ey,dithering_fragment:ty,dithering_pars_fragment:ny,roughnessmap_fragment:iy,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:ry,shadowmap_pars_vertex:oy,shadowmap_vertex:ay,shadowmask_pars_fragment:ly,skinbase_vertex:cy,skinning_pars_vertex:hy,skinning_vertex:uy,skinnormal_vertex:dy,specularmap_fragment:fy,specularmap_pars_fragment:py,tonemapping_fragment:my,tonemapping_pars_fragment:gy,transmission_fragment:xy,transmission_pars_fragment:yy,uv_pars_fragment:_y,uv_pars_vertex:Ey,uv_vertex:My,worldpos_vertex:vy,background_vert:by,background_frag:wy,backgroundCube_vert:Sy,backgroundCube_frag:Ty,cube_vert:Ry,cube_frag:Ay,depth_vert:Cy,depth_frag:Py,distance_vert:Iy,distance_frag:Ly,equirect_vert:Dy,equirect_frag:Hy,linedashed_vert:By,linedashed_frag:Ny,meshbasic_vert:Fy,meshbasic_frag:Uy,meshlambert_vert:Oy,meshlambert_frag:ky,meshmatcap_vert:Gy,meshmatcap_frag:zy,meshnormal_vert:Vy,meshnormal_frag:Wy,meshphong_vert:Xy,meshphong_frag:qy,meshphysical_vert:Yy,meshphysical_frag:$y,meshtoon_vert:Zy,meshtoon_frag:Jy,points_vert:Ky,points_frag:jy,shadow_vert:Qy,shadow_frag:e_,sprite_vert:t_,sprite_frag:n_},ze={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},pi={basic:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:vn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:vn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new tt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:vn([ze.points,ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:vn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:vn([ze.common,ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:vn([ze.sprite,ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:vn([ze.common,ze.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:vn([ze.lights,ze.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};pi.physical={uniforms:vn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};oc={r:0,b:0,g:0},i_=new It,mp=new at;mp.set(-1,0,0,0,1,0,0,0,1);Uo=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:gs});r.uniforms.tEquirect.value=t;let a=new R(s,r),o=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Tn),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yf=256,c_=3,h_=20,gp=256,xp=16,u_=3,d_=new z,f_=new tt,lc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pr(1,10,null),this._boxMesh=new R(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=d_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(f_));let p=new pr(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,Kh(e))}_fromTexture(e,t){e.mapping===ys||e.mapping===yr?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-c_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ys||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-u_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=g_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};w_={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};yp=new _n,_p=new Di(1,1),Ep=new no(1),Mp=new Zr,vp=new Wa,bp=new to,Kf=[],jf=[],Qf=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}},pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uE(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);dE(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};fE=37297,pE=0;sp=new at;yE={[Ih]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Ao]:"ACESFilmic",[Bh]:"AgX",[Nh]:"Neutral",[Hh]:"Custom"};ac=new z;wE=/^[ \t]*#include +<([\w\d./]+)>/gm;TE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;AE={[Ro]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};PE={[yr]:"ENVMAP_MODE_REFRACTION"};LE={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Mf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};BE=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yu(e),t.set(e,n)),n}},yu=class{constructor(e){this.id=BE++,this.code=e,this.usedTimes=0}};VE=0;YE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$E=`uniform sampler2D shadow_pass;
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
}`,ZE=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],JE=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],fp=new It,No=new z,du=new z;tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ui({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new R(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new _u,m={},M=t.getContextAttributes(),E=null,x=null,b=[],w=[],_=new Pe,S=null,P=null,A=new Sn;A.viewport=new kt;let D=new Sn;D.viewport=new kt;let H=[A,D],Y=new gl,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let de=b[q];return de===void 0&&(de=new ar,b[q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(q){let de=b[q];return de===void 0&&(de=new ar,b[q]=de),de.getGripSpace()},this.getHand=function(q){let de=b[q];return de===void 0&&(de=new ar,b[q]=de),de.getHandSpace()};function J(q){let de=w.indexOf(q.inputSource);if(de===-1)return;let ge=b[de];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<b.length;q++){let de=w[q];de!==null&&(w[q]=null,b[q].disconnect(de))}I=null,O=null,p.reset();for(let q in m)delete m[q];if(e.setRenderTarget(E),d=null,u=null,f=null,s=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",B),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,_e=null,Ee=null;M.depth&&(Ee=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?Bi:Ci,_e=M.stencil?_s:Qn);let He={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Fn(u.textureWidth,u.textureHeight,{format:ni,type:Pn,depthTexture:new Di(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fn(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(q){for(let de=0;de<q.removed.length;de++){let ge=q.removed[de],_e=w.indexOf(ge);_e>=0&&(w[_e]=null,b[_e].disconnect(ge))}for(let de=0;de<q.added.length;de++){let ge=q.added[de],_e=w.indexOf(ge);if(_e===-1){for(let He=0;He<b.length;He++)if(He>=w.length){w.push(ge),_e=He;break}else if(w[He]===null){w[He]=ge,_e=He;break}if(_e===-1)break}let Ee=b[_e];Ee&&Ee.connect(ge)}}function F(q,de){de===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(de.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let de=q.near,ge=q.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),Y.near=D.near=A.near=de,Y.far=D.far=A.far=ge,(I!==Y.near||O!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),I=Y.near,O=Y.far),Y.layers.mask=q.layers.mask|6,A.layers.mask=Y.layers.mask&-5,D.layers.mask=Y.layers.mask&-3;let _e=q.parent,Ee=Y.cameras;F(Y,_e);for(let He=0;He<Ee.length;He++)F(Ee[He],_e);Y.projectionMatrix.copy(A.projectionMatrix),Y.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),X(q,Y,_e)};function X(q,de,ge){ge===null?q.matrix.copy(de.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(de.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(de.projectionMatrix),q.projectionMatrixInverse.copy(de.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=sr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(q){return m[q]};let $=null;function Q(q,de){if(h=de.getViewerPose(c||a),g=de,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let _e=!1;ge.length!==Y.cameras.length&&(Y.cameras.length=0,_e=!0);for(let Be=0;Be<ge.length;Be++){let we=ge[Be],Ce=null;if(d!==null)Ce=d.getViewport(we);else{let ve=f.getViewSubImage(u,we);Ce=ve.viewport,Be===0&&(e.setRenderTargetTextures(x,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(x))}let ce=H[Be];ce===void 0&&(ce=new Sn,ce.layers.enable(Be),ce.viewport=new kt,H[Be]=ce),ce.matrix.fromArray(we.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(we.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Be===0&&(Y.matrix.copy(ce.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),_e===!0&&Y.cameras.push(ce)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Be=f.getDepthInformation(ge[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(Ee&&Ee.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<ge.length;Be++){let we=ge[Be].camera;if(we){let Ce=m[we];Ce||(Ce=new io,m[we]=Ce);let ce=f.getCameraImage(we);Ce.sourceTexture=ce}}}}for(let ge=0;ge<b.length;ge++){let _e=w[ge],Ee=b[ge];_e!==null&&Ee!==void 0&&Ee.update(_e,de,c||a)}$&&$(q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let ue=new pp;ue.setAnimationLoop(Q),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},iM=new It,wp=new at;wp.set(-1,0,0,0,1,0,0,0,1);oM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;Oo=class{constructor(e={}){let{canvas:t=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,p=new Set([Al,Rl,Tl]),m=new Set([Pn,Qn,_r,_s,wl,Sl]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},b=null,w=null,_=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,H=null,Y=null,I=null,O=null;this._outputColorSpace=pt;let J=0,B=0,ee=null,F=-1,X=null,$=new kt,Q=new kt,ue=null,q=new tt(0),de=0,ge=t.width,_e=t.height,Ee=1,He=null,Ye=null,Be=new kt(0,0,ge,_e),we=new kt(0,0,ge,_e),Ce=!1,ce=new $i,ve=new qa,re=!1,Re=!1,Se=new It,Xe=new z,Ne=new kt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function lt(){return ee===null?Ee:1}let Z=n;function ht(C,K){return t.getContext(C,K)}let te,Te,ne,V,j,L,T,v,N,G,k,ie,fe,oe,he,Ae,W,ye,me,De,Le,Ie,We;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),Z===null){let K="webgl2";if(Z=ht(K,C),Z===null)throw ht(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),st("WebGLRenderer: "+C.message),C}function rt(){te=new y_(Z),te.init(),Le=new eM(Z,te),Te=new a_(Z,te,e,Le),ne=new jE(Z,te),Te.reversedDepthBuffer&&u&&ne.buffers.depth.setReversed(!0),Y=Z.createFramebuffer(),I=Z.createFramebuffer(),O=Z.createFramebuffer(),V=new M_(Z),j=new UE,L=new QE(Z,te,ne,j,Te,Le,V),T=new x_(A),v=new bg(Z),Ie=new r_(Z,v),N=new __(Z,v,V,Ie),G=new b_(Z,N,v,Ie,V),ye=new v_(Z,Te,L),he=new l_(j),k=new FE(A,T,te,Te,Ie,he),ie=new sM(A,j),fe=new kE,oe=new qE(te),W=new s_(A,T,ne,G,g,l),Ae=new KE(A,G,Te),We=new rM(Z,V,Te,ne),me=new o_(Z,te,V),De=new E_(Z,te,V),V.programs=k.programs,A.capabilities=Te,A.extensions=te,A.properties=j,A.renderLists=fe,A.shadowMap=Ae,A.state=ne,A.info=V}y!==Pn&&(P=new S_(y,t.width,t.height,o,s,r));let be=new Eu(A,Z);this.xr=be,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let C=te.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=te.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(C){C!==void 0&&(Ee=C,this.setSize(ge,_e,!1))},this.getSize=function(C){return C.set(ge,_e)},this.setSize=function(C,K,pe=!0){if(be.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=C,_e=K,t.width=Math.floor(C*Ee),t.height=Math.floor(K*Ee),pe===!0&&(t.style.width=C+"px",t.style.height=K+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(ge*Ee,_e*Ee).floor()},this.setDrawingBufferSize=function(C,K,pe){ge=C,_e=K,Ee=pe,t.width=Math.floor(C*pe),t.height=Math.floor(K*pe),this.setViewport(0,0,C,K)},this.setEffects=function(C){if(y===Pn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let K=0;K<C.length;K++)if(C[K].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy($)},this.getViewport=function(C){return C.copy(Be)},this.setViewport=function(C,K,pe,ae){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,K,pe,ae),ne.viewport($.copy(Be).multiplyScalar(lt()).round())},this.getScissor=function(C){return C.copy(we)},this.setScissor=function(C,K,pe,ae){C.isVector4?we.set(C.x,C.y,C.z,C.w):we.set(C,K,pe,ae),ne.scissor(Q.copy(we).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){ne.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){He=C},this.setTransparentSort=function(C){Ye=C},this.getClearColor=function(C){return C.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,pe=!0){let ae=0;if(C){let le=!1;if(ee!==null){let Ue=ee.texture.format;le=p.has(Ue)}if(le){let Ue=ee.texture.type,qe=m.has(Ue),Fe=W.getClearColor(),Ve=W.getClearAlpha(),je=Fe.r,ut=Fe.g,yt=Fe.b;qe?(M[0]=je,M[1]=ut,M[2]=yt,M[3]=Ve,Z.clearBufferuiv(Z.COLOR,0,M)):(E[0]=je,E[1]=ut,E[2]=yt,E[3]=Ve,Z.clearBufferiv(Z.COLOR,0,E))}else ae|=Z.COLOR_BUFFER_BIT}K&&(ae|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ae|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&Z.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),H=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),W.dispose(),fe.dispose(),oe.dispose(),L.dispose(),j.dispose(),T.dispose(),G.dispose(),N.dispose(),Ie.dispose(),We.dispose(),k.dispose(),be.dispose(),be.removeEventListener("sessionstart",rd),be.removeEventListener("sessionend",od),as.stop()};function Ke(C){C.preventDefault(),Zh("WebGLRenderer: Context Lost."),D=!0}function dt(){Zh("WebGLRenderer: Context Restored."),D=!1;let C=V.autoReset,K=Ae.enabled,pe=Ae.autoUpdate,ae=Ae.needsUpdate,le=Ae.type;rt(),V.autoReset=C,Ae.enabled=K,Ae.autoUpdate=pe,Ae.needsUpdate=ae,Ae.type=le}function Oe(C){st("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function wt(C){let K=C.target;K.removeEventListener("dispose",wt),qt(K)}function qt(C){qn(C),j.remove(C)}function qn(C){let K=j.get(C).programs;K!==void 0&&(K.forEach(function(pe){k.releaseProgram(pe)}),C.isShaderMaterial&&k.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,pe,ae,le,Ue){K===null&&(K=et);let qe=le.isMesh&&le.matrixWorld.determinantAffine()<0,Fe=Jm(C,K,pe,ae,le);ne.setMaterial(ae,qe);let Ve=pe.index,je=1;if(ae.wireframe===!0){if(Ve=N.getWireframeAttribute(pe),Ve===void 0)return;je=2}let ut=pe.drawRange,yt=pe.attributes.position,$e=ut.start*je,_t=(ut.start+ut.count)*je;Ue!==null&&($e=Math.max($e,Ue.start*je),_t=Math.min(_t,(Ue.start+Ue.count)*je)),Ve!==null?($e=Math.max($e,0),_t=Math.min(_t,Ve.count)):yt!=null&&($e=Math.max($e,0),_t=Math.min(_t,yt.count));let Jt=_t-$e;if(Jt<0||Jt===1/0)return;Ie.setup(le,ae,Fe,pe,Ve);let Bt,Dt=me;if(Ve!==null&&(Bt=v.get(Ve),Dt=De,Dt.setIndex(Bt)),le.isMesh)ae.wireframe===!0?(ne.setLineWidth(ae.wireframeLinewidth*lt()),Dt.setMode(Z.LINES)):Dt.setMode(Z.TRIANGLES);else if(le.isLine){let mn=ae.linewidth;mn===void 0&&(mn=1),ne.setLineWidth(mn*lt()),le.isLineSegments?Dt.setMode(Z.LINES):le.isLineLoop?Dt.setMode(Z.LINE_LOOP):Dt.setMode(Z.LINE_STRIP)}else le.isPoints?Dt.setMode(Z.POINTS):le.isSprite&&Dt.setMode(Z.TRIANGLES);if(le.isBatchedMesh)if(te.get("WEBGL_multi_draw"))Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let mn=le._multiDrawStarts,Ze=le._multiDrawCounts,wn=le._multiDrawCount,St=Ve?v.get(Ve).bytesPerElement:1,ls=j.get(ae).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)ls.setValue(Z,"_gl_DrawID",gn),Dt.render(mn[gn]/St,Ze[gn])}else if(le.isInstancedMesh)Dt.renderInstances($e,Jt,le.count);else if(pe.isInstancedBufferGeometry){let mn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ze=Math.min(pe.instanceCount,mn);Dt.renderInstances($e,Jt,Ze)}else Dt.render($e,Jt)};function Hr(C,K,pe,ae){H!==null&&C.isNodeMaterial&&H.setObject(ae,C),re===!0&&he.setState(C,pe,!1),C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=An,C.needsUpdate=!0,Br(C,K,ae),C.side=ji,C.needsUpdate=!0,Br(C,K,ae),C.side=$t):Br(C,K,ae)}this.compile=function(C,K,pe=null){pe===null&&(pe=C),H!==null&&H.renderStart(C,K,pe),w=oe.get(pe),w.init(K),S.push(w),pe.traverseVisible(function(le){le.isLight&&le.layers.test(K.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),C!==pe&&C.traverseVisible(function(le){le.isLight&&le.layers.test(K.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),Re=this.localClippingEnabled,re=he.init(this.clippingPlanes,Re),re===!0&&he.setGlobalState(this.clippingPlanes,K),H!==null&&Ae.render(w.state.shadowsArray,pe,K);let ae=new Set;return C.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ue=le.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Fe=Ue[qe];Hr(Fe,pe,K,le),ae.add(Fe)}else Hr(Ue,pe,K,le),ae.add(Ue)}),w=S.pop(),H!==null&&H.renderEnd(),ae},this.compileAsync=function(C,K,pe=null){let ae=this.compile(C,K,pe);return new Promise(le=>{function Ue(){if(ae.forEach(function(qe){let Ve=j.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&ae.delete(qe)}),ae.size===0){le(C);return}setTimeout(Ue,10)}te.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Oc=null;function $m(C){Oc&&Oc(C)}function rd(){as.stop()}function od(){as.start()}let as=new pp;as.setAnimationLoop($m),typeof self!="undefined"&&as.setContext(self),this.setAnimationLoop=function(C){Oc=C,be.setAnimationLoop(C),C===null?as.stop():as.start()},be.addEventListener("sessionstart",rd),be.addEventListener("sessionend",od),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(C,K);let pe=be.enabled===!0&&be.isPresenting===!0,ae=P!==null&&(ee===null||pe)&&P.begin(A,ee);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(K),K=be.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,K,ee),w=oe.get(C,S.length),w.init(K),w.state.textureUnits=L.getTextureUnits(),S.push(w),Se.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ve.setFromArrayCamera(K):ce.setFromProjectionMatrix(Se,Xn,K.reversedDepth),Re=this.localClippingEnabled,re=he.init(this.clippingPlanes,Re),b=fe.get(C,_.length),b.init(),_.push(b),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let qe=A.xr.getDepthSensingMesh();qe!==null&&kc(qe,K,-1/0,A.sortObjects)}kc(C,K,0,A.sortObjects),b.finish(),H!==null&&H.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(He,Ye),Je=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Je&&W.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),re===!0&&he.beginShadows();let le=w.state.shadowsArray;if(Ae.render(le,C,K),re===!0&&he.endShadows(),(ae&&P.hasRenderPass())===!1){let qe=b.opaque,Fe=b.transmissive;if(w.setupLights(),K.isArrayCamera){let Ve=K.cameras;if(Fe.length>0)for(let je=0,ut=Ve.length;je<ut;je++){let yt=Ve[je];ld(qe,Fe,C,yt)}Je&&W.render(C);for(let je=0,ut=Ve.length;je<ut;je++){let yt=Ve[je];ad(b,C,yt,yt.viewport)}}else Fe.length>0&&ld(qe,Fe,C,K),Je&&W.render(C),ad(b,C,K)}ee!==null&&B===0&&(L.updateMultisampleRenderTarget(ee),L.updateRenderTargetMipmap(ee)),ae&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,K),Ie.resetDefaultState(),F=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],L.setTextureUnits(w.state.textureUnits),re===!0&&he.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,H!==null&&H.renderEnd()};function kc(C,K,pe,ae){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)pe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let qe=K.isArrayCamera?ve:ce;if(!C.frustumCulled||C.intersectsFrustum(qe)){ae&&Ne.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Se);let Fe=G.update(C),Ve=C.material;Ve.visible&&b.push(C,Fe,Ve,pe,Ne.z,null,K)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=K.isArrayCamera?ve:ce;if(!C.frustumCulled||C.intersectsFrustum(qe)){let Fe=G.update(C),Ve=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ne.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ne.copy(Fe.boundingSphere.center)),Ne.applyMatrix4(C.matrixWorld).applyMatrix4(Se)),Array.isArray(Ve)){let je=Fe.groups;for(let ut=0,yt=je.length;ut<yt;ut++){let $e=je[ut],_t=Ve[$e.materialIndex];_t&&_t.visible&&b.push(C,Fe,_t,pe,Ne.z,$e,K)}}else Ve.visible&&b.push(C,Fe,Ve,pe,Ne.z,null,K)}}}let Ue=C.children;for(let qe=0,Fe=Ue.length;qe<Fe;qe++)kc(Ue[qe],K,pe,ae)}function ad(C,K,pe,ae){let{opaque:le,transmissive:Ue,transparent:qe}=C;w.setupLightsView(pe),re===!0&&he.setGlobalState(A.clippingPlanes,pe),ae&&ne.viewport($.copy(ae)),le.length>0&&jo(le,K,pe),Ue.length>0&&jo(Ue,K,pe),qe.length>0&&jo(qe,K,pe),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ld(C,K,pe,ae){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ae.id]===void 0){let $e=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ae.id]=new Fn(1,1,{generateMipmaps:!0,type:$e?ti:Pn,minFilter:Hi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[ae.id],qe=ae.viewport||$;Ue.setSize(qe.z*A.transmissionResolutionScale,qe.w*A.transmissionResolutionScale);let Fe=A.getRenderTarget(),Ve=A.getActiveCubeFace(),je=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(q),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),Je&&W.render(pe);let ut=A.toneMapping;A.toneMapping=di;let yt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),w.setupLightsView(ae),re===!0&&he.setGlobalState(A.clippingPlanes,ae),jo(C,pe,ae),L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue),te.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let _t=0,Jt=K.length;_t<Jt;_t++){let Bt=K[_t],{object:Dt,geometry:mn,material:Ze,group:wn}=Bt;if(Ze.side===$t&&Dt.layers.test(ae.layers)){let St=Ze.side;Ze.side=An,Ze.needsUpdate=!0,cd(Dt,pe,ae,mn,Ze,wn),Ze.side=St,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(L.updateMultisampleRenderTarget(Ue),L.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Fe,Ve,je),A.setClearColor(q,de),yt!==void 0&&(ae.viewport=yt),A.toneMapping=ut}function jo(C,K,pe){let ae=K.isScene===!0?K.overrideMaterial:null;for(let le=0,Ue=C.length;le<Ue;le++){let qe=C[le],{object:Fe,geometry:Ve,group:je}=qe,ut=qe.material;ut.allowOverride===!0&&ae!==null&&(ut=ae),Fe.layers.test(pe.layers)&&cd(Fe,K,pe,Ve,ut,je)}}function cd(C,K,pe,ae,le,Ue){H!==null&&le.isNodeMaterial&&H.setObject(C,le),C.onBeforeRender(A,K,pe,ae,le,Ue),C.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(A,K,pe,ae,C,Ue),le.transparent===!0&&le.side===$t&&le.forceSinglePass===!1?(le.side=An,le.needsUpdate=!0,A.renderBufferDirect(pe,K,ae,le,C,Ue),le.side=ji,le.needsUpdate=!0,A.renderBufferDirect(pe,K,ae,le,C,Ue),le.side=$t):A.renderBufferDirect(pe,K,ae,le,C,Ue),C.onAfterRender(A,K,pe,ae,le,Ue)}function hd(C){let K=0;for(let pe of C)pe.texture!==null&&K++;return K}function Br(C,K,pe){K.isScene!==!0&&(K=et);let ae=j.get(C),le=w.state.lights,Ue=w.state.shadowsArray,qe=le.state.version,Fe=k.getParameters(C,le.state,Ue,K,pe,w.state.lightProbeGridArray),Ve=k.getProgramCacheKey(Fe),je=ae.programs;ae.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?K.environment:null,ae.fog=K.fog;let ut=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ae.envMap=T.get(C.envMap||ae.environment,ut),ae.envMapRotation=ae.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",wt),je=new Map,ae.programs=je,ae.programVariants=new Map);let yt=je.get(Ve);if(yt!==void 0){if(ae.currentProgram===yt&&ae.lightsStateVersion===qe)return dd(C,Fe),yt}else Fe.uniforms=k.getUniforms(C),H!==null&&C.isNodeMaterial&&H.build(C,pe,Fe),C.onBeforeCompile(Fe,A),yt=k.acquireProgram(Fe,Ve),je.set(Ve,yt),ae.uniforms=Fe.uniforms;let $e=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=he.uniform),dd(C,Fe),ae.needsLights=jm(C),ae.lightsStateVersion=qe,ae.needsLights&&($e.ambientLightColor.value=le.state.ambient,$e.lightProbe.value=le.state.probe,$e.sunLights.value=le.state.sun,$e.sunLightShadows.value=le.state.sunShadow,$e.directionalLights.value=le.state.directional,$e.directionalLightShadows.value=le.state.directionalShadow,$e.spotLights.value=le.state.spot,$e.spotLightShadows.value=le.state.spotShadow,$e.rectAreaLights.value=le.state.rectArea,$e.ltc_1.value=le.state.rectAreaLTC1,$e.ltc_2.value=le.state.rectAreaLTC2,$e.pointLights.value=le.state.point,$e.pointLightShadows.value=le.state.pointShadow,$e.hemisphereLights.value=le.state.hemi,$e.sunShadowMatrix.value=le.state.sunShadowMatrix,$e.sunShadowCascade.value=le.state.sunShadowCascade,$e.directionalShadowMatrix.value=le.state.directionalShadowMatrix,$e.spotLightMatrix.value=le.state.spotLightMatrix,$e.spotLightMap.value=le.state.spotLightMap,$e.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=hd(w.state.lightProbeGridArray),ae.currentProgram=yt,ae.uniformsList=null,yt}function Zm(C,K,pe,ae,le){let Ue=j.get(C),qe=Ue.currentProgram.id+","+ae+","+le,Fe=Ue.programVariants.get(qe);return Fe===void 0?(Fe=Br(C,K,pe),Ue.programVariants.set(qe,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ae,Ue.toneMapping=le),Fe}function ud(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Er.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function dd(C,K){let pe=j.get(C);pe.outputColorSpace=K.outputColorSpace,pe.batching=K.batching,pe.batchingColor=K.batchingColor,pe.instancing=K.instancing,pe.instancingColor=K.instancingColor,pe.instancingMorph=K.instancingMorph,pe.skinning=K.skinning,pe.morphTargets=K.morphTargets,pe.morphNormals=K.morphNormals,pe.morphColors=K.morphColors,pe.morphTargetsCount=K.morphTargetsCount,pe.numClippingPlanes=K.numClippingPlanes,pe.numIntersection=K.numClipIntersection,pe.vertexAlphas=K.vertexAlphas,pe.vertexTangents=K.vertexTangents,pe.toneMapping=K.toneMapping}function Jm(C,K,pe,ae,le){K.isScene!==!0&&(K=et),L.resetTextureUnits();let Ue=K.fog,qe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?K.environment:null,Fe=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Et.workingColorSpace,Ve=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,je=T.get(ae.envMap||qe,Ve),ut=ae.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,yt=!!pe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),$e=!!pe.morphAttributes.position,_t=!!pe.morphAttributes.normal,Jt=!!pe.morphAttributes.color,Bt=di;ae.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Bt=A.toneMapping);let Dt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,Ze=j.get(ae),wn=w.state.lights;if(re===!0&&(Re===!0||C!==X)){let Vt=C===X&&ae.id===F;he.setState(ae,C,Vt)}let St=!1,ls=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==wn.state.version||le.isBatchedMesh&&Ze.batching===!1||!le.isBatchedMesh&&Ze.batching===!0||le.isBatchedMesh&&Ze.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ze.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ze.instancing===!1||!le.isInstancedMesh&&Ze.instancing===!0||le.isSkinnedMesh&&Ze.skinning===!1||!le.isSkinnedMesh&&Ze.skinning===!0||le.isInstancedMesh&&Ze.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ze.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ze.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ze.instancingMorph===!1&&le.morphTexture!==null||Ze.envMap!==je||ae.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==he.numPlanes||Ze.numIntersection!==he.numIntersection)||Ze.vertexAlphas!==ut||Ze.vertexTangents!==yt||Ze.morphTargets!==$e||Ze.morphNormals!==_t||Ze.morphColors!==Jt||Ze.morphTargetsCount!==mn||Ze.numLightProbeGrids!==hd(w.state.lightProbeGridArray)?St=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==Bt)&&(ls=!0):(St=!0,Ze.__version=ae.version);let gn=Ze.currentProgram;(St===!0||ls===!0)&&(gn=ls===!0?Zm(ae,K,le,Fe,Bt):Br(ae,K,le),H&&ae.isNodeMaterial&&H.onUpdateProgram(ae,gn,Ze));let Qo=!1,ki=!1,cs=!1,vt=gn.getUniforms(),un=Ze.uniforms;if(ne.useProgram(gn.program)&&(Qo=!0,ki=!0,cs=!0),ae.id!==F&&(F=ae.id,ki=!0),Qo||X!==C){ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(Z,"projectionMatrix",C.projectionMatrix),vt.setValue(Z,"viewMatrix",C.matrixWorldInverse);let on=vt.map.cameraPosition;on!==void 0&&on.setValue(Z,Xe.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&vt.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&vt.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,ki=!0,cs=!0)}if(Ze.needsLights&&(wn.state.sunShadowMap.length>0&&vt.setValue(Z,"sunShadowMap",wn.state.sunShadowMap,L),wn.state.directionalShadowMap.length>0&&vt.setValue(Z,"directionalShadowMap",wn.state.directionalShadowMap,L),wn.state.spotShadowMap.length>0&&vt.setValue(Z,"spotShadowMap",wn.state.spotShadowMap,L),wn.state.pointShadowMap.length>0&&vt.setValue(Z,"pointShadowMap",wn.state.pointShadowMap,L)),le.isSkinnedMesh){vt.setOptional(Z,le,"bindMatrix"),vt.setOptional(Z,le,"bindMatrixInverse");let Vt=le.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),vt.setValue(Z,"boneTexture",Vt.boneTexture,L))}le.isBatchedMesh&&(vt.setOptional(Z,le,"batchingTexture"),vt.setValue(Z,"batchingTexture",le._matricesTexture,L),vt.setOptional(Z,le,"batchingIdTexture"),vt.setValue(Z,"batchingIdTexture",le._indirectTexture,L),vt.setOptional(Z,le,"batchingColorTexture"),le._colorsTexture!==null&&vt.setValue(Z,"batchingColorTexture",le._colorsTexture,L));let Yn=pe.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ye.update(le,pe,gn),(ki||Ze.receiveShadow!==le.receiveShadow)&&(Ze.receiveShadow=le.receiveShadow,vt.setValue(Z,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=aM()),ki){if(vt.setValue(Z,"toneMappingExposure",A.toneMappingExposure),Ze.needsLights&&Km(un,cs),Ue&&ae.fog===!0&&ie.refreshFogUniforms(un,Ue),ie.refreshMaterialUniforms(un,ae,Ee,_e,w.state.transmissionRenderTarget[C.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Vt=x,on=0;for(let Mi of w.state.lightProbeGridArray)Mi.texture!==null&&(Vt.textures[on]=Mi.texture,Vt.min[on]=Mi.boundingBox.min,Vt.max[on]=Mi.boundingBox.max,Vt.resolution[on]=Mi.resolution,on++);for(let Mi in Vt)Vt[Mi].length=on;un.probesSH.value=Vt.textures,un.probesMin.value=Vt.min,un.probesMax.value=Vt.max,un.probesResolution.value=Vt.resolution}Er.upload(Z,ud(Ze),un,L)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Er.upload(Z,ud(Ze),un,L),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&vt.setValue(Z,"center",le.center),vt.setValue(Z,"modelViewMatrix",le.modelViewMatrix),vt.setValue(Z,"normalMatrix",le.normalMatrix),vt.setValue(Z,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let Vt=ae.uniformsGroups;for(let on=0,Mi=Vt.length;on<Mi;on++){let pd=Vt[on];We.update(pd,gn),We.bind(pd,gn)}}return gn}function Km(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.sunLights.needsUpdate=K,C.sunLightShadows.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function jm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(C,K,pe){let ae=j.get(C);ae.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=K,j.get(C.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:pe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let pe=j.get(C);pe.__webglFramebuffer=K,pe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,pe=0){ee=C,J=K,B=pe;let ae=null,le=!1,Ue=!1;if(C){let Fe=j.get(C);if(Fe.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(Z.FRAMEBUFFER,Fe.__webglFramebuffer),$.copy(C.viewport),Q.copy(C.scissor),ue=C.scissorTest,ne.viewport($),ne.scissor(Q),ne.setScissorTest(ue),F=-1;return}else if(Fe.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Fe.__hasExternalTextures)L.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ut=C.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&j.has(ut)&&(C.width!==ut.image.width||C.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}let Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ue=!0);let je=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[K])?ae=je[K][pe]:ae=je[K],le=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?ae=j.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?ae=je[pe]:ae=je,$.copy(C.viewport),Q.copy(C.scissor),ue=C.scissorTest}else $.copy(Be).multiplyScalar(Ee).floor(),Q.copy(we).multiplyScalar(Ee).floor(),ue=Ce;if(pe!==0&&(ae=Y),ne.bindFramebuffer(Z.FRAMEBUFFER,ae)&&ne.drawBuffers(C,ae),ne.viewport($),ne.scissor(Q),ne.setScissorTest(ue),le){let Fe=j.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Fe.__webglTexture,pe)}else if(Ue){let Fe=K;for(let Ve=0;Ve<C.textures.length;Ve++){let je=j.get(C.textures[Ve]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ve,je.__webglTexture,pe,Fe)}}else if(C!==null&&pe!==0){let Fe=j.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Fe.__webglTexture,pe)}F=-1};function fd(C){let K=j.get(C);return(K.__readFormat!==C.format||K.__readType!==C.type)&&(K.__readFormat=C.format,K.__readType=C.type,K.__formatReadable=Te.textureFormatReadable(C.format),K.__typeReadable=Te.textureTypeReadable(C.type)),K}this.readRenderTargetPixels=function(C,K,pe,ae,le,Ue,qe,Fe=0){if(!(C&&C.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){ne.bindFramebuffer(Z.FRAMEBUFFER,Ve);try{let je=C.textures[Fe],ut=je.format,yt=je.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Fe);let $e=fd(je);if($e.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ae&&pe>=0&&pe<=C.height-le&&Z.readPixels(K,pe,ae,le,Le.convert(ut),Le.convert(yt),Ue)}finally{let je=ee!==null?j.get(ee).__webglFramebuffer:null;ne.bindFramebuffer(Z.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,K,pe,ae,le,Ue,qe,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(K>=0&&K<=C.width-ae&&pe>=0&&pe<=C.height-le){ne.bindFramebuffer(Z.FRAMEBUFFER,Ve);let je=C.textures[Fe],ut=je.format,yt=je.type;C.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Fe);let $e=fd(je);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_t),Z.bufferData(Z.PIXEL_PACK_BUFFER,Ue.byteLength,Z.STREAM_READ),Z.readPixels(K,pe,ae,le,Le.convert(ut),Le.convert(yt),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Jt=ee!==null?j.get(ee).__webglFramebuffer:null;ne.bindFramebuffer(Z.FRAMEBUFFER,Jt);let Bt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Bf(Z,Bt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,_t),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Ue),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(_t),Z.deleteSync(Bt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,pe=0){let ae=Math.pow(2,-pe),le=Math.floor(C.image.width*ae),Ue=Math.floor(C.image.height*ae),qe=K!==null?K.x:0,Fe=K!==null?K.y:0;L.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,pe,0,0,qe,Fe,le,Ue),ne.unbindTexture()},this.copyTextureToTexture=function(C,K,pe=null,ae=null,le=0,Ue=0){let qe,Fe,Ve,je,ut,yt,$e,_t,Jt,Bt=C.isCompressedTexture?C.mipmaps[Ue]:C.image;if(pe!==null)qe=pe.max.x-pe.min.x,Fe=pe.max.y-pe.min.y,Ve=pe.isBox3?pe.max.z-pe.min.z:1,je=pe.min.x,ut=pe.min.y,yt=pe.isBox3?pe.min.z:0;else{let vt=Math.pow(2,-le);qe=Math.floor(Bt.width*vt),Fe=Math.floor(Bt.height*vt),C.isDataArrayTexture?Ve=Bt.depth:C.isData3DTexture?Ve=Math.floor(Bt.depth*vt):Ve=1,je=0,ut=0,yt=0}ae!==null?($e=ae.x,_t=ae.y,Jt=ae.z):($e=0,_t=0,Jt=0);let Dt=Le.convert(K.format),mn=Le.convert(K.type),Ze;K.isData3DTexture?(L.setTexture3D(K,0),Ze=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),Ze=Z.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),Ze=Z.TEXTURE_2D),ne.activeTexture(Z.TEXTURE0),ne.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),ne.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ne.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);let wn=ne.getParameter(Z.UNPACK_ROW_LENGTH),St=ne.getParameter(Z.UNPACK_IMAGE_HEIGHT),ls=ne.getParameter(Z.UNPACK_SKIP_PIXELS),gn=ne.getParameter(Z.UNPACK_SKIP_ROWS),Qo=ne.getParameter(Z.UNPACK_SKIP_IMAGES);ne.pixelStorei(Z.UNPACK_ROW_LENGTH,Bt.width),ne.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Bt.height),ne.pixelStorei(Z.UNPACK_SKIP_PIXELS,je),ne.pixelStorei(Z.UNPACK_SKIP_ROWS,ut),ne.pixelStorei(Z.UNPACK_SKIP_IMAGES,yt);let ki=C.isDataArrayTexture||C.isData3DTexture,cs=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let vt=j.get(C),un=j.get(K),Yn=j.get(vt.__renderTarget),Vt=j.get(un.__renderTarget);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let on=0;on<Ve;on++)ki&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,j.get(C).__webglTexture,le,yt+on),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,j.get(K).__webglTexture,Ue,Jt+on)),Z.blitFramebuffer(je,ut,je+qe,ut+Fe,$e,_t,$e+qe,_t+Fe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(le!==0||C.isRenderTargetTexture||j.has(C)){let vt=j.get(C),un=j.get(K);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,I),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,O);for(let Yn=0;Yn<Ve;Yn++)ki?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,vt.__webglTexture,le,yt+Yn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,vt.__webglTexture,le),cs?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,un.__webglTexture,Ue,Jt+Yn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,un.__webglTexture,Ue),le!==0?Z.blitFramebuffer(je,ut,je+qe,ut+Fe,$e,_t,$e+qe,_t+Fe,Z.COLOR_BUFFER_BIT,Z.NEAREST):cs?Z.copyTexSubImage3D(Ze,Ue,$e,_t,Jt+Yn,je,ut,qe,Fe):Z.copyTexSubImage2D(Ze,Ue,$e,_t,je,ut,qe,Fe);ne.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ne.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else cs?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(Ze,Ue,$e,_t,Jt,qe,Fe,Ve,Dt,mn,Bt.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ze,Ue,$e,_t,Jt,qe,Fe,Ve,Dt,Bt.data):Z.texSubImage3D(Ze,Ue,$e,_t,Jt,qe,Fe,Ve,Dt,mn,Bt):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Ue,$e,_t,qe,Fe,Dt,mn,Bt.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Ue,$e,_t,Bt.width,Bt.height,Dt,Bt.data):Z.texSubImage2D(Z.TEXTURE_2D,Ue,$e,_t,qe,Fe,Dt,mn,Bt);ne.pixelStorei(Z.UNPACK_ROW_LENGTH,wn),ne.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,St),ne.pixelStorei(Z.UNPACK_SKIP_PIXELS,ls),ne.pixelStorei(Z.UNPACK_SKIP_ROWS,gn),ne.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qo),Ue===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ze),ne.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),ne.unbindTexture()},this.resetState=function(){J=0,B=0,ee=null,ne.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}}});function cM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function uM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rp),this.state=Tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Tt.DOLLY;break;case jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}break;case jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Tt.PAN}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(bu)}function fM(i){switch(this.state){case Tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Tt.NONE||(i.preventDefault(),this.dispatchEvent(bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rp))}function mM(i){this.enabled!==!1&&this._handleKeyDown(i)}function gM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Rn.ROTATE:if(this.enableRotate===!1){this.state=Tt.NONE;break}this._handleTouchStartRotate(i),this.state=Tt.TOUCH_ROTATE;break;case Rn.PAN:if(this.enablePan===!1){this.state=Tt.NONE;break}this._handleTouchStartPan(i),this.state=Tt.TOUCH_PAN;break;default:this.state=Tt.NONE}break;case 2:switch(this.touches.TWO){case Rn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Tt.TOUCH_DOLLY_PAN;break;case Rn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Tt.TOUCH_DOLLY_ROTATE;break;default:this.state=Tt.NONE}break;default:this.state=Tt.NONE}this.state!==Tt.NONE&&this.dispatchEvent(bu)}function xM(i){switch(this._trackPointer(i),this.state){case Tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Tt.NONE}}function yM(i){this.enabled!==!1&&i.preventDefault()}function _M(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function EM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Sp,bu,Rp,uc,Tp,lM,sn,In,Tt,vu,dc,Ap=Gi(()=>{Go();Sp={type:"change"},bu={type:"start"},Rp={type:"end"},uc=new Li,Tp=new Bn,lM=Math.cos(70*Qh.DEG2RAD),sn=new z,In=2*Math.PI,Tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vu=1e-6,dc=class extends To{constructor(e,t=null){super(e,t),this.state=Tt.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jn.ROTATE,MIDDLE:jn.DOLLY,RIGHT:jn.PAN},this.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Nn,this._lastTargetPosition=new z,this._quat=new Nn().setFromUnitVectors(e.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new z,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new z,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hM.bind(this),this._onPointerDown=cM.bind(this),this._onPointerUp=uM.bind(this),this._onContextMenu=yM.bind(this),this._onMouseWheel=pM.bind(this),this._onKeyDown=mM.bind(this),this._onTouchStart=gM.bind(this),this._onTouchMove=xM.bind(this),this._onMouseDown=dM.bind(this),this._onMouseMove=fM.bind(this),this._interceptControlDown=_M.bind(this),this._interceptControlUp=EM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sp),this.update(),this.state=Tt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(uc.origin.copy(this.object.position),uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uc.direction))<lM?this.object.lookAt(this.target):(Tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),uc.intersectPlane(Tp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>vu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vu||this._lastTargetPosition.distanceToSquared(this.target)>vu?(this.dispatchEvent(Sp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?In/60*this.autoRotateSpeed*e:In/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(In*this._rotateDelta.x/t.clientHeight),this._rotateUp(In*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function Pt(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function MM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function zo(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Ht.has(n))return Ht.get(n);let s=256,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),o.fillStyle=e,o.fillRect(0,0,s,r);for(let d=0;d<480;d++){let g=d*73%s,y=d*137%r;o.fillStyle=d%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",o.fillRect(g,y,3,2)}if(o.fillStyle="rgba(72, 68, 62, 0.28)",o.fillRect(0,r-22,s,22),i==="bungalow_plain"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let d=12;d<r-22;d+=14)o.beginPath(),o.moveTo(0,d),o.lineTo(s,d),o.stroke()}else if(i==="bungalow_unit_front"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let b=12;b<r-22;b+=14)o.beginPath(),o.moveTo(0,b),o.lineTo(s,b),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.16)",o.fillRect(0,0,5,r-22),o.fillRect(s-5,0,5,r-22);let d=28,g=r-144,y=56,p=122;o.fillStyle="#3f634f",o.fillRect(d,g,y,p),o.strokeStyle="#e9e1d2",o.lineWidth=3,o.strokeRect(d,g,y,p),o.fillStyle="#3a505c",o.fillRect(d+5,g+5,y-10,22),o.strokeStyle="#e9e1d2",o.lineWidth=1.5,o.beginPath(),o.moveTo(d+y/2,g+5),o.lineTo(d+y/2,g+27),o.stroke();let m=104,M=r-142,E=124,x=74;o.fillStyle="#3c525f",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(m,M,E,x),o.fillStyle="#cfc5b4",o.fillRect(m-4,M+x+1,E+8,7),o.lineWidth=2,o.beginPath(),o.moveTo(m+E/3,M),o.lineTo(m+E/3,M+x),o.moveTo(m+E*2/3,M),o.lineTo(m+E*2/3,M+x),o.moveTo(m,M+x*.32),o.lineTo(m+E,M+x*.32),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(m+4,M+4,E-8,x-8),c.fillRect(d+6,g+6,y-12,20)}else if(i==="bungalow_unit_back"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let m=12;m<r-22;m+=14)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke();o.fillStyle="rgba(84, 46, 34, 0.14)",o.fillRect(0,0,4,r-22),o.fillRect(s-4,0,4,r-22);let d=78,g=r-146,y=100,p=64;o.fillStyle="#3c525f",o.fillRect(d,g,y,p),o.strokeStyle="#f2eadb",o.lineWidth=4,o.strokeRect(d,g,y,p),o.fillStyle="#cfc5b4",o.fillRect(d-4,g+p+1,y+8,6),o.lineWidth=2,o.beginPath(),o.moveTo(d+y/2,g),o.lineTo(d+y/2,g+p),o.moveTo(d,g+p*.36),o.lineTo(d+y,g+p*.36),o.stroke(),c.fillStyle="#ffcb77",c.fillRect(d+4,g+4,y-8,p-8)}else if(i==="bungalow"){o.strokeStyle="rgba(92, 50, 38, 0.22)",o.lineWidth=1;for(let y=12;y<r-22;y+=14)o.beginPath(),o.moveTo(0,y),o.lineTo(s,y),o.stroke();let d=4,g=s/d;for(let y=0;y<d;y++){let p=y*g;if(y===1)o.fillStyle="#4e6c5a",o.fillRect(p+14,r-108,34,86),o.strokeStyle="#33483b",o.lineWidth=2,o.strokeRect(p+14,r-108,34,86);else{let m=p+12,M=r-118,E=38,x=48;o.fillStyle="#3e5460",o.fillRect(m,M,E,x),o.strokeStyle="#f2eadb",o.lineWidth=3,o.strokeRect(m,M,E,x),o.lineWidth=1.5,o.beginPath(),o.moveTo(m+E/2,M),o.lineTo(m+E/2,M+x),o.moveTo(m,M+x*.45),o.lineTo(m+E,M+x*.45),o.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,M+3,E-6,x-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let m=8;m<r-22;m+=10)o.beginPath(),o.moveTo(0,m),o.lineTo(s,m),o.stroke()}let d=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/d,p=s/g;for(let m=0;m<d;m++){let M=10+m*y;o.fillStyle="rgba(80, 75, 65, 0.14)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=E*p,b=E===1,w=Math.round(p*.54),_=x+(p-w)/2,S=M+6,P=y*.58;o.fillStyle="#435c69",o.fillRect(_,S,w,P),o.strokeStyle="#efe9dc",o.lineWidth=2.2,o.strokeRect(_,S,w,P),o.beginPath(),o.moveTo(_+w/2,S),o.lineTo(_+w/2,S+P),o.stroke(),b&&(o.fillStyle=MM(e,-18),o.fillRect(_-4,S+P*.55,w+8,y*.34),o.strokeStyle="rgba(50,55,52,0.35)",o.lineWidth=1.5,o.strokeRect(_-4,S+P*.55,w+8,y*.34));let A=(m*17+E*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(_+2,S+2,w-4,b?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;o.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",o.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let p=y*g;o.fillStyle="rgba(70, 68, 62, 0.16)",o.fillRect(p,0,5,r);let m=p+9,M=24,E=g-14,x=82;o.fillStyle="#3d5159",o.fillRect(m,M,E,x),o.strokeStyle="#cdd6d6",o.lineWidth=1.5,o.strokeRect(m,M,E,x);for(let b=1;b<3;b++)o.beginPath(),o.moveTo(m+E*b/3,M),o.lineTo(m+E*b/3,M+x),o.stroke();for(let b=1;b<4;b++)o.beginPath(),o.moveTo(m,M+x*b/4),o.lineTo(m+E,M+x*b/4),o.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,M+2,E-4,x-4)),(y===2||y===3)&&(o.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",o.fillRect(p+6,r-96,g-8,96),o.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",o.lineWidth=2,o.strokeRect(p+6,r-96,g-8,96))}}else if(i==="school"){o.fillStyle="#8b3e36",o.fillRect(0,r-28,s,28),o.fillStyle="#c83b2c",o.fillRect(0,0,s,10);let d=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/d,p=s/g;for(let m=0;m<d;m++){let M=14+m*y;for(let E=0;E<g;E++){let x=E*p+6,b=M+10,w=p-12,_=y*.64;o.fillStyle="#475c66",o.fillRect(x,b,w,_),o.strokeStyle="#8e322b",o.lineWidth=2.5,o.strokeRect(x,b,w,_),o.lineWidth=1.4,o.beginPath(),o.moveTo(x+w/2,b),o.lineTo(x+w/2,b+_),o.moveTo(x,b+_*.36),o.lineTo(x+w,b+_*.36),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(x+2,b+2,w-4,_-4))}}}else{let d=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/d,p=s/g;o.fillStyle=i==="school"?"#b8533b":"#6b7576",o.fillRect(0,0,s,12);for(let m=0;m<d;m++){let M=16+m*y;o.fillStyle="rgba(80, 75, 65, 0.12)",o.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let x=Math.round(p*.52),b=E*p+(p-x)/2,w=M+6,_=y*.64;o.fillStyle="#3f5a69",o.fillRect(b,w,x,_),o.strokeStyle="#f5f0e6",o.lineWidth=2.4,o.strokeRect(b,w,x,_),o.lineWidth=1.6,o.beginPath(),o.moveTo(b+x/2,w),o.lineTo(b+x/2,w+_),o.moveTo(b,w+_*.35),o.lineTo(b+x,w+_*.35),o.stroke(),(m+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(b+2,w+2,x-4,_-4))}}}let h=new At(a);h.wrapS=ci,h.wrapT=Cn,h.colorSpace=pt,h.anisotropy=4;let f=new At(l);f.wrapS=ci,f.wrapT=Cn;let u={map:h,emissiveMap:f};return Ht.set(n,u),u}function wu(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Ht.has(t))return Ht.get(t);let n=(m,M)=>{let E=Pt(m,M),x=E.getContext("2d");x.fillStyle=i,x.fillRect(0,0,m,M),x.strokeStyle="rgba(92, 50, 38, 0.22)",x.lineWidth=1;for(let b=12;b<M-18;b+=12)x.beginPath(),x.moveTo(0,b),x.lineTo(m,b),x.stroke();return x.fillStyle="#e8e0cf",x.fillRect(0,0,m,10),x.fillStyle="rgba(72, 68, 62, 0.34)",x.fillRect(0,M-18,m,18),{c:E,ctx:x}},s=(m,M,E,x,b,w)=>{m.fillStyle="#e6dfd0",m.fillRect(E-4,x+w,b+8,6),m.fillStyle="#38515e",m.fillRect(E,x,b,w),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(E,x,b,w),m.lineWidth=1.8,m.beginPath(),m.moveTo(E+b/2,x),m.lineTo(E+b/2,x+w),m.moveTo(E,x+w*.36),m.lineTo(E+b,x+w*.36),m.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,x+3,b-6,w-6))},r=(m,M,E,x,b,w)=>{m.fillStyle="#ece5d6",m.fillRect(E-4,x-4,b+8,w+4),m.fillStyle="#3f6350",m.fillRect(E,x,b,w),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(E,x,b,w),m.fillStyle="#3a5360",m.fillRect(E+8,x+8,b-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(E+8,x+8,b-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,x+9,b-18,28)),m.fillStyle="#dfd6b6",m.fillRect(E+b-10,x+w*.54,5,9)},a=256,o=144,{c:l,ctx:c}=n(a,o),h=Pt(a,o),f=h.getContext("2d");f.fillStyle="#000000",f.fillRect(0,0,a,o),e==="one_door_one_window"?(r(c,f,34,34,62,o-18-34),s(c,f,134,40,84,58)):(s(c,f,22,42,54,52),s(c,f,a-22-54,42,54,52),r(c,f,104,38,48,o-18-38));let{c:u}=n(a,o),d=new At(l);d.colorSpace=pt;let g=new At(h);g.colorSpace=pt;let y=new At(u);y.colorSpace=pt;let p={frontMap:d,frontEmissive:g,sideMap:y};return Ht.set(t,p),p}function Cp(i="#a54f40"){let e=`exact_school|${i}`;if(Ht.has(e))return Ht.get(e);let t=(B,ee,F)=>{B.fillStyle=i,B.fillRect(0,0,ee,F);let X=8,$=18;B.strokeStyle="rgba(235, 224, 206, 0.24)",B.lineWidth=1;for(let Q=0;Q<F;Q+=X){B.beginPath(),B.moveTo(0,Q),B.lineTo(ee,Q),B.stroke();let ue=Q/X%2*($/2);for(let q=ue;q<ee;q+=$)(q*13+Q*7)%11===0?(B.fillStyle="rgba(70, 26, 18, 0.14)",B.fillRect(q+1,Q+1,$-2,X-2)):(q*17+Q*5)%13===0&&(B.fillStyle="rgba(215, 130, 102, 0.12)",B.fillRect(q+1,Q+1,$-2,X-2)),B.beginPath(),B.moveTo(q,Q),B.lineTo(q,Q+X),B.stroke()}B.fillStyle="rgba(55, 20, 16, 0.28)",B.fillRect(0,0,ee,10),B.fillStyle="rgba(82, 34, 28, 0.36)",B.fillRect(0,F-16,ee,16)},n=(B,ee,F,X,$,Q,ue=!0)=>{B.fillStyle="#d6cfc2",B.fillRect(F-2,X+Q,$+4,4),B.fillStyle="#384c57",B.fillRect(F,X,$,Q),B.strokeStyle="#7c251d",B.lineWidth=2.6,B.strokeRect(F,X,$,Q),B.strokeStyle="#923026",B.lineWidth=1.4;for(let q=1;q<3;q++)B.beginPath(),B.moveTo(F+$*q/3,X),B.lineTo(F+$*q/3,X+Q),B.stroke();for(let q=1;q<4;q++)B.beginPath(),B.moveTo(F,X+Q*q/4),B.lineTo(F+$,X+Q*q/4),B.stroke();ue&&ee&&(ee.fillStyle="#ffd985",ee.fillRect(F+3,X+3,$-6,Q-6))},s=1024,r=256,a=Pt(s,r),o=a.getContext("2d"),l=Pt(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(o,s,r);let h=24,u=(s-h*2)/16,d=u*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(B=>{let ee=h+B*u-5;o.fillStyle="rgba(220, 198, 178, 0.32)",o.fillRect(ee,10,10,r-26),o.strokeStyle="rgba(72, 28, 20, 0.25)",o.lineWidth=1,o.strokeRect(ee,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},x={11:"严",12:"肃",13:"活",14:"泼"};for(let B=0;B<16;B++){let ee=h+(B+.5)*u,F=ee-d/2;if(n(o,c,F,p,d,g,B%3!==1),B===7){let $=u*1.66,Q=104,ue=h+7*u+(u*2-$)/2,q=r-Q-4;o.fillStyle="#2d3538",o.fillRect(ue,q,$,Q),o.strokeStyle="#6d2b22",o.lineWidth=3,o.strokeRect(ue,q,$,Q),o.strokeStyle="#8b999e",o.lineWidth=2,o.beginPath(),o.moveTo(ue+$/2,q),o.lineTo(ue+$/2,q+Q),o.moveTo(ue,q+28),o.lineTo(ue+$,q+28),o.stroke(),c.fillStyle="#ffe5a3",c.fillRect(ue+8,q+8,$-16,Q-18)}else B!==8&&n(o,c,F,m,d,y,B%2===0);let X=E[B]||x[B]||null;if(X){let ue=ee-21,q=100;o.fillStyle="#f8f4ea",o.fillRect(ue,q,42,42),o.strokeStyle="rgba(130, 118, 102, 0.65)",o.lineWidth=1.6,o.strokeRect(ue,q,42,42),o.fillStyle="#c82b23",o.font='bold 30px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(X,ee,q+42/2+1)}}let b=Pt(s,r),w=b.getContext("2d");t(w,s,r);for(let B=0;B<16;B++){let F=h+(B+.5)*u-d/2;n(w,null,F,p,d,g,!1),n(w,null,F,m,d,y,!1)}let _=Pt(256,256),S=_.getContext("2d"),P=Pt(256,256),A=P.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(S,256,256),n(S,A,96,24,64,72,!0),n(S,A,96,148,64,76,!0);let D=Pt(512,256),H=D.getContext("2d"),Y=Pt(512,256),I=Y.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(H,512,256);for(let B=0;B<5;B++){let ee=32+B*94;if(n(H,I,ee,24,54,72,B%2===0),B===2){let F=ee-6,X=66,$=104,Q=256-$-4;H.fillStyle="#ebe4d6",H.fillRect(F-5,Q-5,X+10,$+5),H.fillStyle="#335947",H.fillRect(F,Q,X,$),H.strokeStyle="#1f362b",H.lineWidth=3,H.strokeRect(F,Q,X,$),H.fillStyle="#2d434e",H.fillRect(F+5,Q+5,X-10,20),H.fillRect(F+6,Q+30,X/2-9,40),H.fillRect(F+X/2+3,Q+30,X/2-9,40),H.strokeStyle="#ece5d6",H.lineWidth=1.8,H.strokeRect(F+5,Q+5,X-10,20),H.strokeRect(F+6,Q+30,X/2-9,40),H.strokeRect(F+X/2+3,Q+30,X/2-9,40),H.strokeStyle="#1c2f26",H.lineWidth=2.4,H.beginPath(),H.moveTo(F+X/2,Q+27),H.lineTo(F+X/2,Q+$),H.stroke(),H.fillStyle="#e6d8b5",H.fillRect(F+X/2-7,Q+64,4,12),H.fillRect(F+X/2+3,Q+64,4,12),I.fillStyle="#ffd984",I.fillRect(F+6,Q+6,X-12,18),I.fillRect(F+7,Q+31,X/2-11,38),I.fillRect(F+X/2+4,Q+31,X/2-11,38)}else n(H,I,ee,148,54,76,B%2===1)}let O=(B,ee=!0)=>{let F=new At(B);return ee&&(F.colorSpace=pt),F.anisotropy=4,F},J={mainFront:O(a,!0),mainEmissive:O(l,!1),mainBack:O(b,!0),wingFront:O(_,!0),wingFrontEmissive:O(P,!1),wingWest:O(D,!0),wingWestEmissive:O(Y,!1)};return Ht.set(e,J),J}function Pp(){if(Ht.has("red_brick_fence"))return Ht.get("red_brick_fence");let i=256,e=128,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let o=12;o<e-14;o+=s){n.beginPath(),n.moveTo(0,o),n.lineTo(i,o),n.stroke();let l=Math.floor(o/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let f=(l*17+Math.abs(h)*13)%11;f<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,o+1,r-2,s-2)):f>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,o+1,r-2,s-2)),n.beginPath(),n.moveTo(h,o),n.lineTo(h,o+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new At(t);return a.wrapS=ci,a.wrapT=Cn,a.colorSpace=pt,a.anisotropy=4,Ht.set("red_brick_fence",a),a}function Ip(i="#a6493b"){let e=`auditorium|${i}`;if(Ht.has(e))return Ht.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let x=0;x<m;x+=M){y.beginPath(),y.moveTo(0,x),y.lineTo(p,x),y.stroke();let b=x/M%2*(E/2);for(let w=b;w<p;w+=E)(w*11+x*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(w+1,x+1,E-2,M-2)),y.beginPath(),y.moveTo(w,x),y.lineTo(w,x+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=Pt(512,256),s=n.getContext("2d"),r=Pt(512,256),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let o=6,l=512/o;for(let y=0;y<o;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,M=46,E=l-30,x=136,b=E/2,w=_=>{_.beginPath(),_.arc(m+b,M+b,b,Math.PI,0,!1),_.lineTo(m+E,M+x),_.lineTo(m,M+x),_.closePath()};s.fillStyle="#32444f",w(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+b,M),s.lineTo(m+b,M+x);for(let _=1;_<=3;_++)s.moveTo(m,M+b+(x-b)*_/4),s.lineTo(m+E,M+b+(x-b)*_/4);s.stroke(),a.fillStyle="#ffd57a",w(a),a.fill()}let c=Pt(512,256),h=c.getContext("2d"),f=Pt(512,256),u=f.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(p,m,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,M,E),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(p+8,m+10,M-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(p+6,m-40,M-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let d=(y,p=!0)=>{let m=new At(y);return p&&(m.colorSpace=pt),m.anisotropy=4,m},g={sideMap:d(n,!0),sideEmissive:d(r,!1),frontMap:d(c,!0),frontEmissive:d(f,!1)};return Ht.set(e,g),g}function Lp(){if(Ht.has("red_brick_tower"))return Ht.get("red_brick_tower");let i=256,e=256,t=Pt(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let f=h-r;f<i;f+=r){let u=(c*19+Math.abs(f)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(f+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(f+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(f,l),n.lineTo(f,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let o=new At(t);return o.wrapS=ci,o.wrapT=ci,o.colorSpace=pt,o.anisotropy=4,Ht.set("red_brick_tower",o),o}function Dp(i="#c9866b"){let e=`old_shop|${i}`;if(Ht.has(e))return Ht.get(e);let t=512,n=256,s=Pt(t,n),r=s.getContext("2d"),a=Pt(t,n),o=a.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let d=12;d<n;d+=10)r.beginPath(),r.moveTo(0,d),r.lineTo(t,d),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let d=0;d<l;d++){let g=d*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),d===2){let y=g+12,p=122,m=c-18,M=n-p-4;r.fillStyle="#38584b",r.fillRect(y,p,m,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,p,m,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,p+10,m/2-11,M*.52),r.fillRect(y+m/2+4,p+10,m/2-11,M*.52),o.fillStyle="#ffe091",o.fillRect(y+7,p+10,m/2-11,M*.52),o.fillRect(y+m/2+4,p+10,m/2-11,M*.52)}else{let y=g+11,p=122,m=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,p,m,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,p+28,m-12,5),r.fillRect(y+6,p+56,m-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,p+16,16,12),r.fillRect(y+38,p+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,p+16,20,12),r.fillRect(y+14,p+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,p,m,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+m/2,p),r.lineTo(y+m/2,p+M),r.moveTo(y,p+24),r.lineTo(y+m,p+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,p+M+2,m+4,n-(p+M+2)),o.fillStyle="#ffd982",o.fillRect(y+3,p+3,m-6,M-6)}}let h=new At(s);h.colorSpace=pt,h.anisotropy=4;let f=new At(a),u={map:h,emissiveMap:f};return Ht.set(e,u),u}function Hp(){let i=Pt(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let o=new At(i);return o.colorSpace=pt,o.anisotropy=4,o}function Bp(){let t=Pt(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let o=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(o,l,4,3)}let s=(a,o,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,o,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,o,l,c);let h=a+l/2,f=o+c/2;n.beginPath(),n.moveTo(a,f),n.lineTo(a+l,f),n.stroke(),n.beginPath(),n.arc(h,f,30,0,Math.PI*2),n.stroke();let u=74,d=92;n.strokeRect(h-u/2,o,u,d),n.beginPath(),n.arc(h,o+d,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,o+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,o+c-d,u,d),n.beginPath(),n.arc(h,o+c-d,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,o+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new At(t);return r.colorSpace=pt,r.anisotropy=4,r}function Np(){let i=Pt(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new At(i);return t.colorSpace=pt,t}function vs(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(vr.has(n))return vr.get(n);let s=Pt(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let a=new At(s);return a.colorSpace=pt,vr.set(n,a),a}function vM(i="2004 记忆档案",e="2004.08"){let t=Pt(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let a=40+r*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Fp(i,e,t,n){let s=Pt(512,360),r=s.getContext("2d"),a=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,M=0,E=h.width,x=h.height;y>p?(E=h.height*p,m=(h.width-E)/2):(x=h.width/p,M=(h.height-x)/2),r.drawImage(h,m,M,E,x,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},o=new At(s);o.colorSpace=pt;let l=i||vM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),o.needsUpdate=!0,n&&n(o)},c.src=l,o}function Up(i="main"){let e=`shaolin_poster|${i}`;if(Ht.has(e))return Ht.get(e);let t=384,n=272,s=Pt(t,n),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),r.fillStyle=a,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let o=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(o,162,108,64),r.beginPath(),r.moveTo(o-18,164),r.lineTo(o+54,132),r.lineTo(o+126,164),r.closePath(),r.fill(),r.fillRect(o+96,112,18,105),r.beginPath(),r.moveTo(o+90,114),r.lineTo(o+105,92),r.lineTo(o+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new At(s);return h.colorSpace=pt,h.anisotropy=4,Ht.set(e,h),h}function Op(){let i="auditorium_ticket_window";if(Ht.has(i))return Ht.get(i);let e=256,t=192,n=Pt(e,t),s=n.getContext("2d"),r=Pt(e,t),a=r.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let o=18,l=18,c=e-36,h=t-36,f=s.createLinearGradient(0,l,0,l+h);f.addColorStop(0,"#5a6a68"),f.addColorStop(1,"#364446"),s.fillStyle=f,s.fillRect(o,l,c,h),a.fillStyle="#ffd982",a.fillRect(o+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(o,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=o+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(o,l+h-42),s.lineTo(o+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new At(n);u.colorSpace=pt;let d=new At(r);d.colorSpace=pt;let g={map:u,emissiveMap:d};return Ht.set(i,g),g}function kp(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(vr.has(n))return vr.get(n);let s=128,r=560,a=Pt(s,r),o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,s,r),o.strokeStyle="#9c2c22",o.lineWidth=6,o.strokeRect(5,5,s-10,r-10),o.strokeStyle="#d4c8b4",o.lineWidth=2,o.strokeRect(12,12,s-24,r-24),o.fillStyle="#756f66",[22,r-22].forEach(y=>{o.beginPath(),o.arc(s/2,y,4.5,0,Math.PI*2),o.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),d=Math.min(44,Math.floor(u*.86));o.fillStyle=t,o.font=`bold ${d}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,o.textAlign="center",o.textBaseline="middle",l.forEach((y,p)=>{o.fillText(y,s/2,c+u*(p+.5))});let g=new At(a);return g.colorSpace=pt,g.anisotropy=4,vr.set(n,g),g}var Ht,vr,Su=Gi(()=>{Go();Ht=new Map,vr=new Map});function Tu(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,o=0;for(let c=0;c<e;c++){let{x:h,y:f,z:u,w:d,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=r[p],M=a;for(let E=0;E<4;E++){let x=a*3;t[x]=h+m.c[E][0]*d,t[x+1]=f+m.c[E][1]*g,t[x+2]=u+m.c[E][2]*y,n[x]=m.n[0],n[x+1]=m.n[1],n[x+2]=m.n[2],a++}s[o++]=M,s[o++]=M+1,s[o++]=M+2,s[o++]=M,s[o++]=M+2,s[o++]=M+3}}let l=new Xt;return l.setAttribute("position",new ln(t,3)),l.setAttribute("normal",new ln(n,3)),l.setIndex(new ln(s,1)),l}function Qe(i){let e=new so(i.geometry,28),t=new lr(e,bM);return i.add(t),t}function Ge(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function fc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function Gp(i,e,t){let n=new ke;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let a=i.w,o=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",b=x==="one_door_one_window",w=wu(i.wallColor||"#c98468",x),_=new U({map:w.frontMap,emissive:new tt(16763248),emissiveMap:w.frontEmissive,emissiveIntensity:0}),S=new U({map:w.sideMap}),P=new U({color:i.roofColor||"#8d5b49"}),A=new U({color:15130576});t.litMaterials.push(_);let D=new R(new se(a,l,o),[S,S,P,S,_,S]);D.position.y=l/2,D.castShadow=!0,D.receiveShadow=!0,Qe(D),n.add(D);let H=new R(new se(a+.5,.42,o+.5),P);H.position.y=l+.21,H.castShadow=!0,Qe(H),n.add(H);let Y=b?-a*.24:0,I=b?Math.min(1.65,a*.42):Math.min(2.6,a*.36),O=new R(new se(I,.16,.95),A);O.position.set(Y,Math.min(2.65,l*.76),o/2+.47),O.castShadow=!0,Qe(O),n.add(O);let J=new R(new se(I-.1,.22,.8),A);if(J.position.set(Y,.11,o/2+.4),J.receiveShadow=!0,n.add(J),i.signText){let ee=vs(i.signText,"#355c4a","#faf3e1"),F=new R(new Lt(Math.min(2.8,a*.68),.56),new Ut({map:ee,side:$t}));F.position.set(0,l+.18,o/2+.3),n.add(F)}let B=new R(new se(a-.2,.24,o-.2),new U({color:16054267}));return B.position.y=l+.46,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="old_shop"){let x=Dp(i.wallColor||"#c9866b"),b=new U({map:x.map,emissive:new tt(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),w=new U({color:i.wallColor||"#c9866b"}),_=new U({color:i.roofColor||"#8d5b49"}),S=new U({color:"#e6ded0"});t.litMaterials.push(b);let P=new R(new se(a,l,o),[w,w,_,w,b,w]);P.position.y=l/2,P.castShadow=!0,P.receiveShadow=!0,Qe(P),n.add(P);let A=new R(new se(a+.4,.9,.45),S);A.position.set(0,l+.45,o/2-.15),Qe(A),n.add(A);let D=Math.min(2,o*.26),H=new En;H.moveTo(-o/2-.3,0),H.lineTo(0,D),H.lineTo(o/2+.3,0),H.closePath();let Y=new On(H,{depth:a+.5,bevelEnabled:!1});Y.translate(0,0,-(a+.5)/2),Y.rotateY(Math.PI/2);let I=new R(Y,_);I.position.y=l,I.castShadow=!0,Qe(I),n.add(I);let O=new R(new se(a-1.2,.22,1.5),new U({color:"#b44332"}));O.position.set(0,3.65,o/2+.72),O.rotation.x=.16,O.castShadow=!0,n.add(O);let J=new R(new se(a+.6,.4,1.4),new U({color:"#d4ccbc"}));J.position.set(0,.2,o/2+.7),J.receiveShadow=!0,n.add(J);let B=I.clone();return B.material=new U({color:16054267}),B.position.y=l+.14,B.visible=!1,n.add(B),t.snowMeshes.push(B),n}if(c==="auditorium"){let x=Ip(i.wallColor||"#a6493b"),b=new U({color:i.wallColor||"#a6493b"}),w=new U({color:i.roofColor||"#c54330"}),_=new U({color:"#ece4d2"}),S=new U({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),P=new U({map:x.sideMap,emissive:new tt(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),A=new U({map:x.frontMap,emissive:new tt(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(P,A);let D=new R(new se(a,l,o),[P,P,w,b,A,P]);D.position.set(0,l/2,0),D.castShadow=!0,D.receiveShadow=!0,Qe(D),n.add(D);let H=Math.min(5.6,Math.max(3.6,o*.24)),Y=new En;Y.moveTo(-o/2-1,0),Y.lineTo(0,H),Y.lineTo(o/2+1,0),Y.closePath();let I=new On(Y,{depth:a+1.6,bevelEnabled:!1});I.translate(0,0,-(a+1.6)/2),I.rotateY(Math.PI/2);let O=new R(I,w);O.position.y=l,O.castShadow=!0,O.receiveShadow=!0,Qe(O),n.add(O);let J=new R(new se(a+1.8,.45,.65),_);J.position.set(0,l+H+.1,0),n.add(J);let B=Math.min(a*.62,19),ee=4.6,F=l*.84;for(let v=0;v<3;v++){let N=new R(new se(B+2.6-v*.7,.35,ee+2.2-v*.65),_);N.position.set(0,.175+v*.34,o/2+ee/2+.3-v*.15),N.receiveShadow=!0,n.add(N)}[-.42,-.16,.16,.42].forEach(v=>{let N=B*v,G=new R(new se(.95,F-1,.95),_);G.position.set(N,(F-1)/2+.9,o/2+ee-.5),G.castShadow=!0,Qe(G),n.add(G)});let $=new R(new se(B+1.4,1.45,ee+.6),b);$.position.set(0,F+.45,o/2+ee/2),$.castShadow=!0,Qe($),n.add($);let Q=3.2,ue=new En;ue.moveTo(-B/2-.9,0),ue.lineTo(0,Q),ue.lineTo(B/2+.9,0),ue.closePath();let q=new On(ue,{depth:ee+.8,bevelEnabled:!1});q.translate(0,0,-(ee+.8)/2);let de=new R(q,w);de.position.set(0,F+1.15,o/2+ee/2),de.castShadow=!0,Qe(de),n.add(de);let ge=new En;for(let v=0;v<10;v++){let N=v*Math.PI/5-Math.PI/2,G=v%2===0?1.15:.48,k=Math.cos(N)*G,ie=-Math.sin(N)*G;v===0?ge.moveTo(k,ie):ge.lineTo(k,ie)}ge.closePath();let _e=new R(new On(ge,{depth:.25,bevelEnabled:!1}),S);_e.position.set(0,F+2.45,o/2+ee+.42),n.add(_e);let Ee=i.signText||"职工大礼堂",He=vs(Ee,"#a82b1e","#ffefbf"),Ye=new R(new Lt(Math.min(B-.8,14),1.35),new Ut({map:He}));Ye.position.set(0,F+.45,o/2+ee+.34),n.add(Ye);let Be=(a-B)/2,we=Math.min(7.2,Math.max(4.6,Be*.72)),Ce=we*(272/384),ce=new U({color:6039068}),ve=new U({color:3885126});[{x:-(B/2+Be/2),variant:"main"},{x:+(B/2+Be/2),variant:"schedule"}].forEach(({x:v,variant:N})=>{let G=new ke;G.position.set(v,3.85,o/2+.14);let k=new R(new se(we+.55,Ce+.55,.24),ce);k.castShadow=!0,Qe(k),G.add(k);let ie=Up(N),fe=new U({map:ie,emissive:new tt(16768928),emissiveMap:ie,emissiveIntensity:0});t.litMaterials.push(fe);let oe=new R(new Lt(we,Ce),fe);oe.position.z=.14,G.add(oe);let he=new R(new se(we+.9,.16,.72),ve);he.position.set(0,Ce/2+.34,.3),he.rotation.x=.16,he.castShadow=!0,G.add(he),n.add(G)});let re=new ke;re.position.set(a/2,0,Math.min(o*.22,3.6)),re.rotation.y=Math.PI/2;let Re=Op(),Se=new U({map:Re.map,emissive:new tt(16764784),emissiveMap:Re.emissiveMap,emissiveIntensity:0});t.litMaterials.push(Se);let Xe=new R(new se(3.6,2.55,.28),_);Xe.position.set(0,2.35,.12),Xe.castShadow=!0,Qe(Xe);let Ne=new R(new Lt(3.25,2.2),Se);Ne.position.set(0,2.35,.28),re.add(Xe,Ne);let et=new R(new se(3.9,.22,.72),_);et.position.set(0,1.15,.38),et.castShadow=!0,Qe(et);let Je=new R(new se(3.5,1.05,.32),new U({color:12366754}));Je.position.set(0,.525,.16),re.add(et,Je);let lt=vs("售票处 · 少林寺","#b82e20","#fff5d8"),Z=new R(new Lt(3.8,.78),new Ut({map:lt,side:$t}));Z.position.set(0,4.18,.24),re.add(Z);let ht=new R(new se(4.5,.18,1.85),w);ht.position.set(0,3.72,.96),ht.rotation.x=.18,ht.castShadow=!0,Qe(ht),re.add(ht);let te=new R(new se(10.5,.14,2.7),new U({color:13946303}));te.position.set(-2.6,.07,1.35),te.receiveShadow=!0,re.add(te);let Te=new U({color:3498316}),ne=8.4,V=-7.2,j=new R(new xe(.045,.045,ne,6),Te);j.rotation.z=Math.PI/2,j.position.set(V+ne/2,1.02,2.38);let L=j.clone();L.position.y=.56,re.add(j,L);for(let v=0;v<=4;v++){let N=new R(new xe(.055,.055,1.08,6),Te);N.position.set(V+ne*v/4,.54,2.38),N.castShadow=!0,re.add(N)}n.add(re);let T=O.clone();if(T.material=new U({color:16120060}),T.scale.set(.99,1.03,.99),T.position.y=l+.2,T.visible=!1,n.add(T),t.snowMeshes.push(T),i.memory&&i.memory.showBillboard){let v=Ru(i);v.position.set(a*.45,0,o/2+6.5),n.add(v),t.billboards.push(v)}return n}if(c==="school"){let x=Cp(i.wallColor||"#a54f40"),b=new U({color:i.wallColor||"#a54f40"}),w=new U({color:"#8f2d25"}),_=new U({color:"#8d8881"}),S=new U({map:x.mainFront,emissive:new tt(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),P=new U({map:x.mainBack}),A=new U({map:x.wingFront,emissive:new tt(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),D=new U({map:x.wingWest,emissive:new tt(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(S,A,D);let H=Math.max(6.5,a*.13),Y=a-H*2,I=3.2,O=o+I,J=new R(new se(Y,l,o),[b,b,_,b,S,P]);J.position.set(0,l/2,0),J.castShadow=!0,J.receiveShadow=!0,Qe(J),n.add(J);let B=new R(new se(Y+.8,.48,o+.9),w);B.position.set(0,l+.24,.05),Qe(B),n.add(B);let ee=new R(new se(Y-.6,.16,o-.6),_);ee.position.set(0,l+.45,.05),n.add(ee);let F=new R(new se(H,l+.35,O),[b,D,_,b,A,b]);F.position.set(-Y/2-H/2,(l+.35)/2,I/2),F.castShadow=!0,F.receiveShadow=!0,Qe(F),n.add(F);let X=new R(new se(H+.7,.48,O+.9),w);X.position.set(F.position.x,l+.59,I/2),Qe(X),n.add(X);let $=new R(new se(H-.6,.16,O-.6),_);$.position.set(F.position.x,l+.8,I/2),n.add($);let Q=new R(new se(H,l+.35,O),[D,b,_,b,A,b]);Q.position.set(Y/2+H/2,(l+.35)/2,I/2),Q.castShadow=!0,Q.receiveShadow=!0,Qe(Q),n.add(Q);let ue=new R(new se(H+.7,.48,O+.9),w);ue.position.set(Q.position.x,l+.59,I/2),Qe(ue),n.add(ue);let q=new R(new se(H-.6,.16,O-.6),_);q.position.set(Q.position.x,l+.8,I/2),n.add(q);let de=new U({color:14209216});[-1,1].forEach(Re=>{let Se=new ke;Se.position.set(Re*(a/2),0,I/2),Se.rotation.y=Re>0?Math.PI/2:-Math.PI/2;let Xe=new R(new se(3.2,.24,1.35),w);Xe.position.set(0,3.45,.66),Xe.castShadow=!0,Qe(Xe),Se.add(Xe);let Ne=new R(new se(3.3,.2,1.45),de);Ne.position.set(0,.1,.72),Ne.receiveShadow=!0;let et=new R(new se(2.8,.18,.95),de);et.position.set(0,.28,.48),et.receiveShadow=!0,Se.add(Ne,et),n.add(Se)});let ge=new R(new se(5.6,.35,2),w);ge.position.set(0,3.8,o/2+1),ge.castShadow=!0,n.add(ge);let _e=new R(new se(a+1.6,.65,3.2),new U({color:10504765}));_e.position.set(0,.32,o/2+1.6),_e.receiveShadow=!0,n.add(_e);let Ee=new R(new se(11.5,.9,3.6),new U({color:9518129}));Ee.position.set(1.5,.45,o/2+3.4),Ee.receiveShadow=!0,Qe(Ee),n.add(Ee);let He=new U({color:13357266}),Ye=new R(new xe(.1,.12,1.3,6),new U({color:5593694}));Ye.position.set(0,l+1.15,o/2-.8);let Be=new R(new en(.42,.95,8),He);Be.position.set(-.42,l+1.65,o/2-.5),Be.rotation.z=Math.PI/2.6;let we=Be.clone();we.position.x=.42,we.rotation.z=-Math.PI/2.6,n.add(Ye,Be,we);let Ce=new U({color:16185595}),ce=new R(new se(Y-.4,.3,o-.4),Ce);ce.position.set(0,l+.68,0),ce.visible=!1;let ve=new R(new se(H-.4,.3,O-.4),Ce);ve.position.set(F.position.x,l+1,I/2),ve.visible=!1;let re=ve.clone();if(re.position.x=Q.position.x,n.add(ce,ve,re),t.snowMeshes.push(ce,ve,re),i.memory&&i.memory.showBillboard){let Re=Ru(i);Re.position.set(-a*.58,0,o/2+6.5),n.add(Re),t.billboards.push(Re)}return n}let h=c==="bungalow",f=h?a>=30?8:a>=18?4:a>=10?2:1:1,u=null,d=null,g=null,y=new U({color:i.wallColor||"#dfd5c3"}),p=new U({color:i.roofColor||"#7d8f8e"});if(h){let x=zo("bungalow_unit_front",i.wallColor,1),b=zo("bungalow_unit_back",i.wallColor,1),w=zo("bungalow_plain",i.wallColor,1),_=x.map.clone();_.needsUpdate=!0,_.repeat.set(f,1);let S=x.emissiveMap.clone();S.needsUpdate=!0,S.repeat.set(f,1);let P=b.map.clone();P.needsUpdate=!0,P.repeat.set(f,1);let A=b.emissiveMap.clone();A.needsUpdate=!0,A.repeat.set(f,1),u=new U({map:_,emissive:new tt(16758876),emissiveMap:S,emissiveIntensity:0}),d=new U({map:P,emissive:new tt(16758876),emissiveMap:A,emissiveIntensity:0}),g=new U({map:w.map}),t.litMaterials.push(u,d)}else{let{map:x,emissiveMap:b}=zo(c,i.wallColor,i.floors||1),w=x.clone();w.needsUpdate=!0,w.repeat.set(Math.max(1,Math.round(a/14)),1);let _=b.clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(a/14)),1);let S=x.clone();S.needsUpdate=!0,S.repeat.set(Math.max(1,Math.round(o/14)),1);let P=b.clone();P.needsUpdate=!0,P.repeat.set(Math.max(1,Math.round(o/14)),1),u=new U({map:w,emissive:new tt(16758876),emissiveMap:_,emissiveIntensity:0}),d=u,g=new U({map:S,emissive:new tt(16758876),emissiveMap:P,emissiveIntensity:0}),t.litMaterials.push(u,g)}let m=new se(a,l,o),M=new R(m,[g,g,p,y,u,d]);M.position.y=l/2,M.castShadow=!0,M.receiveShadow=!0,Qe(M),n.add(M);let E=(x,b,w=0)=>{let _=new U({color:16185595}),S=new R(x,_);return S.position.y=b,S.rotation.x=w,S.visible=!1,n.add(S),t.snowMeshes.push(S),S};if(c==="apt_red"){let x=Math.min(4.2,o*.24),b=new En;b.moveTo(-o/2-.6,0),b.lineTo(0,x),b.lineTo(o/2+.6,0),b.closePath();let w=new On(b,{depth:a+1,bevelEnabled:!1});w.translate(0,0,-(a+1)/2),w.rotateY(Math.PI/2);let _=new R(w,p);_.position.y=l,_.castShadow=!0,_.receiveShadow=!0,Qe(_),n.add(_);let S=_.clone();S.material=new U({color:16120060}),S.scale.set(.99,1.03,.99),S.position.y=l+.18,S.visible=!1,n.add(S),t.snowMeshes.push(S)}else if(c==="school"){let x=new R(new se(a+.6,.95,o+.6),new U({color:15921129}));x.position.y=l+.48,Qe(x),n.add(x);let b=new R(new se(a+1.2,.9,2.2),new U({color:10046015}));b.position.set(0,.45,o/2+1.1),n.add(b),E(new se(a-.4,.35,o-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,o*.22),b=new En;b.moveTo(-o/2-.3,0),b.lineTo(0,x),b.lineTo(o/2+.3,0),b.closePath();let w=new On(b,{depth:a+.5,bevelEnabled:!1});w.translate(0,0,-(a+.5)/2),w.rotateY(Math.PI/2);let _=new R(w,p);_.position.y=l,_.castShadow=!0,Qe(_),n.add(_);let S=new U({color:9261635}),P=f>=8?4:Math.max(1,Math.round(f/2));for(let D=0;D<P;D++){let H=-a/2+a/P*(D+.5),Y=new R(new se(.62,1.45,.62),S);Y.position.set(H,l+x*.75,-o*.14),n.add(Y)}if(o<=8&&!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let H=o,Y=.26,I=o/2,O=o/2+H,J=f,B=a/J,ee=[],F=[],X=[];for(let _e=0;_e<=J;_e++){let Ee=-a/2+_e*B;ee.push({x:Ee,y:1.8/2,z:I+H/2,w:Y,h:1.8,d:H+Y}),F.push({x:Ee,y:1.8+.04,z:I+H/2,w:Y+.08,h:.08,d:H+Y+.08})}let $=Math.min(1.65,B*.36),Q=1.72;for(let _e=0;_e<J;_e++){let Ee=-a/2+_e*B,He=Ee+B,Ye=(Ee+He)/2,Be=Ye-$/2,we=Ye+$/2,Ce=Be-Ee;Ce>.15&&(ee.push({x:(Ee+Be)/2,y:1.8/2,z:O,w:Ce,h:1.8,d:Y}),F.push({x:(Ee+Be)/2,y:1.8+.04,z:O,w:Ce+.06,h:.08,d:Y+.08}));let ce=He-we;ce>.15&&(ee.push({x:(we+He)/2,y:1.8/2,z:O,w:ce,h:1.8,d:Y}),F.push({x:(we+He)/2,y:1.8+.04,z:O,w:ce+.06,h:.08,d:Y+.08})),ee.push({x:Be,y:(1.8+.14)/2,z:O,w:.38,h:1.8+.14,d:.4},{x:we,y:(1.8+.14)/2,z:O,w:.38,h:1.8+.14,d:.4}),F.push({x:Ye,y:1.8+.16,z:O,w:$+.62,h:.14,d:.48});let ve=($-.12)/2;X.push({x:Ye-ve/2-.03,y:Q/2,z:O,w:ve,h:Q,d:.12},{x:Ye+ve/2+.03,y:Q/2,z:O,w:ve,h:Q,d:.12})}let ue=new R(Tu(ee),wM);ue.castShadow=!0,ue.receiveShadow=!0;let q=new R(Tu(F),SM);q.receiveShadow=!0;let de=new R(Tu(X),TM);de.castShadow=!0;let ge=new R(new se(a,.08,H),RM);ge.position.set(0,.04,I+H/2),ge.receiveShadow=!0,n.add(ge,ue,q,de)}let A=_.clone();A.material=new U({color:16054267}),A.position.y=l+.12,A.visible=!1,n.add(A),t.snowMeshes.push(A)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(o/15))),b=o/x,w=Math.min(4.2,b*.28),_=new U({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(_);for(let S=0;S<x;S++){let P=-o/2+b*(S+.5),A=new En;A.moveTo(-b/2,0),A.lineTo(-b/2+b*.18,w),A.lineTo(b/2,0),A.closePath();let D=new On(A,{depth:a-.6,bevelEnabled:!1});D.translate(0,0,-(a-.6)/2),D.rotateY(Math.PI/2);let H=new R(D,p);H.position.set(0,l,P),H.castShadow=!0,Qe(H),n.add(H);let Y=new R(new se(a-2.4,w*.72,.25),_);Y.position.set(0,l+w*.45,P-b*.36),Y.rotation.x=-.25,n.add(Y);let I=H.clone();I.material=new U({color:15988731}),I.position.y=l+.15,I.visible=!1,n.add(I),t.snowMeshes.push(I)}}else if(c==="apt_grey"){let x=new R(new se(a+.5,.9,o+.5),y);x.position.y=l+.45,Qe(x),n.add(x);let b=Math.max(2,Math.min(4,Math.floor(a/18)));for(let w=0;w<b;w++){let _=-a*.34+a*.68*w/(b-1),S=new R(new se(4.2,2.5,4.4),y);S.position.set(_,l+1.25,-o*.12),S.castShadow=!0,Qe(S),n.add(S)}E(new se(a-.4,.35,o-.4),l+.85)}else if(c==="office_building"){let x=new R(new se(a+.8,1.1,o+.8),y);x.position.y=l+.55,Qe(x),n.add(x),E(new se(a-.4,.35,o-.4),l+.95)}else if(c==="boiler_house"){let x=new R(new se(a+.6,1.4,o+.6),p);x.position.y=l+.7,Qe(x),n.add(x);let b=new R(new se(22,2.6,3.2),new U({color:5659746}));b.position.set(a/2+9,l*.52,0),b.rotation.z=-.34,b.castShadow=!0,Qe(b),n.add(b),E(new se(a-.5,.35,o-.5),l+1.45)}else{let x=new R(new se(a+.5,.8,o+.5),p);x.position.y=l+.4,Qe(x),n.add(x),E(new se(a-.5,.35,o-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",b=new U({color:15130576}),w=new U({color:x?13620436:9344406}),_=new U({color:x?7286052:c==="apt_red"?3890251:4019550}),S=new U({color:3493210,emissive:16765562,emissiveIntensity:0}),P=new U({color:13946303});t.litMaterials.push(S);let A=Math.min(3.45,Math.max(2.6,l*.34)),D=(H,Y,I,O,J)=>{if(O<7.5)return;let B=new ke;B.position.set(H,0,Y),B.rotation.y=I;let ee=Math.min(O*.24,J&&x?5.6:3.8),F=J&&x?2.4:1.55,X=new R(new se(ee+1.15,A+.65,.28),b);X.position.set(0,(A+.65)/2,.12),Qe(X),B.add(X);let $=(ee-.14)/2;[-1,1].forEach(ge=>{let _e=ge*($/2+.04),Ee=new R(new se($,A-.12,.12),_);Ee.position.set(_e,(A-.12)/2+.12,.26),B.add(Ee);let He=new R(new se($*.66,A*.44,.05),S);He.position.set(_e,A*.62,.31),B.add(He);let Ye=new R(new se(.08,.36,.08),b);Ye.position.set(ge*.18,A*.42,.34),B.add(Ye)});let Q=new R(new se(ee-.1,.42,.08),S);Q.position.set(0,A+.18,.28),B.add(Q);let ue=new R(new se(ee+1.7,.28,F),w);ue.position.set(0,A+.66,F/2+.05),ue.castShadow=!0,Qe(ue),B.add(ue),[-1,1].forEach(ge=>{let _e=new R(new se(.24,A+.45,.24),b);_e.position.set(ge*(ee/2+.62),(A+.45)/2+.12,F-.18),_e.castShadow=!0,B.add(_e)});let q=new R(new se(ee+2.1,.2,F+.55),P);q.position.set(0,.1,(F+.55)/2),q.receiveShadow=!0;let de=new R(new se(ee+1.5,.18,F+.1),P);de.position.set(0,.28,(F+.1)/2),de.receiveShadow=!0,B.add(q,de),n.add(B)};D(0,o/2,0,a,!0),D(0,-o/2,Math.PI,a,!0),D(a/2,0,Math.PI/2,o,!1),D(-a/2,0,-Math.PI/2,o,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),b=2.6,w=c==="office_building"||c==="school"||c==="apt_red",_=vs(i.signText,w?"#b63a28":"#2d4f49","#fff8e8"),S=new R(new se(x,b,.45),[p,p,p,p,new Ut({map:_}),new Ut({map:_})]),P=c==="apt_red"?l+4.4:l+2.2;S.position.set(0,P,0),n.add(S)}if(i.memory&&i.memory.showBillboard){let x=Ru(i);x.position.set(0,0,o/2+5.2),n.add(x),t.billboards.push(x)}return n}function Ru(i){let e=new ke;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new U({color:5981750}),n=new R(new xe(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Fp(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Ut({map:r}),o=new U({color:6440757}),l=new R(new se(7.2,5.1,.28),[o,o,o,o,a,a]);return l.position.y=5.4,l.castShadow=!0,Qe(l),e.add(l),e}function zp(i,e,t){let n=new ke;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r);let a=i.scale||1;if(i.type==="chimney"){let o=new R(new xe(2.8,3.8,6,12),new U({color:8023139}));o.position.y=3,o.castShadow=!0,n.add(o);let l=6,c=4.8;for(let h=0;h<l;h++){let f=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new R(new xe(u,f,c,12),new U({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:r}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let o=Lp(),l=o.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=o.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new U({map:l}),f=new U({map:c}),u=new U({color:9275262}),d=new U({color:4145991}),g=new R(new xe(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Qe(g),n.add(g);for(let w=0;w<5;w++){let _=3.2+w*2.8,S=2.55-_/16.5*.5+.06,P=new R(new Mn(S,.09,6,18),d);P.rotation.x=Math.PI/2,P.position.y=_,n.add(P)}let y=new R(new xe(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new R(new xe(4.15,2.15,1.8,18),u);p.position.y=20.6,p.castShadow=!0,Qe(p),n.add(p);let m=new R(new xe(4.2,4.1,5.4,18),f);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,Qe(m),n.add(m);let M=new R(new xe(4.42,4.35,.55,18),u);M.position.y=27.15,Qe(M),n.add(M);let E=new R(new Mn(4.15,.06,6,20),d);E.rotation.x=Math.PI/2,E.position.y=28.45;let x=E.clone();x.position.y=27.95,n.add(E,x);for(let w=0;w<12;w++){let _=w/12*Math.PI*2,S=new R(new xe(.045,.045,1.1,5),d);S.position.set(Math.cos(_)*4.15,27.95,Math.sin(_)*4.15),n.add(S)}let b=new R(new xe(.04,.06,3.2,6),d);b.position.set(0,29,0),n.add(b),n.scale.setScalar(a)}else if(i.type==="football_goal"){let o=new U({color:16250352}),l=new U({color:16777215,transparent:!0,opacity:.35,side:$t}),c=6.8,h=2.6,f=2,u=new R(new xe(.11,.11,h,8),o);u.position.set(-c/2,h/2,0),u.castShadow=!0;let d=u.clone();d.position.x=c/2;let g=new R(new xe(.11,.11,c+.2,8),o);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new R(new xe(.07,.07,Math.hypot(h,f),6),o);y.position.set(-c/2,h/2,-f/2),y.rotation.x=Math.atan2(f,h);let p=y.clone();p.position.x=c/2;let m=new R(new Lt(c,Math.hypot(h,f)),l);m.position.set(0,h/2,-f/2),m.rotation.x=Math.atan2(f,h);let M=new En;M.moveTo(0,0),M.lineTo(f,0),M.lineTo(0,h),M.closePath();let E=new mo(M),x=new R(E,l);x.rotation.y=Math.PI/2,x.position.set(-c/2,0,0);let b=x.clone();b.position.x=c/2,n.add(u,d,g,y,p,m,x,b),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let o=new U({color:9344410}),l=new U({color:3885134}),c=new U({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new R(new xe(.32,.42,.8,8),new U({color:10262155}));h.position.y=.4;let f=new R(new xe(.11,.2,9.2,8),o);f.position.y=5,f.castShadow=!0;let u=new R(new se(1.8,.12,.12),o);u.position.set(.85,9.3,0),u.rotation.z=.14;let d=new R(new se(1.1,.36,1.45),l);d.position.set(1.65,9.38,0),d.rotation.z=-.35,Qe(d);let g=new R(new Lt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ut({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:$t}),p=new R(new en(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,f,u,d,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let o=new U({color:2909094}),l=new U({color:2255042}),c=new U({color:14637096}),h=new R(new xe(.14,.18,3.6,8),o);h.position.set(0,1.8,-.7),h.castShadow=!0;let f=new R(new se(.16,.16,1),o);f.position.set(0,3.5,-.25);let u=new R(new se(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,Qe(u);let d=new R(new Mn(.3,.05,6,12),c);d.rotation.x=Math.PI/2,d.position.set(0,3.22,.62),n.add(h,f,u,d),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let o=new U({color:3895198}),l=new U({color:16052195}),c=new U({color:14859906}),h=new U({color:15124630}),f=new U({color:14471350}),u=new ke;u.position.set(1.35,0,0);let d=new R(new se(4.2,.12,2.4),f);d.position.y=.06,d.receiveShadow=!0,u.add(d);let g=4.4,y=3.4;[-y/2,y/2].forEach(x=>{let b=new R(new xe(.095,.11,g,8),o);b.position.set(x,g/2,0),b.castShadow=!0,u.add(b),[-1,1].forEach(w=>{let _=new R(new xe(.055,.065,1.8,6),o);_.position.set(x,.72,w*.48),_.rotation.x=-w*.56,_.castShadow=!0,u.add(_)})});let p=new R(new xe(.095,.095,y+.35,8),o);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,u.add(p);let m=2.05;[-.52,.52].forEach(x=>{let b=new R(new se(.16,.18,.16),o);b.position.set(x,g-.05,0);let w=new R(new xe(.032,.032,m,6),l);w.position.set(x,g-m/2-.08,0),w.castShadow=!0;let _=new R(new Mn(.24,.048,8,16),c);_.position.set(x,g-m-.28,0),_.castShadow=!0,u.add(b,w,_)}),n.add(u);let M=new ke;M.position.set(-2.4,0,0);let E=new R(new se(2.2,.12,4.4),f);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([x,b])=>{let w=new R(new xe(.075,.09,1.85,8),o);w.position.set(x,.96,b),w.castShadow=!0,M.add(w)}),[-.45,.45].forEach(x=>{let b=new R(new xe(.07,.07,3.8,8),h);b.rotation.x=Math.PI/2,b.position.set(x,1.92,0),b.castShadow=!0,M.add(b)}),n.add(M),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let o=new U({color:13221547}),l=new U({color:14602936}),c=new U({color:2909084}),h=new U({color:15124630}),f=new R(new se(6.4,.14,3.4),o);f.position.y=.07,f.receiveShadow=!0;let u=new R(new se(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(f,u),[-1.75,1.75].forEach(g=>{let y=new R(new se(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new R(new xe(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new R(new se(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new R(new xe(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let o=new U({color:2500652}),l=new U({color:1711135}),c=new R(new en(13.5,8.2,7),o);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Qe(c),n.add(c);let h=new R(new en(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let f=new R(new en(7.8,4.4,6),o);f.position.set(-7.5,2.2,-3.5),f.castShadow=!0,n.add(f),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let o=new U({color:10635835}),l=new U({color:14275266}),c=new U({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new U({color:i.barColor||3884107}),f=i.span||12.6,u=f<8,d=u?.92:1.35,g=u?3.35:3.8;if([-f/2,f/2].forEach(E=>{let x=new R(new se(d,g,d),o);x.position.set(E,g/2,0),x.castShadow=!0,x.receiveShadow=!0,Qe(x);let b=new R(new se(d+.24,.24,d+.24),l);b.position.set(E,g+.12,0),Qe(b);let w=new R(new ot(u?.26:.34,10,10),c);w.position.set(E,g+.48,0),n.add(x,b,w)}),i.plaqueText){let E=kp(i.plaqueText,"#faf6ec","#b8251e"),x=Math.min(.62,d*.68),b=Math.min(2.65,g*.78),w=new R(new se(x+.06,b+.06,.08),new U({color:15130576}));w.position.set(f/2,g*.52,-d/2-.05),w.castShadow=!0;let _=new R(new Lt(x,b),new Ut({map:E}));_.position.set(f/2,g*.52,-d/2-.1),_.rotation.y=Math.PI,n.add(w,_)}let y=(E,x)=>{let b=new ke,w=2.75,_=x;[.32,1.75,2.25,w-.1].forEach(P=>{let A=new R(new se(E,.1,.1),h);A.position.set(_*E/2,P,0),A.castShadow=!0,b.add(A)}),[.06,E-.06].forEach(P=>{let A=new R(new se(.12,w,.12),h);A.position.set(_*P,w/2+.15,0),b.add(A)});let S=Math.max(6,Math.round(E/.42));for(let P=1;P<S;P++){let A=_*(E*(P/S)),D=new R(new xe(.032,.032,w-.22,6),h);D.position.set(A,w/2+.18,0),D.castShadow=!0,b.add(D);let H=new R(new en(.055,.2,4),h);if(H.position.set(A,w+.14,0),b.add(H),P%2===1){let Y=new R(new Mn(.18,.028,6,12),h);Y.position.set(A,2,0),b.add(Y)}}return b},p=f/2-(u?.48:.72),m=y(p,1);m.position.set(-f/2+(u?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(p,-1);M.position.set(f/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let o=new U({color:15261903}),l=new U({color:11942954}),c=new R(new se(2.2,7.6,2.2),o);c.position.set(-7.2,3.8,0),c.castShadow=!0,Qe(c);let h=c.clone();h.position.set(7.2,3.8,0);let f=new R(new se(17.6,2.4,2.6),l);f.position.set(0,7.6,0),f.castShadow=!0,Qe(f);let u=vs(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),d=new R(new Lt(15.6,2),new Ut({map:u,side:$t}));d.position.set(0,7.6,1.36);let g=d.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=wu("#e4dccb"),p=new U({map:y.frontMap,emissive:new tt(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new U({map:y.sideMap});t.litMaterials.push(p);let M=new R(new se(5.2,3.6,4.2),[m,m,o,o,p,p]);M.position.set(11.4,1.8,0),M.castShadow=!0,Qe(M);let E=new R(new se(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,f,d,g,M,E),n.scale.setScalar(a)}else if(i.type==="statue"){let o=new U({color:15986403}),l=new U({color:14275010}),c=new U({color:11813938}),h=new U({color:6063438});t.foliageMaterials.push(h);let f=new R(new se(6.8,.35,6.8),l);f.position.y=.175,f.receiveShadow=!0,Qe(f);let u=new R(new se(6.1,.38,6.1),h);u.position.y=.22;let d=new R(new se(4.8,.45,4.8),l);d.position.y=.58,d.receiveShadow=!0,Qe(d);let g=new R(new se(3.6,.45,3.6),o);g.position.y=1.03,g.receiveShadow=!0,Qe(g);let y=new R(new se(2.3,3.5,2.3),o);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Qe(y);let p=new R(new se(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,Qe(p);let m=new R(new se(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let M=new ke;M.position.y=5.1;let E=new R(new xe(.95,1.05,.32,12),o);E.position.y=.16;let x=new R(new xe(.58,.86,2.35,10),o);x.position.y=1.48,x.castShadow=!0;let b=new R(new xe(.68,.58,1.55,10),o);b.position.y=3.35,b.scale.set(1.15,1,.72),b.castShadow=!0;let w=new R(new xe(.18,.16,1.55,8),o);w.position.set(-.78,3.15,.05),w.rotation.z=.14,w.castShadow=!0;let _=new R(new xe(.19,.17,1.05,8),o);_.position.set(.84,3.85,.32),_.rotation.z=-.68,_.rotation.x=-.45,_.castShadow=!0;let S=new R(new xe(.16,.13,.95,8),o);S.position.set(1.26,4.48,.62),S.rotation.z=-.32,S.rotation.x=-.35,S.castShadow=!0;let P=new R(new xe(.22,.26,.35,8),o);P.position.y=4.25;let A=new R(new ot(.46,12,12),o);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,M.add(E,x,b,w,_,S,P,A),n.add(f,u,d,g,y,p,m,M),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let o=new R(new xe(7.2,7.6,.8,24),new U({color:14275266}));o.position.y=.4,o.receiveShadow=!0;let l=new R(new xe(6.2,6.2,.9,24),new U({color:7115611}));l.position.y=.55;let c=new R(new dn(2.6,1),new U({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(o,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let o=new R(new se(5.2,1.04,5.2),new U({color:15130576}));o.position.y=.52,o.receiveShadow=!0;let l=new R(new xe(.14,.2,13.5,8),new U({color:14278112}));l.position.y=7.2;let c=new R(new Lt(3.2,2),new U({color:14169128,side:$t}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(o,l,c)}else if(i.type==="bulletin"){let o=new U({color:6051663}),l=new R(new se(.3,3.2,.3),o);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new R(new se(6.8,2.2,.35),new U({color:3497548}));h.position.y=2.4;let f=new R(new se(7.6,.45,1.4),new U({color:12075824}));f.position.y=3.7,n.add(l,c,h,f)}else if(i.type==="tree"){let o=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new U({color:l[o]});if(c.userData.summerColor=l[o],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new R(new xe(.24,.42,4.6,7),new U({color:10195588}));h.position.y=2.3,h.castShadow=!0;let f=new R(new dn(2.15,1),c);f.position.set(0,4.9,0),f.scale.set(.88,1.35,.88),f.castShadow=!0;let u=new R(new dn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let d=new R(new dn(1.15,1),c);d.position.set(0,8.3,0),d.scale.set(.75,1.25,.75),d.castShadow=!0,n.add(h,f,u,d)}else{let h=new R(new xe(.38,.56,4.4,6),new U({color:8151629}));h.position.y=2.2,h.castShadow=!0;let f=new R(new dn(3.1,1),c);f.position.set(0,6.2,0),f.scale.set(1,1.25,1),f.castShadow=!0;let u=new R(new dn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,f,u)}n.scale.setScalar(a)}return n}function Vo(i=!1){let e=new ke,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new U({color:15781800}),r=new U({color:n}),a=new U({color:2897474}),o=new U({color:2435116}),l=new U({color:2301725});if(i){let E=new U({color:2237994}),x=new U({color:13620954}),b=[],w=q=>{let de=new ke;de.position.set(0,.46,q);let ge=new R(new Mn(.46,.065,6,14),E);ge.rotation.y=Math.PI/2,ge.castShadow=!0;let _e=new R(new se(.05,.84,.04),x),Ee=new R(new se(.05,.04,.84),x);de.add(ge,_e,Ee),e.add(de),b.push(de)};w(.76),w(-.76);let _=new R(new xe(.036,.036,1.05,6),E);_.rotation.x=Math.PI/2,_.position.set(0,.94,.05);let S=new R(new xe(.036,.036,.92,6),E);S.rotation.x=-.82,S.position.set(0,.68,.25);let P=new R(new xe(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let A=new R(new xe(.035,.035,.82,6),E);A.rotation.x=-.26,A.position.set(0,.82,.64);let D=new R(new se(.24,.09,.34),E);D.position.set(0,1.18,-.38);let H=new R(new xe(.032,.032,.74,8),x);H.rotation.z=Math.PI/2,H.position.set(0,1.24,.56),[-.36,.36].forEach(q=>{let de=new R(new xe(.042,.042,.16,6),E);de.rotation.z=Math.PI/2,de.position.set(q,1.24,.52),e.add(de)}),e.add(_,S,P,A,D,H);let Y=new ke;Y.position.set(0,1.16,-.28);let I=q=>{let de=new ke;de.position.set(q,.06,.06);let ge=new R(new xe(.11,.095,.72,7),a);ge.position.y=-.34,ge.castShadow=!0;let _e=new R(new se(.16,.1,.28),o);return _e.position.set(0,-.7,.08),de.add(ge,_e),de},O=I(-.2),J=I(.2);Y.add(O,J);let B=new ke;B.rotation.x=.24;let ee=new R(new xe(.29,.32,.84,8),r);ee.position.y=.44,ee.castShadow=!0,B.add(ee);let F=q=>{let de=new ke;de.position.set(q*.34,.74,.04);let ge=new R(new xe(.085,.075,.78,7),r);ge.position.y=-.38,ge.castShadow=!0;let _e=new R(new ot(.085,7,7),s);return _e.position.y=-.78,de.add(ge,_e),de.rotation.x=-1.16,de.rotation.z=q*.04,de},X=F(-1),$=F(1);B.add(X,$);let Q=new R(new ot(.28,9,9),s);Q.position.set(0,1.08,.02),Q.castShadow=!0;let ue=new R(new ot(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return ue.position.set(0,1.12,.02),B.add(Q,ue),Y.add(B),e.add(Y),e.userData={isCyclist:!0,wheels:b,legL:O,legR:J,armL:X,armR:$},e}let c=new ke;e.add(c);let h=E=>{let x=new ke;x.position.set(E,.76,0);let b=new R(new xe(.12,.1,.74,7),a);b.position.y=-.37,b.castShadow=!0;let w=new R(new se(.18,.11,.28),o);return w.position.set(0,-.72,.05),x.add(b,w),x},f=h(-.15),u=h(.15),d=new R(new xe(.3,.34,.84,8),r);d.position.y=1.18,d.castShadow=!0;let g=E=>{let x=new ke;x.position.set(E,1.5,0);let b=new R(new xe(.088,.078,.64,7),r);b.position.y=-.31,b.castShadow=!0;let w=new R(new ot(.08,7,7),s);return w.position.y=-.65,x.add(b,w),x},y=g(-.37),p=g(.37),m=new R(new ot(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let M=new R(new ot(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(f,u,d,y,p,m,M),e.userData={isCyclist:!1,root:c,legL:f,legR:u,armL:y,armR:p},e}function Vp(i="red",e=!1){let t=new ke,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new U({color:15847336}),a=new U({color:n}),o=new U({color:s}),l=new U({color:16052712}),c=E=>{let x=new ke;x.position.set(E,.62,0);let b=new R(new xe(.115,.105,.28,7),o);b.position.y=-.14;let w=new R(new xe(.088,.078,.3,7),r);w.position.y=-.42,w.castShadow=!0;let _=new R(new se(.17,.1,.27),l);return _.position.set(0,-.58,.05),x.add(b,w,_),x},h=c(-.14),f=c(.14),u=new R(new xe(.27,.32,.78,8),a);u.position.y=1,u.castShadow=!0;let d=E=>{let x=new ke;x.position.set(E,1.3,0);let b=new R(new xe(.085,.08,.22,6),a);b.position.y=-.1;let w=new R(new xe(.07,.062,.36,6),r);w.position.y=-.36,w.castShadow=!0;let _=new R(new ot(.068,6,6),r);return _.position.y=-.56,x.add(b,w,_),x},g=d(-.34),y=d(.34),p=new R(new en(.18,.32,4),new U({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new R(new ot(.29,8,8),r);m.position.y=1.66,m.castShadow=!0;let M=new R(new ot(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new U({color:2301982}));return M.position.y=1.71,t.add(h,f,u,g,y,p,m,M),t.userData.legL=h,t.userData.legR=f,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Wp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new At(i);t.colorSpace=pt;let n=new R(new ot(.42,12,12),new U({map:t}));return n.castShadow=!0,n}function Xp(i=14240568,e=2765885,t=1.05){let n=new ke,s=new U({color:e}),r=new U({color:15847336}),a=new U({color:i}),o=new U({color:16052712}),l=m=>{let M=new ke;M.position.set(m,.64,0);let E=new R(new xe(.115,.105,.28,7),s);E.position.y=-.14;let x=new R(new xe(.088,.08,.32,7),r);x.position.y=-.44,x.castShadow=!0;let b=new R(new se(.17,.1,.28),o);return b.position.set(0,-.6,.05),M.add(E,x,b),M},c=l(-.14),h=l(.14),f=new R(new xe(.28,.33,.84,8),a);f.position.y=1.04,f.castShadow=!0;let u=m=>{let M=new ke;M.position.set(m*.35,1.36,.04);let E=new R(new xe(.085,.08,.2,6),a);E.position.y=-.09;let x=new R(new xe(.072,.065,.4,6),r);x.position.y=-.36,x.castShadow=!0;let b=new R(new ot(.072,6,6),r);return b.position.y=-.58,M.add(E,x,b),M.rotation.z=-m*.2,M},d=u(-1),g=u(1),y=new R(new ot(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let p=new R(new ot(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new U({color:2236189}));return p.position.y=1.74,n.add(c,h,f,d,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=d,n.userData.armR=g,n.scale.setScalar(t),n}function qp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new At(i);t.colorSpace=pt;let n=new R(new ot(.36,10,10),new U({map:t}));return n.castShadow=!0,n}function Yp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new ke,s=new ke;n.add(s);let r=[],a=[],o=we=>{let ve=document.createElement("canvas");ve.width=512,ve.height=192;let re=ve.getContext("2d"),Re=document.createElement("canvas");Re.width=512,Re.height=192;let Se=Re.getContext("2d");Se.fillStyle="#000000",Se.fillRect(0,0,512,192),re.fillStyle=t.upper,re.fillRect(0,0,512,98),re.fillStyle=t.lower,re.fillRect(0,98,512,68),re.fillStyle=t.skirt,re.fillRect(0,166,512,26),re.fillStyle=t.stripe,re.fillRect(0,106,512,6),re.fillStyle="rgba(255,255,255,0.45)",re.fillRect(0,115,512,2),re.fillStyle="#faf3e2",re.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',re.textAlign="center",re.textBaseline="middle",re.fillText(t.sideText,512*.5,140);let Xe=7,Ne=20,et=10,Je=(512-Ne*2-et*(Xe-1))/Xe;for(let ht=0;ht<Xe;ht++){let te=Ne+ht*(Je+et);if(we&&(ht===0||ht===4)){re.fillStyle=t.upper,re.fillRect(te,18,Je,152),re.fillStyle=t.lower,re.fillRect(te,98,Je,72),re.strokeStyle="#474c52",re.lineWidth=3,re.strokeRect(te+1,19,Je-2,150),re.beginPath(),re.moveTo(te+Je*.5,19),re.lineTo(te+Je*.5,169),re.stroke();for(let ne=0;ne<2;ne++){let V=te+5+ne*(Je*.5-2),j=Je*.5-8;re.fillStyle="#334857",re.fillRect(V,26,j,66),re.fillStyle="rgba(210,235,248,0.22)",re.fillRect(V+2,28,j-4,22),Se.fillStyle="#ffd984",Se.fillRect(V+1,27,j-2,64)}}else re.fillStyle="#cfd4d8",re.fillRect(te-2,22,Je+4,68),re.fillStyle="#2d4150",re.fillRect(te+2,26,Je-4,60),re.fillStyle="rgba(218, 238, 250, 0.24)",re.fillRect(te+3,27,Je-6,17),re.fillStyle="#aeb6bc",re.fillRect(te+1,45,Je-2,3),re.fillRect(te+Je*.5-1,47,2,39),Se.fillStyle="#ffd67a",Se.fillRect(te+3,27,Je-6,58)}[118,394].forEach(ht=>{re.fillStyle="#232629",re.beginPath(),re.arc(ht,192,34,Math.PI,0),re.fill()});let lt=new At(ve);lt.colorSpace=pt;let Z=new At(Re);return Z.colorSpace=pt,{map:lt,emap:Z}},l=()=>{let we=document.createElement("canvas");we.width=256,we.height=48;let Ce=we.getContext("2d");Ce.fillStyle="#fffaf0",Ce.fillRect(0,0,256,48),Ce.strokeStyle="#3d4248",Ce.lineWidth=5,Ce.strokeRect(2,2,252,44),Ce.fillStyle=t.signTextColor,Ce.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Ce.textAlign="center",Ce.textBaseline="middle",Ce.fillText(t.routeText,128,25);let ce=new At(we);return ce.colorSpace=pt,ce},c=o(!0),h=o(!1),f=new U({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new U({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(f,u);let d=new U({color:t.upperHex}),g=new U({color:t.lowerHex}),y=new U({color:t.skirtHex}),p=new U({color:14015198}),m=new U({color:3225148}),M=new U({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,x=2.95,b=2.72,w=.65,_=[u,f,d,m,d,d],S=new R(new se(x,b,E),_);S.position.y=w+b/2,S.castShadow=!0,S.receiveShadow=!0,Qe(S,2762274,.25),s.add(S);let P=new R(new se(x+.04,1.25,.14),g);P.position.set(0,w+.72,E/2+.02);let A=new R(new se(x+.05,.34,.16),y);A.position.set(0,w+.17,E/2+.03);let D=new R(new se(x+.06,.1,.16),d);D.position.set(0,w+1.22,E/2+.03);let H=P.clone();H.position.z=-E/2-.02;let Y=A.clone();Y.position.z=-E/2-.03;let I=D.clone();I.position.z=-E/2-.03,s.add(P,A,D,H,Y,I);let O=new R(new se(x-.22,.24,E-.24),d);O.position.y=w+b+.12,O.castShadow=!0,Qe(O,3880496,.2),s.add(O),[-3.2,0,3.1].forEach(we=>{let Ce=new R(new se(1.15,.14,.95),d);Ce.position.set(0,w+b+.3,we),Ce.rotation.x=-.08,Qe(Ce,4933184,.22),s.add(Ce)}),[-.64,.64].forEach(we=>{let Ce=new R(new se(1.16,.92,.08),M);Ce.position.set(we,w+1.88,E/2+.04),s.add(Ce);let ce=new R(new se(.05,.45,.04),m);ce.position.set(we-.18,w+1.62,E/2+.1),ce.rotation.z=-.45,s.add(ce)});let J=new R(new se(.12,.96,.1),d);J.position.set(0,w+1.88,E/2+.05),s.add(J);let B=new U({map:l(),emissive:16770216,emissiveIntensity:0});r.push(B);let ee=new R(new se(1.9,.34,.12),m);ee.position.set(0,w+2.52,E/2+.04);let F=new R(new Lt(1.82,.28),B);F.position.set(0,w+2.52,E/2+.11),s.add(ee,F);let X=new R(new se(1.2,.44,.08),m);X.position.set(0,w+.68,E/2+.08);let $=new R(new se(.28,.28,.06),p);$.rotation.z=Math.PI/4,$.position.set(0,w+1.05,E/2+.1),s.add(X,$);let Q=new U({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(Q);let ue=new U({color:15109416}),q=new Ut({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:$t});[-1.02,1.02].forEach(we=>{let Ce=new R(new xe(.22,.22,.1,14),p);Ce.rotation.x=Math.PI/2,Ce.position.set(we,w+.68,E/2+.08);let ce=new R(new xe(.17,.17,.12,14),Q);ce.rotation.x=Math.PI/2,ce.position.set(we,w+.68,E/2+.09);let ve=new R(new se(.22,.12,.08),ue);ve.position.set(we*1.18,w+.94,E/2+.08),s.add(Ce,ce,ve);let re=new R(new en(1.75,7.2,12,1,!0),q);re.rotation.x=-Math.PI/2-.08,re.position.set(we,w+.42,E/2+3.7),re.visible=!1,a.push(re),s.add(re)}),[-1,1].forEach(we=>{let Ce=new R(new se(.46,.05,.05),m);Ce.position.set(we*(x/2+.2),w+2.1,E/2+.12);let ce=new R(new se(.12,.44,.22),m);ce.position.set(we*(x/2+.42),w+1.92,E/2+.18),s.add(Ce,ce)}),[-.85,0,.85].forEach(we=>{let Ce=new R(new se(.74,.78,.08),M);Ce.position.set(we,w+1.88,-E/2-.04),s.add(Ce)});let de=new U({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(de),[-1.08,1.08].forEach(we=>{let Ce=new R(new se(.32,.2,.1),de);Ce.position.set(we,w+.74,-E/2-.08),s.add(Ce)});let ge=new R(new se(x+.18,.26,.26),p);ge.position.set(0,w+.12,E/2+.16);let _e=ge.clone();_e.position.z=-E/2-.16,s.add(ge,_e);let Ee=new U({color:2237736}),He=new U({color:14212310}),Ye=[];return[[-x/2+.06,.62,3.35],[x/2-.06,.62,3.35],[-x/2+.06,.62,-3.25],[x/2-.06,.62,-3.25]].forEach(([we,Ce,ce])=>{let ve=new ke;ve.position.set(we,Ce,ce);let re=new R(new xe(.62,.62,.36,16),Ee);re.rotation.z=Math.PI/2,re.castShadow=!0;let Re=new R(new xe(.34,.34,.4,12),He);Re.rotation.z=Math.PI/2;let Se=new R(new se(.42,.48,.1),m);ve.add(re,Re,Se),n.add(ve),Ye.push(ve)}),n.userData.bodyGroup=s,n.userData.wheels=Ye,n.userData.litMaterials=r,n.userData.headlightCones=a,n}function Yt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:a=1}=i,o=new ke,l=new ke;o.add(l);let c=new U({color:16044715}),h=new U({color:e}),f=new U({color:t}),u=new U({color:2301725}),d=new U({color:16052712}),g=S=>{let P=new ke;P.position.set(S,.56,0);let A=new R(new xe(.1,.085,.5,7),f);A.position.y=-.25,A.castShadow=!0;let D=new R(new se(.18,.11,.28),d);return D.position.set(0,-.5,.05),P.add(A,D),P},y=g(-.13),p=g(.13);l.add(y,p);let m=new R(new xe(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let S=new R(new en(.36,.34,10),f);S.position.y=.62,S.castShadow=!0,l.add(S)}let M=S=>{let P=new ke;P.position.set(S,1.12,0);let A=new R(new xe(.08,.075,.22,6),h);A.position.y=-.1;let D=new R(new xe(.068,.062,.34,6),c);return D.position.y=-.34,D.castShadow=!0,P.add(A,D),P},E=M(-.3),x=M(.3);l.add(E,x);let b=new ke;b.position.set(0,1.44,0);let w=new R(new ot(.28,10,10),c);w.castShadow=!0;let _=new R(new ot(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(_.position.y=.04,b.add(w,_),n){let S=new U({color:15087922});[-1,1].forEach(P=>{let A=new R(new ot(.065,6,6),S);A.position.set(P*.28,.08,-.04);let D=new R(new ot(.11,7,7),u);D.position.set(P*.36,.02,-.06),D.scale.set(.85,1.25,.85),b.add(A,D)})}else if(s){let S=new U({color:r}),P=new R(new xe(.26,.29,.14,10),S);P.position.y=.22;let A=new R(new se(.34,.04,.22),S);A.position.set(0,.17,.24),b.add(P,A)}return l.add(b),o.userData={root:l,legL:y,legR:p,armL:E,armR:x,headGroup:b},o.scale.setScalar(a*1.12),o}function $p(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new ke,a=new ke;r.add(a);let o=new U({color:15847336}),l=new U({color:e}),c=new U({color:t}),h=new U({color:2367518}),f=b=>{let w=new ke;w.position.set(b,.78,0);let _=new R(new xe(.13,.11,.78,7),c);return _.position.y=-.39,_.castShadow=!0,w.add(_),w},u=f(-.15),d=f(.15);a.add(u,d);let g=new R(new xe(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=b=>{let w=new ke;w.position.set(b,1.56,0);let _=new R(new xe(.095,.085,.72,6),l);_.position.y=-.34,_.castShadow=!0;let S=new R(new ot(.085,6,6),o);return S.position.y=-.72,w.add(_,S),w},p=y(-.4),m=y(.4);a.add(p,m);let M=new ke;M.position.set(0,1.94,0);let E=new R(new ot(.31,10,10),o);E.castShadow=!0;let x=new R(new ot(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(x.position.y=.04,M.add(E,x),n){let b=new R(new ot(.13,7,7),h);b.position.set(0,-.02,-.32),M.add(b)}return a.add(M),r.userData={root:a,legL:u,legR:d,armL:p,armR:m,headGroup:M},r.scale.setScalar(s*1.1),r}function Zp(i="bench"){let e=new ke,t=new U({color:15716522}),n=i==="bench"?4744314:8080472,s=new U({color:n}),r=new U({color:15525592}),a=new U({color:2896957}),o=new U({color:14212320}),l=new U({color:10910290}),c=new U({color:16184298}),h=new U({color:i==="bench"?15660023:16049103}),f=new U({color:14467194}),u=new ke;if(u.position.set(0,0,.92),i==="cart"){let $=new U({color:2500909});[-.56,.56].forEach(ue=>{let q=new R(new Mn(.32,.055,6,14),$);q.rotation.y=Math.PI/2,q.position.set(ue,.34,0),q.castShadow=!0,u.add(q)});let Q=new R(new xe(.04,.04,.48,6),l);Q.position.set(0,.24,-.45),u.add(Q),[-.36,.36].forEach(ue=>{let q=new R(new xe(.035,.035,.72,6),l);q.rotation.x=Math.PI/2-.28,q.position.set(ue,.78,-.62),u.add(q)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([$,Q])=>{let ue=new R(new se(.08,.52,.08),l);ue.position.set($,.26,Q),ue.castShadow=!0,u.add(ue)});let d=.68,g=.52+d/2,y=new R(new se(1.02,d,.76),c);y.position.y=g,y.castShadow=!0,Qe(y),u.add(y);let p=vs("冰  棍","#f7f4eb","#c82b22"),m=new Ut({map:p,side:$t}),M=new R(new Lt(.86,.42),m);M.position.set(0,g,.39);let E=new R(new Lt(.66,.4),m);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let x=E.clone();x.position.x=.52,x.rotation.y=Math.PI/2,u.add(M,E,x);let b=new R(new se(1.08,.14,.82),h);b.position.set(0,g+d/2+.06,0),b.castShadow=!0,Qe(b),u.add(b),e.add(u);let w=new ke,_=i==="bench";if(_){let $=new R(new se(.68,.08,.42),l);$.position.set(0,.52,-.15);let Q=new R(new se(.08,.52,.36),l);Q.position.set(-.24,.26,-.15);let ue=Q.clone();ue.position.x=.24,e.add($,Q,ue),w.position.set(0,-.24,-.15)}else w.position.set(0,0,-.18);[-.14,.14].forEach($=>{let Q=new R(new xe(.11,.095,.68,7),a);Q.position.set($,_?.54:.34,_?.18:0),_&&(Q.rotation.x=-.65),w.add(Q)});let S=new R(new xe(.28,.34,.82,8),s);S.position.y=1.06,S.castShadow=!0;let P=new R(new se(.46,.62,.08),r);P.position.set(0,.96,.3),w.add(S,P);let A=new ke;A.position.set(-.36,1.38,0);let D=new R(new xe(.085,.075,.62,6),s);D.position.y=-.3,A.add(D),A.rotation.x=-.35;let H=new ke;H.position.set(.36,1.38,0);let Y=new R(new xe(.085,.075,.62,6),s);Y.position.y=-.3,H.add(Y);let I=new ke;I.position.set(0,-.62,.08);let O=new R(new xe(.02,.025,.28,5),l);O.rotation.x=Math.PI/2,O.position.z=.12;let J=new R(new xe(.24,.24,.03,12),f);J.rotation.z=Math.PI/2,J.position.set(0,.04,.32),I.add(O,J),H.add(I),H.rotation.x=-.95,w.add(A,H);let B=new ke;B.position.set(0,1.72,0);let ee=new R(new ot(.29,10,10),t);ee.castShadow=!0;let F=new R(new ot(.305,10,7,0,Math.PI*2,0,Math.PI*.58),o);F.position.y=.04;let X=new R(new ot(.13,8,8),o);return X.position.set(0,.02,-.3),B.add(ee,F,X),w.add(B),e.add(w),e.userData={armR:H,fanGroup:I,headGroup:B},e.scale.setScalar(1.12),e}function Jp(i=4545134){let e=new ke,t=new U({color:3093819}),n=new U({color:1974564}),s=new U({color:8019008}),r=new U({color:2040358}),a=new U({color:3093562}),o=new U({color:3882820}),l=new U({color:15716522}),c=new U({color:i}),h=new U({color:2502200}),f=[],u=(I,O,J,B)=>{let ee=new ke;ee.position.set(O,J,B);let F=new R(new Mn(I,.065,6,14),n);F.rotation.y=Math.PI/2,F.castShadow=!0;let X=new R(new se(.08,I*1.8,.06),t),$=new R(new se(.08,.06,I*1.8),t);ee.add(F,X,$),e.add(ee),f.push(ee)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let d=new R(new se(1.42,.14,1.95),s);d.position.set(0,.66,.65),d.castShadow=!0,Qe(d);let g=new R(new se(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new R(new se(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(d,g,y,p,m);let M=new R(new dn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new R(new dn(.52,0),a);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let I=0;I<2;I++)for(let O=0;O<3;O++){let J=new R(new xe(.14,.14,.18,10),o);J.position.set(-.36+O*.32,.84+I*.19,-.05),J.castShadow=!0,e.add(J)}let x=new R(new xe(.03,.03,1.15,6),s);x.position.set(.42,1.48,.62),x.rotation.z=-.38,x.rotation.x=.22;let b=new R(new se(.32,.04,.36),t);b.position.set(.22,1.06,.78),b.rotation.x=.3,e.add(x,b),[-.5,.5].forEach(I=>{let O=new R(new xe(.038,.038,.92,6),t);O.rotation.x=Math.PI/2-.36,O.position.set(I,.98,-.68),e.add(O)});let w=new ke;w.position.set(0,0,-1.28);let _=I=>{let O=new ke;O.position.set(I,.78,0);let J=new R(new xe(.12,.1,.78,7),h);return J.position.y=-.39,J.castShadow=!0,O.add(J),O},S=_(-.16),P=_(.16),A=new ke;A.position.y=.78,A.rotation.x=.24;let D=new R(new xe(.3,.33,.86,8),c);D.position.y=.44,D.castShadow=!0,A.add(D),[-.36,.36].forEach(I=>{let O=new R(new xe(.085,.08,.72,6),c);O.position.set(I,.62,.32),O.rotation.x=-1.25,O.castShadow=!0,A.add(O)});let H=new R(new ot(.29,10,10),l);H.position.y=1.08,H.castShadow=!0;let Y=new R(new xe(.28,.31,.14,10),new U({color:3884109}));return Y.position.y=1.32,A.add(H,Y),w.add(S,P,A),e.add(w),e.userData={wheels:f,legL:S,legR:P},e.scale.setScalar(1.12),e}function Kp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:a=!1,scale:o=1}=i,l=new ke,c=new ke;l.add(c);let h=new U({color:15781800}),f=new U({color:e}),u=new U({color:t}),d=new U({color:s?13817562:2301725}),g=_=>{let S=new ke;S.position.set(_,.78,0);let P=new R(new xe(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,S.add(P),S},y=g(-.15),p=g(.15);c.add(y,p);let m=new R(new xe(.3,.34,.86,8),f);m.position.y=1.21,m.castShadow=!0,c.add(m);let M=_=>{let S=new ke;S.position.set(_,1.54,0);let P=new R(new xe(.09,.08,.68,6),f);return P.position.y=-.33,P.castShadow=!0,S.add(P),S},E=M(-.38),x=M(.38);if(c.add(E,x),r){let _=new ke;_.position.set(.06,-.72,.08);let S=new R(new xe(.22,.16,.28,8),new U({color:13209419})),P=new R(new dn(.17,0),new U({color:5672268}));P.position.y=.16,_.add(S,P),x.add(_)}if(a){let _=new R(new se(.36,.42,.18),new U({color:6124114}));_.position.set(0,1.22,-.34),c.add(_)}let b=new R(new ot(.3,10,10),h);b.position.y=1.92,b.castShadow=!0;let w=new R(new ot(.315,10,7,0,Math.PI*2,0,Math.PI*.56),d);if(w.position.y=1.96,c.add(b,w),n){let _=new R(new ot(.12,7,7),d);_.position.set(0,1.9,-.3),c.add(_)}return l.userData={root:c,legL:y,legR:p,armL:E,armR:x},l.scale.setScalar(o*1.08),l}function Au(i="admin"){let e=bs[i]||bs.admin,t=new ke,n=new ke;t.add(n);let s=new U({color:16044974}),r=new U({color:e.jacket}),a=new U({color:16447471}),o=new U({color:e.pants}),l=new U({color:15920870}),c=new U({color:2235674}),h=new U({color:e.hat}),f=new U({color:e.hatBand}),u=new U({color:9394996}),d=new R(new po(.68,.92,24),new Ut({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:$t,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.14,t.add(d);let g=O=>{let J=new ke;J.position.set(O,.8,0);let B=new R(new xe(.125,.105,.72,8),o);B.position.y=-.36,B.castShadow=!0;let ee=new R(new se(.22,.14,.34),l);return ee.position.set(0,-.73,.06),ee.castShadow=!0,J.add(B,ee),J},y=g(-.155),p=g(.155);n.add(y,p);let m=new R(new xe(.32,.36,.88,9),r);m.position.y=1.24,m.castShadow=!0;let M=new R(new xe(.22,.25,.12,8),a);M.position.y=1.7;let E=new R(new se(.05,.78,.04),a);E.position.set(0,1.24,.34),n.add(m,M,E);let x=new R(new se(.16,.34,.34),u);x.position.set(-.37,.96,-.02),x.castShadow=!0;let b=new R(new se(.07,.96,.44),u);b.position.set(-.04,1.32,0),b.rotation.z=.56,n.add(x,b);let w=O=>{let J=new ke;J.position.set(O,1.56,0);let B=new R(new xe(.095,.082,.6,7),r);B.position.y=-.3,B.castShadow=!0;let ee=new R(new ot(.09,7,7),s);return ee.position.y=-.63,J.add(B,ee),J},_=w(-.4),S=w(.4);n.add(_,S);let P=new ke;P.position.set(0,1.96,0);let A=new R(new ot(.31,12,12),s);A.castShadow=!0;let D=new R(new ot(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);D.position.y=.03;let H=new R(new xe(.52,.54,.06,14),h);H.position.y=.22,H.castShadow=!0;let Y=new R(new xe(.28,.33,.24,12),h);Y.position.y=.35,Y.castShadow=!0;let I=new R(new xe(.335,.338,.07,12),f);return I.position.y=.27,P.add(A,D,H,Y,I),n.add(P),t.userData={root:n,legL:y,legR:p,armL:_,armR:S,headGroup:P,ring:d},t.scale.setScalar(1.28),t}function jp(i,e,t){let n=new ke,{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let o=new R(new xe(.28,.42,3.8,7),new U({color:8086347}));o.position.y=1.9,o.castShadow=!0;let l=new U({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new R(new en(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new R(new en(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(o,c,h)}else if(a==="ugc_lawn"){let o=new R(new se(8.4,.24,5.6),new U({color:12958632}));o.position.y=.12,o.receiveShadow=!0;let l=new U({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new R(new se(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(o,c);let h=new U({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([f,u])=>{let d=new R(new dn(.62,0),h);d.position.set(f,.56,u),d.castShadow=!0,n.add(d)})}else if(a==="ugc_trashbin"){let o=new R(new se(1.4,.22,.8),new U({color:12038048}));o.position.y=.11;let l=new U({color:3043158}),c=new R(new se(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new R(new se(.54,1.12,.52),new U({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let f=new R(new se(1.36,.14,.66),new U({color:4674650}));f.position.y=1.56,f.castShadow=!0,[-.58,.58].forEach(u=>{let d=new R(new se(.08,1.4,.08),new U({color:3818311}));d.position.set(u,.88,0),n.add(d)}),n.add(o,c,h,f)}else if(a==="ugc_bench"){let o=new U({color:10771e3}),l=new U({color:3028283}),c=new R(new se(2.8,.14,.72),o);c.position.set(0,.68,.04),c.castShadow=!0;let h=new R(new se(2.8,.56,.12),o);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(f=>{let u=new R(new se(.12,.68,.12),l);u.position.set(f,.34,.28);let d=new R(new se(.12,1.16,.12),l);d.position.set(f,.58,-.26),n.add(u,d)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let o=new R(new xe(1.9,2,.56,10),new U({color:11030331}));o.position.y=.28,o.castShadow=!0;let l=new R(new xe(1.64,1.64,.14,10),new U({color:6048314}));l.position.y=.52;let c=new U({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new R(new ot(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(o,l,h);let f=[15227471,16041038,15237032,16751426];for(let u=0;u<8;u++){let d=u/8*Math.PI*2,g=u%2===0?.92:.45,y=new R(new ot(.22,6,6),new U({color:f[u%f.length]}));y.position.set(Math.cos(d)*g,.98+u%2*.22,Math.sin(d)*g),n.add(y)}}else if(a==="ugc_stonetable"){let o=new U({color:14209733}),l=new U({color:12169892}),c=new R(new xe(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new R(new xe(1.18,1.18,.18,14),o);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let f=0;f<4;f++){let u=f/4*Math.PI*2+Math.PI/4,d=new R(new xe(.36,.34,.56,10),o);d.position.set(Math.cos(u)*1.62,.28,Math.sin(u)*1.62),d.castShadow=!0,n.add(d)}}else if(a==="ugc_lamp"){let o=new U({color:4542550}),l=new R(new xe(.08,.13,6.2,8),o);l.position.y=3.1,l.castShadow=!0;let c=new R(new se(1.2,.09,.09),o);c.position.set(.55,6.05,0);let h=new U({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let f=new R(new ot(.26,8,8),h);f.position.set(1.08,5.88,0);let u=new R(new en(2.6,5.8,12,1,!0),new Ut({color:16769689,transparent:!0,opacity:.16,side:$t,depthWrite:!1}));u.position.set(1.08,2.95,0),u.visible=!1,t&&t.lampCones&&t.lampCones.push(u),n.add(l,c,f,u)}else if(a==="ugc_bike"){let o=new U({color:1974822}),l=new U({color:13620956}),c=y=>{let p=new ke;p.position.set(0,.44,y);let m=new R(new Mn(.4,.055,6,14),o);m.rotation.y=Math.PI/2;let M=new R(new Mn(.32,.02,5,12),l);return M.rotation.y=Math.PI/2,p.add(m,M),p};n.add(c(.76),c(-.76));let h=new R(new xe(.032,.032,1.18,6),o);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let f=new R(new xe(.03,.03,.84,6),o);f.position.set(0,.72,-.32);let u=new R(new se(.24,.09,.34),new U({color:6044452}));u.position.set(0,1.15,-.34);let d=new R(new xe(.03,.03,.96,6),l);d.position.set(0,.84,.62),d.rotation.x=-.22;let g=new R(new xe(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,f,u,d,g),n.scale.setScalar(1.22)}return n}function Qp(i,e){let t=new ke,{x:n,z:s}=Ge(i.u,i.v,e),r=Math.max(0,Number(i.y)||4);t.position.set(n,r,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new R(new xe(.09,.11,2.2,6),new U({color:13191477}));a.position.y=1.1;let o=new R(new ot(.26,10,10),new U({color:16041038}));return o.position.y=2.25,t.add(a,o),t}var bM,wM,SM,TM,RM,bs,Cu=Gi(()=>{Go();Su();bM=new ps({color:3551274,transparent:!0,opacity:.34}),wM=new U({color:11955284}),SM=new U({color:13616822}),TM=new U({color:3826768}),RM=new U({color:14274750});bs={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}}});function br(i){return AM.get(i)||Iu[0]}function ws(i){return CM.get(i)||Lu[0]}function mi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pc(){try{let i=localStorage.getItem(Pu),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function em(i,e){if(!i||!e)return;let t=pc();t[i]=e;try{localStorage.setItem(Pu,JSON.stringify(t))}catch{}}function PM(i){let e=pc();delete e[i];try{localStorage.setItem(Pu,JSON.stringify(e))}catch{}}function tm(i){return pc()[i]||""}function nm({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let r=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),o=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),f=document.getElementById("ugcAvatarGrid"),u=document.getElementById("ugcHomeName"),d=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),M=document.getElementById("ugcPropAuthor"),E=document.getElementById("ugcPropNote"),x=document.getElementById("ugcPropRot"),b=document.getElementById("ugcPropPickTip"),w=document.getElementById("ugcPropEditRow"),_=document.getElementById("btnSavePropEdit"),S=document.getElementById("btnCancelPropEdit"),P=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),D=document.getElementById("ugcMyList"),H=document.getElementById("ugcDetailCard"),Y=document.getElementById("closeUgcDetailBtn"),I=document.getElementById("ugcDetailAvatar"),O=document.getElementById("ugcDetailTitle"),J=document.getElementById("ugcDetailSub"),B=document.getElementById("ugcDetailBody"),ee=document.getElementById("ugcDetailMeta"),F=document.getElementById("ugcDetailActions"),X=document.getElementById("btnUgcDetailEdit"),$=document.getElementById("btnUgcDetailDelete"),Q="home",ue="boy",q="ugc_poplar",de=null,ge=null,_e=null,Ee=null,He=null,Ye=!1,Be=!1,we={homes:[],props:[],roamers:[]};function Ce(L="",T={}){let v={...T},N=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(N&&(v.Authorization=`Bearer ${N}`),L){let G=tm(L);G&&(v["X-Owner-Token"]=G)}return v}function ce(L){return!!(tm(L)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function ve(){f&&(f.innerHTML=Iu.map(L=>`
      <button type="button" class="avatar-chip ${L.key===ue?"active":""}" data-avatar="${L.key}" title="${L.label}">
        <span class="av-ico" style="background:${L.bg}">${L.emoji}</span>
        <span class="av-lbl">${L.label}</span>
      </button>
    `).join(""))}function re(){m&&(m.innerHTML=Lu.map(L=>`
      <button type="button" class="ugc-prop-chip ${L.type===q?"active":""}" data-proptype="${L.type}" title="${L.desc}">
        <span class="up-ico">${L.icon}</span>
        <span class="up-lbl">${L.label}</span>
      </button>
    `).join(""))}function Re(){if(!P||!D)return;let L=pc(),T=(we.homes||[]).filter(k=>!k.hidden&&L[k.id]),v=(we.props||[]).filter(k=>!k.hidden&&L[k.id]),N=T.length+v.length;if(N===0){P.style.display="none";return}P.style.display="block",A&&(A.textContent=`${N} 项`);let G=[];T.forEach(k=>{let ie=br(k.avatar),fe=k.address?`${k.name} · ${k.address}`:k.name;G.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${ie.bg}">${ie.emoji}</span>
            <span class="ugc-my-name" title="${mi(fe)}">${mi(fe)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${k.u},${k.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${mi(k.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${mi(k.id)}">删除</button>
          </div>
        </div>
      `)}),v.forEach(k=>{let ie=ws(k.propType),fe=k.note?`${ie.label}（${k.note}）`:ie.label;G.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${ie.icon}</span>
            <span class="ugc-my-name" title="${mi(fe)}">${mi(fe)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${k.u},${k.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${mi(k.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${mi(k.id)}">删除</button>
          </div>
        </div>
      `)}),D.innerHTML=G.join("")}function Se(){_e=null,Ee=null,de=null,ge=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),w&&(w.style.display="none"),Ne()}function Xe(L){Q=L,o.forEach(T=>T.classList.toggle("active",T.dataset.ugcTab===L)),l&&(l.style.display=L==="home"?"block":"none"),c&&(c.style.display=L==="prop"?"block":"none"),Ne()}function Ne(){if(h)if(_e){let L=de&&de.buildingName?`（${de.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${L}：可改头像/文字，也可双击地图换位置，改完点「保存修改」`}else if(de){let L=de.buildingName?`（${de.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${L}，填写下方信息后点「挂上我家门牌」（也可重新双击地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里双击你家所在的房子或院子位置";if(b){let L=ws(q);Ee?b.textContent=`✏️ 正在修改「${L.icon} ${L.label}」：可换物件样式/改角度/改备注，双击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:b.textContent=`👆 当前已选「${L.icon} ${L.label}」，双击 3D 大院里的任意地面即可种下/摆放！`}}async function et(L=!0){try{let T=await fetch("/api/ugc",{headers:Ce(),cache:"no-store"}),v=await T.json();if(!T.ok||!v.ok)throw new Error(v.error||"加载失败");return we={homes:Array.isArray(v.homes)?v.homes:[],props:Array.isArray(v.props)?v.props:[],roamers:Array.isArray(v.roamers)?v.roamers:[]},Re(),e&&e(we),we}catch(T){return!L&&i&&i(`加载玩家标注失败：${T.message}`),we}}function Je(L){L&&(j(),n&&!Ye&&n(),Ee=null,w&&(w.style.display="none"),_e=L.id,ue=L.avatar||"boy",de={u:L.u,v:L.v,y:L.y||4.2,buildingName:L.buildingName||""},u&&(u.value=L.name||""),d&&(d.value=L.address||""),g&&(g.value=L.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),ve(),Xe("home"),u&&u.focus())}function lt(L){L&&(j(),n&&!Ye&&n(),_e=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),Ee=L.id,q=L.propType||"ugc_poplar",ge={u:L.u,v:L.v},M&&(M.value=L.author||""),E&&(E.value=L.note||""),x&&(x.value=String(Math.round((L.rot||0)*180/Math.PI))),w&&(w.style.display="flex"),re(),Xe("prop"))}async function Z(){if(Be)return;if(!de){i("请先在 3D 大院画面里点一下你家所在的位置");return}let L=u.value.trim(),T=d.value.trim(),v=g.value.trim();if(!L){i("请填写你的称呼或家庭名称"),u.focus();return}Be=!0,y.disabled=!0,y.textContent=_e?"保存中…":"提交中…";try{let N={name:L,address:T,story:v,avatar:ue,u:de.u,v:de.v,y:de.y,buildingName:de.buildingName||""};if(_e){let G=await fetch(`/api/ugc/home/${encodeURIComponent(_e)}`,{method:"PUT",headers:Ce(_e,{"Content-Type":"application/json"}),body:JSON.stringify(N)}),k=await G.json();if(!G.ok||!k.ok)throw new Error(k.error||"修改失败");let ie=we.homes.findIndex(fe=>fe.id===_e);ie>=0&&(we.homes[ie]=k.item),u.value="",d.value="",g.value="",Se(),Re(),e&&e(we),i(`✅ 已更新「${k.item.name}」的家庭门牌！`)}else{let G=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)}),k=await G.json();if(!G.ok||!k.ok)throw new Error(k.error||"保存失败");k.editToken&&em(k.item.id,k.editToken),we.homes.unshift(k.item),de=null,u.value="",d.value="",g.value="",Ne(),Re(),e&&e(we),i(`🏡 已挂上「${k.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(N){i(`操作失败：${N.message}`)}finally{Be=!1,y.disabled=!1,y.textContent=_e?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function ht(){if(Be||!Ee)return;let L=ws(q),T=M?M.value.trim():"",v=E?E.value.trim():"",N=(Number(x?x.value:0)||0)*Math.PI/180;Be=!0,_&&(_.disabled=!0,_.textContent="保存中…");try{let G={propType:q,author:T||"热心老街坊",note:v,rot:N};ge&&(G.u=ge.u,G.v=ge.v);let k=await fetch(`/api/ugc/prop/${encodeURIComponent(Ee)}`,{method:"PUT",headers:Ce(Ee,{"Content-Type":"application/json"}),body:JSON.stringify(G)}),ie=await k.json();if(!k.ok||!ie.ok)throw new Error(ie.error||"修改失败");let fe=we.props.findIndex(oe=>oe.id===Ee);fe>=0&&(we.props[fe]=ie.item),Se(),Re(),e&&e(we),i(`✅ 已更新「${L.icon} ${L.label}」！`)}catch(G){i(`修改失败：${G.message}`)}finally{Be=!1,_&&(_.disabled=!1,_.textContent="💾 保存物件修改")}}async function te(L,T){if(Be)return!1;let v=ws(q),N=M?M.value.trim():"",G=E?E.value.trim():"",k=(Number(x?x.value:0)||0)*Math.PI/180;Be=!0;try{let ie=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:q,author:N||"热心老街坊",note:G,u:L,v:T,rot:k})}),fe=await ie.json();if(!ie.ok||!fe.ok)throw new Error(fe.error||"摆放失败");return fe.editToken&&em(fe.item.id,fe.editToken),we.props.unshift(fe.item),Re(),e&&e(we),i(`已添置「${v.icon} ${v.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(ie){return i(`添置失败：${ie.message}`),!1}finally{Be=!1}}async function Te(L,T){if(window.confirm("确认删除你添加的这一项吗？"))try{let v=await fetch(`/api/ugc/${L}/${encodeURIComponent(T)}`,{method:"DELETE",headers:Ce(T)}),N=await v.json();if(!v.ok||!N.ok)throw new Error(N.error||"删除失败");PM(T),L==="home"?(we.homes=we.homes.filter(G=>G.id!==T),_e===T&&Se()):(we.props=we.props.filter(G=>G.id!==T),Ee===T&&Se()),He&&He.item&&He.item.id===T&&j(),Re(),e&&e(we),i("已删除你添加的内容")}catch(v){i(`删除失败：${v.message}`)}}function ne(L){if(!H||!L)return;He={kind:"home",item:L};let T=br(L.avatar);I.textContent=T.emoji,I.style.background=T.bg,O.textContent=L.name,J.textContent=[L.address,L.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",B.innerHTML=L.story?mi(L.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',ee.textContent=L.updatedAt?`标注于 ${L.createdAt||""} · 更新于 ${L.updatedAt}`:`标注于 ${L.createdAt||"老厂记忆"}`,F&&(F.style.display=ce(L.id)?"flex":"none"),H.classList.add("open")}function V(L){if(!H||!L)return;He={kind:"prop",item:L};let T=ws(L.propType);I.textContent=T.icon,I.style.background="#e8f5ee",O.textContent=T.label,J.textContent=`由「${L.author||"热心老街坊"}」添置`,B.innerHTML=L.note?mi(L.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${T.desc}，让老厂大院更有烟火气。</span>`,ee.textContent=L.updatedAt?`添置于 ${L.createdAt||""} · 更新于 ${L.updatedAt}`:`添置于 ${L.createdAt||"老厂记忆"}`,F&&(F.style.display=ce(L.id)?"flex":"none"),H.classList.add("open")}function j(){He=null,H&&H.classList.remove("open")}return o.forEach(L=>{L.onclick=()=>Xe(L.dataset.ugcTab)}),f&&f.addEventListener("click",L=>{let T=L.target.closest("[data-avatar]");T&&(ue=T.getAttribute("data-avatar"),ve())}),m&&m.addEventListener("click",L=>{let T=L.target.closest("[data-proptype]");T&&(q=T.getAttribute("data-proptype"),re(),Ne())}),y&&(y.onclick=Z),p&&(p.onclick=()=>{u.value="",d.value="",g.value="",Se()}),_&&(_.onclick=ht),S&&(S.onclick=()=>Se()),a&&(a.onclick=()=>{t&&t()}),Y&&(Y.onclick=j),X&&(X.onclick=()=>{He&&(He.kind==="home"?Je(He.item):lt(He.item))}),$&&($.onclick=()=>{He&&Te(He.kind,He.item.id)}),D&&D.addEventListener("click",L=>{let T=L.target.closest("[data-my-loc]");if(T&&s){let[G,k]=T.getAttribute("data-my-loc").split(",").map(Number);s(G,k);return}let v=L.target.closest("[data-my-edit]");if(v){let[G,k]=v.getAttribute("data-my-edit").split(":"),fe=(G==="home"?we.homes:we.props).find(oe=>oe.id===k);fe&&(G==="home"?Je(fe):lt(fe));return}let N=L.target.closest("[data-my-del]");if(N){let[G,k]=N.getAttribute("data-my-del").split(":");Te(G,k)}}),ve(),re(),Xe("home"),{show(L){Ye=!!L,r&&r.classList.toggle("open",Ye),Ye?Re():Se(),Ne()},isOpen:()=>Ye,getActiveTab:()=>Q,getState:()=>we,reload:et,openHomeDetail:ne,openPropDetail:V,closeDetail:j,handleMapPick({u:L,v:T,y:v,buildingName:N}){return Ye?Q==="home"?(de={u:L,v:T,y:v||4.2,buildingName:N||""},Ne(),i(_e?"已更新门牌新位置，点击「保存我家修改」生效":N?`已选中「${N}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),u&&u.focus(),!0):Q==="prop"?Ee?(ge={u:L,v:T},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(te(L,T),!0):!1:!1}}}var Pu,Iu,Lu,AM,CM,Du=Gi(()=>{Pu="hhht_my_ugc_tokens_v1",Iu=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Lu=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],AM=new Map(Iu.map(i=>[i.key,i])),CM=new Map(Lu.map(i=>[i.type,i]))});function bt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function gc(i){return bt(i).replace(/\r?\n/g,"<br>")}function im({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:r,onRenameBuildingPin:a,onAdminAuthChanged:o}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),f=document.getElementById("guestbookOverlay"),u=document.getElementById("closeGuestbookBtn"),d=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),M=document.getElementById("btnAdminLoginSubmit"),E=document.getElementById("btnAdminLoginCancel"),x=document.getElementById("gbAdminTabs"),b=document.querySelectorAll(".gb-admin-tab"),w=document.getElementById("gbMessagesView"),_=document.getElementById("gbAdminHomesView"),S=document.getElementById("gbAdminPropsView"),P=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),D=document.getElementById("gbAdminHomesList"),H=document.getElementById("gbAdminPropsList"),Y=document.getElementById("gbAdminRoamersList"),I=document.getElementById("gbAdminPinsList"),O=document.getElementById("gbAdminPinSearch"),J=document.getElementById("gbForm"),B=document.getElementById("gbName"),ee=document.getElementById("gbContent"),F=document.getElementById("gbSubmitBtn"),X=document.getElementById("gbList"),$=document.getElementById("gbListCount"),Q=sessionStorage.getItem(mc)||"",ue=!1,q="messages",de=null,ge=[],_e={homes:[],props:[],roamers:[]},Ee=null,He=!1;function Ye(V={}){let j={...V};return Q&&(j.Authorization=`Bearer ${Q}`),j}function Be(V){q=V,b.forEach(j=>j.classList.toggle("active",j.dataset.adminTab===V)),w&&(w.style.display=V==="messages"?"flex":"none"),_&&(_.style.display=V==="homes"?"flex":"none"),A&&(A.style.display=V==="pins"?"flex":"none"),S&&(S.style.display=V==="props"?"flex":"none"),P&&(P.style.display=V==="roamers"?"flex":"none"),V==="pins"&&re()}function we(){d&&(d.style.display=ue?"none":"inline-flex"),g&&(g.style.display=ue?"inline-flex":"none"),ue&&p&&(p.style.display="none"),x&&(x.style.display=ue?"flex":"none"),c&&(c.classList.toggle("is-admin",ue),c.innerHTML=ue?"🛡️<span>管理</span>":"🔑<span>管理</span>",c.title=ue?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),ue||Be("messages"),o&&o(ue)}function Ce(){let V=ge.filter(k=>!k.hidden).length;if(h&&(h.textContent=V>99?"99+":String(V),h.style.display=V>0?"inline-flex":"none"),$){let k=ge.filter(ie=>ie.hidden).length;$.textContent=ue&&k>0?`共 ${ge.length} 条（含 ${k} 条已屏蔽）`:`共 ${ge.length} 条留言`}let j=document.querySelector('[data-admin-tab="messages"]'),L=document.querySelector('[data-admin-tab="homes"]'),T=document.querySelector('[data-admin-tab="pins"]'),v=document.querySelector('[data-admin-tab="props"]'),N=document.querySelector('[data-admin-tab="roamers"]'),G=n?n().filter(k=>k.visible).length:0;j&&(j.textContent=`💬 留言 (${ge.length})`),L&&(L.textContent=`🏡 家庭标签 (${_e.homes.length})`),T&&(T.textContent=`🏷️ 建筑标签 (${G})`),v&&(v.textContent=`🌱 玩家物件 (${_e.props.length})`),N&&(N.textContent=`🚶 溜达小人 (${_e.roamers.length})`)}function ce(){if(Ce(),!!X){if(ge.length===0){X.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}X.innerHTML=ge.map(V=>{let j=ue&&V.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",L=ue?`
          <button type="button" class="gb-hide-btn ${V.hidden?"is-restore":""}" data-hide-msg="${bt(V.id)}">
            ${V.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${bt(V.id)}">删除</button>
        `:"",T="";V.adminReply?T=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${bt(V.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${gc(V.adminReply)}</div>
          </div>
        `:ue||(T='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let v="";return ue&&(Ee===V.id?v=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${bt(V.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${bt(V.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${bt(V.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:v=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${bt(V.id)}">
                ${V.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${V.hidden?"is-hidden":""}" data-id="${bt(V.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${bt((V.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${bt(V.name)}</strong>
              ${j}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${bt(V.createdAt||"")}</span>
              ${L}
            </div>
          </div>
          <div class="gb-item-content">${gc(V.content)}</div>
          ${T}
          ${v}
        </article>
      `}).join("")}}function ve(){Ce(),D&&(_e.homes.length?D.innerHTML=_e.homes.map(V=>{let j=br(V.avatar),L=V.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${V.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${j.bg}">${j.emoji}</span>
                  <strong class="gb-author-name">${bt(V.name)}</strong>
                  ${V.address?`<span class="gb-contact-chip">${bt(V.address)}</span>`:""}
                  ${L}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(V.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${V.u}" data-locate-v="${V.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${V.hidden?"is-restore":""}" data-ugc-hide="home:${bt(V.id)}">${V.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${bt(V.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${V.story?gc(V.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):D.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),H&&(_e.props.length?H.innerHTML=_e.props.map(V=>{let j=ws(V.propType),L=V.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${V.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${j.icon}</span>
                  <strong class="gb-author-name">${j.label}</strong>
                  <span class="gb-contact-chip">by ${bt(V.author||"热心老街坊")}</span>
                  ${L}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(V.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${V.u}" data-locate-v="${V.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${V.hidden?"is-restore":""}" data-ugc-hide="prop:${bt(V.id)}">${V.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${bt(V.id)}">删除</button>
                </div>
              </div>
              ${V.note?`<div class="gb-item-content">${gc(V.note)}</div>`:""}
            </article>
          `}).join(""):H.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),Y&&(_e.roamers.length?Y.innerHTML=_e.roamers.map(V=>{let j=bs[V.style]||bs.blue,L=V.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${V.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${j.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${bt(V.name)}</strong>
                  <span class="gb-contact-chip">${bt(j.label)}</span>
                  ${L}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${bt(V.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${V.hidden?"is-restore":""}" data-ugc-hide="roamer:${bt(V.id)}">${V.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${bt(V.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):Y.innerHTML='<div class="gb-empty">目前仅有常驻「小强」在院里溜达，还没有其他老街坊派出小人。</div>'),re()}function re(){if(!I||!n)return;let V=(O?O.value:"").trim().toLowerCase(),j=n(),L=V?j.filter(T=>(T.label||"").toLowerCase().includes(V)||(T.name||"").toLowerCase().includes(V)||(T.zone||"").toLowerCase().includes(V)):j;if(!L.length){I.innerHTML=`<div class="gb-empty">${V?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}I.innerHTML=L.map(T=>{let v=T.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
        <article class="gb-item ${T.visible?"":"is-hidden"}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${T.visible?"#fdebe7":"#e6dfd1"};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${bt(T.label||T.name)}</strong>
              ${T.zone?`<span class="gb-contact-chip">${bt(T.zone)}</span>`:""}
              ${v}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${T.u}" data-locate-v="${T.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${bt(T.id)}" data-pin-cur="${bt(T.label||T.name)}">改名</button>
              ${T.visible?`<button type="button" class="gb-del-btn" data-pin-del="${bt(T.id)}">删除标签</button>`:`<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${bt(T.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function Re(V=!1){try{let[j,L]=await Promise.all([fetch("/api/guestbook",{headers:Ye(),cache:"no-store"}),fetch("/api/ugc",{headers:Ye(),cache:"no-store"})]),T=await j.json();if(!j.ok||!T.ok)throw new Error(T.error||"加载失败");if(ue=!!T.isAdmin,!ue&&Q&&(Q="",sessionStorage.removeItem(mc)),ge=Array.isArray(T.messages)?T.messages:[],L.ok){let v=await L.json();v&&v.ok&&(_e={homes:Array.isArray(v.homes)?v.homes:[],props:Array.isArray(v.props)?v.props:[],roamers:Array.isArray(v.roamers)?v.roamers:[]})}we(),ce(),ue&&ve()}catch(j){!V&&i&&i(`留言板加载失败：${j.message}`)}}async function Se(V){if(V.preventDefault(),He)return;let j=B.value.trim(),L=ee.value.trim();if(!j){i("请填写你的名字或称呼"),B.focus();return}if(L.length<2){i("请至少写 2 个字"),ee.focus();return}He=!0,F.disabled=!0,F.textContent="提交中…";try{let T=await fetch("/api/guestbook",{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({name:j,content:L})}),v=await T.json();if(!T.ok||!v.ok)throw new Error(v.error||"提交失败");ge.unshift(v.message),B.value="",ee.value="",ce(),i("留言成功！管理员看到后会为您回复")}catch(T){i(`提交失败：${T.message}`)}finally{He=!1,F.disabled=!1,F.textContent="📮 发留言"}}async function Xe(){let V=m.value.trim();if(!V){i("请输入管理员口令"),m.focus();return}M.disabled=!0;try{let j=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:V})}),L=await j.json();if(!j.ok||!L.ok)throw new Error(L.error||"口令错误");Q=L.token,sessionStorage.setItem(mc,Q),m.value="",await Re(!0),e&&e(),de?(Be(de),de=null):Be("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(j){i(j.message||"口令验证失败"),m.select()}finally{M.disabled=!1}}async function Ne(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:Ye()})}catch{}Q="",ue=!1,Ee=null,sessionStorage.removeItem(mc),await Re(!0),e&&e(),i("已退出管理员模式")}async function et(V,j){let L=String(j||"").trim();if(!L){i("请输入回复内容");return}try{let T=await fetch(`/api/guestbook/${encodeURIComponent(V)}/reply`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({reply:L})}),v=await T.json();if(!T.ok||!v.ok)throw new Error(v.error||"回复失败");let N=ge.findIndex(G=>G.id===V);N>=0&&(ge[N]=v.message),Ee=null,ce(),i("管理员回复已发布")}catch(T){i(`回复失败：${T.message}`)}}async function Je(V){try{let j=await fetch(`/api/guestbook/${encodeURIComponent(V)}/hide`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({})}),L=await j.json();if(!j.ok||!L.ok)throw new Error(L.error||"操作失败");let T=ge.findIndex(v=>v.id===V);T>=0&&(ge[T]=L.message),ce(),i(L.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(j){i(`操作失败：${j.message}`)}}async function lt(V){if(window.confirm("确认彻底删除这条留言吗？"))try{let j=await fetch(`/api/guestbook/${encodeURIComponent(V)}`,{method:"DELETE",headers:Ye()}),L=await j.json();if(!j.ok||!L.ok)throw new Error(L.error||"删除失败");ge=ge.filter(T=>T.id!==V),ce(),i("已彻底删除该留言")}catch(j){i(`删除失败：${j.message}`)}}async function Z(V,j){try{let L=await fetch(`/api/ugc/${V}/${encodeURIComponent(j)}/hide`,{method:"POST",headers:Ye({"Content-Type":"application/json"}),body:JSON.stringify({})}),T=await L.json();if(!L.ok||!T.ok)throw new Error(T.error||"操作失败");let v=V==="home"?_e.homes:V==="prop"?_e.props:_e.roamers,N=v.findIndex(G=>G.id===j);N>=0&&(v[N]=T.item),ve(),e&&e(),i(T.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(L){i(`操作失败：${L.message}`)}}async function ht(V,j){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let L=await fetch(`/api/ugc/${V}/${encodeURIComponent(j)}`,{method:"DELETE",headers:Ye()}),T=await L.json();if(!L.ok||!T.ok)throw new Error(T.error||"删除失败");V==="home"?_e.homes=_e.homes.filter(v=>v.id!==j):V==="prop"?_e.props=_e.props.filter(v=>v.id!==j):_e.roamers=_e.roamers.filter(v=>v.id!==j),ve(),e&&e(),i("已彻底删除")}catch(L){i(`删除失败：${L.message}`)}}function te(V=null){f&&(f.classList.add("open"),Re(!1).then(()=>{ue&&V&&Be(V)}))}function Te(V="homes"){f&&(f.classList.add("open"),de=V,Re(!1).then(()=>{ue?(Be(V),de=null):p&&(p.style.display="flex",m&&m.focus())}))}function ne(){f&&(f.classList.remove("open"),Ee=null,de=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>te("messages")),c&&(c.onclick=()=>Te("homes")),O&&O.addEventListener("input",re),u&&(u.onclick=ne),f&&f.addEventListener("click",V=>{V.target===f&&ne()}),window.addEventListener("keydown",V=>{V.key==="Escape"&&f&&f.classList.contains("open")&&ne()}),J&&J.addEventListener("submit",Se),b.forEach(V=>{V.onclick=()=>Be(V.dataset.adminTab)}),d&&p&&(d.onclick=()=>{let V=p.style.display==="flex";p.style.display=V?"none":"flex",!V&&m&&m.focus()}),E&&p&&(E.onclick=()=>{p.style.display="none"}),M&&(M.onclick=Xe),m&&m.addEventListener("keydown",V=>{V.key==="Enter"&&(V.preventDefault(),Xe())}),y&&(y.onclick=Ne),X&&X.addEventListener("click",V=>{let j=V.target.closest("[data-open-reply]");if(j&&ue){Ee=j.getAttribute("data-open-reply"),ce();let N=X.querySelector(`[data-reply-input="${CSS.escape(Ee)}"]`);N&&N.focus();return}if(V.target.closest("[data-reply-cancel]")){Ee=null,ce();return}let L=V.target.closest("[data-reply-save]");if(L&&ue){let N=L.getAttribute("data-reply-save"),G=X.querySelector(`[data-reply-input="${CSS.escape(N)}"]`);et(N,G?G.value:"");return}let T=V.target.closest("[data-hide-msg]");if(T&&ue){Je(T.getAttribute("data-hide-msg"));return}let v=V.target.closest("[data-del-id]");v&&ue&&lt(v.getAttribute("data-del-id"))}),[D,H,Y,I].forEach(V=>{V&&V.addEventListener("click",async j=>{let L=j.target.closest("[data-locate-u]");if(L&&t){let ie=Number(L.getAttribute("data-locate-u")),fe=Number(L.getAttribute("data-locate-v"));ne(),t(ie,fe);return}let T=j.target.closest("[data-pin-del]");if(T&&ue&&s){let ie=T.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(ie)&&(Ce(),re());return}let v=j.target.closest("[data-pin-restore]");if(v&&ue&&r){let ie=v.getAttribute("data-pin-restore");await r(ie)&&(Ce(),re());return}let N=j.target.closest("[data-pin-rename]");if(N&&ue&&a){let ie=N.getAttribute("data-pin-rename"),fe=N.getAttribute("data-pin-cur")||"",oe=window.prompt("请输入新的建筑标签名称（1~20字）：",fe);if(oe===null)return;let he=oe.trim();if(!he||he.length>20){i("标签名称需为 1~20 字");return}await a(ie,he)&&(Ce(),re());return}let G=j.target.closest("[data-ugc-hide]");if(G&&ue){let[ie,fe]=G.getAttribute("data-ugc-hide").split(":");Z(ie,fe);return}let k=j.target.closest("[data-ugc-del]");if(k&&ue){let[ie,fe]=k.getAttribute("data-ugc-del").split(":");ht(ie,fe)}})}),Re(!0),{open:te,openAdminDesk:Te,close:ne,reload:()=>Re(!0),refreshPins:re}}var mc,sm=Gi(()=>{Du();Cu();mc="hhht_guestbook_admin_token"});function gi(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=IM[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function LM(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),f=Math.random()*2-1;l=l*.72+f*.28,o[c]=l*h*.65}}return r}function DM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let a=s.getChannelData(r),o=0,l=0,c=0,h=0,f=0,u=0,d=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,f=.55*f+p*.5329522,u=-.7616*u-p*.016898,a[y]=(o+l+c+h+f+u+d+p*.5362)*.06,d=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function rm({showToast:i}){let e=null,t=null,n=null,s=null,r=null,a=null,o=null,l=new Map,c=!1,h=[],f=null,u=null,d=null,g=null,y=null,p=!1,m=0,M=!0,E=!0,x=.58,b=.52,w="summer",_=null,S=0,P=0,A=0,D=0,H=document.getElementById("btnAudioToggle"),Y=document.getElementById("audioFabLabel"),I=document.getElementById("audioPanel"),O=document.getElementById("closeAudioPanelBtn"),J=document.getElementById("btnAudioPlayPause"),B=document.getElementById("btnAudioPrev"),ee=document.getElementById("btnAudioNext"),F=document.getElementById("audioTrackTitle"),X=document.getElementById("audioTrackSub"),$=document.getElementById("chkAudioMusic"),Q=document.getElementById("chkAudioLeaves"),ue=document.getElementById("rngAudioMusic"),q=document.getElementById("rngAudioLeaves");function de(){if(e)return e;let te=window.AudioContext||window.webkitAudioContext;if(!te)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new te,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),a=e.createConvolver(),a.buffer=LM(e,2.2,2.5);let Te=e.createGain();Te.gain.value=.34,a.connect(Te),Te.connect(t),n=e.createGain(),n.gain.value=M?x:0,n.connect(t),n.connect(a);let ne=e.createBiquadFilter();ne.type="peaking",ne.frequency.value=118,ne.Q.value=1.4,ne.gain.value=3.6;let V=e.createBiquadFilter();V.type="peaking",V.frequency.value=248,V.Q.value=1.6,V.gain.value=2.4;let j=e.createBiquadFilter();j.type="peaking",j.frequency.value=2850,j.Q.value=1.1,j.gain.value=1.8;let L=e.createBiquadFilter();return L.type="lowpass",L.frequency.value=6e3,L.Q.value=.7,s=ne,ne.connect(V),V.connect(j),j.connect(L),L.connect(n),r=e.createGain(),r.gain.value=E?b:0,r.connect(t),o=DM(e,7),e}function ge(te,Te,ne,V=.9,j=0){if(!e||!te||ne<=.04)return;let L=Te,T=L+ne,v=e.createGain(),N=Math.min(.095,ne*.22),G=Math.min(.18,ne*.28),k=.22*Math.max(.45,Math.min(1.2,V));v.gain.setValueAtTime(1e-4,L),v.gain.linearRampToValueAtTime(k,L+N),v.gain.setValueAtTime(k*.88,Math.max(L+N+.01,T-G)),v.gain.exponentialRampToValueAtTime(1e-4,T+.04);let ie=e.createBiquadFilter();ie.type="bandpass",ie.frequency.setValueAtTime(Math.min(2050,Math.max(760,te*(1.85+V*.18))),L),ie.Q.value=1.35;let fe=e.createBiquadFilter();fe.type="lowpass",fe.frequency.setValueAtTime(1950+V*550,L),fe.Q.value=.7,fe.connect(v),ie.connect(v),v.connect(n);let oe=e.createOscillator(),he=e.createOscillator(),Ae=e.createOscillator();oe.type="sawtooth",he.type="sawtooth",Ae.type="triangle";let W=j&&j>0?j:te*.994,ye=j&&j>0?Math.min(.085,ne*.22):.055;oe.frequency.setValueAtTime(W,L),oe.frequency.exponentialRampToValueAtTime(te,L+ye),he.frequency.setValueAtTime(W,L),he.frequency.exponentialRampToValueAtTime(te,L+ye),he.detune.setValueAtTime(7.8,L),Ae.frequency.setValueAtTime(W,L),Ae.frequency.exponentialRampToValueAtTime(te,L+ye);let me=e.createGain();me.gain.value=.34;let De=e.createGain();De.gain.value=.34;let Le=e.createGain();if(Le.gain.value=.56,oe.connect(me),me.connect(ie),me.connect(fe),he.connect(De),De.connect(ie),De.connect(fe),Ae.connect(Le),Le.connect(fe),ne>.55){let Ie=e.createOscillator(),We=e.createGain();Ie.frequency.value=5.1,We.gain.setValueAtTime(0,L),We.gain.linearRampToValueAtTime(3.2,L+.32),Ie.connect(We),We.connect(oe.detune),We.connect(he.detune),Ie.start(L),Ie.stop(T+.06)}if(o){let Ie=e.createBufferSource();Ie.buffer=o;let We=e.createBiquadFilter();We.type="bandpass",We.frequency.value=1450,We.Q.value=2;let rt=e.createGain();rt.gain.setValueAtTime(1e-4,L),rt.gain.linearRampToValueAtTime(.032,L+.04),rt.gain.exponentialRampToValueAtTime(1e-4,Math.min(T,L+.18)),Ie.connect(We),We.connect(rt),rt.connect(n),Ie.start(L,Math.random()*4,Math.min(.22,ne))}oe.start(L),he.start(L),Ae.start(L),oe.stop(T+.06),he.stop(T+.06),Ae.stop(T+.06)}function _e(te,Te,ne,V=.75){if(!e||!te)return;let j=Te,L=Math.max(1.2,ne*1.6),T=e.createOscillator(),v=e.createOscillator();T.type="sine",v.type="triangle",T.frequency.setValueAtTime(te,j),v.frequency.setValueAtTime(te*2,j);let N=e.createGain();N.gain.setValueAtTime(1e-4,j),N.gain.linearRampToValueAtTime(.16*V,j+.01),N.gain.exponentialRampToValueAtTime(1e-4,j+L);let G=e.createGain();G.gain.setValueAtTime(1e-4,j),G.gain.linearRampToValueAtTime(.045*V,j+.008),G.gain.exponentialRampToValueAtTime(1e-4,j+L*.45),T.connect(N),N.connect(n),v.connect(G),G.connect(n),T.start(j),v.start(j),T.stop(j+L+.05),v.stop(j+L*.5+.05)}function Ee(te,Te=.56){if(!e||!te)return null;let ne=`${Math.round(te*10)}_${Math.round(Te*10)}`;if(l.has(ne))return l.get(ne);let V=e.sampleRate,j=te<160?3.2:te<330?2.6:2.1,L=Math.floor(V*j),T=e.createBuffer(1,L,V),v=T.getChannelData(0),N=V/te,G=Math.max(16,Math.floor(N)),k=N-G,ie=new Float32Array(G+2),fe=0,oe=0,he=Math.max(2,Math.floor(G*.21)),Ae=new Float32Array(G);for(let be=0;be<G;be++){let Ke=Math.random()*2-1;fe=fe*(.62-Te*.22)+Ke*(.38+Te*.22),Ae[be]=fe}for(let be=0;be<G;be++){let Ke=Ae[be]-.65*Ae[(be+G-he)%G];ie[be]=Ke,oe+=Ke}let W=oe/G;for(let be=0;be<G;be++)ie[be]-=W;let ye=te<180?.9968:te<400?.9958:.9942,me=.42+Te*.16,De=0,Le=0,Ie=1e-4,We=Math.min(Math.floor(V*.0035),L);for(let be=0;be<L;be++){let Ke=ie[De],dt=ie[(De+1)%G],Oe=Ke*(1-k)+dt*k,wt=ye*(me*Oe+(1-me)*Le);Le=Oe,ie[De]=wt,De=(De+1)%G;let qt=1;be<We?qt=be/We:be>L-1800&&(qt=Math.max(0,(L-be)/1800));let qn=Oe*qt;v[be]=qn;let Hr=Math.abs(qn);Hr>Ie&&(Ie=Hr)}let rt=.86/Ie;for(let be=0;be<L;be++)v[be]*=rt;return l.set(ne,T),T}function He(te,Te,ne,V=.14,j=1850,L=-.22){if(!e||!te)return;let T=Math.max(.2,Math.min(.9,(j-1e3)/1600)),v=Ee(te,T);if(!v)return;let N=Te,G=e.createBufferSource();G.buffer=v;let k=e.createGain(),ie=Math.min(v.duration,Math.max(.45,ne));k.gain.setValueAtTime(V,N),k.gain.setValueAtTime(V*.92,N+ie*.72),k.gain.exponentialRampToValueAtTime(1e-4,N+ie+.14),G.connect(k);let fe=s||n;if(e.createStereoPanner){let oe=e.createStereoPanner();oe.pan.value=L,k.connect(oe),oe.connect(fe)}else k.connect(fe);G.start(N),G.stop(N+ie+.18)}function Ye(te,Te,ne){if(!e||!te||!te.length)return;let V=ne/6;[{off:0,dir:"down",vol:.115,bright:2050},{off:2,dir:"up",vol:.056,bright:2250},{off:3,dir:"down",vol:.092,bright:1950},{off:4,dir:"down",vol:.06,bright:1850},{off:5,dir:"up",vol:.052,bright:2200}].forEach(L=>{let T=Te+L.off*V,v=L.dir==="down"?te:[...te].slice(1).reverse(),N=L.dir==="down"?.022:.016;v.forEach((G,k)=>{let ie=gi(G);ie&&He(ie,T+k*N,1.35,L.vol*(k===0?1.15:.88),L.bright,-.24)})})}function Be(te,Te,ne=!1){if(!e)return;let V=Te/6,j=(T,v)=>{let N=e.createOscillator();N.type="sine",N.frequency.setValueAtTime(98,T),N.frequency.exponentialRampToValueAtTime(45,T+.14);let G=e.createGain();G.gain.setValueAtTime(1e-4,T),G.gain.linearRampToValueAtTime(v,T+.008),G.gain.exponentialRampToValueAtTime(1e-4,T+.2),N.connect(G),G.connect(n),N.start(T),N.stop(T+.23)},L=(T,v)=>{if(!o)return;let N=e.createBufferSource();N.buffer=o;let G=e.createBiquadFilter();G.type="bandpass",G.frequency.value=1750,G.Q.value=1.4;let k=e.createGain();k.gain.setValueAtTime(1e-4,T),k.gain.linearRampToValueAtTime(v,T+.006),k.gain.exponentialRampToValueAtTime(1e-4,T+.09),N.connect(G),G.connect(k),k.connect(n),N.start(T,Math.random()*4,.12)};j(te,ne?.15:.1),L(te+V*3,ne?.068:.042),ne&&(j(te+V*2,.065),j(te+V*5,.072))}function we(te,Te,ne,V=.17){let j=gi(te);if(!e||!j)return;let L=j>150?j*.5:j,T=Te,v=e.createOscillator();v.type="triangle",v.frequency.setValueAtTime(L,T);let N=e.createOscillator();N.type="sine",N.frequency.setValueAtTime(L,T);let G=e.createBiquadFilter();G.type="lowpass",G.frequency.setValueAtTime(340,T),G.frequency.exponentialRampToValueAtTime(160,T+ne);let k=e.createGain();k.gain.setValueAtTime(1e-4,T),k.gain.linearRampToValueAtTime(V,T+.028),k.gain.setValueAtTime(V*.72,T+ne*.55),k.gain.exponentialRampToValueAtTime(1e-4,T+ne),v.connect(G),N.connect(G),G.connect(k),k.connect(n),v.start(T),N.start(T),v.stop(T+ne+.05),N.stop(T+ne+.05)}function Ce(te,Te,ne,V=.038){if(!e||!te||!te.length)return;let j=te.slice(1,4),L=Te,T=Math.min(.75,ne*.32),v=Math.min(.95,ne*.36),N=e.createBiquadFilter();N.type="lowpass",N.frequency.setValueAtTime(1050,L);let G=e.createGain();G.gain.setValueAtTime(1e-4,L),G.gain.linearRampToValueAtTime(V,L+T),G.gain.setValueAtTime(V*.88,Math.max(L+T+.05,L+ne-v)),G.gain.exponentialRampToValueAtTime(1e-4,L+ne+.25),N.connect(G),G.connect(n),j.forEach((k,ie)=>{let fe=gi(k);if(!fe)return;let oe=e.createOscillator(),he=e.createOscillator();oe.type="sawtooth",he.type="triangle",oe.frequency.setValueAtTime(fe,L),he.frequency.setValueAtTime(fe,L),oe.detune.setValueAtTime(ie%2===0?-4.5:4.5,L),he.detune.setValueAtTime(ie%2===0?3.5:-3.5,L);let Ae=e.createGain();Ae.gain.value=.36,oe.connect(Ae),he.connect(Ae),Ae.connect(N),oe.start(L),he.start(L),oe.stop(L+ne+.3),he.stop(L+ne+.3)})}function ce(te,Te,ne="light"){if(!e)return;let V=Te/4,j=(v,N)=>{let G=e.createOscillator();G.type="sine",G.frequency.setValueAtTime(102,v),G.frequency.exponentialRampToValueAtTime(46,v+.13);let k=e.createGain();k.gain.setValueAtTime(1e-4,v),k.gain.linearRampToValueAtTime(N,v+.008),k.gain.exponentialRampToValueAtTime(1e-4,v+.19),G.connect(k),k.connect(n),G.start(v),G.stop(v+.22)},L=(v,N)=>{if(!o)return;let G=e.createBufferSource();G.buffer=o;let k=e.createBiquadFilter();k.type="bandpass",k.frequency.value=1850,k.Q.value=1.6;let ie=e.createGain();if(ie.gain.setValueAtTime(1e-4,v),ie.gain.linearRampToValueAtTime(N,v+.004),ie.gain.exponentialRampToValueAtTime(1e-4,v+.085),G.connect(k),k.connect(ie),e.createStereoPanner){let fe=e.createStereoPanner();fe.pan.value=.16,ie.connect(fe),fe.connect(n)}else ie.connect(n);G.start(v,Math.random()*4,.12)},T=(v,N)=>{if(!o)return;let G=e.createBufferSource();G.buffer=o;let k=e.createBiquadFilter();k.type="highpass",k.frequency.value=5200;let ie=e.createGain();ie.gain.setValueAtTime(1e-4,v),ie.gain.linearRampToValueAtTime(N,v+.012),ie.gain.exponentialRampToValueAtTime(1e-4,v+.065),G.connect(k),k.connect(ie),ie.connect(n),G.start(v,Math.random()*4,.08)};if(ne==="light")j(te,.11),L(te+V*1,.045),j(te+V*2.5,.08),L(te+V*3,.05);else{j(te,.16),L(te+V*1,.072),j(te+V*2.5,.13),L(te+V*3,.078);for(let v=0;v<8;v++)T(te+V*(v*.5),v%2===0?.022:.014)}}function ve(te,Te,ne){if(!e||!te||!te.length)return;let V=ne/4;[{off:0,dir:"down",vol:.088,bright:2100},{off:1,dir:"down",vol:.068,bright:1850},{off:1.5,dir:"up",vol:.052,bright:2300},{off:2.5,dir:"up",vol:.058,bright:2250},{off:3,dir:"down",vol:.076,bright:1950},{off:3.5,dir:"up",vol:.05,bright:2200}].forEach(L=>{let T=Te+L.off*V,v=L.dir==="down"?te:[...te].slice(1).reverse(),N=L.dir==="down"?.02:.015;v.forEach((G,k)=>{let ie=gi(G);ie&&He(ie,T+k*N,.85,L.vol*(k===0?1.12:.92),L.bright)})})}function re(te,Te,ne,V=""){if(!e||!te||!te.length)return;if(V==="folk68_soft"||V==="folk68_pick"||V==="folk68_groove"){let T=ne/6,v=te.length,N=[0,1,Math.min(2,v-1),Math.min(4,v-1),Math.min(3,v-1),Math.min(2,v-1)],G=[1.18,.72,.8,.94,.76,.7];N.forEach((k,ie)=>{let fe=gi(te[k]);if(!fe)return;let oe=ie%2===1?.005:0,he=ie===0?Math.min(ne*.96,2.7):1.75;He(fe,Te+ie*T+oe,he,.108*G[ie],1900,-.24)}),(V==="folk68_pick"||V==="folk68_groove")&&(we(te[0],Te,T*3.1,.14),we(te[0],Te+T*3,T*2.8,.095)),V==="folk68_groove"&&Be(Te,ne,!1);return}if(V==="folk68_strum"){let T=ne/6;Ye(te,Te,ne),we(te[0],Te,T*3.1,.17),we(te[0],Te+T*3,T*2.8,.13),Be(Te,ne,!0),Ce(te,Te,ne,.036);return}if(V==="intro"||V==="outro"||V==="bridge"){let T=V==="outro"?[0,1,2,Math.min(3,te.length-1),te.length-1]:[0,1,2,Math.min(3,te.length-1),2,1,Math.min(4,te.length-1),2],v=ne/T.length;T.forEach((N,G)=>{let k=gi(te[N]);k&&He(k,Te+G*v,1.85,G===0?.11:.072,1950)}),V==="bridge"&&(we(te[0],Te,ne*.96,.14),Ce(te,Te,ne,.042));return}if(V==="verse"||V==="verse_groove"){let T=te.length,v=[{off:0,idx:0,vol:.115},{off:.5,idx:Math.min(2,T-1),vol:.072},{off:1,idx:Math.min(3,T-1),vol:.082},{off:1.5,idx:Math.min(1,T-1),vol:.068},{off:2,idx:Math.min(4,T-1),vol:.085},{off:2.5,idx:Math.min(2,T-1),vol:.072},{off:3,idx:Math.min(1,T-1),vol:.076},{off:3.5,idx:Math.min(3,T-1),vol:.07}],N=ne/4;v.forEach(G=>{let k=gi(te[G.idx]);k&&He(k,Te+G.off*N,1.45,G.vol,1900)}),we(te[0],Te,N*2.4,.15),we(te[Math.min(1,T-1)],Te+N*2.5,N*1.45,.11),V==="verse_groove"&&ce(Te,ne,"light");return}if(V==="chorus"){let T=ne/4;ve(te,Te,ne),we(te[0],Te,T*2.4,.18),we(te[0],Te+T*2.5,T*1.45,.14),ce(Te,ne,"full"),Ce(te,Te,ne,.044);return}let j=Math.min(.45,ne/Math.max(3,te.length+1));(te.length>=3?[te[0],te[1],te[2],te[1]]:te).forEach((T,v)=>{let N=gi(T);if(!N)return;let G=Te+v*j;if(G>=Te+ne)return;let k=Math.min(ne-v*j+.45,1.75);He(N,G,k,v===0?.095:.064,1350)}),we(te[0],Te,ne*.88,.11)}function Re(){if(!e||c)return;c=!0,h=[],u=e.createGain(),u.gain.value=.42,y=e.createStereoPanner?e.createStereoPanner():null,y?(u.connect(y),y.connect(r)):u.connect(r);let te=e.createBufferSource();te.buffer=o,te.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let Te=e.createGain();Te.gain.value=.72,te.connect(d),d.connect(Te),Te.connect(u);let ne=e.createBufferSource();ne.buffer=o,ne.loop=!0,g=e.createBiquadFilter(),g.type="bandpass",g.frequency.value=820,g.Q.value=.85;let V=e.createGain();V.gain.value=.46,ne.connect(g),g.connect(V),V.connect(u);let j=e.createBufferSource();j.buffer=o,j.loop=!0;let L=e.createBiquadFilter();L.type="highpass",L.frequency.value=4400;let T=e.createGain();T.gain.value=.16,j.connect(L),L.connect(T),T.connect(u),te.start(0,.2),ne.start(0,2.4),j.start(0,4.1),h.push(te,ne,j);let v=()=>{if(!c||!e)return;let N=e.currentTime,G=.5+.24*Math.sin(N*.41)+.16*Math.sin(N*.19+1.4)+.1*Math.sin(N*.93+.7),k=Math.max(.16,Math.min(1,G)),ie=2650,fe=760,oe=1;w==="autumn"?(ie=3100,fe=880,oe=1.12):w==="winter"?(ie=1650,fe=520,oe=.78):w==="dusk"&&(ie=2350,fe=680,oe=.94),u&&u.gain.setTargetAtTime(k*.65*oe,N,.18),d&&d.frequency.setTargetAtTime(ie+k*950,N,.2),g&&g.frequency.setTargetAtTime(fe+k*320,N,.25),y&&y.pan.setTargetAtTime(Math.sin(N*.23)*.42,N,.3),f=requestAnimationFrame(v)};f=requestAnimationFrame(v)}function Se(){c=!1,f&&(cancelAnimationFrame(f),f=null),h.forEach(te=>{try{te.stop()}catch{}}),h=[]}function Xe(){if(!p||!e)return;let te=Fi[m],Te=60/te.bpm,ne=e.currentTime+.28;for(;P<ne;){let[V,j,L]=te.melody[S],T=j*Te;if(M&&V&&V!=="R"){let v=gi(V),N=L&&L.vel||.9;if(L&&L.inst==="guitar_lead")He(v,P,Math.max(1.25,T*1.45),.21*N,2280,.2);else if(L&&L.inst==="bell")_e(v,P,T,N);else{let G=L&&L.grace?gi(L.grace):0;ge(v,P,T*.94,N,G)}}if(P+=T,S++,S>=te.melody.length){te.seamlessLoop?(S=0,A=0,D=P):(m=(m+1)%Fi.length,S=0,A=0,P+=1.6,D=P,ht());break}}for(;D<ne;){let V=Fi[m],j=V.chords;if(!j||!j.length)break;let[L,T,v]=j[A%j.length],N=T*Te;M&&re(L,D,N,v||V.guitarStyle||""),D+=N,A++}}function Ne(){if(!e)return;let te=e.currentTime;n&&n.gain.setTargetAtTime(M?x:1e-4,te,.08),r&&r.gain.setTargetAtTime(E?b:1e-4,te,.12)}function et(){let te=de();if(!te)return;te.state==="suspended"&&te.resume(),p=!0,Ne(),Re(),S=0,A=0;let Te=te.currentTime+.08;P=Te,D=Te,clearInterval(_),_=setInterval(Xe,90),Xe(),ht()}function Je(){p=!1,clearInterval(_),_=null,Se(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!p&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),ht()}function lt(te){if(m=(m+te+Fi.length)%Fi.length,S=0,A=0,p&&e){let Te=e.currentTime+.06;P=Te,D=Te}else et();ht(),i&&i(`正在演奏：${Fi[m].title}`)}function Z(te){w=te||"summer"}function ht(){let te=Fi[m];H&&(H.classList.toggle("playing",p),H.title=p?`正在演奏：${te.title}`:"怀旧民谣吉他口琴与白杨树叶沙沙声"),Y&&(Y.textContent=p?"演奏":"音乐"),J&&(J.textContent=p?"⏸ 暂停":"▶ 播放"),F&&(F.textContent=te.title),X&&(X.textContent=te.subtitle),$&&($.checked=M),Q&&(Q.checked=E)}return H&&I&&(H.onclick=te=>{te.stopPropagation();let Te=!I.classList.contains("open");if(I.classList.toggle("open",Te),!p&&Te){et();let ne=Fi[m].title.split(" · ")[0];i&&i(`🎵 已开启《${ne}》民谣吉他口琴与白杨树叶沙沙声`)}}),O&&I&&(O.onclick=()=>I.classList.remove("open")),document.addEventListener("click",te=>{!I||!I.classList.contains("open")||I.contains(te.target)||H&&H.contains(te.target)||I.classList.remove("open")}),J&&(J.onclick=()=>{p?(Je(),i&&i("已暂停怀旧口琴与风声")):(et(),i&&i(`🎵 正在演奏：${Fi[m].title}`))}),B&&(B.onclick=()=>lt(-1)),ee&&(ee.onclick=()=>lt(1)),$&&($.onchange=te=>{M=te.target.checked,Ne()}),Q&&(Q.onchange=te=>{E=te.target.checked,Ne()}),ue&&(ue.value=String(Math.round(x*100)),ue.oninput=te=>{x=Number(te.target.value)/100,x>.01&&!M&&(M=!0,$&&($.checked=!0)),Ne()}),q&&(q.value=String(Math.round(b*100)),q.oninput=te=>{b=Number(te.target.value)/100,b>.01&&!E&&(E=!0,Q&&(Q.checked=!0)),Ne()}),ht(),{startPlayback:et,stopPlayback:Je,setSeason:Z,isPlaying:()=>p}}var IM,Fi,om=Gi(()=>{IM={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Fi=[{id:"poplar_folk_guitar",title:"白杨旧梦 · 原声民谣吉他",subtitle:"6/8拍双木吉他指弹与扫弦 · 无缝循环纯音乐",bpm:132,seamlessLoop:!0,melody:[["E4",2,{inst:"guitar_lead",vel:.78}],["G4",1,{inst:"guitar_lead",vel:.72}],["C5",2,{inst:"guitar_lead",vel:.85}],["B4",1,{inst:"guitar_lead",vel:.76}],["G4",3,{inst:"guitar_lead",vel:.8}],["D4",2,{inst:"guitar_lead",vel:.72}],["E4",1,{inst:"guitar_lead",vel:.74}],["A4",2,{inst:"guitar_lead",vel:.82}],["G4",1,{inst:"guitar_lead",vel:.75}],["E4",2,{inst:"guitar_lead",vel:.76}],["D4",1,{inst:"guitar_lead",vel:.7}],["C4",3,{inst:"guitar_lead",vel:.78}],["R",2],["G3",1,{inst:"guitar_lead",vel:.68}],["C4",2,{inst:"guitar_lead",vel:.82}],["E4",1,{inst:"guitar_lead",vel:.84}],["G4",2,{inst:"guitar_lead",vel:.9}],["E4",1,{inst:"guitar_lead",vel:.8}],["D4",3,{inst:"guitar_lead",vel:.82}],["G4",2,{inst:"guitar_lead",vel:.84}],["E4",1,{inst:"guitar_lead",vel:.78}],["E4",2,{inst:"guitar_lead",vel:.84}],["C4",1,{inst:"guitar_lead",vel:.78}],["A4",2,{inst:"guitar_lead",vel:.92}],["G4",1,{inst:"guitar_lead",vel:.84}],["E4",4,{inst:"guitar_lead",vel:.84}],["D4",1,{inst:"guitar_lead",vel:.74}],["E4",1,{inst:"guitar_lead",vel:.78}],["F4",2,{inst:"guitar_lead",vel:.86}],["A4",1,{inst:"guitar_lead",vel:.88}],["C5",2,{inst:"guitar_lead",vel:.94}],["A4",1,{inst:"guitar_lead",vel:.84}],["G4",3,{inst:"guitar_lead",vel:.86}],["E4",2,{inst:"guitar_lead",vel:.8}],["C4",1,{inst:"guitar_lead",vel:.76}],["D4",2,{inst:"guitar_lead",vel:.82}],["E4",1,{inst:"guitar_lead",vel:.84}],["F4",2,{inst:"guitar_lead",vel:.88}],["E4",1,{inst:"guitar_lead",vel:.8}],["D4",4,{inst:"guitar_lead",vel:.84}],["R",1],["G4",1,{inst:"guitar_lead",vel:.8}],["E4",2,{inst:"guitar_lead",vel:.86}],["G4",1,{inst:"guitar_lead",vel:.88}],["C5",2,{inst:"guitar_lead",vel:.95}],["B4",1,{inst:"guitar_lead",vel:.88}],["B4",2,{inst:"guitar_lead",vel:.88}],["A4",1,{inst:"guitar_lead",vel:.84}],["G4",2,{inst:"guitar_lead",vel:.86}],["D4",1,{inst:"guitar_lead",vel:.78}],["E4",2,{inst:"guitar_lead",vel:.86}],["A4",1,{inst:"guitar_lead",vel:.9}],["C5",2,{inst:"guitar_lead",vel:.96}],["A4",1,{inst:"guitar_lead",vel:.86}],["G4",4,{inst:"guitar_lead",vel:.88}],["E4",1,{inst:"guitar_lead",vel:.8}],["G4",1,{inst:"guitar_lead",vel:.84}],["A4",2,{inst:"guitar_lead",vel:.92}],["C5",1,{inst:"guitar_lead",vel:.94}],["D5",2,{inst:"guitar_lead",vel:.98}],["C5",1,{inst:"guitar_lead",vel:.9}],["G4",2,{inst:"guitar_lead",vel:.88}],["A4",1,{inst:"guitar_lead",vel:.88}],["G4",2,{inst:"guitar_lead",vel:.86}],["E4",1,{inst:"guitar_lead",vel:.8}],["D4",2,{inst:"guitar_lead",vel:.84}],["G4",1,{inst:"guitar_lead",vel:.88}],["A4",2,{inst:"guitar_lead",vel:.92}],["G4",1,{inst:"guitar_lead",vel:.86}],["C5",4,{inst:"guitar_lead",vel:.94}],["R",1],["C5",1,{inst:"guitar_lead",vel:.9}],["F5",2,{inst:"guitar_lead",vel:1}],["E5",1,{inst:"guitar_lead",vel:.95}],["C5",2,{inst:"guitar_lead",vel:.94}],["A4",1,{inst:"guitar_lead",vel:.88}],["D5",2,{inst:"guitar_lead",vel:.96}],["C5",1,{inst:"guitar_lead",vel:.92}],["B4",2,{inst:"guitar_lead",vel:.9}],["G4",1,{inst:"guitar_lead",vel:.84}],["E5",2,{inst:"guitar_lead",vel:.98}],["D5",1,{inst:"guitar_lead",vel:.94}],["B4",2,{inst:"guitar_lead",vel:.9}],["G4",1,{inst:"guitar_lead",vel:.84}],["C5",3,{inst:"guitar_lead",vel:.96}],["A4",2,{inst:"guitar_lead",vel:.88}],["G4",1,{inst:"guitar_lead",vel:.84}],["A4",2,{inst:"guitar_lead",vel:.92}],["C5",1,{inst:"guitar_lead",vel:.94}],["D5",2,{inst:"guitar_lead",vel:.98}],["C5",1,{inst:"guitar_lead",vel:.9}],["B4",2,{inst:"guitar_lead",vel:.92}],["A4",1,{inst:"guitar_lead",vel:.88}],["G4",3,{inst:"guitar_lead",vel:.9}],["E5",3,{inst:"guitar_lead",vel:1}],["D5",2,{inst:"guitar_lead",vel:.94}],["C5",1,{inst:"guitar_lead",vel:.92}],["C5",4,{inst:"guitar_lead",vel:.94}],["B4",1,{inst:"guitar_lead",vel:.88}],["C5",1,{inst:"guitar_lead",vel:.92}],["D5",2,{inst:"guitar_lead",vel:.98}],["C5",1,{inst:"guitar_lead",vel:.92}],["A4",2,{inst:"guitar_lead",vel:.9}],["C5",1,{inst:"guitar_lead",vel:.92}],["C5",2,{inst:"guitar_lead",vel:.94}],["Ab4",2,{inst:"guitar_lead",vel:.96}],["G4",2,{inst:"guitar_lead",vel:.88}],["E4",2,{inst:"guitar_lead",vel:.88}],["G4",1,{inst:"guitar_lead",vel:.9}],["C5",2,{inst:"guitar_lead",vel:.94}],["A4",1,{inst:"guitar_lead",vel:.88}],["G4",3,{inst:"guitar_lead",vel:.9}],["D5",2,{inst:"guitar_lead",vel:.92}],["B4",1,{inst:"guitar_lead",vel:.86}],["A4",2,{inst:"guitar_lead",vel:.82}],["G4",1,{inst:"guitar_lead",vel:.78}],["F4",2,{inst:"guitar_lead",vel:.8}],["E4",1,{inst:"guitar_lead",vel:.76}],["D4",3,{inst:"guitar_lead",vel:.78}],["G4",2,{inst:"guitar_lead",vel:.8}],["F4",1,{inst:"guitar_lead",vel:.76}],["E4",3,{inst:"guitar_lead",vel:.8}],["C4",3,{inst:"guitar_lead",vel:.76}],["D4",3,{inst:"guitar_lead",vel:.76}],["G4",2,{inst:"guitar_lead",vel:.78}],["D4",1,{inst:"guitar_lead",vel:.72}]],chords:[[["C3","G3","C4","E4","G4"],6,"folk68_soft"],[["B2","G3","B3","D4","G4"],6,"folk68_soft"],[["A2","E3","A3","C4","E4"],6,"folk68_soft"],[["C3","G3","C4","E4","G4"],6,"folk68_soft"],[["C3","G3","C4","E4","G4"],6,"folk68_pick"],[["B2","G3","B3","D4","G4"],6,"folk68_pick"],[["A2","E3","A3","C4","E4"],6,"folk68_pick"],[["E2","B2","E3","G3","B3"],6,"folk68_pick"],[["F2","C3","F3","A3","E4"],6,"folk68_pick"],[["E2","C3","G3","C4","E4"],6,"folk68_pick"],[["D2","A2","D3","F3","C4"],6,"folk68_pick"],[["G2","D3","G3","B3","D4"],6,"folk68_pick"],[["C3","G3","C4","E4","G4"],6,"folk68_groove"],[["B2","G3","B3","D4","G4"],6,"folk68_groove"],[["A2","E3","A3","C4","E4"],6,"folk68_groove"],[["E2","B2","E3","G3","B3"],6,"folk68_groove"],[["F2","C3","F3","A3","C4"],6,"folk68_groove"],[["E2","C3","G3","C4","E4"],6,"folk68_groove"],[["D2","A2","D3","F3","C4"],6,"folk68_groove"],[["G2","D3","G3","B3","F4"],6,"folk68_groove"],[["F2","C3","F3","A3","C4"],6,"folk68_strum"],[["G2","D3","G3","B3","D4"],6,"folk68_strum"],[["E2","B2","E3","G3","B3"],6,"folk68_strum"],[["A2","E3","A3","C4","E4"],6,"folk68_strum"],[["D2","A2","D3","F3","C4"],6,"folk68_strum"],[["G2","D3","G3","B3","D4"],6,"folk68_strum"],[["C3","G3","C4","E4","G4"],6,"folk68_strum"],[["C3","G3","Bb3","E4","G4"],6,"folk68_strum"],[["F2","C3","F3","A3","C4"],6,"folk68_strum"],[["F2","C3","F3","Ab3","D4"],6,"folk68_strum"],[["E2","C3","G3","C4","E4"],6,"folk68_strum"],[["G2","D3","G3","B3","F4"],6,"folk68_strum"],[["F2","C3","F3","A3","E4"],6,"folk68_soft"],[["G2","D3","G3","B3","D4"],6,"folk68_soft"],[["C3","G3","C4","E4","G4"],6,"folk68_soft"],[["G2","D3","G3","C4","D4"],6,"folk68_soft"]]},{id:"laoyuan_folk",title:"老院记事 · 民谣室内乐",subtitle:"指弹与扫弦吉他 · 复音口琴 · 轻箱鼓 · 暖弦乐",bpm:84,melody:[["B4",1,{inst:"bell",vel:.72}],["D5",.5,{inst:"bell",vel:.76}],["G5",1.5,{inst:"bell",vel:.85}],["F#5",1,{inst:"bell",vel:.74}],["E5",.5,{inst:"bell",vel:.75}],["D5",1,{inst:"bell",vel:.72}],["A4",1.5,{inst:"bell",vel:.7}],["B4",1,{inst:"bell",vel:.7}],["G4",.5,{inst:"bell",vel:.68}],["B4",.5,{inst:"bell",vel:.74}],["E5",1.5,{inst:"bell",vel:.84}],["D5",.5,{inst:"bell",vel:.75}],["B4",1,{inst:"bell",vel:.72}],["A4",2,{inst:"bell",vel:.76}],["R",1.5],["D4",.5,{vel:.72}],["G4",.75,{vel:.8}],["A4",.25,{vel:.78}],["B4",1,{vel:.88,grace:"A4"}],["D5",.5,{vel:.9}],["B4",1,{vel:.84}],["A4",.5,{vel:.78}],["A4",1.5,{vel:.84}],["G4",.5,{vel:.78}],["F#4",1,{vel:.8}],["D4",1,{vel:.74}],["E4",.5,{vel:.76}],["G4",.5,{vel:.82}],["B4",1.5,{vel:.9,grace:"A4"}],["A4",.5,{vel:.82}],["G4",1,{vel:.8}],["F#4",1.5,{vel:.82}],["A4",.5,{vel:.84}],["B4",1.5,{vel:.86}],["R",.5],["E4",.5,{vel:.78}],["G4",.5,{vel:.84}],["C5",1.25,{vel:.92,grace:"B4"}],["B4",.25,{vel:.82}],["A4",.5,{vel:.82}],["G4",1,{vel:.8}],["B4",1.5,{vel:.88}],["D5",.5,{vel:.9}],["B4",1.25,{vel:.84}],["G4",.75,{vel:.78}],["A4",.5,{vel:.8}],["C5",1,{vel:.88}],["B4",.5,{vel:.84}],["A4",1,{vel:.82}],["G4",1,{vel:.78}],["A4",2.5,{vel:.88,grace:"G4"}],["R",1],["D4",.5,{vel:.75}],["G4",.5,{vel:.84}],["B4",.5,{vel:.88}],["D5",1.25,{vel:.96,grace:"C5"}],["E5",.25,{vel:.92}],["D5",.5,{vel:.9}],["B4",1,{vel:.86}],["A4",.75,{vel:.86}],["B4",.25,{vel:.86}],["A4",1,{vel:.84}],["F#4",1,{vel:.82}],["D4",1,{vel:.78}],["G4",.5,{vel:.84}],["B4",.5,{vel:.88}],["E5",1.5,{vel:.98,grace:"D5"}],["D5",.5,{vel:.9}],["B4",1,{vel:.86}],["D5",1,{vel:.92}],["B4",.5,{vel:.86}],["A4",.5,{vel:.84}],["F#4",1.5,{vel:.82}],["R",.5],["G4",.5,{vel:.86}],["C5",.5,{vel:.92}],["E5",1,{vel:.98}],["D5",.5,{vel:.92}],["C5",.5,{vel:.88}],["B4",1,{vel:.86}],["A4",.5,{vel:.86}],["B4",.5,{vel:.88}],["D5",1.5,{vel:.94}],["C5",.5,{vel:.88}],["A4",1,{vel:.84}],["G4",2.5,{vel:.9}],["R",1.5],["R",1.5],["G4",.5,{vel:.86}],["A4",.5,{vel:.9}],["B4",.5,{vel:.94}],["D5",1,{vel:.98}],["E5",1.5,{vel:1.04,grace:"D5"}],["G5",.5,{vel:1.08}],["E5",1,{vel:1}],["D5",.5,{vel:.94}],["C5",.5,{vel:.92}],["D5",1.25,{vel:1.02}],["E5",.25,{vel:.98}],["D5",.5,{vel:.96}],["A4",2,{vel:.92}],["B4",.5,{vel:.92}],["D5",.5,{vel:.98}],["F#5",1.5,{vel:1.06,grace:"E5"}],["E5",.5,{vel:1}],["D5",1,{vel:.96}],["B4",1.5,{vel:.94}],["A4",.5,{vel:.88}],["G4",1.5,{vel:.88}],["R",.5],["A4",.5,{vel:.9}],["C5",.5,{vel:.96}],["E5",1.5,{vel:1.04,grace:"D5"}],["D5",.5,{vel:.96}],["C5",1,{vel:.94}],["D5",1,{vel:1}],["E5",.5,{vel:1.02}],["F#5",.5,{vel:1.04}],["D5",2,{vel:.98}],["G5",1.5,{vel:1.1,grace:"F#5"}],["F#5",.5,{vel:1.02}],["E5",1,{vel:1}],["D5",1,{vel:.96}],["D5",2,{vel:.96}],["R",.5],["B4",.5,{vel:.92}],["C5",.5,{vel:.96}],["D5",.5,{vel:1}],["E5",1.5,{vel:1.06}],["G5",.5,{vel:1.08}],["A5",1,{vel:1.1}],["G5",1,{vel:1.02}],["G5",1,{vel:1.02}],["Eb5",1.5,{vel:1.04,grace:"D5"}],["D5",.5,{vel:.94}],["C5",1,{vel:.92}],["B4",1,{vel:.92}],["D5",1,{vel:.98}],["G5",1.5,{vel:1.04}],["D5",.5,{vel:.92}],["A4",1,{vel:.9}],["B4",.5,{vel:.92}],["C5",.5,{vel:.94}],["A4",2,{vel:.9}],["B4",2,{vel:.86,grace:"A4"}],["G4",1,{vel:.8}],["E4",1,{vel:.78}],["F#4",1.5,{vel:.82}],["A4",.5,{vel:.84}],["B4",2,{vel:.86}],["C5",1.5,{vel:.88}],["D5",.5,{vel:.9}],["E5",1.5,{vel:.92}],["C5",.5,{vel:.84}],["D5",3,{vel:.9}],["R",1],["E5",1,{vel:.8}],["D5",.5,{vel:.76}],["C5",.5,{vel:.74}],["B4",2,{vel:.78}],["A4",1.5,{vel:.74}],["G4",.5,{vel:.72}],["F#4",2,{vel:.72}],["G4",2,{vel:.74}],["D5",1,{inst:"bell",vel:.7}],["G5",1,{inst:"bell",vel:.74}],["B5",2,{inst:"bell",vel:.65}],["R",2]],chords:[[["G2","D3","G3","B3","D4"],4,"intro"],[["F#2","D3","A3","D4","F#4"],4,"intro"],[["E2","B2","G3","B3","D4"],4,"intro"],[["D2","A2","D3","G3","A3"],4,"intro"],[["G2","D3","G3","B3","D4"],4,"verse"],[["F#2","D3","A3","D4","F#4"],4,"verse"],[["E2","B2","G3","B3","D4"],4,"verse"],[["B2","F#3","A3","D4","F#4"],4,"verse"],[["C3","G3","C4","E4","G4"],4,"verse"],[["B2","G3","B3","D4","G4"],4,"verse"],[["A2","E3","G3","C4","E4"],4,"verse"],[["D2","A2","D3","F#3","C4"],4,"verse"],[["G2","D3","G3","B3","D4"],4,"verse_groove"],[["F#2","D3","A3","D4","F#4"],4,"verse_groove"],[["E2","B2","G3","B3","D4"],4,"verse_groove"],[["B2","F#3","A3","D4","F#4"],4,"verse_groove"],[["C3","G3","C4","E4","G4"],4,"verse_groove"],[["D2","A2","D3","F#3","A3"],4,"verse_groove"],[["G2","D3","G3","B3","D4"],4,"verse_groove"],[["G2","D3","F3","B3","D4"],4,"verse_groove"],[["C3","G3","C4","E4","G4"],4,"chorus"],[["D2","A2","D3","F#3","A3"],4,"chorus"],[["B2","F#3","A3","D4","F#4"],4,"chorus"],[["E2","B2","G3","B3","D4"],4,"chorus"],[["A2","E3","G3","C4","E4"],4,"chorus"],[["D2","A2","D3","F#3","C4"],4,"chorus"],[["G2","D3","G3","B3","D4"],4,"chorus"],[["G2","D3","F3","B3","D4"],4,"chorus"],[["C3","G3","C4","E4","G4"],4,"chorus"],[["C3","G3","A3","Eb4","G4"],4,"chorus"],[["B2","G3","B3","D4","G4"],4,"chorus"],[["D2","A2","D3","F#3","C4"],4,"chorus"],[["E2","B2","G3","B3","D4"],4,"bridge"],[["B2","F#3","A3","D4","F#4"],4,"bridge"],[["C3","G3","C4","E4","G4"],4,"bridge"],[["D2","A2","D3","G3","A3"],4,"bridge"],[["C3","G3","B3","E4"],4,"outro"],[["D2","A2","D3","F#3","C4"],4,"outro"],[["G2","D3","G3","B3","D4"],4,"outro"],[["G2","D3","G3","B3","G4"],4,"outro"]]},{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var xv=Qm(()=>{Go();Ap();Cu();Su();sm();om();Du();var Fu="hhht_machine_tool_2004_v30",HM=document.getElementById("canvasWrap"),zn=new Kr;zn.background=new tt(15722712);zn.fog=new Jr(15722712,72e-5);var Ct=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);Ct.position.set(295,290,325);var Pc=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),zt;try{zt=new Oo({antialias:!Pc,powerPreference:"high-performance"})}catch{zt=new Oo({antialias:!1})}zt.setSize(window.innerWidth,window.innerHeight);zt.setPixelRatio(Math.min(window.devicePixelRatio||1,Pc?1.5:2));zt.shadowMap.enabled=!0;zt.shadowMap.type=yl;zt.toneMapping=Ao;zt.toneMappingExposure=1.06;HM.appendChild(zt.domElement);var Nt=new dc(Ct,zt.domElement);Nt.enableDamping=!0;Nt.dampingFactor=.07;Nt.maxPolarAngle=Math.PI/2-.04;Nt.minDistance=16;Nt.maxDistance=880;Nt.screenSpacePanning=!1;Nt.zoomToCursor=!0;Nt.mouseButtons={LEFT:jn.PAN,MIDDLE:jn.ROTATE,RIGHT:null};Nt.touches={ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN};Nt.rotateSpeed=.78;Nt.panSpeed=.95;Nt.target.set(0,0,10);var Ec=new _o(16775659,10195070,.92);zn.add(Ec);var Ln=new vo(16773590,1.45);Ln.position.set(220,310,190);Ln.castShadow=!0;var am=Pc?1024:2048;Ln.shadow.mapSize.set(am,am);Ln.shadow.camera.near=40;Ln.shadow.camera.far=1100;var Ic=360;Ln.shadow.camera.left=-Ic;Ln.shadow.camera.right=Ic;Ln.shadow.camera.top=Ic;Ln.shadow.camera.bottom=-Ic;Ln.shadow.bias=-45e-5;zn.add(Ln);var Ei=null,it=null,Ot="orbit",Lc="summer",qo=.52,Mc=!1,Tm=!0,Uu=!0,Rm=null,Xo=null,Zt=new ke,es=new ke,Ss=new ke,ct=new ke,Ou=new ke;zn.add(Zt,es,Ss,ct,Ou);var vc=[],Ui={homes:[],props:[]},pn=null,ku=null,is=null,jt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},bc=new Map,xc=[],Wo=[],gt={players:[],ball:null,ballPos:new z,ballTarget:new z,ballStart:new z,passT:0,passDur:1.2,pauseTimer:0,bounds:null},Gu=[],Ir=[],zu=[],Vu=[],Rr={jumpRope:null,rubberBand:null,hideSeek:null},Ps={fireworks:null,marbles:null,chickenFights:[]},ii={barsPlayers:[],ringsPlayer:null,spectators:[]},Gn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},Wu=[],Sc="admin_panqiang",Xu="hhht_my_roamer_v1",lm=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],xt={agents:[],stops:[],followedId:null};function ss(){try{let i=localStorage.getItem(Xu);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function Yo(i){try{i?localStorage.setItem(Xu,JSON.stringify(i)):localStorage.removeItem(Xu)}catch{}}function Ts(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var Me={mesh:null,pos:new z(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},rn=null;function BM(i){for(;Zt.children.length;)Zt.remove(Zt.children[0]);let e=i.meta.worldSize||600,t=new Lt(e*4,e*4),n=new U({color:15196105}),s=new R(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,Zt.add(s),ku=s;let r=new R(new se(e+12,8,e+12),new U({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,Zt.add(r);let a=new R(new Lt(e,e),new U({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},Zt.add(a),pn=new R(new Lt(e,e),new U({color:16777215,transparent:!0,opacity:qo,depthWrite:!1})),pn.rotation.x=-Math.PI/2,pn.position.y=.04,pn.receiveShadow=!0,pn.visible=!1,pn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},Zt.add(pn);let o=new U({color:12367528,transparent:!0,opacity:.72}),l=new U({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let x=Ge(E.u1,E.v1,e),b=Ge(E.u2,E.v2,e),w=b.x-x.x,_=b.z-x.z,S=Math.hypot(w,_),P=new R(new Lt(E.width||10,S),E.style==="avenue"?o:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(w,_),P.position.set((x.x+b.x)/2,.09,(x.z+b.z)/2),P.receiveShadow=!0,Zt.add(P)});let c=Hp(),h=Bp(),f=Np();(i.zones||[]).forEach(E=>{let x=((E.u1+E.u2)/2-.5)*e,b=((E.v1+E.v2)/2-.5)*e,w=Math.abs(E.u2-E.u1)*e,_=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let S=new R(new Lt(w,_),new U({map:c,transparent:!0,opacity:.92}));S.rotation.x=-Math.PI/2,S.position.set(x,.14,b),S.receiveShadow=!0,Zt.add(S)}else if(E.type==="basketball_courts"){let S=new R(new Lt(w,_),new U({map:h,transparent:!0,opacity:.94}));S.rotation.x=-Math.PI/2,S.position.set(x,.15,b),S.receiveShadow=!0,Zt.add(S)}else if(E.type==="coal_yard"){let S=new R(new Lt(w,_),new U({map:f,transparent:!0,opacity:.92}));S.rotation.x=-Math.PI/2,S.position.set(x,.14,b),S.receiveShadow=!0,Zt.add(S)}else if(E.type==="plaza"){let S=new R(new Lt(w,_),new U({color:14274487,transparent:!0,opacity:.8}));S.rotation.x=-Math.PI/2,S.position.set(x,.12,b),S.receiveShadow=!0,Zt.add(S)}else if(E.type==="triangle_garden"){let S=new En;S.moveTo(-w/2,-_/2),S.lineTo(w/2,-_/2),S.lineTo(w/2,_/2),S.closePath();let P=new On(S,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let A=new U({color:6786902});jt.foliageMaterials.push(A);let D=new R(P,A);D.position.set(x,.55,b),D.receiveShadow=!0,Zt.add(D)}});let u=Pp(),d=new U({color:9585461}),g=new U({color:8614760}),y=3,p=(E,x,b,w)=>{let _=Ge(E,x,e),S=Ge(b,w,e),P=S.x-_.x,A=S.z-_.z,D=Math.hypot(P,A);if(D<1)return;let H=u.clone();H.needsUpdate=!0,H.repeat.set(Math.max(1,Math.round(D/8)),1);let Y=new U({map:H}),I=new R(new se(.65,y,D),[Y,Y,g,d,d,d]);I.position.set((_.x+S.x)/2,y/2,(_.z+S.z)/2),I.rotation.y=Math.atan2(P,A),I.castShadow=!0,I.receiveShadow=!0,Zt.add(I);let O=Math.max(2,Math.floor(D/12)+1),J=new se(.95,y+.18,.95);for(let B=0;B<O;B++){let ee=B/(O-1),F=new R(J,d);F.position.set(_.x+P*ee,(y+.18)/2,_.z+A*ee),F.castShadow=!0,Zt.add(F)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(E,x,b,w,_=2.2)=>{let S=Ge(E,x,e),P=Ge(b,w,e),A=P.x-S.x,D=P.z-S.z,H=Math.hypot(A,D);if(H<.8)return;let Y=u.clone();Y.needsUpdate=!0,Y.repeat.set(Math.max(1,Math.round(H/7)),1);let I=new U({map:Y}),O=new R(new se(.45,_,H),[I,I,g,d,d,d]);O.position.set((S.x+P.x)/2,_/2,(S.z+P.z)/2),O.rotation.y=Math.atan2(A,D),O.castShadow=!0,O.receiveShadow=!0,Zt.add(O);let J=Math.max(2,Math.floor(H/10)+1),B=new se(.68,_+.14,.68);for(let ee=0;ee<J;ee++){let F=ee/(J-1),X=new R(B,d);X.position.set(S.x+A*F,(_+.14)/2,S.z+D*F),X.castShadow=!0,Zt.add(X)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((E,x,b,w)=>{let _=Ge(E,x,e),S=Ge(b,w,e),P=S.x-_.x,A=S.z-_.z,D=Math.hypot(P,A);if(D<1)return;let H=new ke;H.position.set(_.x,0,_.z),H.rotation.y=Math.atan2(P,A);let Y=new U({color:12367272}),I=new U({color:10260096}),O=new U({color:12108490}),J=new R(new se(.42,.55,D),Y);J.position.set(0,.275,D/2),J.castShadow=!0,J.receiveShadow=!0,H.add(J),[.72,1.92,2.28].forEach(q=>{let de=new R(new se(.09,.08,D),O);de.position.set(0,q,D/2),de.castShadow=!0,H.add(de)});let B=Math.max(2,Math.round(D/5)),ee=new se(.56,2.55,.56),F=new se(.68,.14,.68);for(let q=0;q<=B;q++){let de=D*q/B,ge=new R(ee,I);ge.position.set(0,1.275,de),ge.castShadow=!0;let _e=new R(F,Y);_e.position.set(0,2.6,de),H.add(ge,_e)}let X=.42,$=new xe(.028,.028,1.9,5),Q=new en(.048,.16,4),ue=new Mn(.14,.024,5,10);for(let q=.35;q<D-.3;q+=X){let de=q%(D/B);if(de<.34||de>D/B-.34)continue;let ge=new R($,O);ge.position.set(0,1.5,q),ge.castShadow=!0;let _e=new R(Q,O);if(_e.position.set(0,2.5,q),H.add(ge,_e),Math.round(q/X)%2===0){let Ee=new R(ue,O);Ee.rotation.y=Math.PI/2,Ee.position.set(0,2.1,q),H.add(Ee)}}Zt.add(H)})(.866,.339,.965,.339)}function NM(i=null){for(;es.children.length;)es.remove(es.children[0]);bc.clear(),jt.litMaterials.length=0,jt.foliageMaterials.length=0,jt.snowMeshes.length=0,jt.billboards.length=0,jt.flags.length=0,jt.smokeEmitters.length=0,jt.lampCones.length=0;let e=it.meta.worldSize||600;(it.buildings||[]).forEach(t=>{let n=Gp(t,e,jt);es.add(n),bc.set(t.id,n)}),(it.props||[]).forEach(t=>{let n=zp(t,e,jt);es.add(n)}),jt.billboards.forEach(t=>{t.visible=Uu}),Qu(Lc,!0),i&&bc.has(i)?Zo(i):oi(),Hc(),Uc(),Dc(),ed()}function FM(){for(;ct.children.length;)ct.remove(ct.children[0]);Wo.length=0;let i=it.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let a=e[r%e.length],o=Ge(a.u1,a.v1,i),l=Ge(a.u2,a.v2,i),c=Vo(!0);ct.add(c),Wo.push({mesh:c,points:[o,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Ge(.44,.1,i),Ge(.438,.322,i),Ge(.436,.468,i),Ge(.434,.486,i),Ge(.362,.486,i),Ge(.355,.54,i),Ge(.355,.84,i)],[Ge(.69,.322,i),Ge(.44,.322,i),Ge(.436,.468,i),Ge(.442,.505,i),Ge(.442,.562,i),Ge(.655,.562,i)],[Ge(.18,.322,i),Ge(.436,.322,i),Ge(.436,.468,i),Ge(.432,.486,i),Ge(.358,.486,i),Ge(.354,.562,i),Ge(.18,.562,i)]];for(let r=0;r<14;r++){let a=t[r%t.length],o=Vo(!0);ct.add(o);let l=[],c=0;for(let f=0;f<a.length-1;f++){let u=Math.hypot(a[f+1].x-a[f].x,a[f+1].z-a[f].z);l.push(u),c+=u}let h=r%2===0?1:-1;Wo.push({mesh:o,points:a,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let a=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),o=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Vo(!1);ct.add(l),Wo.push({mesh:l,points:[a,o],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}UM(i),kM(i),zM(i),WM(i),qM(i),$M(i),JM(i),jM(i),iv(i),Me.mesh=Vo(!1);let s=new R(new xe(.32,.36,.2,10),new U({color:13191477}));s.position.y=2.18,Me.mesh.add(s),Me.mesh.scale.setScalar(1.3),Me.mesh.position.copy(Me.pos),Me.mesh.visible=!1,zn.add(Me.mesh)}function UM(i){gt.players=[];let e=Ge(.794,.398,i),t=Ge(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,a=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:a};let o=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(f,u)=>{u.forEach((d,g)=>{let y=Vp(f,!!d.keeper),p=n+d.rx*r,m=s+d.rz*a;y.position.set(p,0,m),ct.add(y),gt.players.push({mesh:y,team:f,isKeeper:!!d.keeper,homeX:p,homeZ:m,speed:d.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(f==="blue"?.5:0)})})};c("red",o),c("blue",l);let h=Wp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function OM(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,f=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),d=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+f));gt.ballTarget.set(u,.42,d);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,a=null,o=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<o&&(o=c,a=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===a?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let f=c-l.mesh.position.x,u=h-l.mesh.position.z,d=Math.hypot(f,u);if(d>.35){let g=Math.min(d,l.speed*i);l.mesh.position.x+=f/d*g,l.mesh.position.z+=u/d*g,l.mesh.rotation.y=Math.atan2(f,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function kM(i){Gu.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let a=Ge(s.u1,s.v1,i),o=Ge(s.u2,s.v2,i),l=(a.x+o.x)/2,c=(a.z+o.z)/2,h=o.x-a.x,f=o.z-a.z,u=[],d=(y,p,m,M)=>{p.forEach((E,x)=>{let b=Xp(m,M,s.scale),w=l+E.rx*h,_=c+E.rz*f;b.position.set(w,0,_),ct.add(b),u.push({mesh:b,team:y,roleIdx:x,rx:E.rx,rz:E.rz,speed:4.8+x%3*.7,phase:r*1.7+y*2.1+x*.9})})};d(0,t,s.teamA,2699834),d(1,n,s.teamB,15986662);let g=qp();g.position.set(l,1.2,c),ct.add(g),Gu.push({bounds:{minX:a.x,maxX:o.x,minZ:a.z,maxZ:o.z,cx:l,cz:c,cw:h,ch:f},hoopNorth:new z(l,3.25,a.z+.6),hoopSouth:new z(l,3.25,o.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new z(l,1.2,c),flightEnd:new z(l,1.2,c),nextCarrierIdx:0})})}function GM(i,e){for(let t of Gu){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((a,o)=>{let l=a.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=a.rx*n.cw*(l?.95:.72),f=Math.abs(a.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+a.phase)*1.35,d=n.cz+c*.35+f+Math.cos(e*1.3+a.phase)*1.15;o===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+a.phase)*(n.cw*.28),d=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),d=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,d));let g=u-a.mesh.position.x,y=d-a.mesh.position.z,p=Math.hypot(g,y);if(p>.2){let m=Math.min(p,a.speed*i);a.mesh.position.x+=g/p*m,a.mesh.position.z+=y/p*m,a.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+a.phase)*.45;a.mesh.userData.legL.rotation.x=M,a.mesh.userData.legR.rotation.x=-M}else{let m=s<0?n.minZ:n.maxZ;a.mesh.rotation.y=Math.atan2(n.cx-a.mesh.position.x,m-a.mesh.position.z),a.mesh.userData.legL.rotation.x=0,a.mesh.userData.legR.rotation.x=0}if(o===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)a.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,a.mesh.userData.armL.rotation.x=-2.4,a.mesh.userData.armR.rotation.x=-2.4;else{a.mesh.position.y=0;let m=l?-.45:-1.1+Math.sin(e*4+a.phase)*.25;a.mesh.userData.armL.rotation.x=m,a.mesh.userData.armR.rotation.x=o===t.carrierIdx?-.7+Math.sin(e*14)*.35:m}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let a=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,o=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+o*.65,.36+a,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let f=t.players[h];t.flightEnd.set(f.mesh.position.x,1.35,f.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function zM(i){Ir.length=0,zu.length=0,Vu.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,o])=>{let l=Ge(a,o,i);return new z(l.x,0,l.z)}),n=new ur(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,o)=>{let l=Yp(a.color);ct.add(l),l.userData.litMaterials&&zu.push(...l.userData.litMaterials),l.userData.headlightCones&&Vu.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),Ir.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:o*2.1})})}function VM(i,e){if(!Ir.length)return;let t=.62;for(let n of Ir){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let o=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=o;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function WM(i){let e=Ge(.347,.236,i),t=Yt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Yt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Yt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],a=new U({color:16246468}),o=16;for(let E=0;E<o;E++){let x=new R(new xe(.045,.045,1,6),a);ct.add(x),r.push(x)}ct.add(t,n,s),Rr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=Ge(.347,.194,i),c=Yt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Yt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let f=Yt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});f.position.set(l.x,0,l.z),f.rotation.y=Math.PI*.5;let d=[new U({color:16018565}),new U({color:16240455})].map(E=>{let x=new R(new xe(.032,.032,1,6),E),b=new R(new xe(.032,.032,1,6),E);return ct.add(x,b),{segA:x,segB:b}});ct.add(c,h,f),Rr.rubberBand={center:l,holderN:c,holderS:h,jumper:f,bands:d};let g=Ge(.3522,.157,i),y=Yt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let p=[Ge(.3522,.157,i),Ge(.347,.156,i),Ge(.3465,.146,i),Ge(.347,.162,i),Ge(.3465,.171,i),Ge(.35,.168,i),Ge(.348,.157,i),Ge(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,x)=>{let b=Ge(E.u,E.v,i),w=Yt(E);return w.position.set(b.x,0,b.z),w.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(w),{mesh:w,baseX:b.x,baseZ:b.z,peekDirX:E.peekDirX,phase:x*1.9}});Rr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:M}}function Hu(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let o=new z(n/a,s/a,r/a);i.quaternion.setFromUnitVectors(new z(0,1,0),o)}function XM(i,e){let t=Rr.jumpRope;if(t){let r=e*5,a=Math.sin(r),o=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+o*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+o*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,f=o*.26,u=t.ropeSegs.length,d=[];for(let p=0;p<=u;p++){let m=p/u,M=Math.sin(m*Math.PI),E=l+f+o*1.48*M,x=Math.max(.08,h+.35*M+a*1.38*M),b=c-2.15+4.3*m;d.push(new z(E,x,b))}for(let p=0;p<u;p++)Hu(t.ropeSegs[p],d[p],d[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Rr.rubberBand;if(n){let r=e*4.4,a=Math.abs(Math.sin(r)),o=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+o*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,f=(1-a)*.12;[-.24,.24].forEach((u,d)=>{let g=new z(l+u,h,c-2.28),y=new z(l+u,h,c+2.28),p=d===0&&o<0||d===1&&o>=0?f:0,m=new z(l+u+o*.08,h-p,n.jumper.position.z);Hu(n.bands[d].segA,g,m),Hu(n.bands[d].segB,m,y)})}let s=Rr.hideSeek;if(s){let r=e%14,a=r<5,o=s.seeker;if(a)o.position.set(s.countSpot.x,0,s.countSpot.z),o.rotation.y=Math.PI*.5,o.userData.root.position.y=0,o.userData.armL.rotation.x=-2.25,o.userData.armR.rotation.x=-2.25,o.userData.armL.rotation.z=-.35,o.userData.armR.rotation.z=.35,o.userData.legL.rotation.x=0,o.userData.legR.rotation.x=0,o.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,f=Math.min(h-1e-4,l*h),u=Math.floor(f),d=f-u,g=c[u],y=c[u+1],p=g.x+(y.x-g.x)*d,m=g.z+(y.z-g.z)*d;o.position.set(p,0,m);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(o.rotation.y=Math.atan2(M,E));let x=Math.sin(e*11);o.userData.root.position.y=Math.abs(x)*.12,o.userData.legL.rotation.x=x*.65,o.userData.legR.rotation.x=-x*.65,o.userData.armL.rotation.x=-x*.55,o.userData.armR.rotation.x=x*.55,o.userData.armL.rotation.z=.12,o.userData.armR.rotation.z=-.12,o.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(o.position.x-l.baseX,o.position.z-l.baseZ),h=!a&&c<7.2,f=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+f*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function qM(i){let e=Ge(.691,.232,i),t=new U({color:14232610}),n=new U({color:16042056}),s=new U({color:3811876}),r=new z(e.x-1.35,0,e.z+.55),a=new R(new xe(.16,.2,.56,10),t);a.position.set(r.x,.28,r.z);let o=new R(new xe(.175,.175,.12,10),n);o.position.set(r.x,.36,r.z),ct.add(a,o);let l=[],c=[16771704,16754232,16734774,16775368];for(let F=0;F<16;F++){let X=new R(new ot(.095,6,6),new Ut({color:c[F%c.length]}));ct.add(X),l.push({mesh:X,seed:F*.618,ang:F/16*Math.PI*2*2.3,rad:.35+F%5*.24,maxH:2.3+F%4*.65})}let h=new z(e.x+1.25,0,e.z+.65);for(let F=0;F<7;F++){let X=new R(new xe(.055,.055,.26,6),t);X.rotation.z=Math.PI/2,X.rotation.y=F%2===0?.55:-.55,X.position.set(h.x+(F%2===0?-.14:.14),.06,h.z-.55+F*.18),ct.add(X)}for(let F=0;F<20;F++){let X=F*2.399%(Math.PI*2),$=.4+F*37%10*.16,Q=new R(new se(.14,.02,.09),F%4===0?n:t);Q.position.set(h.x+Math.cos(X)*$,.02,h.z+Math.sin(X)*$),Q.rotation.y=X,ct.add(Q)}let f=new R(new ot(.45,8,8),new Ut({color:16765514,transparent:!0,opacity:.9}));f.position.set(h.x,.28,h.z);let u=new R(new dn(.65,1),new U({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(f,u);let d=new z(e.x,0,e.z-.35),g=new R(new xe(.12,.12,.46,8),t);g.position.set(d.x,.23,d.z),ct.add(g);let y=new R(new xe(.1,.13,.52,8),new Ut({color:16769126})),p=new R(new en(.18,1.35,8),new Ut({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),ct.add(y);let m=new R(new ot(.75,10,10),new Ut({color:16770170,transparent:!0,opacity:.95}));m.position.set(d.x,.45,d.z),ct.add(m);let M=[],E=[16730942,16767050,4973567,16740064,7798650],x=24;for(let F=0;F<x;F++){let X=Math.acos(1-2*(F+.5)/x),$=Math.PI*(1+Math.sqrt(5))*F,Q=Math.sin(X)*Math.cos($),ue=Math.cos(X),q=Math.sin(X)*Math.sin($),de=new Ut({color:E[F%E.length],transparent:!0,opacity:1}),ge=new R(new ot(.24,7,7),de);ct.add(ge),M.push({mesh:ge,dir:new z(Q,ue,q),speed:4.8+F%3*.9})}let b=Yt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(b);let _=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((F,X)=>{let $=Yt({...F,scale:.98}),Q=e.x+F.dx,ue=e.z+F.dz;return $.position.set(Q,0,ue),$.rotation.y=Math.atan2(e.x-Q,e.z-ue),ct.add($),{mesh:$,phase:X*1.15}});Ps.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:f,crackerSmoke:u,etjPos:d,etjRocket:y,etjGroundFlash:m,burstStars:M,lighter:b,watchers:_};let S=Ge(.691,.192,i),P=new U({color:9403490}),A=new U({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([F,X])=>{let $=new R(new xe(.24,.28,.04,12),A);$.position.set(S.x+F,.02,S.z+X);let Q=new R(new xe(.16,.16,.05,10),P);Q.position.set(S.x+F,.025,S.z+X),ct.add($,Q)});let H=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],Y=(F,X,$)=>{let Q=new R(new ot(.115,10,10),new U({color:F,emissive:F,emissiveIntensity:.18}));return Q.position.set(X,.115,$),Q.castShadow=!0,ct.add(Q),Q},I=Y(H[0],S.x-.9,S.z),O=Y(H[1],S.x+.15,S.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([F,X],$)=>{Y(H[($+2)%H.length],S.x+F,S.z+X)});let B=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((F,X)=>{let $=Yt({...F,scale:.98}),Q=1.55,ue=S.x+Math.cos(F.ang)*Q,q=S.z+Math.sin(F.ang)*Q;return $.position.set(ue,0,q),$.rotation.y=Math.atan2(S.x-ue,S.z-q),$.userData.root.position.y=-.3,$.userData.legL.rotation.x=-.78,$.userData.legR.rotation.x=-.78,ct.add($),{mesh:$,x:ue,z:q,phase:X*1.5}});Ps.marbles={center:S,kids:B,shooterMarble:I,targetMarble:O},Ps.chickenFights=[],[{center:Ge(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Ge(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(F=>{let X=Yt({...F.a,scale:1.02}),$=Yt({...F.b,scale:1.02});X.rotation.y=0,$.rotation.y=Math.PI,[X,$].forEach(Q=>{Q.userData.legR.rotation.x=-1.32,Q.userData.legR.rotation.z=-.45,Q.userData.armL.rotation.x=-.95,Q.userData.armR.rotation.x=-.95,Q.userData.armL.rotation.z=-.22,Q.userData.armR.rotation.z=.22}),ct.add(X,$),Ps.chickenFights.push({center:F.center,kidA:X,kidB:$,phase:F.phase})})}function YM(i,e){let t=Ps.fireworks;if(t){for(let E of t.fountainSparks){let x=(e*1.85+E.seed)%1,b=.56+Math.sin(x*Math.PI)*E.maxH,w=x*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*w,b,t.fountPos.z+Math.sin(E.ang+e*1.4)*w),E.mesh.scale.setScalar(Math.max(.15,(1-x)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let o=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,f=t.etjPos.z-.85,u=t.lighter;if(o<.9){let E=Math.min(1,o/.45);u.position.set(l+(h-l)*E,0,c+(f-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(o<1.55){let E=(o-.9)/.65;u.position.set(h+(l-h)*E,0,f+(c-f)*E),u.rotation.y=Math.PI;let x=Math.sin(e*18);u.userData.root.position.y=Math.abs(x)*.16,u.userData.legL.rotation.x=x*.78,u.userData.legR.rotation.x=-x*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=o>2.55?Math.max(0,Math.sin((o-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let d=o>=1.5&&o<1.9;if(t.etjGroundFlash.visible=d,d){let E=(o-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=o>=1.72&&o<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(o-1.72)/.8299999999999998,x=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+x*(y-.5),t.etjPos.z)}let p=o>=2.55&&o<4.25;for(let E of t.burstStars)if(E.mesh.visible=p,p){let x=(o-2.55)/1.7000000000000002,b=(1-Math.pow(1-x,2.2))*E.speed,w=x*x*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*b,y+E.dir.y*b-w,t.etjPos.z+E.dir.z*b),E.mesh.scale.setScalar(Math.max(.15,(1-x*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-x*x)}let m=o>=1.35&&o<2.65,M=o>=1.85&&o<4.15;for(let E of t.watchers){let x=E.mesh.userData;m?(x.armL.rotation.x=-2.35,x.armR.rotation.x=-2.35,x.armL.rotation.z=-.35,x.armR.rotation.z=.35):(x.armL.rotation.x=p?-2.7:-.25,x.armR.rotation.x=p?-2.7:-.25,x.armL.rotation.z=p?.45:.15,x.armR.rotation.z=p?-.45:-.15),x.headGroup.rotation.x=M?-.48:0;let b=p?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;x.root.position.y=b}}let n=Ps.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,o=n.kids[r];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===r){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(o.x-n.center.x)*.62,c=n.center.z+(o.z-n.center.z)*.62,h=n.center.x+(n.center.x-o.x)*.08,f=n.center.z+(n.center.z-o.z)*.08,u=n.center.x+(n.center.x-o.x)*.55,d=n.center.z+(n.center.z-o.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,f);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(f-c)*g),n.targetMarble.position.set(h,.115,f)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,f),n.targetMarble.position.set(h+(u-h)*y,.115,f+(d-f)*y)}}for(let s of Ps.chickenFights){let r=(e+s.phase)%2.2,a=1.25,o=0,l=0;if(r<1.1){let c=r/1.1;a=1.25-c*.72,o=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,o=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;a=.53+c*.72,o=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=o,s.kidB.userData.root.position.y=o,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function $M(i){ii.barsPlayers=[],ii.ringsPlayer=null,ii.spectators=[];let e=it&&it.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Ge(t.u,t.v,i),a=2.26*(t.scale||1.12),o=Yt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;o.position.set(s.x,c,s.z),o.rotation.y=0,o.userData.armL.rotation.z=-.3,o.userData.armR.rotation.z=.3,ct.add(o),ii.barsPlayers.push({mesh:o,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Yt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),ii.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Ge(n.u,n.v,i),r=n.scale||1,a=s.x-2.4*r,o=s.z,l=1.92*r,c=Yt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,f=l-.62*h;c.position.set(a,f,o),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),ii.barsPlayers.push({mesh:c,baseX:a,baseY:f,baseZ:o,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,d=s.z,g=1.89*r,y=Yt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(u,m,d),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),ii.ringsPlayer={mesh:y,baseX:u,baseY:m,baseZ:d};let M=Yt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,d+2.35),M.rotation.y=Math.PI,ct.add(M),ii.spectators.push({mesh:M,phase:2.1})}}function ZM(i,e){for(let n of ii.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=ii.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of ii.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function JM(i){Gn.grannies=[],Gn.iceBuyerKid=null,Gn.coalTrikes=[],Gn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((o,l)=>{let c=Zp(o.variant),h=Ge(o.u,o.v,i);c.position.set(h.x,0,h.z),c.rotation.y=o.rotY,ct.add(c),Gn.grannies.push({mesh:c,phase:l*1.6})});let t=Yt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Ge(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Gn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((o,l)=>{let c=Ge(o.u1,o.v1,i),h=Ge(o.u2,o.v2,i),f=Math.hypot(h.x-c.x,h.z-c.z)||1,u=Jp(o.shirt);ct.add(u),Gn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:f,t:o.startT,dir:o.dir,lane:o.lane,speedMps:o.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((o,l)=>{let c=r[l%r.length],h=l===0||l===6,f=h?Yt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):Kp({...c,scale:c.isElder?.94:1}),u=Ge(o.u1,o.v1,i),d=Ge(o.u2,o.v2,i),g=Math.hypot(d.x-u.x,d.z-u.z)||1;ct.add(f),Gn.pedestrians.push({mesh:f,p1:u,p2:d,totalLen:g,t:o.t,dir:o.dir,lane:o.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function KM(i,e){for(let t of Gn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Gn.iceBuyerKid){let t=Gn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Gn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let f=t.mesh.userData;if(f.wheels){let d=n/.44;for(let g of f.wheels)g.rotation.x+=d}let u=Math.sin(e*5.6+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=u*.52,f.legR.rotation.x=-u*.52)}for(let t of Gn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,o=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,o)||1,c=-o/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(a,o);let f=t.mesh.userData,u=Math.sin(e*5.8+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=u*.48,f.legR.rotation.x=-u*.48),f.armL&&f.armR&&(f.armL.rotation.x=-u*.34,f.armR.rotation.x=u*.28),f.root&&(f.root.position.y=Math.abs(u)*.05)}}function jM(i){Wu.length=0;let e=(it&&it.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=Ge(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,o)=>{let l=a.kind==="child"?Yt({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):$p({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let f=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=f,ct.add(l),Wu.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:f,phase:o*1.35})})}function QM(i,e){for(let t of Wu){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var si={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},ev=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],tv=(()=>{let i={};return Object.keys(si).forEach(e=>{i[e]=[]}),ev.forEach(([e,t])=>{let n=si[e],s=si[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function Am(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(si)){let a=Math.hypot(r.u-i,r.v-e);a<n&&(n=a,t=s)}return t}function nv(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(si).forEach(o=>{t[o]=1/0}),t[i]=0;;){let o=null,l=1/0;for(let c of Object.keys(si))!s.has(c)&&t[c]<l&&(l=t[c],o=c);if(!o||o===e)break;s.add(o);for(let c of tv[o]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=o)}}let r=[],a=e;for(;a&&(r.push(a),a!==i);)a=n[a];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function Cm(i){if(!it)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(it.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let a=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!a)return;let o=n[r.id]||Am(r.u,r.v),l=si[o],c=Ge(l.u,l.v,i),h=Ge(r.u,r.v,i),f=`b_${r.id}`;t.has(f)||(t.add(f),e.push({id:f,label:a,nodeId:o,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let a=si[r.nodeId];a&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:Ge(a.u,a.v,i),lookPos:Ge(r.lookU,r.lookV,i)})}),e}function Tc(i){let e=[...xt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Pm(i){return xt.agents.find(e=>e.id===i)||null}function Dc(){if(!it||!xt.agents.length)return;let i=it.meta.worldSize||600;xt.stops=Cm(i),xt.agents.forEach(e=>{if(e.targetStop){let t=xt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}Tc(e),Lr(e)}),Hs()}function ju(i){if(!i||!xt.stops.length)return;i.queue.length||Tc(i);let e=i.queue.shift();i.queue.length||Tc(i),i.nextPreviewStop=i.queue[0]||null;let t=it.meta.worldSize||600,n=fc(i.pos.x,i.pos.z,t),s=i.currentNodeId||Am(n.u,n.v),r=nv(s,e.nodeId),a=[];r.forEach((o,l)=>{let c=si[o];if(!c)return;let h=Ge(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:o})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Lr(i),xt.followedId===i.id&&Hs()}function Lr(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=Ts(i.name),s=Ts(e),r=xt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${r?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">${n}</span><span>${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Hs(){xt.agents.forEach(Lr);let i=document.getElementById("roamerHud");if(!i)return;let e=xt.followedId?Pm(xt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=Ts(e.targetStop?e.targetStop.label:"大院街区"),n=Ts(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`🚶 ${Ts(e.name)}`:e.isMine?`✨ 我的小人 · ${Ts(e.name)}`:`🚶 老街坊 · ${Ts(e.name)}`,r=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,o=ss()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=xt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${xt.agents.length})</button>`:"";i.innerHTML=`
    <span>${r}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${o}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),f=document.getElementById("btnRoamerOpenMine"),u=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{ju(e)}),h&&(h.onclick=()=>{let d=xt.agents.findIndex(y=>y.id===e.id),g=xt.agents[(d+1)%xt.agents.length];g&&Bs(g.id)}),f&&(f.onclick=()=>{qu()}),u&&(u.onclick=()=>{Ns()})}function Bs(i=Sc){let e=Pm(i)||xt.agents[0];if(!e||!e.mesh)return;Ot!=="orbit"&&rs("orbit"),oi(),xt.followedId=e.id,Fc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;ri([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Hs();let n=e.name;Gt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Ns(i=!1){xt.followedId&&(xt.followedId=null,(Ac==="lm_roamer"||Ac==="lm_my_roamer")&&Fc(""),Hs(),i||Gt("已退出跟拍，大家会继续在大院里自由溜达"))}function Im({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:r="ew_7",W:a}){let o=Au(n?"admin":t);ct.add(o);let l=si[r]||si.ew_7,c=Ge(l.u,l.v,a),h=new z(c.x,0,c.z);o.position.copy(h);let f=document.createElement("button");f.className="roamer-pin",f.title=`点击跟着「${e}」逛大院`,f.onclick=d=>{d.stopPropagation(),Bs(i)},document.body.appendChild(f);let u={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:o,pinEl:f,pos:h,yaw:0,queue:[],currentNodeId:r,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(Tc(u),n){let d=u.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(d>0){let[g]=u.queue.splice(d,1);u.queue.unshift(g)}}return ju(u),u}function Lm(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function iv(i){xt.agents.forEach(Lm),xt.agents=[],xt.stops=Cm(i);let e=Im({id:Sc,name:"小强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});xt.agents.push(e),Ui&&Array.isArray(Ui.roamers)&&Dm(Ui.roamers)}function Dm(i=[]){if(!it)return;let e=it.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(o=>o&&!o.hidden).slice(0,20),n=ss();n&&!t.some(o=>o.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(Yo(null),n=null));let s=n?n.id:null,r=new Set(t.map(o=>o.id)),a=[];xt.agents.forEach(o=>{o.isAdmin||r.has(o.id)?a.push(o):(xt.followedId===o.id&&(xt.followedId=null),Lm(o))}),xt.agents=a,t.forEach((o,l)=>{let c=!!(s&&o.id===s);c&&n&&(n.name!==o.name||n.style!==o.style)&&Yo({...n,name:o.name,style:o.style});let h=xt.agents.find(f=>f.id===o.id);if(h){if(h.name=o.name,h.isMine=c,h.style!==o.style){h.style=o.style;let f=h.pos.clone(),u=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let d=Au(o.style);d.position.copy(f),d.rotation.y=u,ct.add(d),h.mesh=d}Lr(h)}else{let f=lm[l%lm.length],u=Im({id:o.id,name:o.name,style:o.style,isAdmin:!1,isMine:c,spawnNodeId:f,W:e});xt.agents.push(u)}}),Uc(),Hs(),ed()}function sv(i,e){let t=(n,s,r)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,r)};for(let n of xt.agents){let s=n.mesh;if(!s)continue;let r=s.userData,a=n.pos.x,o=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Lr(n),xt.followedId===n.id&&Hs();else{let h=c.x-n.pos.x,f=c.z-n.pos.z,u=Math.hypot(h,f),d=n.speed*i;if(u<=d+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Lr(n),xt.followedId===n.id&&Hs());else{n.pos.x+=h/u*d,n.pos.z+=f/u*d;let y=Math.atan2(h,f);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);r.legL&&r.legR&&(r.legL.rotation.x=g*.52,r.legR.rotation.x=-g*.52),r.armL&&r.armR&&(r.armL.rotation.x=-g*.42,r.armR.rotation.x=g*.42,r.armR.rotation.z=0),r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*1.6)*.14),r.root&&(r.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(r.legL&&r.legR&&(r.legL.rotation.x*=.85,r.legR.rotation.x*=.85),r.armL&&r.armR){r.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));r.armR.rotation.x=-.35-c*.55}r.headGroup&&(r.headGroup.rotation.y=Math.sin(l*2.1)*.42),r.root&&(r.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&ju(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,r.ring){let c=1+Math.sin(l*3.4)*.1;r.ring.scale.setScalar(c)}if(xt.followedId===n.id&&Ot==="orbit"){let c=n.pos.x-a,h=n.pos.z-o;rn?(rn.endPos.x+=c,rn.endPos.z+=h,rn.endLook.x+=c,rn.endLook.z+=h):(Ct.position.x+=c,Ct.position.z+=h,Nt.target.x+=c,Nt.target.z+=h)}}}var Oi=document.getElementById("roamerLoginOverlay"),cm=document.getElementById("closeRoamerModalBtn"),yc=document.getElementById("roamerModalTitle"),_c=document.getElementById("roamerModalSub"),xi=document.getElementById("roamerNameInput"),Rc=document.getElementById("roamerStyleGrid"),ts=document.getElementById("btnRoamerSave"),wr=document.getElementById("btnRoamerFollowMine"),ns=document.getElementById("btnRoamerLeave"),wc=["blue","red","orange","purple","khaki","green"],Dr="blue",Ar=!1;function Hm(){Rc&&(Rc.innerHTML=wc.map(i=>{let e=bs[i];return`
      <button type="button" class="roamer-style-chip ${i===Dr?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function qu(){if(!Oi)return;let i=ss();if(i)yc&&(yc.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),_c&&(_c.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),xi&&(xi.value=i.name||""),Dr=wc.includes(i.style)?i.style:"blue",ts&&(ts.textContent="💾 保存修改"),wr&&(wr.style.display="inline-flex"),ns&&(ns.style.display="inline-flex");else{if(yc&&(yc.textContent="🚶 报到入园 · 起个名字去溜达"),_c&&(_c.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),xi){let e=document.getElementById("ugcHomeName");xi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Dr=wc[Math.floor(Math.random()*wc.length)],ts&&(ts.textContent="🚶 登录并出发溜达"),wr&&(wr.style.display="none"),ns&&(ns.style.display="none")}Hm(),Oi.classList.add("open"),setTimeout(()=>{xi&&xi.focus()},60)}function Fs(){Oi&&Oi.classList.remove("open")}Rc&&Rc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Dr=e.getAttribute("data-rstyle"),Hm())});cm&&(cm.onclick=Fs);Oi&&Oi.addEventListener("click",i=>{i.target===Oi&&Fs()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Oi&&Oi.classList.contains("open")&&Fs()});wr&&(wr.onclick=()=>{let i=ss();Fs(),i&&Bs(i.id)});ts&&(ts.onclick=async()=>{if(Ar)return;let i=xi?xi.value.trim():"";if(i.length<1||i.length>12){Gt("请给自己起个名字（1~12个字）"),xi&&xi.focus();return}let e=ss();Ar=!0,ts.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Dr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");Yo({...e,name:n.item.name,style:n.item.style}),await Qt.reload(!0),Fs(),Bs(e.id),Gt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Dr})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");Yo({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await Qt.reload(!0),Fs(),Bs(n.item.id),Gt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){Gt(`操作失败：${t.message}`)}finally{Ar=!1,ts.disabled=!1}});ns&&(ns.onclick=async()=>{let i=ss();if(!(!i||Ar)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){Ar=!0,ns.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}Yo(null),xt.followedId===i.id&&Ns(!0),await Qt.reload(!0),Fs(),Gt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){Gt(`退出失败：${e.message}`)}finally{Ar=!1,ns.disabled=!1}}});function rv(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Xt;t.setAttribute("position",new ln(e,3));let n=new cr({color:16777215,size:2.3,transparent:!0,opacity:.85});is=new eo(t,n),is.visible=!1,zn.add(is)}function Qu(i,e=!1){Lc=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;zn.background.setHex(n.sky),zn.fog.color.setHex(n.sky),zn.fog.density=n.fogDensity,Ln.color.setHex(n.sunColor),Ln.intensity=n.sunInt,Ln.position.set(...n.sunPos),Ec.color.setHex(n.hemiSky),Ec.groundColor.setHex(n.hemiGround),Ec.intensity=n.hemiInt,ku&&ku.material.color.setHex(n.snow?15199730:15196105),jt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),jt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),zu.forEach(r=>{r.emissiveIntensity=n.emissive}),Vu.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];jt.foliageMaterials.forEach((r,a)=>{n.foliageMode==="autumn"?r.color.setHex(s[a%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),jt.snowMeshes.forEach(r=>{r.visible=n.snow}),is&&(is.visible=n.snow),_m&&_m.setSeason(i),e||Gt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var $o=document.getElementById("pinLayer"),Yu=[];function Bm(i,e){let t=0,n=0,s=r=>{let a=performance.now();a-n<260||(n=a,t=0,e(r))};i.addEventListener("dblclick",r=>{r.stopPropagation(),s(r)}),i.addEventListener("click",r=>{r.stopPropagation();let a=performance.now();a-t<=480&&a-n>=260?s(r):t=a})}function Hc(){if($o.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Yu.length=0,!it)return;let i=it.meta.worldSize||600;it.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.title="双击查看建筑记忆或填写标注",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,Bm(n,()=>{Ot==="ugc"?Qt.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(Ko(e),Ju(e))}),$o.appendChild(n);let{x:s,z:r}=Ge(e.u,e.v,i);Yu.push({el:n,pos:new z(s,(e.height||10)+5.5,r),building:e})})}function ov(i){for(Ui=i||{homes:[],props:[]};Ss.children.length;)Ss.remove(Ss.children[0]);if(vc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),vc.length=0,!it)return;let e=it.meta.worldSize||600;(Ui.props||[]).forEach(t=>{if(t.hidden)return;let n=jp(t,e,jt);Ss.add(n)}),(Ui.homes||[]).forEach(t=>{if(t.hidden)return;let n=Qp(t,e);Ss.add(n);let s=br(t.avatar),r=document.createElement("button");r.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;r.title="双击查看或修改家庭标注",r.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,Bm(r,()=>{Qt.openHomeDetail(t);let{x:c,z:h}=Ge(t.u,t.v,e);ri([c+28,28,h+34],[c,(t.y||4)*.6,h])}),$o.appendChild(r);let{x:o,z:l}=Ge(t.u,t.v,e);vc.push({el:r,pos:new z(o,(Number(t.y)||4.2)+2.6,l),item:t})}),Dm(Ui.roamers||[]),Qu(Lc,!0),ed()}function av(){let i=window.innerWidth,e=window.innerHeight,t=new z;for(let n of xt.agents)if(!(!n.pinEl||!n.mesh))if(Ot!=="orbit"&&Ot!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(Ct),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-120||s>i+120||r<-40||r>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}if(!Tm){$o.style.display="none";return}$o.style.display="block";for(let n of Yu){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}for(let n of vc){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-100||s>i+100||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Vn=document.getElementById("memoryCard"),Ls=document.getElementById("photoLightbox"),lv=document.getElementById("lightboxImg"),cv=document.getElementById("lightboxCaption"),fn=null,bn=[],yi=0;function Bc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),a=bn[yi]||bn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let o=bn.length>1;t.style.display=o?"block":"none",n.style.display=o?"block":"none",s.style.display=o?"inline-block":"none",s.textContent=`${yi+1} / ${bn.length}`,r.innerHTML="",r.style.display=o?"flex":"none",o&&bn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===yi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{yi=c,Bc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{bn.length<=1||(yi=(yi-1+bn.length)%bn.length,Bc())};document.getElementById("btnNextPhoto").onclick=()=>{bn.length<=1||(yi=(yi+1)%bn.length,Bc())};document.getElementById("memPhoto").onclick=()=>{let i=bn[yi];i&&(lv.src=i.src,cv.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Ls.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Ls.classList.remove("open");Ls.addEventListener("click",i=>{i.target===Ls&&Ls.classList.remove("open")});function Ko(i){fn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Vn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?bn=e.photos:e.photo?bn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:bn=[],yi=0,t&&(t.style.display=bn.length>0?"block":"none"),bn.length>0&&Bc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),r=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=r?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Vn.classList.add("open")}var hm=document.getElementById("btnMemAdminRename"),um=document.getElementById("btnMemAdminDelPin");hm&&(hm.onclick=async()=>{if(!fn)return;let i=fn.pinLabel||fn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){Gt("标签名称需为 1~20 字");return}await zm(fn.id,t)&&Ko(fn)});um&&(um.onclick=async()=>{if(!fn)return;if(!!(fn.showPin||fn.pinLabel)){if(!window.confirm(`确认删除地图上「${fn.pinLabel||fn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await km(fn.id)&&(Vn.classList.remove("open"),oi())}else await Gm(fn.id)&&Ko(fn)});document.getElementById("closeMemoryBtn").onclick=()=>{Vn.classList.remove("open"),oi()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Ls.classList.contains("open")?Ls.classList.remove("open"):Vn.classList.contains("open")?Vn.classList.remove("open"):Ot==="ugc"&&rs("orbit"),Qt.closeDetail())});var dm=document.getElementById("btnMarkHomeHere");dm&&(dm.onclick=()=>{let i=fn;Vn.classList.remove("open"),rs("ugc"),i&&Qt.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function oi(){Rm=null,Xo&&(zn.remove(Xo),Xo=null)}function Zo(i){oi(),Rm=i;let e=bc.get(i);e&&(Xo=new So(e,14175285),zn.add(Xo))}var Rs=new bo,Cr=new Pe,Pr={x:0,y:0,button:-1},_i=new Map,Jo=!1,Sr=0;function Nm(){Ns(!0),Ot==="walk"&&rs("orbit"),oi(),Fc("lm_all"),ri([12,565,445],[12,0,-4]),Gt("已显示全院全景")}zt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});zt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});zt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});zt.domElement.addEventListener("pointerdown",i=>{if(rn=null,Pr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(_i.set(i.pointerId,{x:i.clientX,y:i.clientY}),_i.size>=2){Jo=!0,Me.dragging=!1;let e=Array.from(_i.values());Sr=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else Jo=!1,Ot==="walk"&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY);return}Ot==="walk"&&(i.button===0||i.button===1)&&(Me.dragging=!0,Me.lastX=i.clientX,Me.lastY=i.clientY)});zt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&_i.has(i.pointerId)&&(_i.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ot==="walk"&&_i.size===2)){let e=Array.from(_i.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(Sr>0&&Math.abs(t-Sr)>1.5){let n=Sr/Math.max(10,t);Me.firstPerson?Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov*n)):Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*n)),Sr=t}return}if(Ot==="walk"&&Me.dragging){let e=i.clientX-Me.lastX,t=i.clientY-Me.lastY;Me.lastX=i.clientX,Me.lastY=i.clientY,Me.yaw-=e*.0055,Me.pitch=Math.max(-.55,Math.min(.35,Me.pitch-t*.0035))}});var Fm=i=>{i.pointerType==="touch"?(_i.delete(i.pointerId),_i.size<2&&(Sr=0),_i.size===0&&(Me.dragging=!1,setTimeout(()=>{Jo=!1},120))):Me.dragging=!1,i.button===2&&Pr.button===2&&Math.hypot(i.clientX-Pr.x,i.clientY-Pr.y)<=8&&i.target===zt.domElement&&Nm()};window.addEventListener("pointerup",Fm);window.addEventListener("pointercancel",Fm);var $u=0,fm=0,pm=0,Zu=0;function Um(i,e){let t=performance.now();t-Zu<260||(Zu=t,$u=0,hv(i,e))}zt.domElement.addEventListener("dblclick",i=>{i.button!==0||Jo||Um(i.clientX,i.clientY)});function hv(i,e){if(document.body.classList.contains("is-zen-preview"))return;let t=zt.domElement.getBoundingClientRect();if(Cr.x=(i-t.left)/t.width*2-1,Cr.y=-((e-t.top)/t.height)*2+1,Rs.setFromCamera(Cr,Ct),Ot==="ugc"){if(Qt.getActiveTab()==="home"){let o=Rs.intersectObjects(es.children,!0);if(o.length>0){let l=o[0].object;for(;l&&!l.userData.kind;)l=l.parent;if(l&&l.userData.kind==="building"){let c=l.userData.item,h=o[0].point,{u:f,v:u}=fc(h.x,h.z,it.meta.worldSize);Zo(c.id),Qt.handleMapPick({u:f,v:u,y:(c.height||4)+.4,buildingName:c.name});return}}}let a=Rs.intersectObjects(Zt.children,!0);if(a.length>0){let o=a[0].point,{u:l,v:c}=fc(o.x,o.z,it.meta.worldSize);if(Qt.handleMapPick({u:l,v:c,y:.4,buildingName:""}))return}return}let n=Rs.intersectObjects(Ss.children,!0);if(n.length>0){let r=n[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="ugc_home"){Vn.classList.remove("open"),Qt.openHomeDetail(r.userData.item);return}if(r&&r.userData.kind==="ugc_prop"){Vn.classList.remove("open"),Qt.openPropDetail(r.userData.item);return}}let s=Rs.intersectObjects(es.children,!0);if(s.length>0){let r=s[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&r.userData.kind==="building"){let a=r.userData.item;Qt.closeDetail(),Zo(a.id),Ko(a);return}}}zt.domElement.addEventListener("click",i=>{if(i.button!==0||Jo||Math.hypot(i.clientX-Pr.x,i.clientY-Pr.y)>9)return;let e=performance.now();if(e-$u<=480&&e-Zu>=260&&Math.hypot(i.clientX-fm,i.clientY-pm)<=24){Um(i.clientX,i.clientY);return}if($u=e,fm=i.clientX,pm=i.clientY,Ot==="orbit"&&(oi(),Qt.closeDetail()),Ot==="walk"){let n=zt.domElement.getBoundingClientRect();Cr.x=(i.clientX-n.left)/n.width*2-1,Cr.y=-((i.clientY-n.top)/n.height)*2+1,Rs.setFromCamera(Cr,Ct);let s=Rs.intersectObjects(Zt.children,!0);if(s.length>0){let r=s[0].point,a=it.meta.worldSize/2-8;Me.targetPoint=new z(Math.max(-a,Math.min(a,r.x)),0,Math.max(-a,Math.min(a,r.z)))}}});var uv=document.getElementById("walkHint");function rs(i){if(i!=="orbit"&&Ns(!0),Ot=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),Qt.show(i==="ugc"),uv.style.display=i==="walk"?"flex":"none",i==="walk")Nt.enabled=!1,Vn.classList.remove("open"),Qt.closeDetail(),oi(),Me.mesh&&(Me.mesh.visible=!Me.firstPerson,Me.mesh.position.copy(Me.pos)),Gt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Nt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-e)>.1&&(Ct.fov=e,Ct.updateProjectionMatrix()),Me.targetPoint=null,Me.mesh&&(Me.mesh.visible=!1),i==="ugc"?(Vn.classList.remove("open"),Qt.closeDetail(),Gt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):oi()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>rs(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(Me.firstPerson=!Me.firstPerson,Me.mesh&&Ot==="walk"&&(Me.mesh.visible=!Me.firstPerson),!Me.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-i)>.1&&(Ct.fov=i,Ct.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=Me.firstPerson?"切第三人称小人":"切第一人称视角"};function Nc(i){if(Ot==="walk")if(Me.firstPerson)Me.targetFpFov=Math.max(22,Math.min(72,Me.targetFpFov+i*5));else{let e=i>0?1.22:.82;Me.targetCamDist=Math.max(6,Math.min(95,Me.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Nc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Nc(1);zt.domElement.addEventListener("wheel",i=>{if(rn=null,Ot!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Nc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!0,Me.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!0,Me.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!0,Me.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!0,Me.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(Me.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(Me.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(Me.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(Me.keys.d=!1)});function ri(i,e){if(Ot==="walk"){Me.pos.set(e[0],0,e[2]+18),Me.targetPoint=null;return}rn={startPos:Ct.position.clone(),endPos:new z(...i),startLook:Nt.target.clone(),endLook:new z(...e),t:0}}function Ju(i,e=!0){if(!i)return;let{x:t,z:n}=Ge(i.u,i.v,it.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,r*.95+16)),o=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));ri([t+o,l,n+a],[t,s*.42,n]),e&&Ot!=="walk"&&Zo(i.id)}var Ac="lm_all";function Fc(i){Ac=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function Uc(){let i=document.getElementById("landmarkBar");if(!i||!it)return;i.innerHTML="";let e=it.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,a,o,l,c,h="")=>{let f=document.createElement("button");f.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Ac===r?" active":""),f.dataset.lmId=r,f.title=o,f.innerHTML=`<span>${a}</span><span>${o}</span>`,f.onclick=()=>{r!=="lm_roamer"&&r!=="lm_my_roamer"&&Ns(!0),Fc(r),f.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(f)};(it.landmarks||[]).forEach((r,a)=>{let o=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(o=l.customLabel||l.name||r.name)}if(s(r.id,r.icon||"📍",o,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(oi(),Ir.length>0)){let c=Ir[0].mesh.position;ri([c.x+30,22,c.z+34],[c.x,2.2,c.z]),Gt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){Ju(l,!0);return}ri(r.cam,r.look),Ot!=="walk"&&Zo(l.id);return}oi(),ri(r.cam,r.look)}),a===0){s("lm_roamer","🚶","跟着小强溜达",!1,()=>{xt.followedId===Sc?Ns():Bs(Sc)},"is-roamer");let c=ss(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let f=ss();f?xt.followedId===f.id?qu():Bs(f.id):qu()},"is-my-roamer")}}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let a=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",o=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${r.id}`;s(l,"📌",o,!0,()=>{Ju(r,!0)})})}var Ds=document.getElementById("landmarkBar"),mm=document.getElementById("lmScrollLeft"),gm=document.getElementById("lmScrollRight");mm&&Ds&&(mm.onclick=()=>{Ds.scrollBy({left:-260,behavior:"smooth"})});gm&&Ds&&(gm.onclick=()=>{Ds.scrollBy({left:260,behavior:"smooth"})});Ds&&Ds.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ds.scrollLeft+=i.deltaY*.9)},{passive:!1});var Cc=document.getElementById("toggleSat");function dv(){if(!pn||!pn.userData||pn.userData.satLoaded)return;pn.userData.satLoaded=!0;let e=new xo().load(pn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=pt,e.anisotropy=4,pn.material.map=e,pn.material.needsUpdate=!0}function Om(){let i=Mc&&qo>.01;Cc&&(Cc.checked=i),pn&&(i&&dv(),pn.material.opacity=qo,pn.visible=i)}Cc&&Cc.addEventListener("change",i=>{Mc=i.target.checked,Mc&&qo<=.01&&(qo=.52),Om(),Gt(Mc?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>Qu(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{Tm=i.target.checked});var xm=document.getElementById("toggleBillboards");xm&&xm.addEventListener("change",i=>{Uu=i.target.checked,jt.billboards.forEach(e=>{e.visible=Uu})});var ym=null;function Gt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(ym),ym=setTimeout(()=>e.classList.remove("show"),2600)}function ed(){if(!it)return;let i=(Ui.homes||[]).filter(s=>!s.hidden).length,e=(Ui.props||[]).filter(s=>!s.hidden).length,t=xt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${it.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function fv(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let r=new Map(t.buildings.map((a,o)=>[a.id,o]));return Object.entries(s).forEach(([a,o])=>{!o||typeof o!="object"||(r.has(a)?t.buildings[r.get(a)]=o:t.buildings.push(o))}),t}var Qt=nm({showToast:Gt,onUgcChanged:i=>ov(i),onCloseMode:()=>rs("orbit"),onOpenUgcMode:()=>rs("ugc"),onLocateUV:(i,e)=>{if(!it)return;let{x:t,z:n}=Ge(i,e,it.meta.worldSize||566);ri([t+28,30,n+34],[t,3,n])}});async function td(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return Gt("请先登录管理员后台后再操作"),!1;if(!it||!Ei)return!1;let e=new Map((Ei.buildings||[]).map(o=>[o.id,o])),t=new Set((it.buildings||[]).map(o=>o.id)),n={};(it.buildings||[]).forEach(o=>{let l=e.get(o.id);(!l||JSON.stringify(o)!==JSON.stringify(l))&&(n[o.id]=o)});let s=(Ei.buildings||[]).filter(o=>!t.has(o.id)).map(o=>o.id),r=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await r.json().catch(()=>({}));if(!r.ok||!a.ok)return Gt(`云端同步失败：${a.error||r.status}`),!1;try{localStorage.setItem(Fu,JSON.stringify(it))}catch{}return!0}function pv(){if(!it)return[];let i=new Map((Ei&&Ei.buildings||[]).map(t=>[t.id,t])),e=[];return(it.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),r=!!(n&&(n.showPin||n.pinLabel));!s&&!r||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function km(i){if(!it)return!1;let e=(it.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await td()?(Hc(),Dc(),Gt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function Gm(i){if(!it)return!1;let e=(it.buildings||[]).find(r=>r.id===i);if(!e)return!1;let t=(Ei&&Ei.buildings||[]).find(r=>r.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await td()?(Hc(),Dc(),Gt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function zm(i,e){if(!it)return!1;let t=(it.buildings||[]).find(r=>r.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await td()?(Hc(),Uc(),Dc(),Gt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var IS=im({showToast:Gt,onAdminDataChanged:()=>Qt.reload(!0),onLocateUV:(i,e)=>{if(!it)return;let{x:t,z:n}=Ge(i,e,it.meta.worldSize||566);ri([t+28,30,n+34],[t,3,n])},getBuildingPins:pv,onDeleteBuildingPin:km,onRestoreBuildingPin:Gm,onRenameBuildingPin:zm,onAdminAuthChanged:()=>{fn&&Vn.classList.contains("open")&&Ko(fn)}}),_m=rm({showToast:Gt}),Em=new wo,Bu=0;function Vm(){var t;requestAnimationFrame(Vm);let i=Math.min(.05,Em.getDelta()),e=Em.getElapsedTime();if(rn){rn.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,rn.t),3);Ct.position.lerpVectors(rn.startPos,rn.endPos,n),Nt.target.lerpVectors(rn.startLook,rn.endLook,n),rn.t>=1&&(rn=null)}if(Ot==="walk"){let n=24*i,s=new z(-Math.sin(Me.yaw),0,-Math.cos(Me.yaw)),r=new z(Math.cos(Me.yaw),0,-Math.sin(Me.yaw)),a=new z;Me.keys.w&&a.add(s),Me.keys.s&&a.sub(s),Me.keys.a&&a.sub(r),Me.keys.d&&a.add(r);let o=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),Me.pos.add(a),Me.mesh.rotation.y=Math.atan2(a.x,a.z),o=!0;else if(Me.targetPoint){let c=Me.targetPoint.clone().sub(Me.pos),h=c.length();h<1.2?Me.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),Me.pos.add(c),Me.yaw=Math.atan2(-c.x,-c.z),Me.mesh.rotation.y=Math.atan2(c.x,c.z),o=!0)}if(Me.mesh&&Me.mesh.userData&&Me.mesh.userData.legL){let c=Me.mesh.userData,h=o?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=it==null?void 0:it.meta)==null?void 0:t.worldSize)||600)/2-8;if(Me.pos.x=Math.max(-l,Math.min(l,Me.pos.x)),Me.pos.z=Math.max(-l,Math.min(l,Me.pos.z)),Me.mesh&&Me.mesh.position.copy(Me.pos),Me.firstPerson){Me.fpFov+=(Me.targetFpFov-Me.fpFov)*Math.min(1,i*10),Math.abs(Ct.fov-Me.fpFov)>.05&&(Ct.fov=Me.fpFov,Ct.updateProjectionMatrix()),Ct.position.set(Me.pos.x,3.2,Me.pos.z);let c=new z(Me.pos.x-Math.sin(Me.yaw)*20,3.2+Math.sin(Me.pitch)*14,Me.pos.z-Math.cos(Me.yaw)*20);Ct.lookAt(c)}else{Me.camDist+=(Me.targetCamDist-Me.camDist)*Math.min(1,i*10);let c=Me.camDist,f=c*.48+1.4-Me.pitch*(c*.55);Ct.position.set(Me.pos.x+Math.sin(Me.yaw)*c,Math.max(2.6,f),Me.pos.z+Math.cos(Me.yaw)*c),Ct.lookAt(Me.pos.x,3,Me.pos.z)}}else Nt.update();for(let n of Wo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,a,o,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,o=(l[1].z-l[0].z)*n.dir;else{let d=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&d>n.segLens[g];)d-=n.segLens[g],g++;let y=n.segLens[g]>0?d/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,r=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,o=(m.z-p.z)*n.dir}let c=Math.hypot(a,o)||1,h=-o/c,f=a/c;n.mesh.position.set(s+h*n.laneOffset,0,r+f*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,o);let u=n.mesh.userData;if(u){if(u.isCyclist){let d=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(d)*.48,u.legR.rotation.x=-.35-Math.sin(d)*.48)}else if(u.legL&&u.legR){let d=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=d,u.legR.rotation.x=-d,u.armL&&u.armR&&(u.armL.rotation.x=-d*.72,u.armR.rotation.x=d*.72)}}}if(OM(i,e),GM(i,e),VM(i,e),XM(i,e),YM(i,e),ZM(i,e),KM(i,e),QM(i,e),sv(i,e),Bu+=i,Bu>.42&&jt.smokeEmitters.length>0){Bu=0;for(let n of jt.smokeEmitters){let s=new R(new dn(2.1,1),new U({color:Lc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Ou.add(s),xc.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=xc.length-1;n>=0;n--){let s=xc[n];if(s.age+=i,s.age>=s.life){Ou.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),xc.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(jt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),is&&is.visible){let n=is.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,a,r)}n.needsUpdate=!0}av(),zt.render(zn,Ct)}var nd=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);nd&&document.body.classList.add("is-touch");var As=document.getElementById("hudTopleft"),Cs=document.getElementById("btnHudCollapse"),Nu=document.getElementById("controlTipText"),Tr=document.getElementById("btnTouchGestureMode"),Mm=document.getElementById("btnTouchZoomIn"),vm=document.getElementById("btnTouchZoomOut"),bm=document.getElementById("btnTouchOverview"),Ku="rotate";function Wm(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Xm(i=!1){let e=Ku==="pan";Nt.touches=e?{ONE:Rn.PAN,TWO:Rn.DOLLY_ROTATE}:{ONE:Rn.ROTATE,TWO:Rn.DOLLY_PAN},Tr&&(Tr.classList.toggle("is-pan",e),Tr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',Tr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),Nu&&(nd||Wm()?Nu.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":Nu.textContent="左键拖动平移 · 双击建筑/标签查看填写 · 中键旋转 · 滚轮缩放 · 右键全览"),i||Gt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function qm(i){if(Ot==="walk"){Nc(i<1?-1:1);return}rn=null;let e=Ct.position.clone().sub(Nt.target),t=Math.max(Nt.minDistance,Math.min(Nt.maxDistance,e.length()*i));e.setLength(t);let n=Nt.target.clone().add(e);rn={startPos:Ct.position.clone(),endPos:n,startLook:Nt.target.clone(),endLook:Nt.target.clone(),t:0}}Tr&&(Tr.onclick=()=>{Ku=Ku==="rotate"?"pan":"rotate",Xm(!1)});Mm&&(Mm.onclick=()=>qm(.74));vm&&(vm.onclick=()=>qm(1.35));bm&&(bm.onclick=()=>Nm());Cs&&As&&(Cs.onclick=i=>{i.stopPropagation();let e=As.classList.toggle("is-collapsed");Cs.classList.toggle("active",!e)},document.addEventListener("pointerdown",i=>{As.classList.contains("is-collapsed")||As.contains(i.target)||Cs.contains(i.target)||(As.classList.add("is-collapsed"),Cs.classList.remove("active"))}));var wm=document.getElementById("btnZenFullscreen"),Sm=document.getElementById("btnExitZen"),Is=!1;function id(){return document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement||null}function mv(){As&&As.classList.add("is-collapsed"),Cs&&Cs.classList.remove("active");let i=document.getElementById("audioPanel");if(i&&i.classList.remove("open"),Vn.classList.remove("open"),Qt.closeDetail(),Ns(!0),Ot!=="orbit"&&rs("orbit"),document.body.classList.add("is-zen-preview"),Is=!1,window.innerHeight>window.innerWidth?ri([186,56,14],[182,4,-82]):ri([185,38,-14],[182,4,-82]),!(Pc||nd||Wm())){let n=document.documentElement,s=n.requestFullscreen||n.webkitRequestFullscreen||n.msRequestFullscreen;if(s&&!id())try{let r=s.call(n);Is=!0,r&&typeof r.catch=="function"&&r.catch(()=>{Is=!1})}catch{Is=!1}}setTimeout(os,80)}function sd(){if(document.body.classList.remove("is-zen-preview"),Is=!1,id()){let i=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen;if(i)try{let e=i.call(document);e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}setTimeout(os,80)}wm&&(wm.onclick=()=>{document.body.classList.contains("is-zen-preview")?sd():mv()});Sm&&(Sm.onclick=()=>sd());var Ym=()=>{!id()&&Is&&document.body.classList.contains("is-zen-preview")&&(document.body.classList.remove("is-zen-preview"),Is=!1),setTimeout(os,80)};document.addEventListener("fullscreenchange",Ym);document.addEventListener("webkitfullscreenchange",Ym);window.addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("is-zen-preview")&&sd()});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),Me.keys[e]=!0,Me.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),Me.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function os(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;Ct.aspect=t,Ot==="walk"&&Me.firstPerson||(Ct.fov=t<.85?52:42),Ct.updateProjectionMatrix(),zt.setSize(i,e),zt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Xm(!0)}window.addEventListener("resize",os);window.addEventListener("orientationchange",()=>{setTimeout(os,120),setTimeout(os,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",os);os();async function gv(){Ei=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(Ei)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let a=await r.json();if(a&&a.ok&&a.overrides){let o=a.overrides;Object.keys(o.buildings||{}).length+(o.deletedIds||[]).length>0&&(e=fv(Ei,o),t=!0)}}}catch{}let n=localStorage.getItem(Fu);if(n&&!t)try{it=JSON.parse(n)}catch{it=e}else if(it=e,t)try{localStorage.setItem(Fu,JSON.stringify(it))}catch{}BM(it),NM(),FM(),rv(),Uc(),Om(),Qt.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),Vm()}gv().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});xv();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
