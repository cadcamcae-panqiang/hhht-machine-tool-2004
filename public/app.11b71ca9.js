(()=>{var ki=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var r0=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function a0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=to("canvas");return i.style.display="block",i}function jh(...i){let e="THREE."+i.shift();no?no("log",e,...i):console.log(e,...i)}function kf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=kf(i);let e="THREE."+i.shift();if(no)no("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=kf(i);let e="THREE."+i.shift();if(no)no("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Go(...i){let e=i.join(" ");e in Mu||(Mu[e]=!0,it(...i))}function zf(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function c0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function h0(i,e,t){return i!==e?(t-i)/(e-i):0}function Vo(i,e,t){return(1-t)*i+t*e}function d0(i,e,t,n){return Vo(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(Qh(i,e*2)-e)}function f0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function m0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g0(i,e){return i+Math.random()*(e-i)}function x0(i){return i*(.5-Math.random())}function y0(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _0(i){return i*Ks}function E0(i){return i*io}function M0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ed(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function v0(i,e,t,n,s){let o=Math.cos,a=Math.sin,r=o(t/2),l=a(t/2),c=o((e+n)/2),h=a((e+n)/2),f=o((e-n)/2),d=a((e-n)/2),u=o((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(r*h,l*f,l*d,r*c);break;case"YZY":i.set(l*d,r*h,l*f,r*c);break;case"ZXZ":i.set(l*f,l*d,r*h,r*c);break;case"XZX":i.set(r*h,l*g,l*u,r*c);break;case"YXY":i.set(l*u,r*h,l*g,r*c);break;case"ZYZ":i.set(l*g,l*u,r*h,r*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function td(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(i,e){if(e.constructor===Float32Array)return i;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wf(i,e){if(e.constructor===Float32Array)return i;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function w0(){let i={enabled:!0,workingColorSpace:qo,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===At&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?$o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qo]:{primaries:e,whitePoint:n,transfer:$o,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:At,toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Yc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function ih(i,e,t,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){hs.fromArray(i,o);let r=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}function k0(i,e,t,n,s,o,a,r){let l;if(e.side===Cn?l=n.intersectTriangle(a,o,s,!0,r):l=n.intersectTriangle(s,o,a,e.side===Ki,r),l===null)return null;xa.copy(r),xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ya(i,e,t,n,s,o,a,r,l,c){i.getVertexPosition(r,fa),i.getVertexPosition(l,pa),i.getVertexPosition(c,ma);let h=k0(i,e,t,n,fa,pa,ma,Bu);if(h){let f=new F;Si.getBarycoord(Bu,fa,pa,ma,f),s&&(h.uv=Si.getInterpolatedAttribute(s,r,l,c,f,new Re)),o&&(h.uv1=Si.getInterpolatedAttribute(o,r,l,c,f,new Re)),a&&(h.normal=Si.getInterpolatedAttribute(a,r,l,c,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:r,b:l,c,normal:new F,materialIndex:0};Si.getNormal(fa,pa,ma,d.normal),h.face=d,h.barycoord=f}return h}function Ma(i,e,t,n,s,o,a){let r=i.geometry.attributes.position;if(Ja.fromBufferAttribute(r,s),Ka.fromBufferAttribute(r,o),t.distanceSqToSegment(Ja,Ka,ch,Ou)>n)return;ch.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ch);if(!(c<e.near||c>e.far))return{distance:c,point:Ou.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Vu(i,e,t,n,s,o,a){let r=_h.distanceSqToPoint(i);if(r<t){let l=new F;_h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function id(){let i=0,e=0,t=0,n=0;function s(o,a,r,l){i=o,e=r,t=-3*o+3*a-2*r-l,n=2*o-2*a+r+l}return{initCatmullRom:function(o,a,r,l,c){s(a,r,c*(r-o),c*(l-a))},initNonuniformCatmullRom:function(o,a,r,l,c,h,f){let d=(a-o)/c-(r-o)/(c+h)+(r-a)/h,u=(r-a)/h-(l-a)/(h+f)+(l-r)/f;d*=h,u*=h,s(a,r,d,u)},calc:function(o){let a=o*o,r=a*o;return i+e*o+t*a+n*r}}}function Yu(i,e,t,n,s){let o=(n-e)*.5,a=(s-t)*.5,r=i*i,l=i*r;return(2*t-2*n+o+a)*l+(-3*t+3*n-2*o-a)*r+o*i+t}function G0(i,e){let t=1-i;return t*t*e}function V0(i,e){return 2*(1-i)*i*e}function W0(i,e){return i*i*e}function Wo(i,e,t,n){return G0(i,e)+V0(i,t)+W0(i,n)}function X0(i,e){let t=1-i;return t*t*t*e}function Y0(i,e){let t=1-i;return 3*t*t*i*e}function q0(i,e){return 3*(1-i)*i*i*e}function $0(i,e){return i*i*i*e}function Xo(i,e,t,n,s){return X0(i,e)+Y0(i,t)+q0(i,n)+$0(i,s)}function Z0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,o=Yf(i,0,s,t,!0),a=[];if(!o||o.next===o.prev)return a;let r,l,c;if(n&&(o=eg(i,e,o,t)),i.length>80*t){r=i[0],l=i[1];let h=r,f=l;for(let d=t;d<s;d+=t){let u=i[d],g=i[d+1];u<r&&(r=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-r,f-l),c=c!==0?32767/c:0}return dr(o,a,t,r,l,c,0),a}function Yf(i,e,t,n,s){let o;if(s===dg(i,e,t,n)>0)for(let a=e;a<t;a+=n)o=qu(a/n|0,i[a],i[a+1],o);else for(let a=t-n;a>=e;a-=n)o=qu(a/n|0,i[a],i[a+1],o);return o&&uo(o,o.next)&&(fr(o),o=o.next),o}function ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(uo(t,t.next)||Xt(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function dr(i,e,t,n,s,o,a){if(!i)return;!a&&o&&og(i,n,s,o);let r=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(o?K0(i,n,s,o):J0(i)){e.push(l.i,i.i,c.i),fr(i),i=c.next,r=c.next;continue}if(i=c,i===r){a?a===1?(i=j0(ps(i),e),dr(i,e,t,n,s,o,2)):a===2&&Q0(i,e,t,n,s,o):dr(ps(i),e,t,n,s,o,1);break}}}function J0(i){let e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;let s=e.x,o=t.x,a=n.x,r=e.y,l=t.y,c=n.y,h=Math.min(s,o,a),f=Math.min(r,l,c),d=Math.max(s,o,a),u=Math.max(r,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&zo(s,r,o,l,a,c,g.x,g.y)&&Xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K0(i,e,t,n){let s=i.prev,o=i,a=i.next;if(Xt(s,o,a)>=0)return!1;let r=s.x,l=o.x,c=a.x,h=s.y,f=o.y,d=a.y,u=Math.min(r,l,c),g=Math.min(h,f,d),y=Math.max(r,l,c),p=Math.max(h,f,d),m=Mh(u,g,e,t,n),E=Mh(y,p,e,t,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=m&&x&&x.z<=E;){if(M.x>=u&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&zo(r,h,l,f,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&zo(r,h,l,f,c,d,x.x,x.y)&&Xt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=y&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&zo(r,h,l,f,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=E;){if(x.x>=u&&x.x<=y&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&zo(r,h,l,f,c,d,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function j0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!uo(n,s)&&$f(n,t,t.next,s)&&ur(n,s)&&ur(s,n)&&(e.push(n.i,t.i,s.i),fr(t),fr(t.next),t=i=s),t=t.next}while(t!==i);return ps(t)}function Q0(i,e,t,n,s,o){let a=i;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&lg(a,r)){let l=Zf(a,r);a=ps(a,a.next),l=ps(l,l.next),dr(a,e,t,n,s,o,0),dr(l,e,t,n,s,o,0);return}r=r.next}a=a.next}while(a!==i)}function eg(i,e,t,n){let s=[];for(let o=0,a=e.length;o<a;o++){let r=e[o]*n,l=o<a-1?e[o+1]*n:i.length,c=Yf(i,r,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ag(c))}s.sort(tg);for(let o=0;o<s.length;o++)t=ng(s[o],t);return t}function tg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ng(i,e){let t=ig(i,e);if(!t)return e;let n=Zf(t,i);return ps(n,n.next),ps(t,t.next)}function ig(i,e){let t=e,n=i.x,s=i.y,o=-1/0,a;if(uo(i,t))return t;do{if(uo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>o&&(o=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let r=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&qf(s<c?n:o,s,l,c,s<c?o:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);ur(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&sg(a,t)))&&(a=t,h=f)}t=t.next}while(t!==r);return a}function sg(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function og(i,e,t,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,rg(s)}function rg(i){let e,t=1;do{let n=i,s;i=null;let o=null;for(e=0;n;){e++;let a=n,r=0;for(let c=0;c<t&&(r++,a=a.nextZ,!!a);c++);let l=t;for(;r>0||l>0&&a;)r!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,r--):(s=a,a=a.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;n=a}o.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ag(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qf(i,e,t,n,s,o,a,r){return(s-a)*(e-r)>=(i-a)*(o-r)&&(i-a)*(n-r)>=(t-a)*(e-r)&&(t-a)*(o-r)>=(s-a)*(n-r)}function zo(i,e,t,n,s,o,a,r){return!(i===a&&e===r)&&qf(i,e,t,n,s,o,a,r)}function lg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!cg(i,e)&&(ur(i,e)&&ur(e,i)&&hg(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||uo(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function uo(i,e){return i.x===e.x&&i.y===e.y}function $f(i,e,t,n){let s=Aa(Xt(i,e,t)),o=Aa(Xt(i,e,n)),a=Aa(Xt(t,n,i)),r=Aa(Xt(t,n,e));return!!(s!==o&&a!==r||s===0&&Ra(i,t,e)||o===0&&Ra(i,n,e)||a===0&&Ra(t,i,n)||r===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Aa(i){return i>0?1:i<0?-1:0}function cg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$f(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ur(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function hg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zf(i,e){let t=bh(i.i,i.x,i.y),n=bh(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function qu(i,e,t,n){let s=bh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dg(i,e,t,n){let s=0;for(let o=e,a=t-n;o<t;o+=n)s+=(i[a]-i[o])*(i[o+1]+i[a+1]),a=o;return s}function $u(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function fg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function pg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ju(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let o=[];for(let a=0,r=s.length;a<r;a++)o[a]=s[a].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}function qs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kf(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function yg(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function _g(i,e,t,n,s){let o=(i-e)/(s-e);for(let a=0;a<8;a++){let r=Kf(o,e,t,n,s)-i;if(Math.abs(r)<1e-10)break;let l=yg(o,e,t,n,s);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-r/l))}return o}function Ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ju(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function Qu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function rf(i,e){return i.distance-e.distance}function Sh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let a=0,r=o.length;a<r;a++)Sh(o[a],e,t,!0)}}function ad(i,e,t,n){let s=Ag(n);switch(t){case Xh:return i*e;case qh:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case Cl:return i*e*2/s.components*s.byteLength;case Yh:return i*e*3/s.components*s.byteLength;case ni:return i*e*4/s.components*s.byteLength;case Pl:return i*e*4/s.components*s.byteLength;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Il:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Bl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Dr:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nr:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(i){switch(i){case In:case zh:return{byteLength:1,components:1};case Eo:case Gh:case ti:return{byteLength:2,components:1};case Sl:case Rl:return{byteLength:2,components:4};case Qn:case Tl:case ei:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var jn,An,af,Ah,lf,Rr,El,xo,Ki,Cn,qt,ms,yo,Ch,Ph,Ih,cf,gs,hf,df,uf,ff,pf,mf,gf,xf,Lh,Hh,yf,_f,Ef,Mf,bf,vf,wf,Tf,Sf,Ba,Ua,Fa,Qs,Oa,ka,za,Ga,Ml,Rf,Af,ui,Dh,Nh,Bh,Ar,Uh,Fh,Oh,kh,xs,_o,bl,vl,ci,Pn,Va,hn,Cf,Cr,Rn,wl,Hi,In,zh,Gh,Eo,Tl,Qn,ei,ti,Sl,Rl,ys,Vh,Wh,Xh,Yh,ni,Ai,Di,qh,Al,ji,Cl,Pl,Pr,Ir,Lr,Hr,Il,Ll,Hl,Dl,Nl,Bl,Ul,Fl,Ol,Dr,kl,zl,Gl,Vl,Wl,Xl,Yl,ql,$l,Zl,Jl,Kl,jl,Ql,ec,tc,nc,ic,sc,oc,Nr,rc,Yo,Wa,Ha,mh,gh,xh,yh,Pf,ac,If,Ni,ut,qo,$o,At,Da,Lf,Hf,Df,Nf,$h,Bf,Uf,Zh,Jh,Ff,Kh,Yn,eo,Mu,no,Gf,Kn,yn,bu,Ks,io,nd,ld,Re,Un,cd,F,Wc,vu,hd,at,Xc,wu,Tu,Mt,Us,Xa,T0,so,S0,qc,En,dd,zt,Ya,Fn,Zo,qa,_l,Lt,Fs,$n,R0,A0,zi,ia,Dn,Su,Ru,Ci,oo,C0,Au,Os,Mi,sa,Bo,P0,I0,Cu,Pu,Iu,Lu,L0,ks,$c,dn,Le,H0,ro,Xf,Gi,oa,et,_n,Jo,Ko,Zn,bi,Jc,vi,zs,Gs,Hu,Kc,jc,Qc,eh,th,nh,Si,Pi,wi,Jn,ra,Vs,Ws,Xs,Vi,Wi,cs,Uo,aa,la,hs,Kt,ca,D0,cn,jo,Qo,bt,N0,Fo,sh,Yi,B0,Xn,oh,Ys,Nn,Oo,ln,Yt,rh,U0,F0,Bn,O0,hi,Ti,ah,ha,da,Ii,Nt,Du,ds,ua,Nu,fa,pa,ma,lh,ga,Bu,xa,S,$a,us,z0,_a,qi,Uu,Za,fs,Ja,Ka,Fu,ko,Ea,ch,Ou,ja,ku,zu,ao,lo,Gu,_h,ba,va,er,tr,St,Li,nr,ir,J,he,en,sr,fn,wa,Ta,hh,Sa,or,On,co,Qa,Wu,Xu,dh,uh,fh,ho,rr,el,ar,tl,lr,nl,cr,Eh,il,hr,Mn,vh,li,kn,ug,pr,Ht,fo,mr,ot,bn,Jf,gg,xg,di,sl,B,ol,rl,$i,al,ll,cl,hl,zn,Zi,dl,ul,fl,gr,Ji,pl,Na,ml,jf,po,$s,gl,xr,yr,_r,ph,ef,tf,xl,Pa,Ia,ai,Er,Xi,nf,sf,Sn,Mr,wh,br,Zs,Js,mo,yl,od,Eg,rd,Mg,bg,vg,wg,Tg,Sg,Rg,Th,Ot,Rb,of,vr,wr,go,ud,Rh,La,Tr,Sr,fd=ki(()=>{jn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},An={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,Ah=1,lf=2,Rr=1,El=2,xo=3,Ki=0,Cn=1,qt=2,ms=0,yo=1,Ch=2,Ph=3,Ih=4,cf=5,gs=100,hf=101,df=102,uf=103,ff=104,pf=200,mf=201,gf=202,xf=203,Lh=204,Hh=205,yf=206,_f=207,Ef=208,Mf=209,bf=210,vf=211,wf=212,Tf=213,Sf=214,Ba=0,Ua=1,Fa=2,Qs=3,Oa=4,ka=5,za=6,Ga=7,Ml=0,Rf=1,Af=2,ui=0,Dh=1,Nh=2,Bh=3,Ar=4,Uh=5,Fh=6,Oh=7,kh=300,xs=301,_o=302,bl=303,vl=304,ci=1e3,Pn=1001,Va=1002,hn=1003,Cf=1004,Cr=1005,Rn=1006,wl=1007,Hi=1008,In=1009,zh=1010,Gh=1011,Eo=1012,Tl=1013,Qn=1014,ei=1015,ti=1016,Sl=1017,Rl=1018,ys=1020,Vh=35902,Wh=35899,Xh=1021,Yh=1022,ni=1023,Ai=1026,Di=1027,qh=1028,Al=1029,ji=1030,Cl=1031,Pl=1033,Pr=33776,Ir=33777,Lr=33778,Hr=33779,Il=35840,Ll=35841,Hl=35842,Dl=35843,Nl=36196,Bl=37492,Ul=37496,Fl=37488,Ol=37489,Dr=37490,kl=37491,zl=37808,Gl=37809,Vl=37810,Wl=37811,Xl=37812,Yl=37813,ql=37814,$l=37815,Zl=37816,Jl=37817,Kl=37818,jl=37819,Ql=37820,ec=37821,tc=36492,nc=36494,ic=36495,sc=36283,oc=36284,Nr=36285,rc=36286,Yo=2300,Wa=2301,Ha=2302,mh=2303,gh=2400,xh=2401,yh=2402,Pf=3200,ac=0,If=1,Ni="",ut="srgb",qo="srgb-linear",$o="linear",At="srgb",Da=7680,Lf=519,Hf=512,Df=513,Nf=514,$h=515,Bf=516,Uf=517,Zh=518,Jh=519,Ff=35044,Kh="300 es",Yn=2e3,eo=2001;Mu={},no=null;Gf={[Ba]:Ba,[Fa]:za,[Oa]:Oa,[Qs]:ka,[Ua]:Ua,[za]:Fa,[Ga]:Ga,[ka]:Qs},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,Ks=Math.PI/180,io=180/Math.PI;nd={DEG2RAD:Ks,RAD2DEG:io,generateUUID:_s,clamp:pt,euclideanModulo:Qh,mapLinear:c0,inverseLerp:h0,lerp:Vo,damp:d0,pingpong:u0,smoothstep:f0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:x0,seededRandom:y0,degToRad:_0,radToDeg:E0,isPowerOfTwo:M0,ceilPowerOfTwo:b0,floorPowerOfTwo:ed,setQuaternionFromProperEuler:v0,normalize:Wf,denormalize:Vf},ld=class ld{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*s+e.x,this.y=o*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ld.prototype.isVector2=!0;Re=ld,Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,a,r){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=o[a+0],u=o[a+1],g=o[a+2],y=o[a+3];if(f!==y||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*y;p<0&&(d=-d,u=-u,g=-g,y=-y,p=-p);let m=1-r;if(p<.9995){let E=Math.acos(p),M=Math.sin(E);m=Math.sin(m*E)/M,r=Math.sin(r*E)/M,l=l*m+d*r,c=c*m+u*r,h=h*m+g*r,f=f*m+y*r}else{l=l*m+d*r,c=c*m+u*r,h=h*m+g*r,f=f*m+y*r;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,a){let r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=o[a],d=o[a+1],u=o[a+2],g=o[a+3];return e[t]=r*g+h*f+l*u-c*d,e[t+1]=l*g+h*d+c*f-r*u,e[t+2]=c*g+h*u+r*d-l*f,e[t+3]=h*g-r*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),f=r(o/2),d=l(n/2),u=l(s/2),g=l(o/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],a=t[1],r=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+r+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(o-c)*u,this._z=(a-s)*u}else if(n>r&&n>f){let u=2*Math.sqrt(1+n-r-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(o+c)/u}else if(r>f){let u=2*Math.sqrt(1+r-n-f);this._w=(o-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-r);this._w=(a-s)/u,this._x=(o+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,a=e._w,r=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*r+s*c-o*l,this._y=s*h+a*l+o*r-n*c,this._z=o*h+a*c+n*l-s*r,this._w=a*h-n*r-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,a=e._w,r=this.dot(e);r<0&&(n=-n,s=-s,o=-o,a=-a,r=-r);let l=1-t;if(r<.9995){let c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+o*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*s-r*n),h=2*(r*t-o*s),f=2*(o*n-a*t);return this.x=t+l*c+a*f-r*h,this.y=n+l*h+r*c-o*f,this.z=s+l*f+o*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,a=t.x,r=t.y,l=t.z;return this.x=s*l-o*r,this.y=o*a-n*l,this.z=n*r-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;F=cd,Wc=new F,vu=new Un,hd=class hd{constructor(e,t,n,s,o,a,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,r,l,c)}set(e,t,n,s,o,a,r,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=r,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,a=n[0],r=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],y=s[0],p=s[3],m=s[6],E=s[1],M=s[4],x=s[7],v=s[2],w=s[5],_=s[8];return o[0]=a*y+r*E+l*v,o[3]=a*p+r*M+l*w,o[6]=a*m+r*x+l*_,o[1]=c*y+h*E+f*v,o[4]=c*p+h*M+f*w,o[7]=c*m+h*x+f*_,o[2]=d*y+u*E+g*v,o[5]=d*p+u*M+g*w,o[8]=d*m+u*x+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*r*c-n*o*h+n*r*l+s*o*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],f=h*a-r*c,d=r*l-h*o,u=c*o-a*l,g=t*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(r*n-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*o-r*t)*y,e[6]=u*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*o)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,a,r){let l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*a+c*r)+a+e,-s*c,s*l,-s*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return Go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return Go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return Go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hd.prototype.isMatrix3=!0;at=hd,Xc=new at,wu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt=w0();Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Us===void 0&&(Us=to("canvas")),Us.width=e.width,Us.height=e.height;let s=Us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=Ri(o[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T0=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(Yc(s[a].image)):o.push(Yc(s[a]))}else o=Yc(s);n.url=o}return t||(e.images[this.uuid]=n),n}};S0=0,qc=new F,En=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,o=Rn,a=Hi,r=ni,l=In,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=_s(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=kh;En.DEFAULT_ANISOTROPY=1;dd=class dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,x=(u+1)/2,v=(m+1)/2,w=(h+d)/4,_=(f+y)/4,b=(g+p)/4;return M>x&&M>v?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=_/n):x>v?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=w/s,o=b/s):v<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(v),n=_/o,s=b/o),this.set(n,s,o,t),this}let E=Math.sqrt((p-g)*(p-g)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(f-y)/E,this.z=(d-h)/E,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dd.prototype.isVector4=!0;zt=dd,Ya=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new En({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new so(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zo=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qa=class extends En{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_l=class _l{constructor(e,t,n,s,o,a,r,l,c,h,f,d,u,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,r,l,c,h,f,d,u,g,y,p)}set(e,t,n,s,o,a,r,l,c,h,f,d,u,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=o,m[5]=a,m[9]=r,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _l().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),o=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,a=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){let d=a*h,u=a*f,g=r*h,y=r*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+g*c,t[5]=d-y*c,t[9]=-r*l,t[2]=y-d*c,t[6]=g+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,g=c*h,y=c*f;t[0]=d+y*r,t[4]=g*r-u,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-r,t[2]=u*r-g,t[6]=y+d*r,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,g=c*h,y=c*f;t[0]=d-y*r,t[4]=-a*f,t[8]=g+u*r,t[1]=u+g*r,t[5]=a*h,t[9]=y-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*f,g=r*h,y=r*f;t[0]=l*h,t[4]=g*c-u,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=u*c-g,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,g=r*l,y=r*c;t[0]=l*h,t[4]=y-d*f,t[8]=g*f+u,t[1]=f,t[5]=a*h,t[9]=-r*h,t[2]=-c*h,t[6]=u*f+g,t[10]=d-y*f}else if(e.order==="XZY"){let d=a*l,u=a*c,g=r*l,y=r*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+y,t[5]=a*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=r*h,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,A0)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),zi.crossVectors(n,Dn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),zi.crossVectors(n,Dn)),zi.normalize(),ia.crossVectors(Dn,zi),s[0]=zi.x,s[4]=ia.x,s[8]=Dn.x,s[1]=zi.y,s[5]=ia.y,s[9]=Dn.y,s[2]=zi.z,s[6]=ia.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,a=n[0],r=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],y=n[6],p=n[10],m=n[14],E=n[3],M=n[7],x=n[11],v=n[15],w=s[0],_=s[4],b=s[8],C=s[12],A=s[1],I=s[5],H=s[9],z=s[13],L=s[2],U=s[6],q=s[10],D=s[14],K=s[3],N=s[7],O=s[11],W=s[15];return o[0]=a*w+r*A+l*L+c*K,o[4]=a*_+r*I+l*U+c*N,o[8]=a*b+r*H+l*q+c*O,o[12]=a*C+r*z+l*D+c*W,o[1]=h*w+f*A+d*L+u*K,o[5]=h*_+f*I+d*U+u*N,o[9]=h*b+f*H+d*q+u*O,o[13]=h*C+f*z+d*D+u*W,o[2]=g*w+y*A+p*L+m*K,o[6]=g*_+y*I+p*U+m*N,o[10]=g*b+y*H+p*q+m*O,o[14]=g*C+y*z+p*D+m*W,o[3]=E*w+M*A+x*L+v*K,o[7]=E*_+M*I+x*U+v*N,o[11]=E*b+M*H+x*q+v*O,o[15]=E*C+M*z+x*D+v*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],a=e[1],r=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],g=e[3],y=e[7],p=e[11],m=e[15],E=l*u-c*d,M=r*u-c*f,x=r*d-l*f,v=a*u-c*h,w=a*d-l*h,_=a*f-r*h;return t*(y*E-p*M+m*x)-n*(g*E-p*v+m*w)+s*(g*M-y*v+m*_)-o*(g*x-y*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],a=e[5],r=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-r*c)-n*(o*h-r*l)+s*(o*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],g=e[12],y=e[13],p=e[14],m=e[15],E=t*r-n*a,M=t*l-s*a,x=t*c-o*a,v=n*l-s*r,w=n*c-o*r,_=s*c-o*l,b=h*y-f*g,C=h*p-d*g,A=h*m-u*g,I=f*p-d*y,H=f*m-u*y,z=d*m-u*p,L=E*z-M*H+x*I+v*A-w*C+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=(r*z-l*H+c*I)*U,e[1]=(s*H-n*z-o*I)*U,e[2]=(y*_-p*w+m*v)*U,e[3]=(d*w-f*_-u*v)*U,e[4]=(l*A-a*z-c*C)*U,e[5]=(t*z-s*A+o*C)*U,e[6]=(p*x-g*_-m*M)*U,e[7]=(h*_-d*x+u*M)*U,e[8]=(a*H-r*A+c*b)*U,e[9]=(n*A-t*H-o*b)*U,e[10]=(g*w-y*x+m*E)*U,e[11]=(f*x-h*w-u*E)*U,e[12]=(r*C-a*I-l*b)*U,e[13]=(t*I-n*C+s*b)*U,e[14]=(y*M-g*v-p*E)*U,e[15]=(h*v-f*M+d*E)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,a=e.x,r=e.y,l=e.z,c=o*a,h=o*r;return this.set(c*a+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*a,0,c*l-s*r,h*l+s*a,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,a){return this.set(1,n,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,a=t._y,r=t._z,l=t._w,c=o+o,h=a+a,f=r+r,d=o*c,u=o*h,g=o*f,y=a*h,p=a*f,m=r*f,E=l*c,M=l*h,x=l*f,v=n.x,w=n.y,_=n.z;return s[0]=(1-(y+m))*v,s[1]=(u+x)*v,s[2]=(g-M)*v,s[3]=0,s[4]=(u-x)*w,s[5]=(1-(d+m))*w,s[6]=(p+E)*w,s[7]=0,s[8]=(g+M)*_,s[9]=(p-E)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),r=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();o<0&&(a=-a),$n.copy(this);let c=1/a,h=1/r,f=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,t.setFromRotationMatrix($n),n.x=a,n.y=r,n.z=l,this}makePerspective(e,t,n,s,o,a,r=Yn,l=!1){let c=this.elements,h=2*o/(t-e),f=2*o/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),g,y;if(l)g=o/(a-o),y=a*o/(a-o);else if(r===Yn)g=-(a+o)/(a-o),y=-2*a*o/(a-o);else if(r===eo)g=-a/(a-o),y=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,a,r=Yn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),g,y;if(l)g=1/(a-o),y=a/(a-o);else if(r===Yn)g=-2/(a-o),y=-(a+o)/(a-o);else if(r===eo)g=-1/(a-o),y=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};_l.prototype.isMatrix4=!0;Lt=_l,Fs=new F,$n=new Lt,R0=new F(0,0,0),A0=new F(1,1,1),zi=new F,ia=new F,Dn=new F,Su=new Lt,Ru=new Un,Ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],a=s[4],r=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(r,u));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,u),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C0=0,Au=new F,Os=new Un,Mi=new Lt,sa=new F,Bo=new F,P0=new F,I0=new Un,Cu=new F(1,0,0),Pu=new F(0,1,0),Iu=new F(0,0,1),Lu={type:"added"},L0={type:"removed"},ks={type:"childadded",child:null},$c={type:"childremoved",child:null},dn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ci,n=new Un,s=new F(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new at}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sa.copy(e):sa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Bo,sa,this.up):Mi.lookAt(sa,Bo,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Mi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),ks.child=e,this.dispatchEvent(ks),ks.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L0),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,I0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let a=0,r=o.length;a<r;a++)o[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(o(e.materials,this.material[l]));s.material=r}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];s.animations.push(o(e.animations,l))}}if(t){let r=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),g=a(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){let l=[];for(let c in r){let h=r[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};dn.DEFAULT_UP=new F(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Le=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H0={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,a=null,r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},oa={h:0,s:0,l:0};et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Qh(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=Zc(a,o,e+1/3),this.g=Zc(a,o,e),this.b=Zc(a,o,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=ut){function n(o){o!==void 0&&parseFloat(o)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){let n=Xf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Mt.workingToColorSpace(_n.copy(this),e),Math.round(pt(_n.r*255,0,255))*65536+Math.round(pt(_n.g*255,0,255))*256+Math.round(pt(_n.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,o=_n.b,a=Math.max(n,s,o),r=Math.min(n,s,o),l,c,h=(r+a)/2;if(r===a)l=0,c=0;else{let f=a-r;switch(c=h<=.5?f/(a+r):f/(2-a-r),a){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ut){Mt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(oa);let n=Vo(Gi.h,oa.h,t),s=Vo(Gi.s,oa.s,t),o=Vo(Gi.l,oa.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new et;et.NAMES=Xf;Jo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ko=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new F,bi=new F,Jc=new F,vi=new F,zs=new F,Gs=new F,Hu=new F,Kc=new F,jc=new F,Qc=new F,eh=new zt,th=new zt,nh=new zt,Si=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Zn.subVectors(s,t),bi.subVectors(n,t),Jc.subVectors(e,t);let a=Zn.dot(Zn),r=Zn.dot(bi),l=Zn.dot(Jc),c=bi.dot(bi),h=bi.dot(Jc),f=a*c-r*r;if(f===0)return o.set(0,0,0),null;let d=1/f,u=(c*l-r*h)*d,g=(a*h-r*l)*d;return o.set(1-u-g,g,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,o,a,r,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(r,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,o,a){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,n),nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eh,o.x),a.addScaledVector(th,o.y),a.addScaledVector(nh,o.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),bi.subVectors(e,t),Zn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,a,r;zs.subVectors(s,n),Gs.subVectors(o,n),Kc.subVectors(e,n);let l=zs.dot(Kc),c=Gs.dot(Kc);if(l<=0&&c<=0)return t.copy(n);jc.subVectors(e,s);let h=zs.dot(jc),f=Gs.dot(jc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(zs,a);Qc.subVectors(e,o);let u=zs.dot(Qc),g=Gs.dot(Qc);if(g>=0&&u<=g)return t.copy(o);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return r=c/(c-g),t.copy(n).addScaledVector(Gs,r);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return Hu.subVectors(o,s),r=(f-h)/(f-h+(u-g)),t.copy(s).addScaledVector(Hu,r);let m=1/(p+y+d);return a=y*m,r=d*m,t.copy(n).addScaledVector(zs,a).addScaledVector(Gs,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(o,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Uo),aa.subVectors(this.max,Uo),Vs.subVectors(e.a,Uo),Ws.subVectors(e.b,Uo),Xs.subVectors(e.c,Uo),Vi.subVectors(Ws,Vs),Wi.subVectors(Xs,Ws),cs.subVectors(Vs,Xs);let t=[0,-Vi.z,Vi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Vi.z,0,-Vi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Vi.y,Vi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return!ih(t,Vs,Ws,Xs,aa)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,Vs,Ws,Xs,aa))?!1:(la.crossVectors(Vi,Wi),t=[la.x,la.y,la.z],ih(t,Vs,Ws,Xs,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,ra=new Pi,Vs=new F,Ws=new F,Xs=new F,Vi=new F,Wi=new F,cs=new F,Uo=new F,aa=new F,la=new F,hs=new F;Kt=new F,ca=new Re,D0=0,cn=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.array)}},jo=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qo=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bt=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=new Pi,Fo=new F,sh=new F,Yi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N0.setFromPoints(e).getCenter(n);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);let t=Fo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(sh)),this.expandByPoint(Fo.copy(e.center).sub(sh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},B0=0,Xn=new Lt,oh=new dn,Ys=new F,Nn=new Pi,Oo=new Pi,ln=new F,Yt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new at().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let r=t[o];Oo.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(Nn.min,Oo.min),Nn.expandByPoint(ln),ln.addVectors(Nn.max,Oo.max),Nn.expandByPoint(ln)):(Nn.expandByPoint(Oo.min),Nn.expandByPoint(Oo.max))}Nn.getCenter(n);let s=0;for(let o=0,a=e.count;o<a;o++)ln.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(ln));if(t)for(let o=0,a=t.length;o<a;o++){let r=t[o],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)ln.fromBufferAttribute(r,c),l&&(Ys.fromBufferAttribute(e,c),ln.add(Ys)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let r=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)r[C]=new F,l[C]=new F;let h=new F,f=new F,d=new F,u=new Re,g=new Re,y=new Re,p=new F,m=new F;function E(C,A,I){c[C]=c[A]=c[I]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,I),u.fromBufferAttribute(o,C),g.fromBufferAttribute(o,A),y.fromBufferAttribute(o,I),f.sub(h),d.sub(h),g.sub(u),y.sub(u);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(H),m.copy(d).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(H),r[C].add(p),r[A].add(p),r[I].add(p),l[C].add(m),l[A].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,A=M.length;C<A;++C){let I=M[C],H=I.start,z=I.count;for(let L=H,U=H+z;L<U;L+=3)E(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let x=new F,v=new F,w=new F,_=new F;function b(C){w.fromBufferAttribute(s,C),_.copy(w);let A=r[C];x.copy(A),x.sub(w.multiplyScalar(w.dot(A))).normalize(),v.crossVectors(_,A);let H=v.dot(l[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,H)}for(let C=0,A=n.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new F,o=new F,a=new F,r=new F,l=new F,c=new F,h=new F,f=new F;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,o),f.subVectors(s,o),h.cross(f),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),r.add(h),l.add(h),c.add(h),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),o.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,o),f.subVectors(s,o),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(r,l){let c=r.array,h=r.itemSize,f=r.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let y=0,p=l.length;y<p;y++){r.isInterleavedBufferAttribute?u=l[y]*r.data.stride+r.offset:u=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[u++]}return new cn(d,h,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let r in s){let l=s[r],c=e(l,n);t.setAttribute(r,c)}let o=this.morphAttributes;for(let r in o){let l=[],c=o[r];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let r=0,l=a.length;r<l;r++){let c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let o=e.morphAttributes;for(let c in o){let h=[],f=o[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new F,U0=new F,F0=new at,Bn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(rh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F0.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},O0=0,hi=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=yo,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lh,this.blendDst=Hh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let a=[];for(let r in o){let l=o[r];delete l.metadata,a.push(l)}return a}if(t){let o=s(e.textures),a=s(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=new F,ah=new F,ha=new F,da=new F,Ii=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ah.copy(e).add(t).multiplyScalar(.5),ha.copy(t).sub(e).normalize(),da.copy(this.origin).sub(ah);let o=e.distanceTo(t)*.5,a=-this.direction.dot(ha),r=da.dot(this.direction),l=-da.dot(ha),c=da.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-r,d=a*r-l,g=o*h,f>=0)if(d>=-g)if(d<=g){let y=1/h;f*=y,d*=y,u=f*(f+a*d+2*r)+d*(a*f+d+2*l)+c}else d=o,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*l)+c;else d=-o,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*o+r)),d=f>0?-o:Math.min(Math.max(-o,-l),o),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-o,-l),o),u=d*(d+2*l)+c):(f=Math.max(0,-(a*o+r)),d=f>0?o:Math.min(Math.max(-o,-l),o),u=-f*f+d*(d+2*l)+c);else d=a>0?-o:o,f=Math.max(0,-(a*d+r)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ah).addScaledVector(ha,d),u}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,o=e.radius*e.radius;if(s>o)return null;let a=Math.sqrt(o-s),r=n-a,l=n+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,a,r,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),f>=0?(r=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(r=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,o){let a=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,f=e.x-a.x,d=e.y-a.y,u=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,E=n.y-a.y,M=n.z-a.z,x=Math.abs(l),v=Math.abs(c),w=Math.abs(h),_,b,C,A,I,H,z,L,U,q,D,K;if(x>=v&&x>=w?(C=l,H=f,U=g,K=m,l>=0?(_=c,b=h,A=d,I=u,z=y,L=p,q=E,D=M):(_=h,b=c,A=u,I=d,z=p,L=y,q=M,D=E)):v>=w?(C=c,H=d,U=y,K=E,c>=0?(_=h,b=l,A=u,I=f,z=p,L=g,q=M,D=m):(_=l,b=h,A=f,I=u,z=g,L=p,q=m,D=M)):(C=h,H=u,U=p,K=M,h>=0?(_=l,b=c,A=f,I=d,z=g,L=y,q=m,D=E):(_=c,b=l,A=d,I=f,z=y,L=g,q=E,D=m)),C===0)return null;let N=_/C,O=b/C,W=1/C,Z=A-N*H,se=I-O*H,G=z-N*U,oe=L-O*U,ce=q-N*K,ge=D-O*K,me=ce*oe-ge*G,Pe=Z*ge-se*ce,We=G*se-oe*Z;if(s){if(me<0||Pe<0||We<0)return null}else if((me<0||Pe<0||We<0)&&(me>0||Pe>0||We>0))return null;let Ee=me+Pe+We;if(Ee===0)return null;let Me=W*(me*H+Pe*U+We*K);return(Ee>0?Me<0:Me>0)?null:this.at(Me/Ee,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Du=new Lt,ds=new Ii,ua=new Yi,Nu=new F,fa=new F,pa=new F,ma=new F,lh=new F,ga=new F,Bu=new F,xa=new F,S=class extends dn{constructor(e=new Yt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let r=this.morphTargetInfluences;if(o&&r){ga.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=r[l],f=o[l];h!==0&&(lh.fromBufferAttribute(f,e),a?ga.addScaledVector(lh,h):ga.addScaledVector(lh.sub(t),h))}t.add(ga)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(o),ds.copy(e.ray).recast(e.near),!(ua.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ua,Nu)===null||ds.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Du.copy(o).invert(),ds.copy(e.ray).applyMatrix4(Du),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,o=this.geometry,a=this.material,r=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,u=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],E=Math.max(p.start,u.start),M=Math.min(r.count,Math.min(p.start+p.count,u.start+u.count));for(let x=E,v=M;x<v;x+=3){let w=r.getX(x),_=r.getX(x+1),b=r.getX(x+2);s=ya(this,m,e,n,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(r.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let E=r.getX(p),M=r.getX(p+1),x=r.getX(p+2);s=ya(this,a,e,n,c,h,f,E,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let p=d[g],m=a[p.materialIndex],E=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=E,v=M;x<v;x+=3){let w=x,_=x+1,b=x+2;s=ya(this,m,e,n,c,h,f,w,_,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let p=g,m=y;p<m;p+=3){let E=p,M=p+1,x=p+2;s=ya(this,a,e,n,c,h,f,E,M,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};$a=class extends En{constructor(e=null,t=1,n=1,s,o,a,r,l,c=hn,h=hn,f,d){super(null,a,r,l,c,h,s,o,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},us=new Yi,z0=new Re(.5,.5),_a=new F,qi=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,o=new Bn,a=new Bn){this.planes=[e,t,n,s,o,a]}set(e,t,n,s,o,a){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,o=e.elements,a=o[0],r=o[1],l=o[2],c=o[3],h=o[4],f=o[5],d=o[6],u=o[7],g=o[8],y=o[9],p=o[10],m=o[11],E=o[12],M=o[13],x=o[14],v=o[15];if(s[0].setComponents(c-a,u-h,m-g,v-E).normalize(),s[1].setComponents(c+a,u+h,m+g,v+E).normalize(),s[2].setComponents(c+r,u+f,m+y,v+M).normalize(),s[3].setComponents(c-r,u-f,m-y,v-M).normalize(),n)s[4].setComponents(l,d,p,x).normalize(),s[5].setComponents(c-l,u-d,m-p,v-x).normalize();else if(s[4].setComponents(c-l,u-d,m-p,v-x).normalize(),t===Yn)s[5].setComponents(c+l,u+d,m+p,v+x).normalize();else if(t===eo)s[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=z0.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uu=new Lt,Za=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];Uu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Uu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},fs=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ja=new F,Ka=new F,Fu=new Lt,ko=new Ii,Ea=new Yi,ch=new F,Ou=new F,ja=class extends dn{constructor(e=new Yt,t=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Ja.fromBufferAttribute(t,s-1),Ka.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Ka);e.setAttribute("lineDistance",new bt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=o,e.ray.intersectsSphere(Ea)===!1)return;Fu.copy(s).invert(),ko.copy(e.ray).applyMatrix4(Fu);let r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=u,p=g-1;y<p;y+=c){let m=h.getX(y),E=h.getX(y+1),M=Ma(this,e,ko,l,m,E,y);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(u),m=Ma(this,e,ko,l,y,p,g-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let y=u,p=g-1;y<p;y+=c){let m=Ma(this,e,ko,l,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=Ma(this,e,ko,l,g-1,u,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}};ku=new F,zu=new F,ao=class extends ja{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)ku.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ku.distanceTo(zu);e.setAttribute("lineDistance",new bt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new Lt,_h=new Ii,ba=new Yi,va=new F,er=class extends dn{constructor(e=new Yt,t=new lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=o,e.ray.intersectsSphere(ba)===!1)return;Gu.copy(s).invert(),_h.copy(e.ray).applyMatrix4(Gu);let r=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,y=u;g<y;g++){let p=c.getX(g);va.fromBufferAttribute(f,p),Vu(va,p,l,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let g=d,y=u;g<y;g++)va.fromBufferAttribute(f,g),Vu(va,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}};tr=class extends En{constructor(e=[],t=xs,n,s,o,a,r,l,c,h){super(e,t,n,s,o,a,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},St=class extends En{constructor(e,t,n,s,o,a,r,l,c){super(e,t,n,s,o,a,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Li=class extends En{constructor(e,t,n=Qn,s,o,a,r=hn,l=hn,c,h=Ai,f=1){if(h!==Ai&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,o,a,r,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nr=class extends Li{constructor(e,t=Qn,n=xs,s,o,a=hn,r=hn,l,c=Ai){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,o,a,r,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},J=class i extends Yt{constructor(e=1,t=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};let r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,a,o,0),g("z","y","x",1,-1,n,t,-e,a,o,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function g(y,p,m,E,M,x,v,w,_,b,C){let A=x/_,I=v/b,H=x/2,z=v/2,L=w/2,U=_+1,q=b+1,D=0,K=0,N=new F;for(let O=0;O<q;O++){let W=O*I-z;for(let Z=0;Z<U;Z++){let se=Z*A-H;N[y]=se*E,N[p]=W*M,N[m]=L,c.push(N.x,N.y,N.z),N[y]=0,N[p]=0,N[m]=w>0?1:-1,h.push(N.x,N.y,N.z),f.push(Z/_),f.push(1-O/b),D+=1}}for(let O=0;O<b;O++)for(let W=0;W<_;W++){let Z=d+W+U*O,se=d+W+U*(O+1),G=d+(W+1)+U*(O+1),oe=d+(W+1)+U*O;l.push(Z,se,oe),l.push(se,G,oe),K+=6}r.addGroup(u,K,C),u+=K,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},he=class i extends Yt{constructor(e=1,t=1,n=1,s=32,o=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:l};let c=this;s=Math.floor(s),o=Math.floor(o);let h=[],f=[],d=[],u=[],g=0,y=[],p=n/2,m=0;E(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function E(){let x=new F,v=new F,w=0,_=(t-e)/n;for(let b=0;b<=o;b++){let C=[],A=b/o,I=A*(t-e)+e;for(let H=0;H<=s;H++){let z=H/s,L=z*l+r,U=Math.sin(L),q=Math.cos(L);v.x=I*U,v.y=-A*n+p,v.z=I*q,f.push(v.x,v.y,v.z),x.set(U,_,q).normalize(),d.push(x.x,x.y,x.z),u.push(z,1-A),C.push(g++)}y.push(C)}for(let b=0;b<s;b++)for(let C=0;C<o;C++){let A=y[C][b],I=y[C+1][b],H=y[C+1][b+1],z=y[C][b+1];(e>0||C!==0)&&(h.push(A,I,z),w+=3),(t>0||C!==o-1)&&(h.push(I,H,z),w+=3)}c.addGroup(m,w,0),m+=w}function M(x){let v=g,w=new Re,_=new F,b=0,C=x===!0?e:t,A=x===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,p*A,0),d.push(0,A,0),u.push(.5,.5),g++;let I=g;for(let H=0;H<=s;H++){let L=H/s*l+r,U=Math.cos(L),q=Math.sin(L);_.x=C*q,_.y=p*A,_.z=C*U,f.push(_.x,_.y,_.z),d.push(0,A,0),w.x=U*.5+.5,w.y=q*.5*A+.5,u.push(w.x,w.y),g++}for(let H=0;H<s;H++){let z=v+H,L=I+H;x===!0?h.push(L,L+1,z):h.push(L+1,L,z),b+=3}c.addGroup(m,b,x===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},en=class i extends he{constructor(e=1,t=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sr=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],a=[];r(s),c(n),h(),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(o.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(E){let M=new F,x=new F,v=new F;for(let w=0;w<t.length;w+=3)u(t[w+0],M),u(t[w+1],x),u(t[w+2],v),l(M,x,v,E)}function l(E,M,x,v){let w=v+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let C=E.clone().lerp(x,b/w),A=M.clone().lerp(x,b/w),I=w-b;for(let H=0;H<=I;H++)H===0&&b===w?_[b][H]=C:_[b][H]=C.clone().lerp(A,H/I)}for(let b=0;b<w;b++)for(let C=0;C<2*(w-b)-1;C++){let A=Math.floor(C/2);C%2===0?(d(_[b][A+1]),d(_[b+1][A]),d(_[b][A])):(d(_[b][A+1]),d(_[b+1][A+1]),d(_[b+1][A]))}}function c(E){let M=new F;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(E),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function h(){let E=new F;for(let M=0;M<o.length;M+=3){E.x=o[M+0],E.y=o[M+1],E.z=o[M+2];let x=p(E)/2/Math.PI+.5,v=m(E)/Math.PI+.5;a.push(x,1-v)}g(),f()}function f(){for(let E=0;E<a.length;E+=6){let M=a[E+0],x=a[E+2],v=a[E+4],w=Math.max(M,x,v),_=Math.min(M,x,v);w>.9&&_<.1&&(M<.2&&(a[E+0]+=1),x<.2&&(a[E+2]+=1),v<.2&&(a[E+4]+=1))}}function d(E){o.push(E.x,E.y,E.z)}function u(E,M){let x=E*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function g(){let E=new F,M=new F,x=new F,v=new F,w=new Re,_=new Re,b=new Re;for(let C=0,A=0;C<o.length;C+=9,A+=6){E.set(o[C+0],o[C+1],o[C+2]),M.set(o[C+3],o[C+4],o[C+5]),x.set(o[C+6],o[C+7],o[C+8]),w.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),v.copy(E).add(M).add(x).divideScalar(3);let I=p(v);y(w,A+0,E,I),y(_,A+2,M,I),y(b,A+4,x,I)}}function y(E,M,x,v){v<0&&E.x===1&&(a[M]=E.x-1),x.x===0&&x.z===0&&(a[M]=v/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},fn=class i extends sr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wa=new F,Ta=new F,hh=new F,Sa=new Si,or=class extends Yt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),o=Math.cos(Ks*t),a=e.getIndex(),r=e.getAttribute("position"),l=a?a.count:r.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d=new Map,u=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:p,c:m}=Sa;if(y.fromBufferAttribute(r,c[0]),p.fromBufferAttribute(r,c[1]),m.fromBufferAttribute(r,c[2]),Sa.getNormal(hh),f[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,f[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let E=0;E<3;E++){let M=(E+1)%3,x=f[E],v=f[M],w=Sa[h[E]],_=Sa[h[M]],b=`${x}_${v}`,C=`${v}_${x}`,A=d.get(C);A?(hh.dot(A.normal)<=o&&(u.push(w.x,w.y,w.z),u.push(_.x,_.y,_.z)),d.set(C,null)):d.has(b)||d.set(b,{index0:c[E],index1:c[M],normal:hh.clone()})}}for(let g of d.values())if(g){let{index0:y,index1:p}=g;wa.fromBufferAttribute(r,y),Ta.fromBufferAttribute(r,p),u.push(wa.x,wa.y,wa.z),u.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new bt(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,o=n.length,a;t?a=t:a=e*n[o-1];let r=0,l=o-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-a,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(o-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let a=this.getPoint(s),r=this.getPoint(o),l=t||(a.isVector2?new Re:new F);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],o=[],a=[],r=new F,l=new Lt;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new F)}o[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],r),a[0].crossVectors(s[0],o[0]);for(let u=1;u<=e;u++){if(o[u]=o[u-1].clone(),a[u]=a[u-1].clone(),r.crossVectors(s[u-1],s[u]),r.length()>Number.EPSILON){r.normalize();let g=Math.acos(pt(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(l.makeRotationAxis(r,g))}a[u].crossVectors(s[u],o[u])}if(t===!0){let u=Math.acos(pt(o[0].dot(o[e]),-1,1));u/=e,s[0].dot(r.crossVectors(o[0],o[e]))>0&&(u=-u);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},co=class extends On{constructor(e=0,t=0,n=1,s=1,o=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,a=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(a?o=0:o=s),this.aClockwise===!0&&!a&&(o===s?o=-s:o=o-s);let r=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends co{constructor(e,t,n,s,o,a){super(e,t,n,n,s,o,a),this.isArcCurve=!0,this.type="ArcCurve"}};Wu=new F,Xu=new F,dh=new id,uh=new id,fh=new id,ho=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,o=s.length,a=(o-(this.closed?0:1))*e,r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/o)+1)*o:l===0&&r===o-1&&(r=o-2,l=1);let c,h;this.closed||r>0?c=s[(r-1)%o]:(Xu.subVectors(s[0],s[1]).add(s[0]),c=Xu);let f=s[r%o],d=s[(r+1)%o];if(this.closed||r+2<o?h=s[(r+2)%o]:(Wu.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Wu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),p<1e-4&&(p=y),dh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,y,p),uh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,y,p),fh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,y,p)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),uh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),fh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(dh.calc(l),uh.calc(l),fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};rr=class extends On{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Xo(e,s.x,o.x,a.x,r.x),Xo(e,s.y,o.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends On{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,o=this.v1,a=this.v2,r=this.v3;return n.set(Xo(e,s.x,o.x,a.x,r.x),Xo(e,s.y,o.y,a.y,r.y),Xo(e,s.z,o.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ar=class extends On{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends On{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends On{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,o=this.v1,a=this.v2;return n.set(Wo(e,s.x,o.x,a.x),Wo(e,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends On{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,o=this.v1,a=this.v2;return n.set(Wo(e,s.x,o.x,a.x),Wo(e,s.y,o.y,a.y),Wo(e,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cr=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,o=(s.length-1)*e,a=Math.floor(o),r=o-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Yu(r,l.x,c.x,h.x,f.x),Yu(r,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Eh=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:ho,CubicBezierCurve:rr,CubicBezierCurve3:el,EllipseCurve:co,LineCurve:ar,LineCurve3:tl,QuadraticBezierCurve:lr,QuadraticBezierCurve3:nl,SplineCurve:cr}),il=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=n){let a=s[o]-n,r=this.curves[o],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,o=this.curves;s<o.length;s++){let a=o[s],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hr=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ar(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let o=new lr(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,a){let r=new rr(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(o,a));return this.curves.push(r),this.currentPoint.set(o,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,a){let r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,s,o,a),this}absarc(e,t,n,s,o,a){return this.absellipse(e,t,n,n,s,o,a),this}ellipse(e,t,n,s,o,a,r,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,a,r,l),this}absellipse(e,t,n,s,o,a,r,l){let c=new co(e,t,n,s,o,a,r,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends hr{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new hr().fromJSON(s))}return this}};vh=class{static triangulate(e,t,n=2){return Z0(e,t,n)}},li=class i{static area(e){let t=e.length,n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],o=[];$u(e),Zu(n,e);let a=e.length;t.forEach($u);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Zu(n,t[l]);let r=vh.triangulate(n,s);for(let l=0;l<r.length;l+=3)o.push(r.slice(l,l+3));return o}};kn=class i extends Yt{constructor(e=new Mn([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],o=[];for(let r=0,l=e.length;r<l;r++){let c=e[r];a(c)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(o,2)),this.computeVertexNormals();function a(r){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:ug,M,x=!1,v,w,_,b;if(m){M=m.getSpacedPoints(h),x=!0,d=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(h,ne),w=new F,_=new F,b=new F}d||(p=0,u=0,g=0,y=0);let C=r.extractPoints(c),A=C.shape,I=C.holes;if(!li.isClockWise(A)){A=A.reverse();for(let ne=0,_e=I.length;ne<_e;ne++){let Q=I[ne];li.isClockWise(Q)&&(I[ne]=Q.reverse())}}function z(ne){let Q=10000000000000001e-36,we=ne[0];for(let Te=1;Te<=ne.length;Te++){let Ve=Te%ne.length,Ue=ne[Ve],je=Ue.x-we.x,Xe=Ue.y-we.y,ct=je*je+Xe*Xe,Y=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(we.x),Math.abs(we.y)),xt=Q*Y*Y;if(ct<=xt){ne.splice(Ve,1),Te--;continue}we=Ue}}z(A),I.forEach(z);let L=I.length,U=A;for(let ne=0;ne<L;ne++){let _e=I[ne];A=A.concat(_e)}function q(ne,_e,Q){return _e||rt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(_e,Q)}let D=A.length;function K(ne,_e,Q){let we,Te,Ve,Ue=ne.x-_e.x,je=ne.y-_e.y,Xe=Q.x-ne.x,ct=Q.y-ne.y,Y=Ue*Ue+je*je,xt=Ue*ct-je*Xe;if(Math.abs(xt)>Number.EPSILON){let Ze=Math.sqrt(Y),yt=Math.sqrt(Xe*Xe+ct*ct),Ae=_e.x-je/Ze,ee=_e.y+Ue/Ze,ue=Q.x-ct/yt,X=Q.y+Xe/yt,R=((ue-Ae)*ct-(X-ee)*Xe)/(Ue*ct-je*Xe);we=Ae+Ue*R-ne.x,Te=ee+je*R-ne.y;let T=we*we+Te*Te;if(T<=2)return new Re(we,Te);Ve=Math.sqrt(T/2)}else{let Ze=!1;Ue>Number.EPSILON?Xe>Number.EPSILON&&(Ze=!0):Ue<-Number.EPSILON?Xe<-Number.EPSILON&&(Ze=!0):Math.sign(je)===Math.sign(ct)&&(Ze=!0),Ze?(we=-je,Te=Ue,Ve=Math.sqrt(Y)):(we=Ue,Te=je,Ve=Math.sqrt(Y/2))}return new Re(we/Ve,Te/Ve)}let N=[];for(let ne=0,_e=U.length,Q=_e-1,we=ne+1;ne<_e;ne++,Q++,we++)Q===_e&&(Q=0),we===_e&&(we=0),N[ne]=K(U[ne],U[Q],U[we]);let O=[],W,Z=N.concat();for(let ne=0,_e=L;ne<_e;ne++){let Q=I[ne];W=[];for(let we=0,Te=Q.length,Ve=Te-1,Ue=we+1;we<Te;we++,Ve++,Ue++)Ve===Te&&(Ve=0),Ue===Te&&(Ue=0),W[we]=K(Q[we],Q[Ve],Q[Ue]);O.push(W),Z=Z.concat(W)}let se;if(p===0)se=li.triangulateShape(U,I);else{let ne=[],_e=[];for(let Q=0;Q<p;Q++){let we=Q/p,Te=u*Math.cos(we*Math.PI/2),Ve=g*Math.sin(we*Math.PI/2)+y;for(let Ue=0,je=U.length;Ue<je;Ue++){let Xe=q(U[Ue],N[Ue],Ve);Pe(Xe.x,Xe.y,-Te),we===0&&ne.push(Xe)}for(let Ue=0,je=L;Ue<je;Ue++){let Xe=I[Ue];W=O[Ue];let ct=[];for(let Y=0,xt=Xe.length;Y<xt;Y++){let Ze=q(Xe[Y],W[Y],Ve);Pe(Ze.x,Ze.y,-Te),we===0&&ct.push(Ze)}we===0&&_e.push(ct)}}se=li.triangulateShape(ne,_e)}let G=se.length,oe=g+y;for(let ne=0;ne<D;ne++){let _e=d?q(A[ne],Z[ne],oe):A[ne];x?(_.copy(v.normals[0]).multiplyScalar(_e.x),w.copy(v.binormals[0]).multiplyScalar(_e.y),b.copy(M[0]).add(_).add(w),Pe(b.x,b.y,b.z)):Pe(_e.x,_e.y,0)}for(let ne=1;ne<=h;ne++)for(let _e=0;_e<D;_e++){let Q=d?q(A[_e],Z[_e],oe):A[_e];x?(_.copy(v.normals[ne]).multiplyScalar(Q.x),w.copy(v.binormals[ne]).multiplyScalar(Q.y),b.copy(M[ne]).add(_).add(w),Pe(b.x,b.y,b.z)):Pe(Q.x,Q.y,f/h*ne)}for(let ne=p-1;ne>=0;ne--){let _e=ne/p,Q=u*Math.cos(_e*Math.PI/2),we=g*Math.sin(_e*Math.PI/2)+y;for(let Te=0,Ve=U.length;Te<Ve;Te++){let Ue=q(U[Te],N[Te],we);Pe(Ue.x,Ue.y,f+Q)}for(let Te=0,Ve=I.length;Te<Ve;Te++){let Ue=I[Te];W=O[Te];for(let je=0,Xe=Ue.length;je<Xe;je++){let ct=q(Ue[je],W[je],we);x?Pe(ct.x,ct.y+M[h-1].y,M[h-1].x+Q):Pe(ct.x,ct.y,f+Q)}}}ce(),ge();function ce(){let ne=s.length/3;if(d){let _e=0,Q=D*_e;for(let we=0;we<G;we++){let Te=se[we];We(Te[2]+Q,Te[1]+Q,Te[0]+Q)}_e=h+p*2,Q=D*_e;for(let we=0;we<G;we++){let Te=se[we];We(Te[0]+Q,Te[1]+Q,Te[2]+Q)}}else{for(let _e=0;_e<G;_e++){let Q=se[_e];We(Q[2],Q[1],Q[0])}for(let _e=0;_e<G;_e++){let Q=se[_e];We(Q[0]+D*h,Q[1]+D*h,Q[2]+D*h)}}n.addGroup(ne,s.length/3-ne,0)}function ge(){let ne=s.length/3,_e=0;me(U,_e),_e+=U.length;for(let Q=0,we=I.length;Q<we;Q++){let Te=I[Q];me(Te,_e),_e+=Te.length}n.addGroup(ne,s.length/3-ne,1)}function me(ne,_e){let Q=ne.length;for(;--Q>=0;){let we=Q,Te=Q-1;Te<0&&(Te=ne.length-1);for(let Ve=0,Ue=h+p*2;Ve<Ue;Ve++){let je=D*Ve,Xe=D*(Ve+1),ct=_e+we+je,Y=_e+Te+je,xt=_e+Te+Xe,Ze=_e+we+Xe;Ee(ct,Y,xt,Ze)}}}function Pe(ne,_e,Q){l.push(ne),l.push(_e),l.push(Q)}function We(ne,_e,Q){Me(ne),Me(_e),Me(Q);let we=s.length/3,Te=E.generateTopUV(n,s,we-3,we-2,we-1);Se(Te[0]),Se(Te[1]),Se(Te[2])}function Ee(ne,_e,Q,we){Me(ne),Me(_e),Me(we),Me(_e),Me(Q),Me(we);let Te=s.length/3,Ve=E.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);Se(Ve[0]),Se(Ve[1]),Se(Ve[3]),Se(Ve[1]),Se(Ve[2]),Se(Ve[3])}function Me(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Se(ne){o.push(ne.x),o.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fg(t,n,e)}static fromJSON(e,t){let n=[];for(let o=0,a=e.shapes.length;o<a;o++){let r=t[e.shapes[o]];n.push(r)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Eh[s.type]().fromJSON(s)),new i(n,e.options)}},ug={generateTopUV:function(i,e,t,n,s){let o=e[t*3],a=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Re(o,a),new Re(r,l),new Re(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){let a=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],g=e[s*3+2],y=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(r-h)<Math.abs(a-c)?[new Re(a,1-l),new Re(c,1-f),new Re(d,1-g),new Re(y,1-m)]:[new Re(r,1-l),new Re(h,1-f),new Re(u,1-g),new Re(p,1-m)]}};pr=class i extends sr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ht=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,a=t/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,f=e/r,d=t/l,u=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let E=m*d-a;for(let M=0;M<c;M++){let x=M*f-o;g.push(x,-E,0),y.push(0,0,1),p.push(M/r),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<r;E++){let M=E+c*m,x=E+c*(m+1),v=E+1+c*(m+1),w=E+1+c*m;u.push(M,x,w),u.push(x,v,w)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fo=class i extends Yt{constructor(e=.5,t=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let r=[],l=[],c=[],h=[],f=e,d=(t-e)/s,u=new F,g=new Re;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=o+p/n*a;u.x=f*Math.cos(m),u.y=f*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let E=m+p,M=E,x=E+n+1,v=E+n+2,w=E+1;r.push(M,x,w),r.push(x,v,w)}}this.setIndex(r),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mr=class i extends Yt{constructor(e=new Mn([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],o=[],a=[],r=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(r,l,h),r+=l,l=0;this.setIndex(n),this.setAttribute("position",new bt(s,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(a,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,g=d.holes;li.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];li.isClockWise(E)===!0&&(g[p]=E.reverse())}let y=li.triangulateShape(u,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];u=u.concat(E)}for(let p=0,m=u.length;p<m;p++){let E=u[p];s.push(E.x,E.y,0),o.push(0,0,1),a.push(E.x,E.y)}for(let p=0,m=y.length;p<m;p++){let E=y[p],M=E[0]+f,x=E[1]+f,v=E[2]+f;n.push(M,x,v),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pg(t,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};ot=class i extends Yt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+r,Math.PI),c=0,h=[],f=new F,d=new F,u=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let E=[],M=m/n,x=a+M*r,v=e*Math.cos(x),w=Math.sqrt(e*e-v*v),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let C=b/t,A=s+C*o;f.x=-w*Math.cos(A),f.y=v,f.z=w*Math.sin(A),g.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),p.push(C+_,1-M),E.push(c++)}h.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let M=h[m][E+1],x=h[m][E],v=h[m+1][E],w=h[m+1][E+1];(m!==0||a>0)&&u.push(M,x,w),(m!==n-1||l<Math.PI)&&u.push(x,v,w)}this.setIndex(u),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bn=class i extends Yt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2,a=0,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o,thetaStart:a,thetaLength:r},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new F,u=new F,g=new F;for(let y=0;y<=n;y++){let p=a+y/n*r;for(let m=0;m<=s;m++){let E=m/s*o;u.x=(e+t*Math.cos(p))*Math.cos(E),u.y=(e+t*Math.cos(p))*Math.sin(E),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,E=(s+1)*(y-1)+p-1,M=(s+1)*(y-1)+p,x=(s+1)*y+p;l.push(m,E,x),l.push(E,M,x)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Jf={clone:Es,merge:vn},gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=xg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},B=class extends hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};$i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let r=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(o=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=o)){let r=t[1];e<r&&(n=2,o=r);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}a=n,n=0;break t}break n}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let a=0;a!==s;++a)t[a]=n[o+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,a=e+1,r=s[o],l=s[a];if(r===void 0)switch(this.getSettings_().endingStart){case xh:o=e,r=2*t-n;break;case yh:o=s.length-2,r=t+s[o]-s[o+1];break;default:o=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xh:a=e,l=2*n-t;break;case yh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-d*p+2*d*y-d*g,E=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*g+1,M=(-1-u)*p+(1.5+u)*y+.5*g,x=u*p-u*y;for(let v=0;v!==r;++v)o[v]=m*a[h+v]+E*a[c+v]+M*a[l+v]+x*a[f+v];return o}},ll=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==r;++d)o[d]=a[c+d]*f+a[l+d]*h;return o}},cl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends $i{interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==r;++p)o[p]=a[c+p]*y+a[l+p]*g;return o}let d=r*2,u=e-1;for(let g=0;g!==r;++g){let y=a[c+g],p=a[l+g],m=u*d+g*2,E=f[m],M=f[m+1],x=e*d+g*2,v=h[x],w=h[x+1],_=_g(n,t,E,v,s);o[g]=Kf(_,y,M,w,p)}return o}};zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qs(t,this.TimeBufferType),this.values=qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qs(e.times,Array),values:qs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ca(e.settings)&&(n.settings={inTangents:qs(e.settings.inTangents,Array),outTangents:qs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case mh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ca(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ca(this.settings)&&(ju(this.settings.inTangents,e),ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,a=s-1;for(;o!==s&&n[o]<e;)++o;for(;a!==-1&&n[a]>t;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let r=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*r,a*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let r=0;r!==o;r++){let l=n[r];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(a!==null&&a>l){rt("KeyframeTrack: Out of order keys.",this,r,l,a),e=!1;break}a=l}if(s!==void 0&&l0(s))for(let r=0,l=s.length;r!==l;++r){let c=s[r];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,o=e.length-1,a=1;for(let r=1;r<o;++r){let l=!1,c=e[r],h=e[r+1];if(c!==h&&(r!==1||c!==e[0]))if(s)l=!0;else{let f=r*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[d+g]||y!==t[u+g]){l=!0;break}}}if(l){if(r!==a){e[a]=e[r];let f=r*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++a}}if(o>0){e[a]=e[o];for(let r=o*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[r+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Wa;Zi=class extends zn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Yo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;dl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="color";ul=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="number";fl=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,r=this.valueSize,l=(n-t)/(s-t),c=e*r;for(let h=c+r;c!==h;c+=4)Un.slerpFlat(o,0,a,c-r,a,c,l);return o}},gr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;Ji=class extends zn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Yo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;pl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="vector";Na={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Qu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Qu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};ml=class{constructor(e,t,n){let s=this,o=!1,a=0,r=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){r++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,r),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new ml,po=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";$s=new WeakMap,gl=class extends po{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,a=Na.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(a),o.manager.itemEnd(e)},0);else{let f=$s.get(a);f===void 0&&(f=[],$s.set(a,f)),f.push({onLoad:t,onError:s})}return a}let r=to("img");function l(){h(),t&&t(this);let f=$s.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}$s.delete(this),o.manager.itemEnd(e)}function c(f){h(),s&&s(f),Na.remove(`image:${e}`);let d=$s.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}$s.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),Na.add(`image:${e}`,r),o.manager.itemStart(e),r.fetchPriority=this.priority,r.src=e,r}},xr=class extends po{constructor(e){super(e)}load(e,t,n,s){let o=new En,a=new gl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(r){o.image=r,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}},yr=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_r=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new Lt,ef=new F,tf=new F,xl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(ef),tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,a=s?s.z/o.x:1,r=s?s.w/o.y:1,l=s?s.x/o.x:0,c=s?s.y/o.y:0;e.coordinateSystem===eo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pa=new F,Ia=new Un,ai=new F,Er=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,Ia,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pa,Ia,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new F,nf=new Re,sf=new Re,Sn=class extends Er{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;o+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mr=class extends Er{constructor(e=-1,t=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,a=n+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,a=o+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends xl{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},br=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zs=-90,Js=1,mo=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Zs,Js,e,t);s.layers=this.layers,this.add(s);let o=new Sn(Zs,Js,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Zs,Js,e,t);a.layers=this.layers,this.add(a);let r=new Sn(Zs,Js,e,t);r.layers=this.layers,this.add(r);let l=new Sn(Zs,Js,e,t);l.layers=this.layers,this.add(l);let c=new Sn(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,a,r,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,r,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},yl=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},od="\\[\\]\\.:\\/",Eg=new RegExp("["+od+"]","g"),rd="[^"+od+"]",Mg="[^"+od.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",rd),vg=/(WCOD+)?/.source.replace("WCOD",Mg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),Sg=new RegExp("^"+bg+vg+wg+Tg+"$"),Rg=["material","materials","bones","map"],Th=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Rg.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let a=0;a<o.length;a++){let r=o[a];if(r.name===t||r.uuid===t)return r;let l=n(r.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?r=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Th;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Rb=new Float32Array(1),of=new Lt,vr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ii(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(of),this}intersectObject(e,t=!0,n=[]){return Sh(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)Sh(e[s],this,n,t);return n.sort(rf),n}};wr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,it("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},go=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=pt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(pt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ud=class ud{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};ud.prototype.isMatrix2=!0;Rh=ud,La=new Pi,Tr=class extends ao{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),o=new Yt;o.setIndex(new cn(n,1)),o.setAttribute("position",new cn(s,3)),super(o,new fs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&La.setFromObject(this.object),La.isEmpty())return;let e=La.min,t=La.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Sr=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Ep(){let i=null,e=!1,t=null,n=null;function s(o,a){n=i.requestAnimationFrame(s),t(o,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Pg(i){let e=new WeakMap;function t(r,l){let c=r.array,h=r.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),r.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:f}}function n(r,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,r),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],y=f[u];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,f[d]=y)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let y=f[u];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);let l=e.get(r);l&&(i.deleteBuffer(l.buffer),e.delete(r))}function a(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let h=e.get(r);(!h||h.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:o,update:a}}function d_(i,e,t,n,s,o){let a=new et(0),r=s===!0?0:1,l,c,h=null,f=0,d=null;function u(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=E.backgroundBlurriness>0;M=e.get(M,x)}return M}function g(E){let M=!1,x=u(E);x===null?p(a,r):x&&x.isColor&&(p(x,1),M=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let x=u(M);x&&x.isCubeTexture?(c===void 0&&(c=new S(new J(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Es(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mp),c.material.toneMapped=Mt.getTransfer(x.colorSpace)!==At,(h!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new S(new Ht(2,2),new di({name:"BackgroundMaterial",uniforms:Es(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(x.colorSpace)!==At,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,M){E.getRGB(lc,sd(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,M,o)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),r=M,p(a,r)},getClearAlpha:function(){return r},setClearAlpha:function(E){r=E,p(a,r)},render:g,addToRenderList:y,dispose:m}}function u_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),o=s,a=!1;function r(I,H,z,L,U){let q=!1,D=f(I,L,z,H);o!==D&&(o=D,c(o.object)),q=u(I,L,z,U),q&&g(I,L,z,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(I,H,z,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function f(I,H,z,L){let U=L.wireframe===!0,q=n[H.id];q===void 0&&(q={},n[H.id]=q);let D=I.isInstancedMesh===!0?I.id:0,K=q[D];K===void 0&&(K={},q[D]=K);let N=K[z.id];N===void 0&&(N={},K[z.id]=N);let O=N[U];return O===void 0&&(O=d(l()),N[U]=O),O}function d(I){let H=[],z=[],L=[];for(let U=0;U<t;U++)H[U]=0,z[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:L,object:I,attributes:{},index:null}}function u(I,H,z,L){let U=o.attributes,q=H.attributes,D=0,K=z.getAttributes();for(let N in K)if(K[N].location>=0){let W=U[N],Z=q[N];if(Z===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),W===void 0||W.attribute!==Z||Z&&W.data!==Z.data)return!0;D++}return o.attributesNum!==D||o.index!==L}function g(I,H,z,L){let U={},q=H.attributes,D=0,K=z.getAttributes();for(let N in K)if(K[N].location>=0){let W=q[N];W===void 0&&(N==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),N==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let Z={};Z.attribute=W,W&&W.data&&(Z.data=W.data),U[N]=Z,D++}o.attributes=U,o.attributesNum=D,o.index=L}function y(){let I=o.newAttributes;for(let H=0,z=I.length;H<z;H++)I[H]=0}function p(I){m(I,0)}function m(I,H){let z=o.newAttributes,L=o.enabledAttributes,U=o.attributeDivisors;z[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),U[I]!==H&&(i.vertexAttribDivisor(I,H),U[I]=H)}function E(){let I=o.newAttributes,H=o.enabledAttributes;for(let z=0,L=H.length;z<L;z++)H[z]!==I[z]&&(i.disableVertexAttribArray(z),H[z]=0)}function M(I,H,z,L,U,q,D){D===!0?i.vertexAttribIPointer(I,H,z,U,q):i.vertexAttribPointer(I,H,z,L,U,q)}function x(I,H,z,L){y();let U=L.attributes,q=z.getAttributes(),D=H.defaultAttributeValues;for(let K in q){let N=q[K];if(N.location>=0){let O=U[K];if(O===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let W=O.normalized,Z=O.itemSize,se=e.get(O);if(se===void 0)continue;let G=se.buffer,oe=se.type,ce=se.bytesPerElement,ge=oe===i.INT||oe===i.UNSIGNED_INT||O.gpuType===Tl;if(O.isInterleavedBufferAttribute){let me=O.data,Pe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,We=O.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ee=0;Ee<N.locationSize;Ee++)m(N.location+Ee,me.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ee=0;Ee<N.locationSize;Ee++)p(N.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Ee=0;Ee<N.locationSize;Ee++)M(N.location+Ee,Z/N.locationSize,oe,W,Pe*ce,(We+Z/N.locationSize*Ee)*ce,ge)}else{if(O.isInstancedBufferAttribute){for(let me=0;me<N.locationSize;me++)m(N.location+me,O.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let me=0;me<N.locationSize;me++)p(N.location+me);i.bindBuffer(i.ARRAY_BUFFER,G);for(let me=0;me<N.locationSize;me++)M(N.location+me,Z/N.locationSize,oe,W,Z*ce,Z/N.locationSize*me*ce,ge)}}else if(D!==void 0){let W=D[K];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(N.location,W);break;case 3:i.vertexAttrib3fv(N.location,W);break;case 4:i.vertexAttrib4fv(N.location,W);break;default:i.vertexAttrib1fv(N.location,W)}}}}E()}function v(){C();for(let I in n){let H=n[I];for(let z in H){let L=H[z];for(let U in L){let q=L[U];for(let D in q)h(q[D].object),delete q[D];delete L[U]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let H=n[I.id];for(let z in H){let L=H[z];for(let U in L){let q=L[U];for(let D in q)h(q[D].object),delete q[D];delete L[U]}}delete n[I.id]}function _(I){for(let H in n){let z=n[H];for(let L in z){let U=z[L];if(U[I.id]===void 0)continue;let q=U[I.id];for(let D in q)h(q[D].object),delete q[D];delete U[I.id]}}}function b(I){for(let H in n){let z=n[H],L=I.isInstancedMesh===!0?I.id:0,U=z[L];if(U!==void 0){for(let q in U){let D=U[q];for(let K in D)h(D[K].object),delete D[K];delete U[q]}delete z[L],Object.keys(z).length===0&&delete n[H]}}}function C(){A(),a=!0,o!==s&&(o=s,c(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:C,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:E}}function f_(i,e,t){let n;function s(l){n=l}function o(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function r(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r}function p_(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ni&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(_){let b=_===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==In&&_!==ei&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:x,maxSamples:v,samples:w}}function m_(i){let e=this,t=null,n=0,s=!1,o=!1,a=new Bn,r=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||o&&!p)o?h(null):c();else{let E=o?0:n,M=E*4,x=m.clippingState||null;l.value=x,x=h(g,d,M,u);for(let v=0;v!==M;++v)x[v]=t[v];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,g){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=u+y*4,E=d.matrixWorldInverse;r.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,x=u;M!==y;++M,x+=4)a.copy(f[M]).applyMatrix4(E,r),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function ep(i,e,t){return new Fr(i,{minFilter:Hi,generateMipmaps:e,type:ti,colorSpace:qo,depthBuffer:t})}function kr(i,e,t){return new di({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Cn,blending:ms,depthTest:!1,depthWrite:!1})}function M_(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function b_(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function v_(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function tp(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function w_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):o(d)}function o(d){if(d&&d.isTexture){let u=d.mapping;if(u===bl||u===vl)if(e.has(d)){let g=e.get(d).texture;return r(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Fr(g.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),r(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===bl||u===vl,y=u===xs||u===_o;if(g||y){let p=t.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new hc(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let E=d.image;return g&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new hc(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function r(d,u){return u===bl?d.mapping=xs:u===vl&&(d.mapping=_o),d}function l(d){let u=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function T_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Go("WebGLRenderer: "+n+" extension not supported."),s}}}function S_(i,e,t,n){let s={},o=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function r(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",r),delete s[g.id],a.unregister(g);let y=o.get(g);y&&(e.remove(y),o.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",r),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function f(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=y!==null?y.array.length:p.array.length/3-1,M=p.count>=65535?Qo:jo,x=new M(Math.ceil(E/3)*6,1),v=x.array;if(y!==null){let _=y.array;m=y.version;for(let b=0,C=0;b<E;b+=3){let A=_[b+0],I=_[b+1],H=_[b+2];v[C++]=A,v[C++]=I,v[C++]=I,v[C++]=H,v[C++]=H,v[C++]=A}}else{m=p.version;for(let _=0,b=0;_<E;_+=3){let C=_+0,A=_+1,I=_+2;v[b++]=C,v[b++]=A,v[b++]=A,v[b++]=I,v[b++]=I,v[b++]=C}}x.version=m;let w=o.get(g);w&&e.remove(w),o.set(g,x)}function d(g){let y=o.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&f(g)}else f(g);return o.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function R_(i,e,t){let n;function s(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,o,f*a),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,o,f*a,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,u);let y=0;for(let p=0;p<u;p++)y+=d[p];t.update(y,n,1)}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function A_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=r*(o/3);break;case i.LINES:t.lines+=r*(o/2);break;case i.LINE_STRIP:t.lines+=r*(o-1);break;case i.LINE_LOOP:t.lines+=r*o;break;case i.POINTS:t.points+=r*o;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,e,t){let n=new WeakMap,s=new zt;function o(a,r,l){let c=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(r);if(d===void 0||d.count!==f){let C=function(){_.dispose(),n.delete(r),r.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let u=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,y=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],m=r.morphAttributes.normal||[],E=r.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let x=r.attributes.position.count*M,v=1;x>e.maxTextureSize&&(v=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*v*4*f),_=new Zo(w,x,v,f);_.type=ei,_.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let I=p[A],H=m[A],z=E[A],L=x*v*4*A;for(let U=0;U<I.count;U++){let q=U*b;u===!0&&(s.fromBufferAttribute(I,U),w[L+q+0]=s.x,w[L+q+1]=s.y,w[L+q+2]=s.z,w[L+q+3]=0),g===!0&&(s.fromBufferAttribute(H,U),w[L+q+4]=s.x,w[L+q+5]=s.y,w[L+q+6]=s.z,w[L+q+7]=0),y===!0&&(s.fromBufferAttribute(z,U),w[L+q+8]=s.x,w[L+q+9]=s.y,w[L+q+10]=s.z,w[L+q+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:_,size:new Re(x,v)},n.set(r,d),r.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=r.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:o}}function P_(i,e,t,n,s){let o=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(o.get(d)!==h&&(e.update(d),o.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;o.get(u)!==h&&(u.update(),o.set(u,h))}return d}function r(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:r}}function L_(i,e,t,n,s,o){let a=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),r=null,l=null,c=null,h=new Yt;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));let f=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new S(h,f),u=new Mr(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,E=null,M=[],x=!1;this.setSize=function(v,w){a.setSize(v,w),r!==null&&r.setSize(v,w),l!==null&&l.setSize(v,w);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(v,w)}},this.setEffects=function(v){M=v,x=M.length>0&&M[0].isRenderPass===!0;let w=a.width,_=a.height;M.length>0&&r===null&&(r=new Fn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(w,_,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(C=>C.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new Li(w,_),o===!0&&(c.format=Di,c.type=ys)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let C=0;C<M.length;C++){let A=M[C];A.setSize&&A.setSize(w,_),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(v,w){if(p||v.toneMapping===ui&&M.length===0)return!1;if(E=w,w!==null){let _=w.width,b=w.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return x===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=ui,!0},this.hasRenderPass=function(){return x},this.end=function(v,w){v.toneMapping=m,p=!0;let _=a,b=r;for(let C=0;C<M.length;C++){let A=M[C];A.enabled!==!1&&(A.render(v,b,_,w),A.needsSwap!==!1&&(_=b,b=b===r?l:r))}if(g!==v.outputColorSpace||y!==v.toneMapping){g=v.outputColorSpace,y=v.toneMapping,f.defines={},Mt.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");let C=I_[y];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(E),v.render(d,u),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=ip[s];if(o===void 0&&(o=new Float32Array(s),ip[s]=o),e!==0){n.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,i[a].toArray(o,r)}return o}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function H_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function N_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),nn(t,n)}}function F_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),nn(t,n)}}function O_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;op.set(n),i.uniformMatrix4fv(this.addr,!1,op),nn(t,n)}}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function uc(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function $_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(Tp):o=wp,t.setTexture2D(e||o,s)}function Z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function J_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(Sp):o=Cp,t.setTextureCube(e||o,s)}function K_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rp,s)}function j_(i){switch(i){case 5126:return H_;case 35664:return D_;case 35665:return N_;case 35666:return B_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return z_;case 35668:case 35672:return G_;case 35669:case 35673:return V_;case 5125:return W_;case 36294:return X_;case 36295:return Y_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return K_}}function Q_(i,e){i.uniform1fv(this.addr,e)}function eE(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function tE(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function nE(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function iE(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sE(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oE(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rE(i,e){i.uniform1iv(this.addr,e)}function aE(i,e){i.uniform2iv(this.addr,e)}function lE(i,e){i.uniform3iv(this.addr,e)}function cE(i,e){i.uniform4iv(this.addr,e)}function hE(i,e){i.uniform1uiv(this.addr,e)}function dE(i,e){i.uniform2uiv(this.addr,e)}function uE(i,e){i.uniform3uiv(this.addr,e)}function fE(i,e){i.uniform4uiv(this.addr,e)}function pE(i,e,t){let n=this.cache,s=e.length,o=dc(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=uc(Tp):a=wp;for(let r=0;r!==s;++r)t.setTexture2D(e[r]||a,o[r])}function mE(i,e,t){let n=this.cache,s=e.length,o=dc(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,o[a])}function gE(i,e,t){let n=this.cache,s=e.length,o=dc(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uc(Sp):a=Cp;for(let r=0;r!==s;++r)t.setTextureCube(e[r]||a,o[r])}function xE(i,e,t){let n=this.cache,s=e.length,o=dc(t,s);tn(n,o)||(i.uniform1iv(this.addr,o),nn(n,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rp,o[a])}function yE(i){switch(i){case 5126:return Q_;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return sE;case 35676:return oE;case 5124:case 35670:return rE;case 35667:case 35671:return aE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return hE;case 36294:return dE;case 36295:return uE;case 36296:return fE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return xE}}function lp(i,e){i.seq.push(e),i.map[e.id]=e}function _E(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let o=pd.exec(n),a=pd.lastIndex,r=o[1],l=o[2]==="]",c=o[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===s){lp(t,c===void 0?new gd(r,i,e):new xd(r,i,e));break}else{let f=t.map[r];f===void 0&&(f=new yd(r),lp(t,f)),t=f}}}function cp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function bE(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){let r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}function vE(i){Mt._getMatrix(hp,Mt.workingColorSpace,i);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case $o:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+bE(i.getShaderSource(e),r)}else return o}function wE(i,e){let t=vE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function SE(i,e){let t=TE[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function RE(){Mt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function CE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function PE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),a=o.name,r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:r}}return t}function Ur(i){return i!==""}function up(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function _d(i){return i.replace(IE,LE)}function LE(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}function pp(i){return i.replace(HE,DE)}function DE(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function mp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function BE(i){return NE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function FE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":UE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function kE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OE[i.combine]||"ENVMAP_BLENDING_NONE"}function zE(i,e,t,n){let s=i.getContext(),o=t.defines,a=t.vertexShader,r=t.fragmentShader,l=BE(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FE(t),f=kE(t),d=AE(t),u=CE(o),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ur).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ur).join(`
`),p.length>0&&(p+=`
`)):(y=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),p=[mp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?mt.tonemapping_pars_fragment:"",t.toneMapping!==ui?SE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,wE("linearToOutputTexel",t.outputColorSpace),RE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ur).join(`
`)),a=_d(a),a=up(a,t),a=fp(a,t),r=_d(r),r=up(r,t),r=fp(r,t),a=pp(a),r=pp(r),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+y+a,M=m+p+r,x=cp(s,s.VERTEX_SHADER,E),v=cp(s,s.FRAGMENT_SHADER,M);s.attachShader(g,x),s.attachShader(g,v),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(x)||"",z=s.getShaderInfoLog(v)||"",L=I.trim(),U=H.trim(),q=z.trim(),D=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,v);else{let N=dp(s,x,"vertex"),O=dp(s,v,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+N+`
`+O)}else L!==""?it("WebGLProgram: Program Info Log:",L):(U===""||q==="")&&(K=!1);K&&(A.diagnostics={runnable:D,programLog:L,vertexShader:{log:U,prefix:y},fragmentShader:{log:q,prefix:p}})}s.deleteShader(x),s.deleteShader(v),_=new Mo(s,g),b=PE(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,EE)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ME++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=v,this}function VE(i){return i===ji||i===Dr||i===Nr}function WE(i,e,t,n,s,o){let a=new oo,r=new Ed,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,C,A,I,H){let z=A.fog,L=I.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=e.get(_.envMap||U,q),K=d[_.type],N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&it("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));let O=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=O!==void 0?O.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let se,G,oe,ce;if(K){let ke=pi[K];se=ke.vertexShader,G=ke.fragmentShader}else{se=_.vertexShader,G=_.fragmentShader;let ke=r.getVertexShaderStage(_),Pt=r.getFragmentShaderStage(_);r.update(_,ke,Pt),oe=ke.id,ce=Pt.id}let ge=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,Ee=!!_.map,Me=!!_.matcap,Se=!!D,ne=Se&&D.isPMREMTexture===!0,_e=!!_.aoMap,Q=!!_.lightMap,we=!!_.bumpMap&&_.wireframe===!1,Te=!!_.normalMap,Ve=!!_.displacementMap,Ue=!!_.emissiveMap,je=!!_.metalnessMap,Xe=!!_.roughnessMap,ct=_.anisotropy>0,Y=_.clearcoat>0,xt=_.diffuseRoughness>0,Ze=_.dispersion>0,yt=_.retroreflectivity>0,Ae=_.iridescence>0,ee=_.sheen>0,ue=_.transmission>0,X=ct&&!!_.anisotropyMap,R=Y&&!!_.clearcoatMap,T=Y&&!!_.clearcoatNormalMap,V=Y&&!!_.clearcoatRoughnessMap,re=xt&&!!_.diffuseRoughnessMap,j=Ae&&!!_.iridescenceMap,xe=Ae&&!!_.iridescenceThicknessMap,ve=ee&&!!_.sheenColorMap,de=ee&&!!_.sheenRoughnessMap,fe=!!_.specularMap,He=!!_.specularColorMap,k=!!_.specularIntensityMap,ye=ue&&!!_.transmissionMap,pe=ue&&!!_.thicknessMap,Be=!!_.gradientMap,Ie=!!_.alphaMap,De=_.alphaTest>0,Qe=!!_.alphaHash,ft=!!_.extensions,Ce=ui;_.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let nt=ne?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,dt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:G,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Me,envMap:Se,envMapMode:Se&&D.mapping,envMapPMREM:ne,envMapMaxLod:ne?nt.length-1:null,envMapSize:ne?nt[0].width:null,aoMap:_e,lightMap:Q,bumpMap:we,normalMap:Te,displacementMap:Ve,emissiveMap:Ue,normalMapObjectSpace:Te&&_.normalMapType===If,normalMapTangentSpace:Te&&_.normalMapType===ac,packedNormalMap:Te&&_.normalMapType===ac&&VE(_.normalMap.format),metalnessMap:je,roughnessMap:Xe,anisotropy:ct,anisotropyMap:X,clearcoat:Y,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:xt,diffuseRoughnessMap:re,dispersion:Ze,retroreflection:yt,iridescence:Ae,iridescenceMap:j,iridescenceThicknessMap:xe,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:de,specularMap:fe,specularColorMap:He,specularIntensityMap:k,transmission:ue,transmissionMap:ye,thicknessMap:pe,gradientMap:Be,opaque:_.transparent===!1&&_.blending===yo&&_.alphaToCoverage===!1,alphaMap:Ie,alphaTest:De,alphaHash:Qe,combine:_.combine,mapUv:Ee&&u(_.map.channel),aoMapUv:_e&&u(_.aoMap.channel),lightMapUv:Q&&u(_.lightMap.channel),bumpMapUv:we&&u(_.bumpMap.channel),normalMapUv:Te&&u(_.normalMap.channel),displacementMapUv:Ve&&u(_.displacementMap.channel),emissiveMapUv:Ue&&u(_.emissiveMap.channel),metalnessMapUv:je&&u(_.metalnessMap.channel),roughnessMapUv:Xe&&u(_.roughnessMap.channel),anisotropyMapUv:X&&u(_.anisotropyMap.channel),clearcoatMapUv:R&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:de&&u(_.sheenRoughnessMap.channel),specularMapUv:fe&&u(_.specularMap.channel),specularColorMapUv:He&&u(_.specularColorMap.channel),specularIntensityMapUv:k&&u(_.specularIntensityMap.channel),transmissionMapUv:ye&&u(_.transmissionMap.channel),thicknessMapUv:pe&&u(_.thicknessMap.channel),alphaMapUv:Ie&&u(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Te||ct),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ee||Ie),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Te===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Z,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:H.filter(ke=>ke.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===At,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===At,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ft&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&_.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)b.push(C),b.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function E(_){let b=d[_.type],C;if(b){let A=pi[b];C=Jf.clone(A.uniforms)}else C=_.uniforms;return C}function M(_,b){let C=h.get(b);return C!==void 0?++C.usedTimes:(C=new zE(i,b,_,s),c.push(C),h.set(b,C)),C}function x(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){r.remove(_)}function w(){r.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:M,releaseProgram:x,releaseShaderCache:v,programs:c,dispose:w}}function XE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,l){i.get(a)[r]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function YE(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function gp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xp(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function r(d,u,g,y,p,m){let E=i[e];return E===void 0?(E={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[e]=E):(E.id=d.id,E.object=d,E.geometry=u,E.material=g,E.materialVariant=a(d),E.groupOrder=y,E.renderOrder=d.renderOrder,E.z=p,E.group=m),e++,E}function l(d,u,g,y,p,m,E){E.reversedDepth===!0&&(p=-p);let M=r(d,u,g,y,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(d,u,g,y,p,m){let E=r(d,u,g,y,p,m);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function h(d,u){t.length>1&&t.sort(d||YE),n.length>1&&n.sort(u||gp),s.length>1&&s.sort(u||gp)}function f(){for(let d=e,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:l,unshift:c,finish:f,sort:h}}function qE(){let i=new WeakMap;function e(n,s){let o=i.get(n),a;return o===void 0?(a=new xp,i.set(n,[a])):s>=o.length?(a=new xp,o.push(a)):a=o[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function $E(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function ZE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function KE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jE(i){let e=new $E,t=ZE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,o=new Lt,a=new Lt;function r(c){let h=0,f=0,d=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let u=0,g=0,y=0,p=0,m=0,E=0,M=0,x=0,v=0,w=0,_=0,b=0,C=0,A=0;c.sort(KE);for(let H=0,z=c.length;H<z;H++){let L=c[H],U=L.color,q=L.intensity,D=L.distance,K=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ji?K=L.shadow.map.texture:K=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*q,f+=U.g*q,d+=U.b*q;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],q);A++}else if(L.isSunLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,W=t.get(L);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=K;let Z=O.getViewportCount();for(let se=0;se<Z;se++)n.sunShadowMatrix[y+se]=O.getMatrix(se),n.sunShadowCascade[y+se]=O._cascadeData[se];y+=Z,g++}n.sun[u]=N,u++}else if(L.isDirectionalLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,W=t.get(L);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=K,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=N,p++}else if(L.isSpotLight){let N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(U).multiplyScalar(q),N.distance=D,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[E]=N;let O=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,O.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[E]=O.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,n.spotShadow[E]=W,n.spotShadowMap[E]=K,_++}E++}else if(L.isRectAreaLight){let N=e.get(L);N.color.copy(U).multiplyScalar(q),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=N,M++}else if(L.isPointLight){let N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let O=L.shadow,W=t.get(L);W.shadowIntensity=O.intensity,W.shadowBias=O.bias,W.shadowNormalBias=O.normalBias,W.shadowRadius=O.radius,W.shadowMapSize=O.mapSize,W.shadowCameraNear=O.camera.near,W.shadowCameraFar=O.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=N,m++}else if(L.isHemisphereLight){let N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(q),N.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[x]=N,x++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let I=n.hash;(I.sunLength!==u||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==E||I.rectAreaLength!==M||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==v||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==A)&&(n.sun.length=u,n.directional.length=p,n.spot.length=E,n.rectArea.length=M,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,I.sunLength=u,I.directionalLength=p,I.pointLength=m,I.spotLength=E,I.rectAreaLength=M,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=v,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=A,n.version=JE++)}function l(c,h){let f=0,d=0,u=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let E=0,M=c.length;E<M;E++){let x=c[E];if(x.isSunLight){let v=n.sun[f];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),f++}else if(x.isDirectionalLight){let v=n.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isSpotLight){let v=n.spot[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),g++}else if(x.isRectAreaLight){let v=n.rectArea[y];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),p++}}}return{setup:r,setupView:l,state:n}}function yp(i){let e=new jE(i),t=[],n=[],s=[];function o(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function r(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:r}}function QE(i){let e=new WeakMap;function t(s,o=0){let a=e.get(s),r;return a===void 0?(r=new yp(i),e.set(s,[r])):o>=a.length?(r=new yp(i),a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function sM(i,e,t){let n=new qi,s=new Re,o=new Re,a=new zt,r=new ol,l=new rl,c={},h=t.maxTextureSize,f={[Ki]:Cn,[Cn]:Ki,[qt]:qt},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Yt;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new S(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let m=this.type;this.render=function(w,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===El&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ms),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=m!==this.type;z&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=w.length;L<U;L++){let q=w[L],D=q.shadow;if(D===void 0){it("WebGLShadowMap:",q,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let K=D.getFrameExtents();s.multiply(K),o.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/K.x),s.x=o.x*K.x,D.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/K.y),s.y=o.y*K.y,D.mapSize.y=o.y));let N=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=N,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===xo){if(q.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Fn(s.x,s.y,{format:ji,type:ti,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),D.map.texture.name=q.name+".shadowMap",D.map.depthTexture=new Li(s.x,s.y,ei),D.map.depthTexture.name=q.name+".shadowMapDepth",D.map.depthTexture.format=Ai,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=hn,D.map.depthTexture.magFilter=hn}else q.isPointLight?(D.map=new Fr(s.x),D.map.depthTexture=new nr(s.x,Qn)):(D.map=new Fn(s.x,s.y),D.map.depthTexture=new Li(s.x,s.y,Qn)),D.map.depthTexture.name=q.name+".shadowMap",D.map.depthTexture.format=Ai,this.type===Rr?(D.map.depthTexture.compareFunction=N?Zh:$h,D.map.depthTexture.minFilter=Rn,D.map.depthTexture.magFilter=Rn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=hn,D.map.depthTexture.magFilter=hn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();q.isPointLight!==!0&&D.updateMatrices(q,b);let W=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:b.layers;for(let Z=0;Z<O;Z++){let se=D.getCamera(Z);if(q.isPointLight){let G=D.camera,oe=D.matrix,ce=q.distance||G.far;ce!==G.far&&(G.far=ce,G.updateProjectionMatrix()),Br.setFromMatrixPosition(q.matrixWorld),G.position.copy(Br),md.copy(G.position),md.add(nM[Z]),G.up.copy(iM[Z]),G.lookAt(md),G.updateMatrixWorld(),oe.makeTranslation(-Br.x,-Br.y,-Br.z),_p.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(_p,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(D.map),i.clear());let G=D.getViewport(Z);a.set(o.x*G.x,o.y*G.y,o.x*G.z,o.y*G.w),H.viewport(a)}n=D.getFrustum(Z),x(_,b,se,q,W,this.type)}D.isPointLightShadow!==!0&&this.type===xo&&E(D,b),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,I)};function E(w,_){let b=e.update(y);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Fn(s.x,s.y,{format:ji,type:ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,y,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,u,y,null)}function M(w,_,b,C){let A=null,I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:r,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=A.uuid,z=_.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let U=L[z];U===void 0&&(U=A.clone(),L[z]=U,_.addEventListener("dispose",v)),A=U}if(A.visible=_.visible,A.wireframe=_.wireframe,C===xo?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:f[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=b}return A}function x(w,_,b,C,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===xo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let L=e.update(w),U=w.material;if(Array.isArray(U)){let q=L.groups;for(let D=0,K=q.length;D<K;D++){let N=q[D],O=U[N.materialIndex];if(O&&O.visible){let W=M(w,O,C,I);w.onBeforeShadow(i,w,_,b,L,W,N),i.renderBufferDirect(b,null,L,W,w,N),w.onAfterShadow(i,w,_,b,L,W,N)}}}else if(U.visible){let q=M(w,U,C,I);w.onBeforeShadow(i,w,_,b,L,q,null),i.renderBufferDirect(b,null,L,q,w,null),w.onAfterShadow(i,w,_,b,L,q,null)}}let z=w.children;for(let L=0,U=z.length;L<U;L++)x(z[L],_,b,C,A,I)}function v(w){w.target.removeEventListener("dispose",v);for(let b in c){let C=c[b],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function oM(i,e){function t(){let k=!1,ye=new zt,pe=null,Be=new zt(0,0,0,0);return{setMask:function(Ie){pe!==Ie&&!k&&(i.colorMask(Ie,Ie,Ie,Ie),pe=Ie)},setLocked:function(Ie){k=Ie},setClear:function(Ie,De,Qe,ft,Ce){Ce===!0&&(Ie*=ft,De*=ft,Qe*=ft),ye.set(Ie,De,Qe,ft),Be.equals(ye)===!1&&(i.clearColor(Ie,De,Qe,ft),Be.copy(ye))},reset:function(){k=!1,pe=null,Be.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,pe=null,Be=null,Ie=null;return{setReversed:function(De){if(ye!==De){let Qe=e.get("EXT_clip_control");De?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ye=De;let ft=Ie;Ie=null,this.setClear(ft)}},getReversed:function(){return ye},setTest:function(De){De?me(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(De){pe!==De&&!k&&(i.depthMask(De),pe=De)},setFunc:function(De){if(ye&&(De=Gf[De]),Be!==De){switch(De){case Ba:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=De}},setLocked:function(De){k=De},setClear:function(De){Ie!==De&&(Ie=De,ye&&(De=1-De),i.clearDepth(De))},reset:function(){k=!1,pe=null,Be=null,Ie=null,ye=!1}}}function s(){let k=!1,ye=null,pe=null,Be=null,Ie=null,De=null,Qe=null,ft=null,Ce=null;return{setTest:function(nt){k||(nt?me(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(nt){ye!==nt&&!k&&(i.stencilMask(nt),ye=nt)},setFunc:function(nt,dt,ke){(pe!==nt||Be!==dt||Ie!==ke)&&(i.stencilFunc(nt,dt,ke),pe=nt,Be=dt,Ie=ke)},setOp:function(nt,dt,ke){(De!==nt||Qe!==dt||ft!==ke)&&(i.stencilOp(nt,dt,ke),De=nt,Qe=dt,ft=ke)},setLocked:function(nt){k=nt},setClear:function(nt){Ce!==nt&&(i.clearStencil(nt),Ce=nt)},reset:function(){k=!1,ye=null,pe=null,Be=null,Ie=null,De=null,Qe=null,ft=null,Ce=null}}}let o=new t,a=new n,r=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],y=null,p=!1,m=null,E=null,M=null,x=null,v=null,w=null,_=null,b=new et(0,0,0),C=0,A=!1,I=null,H=null,z=null,L=null,U=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,K=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=K>=1):N.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=K>=2);let O=null,W={},Z=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),G=new zt().fromArray(Z),oe=new zt().fromArray(se);function ce(k,ye,pe,Be){let Ie=new Uint8Array(4),De=i.createTexture();i.bindTexture(k,De),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<pe;Qe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ye+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return De}let ge={};ge[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),me(i.DEPTH_TEST),a.setFunc(Qs),we(!1),Te(Ah),me(i.CULL_FACE),_e(ms);function me(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function We(k,ye){return d[k]!==ye?(i.bindFramebuffer(k,ye),d[k]=ye,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ye),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function Ee(k,ye){let pe=g,Be=!1;if(k){pe=u.get(ye),pe===void 0&&(pe=[],u.set(ye,pe));let Ie=k.textures;if(pe.length!==Ie.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Qe=Ie.length;De<Qe;De++)pe[De]=i.COLOR_ATTACHMENT0+De;pe.length=Ie.length,Be=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,Be=!0);Be&&i.drawBuffers(pe)}function Me(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let Se={[gs]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};Se[uf]=i.MIN,Se[ff]=i.MAX;let ne={[pf]:i.ZERO,[mf]:i.ONE,[gf]:i.SRC_COLOR,[Lh]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Ef]:i.DST_COLOR,[yf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[Hh]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[vf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(k,ye,pe,Be,Ie,De,Qe,ft,Ce,nt){if(k===ms){p===!0&&(Pe(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),k!==cf){if(k!==m||nt!==A){if((E!==gs||v!==gs)&&(i.blendEquation(i.FUNC_ADD),E=gs,v=gs),nt)switch(k){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFunc(i.ONE,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",k);break}else switch(k){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ph:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",k);break}M=null,x=null,w=null,_=null,b.set(0,0,0),C=0,m=k,A=nt}return}Ie=Ie||ye,De=De||pe,Qe=Qe||Be,(ye!==E||Ie!==v)&&(i.blendEquationSeparate(Se[ye],Se[Ie]),E=ye,v=Ie),(pe!==M||Be!==x||De!==w||Qe!==_)&&(i.blendFuncSeparate(ne[pe],ne[Be],ne[De],ne[Qe]),M=pe,x=Be,w=De,_=Qe),(ft.equals(b)===!1||Ce!==C)&&(i.blendColor(ft.r,ft.g,ft.b,Ce),b.copy(ft),C=Ce),m=k,A=!1}function Q(k,ye){k.side===qt?Pe(i.CULL_FACE):me(i.CULL_FACE);let pe=k.side===Cn;ye&&(pe=!pe),we(pe),k.blending===yo&&k.transparent===!1?_e(ms):_e(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),o.setMask(k.colorWrite);let Be=k.stencilWrite;r.setTest(Be),Be&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(k){I!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),I=k)}function Te(k){k!==af?(me(i.CULL_FACE),k!==H&&(k===Ah?i.cullFace(i.BACK):k===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),H=k}function Ve(k){k!==z&&(D&&i.lineWidth(k),z=k)}function Ue(k,ye,pe){k?(me(i.POLYGON_OFFSET_FILL),(L!==ye||U!==pe)&&(L=ye,U=pe,a.getReversed()&&(ye=-ye,pe=-pe),i.polygonOffset(ye,pe))):Pe(i.POLYGON_OFFSET_FILL)}function je(k){k?me(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Xe(k){k===void 0&&(k=i.TEXTURE0+q-1),O!==k&&(i.activeTexture(k),O=k)}function ct(k,ye,pe){pe===void 0&&(O===null?pe=i.TEXTURE0+q-1:pe=O);let Be=W[pe];Be===void 0&&(Be={type:void 0,texture:void 0},W[pe]=Be),(Be.type!==k||Be.texture!==ye)&&(O!==pe&&(i.activeTexture(pe),O=pe),i.bindTexture(k,ye||ge[k]),Be.type=k,Be.texture=ye)}function Y(){let k=W[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function xt(){try{i.compressedTexImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function yt(){try{i.texSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function X(){try{i.texStorage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function R(){try{i.texStorage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function T(){try{i.texImage2D(...arguments)}catch(k){rt("WebGLState:",k)}}function V(){try{i.texImage3D(...arguments)}catch(k){rt("WebGLState:",k)}}function re(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function j(k,ye){f[k]!==ye&&(i.pixelStorei(k,ye),f[k]=ye)}function xe(k){G.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),G.copy(k))}function ve(k){oe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),oe.copy(k))}function de(k,ye){let pe=c.get(ye);pe===void 0&&(pe=new WeakMap,c.set(ye,pe));let Be=pe.get(k);Be===void 0&&(Be=i.getUniformBlockIndex(ye,k.name),i.uniformBlockBinding(ye,Be,Be),pe.set(k,Be))}function fe(k,ye,pe){let Ie=c.get(ye).get(k);l[Ie]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,pe),l[Ie]=pe)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},O=null,W={},d={},l={},u=new WeakMap,g=[],y=null,p=!1,m=null,E=null,M=null,x=null,v=null,w=null,_=null,b=new et(0,0,0),C=0,A=!1,I=null,H=null,z=null,L=null,U=null,G.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:me,disable:Pe,bindFramebuffer:We,drawBuffers:Ee,useProgram:Me,setBlending:_e,setMaterial:Q,setFlipSided:we,setCullFace:Te,setLineWidth:Ve,setPolygonOffset:Ue,setScissorTest:je,activeTexture:Xe,bindTexture:ct,unbindTexture:Y,compressedTexImage2D:xt,compressedTexImage3D:Ze,texImage2D:T,texImage3D:V,pixelStorei:j,getParameter:re,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:X,texStorage3D:R,texSubImage2D:yt,texSubImage3D:Ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:ue,scissor:xe,viewport:ve,reset:He}}function rM(i,e,t,n,s,o,a){let r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,T){return p?new OffscreenCanvas(R,T):to("canvas")}function E(R,T,V){let re=1,j=X(R);if((j.width>V||j.height>V)&&(re=V/Math.max(j.width,j.height)),re<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let xe=Math.floor(re*j.width),ve=Math.floor(re*j.height);d===void 0&&(d=m(xe,ve));let de=T?m(xe,ve):d;return de.width=xe,de.height=ve,de.getContext("2d").drawImage(R,0,0,xe,ve),it("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+xe+"x"+ve+")."),de}else return"data"in R&&it("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function M(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,T,V,re,j,xe=!1){if(R!==null){if(i[R]!==void 0)return i[R];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;re&&(ve=e.get("EXT_texture_norm16"),ve||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===i.RED&&(V===i.FLOAT&&(de=i.R32F),V===i.HALF_FLOAT&&(de=i.R16F),V===i.UNSIGNED_BYTE&&(de=i.R8),V===i.UNSIGNED_SHORT&&ve&&(de=ve.R16_EXT),V===i.SHORT&&ve&&(de=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(de=i.R8UI),V===i.UNSIGNED_SHORT&&(de=i.R16UI),V===i.UNSIGNED_INT&&(de=i.R32UI),V===i.BYTE&&(de=i.R8I),V===i.SHORT&&(de=i.R16I),V===i.INT&&(de=i.R32I)),T===i.RG&&(V===i.FLOAT&&(de=i.RG32F),V===i.HALF_FLOAT&&(de=i.RG16F),V===i.UNSIGNED_BYTE&&(de=i.RG8),V===i.UNSIGNED_SHORT&&ve&&(de=ve.RG16_EXT),V===i.SHORT&&ve&&(de=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(de=i.RG8UI),V===i.UNSIGNED_SHORT&&(de=i.RG16UI),V===i.UNSIGNED_INT&&(de=i.RG32UI),V===i.BYTE&&(de=i.RG8I),V===i.SHORT&&(de=i.RG16I),V===i.INT&&(de=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(de=i.RGB8UI),V===i.UNSIGNED_SHORT&&(de=i.RGB16UI),V===i.UNSIGNED_INT&&(de=i.RGB32UI),V===i.BYTE&&(de=i.RGB8I),V===i.SHORT&&(de=i.RGB16I),V===i.INT&&(de=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),V===i.UNSIGNED_INT&&(de=i.RGBA32UI),V===i.BYTE&&(de=i.RGBA8I),V===i.SHORT&&(de=i.RGBA16I),V===i.INT&&(de=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&ve&&(de=ve.RGB16_EXT),V===i.SHORT&&ve&&(de=ve.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),T===i.RGBA){let fe=xe?$o:Mt.getTransfer(j);V===i.FLOAT&&(de=i.RGBA32F),V===i.HALF_FLOAT&&(de=i.RGBA16F),V===i.UNSIGNED_BYTE&&(de=fe===At?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ve&&(de=ve.RGBA16_EXT),V===i.SHORT&&ve&&(de=ve.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function _(R,T){let V;return R?T===null||T===Qn||T===ys?V=i.DEPTH24_STENCIL8:T===ei?V=i.DEPTH32F_STENCIL8:T===Eo&&(V=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===ys?V=i.DEPTH_COMPONENT24:T===ei?V=i.DEPTH_COMPONENT32F:T===Eo&&(V=i.DEPTH_COMPONENT16),V}function b(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,g.add(T),y.register(R,T,T)}function A(R){let T=n.get(R).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function I(R){z(R.target)}function H(R){L(R.target)}function z(R){R.removeEventListener("dispose",I),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function L(R){R.removeEventListener("dispose",H),A(R),K(R)}function U(){for(let R of g){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}g.clear(),f.clear()}function q(R){let T=n.get(R);if(T.__webglInit===void 0)return;let V=R.source,re=u.get(V);if(re){let j=re[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&D(R),Object.keys(re).length===0&&u.delete(V)}n.remove(R)}function D(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let V=R.source,re=u.get(V);delete re[T.__cacheKey],a.memory.textures--}function K(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&z(V),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let xe=0;xe<T.__webglFramebuffer[j].length;xe++)i.deleteFramebuffer(T.__webglFramebuffer[j][xe]);else i.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)i.deleteFramebuffer(T.__webglFramebuffer[j]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let re=R.textures;for(let j=0,xe=re.length;j<xe;j++){let ve=n.get(re[j]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(re[j])}n.remove(R)}let N=0;function O(){N=0}function W(){return N}function Z(R){N=R}function se(){let R=N;return R>=s.maxTextures&&it("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,R}function G(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function oe(R,T){let V=n.get(R);if(R.isVideoTexture&&ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let re=R.image;if(re===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(V,R,T);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function ce(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Q(V,R,T);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function ge(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Q(V,R,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function me(R,T){let V=n.get(R);if(R.version>0&&V.__version!==R.version){we(V,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Pe={[ci]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},We={[hn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[wl]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Hf]:i.NEVER,[Jh]:i.ALWAYS,[Df]:i.LESS,[$h]:i.LEQUAL,[Nf]:i.EQUAL,[Zh]:i.GEQUAL,[Bf]:i.GREATER,[Uf]:i.NOTEQUAL};function Me(R,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===wl||T.magFilter===Cr||T.magFilter===Hi||T.minFilter===Rn||T.minFilter===wl||T.minFilter===Cr||T.minFilter===Hi)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Pe[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pe[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pe[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,We[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,We[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Cr&&T.minFilter!==Hi||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Se(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",I),C(T));let re=T.source,j=u.get(re);j===void 0&&(j={},u.set(re,j));let xe=G(T);if(xe!==R.__cacheKey){j[xe]===void 0&&(j[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[xe].usedTimes++;let ve=j[R.__cacheKey];ve!==void 0&&(j[R.__cacheKey].usedTimes--,ve.usedTimes===0&&D(T)),R.__cacheKey=xe,R.__webglTexture=j[xe].texture}return V}function ne(R,T,V){return Math.floor(Math.floor(R/V)/T)}function _e(R,T,V,re){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,re,T.data);else{xe.sort((k,ye)=>k.start-ye.start);let ve=0;for(let k=1;k<xe.length;k++){let ye=xe[ve],pe=xe[k],Be=ye.start+ye.count,Ie=ne(pe.start,T.width,4),De=ne(ye.start,T.width,4);pe.start<=Be+1&&Ie===De&&ne(pe.start+pe.count-1,T.width,4)===Ie?ye.count=Math.max(ye.count,pe.start+pe.count-ye.start):(++ve,xe[ve]=pe)}xe.length=ve+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let k=0,ye=xe.length;k<ye;k++){let pe=xe[k],Be=Math.floor(pe.start/4),Ie=Math.ceil(pe.count/4),De=Be%T.width,Qe=Math.floor(Be/T.width),ft=Ie,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,De,Qe,ft,Ce,V,re,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Q(R,T,V){let re=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=i.TEXTURE_3D);let j=Se(R,T),xe=T.source;t.bindTexture(re,R.__webglTexture,i.TEXTURE0+V);let ve=n.get(xe);if(xe.version!==ve.__version||j===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let Ce=Mt.getPrimaries(Mt.workingColorSpace),nt=T.colorSpace===Ni?null:Mt.getPrimaries(T.colorSpace),dt=T.colorSpace===Ni||Ce===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=E(T.image,!1,s.maxTextureSize);fe=ue(T,fe);let He=o.convert(T.format,T.colorSpace),k=o.convert(T.type),ye=w(T.internalFormat,He,k,T.normalized,T.colorSpace,T.isVideoTexture);Me(re,T);let pe,Be=T.mipmaps,Ie=T.isVideoTexture!==!0,De=ve.__version===void 0||j===!0,Qe=xe.dataReady,ft=b(T,fe);if(T.isDepthTexture)ye=_(T.format===Di,T.type),De&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,ye,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,He,k,null));else if(T.isDataTexture)if(Be.length>0){Ie&&De&&t.texStorage2D(i.TEXTURE_2D,ft,ye,Be[0].width,Be[0].height);for(let Ce=0,nt=Be.length;Ce<nt;Ce++)pe=Be[Ce],Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,He,k,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,He,k,pe.data);T.generateMipmaps=!1}else Ie?(De&&t.texStorage2D(i.TEXTURE_2D,ft,ye,fe.width,fe.height),Qe&&_e(T,fe,He,k)):t.texImage2D(i.TEXTURE_2D,0,ye,fe.width,fe.height,0,He,k,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ie&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ye,Be[0].width,Be[0].height,fe.depth);for(let Ce=0,nt=Be.length;Ce<nt;Ce++)if(pe=Be[Ce],T.format!==ni)if(He!==null)if(Ie){if(Qe)if(T.layerUpdates.size>0){let dt=ad(pe.width,pe.height,T.format,T.type);for(let ke of T.layerUpdates){let Pt=pe.data.subarray(ke*dt/pe.data.BYTES_PER_ELEMENT,(ke+1)*dt/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,ke,pe.width,pe.height,1,He,Pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,fe.depth,He,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,pe.width,pe.height,fe.depth,0,pe.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,pe.width,pe.height,fe.depth,He,k,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,ye,pe.width,pe.height,fe.depth,0,He,k,pe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ie&&De&&t.texStorage2D(i.TEXTURE_2D,ft,ye,Be[0].width,Be[0].height);for(let Ce=0,nt=Be.length;Ce<nt;Ce++)pe=Be[Ce],T.format!==ni?He!==null?Ie?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,He,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,pe.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,pe.width,pe.height,He,k,pe.data):t.texImage2D(i.TEXTURE_2D,Ce,ye,pe.width,pe.height,0,He,k,pe.data)}else if(T.isDataArrayTexture)if(Ie){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ye,fe.width,fe.height,fe.depth),Qe)if(T.layerUpdates.size>0){let Ce=ad(fe.width,fe.height,T.format,T.type);for(let nt of T.layerUpdates){let dt=fe.data.subarray(nt*Ce/fe.data.BYTES_PER_ELEMENT,(nt+1)*Ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,fe.width,fe.height,1,He,k,dt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,He,k,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,fe.width,fe.height,fe.depth,0,He,k,fe.data);else if(T.isData3DTexture)Ie?(De&&t.texStorage3D(i.TEXTURE_3D,ft,ye,fe.width,fe.height,fe.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,He,k,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ye,fe.width,fe.height,fe.depth,0,He,k,fe.data);else if(T.isFramebufferTexture){if(De)if(Ie)t.texStorage2D(i.TEXTURE_2D,ft,ye,fe.width,fe.height);else{let Ce=fe.width,nt=fe.height;for(let dt=0;dt<ft;dt++)t.texImage2D(i.TEXTURE_2D,dt,ye,Ce,nt,0,He,k,null),Ce>>=1,nt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Ce=i.canvas;if(Ce.hasAttribute("layoutsubtree")||Ce.setAttribute("layoutsubtree","true"),fe.parentNode!==Ce){Ce.appendChild(fe),f.add(T),Ce.onpaint=nt=>{let dt=nt.changedElements;for(let ke of f)dt.includes(ke.image)&&(ke.needsUpdate=!0)},Ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let dt=i.RGBA,ke=i.RGBA,Pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,ke,Pt,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Be.length>0){if(Ie&&De){let Ce=X(Be[0]);t.texStorage2D(i.TEXTURE_2D,ft,ye,Ce.width,Ce.height)}for(let Ce=0,nt=Be.length;Ce<nt;Ce++)pe=Be[Ce],Ie?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,He,k,pe):t.texImage2D(i.TEXTURE_2D,Ce,ye,He,k,pe);T.generateMipmaps=!1}else if(Ie){if(De){let Ce=X(fe);t.texStorage2D(i.TEXTURE_2D,ft,ye,Ce.width,Ce.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,k,fe)}else t.texImage2D(i.TEXTURE_2D,0,ye,He,k,fe);M(T)&&T.mipmapsAutoUpdate===!0&&x(re),ve.__version=xe.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function we(R,T,V){if(T.image.length!==6)return;let re=Se(R,T),j=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let xe=n.get(j);if(j.version!==xe.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let ve=Mt.getPrimaries(Mt.workingColorSpace),de=T.colorSpace===Ni?null:Mt.getPrimaries(T.colorSpace),fe=T.colorSpace===Ni||ve===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let He=T.isCompressedTexture||T.image[0].isCompressedTexture,k=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let ke=0;ke<6;ke++)!He&&!k?ye[ke]=E(T.image[ke],!0,s.maxCubemapSize):ye[ke]=k?T.image[ke].image:T.image[ke],ye[ke]=ue(T,ye[ke]);let pe=ye[0],Be=o.convert(T.format,T.colorSpace),Ie=o.convert(T.type),De=w(T.internalFormat,Be,Ie,T.normalized,T.colorSpace),Qe=T.isVideoTexture!==!0,ft=xe.__version===void 0||re===!0,Ce=j.dataReady,nt=b(T,pe);Me(i.TEXTURE_CUBE_MAP,T);let dt;if(T.isDepthTexture){if(De=_(T.format===Di,T.type),ft)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,pe.width,pe.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,pe.width,pe.height,0,Be,Ie,null)}else if(He){Qe&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,De,pe.width,pe.height);for(let ke=0;ke<6;ke++){dt=ye[ke].mipmaps;for(let Pt=0;Pt<dt.length;Pt++){let rn=dt[Pt];T.format!==ni?Be!==null?Qe?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt,0,0,rn.width,rn.height,Be,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt,De,rn.width,rn.height,0,rn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt,0,0,rn.width,rn.height,Be,Ie,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt,De,rn.width,rn.height,0,Be,Ie,rn.data)}}}else{if(dt=T.mipmaps,Qe&&ft){dt.length>0&&nt++;let ke=X(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,De,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(k){Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ye[ke].width,ye[ke].height,Be,Ie,ye[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,ye[ke].width,ye[ke].height,0,Be,Ie,ye[ke].data);for(let Pt=0;Pt<dt.length;Pt++){let Fi=dt[Pt].image[ke].image;Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt+1,0,0,Fi.width,Fi.height,Be,Ie,Fi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt+1,De,Fi.width,Fi.height,0,Be,Ie,Fi.data)}}else{Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Be,Ie,ye[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,Be,Ie,ye[ke]);for(let Pt=0;Pt<dt.length;Pt++){let rn=dt[Pt];Qe?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt+1,0,0,Be,Ie,rn.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Pt+1,De,Be,Ie,rn.image[ke])}}}M(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),xe.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Te(R,T,V,re,j,xe){let ve=o.convert(V.format,V.colorSpace),de=o.convert(V.type),fe=w(V.internalFormat,ve,de,V.normalized,V.colorSpace),He=n.get(T),k=n.get(V);if(k.__renderTarget=T,!He.__hasExternalTextures){let ye=Math.max(1,T.width>>xe),pe=Math.max(1,T.height>>xe);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,xe,fe,ye,pe,T.depth,0,ve,de,null):t.texImage2D(j,xe,fe,ye,pe,0,ve,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Ae(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,j,k.__webglTexture,0,yt(T)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,j,k.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let re=T.depthTexture,j=re&&re.isDepthTexture?re.type:null,xe=_(T.stencilBuffer,j),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),xe,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),xe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let re=T.textures;for(let j=0;j<re.length;j++){let xe=re[j],ve=o.convert(xe.format,xe.colorSpace),de=o.convert(xe.type),fe=w(xe.internalFormat,ve,de,xe.normalized,xe.colorSpace);Ae(T)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),fe,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(R,T,V){let re=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(T.depthTexture);j.__renderTarget=T;let xe=re?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),re?me(T.depthTexture,0):oe(T.depthTexture,0);let ve=j.__webglTexture,de=yt(T),fe=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,He=T.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ai)Ae(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,fe,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,He,fe,ve,0);else if(T.depthTexture.format===Di)Ae(T)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,fe,ve,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,He,fe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){let T=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let re=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",j)};re.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=re}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Ue(T.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Ue(T.__webglFramebuffer[0],R,0):Ue(T.__webglFramebuffer,R,0);else if(V){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=i.createRenderbuffer(),Ve(T.__webglDepthbuffer[re],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ve(T.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(R,T,V){let re=n.get(R);T!==void 0&&Te(re.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&je(R)}function ct(R){let T=R.texture,V=n.get(R),re=n.get(T);R.addEventListener("dispose",H),C(R);let j=R.textures,xe=R.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=T.version,a.memory.textures++),xe){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let fe=0;fe<T.mipmaps.length;fe++)V.__webglFramebuffer[de][fe]=i.createFramebuffer()}else V.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)V.__webglFramebuffer[de]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ve)for(let de=0,fe=j.length;de<fe;de++){let He=n.get(j[de]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Ae(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<j.length;de++){let fe=j[de];V.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let He=o.convert(fe.format,fe.colorSpace),k=o.convert(fe.type),ye=w(fe.internalFormat,He,k,fe.normalized,fe.colorSpace,R.isXRRenderTarget===!0),pe=yt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,ye,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,V.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Te(V.__webglFramebuffer[de][fe],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Te(V.__webglFramebuffer[de],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);M(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let de=0,fe=j.length;de<fe;de++){let He=j[de],k=n.get(He),ye=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ye=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,k.__webglTexture),Me(ye,He),Te(V.__webglFramebuffer,R,He,i.COLOR_ATTACHMENT0+de,ye,0),M(He)&&x(ye)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,re.__webglTexture),Me(de,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Te(V.__webglFramebuffer[fe],R,T,i.COLOR_ATTACHMENT0,de,fe);else Te(V.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,de,0);M(T)?x(de):T.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function Y(R){let T=R.textures;for(let V=0,re=T.length;V<re;V++){let j=T[V];if(M(j)&&j.mipmapsAutoUpdate===!0){let xe=v(R),ve=n.get(j).__webglTexture;t.bindTexture(xe,ve),x(xe),t.unbindTexture()}}}let xt=[];function Ze(R){if(R.samples>0){if(Ae(R)===!1){let T=R.textures,V=R.width,re=R.height,j=i.COLOR_BUFFER_BIT,xe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),de=T.length>1;if(de)for(let He=0;He<T.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let He=0;He<T.length;He++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[He]);let k=n.get(T[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,j,i.NEAREST),l===!0&&(xt.length=0,xt.push(i.COLOR_ATTACHMENT0+He),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&xt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let He=0;He<T.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,ve.__webglColorRenderbuffer[He]);let k=n.get(T[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function yt(R){return Math.min(s.maxSamples,R.samples)}function Ae(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ee(R){let T=a.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function ue(R,T){let V=R.colorSpace,re=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==qo&&V!==Ni&&(Mt.getTransfer(V)===At?(re!==ni||j!==In)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",V)),T}function X(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=O,this.getTextureUnits=W,this.setTextureUnits=Z,this.setTexture2D=oe,this.setTexture2DArray=ce,this.setTexture3D=ge,this.setTextureCube=me,this.rebindTextures=Xe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Ae,this.dispose=U}function aM(i,e){function t(n,s=Ni){let o,a=Mt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===ni)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===qh)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===Pr||n===Ir||n===Lr||n===Hr)if(a===At)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Pr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Pr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Hl||n===Dl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Il)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Bl||n===Ul||n===Fl||n===Ol||n===Dr||n===kl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Nl||n===Bl)return a===At?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return o.COMPRESSED_R11_EAC;if(n===Ol)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return o.COMPRESSED_RG11_EAC;if(n===kl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Gl||n===Vl||n===Wl||n===Xl||n===Yl||n===ql||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===zl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===At?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===tc)return a===At?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===oc||n===Nr||n===rc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===sc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function dM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,sd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,E,M,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?o(p,m):m.isMeshLambertMaterial?(o(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(o(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,x)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),y(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&r(p,m)):m.isPointsMaterial?l(p,m,E,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),M=E.envMap,x=E.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function r(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uM(i,e,t,n){let s={},o={};function a(E,M){let x=M.program;n.uniformBlockBinding(E,x,s[E.id])}function r(E,M){let x=s[E.id];x===void 0&&(g(E),x=l(E),s[E.id]=x,E.addEventListener("dispose",p));let v=M.program;n.updateUBOMapping(E,v);let w=e.render.frame;o[E.id]!==w&&(c(E),o[E.id]=w)}function l(E){let M=i.createBuffer(),x=E.__size,v=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,x,v),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(E){let M=s[E.id],x=E.uniforms,v=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,_=x.length;w<_;w++){let b=x[w];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)h(b[C],w,C,v);else h(b,w,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,M,x,v){if(d(E,M,x,v)===!0){let w=E.__offset,_=E.value;if(Array.isArray(_)){let b=0;for(let C=0;C<_.length;C++){let A=_[C],I=y(A,!0);f(A,E.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,E.__data)}}function f(E,M,x){typeof E=="number"||typeof E=="boolean"?M[x]=E:E.isMatrix3?(M[x]=E.elements[0],M[x+1]=E.elements[1],M[x+2]=E.elements[2],M[x+3]=0,M[x+4]=E.elements[3],M[x+5]=E.elements[4],M[x+6]=E.elements[5],M[x+7]=0,M[x+8]=E.elements[6],M[x+9]=E.elements[7],M[x+10]=E.elements[8],M[x+11]=0):ArrayBuffer.isView(E)?M.set(E.subarray(0,M.length-x),x):E.toArray(M,x)}function d(E,M,x,v){let w=E.value,_=M+"_"+x;if(Array.isArray(w)){v[_]===void 0&&(v[_]=[]);let b=v[_],C=!1;for(let A=0;A<w.length;A++)u(w[A],b,A)===!0&&(C=!0);return C}return u(w,v,_)}function u(E,M,x){if(M[x]===void 0)return typeof E=="number"||typeof E=="boolean"?M[x]=E:ArrayBuffer.isView(E)?M[x]=E.slice():M[x]=E.clone(),!0;{let v=M[x];if(typeof E=="number"||typeof E=="boolean"){if(v!==E)return M[x]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(v.equals(E)===!1)return v.copy(E),!0}}return!1}function g(E){let M=E.uniforms,x=0,v=16;for(let _=0,b=M.length;_<b;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let A=0,I=C.length;A<I;A++){let H=C[A],z=Array.isArray(H.value)?H.value:[H.value],L=Array.isArray(M[_])||Array.isArray(H.value),U=x;for(let D=0,K=z.length;D<K;D++){let N=z[D],O=y(N,L),W=x%v,Z=W%O.boundary,se=W+Z;x+=Z,se!==0&&v-se<O.storage&&(x+=v-se),D===0&&(U=x),x+=O.storage}let q=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new q((x-U)/Float32Array.BYTES_PER_ELEMENT),H.__offset=U}}let w=x%v;return w>0&&(x+=v-w),E.__size=x,E.__cache={},this}function y(E,M){let x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=16,x.storage=48):E.isMatrix4?(x.boundary=16,x.storage=64):E.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(x.boundary=16,x.storage=E.byteLength):it("WebGLRenderer: Unsupported uniform value type.",E),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(E){let M=E.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(let E in s)i.deleteBuffer(s[E]);s={},o={}}return{bind:a,update:r,dispose:m}}function pM(){return fi===null&&(fi=new $a(fM,16,16,ji,ti),fi.name="DFG_LUT",fi.minFilter=Rn,fi.magFilter=Rn,fi.wrapS=Pn,fi.wrapT=Pn,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Ig,Lg,Hg,Dg,Ng,Bg,Ug,Fg,Og,kg,zg,Gg,Vg,Wg,Xg,Yg,qg,$g,Zg,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,ox,rx,ax,lx,cx,hx,dx,ux,fx,px,mx,gx,xx,yx,_x,Ex,Mx,bx,vx,wx,Tx,Sx,Rx,Ax,Cx,Px,Ix,Lx,Hx,Dx,Nx,Bx,Ux,Fx,Ox,kx,zx,Gx,Vx,Wx,Xx,Yx,qx,$x,Zx,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,oy,ry,ay,ly,cy,hy,dy,uy,fy,py,my,gy,xy,yy,_y,Ey,My,by,vy,wy,Ty,Sy,Ry,Ay,Cy,Py,Iy,Ly,Hy,Dy,Ny,By,Uy,Fy,Oy,ky,zy,Gy,Vy,Wy,Xy,Yy,qy,$y,Zy,Jy,Ky,jy,Qy,e_,t_,n_,i_,s_,o_,r_,a_,l_,c_,mt,ze,pi,lc,h_,Mp,Fr,Qf,g_,x_,bp,vp,y_,__,E_,hc,I_,wp,Tp,Sp,Rp,Ap,Cp,ip,sp,op,rp,ap,gd,xd,yd,pd,Mo,EE,ME,hp,TE,cc,IE,HE,NE,UE,OE,GE,Ed,Md,JE,eM,tM,nM,iM,_p,Br,md,lM,cM,bd,vd,hM,Pp,fM,fi,Or,zr=ki(()=>{fd();fd();Ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ug=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Og=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ex=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Cx=`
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qx=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,My=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,by=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform float backgroundBlurriness;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Oy=`#define DISTANCE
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Zy=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,Ky=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Ig,alphahash_pars_fragment:Lg,alphamap_fragment:Hg,alphamap_pars_fragment:Dg,alphatest_fragment:Ng,alphatest_pars_fragment:Bg,aomap_fragment:Ug,aomap_pars_fragment:Fg,batching_pars_vertex:Og,batching_vertex:kg,begin_vertex:zg,beginnormal_vertex:Gg,bsdfs:Vg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:Yg,clipping_planes_pars_fragment:qg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Zg,color_fragment:Jg,color_pars_fragment:Kg,color_pars_vertex:jg,color_vertex:Qg,common:ex,defaultnormal_vertex:tx,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:sx,emissivemap_pars_fragment:ox,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:hx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:yx,lights_lambert_fragment:_x,lights_lambert_pars_fragment:Ex,lights_pars_begin:Mx,lights_toon_fragment:vx,lights_toon_pars_fragment:wx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Sx,lights_physical_fragment:Rx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Cx,lights_fragment_maps:Px,lights_fragment_end:Ix,lightprobes_pars_fragment:Lx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Bx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:Ox,map_particle_pars_fragment:kx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Gx,morphinstance_vertex:Vx,morphcolor_vertex:Wx,morphnormal_vertex:Xx,morphtarget_pars_vertex:Yx,morphtarget_vertex:qx,normal_fragment_begin:$x,normal_fragment_maps:Zx,normal_pars_fragment:Jx,normal_pars_vertex:Kx,normal_vertex:jx,normalmap_pars_fragment:Qx,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:sy,packing:oy,premultiplied_alpha_fragment:ry,project_vertex:ay,dithering_fragment:ly,dithering_pars_fragment:cy,roughnessmap_fragment:hy,roughnessmap_pars_fragment:dy,shadowmap_pars_fragment:uy,shadowmap_pars_vertex:fy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:xy,skinning_vertex:yy,skinnormal_vertex:_y,specularmap_fragment:Ey,specularmap_pars_fragment:My,tonemapping_fragment:by,tonemapping_pars_fragment:vy,transmission_fragment:wy,transmission_pars_fragment:Ty,uv_pars_fragment:Sy,uv_pars_vertex:Ry,uv_vertex:Ay,worldpos_vertex:Cy,background_vert:Py,background_frag:Iy,backgroundCube_vert:Ly,backgroundCube_frag:Hy,cube_vert:Dy,cube_frag:Ny,depth_vert:By,depth_frag:Uy,distance_vert:Fy,distance_frag:Oy,equirect_vert:ky,equirect_frag:zy,linedashed_vert:Gy,linedashed_frag:Vy,meshbasic_vert:Wy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:qy,meshmatcap_vert:$y,meshmatcap_frag:Zy,meshnormal_vert:Jy,meshnormal_frag:Ky,meshphong_vert:jy,meshphong_frag:Qy,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:o_,shadow_vert:r_,shadow_frag:a_,sprite_vert:l_,sprite_frag:c_},ze={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},pi={basic:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:vn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:vn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:vn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new et(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:vn([ze.points,ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:vn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:vn([ze.common,ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:vn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:vn([ze.sprite,ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:vn([ze.common,ze.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:vn([ze.lights,ze.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};pi.physical={uniforms:vn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};lc={r:0,b:0,g:0},h_=new Lt,Mp=new at;Mp.set(-1,0,0,0,1,0,0,0,1);Fr=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new J(5,5,5),o=new di({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:ms});o.uniforms.tEquirect.value=t;let a=new S(s,o),r=t.minFilter;return t.minFilter===Hi&&(t.minFilter=Rn),new mo(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(o)}},Qf=256,g_=3,x_=20,bp=256,vp=16,y_=3,__=new F,E_=new et,hc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new S(new J(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:a=256,position:r=__}=o,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(E_));let p=new mo(n,s,h);return p.position.copy(r),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qf,ed(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===_o?this._setSize(e.image.length===0?Qf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ep(e,!1,!1),n=Math.log2(e)-g_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ep(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xs||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=M_(),this._integrationMaterial=b_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/vp);for(let a=0;a<=n;a++){let r=i.lodToRoughness(a,n);if(a>n-y_)o.roughness.value=r,this._renderCube(e,a,this._integrationMaterial);else{let l=r>0?Math.log2(t)+.5*Math.log2(6/(bp*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v_());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(o,0,n)}};I_={[Dh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Ar]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};wp=new En,Tp=new Li(1,1),Sp=new nr(1),Rp=new Zo,Ap=new qa,Cp=new tr,ip=[],sp=[],op=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);gd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j_(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yE(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let r=s[o];r.setValue(e,t[r.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let r=e.getActiveUniform(t,a),l=e.getUniformLocation(t,r.name);_E(r,l,this)}let s=[],o=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):o.push(a);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,a=t.length;o!==a;++o){let r=t[o],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let a=e[s];a.id in t&&n.push(a)}return n}};EE=37297,ME=0;hp=new at;TE={[Dh]:"Linear",[Nh]:"Reinhard",[Bh]:"Cineon",[Ar]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};cc=new F;IE=/^[ \t]*#include +<([\w\d./]+)>/gm;HE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NE={[Rr]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};UE={[_o]:"ENVMAP_MODE_REFRACTION"};OE={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};GE=0,Ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=GE++,this.code=e,this.usedTimes=0}};JE=0;eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`,nM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],iM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],_p=new Lt,Br=new F,md=new F;lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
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

}`,bd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new S(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Kn{constructor(e,t){super();let n=this,s=null,o=1,a=null,r="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,y=typeof XRWebGLBinding!="undefined",p=new bd,m={},E=t.getContextAttributes(),M=null,x=null,v=[],w=[],_=new Re,b=null,C=null,A=new Sn;A.viewport=new zt;let I=new Sn;I.viewport=new zt;let H=[A,I],z=new yl,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let oe=v[G];return oe===void 0&&(oe=new ro,v[G]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(G){let oe=v[G];return oe===void 0&&(oe=new ro,v[G]=oe),oe.getGripSpace()},this.getHand=function(G){let oe=v[G];return oe===void 0&&(oe=new ro,v[G]=oe),oe.getHandSpace()};function q(G){let oe=w.indexOf(G.inputSource);if(oe===-1)return;let ce=v[oe];ce!==void 0&&(ce.update(G.inputSource,G.frame,c||a),ce.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",K);for(let G=0;G<v.length;G++){let oe=w[G];oe!==null&&(w[G]=null,v[G].disconnect(oe))}L=null,U=null,p.reset();for(let G in m)delete m[G];if(e.setRenderTarget(M),u=null,d=null,f=null,s=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),C!==null){let G=C.camera;G.fov=C.fov,G.zoom=C.zoom,G.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){o=G,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){r=G,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",D),s.addEventListener("inputsourceschange",K),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ge=null,me=null;E.depth&&(me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=E.stencil?Di:Ai,ge=E.stencil?ys:Qn);let Pe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Fn(d.textureWidth,d.textureHeight,{format:ni,type:In,depthTexture:new Li(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Fn(u.framebufferWidth,u.framebufferHeight,{format:ni,type:In,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(r),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(G){for(let oe=0;oe<G.removed.length;oe++){let ce=G.removed[oe],ge=w.indexOf(ce);ge>=0&&(w[ge]=null,v[ge].disconnect(ce))}for(let oe=0;oe<G.added.length;oe++){let ce=G.added[oe],ge=w.indexOf(ce);if(ge===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=w.length){w.push(ce),ge=Pe;break}else if(w[Pe]===null){w[Pe]=ce,ge=Pe;break}if(ge===-1)break}let me=v[ge];me&&me.connect(ce)}}function N(G,oe){oe===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(oe.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let oe=G.near,ce=G.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),z.near=I.near=A.near=oe,z.far=I.far=A.far=ce,(L!==z.near||U!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,U=z.far),z.layers.mask=G.layers.mask|6,A.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let ge=G.parent,me=z.cameras;N(z,ge);for(let Pe=0;Pe<me.length;Pe++)N(me[Pe],ge);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&G.isPerspectiveCamera&&(C={camera:G,fov:G.fov,zoom:G.zoom}),O(G,z,ge)};function O(G,oe,ce){ce===null?G.matrix.copy(oe.matrixWorld):(G.matrix.copy(ce.matrixWorld),G.matrix.invert(),G.matrix.multiply(oe.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(oe.projectionMatrix),G.projectionMatrixInverse.copy(oe.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=io*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(G){return m[G]};let W=null;function Z(G,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let ge=!1;ce.length!==z.cameras.length&&(z.cameras.length=0,ge=!0);for(let Ee=0;Ee<ce.length;Ee++){let Me=ce[Ee],Se=null;if(u!==null)Se=u.getViewport(Me);else{let _e=f.getViewSubImage(d,Me);Se=_e.viewport,Ee===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let ne=H[Ee];ne===void 0&&(ne=new Sn,ne.layers.enable(Ee),ne.viewport=new zt,H[Ee]=ne),ne.matrix.fromArray(Me.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Me.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Se.x,Se.y,Se.width,Se.height),Ee===0&&(z.matrix.copy(ne.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ge===!0&&z.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ee=f.getDepthInformation(ce[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ee=0;Ee<ce.length;Ee++){let Me=ce[Ee].camera;if(Me){let Se=m[Me];Se||(Se=new ir,m[Me]=Se);let ne=f.getCameraImage(Me);Se.sourceTexture=ne}}}}for(let ce=0;ce<v.length;ce++){let ge=w[ce],me=v[ce];ge!==null&&me!==void 0&&me.update(ge,oe,c||a)}W&&W(G,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let se=new Ep;se.setAnimationLoop(Z),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},hM=new Lt,Pp=new at;Pp.set(-1,0,0,0,1,0,0,0,1);fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;Or=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=In}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=u,p=new Set([Pl,Cl,Al]),m=new Set([In,Qn,Eo,ys,Sl,Rl]),E=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},v=null,w=null,_=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,H=null,z=null,L=null,U=null;this._outputColorSpace=ut;let q=0,D=0,K=null,N=-1,O=null,W=new zt,Z=new zt,se=null,G=new et(0),oe=0,ce=t.width,ge=t.height,me=1,Pe=null,We=null,Ee=new zt(0,0,ce,ge),Me=new zt(0,0,ce,ge),Se=!1,ne=new qi,_e=new Za,Q=!1,we=!1,Te=new Lt,Ve=new F,Ue=new zt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function ct(){return K===null?me:1}let Y=n;function xt(P,$){return t.getContext(P,$)}let Ze,yt,Ae,ee,ue,X,R,T,V,re,j,xe,ve,de,fe,He,k,ye,pe,Be,Ie,De,Qe;try{let P={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",dt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Y===null){let $="webgl2";if(Y=xt($,P),Y===null)throw xt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(P){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),rt("WebGLRenderer: "+P.message),P}function ft(){Ze=new T_(Y),Ze.init(),Ie=new aM(Y,Ze),yt=new p_(Y,Ze,e,Ie),Ae=new oM(Y,Ze),yt.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),z=Y.createFramebuffer(),L=Y.createFramebuffer(),U=Y.createFramebuffer(),ee=new A_(Y),ue=new XE,X=new rM(Y,Ze,Ae,ue,yt,Ie,ee),R=new w_(A),T=new Pg(Y),De=new u_(Y,T),V=new S_(Y,T,ee,De),re=new P_(Y,V,T,De,ee),ye=new C_(Y,yt,X),fe=new m_(ue),j=new WE(A,R,Ze,yt,De,fe),xe=new dM(A,ue),ve=new qE,de=new QE(Ze),k=new d_(A,R,Ae,re,g,l),He=new sM(A,re,yt),Qe=new uM(Y,ee,yt,Ae),pe=new f_(Y,Ze,ee),Be=new R_(Y,Ze,ee),ee.programs=j.programs,A.capabilities=yt,A.extensions=Ze,A.properties=ue,A.renderLists=ve,A.shadowMap=He,A.state=Ae,A.info=ee}y!==In&&(C=new L_(y,t.width,t.height,r,s,o));let Ce=new vd(A,Y);this.xr=Ce,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let P=Ze.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ze.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(P){P!==void 0&&(me=P,this.setSize(ce,ge,!1))},this.getSize=function(P){return P.set(ce,ge)},this.setSize=function(P,$,le=!0){if(Ce.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=P,ge=$,t.width=Math.floor(P*me),t.height=Math.floor($*me),le===!0&&(t.style.width=P+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(ce*me,ge*me).floor()},this.setDrawingBufferSize=function(P,$,le){ce=P,ge=$,me=le,t.width=Math.floor(P*le),t.height=Math.floor($*le),this.setViewport(0,0,P,$)},this.setEffects=function(P){if(y===In){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let $=0;$<P.length;$++)if(P[$].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(W)},this.getViewport=function(P){return P.copy(Ee)},this.setViewport=function(P,$,le,te){P.isVector4?Ee.set(P.x,P.y,P.z,P.w):Ee.set(P,$,le,te),Ae.viewport(W.copy(Ee).multiplyScalar(ct()).round())},this.getScissor=function(P){return P.copy(Me)},this.setScissor=function(P,$,le,te){P.isVector4?Me.set(P.x,P.y,P.z,P.w):Me.set(P,$,le,te),Ae.scissor(Z.copy(Me).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(P){Ae.setScissorTest(Se=P)},this.setOpaqueSort=function(P){Pe=P},this.setTransparentSort=function(P){We=P},this.getClearColor=function(P){return P.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(P=!0,$=!0,le=!0){let te=0;if(P){let ie=!1;if(K!==null){let Oe=K.texture.format;ie=p.has(Oe)}if(ie){let Oe=K.texture.type,Ye=m.has(Oe),Fe=k.getClearColor(),Ge=k.getClearAlpha(),Je=Fe.r,lt=Fe.g,_t=Fe.b;Ye?(E[0]=Je,E[1]=lt,E[2]=_t,E[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,E)):(M[0]=Je,M[1]=lt,M[2]=_t,M[3]=Ge,Y.clearBufferiv(Y.COLOR,0,M))}else te|=Y.COLOR_BUFFER_BIT}$&&(te|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Y.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),H=P},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",dt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),k.dispose(),ve.dispose(),de.dispose(),X.dispose(),ue.dispose(),R.dispose(),re.dispose(),V.dispose(),De.dispose(),Qe.dispose(),j.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",du),Ce.removeEventListener("sessionend",uu),rs.stop()};function nt(P){P.preventDefault(),jh("WebGLRenderer: Context Lost."),I=!0}function dt(){jh("WebGLRenderer: Context Restored."),I=!1;let P=ee.autoReset,$=He.enabled,le=He.autoUpdate,te=He.needsUpdate,ie=He.type;ft(),ee.autoReset=P,He.enabled=$,He.autoUpdate=le,He.needsUpdate=te,He.type=ie}function ke(P){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Pt(P){let $=P.target;$.removeEventListener("dispose",Pt),rn($)}function rn(P){Fi(P),ue.remove(P)}function Fi(P){let $=ue.get(P).programs;$!==void 0&&($.forEach(function(le){j.releaseProgram(le)}),P.isShaderMaterial&&j.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,le,te,ie,Oe){$===null&&($=je);let Ye=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Fe=i0(P,$,le,te,ie);Ae.setMaterial(te,Ye);let Ge=le.index,Je=1;if(te.wireframe===!0){if(Ge=V.getWireframeAttribute(le),Ge===void 0)return;Je=2}let lt=le.drawRange,_t=le.attributes.position,qe=lt.start*Je,Et=(lt.start+lt.count)*Je;Oe!==null&&(qe=Math.max(qe,Oe.start*Je),Et=Math.min(Et,(Oe.start+Oe.count)*Je)),Ge!==null?(qe=Math.max(qe,0),Et=Math.min(Et,Ge.count)):_t!=null&&(qe=Math.max(qe,0),Et=Math.min(Et,_t.count));let Jt=Et-qe;if(Jt<0||Jt===1/0)return;De.setup(ie,te,Fe,le,Ge);let Ut,Dt=pe;if(Ge!==null&&(Ut=T.get(Ge),Dt=Be,Dt.setIndex(Ut)),ie.isMesh)te.wireframe===!0?(Ae.setLineWidth(te.wireframeLinewidth*ct()),Dt.setMode(Y.LINES)):Dt.setMode(Y.TRIANGLES);else if(ie.isLine){let gn=te.linewidth;gn===void 0&&(gn=1),Ae.setLineWidth(gn*ct()),ie.isLineSegments?Dt.setMode(Y.LINES):ie.isLineLoop?Dt.setMode(Y.LINE_LOOP):Dt.setMode(Y.LINE_STRIP)}else ie.isPoints?Dt.setMode(Y.POINTS):ie.isSprite&&Dt.setMode(Y.TRIANGLES);if(ie.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let gn=ie._multiDrawStarts,$e=ie._multiDrawCounts,Tn=ie._multiDrawCount,Tt=Ge?T.get(Ge).bytesPerElement:1,as=ue.get(te).currentProgram.getUniforms();for(let xn=0;xn<Tn;xn++)as.setValue(Y,"_gl_DrawID",xn),Dt.render(gn[xn]/Tt,$e[xn])}else if(ie.isInstancedMesh)Dt.renderInstances(qe,Jt,ie.count);else if(le.isInstancedBufferGeometry){let gn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,$e=Math.min(le.instanceCount,gn);Dt.renderInstances(qe,Jt,$e)}else Dt.render(qe,Jt)};function hu(P,$,le,te){H!==null&&P.isNodeMaterial&&H.setObject(te,P),Q===!0&&fe.setState(P,le,!1),P.transparent===!0&&P.side===qt&&P.forceSinglePass===!1?(P.side=Cn,P.needsUpdate=!0,No(P,$,te),P.side=Ki,P.needsUpdate=!0,No(P,$,te),P.side=qt):No(P,$,te)}this.compile=function(P,$,le=null){le===null&&(le=P),H!==null&&H.renderStart(P,$,le),w=de.get(le),w.init($),b.push(w),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),P!==le&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(w.pushLight(ie),ie.castShadow&&w.pushShadow(ie))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),we=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,we),Q===!0&&fe.setGlobalState(this.clippingPlanes,$),H!==null&&He.render(w.state.shadowsArray,le,$);let te=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Oe=ie.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){let Fe=Oe[Ye];hu(Fe,le,$,ie),te.add(Fe)}else hu(Oe,le,$,ie),te.add(Oe)}),w=b.pop(),H!==null&&H.renderEnd(),te},this.compileAsync=function(P,$,le=null){let te=this.compile(P,$,le);return new Promise(ie=>{function Oe(){if(te.forEach(function(Ye){let Ge=ue.get(Ye).currentProgram;(Ge===void 0||Ge.isReady())&&te.delete(Ye)}),te.size===0){ie(P);return}setTimeout(Oe,10)}Ze.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Gc=null;function t0(P){Gc&&Gc(P)}function du(){rs.stop()}function uu(){rs.start()}let rs=new Ep;rs.setAnimationLoop(t0),typeof self!="undefined"&&rs.setContext(self),this.setAnimationLoop=function(P){Gc=P,Ce.setAnimationLoop(P),P===null?rs.stop():rs.start()},Ce.addEventListener("sessionstart",du),Ce.addEventListener("sessionend",uu),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;H!==null&&H.renderStart(P,$);let le=Ce.enabled===!0&&Ce.isPresenting===!0,te=C!==null&&(K===null||le)&&C.begin(A,K);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera($),$=Ce.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,$,K),w=de.get(P,b.length),w.init($),w.state.textureUnits=X.getTextureUnits(),b.push(w),Te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?_e.setFromArrayCamera($):ne.setFromProjectionMatrix(Te,Yn,$.reversedDepth),we=this.localClippingEnabled,Q=fe.init(this.clippingPlanes,we),v=ve.get(P,_.length),v.init(),_.push(v),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ye=A.xr.getDepthSensingMesh();Ye!==null&&Vc(Ye,$,-1/0,A.sortObjects)}Vc(P,$,0,A.sortObjects),v.finish(),H!==null&&H.updateLights(w.state.lightsArray),A.sortObjects===!0&&v.sort(Pe,We),Xe=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Xe&&k.addToRenderList(v,P),this.info.autoReset===!0&&this.info.reset(),Q===!0&&fe.beginShadows();let ie=w.state.shadowsArray;if(He.render(ie,P,$),Q===!0&&fe.endShadows(),(te&&C.hasRenderPass())===!1){let Ye=v.opaque,Fe=v.transmissive;if(w.setupLights(),$.isArrayCamera){let Ge=$.cameras;if(Fe.length>0)for(let Je=0,lt=Ge.length;Je<lt;Je++){let _t=Ge[Je];pu(Ye,Fe,P,_t)}Xe&&k.render(P);for(let Je=0,lt=Ge.length;Je<lt;Je++){let _t=Ge[Je];fu(v,P,_t,_t.viewport)}}else Fe.length>0&&pu(Ye,Fe,P,$),Xe&&k.render(P),fu(v,P,$)}K!==null&&D===0&&(X.updateMultisampleRenderTarget(K),X.updateRenderTargetMipmap(K)),te&&C.end(A),P.isScene===!0&&P.onAfterRender(A,P,$),De.resetDefaultState(),N=-1,O=null,b.pop(),b.length>0?(w=b[b.length-1],X.setTextureUnits(w.state.textureUnits),Q===!0&&fe.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,H!==null&&H.renderEnd()};function Vc(P,$,le,te){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let Ye=$.isArrayCamera?_e:ne;if(!P.frustumCulled||P.intersectsFrustum(Ye)){te&&Ue.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Te);let Fe=re.update(P),Ge=P.material;Ge.visible&&v.push(P,Fe,Ge,le,Ue.z,null,$)}}else if(P.isMesh||P.isLine||P.isPoints){let Ye=$.isArrayCamera?_e:ne;if(!P.frustumCulled||P.intersectsFrustum(Ye)){let Fe=re.update(P),Ge=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ue.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ue.copy(Fe.boundingSphere.center)),Ue.applyMatrix4(P.matrixWorld).applyMatrix4(Te)),Array.isArray(Ge)){let Je=Fe.groups;for(let lt=0,_t=Je.length;lt<_t;lt++){let qe=Je[lt],Et=Ge[qe.materialIndex];Et&&Et.visible&&v.push(P,Fe,Et,le,Ue.z,qe,$)}}else Ge.visible&&v.push(P,Fe,Ge,le,Ue.z,null,$)}}}let Oe=P.children;for(let Ye=0,Fe=Oe.length;Ye<Fe;Ye++)Vc(Oe[Ye],$,le,te)}function fu(P,$,le,te){let{opaque:ie,transmissive:Oe,transparent:Ye}=P;w.setupLightsView(le),Q===!0&&fe.setGlobalState(A.clippingPlanes,le),te&&Ae.viewport(W.copy(te)),ie.length>0&&ta(ie,$,le),Oe.length>0&&ta(Oe,$,le),Ye.length>0&&ta(Ye,$,le),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function pu(P,$,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[te.id]===void 0){let qe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[te.id]=new Fn(1,1,{generateMipmaps:!0,type:qe?ti:In,minFilter:Hi,samples:Math.max(4,yt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Oe=w.state.transmissionRenderTarget[te.id],Ye=te.viewport||W;Oe.setSize(Ye.z*A.transmissionResolutionScale,Ye.w*A.transmissionResolutionScale);let Fe=A.getRenderTarget(),Ge=A.getActiveCubeFace(),Je=A.getActiveMipmapLevel();A.setRenderTarget(Oe),A.getClearColor(G),oe=A.getClearAlpha(),oe<1&&A.setClearColor(16777215,.5),A.clear(),Xe&&k.render(le);let lt=A.toneMapping;A.toneMapping=ui;let _t=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),w.setupLightsView(te),Q===!0&&fe.setGlobalState(A.clippingPlanes,te),ta(P,le,te),X.updateMultisampleRenderTarget(Oe),X.updateRenderTargetMipmap(Oe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Et=0,Jt=$.length;Et<Jt;Et++){let Ut=$[Et],{object:Dt,geometry:gn,material:$e,group:Tn}=Ut;if($e.side===qt&&Dt.layers.test(te.layers)){let Tt=$e.side;$e.side=Cn,$e.needsUpdate=!0,mu(Dt,le,te,gn,$e,Tn),$e.side=Tt,$e.needsUpdate=!0,qe=!0}}qe===!0&&(X.updateMultisampleRenderTarget(Oe),X.updateRenderTargetMipmap(Oe))}A.setRenderTarget(Fe,Ge,Je),A.setClearColor(G,oe),_t!==void 0&&(te.viewport=_t),A.toneMapping=lt}function ta(P,$,le){let te=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,Oe=P.length;ie<Oe;ie++){let Ye=P[ie],{object:Fe,geometry:Ge,group:Je}=Ye,lt=Ye.material;lt.allowOverride===!0&&te!==null&&(lt=te),Fe.layers.test(le.layers)&&mu(Fe,$,le,Ge,lt,Je)}}function mu(P,$,le,te,ie,Oe){H!==null&&ie.isNodeMaterial&&H.setObject(P,ie),P.onBeforeRender(A,$,le,te,ie,Oe),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(A,$,le,te,P,Oe),ie.transparent===!0&&ie.side===qt&&ie.forceSinglePass===!1?(ie.side=Cn,ie.needsUpdate=!0,A.renderBufferDirect(le,$,te,ie,P,Oe),ie.side=Ki,ie.needsUpdate=!0,A.renderBufferDirect(le,$,te,ie,P,Oe),ie.side=qt):A.renderBufferDirect(le,$,te,ie,P,Oe),P.onAfterRender(A,$,le,te,ie,Oe)}function gu(P){let $=0;for(let le of P)le.texture!==null&&$++;return $}function No(P,$,le){$.isScene!==!0&&($=je);let te=ue.get(P),ie=w.state.lights,Oe=w.state.shadowsArray,Ye=ie.state.version,Fe=j.getParameters(P,ie.state,Oe,$,le,w.state.lightProbeGridArray),Ge=j.getProgramCacheKey(Fe),Je=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?$.environment:null,te.fog=$.fog;let lt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=R.get(P.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",Pt),Je=new Map,te.programs=Je,te.programVariants=new Map);let _t=Je.get(Ge);if(_t!==void 0){if(te.currentProgram===_t&&te.lightsStateVersion===Ye)return yu(P,Fe),_t}else Fe.uniforms=j.getUniforms(P),H!==null&&P.isNodeMaterial&&H.build(P,le,Fe),P.onBeforeCompile(Fe,A),_t=j.acquireProgram(Fe,Ge),Je.set(Ge,_t),te.uniforms=Fe.uniforms;let qe=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=fe.uniform),yu(P,Fe),te.needsLights=o0(P),te.lightsStateVersion=Ye,te.needsLights&&(qe.ambientLightColor.value=ie.state.ambient,qe.lightProbe.value=ie.state.probe,qe.sunLights.value=ie.state.sun,qe.sunLightShadows.value=ie.state.sunShadow,qe.directionalLights.value=ie.state.directional,qe.directionalLightShadows.value=ie.state.directionalShadow,qe.spotLights.value=ie.state.spot,qe.spotLightShadows.value=ie.state.spotShadow,qe.rectAreaLights.value=ie.state.rectArea,qe.ltc_1.value=ie.state.rectAreaLTC1,qe.ltc_2.value=ie.state.rectAreaLTC2,qe.pointLights.value=ie.state.point,qe.pointLightShadows.value=ie.state.pointShadow,qe.hemisphereLights.value=ie.state.hemi,qe.sunShadowMatrix.value=ie.state.sunShadowMatrix,qe.sunShadowCascade.value=ie.state.sunShadowCascade,qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,qe.spotLightMatrix.value=ie.state.spotLightMatrix,qe.spotLightMap.value=ie.state.spotLightMap,qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=gu(w.state.lightProbeGridArray),te.currentProgram=_t,te.uniformsList=null,_t}function n0(P,$,le,te,ie){let Oe=ue.get(P),Ye=Oe.currentProgram.id+","+te+","+ie,Fe=Oe.programVariants.get(Ye);return Fe===void 0?(Fe=No(P,$,le),Oe.programVariants.set(Ye,Fe)):(Oe.currentProgram=Fe,Oe.uniformsList=null,Oe.outputColorSpace=te,Oe.toneMapping=ie),Fe}function xu(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=Mo.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function yu(P,$){let le=ue.get(P);le.outputColorSpace=$.outputColorSpace,le.batching=$.batching,le.batchingColor=$.batchingColor,le.instancing=$.instancing,le.instancingColor=$.instancingColor,le.instancingMorph=$.instancingMorph,le.skinning=$.skinning,le.morphTargets=$.morphTargets,le.morphNormals=$.morphNormals,le.morphColors=$.morphColors,le.morphTargetsCount=$.morphTargetsCount,le.numClippingPlanes=$.numClippingPlanes,le.numIntersection=$.numClipIntersection,le.vertexAlphas=$.vertexAlphas,le.vertexTangents=$.vertexTangents,le.toneMapping=$.toneMapping}function i0(P,$,le,te,ie){$.isScene!==!0&&($=je),X.resetTextureUnits();let Oe=$.fog,Ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?$.environment:null,Fe=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Mt.workingColorSpace,Ge=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Je=R.get(te.envMap||Ye,Ge),lt=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,_t=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),qe=!!le.morphAttributes.position,Et=!!le.morphAttributes.normal,Jt=!!le.morphAttributes.color,Ut=ui;te.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ut=A.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,gn=Dt!==void 0?Dt.length:0,$e=ue.get(te),Tn=w.state.lights;if(Q===!0&&(we===!0||P!==O)){let Wt=P===O&&te.id===N;fe.setState(te,P,Wt)}let Tt=!1,as=!1;te.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Tn.state.version||ie.isBatchedMesh&&$e.batching===!1||!ie.isBatchedMesh&&$e.batching===!0||ie.isBatchedMesh&&$e.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&$e.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&$e.instancing===!1||!ie.isInstancedMesh&&$e.instancing===!0||ie.isSkinnedMesh&&$e.skinning===!1||!ie.isSkinnedMesh&&$e.skinning===!0||ie.isInstancedMesh&&$e.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&$e.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&$e.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&$e.instancingMorph===!1&&ie.morphTexture!==null||$e.envMap!==Je||te.fog===!0&&$e.fog!==Oe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==fe.numPlanes||$e.numIntersection!==fe.numIntersection)||$e.vertexAlphas!==lt||$e.vertexTangents!==_t||$e.morphTargets!==qe||$e.morphNormals!==Et||$e.morphColors!==Jt||$e.morphTargetsCount!==gn||$e.numLightProbeGrids!==gu(w.state.lightProbeGridArray)?Tt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Ut)&&(as=!0):(Tt=!0,$e.__version=te.version);let xn=$e.currentProgram;(Tt===!0||as===!0)&&(xn=as===!0?n0(te,$,ie,Fe,Ut):No(te,$,ie),H&&te.isNodeMaterial&&H.onUpdateProgram(te,xn,$e));let na=!1,Oi=!1,ls=!1,vt=xn.getUniforms(),un=$e.uniforms;if(Ae.useProgram(xn.program)&&(na=!0,Oi=!0,ls=!0),te.id!==N&&(N=te.id,Oi=!0),na||O!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),vt.setValue(Y,"projectionMatrix",P.projectionMatrix),vt.setValue(Y,"viewMatrix",P.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(Y,Ve.setFromMatrixPosition(P.matrixWorld)),yt.logarithmicDepthBuffer&&vt.setValue(Y,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&vt.setValue(Y,"isOrthographic",P.isOrthographicCamera===!0),O!==P&&(O=P,Oi=!0,ls=!0)}if($e.needsLights&&(Tn.state.sunShadowMap.length>0&&vt.setValue(Y,"sunShadowMap",Tn.state.sunShadowMap,X),Tn.state.directionalShadowMap.length>0&&vt.setValue(Y,"directionalShadowMap",Tn.state.directionalShadowMap,X),Tn.state.spotShadowMap.length>0&&vt.setValue(Y,"spotShadowMap",Tn.state.spotShadowMap,X),Tn.state.pointShadowMap.length>0&&vt.setValue(Y,"pointShadowMap",Tn.state.pointShadowMap,X)),ie.isSkinnedMesh){vt.setOptional(Y,ie,"bindMatrix"),vt.setOptional(Y,ie,"bindMatrixInverse");let Wt=ie.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),vt.setValue(Y,"boneTexture",Wt.boneTexture,X))}ie.isBatchedMesh&&(vt.setOptional(Y,ie,"batchingTexture"),vt.setValue(Y,"batchingTexture",ie._matricesTexture,X),vt.setOptional(Y,ie,"batchingIdTexture"),vt.setValue(Y,"batchingIdTexture",ie._indirectTexture,X),vt.setOptional(Y,ie,"batchingColorTexture"),ie._colorsTexture!==null&&vt.setValue(Y,"batchingColorTexture",ie._colorsTexture,X));let qn=le.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ye.update(ie,le,xn),(Oi||$e.receiveShadow!==ie.receiveShadow)&&($e.receiveShadow=ie.receiveShadow,vt.setValue(Y,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=pM()),Oi){if(vt.setValue(Y,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&s0(un,ls),Oe&&te.fog===!0&&xe.refreshFogUniforms(un,Oe),xe.refreshMaterialUniforms(un,te,me,ge,w.state.transmissionRenderTarget[P.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Wt=x,an=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(Wt.textures[an]=Ei.texture,Wt.min[an]=Ei.boundingBox.min,Wt.max[an]=Ei.boundingBox.max,Wt.resolution[an]=Ei.resolution,an++);for(let Ei in Wt)Wt[Ei].length=an;un.probesSH.value=Wt.textures,un.probesMin.value=Wt.min,un.probesMax.value=Wt.max,un.probesResolution.value=Wt.resolution}Mo.upload(Y,xu($e),un,X)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Mo.upload(Y,xu($e),un,X),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&vt.setValue(Y,"center",ie.center),vt.setValue(Y,"modelViewMatrix",ie.modelViewMatrix),vt.setValue(Y,"normalMatrix",ie.normalMatrix),vt.setValue(Y,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Wt=te.uniformsGroups;for(let an=0,Ei=Wt.length;an<Ei;an++){let Eu=Wt[an];Qe.update(Eu,xn),Qe.bind(Eu,xn)}}return xn}function s0(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.sunLights.needsUpdate=$,P.sunLightShadows.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function o0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(P,$,le){let te=ue.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ue.get(P.texture).__webglTexture=$,ue.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,$){let le=ue.get(P);le.__webglFramebuffer=$,le.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,le=0){K=P,q=$,D=le;let te=null,ie=!1,Oe=!1;if(P){let Fe=ue.get(P);if(Fe.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(Y.FRAMEBUFFER,Fe.__webglFramebuffer),W.copy(P.viewport),Z.copy(P.scissor),se=P.scissorTest,Ae.viewport(W),Ae.scissor(Z),Ae.setScissorTest(se),N=-1;return}else if(Fe.__webglFramebuffer===void 0)X.setupRenderTarget(P);else if(Fe.__hasExternalTextures)X.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let lt=P.depthTexture;if(Fe.__boundDepthTexture!==lt){if(lt!==null&&ue.has(lt)&&(P.width!==lt.image.width||P.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(P)}}let Ge=P.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Oe=!0);let Je=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?te=Je[$][le]:te=Je[$],ie=!0):P.samples>0&&X.useMultisampledRTT(P)===!1?te=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?te=Je[le]:te=Je,W.copy(P.viewport),Z.copy(P.scissor),se=P.scissorTest}else W.copy(Ee).multiplyScalar(me).floor(),Z.copy(Me).multiplyScalar(me).floor(),se=Se;if(le!==0&&(te=z),Ae.bindFramebuffer(Y.FRAMEBUFFER,te)&&Ae.drawBuffers(P,te),Ae.viewport(W),Ae.scissor(Z),Ae.setScissorTest(se),ie){let Fe=ue.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Fe.__webglTexture,le)}else if(Oe){let Fe=$;for(let Ge=0;Ge<P.textures.length;Ge++){let Je=ue.get(P.textures[Ge]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Ge,Je.__webglTexture,le,Fe)}}else if(P!==null&&le!==0){let Fe=ue.get(P.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Fe.__webglTexture,le)}N=-1};function _u(P){let $=ue.get(P);return($.__readFormat!==P.format||$.__readType!==P.type)&&($.__readFormat=P.format,$.__readType=P.type,$.__formatReadable=yt.textureFormatReadable(P.format),$.__typeReadable=yt.textureTypeReadable(P.type)),$}this.readRenderTargetPixels=function(P,$,le,te,ie,Oe,Ye,Fe=0){if(!(P&&P.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ge=Ge[Ye],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ge);try{let Je=P.textures[Fe],lt=Je.format,_t=Je.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Fe);let qe=_u(Je);if(qe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-te&&le>=0&&le<=P.height-ie&&Y.readPixels($,le,te,ie,Ie.convert(lt),Ie.convert(_t),Oe)}finally{let Je=K!==null?ue.get(K).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,$,le,te,ie,Oe,Ye,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ge=Ge[Ye],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if($>=0&&$<=P.width-te&&le>=0&&le<=P.height-ie){Ae.bindFramebuffer(Y.FRAMEBUFFER,Ge);let Je=P.textures[Fe],lt=Je.format,_t=Je.type;P.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Fe);let qe=_u(Je);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Et),Y.bufferData(Y.PIXEL_PACK_BUFFER,Oe.byteLength,Y.STREAM_READ),Y.readPixels($,le,te,ie,Ie.convert(lt),Ie.convert(_t),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Jt=K!==null?ue.get(K).__webglFramebuffer:null;Ae.bindFramebuffer(Y.FRAMEBUFFER,Jt);let Ut=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await zf(Y,Ut,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Et),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Oe),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Et),Y.deleteSync(Ut),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,$=null,le=0){let te=Math.pow(2,-le),ie=Math.floor(P.image.width*te),Oe=Math.floor(P.image.height*te),Ye=$!==null?$.x:0,Fe=$!==null?$.y:0;X.setTexture2D(P,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,le,0,0,Ye,Fe,ie,Oe),Ae.unbindTexture()},this.copyTextureToTexture=function(P,$,le=null,te=null,ie=0,Oe=0){let Ye,Fe,Ge,Je,lt,_t,qe,Et,Jt,Ut=P.isCompressedTexture?P.mipmaps[Oe]:P.image;if(le!==null)Ye=le.max.x-le.min.x,Fe=le.max.y-le.min.y,Ge=le.isBox3?le.max.z-le.min.z:1,Je=le.min.x,lt=le.min.y,_t=le.isBox3?le.min.z:0;else{let vt=Math.pow(2,-ie);Ye=Math.floor(Ut.width*vt),Fe=Math.floor(Ut.height*vt),P.isDataArrayTexture?Ge=Ut.depth:P.isData3DTexture?Ge=Math.floor(Ut.depth*vt):Ge=1,Je=0,lt=0,_t=0}te!==null?(qe=te.x,Et=te.y,Jt=te.z):(qe=0,Et=0,Jt=0);let Dt=Ie.convert($.format),gn=Ie.convert($.type),$e;$.isData3DTexture?(X.setTexture3D($,0),$e=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(X.setTexture2DArray($,0),$e=Y.TEXTURE_2D_ARRAY):(X.setTexture2D($,0),$e=Y.TEXTURE_2D),Ae.activeTexture(Y.TEXTURE0),Ae.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Ae.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ae.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);let Tn=Ae.getParameter(Y.UNPACK_ROW_LENGTH),Tt=Ae.getParameter(Y.UNPACK_IMAGE_HEIGHT),as=Ae.getParameter(Y.UNPACK_SKIP_PIXELS),xn=Ae.getParameter(Y.UNPACK_SKIP_ROWS),na=Ae.getParameter(Y.UNPACK_SKIP_IMAGES);Ae.pixelStorei(Y.UNPACK_ROW_LENGTH,Ut.width),Ae.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ut.height),Ae.pixelStorei(Y.UNPACK_SKIP_PIXELS,Je),Ae.pixelStorei(Y.UNPACK_SKIP_ROWS,lt),Ae.pixelStorei(Y.UNPACK_SKIP_IMAGES,_t);let Oi=P.isDataArrayTexture||P.isData3DTexture,ls=$.isDataArrayTexture||$.isData3DTexture;if(P.isDepthTexture){let vt=ue.get(P),un=ue.get($),qn=ue.get(vt.__renderTarget),Wt=ue.get(un.__renderTarget);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let an=0;an<Ge;an++)Oi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,ie,_t+an),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ue.get($).__webglTexture,Oe,Jt+an)),Y.blitFramebuffer(Je,lt,Je+Ye,lt+Fe,qe,Et,qe+Ye,Et+Fe,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ie!==0||P.isRenderTargetTexture||ue.has(P)){let vt=ue.get(P),un=ue.get($);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,L),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,U);for(let qn=0;qn<Ge;qn++)Oi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,vt.__webglTexture,ie,_t+qn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,vt.__webglTexture,ie),ls?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,un.__webglTexture,Oe,Jt+qn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,un.__webglTexture,Oe),ie!==0?Y.blitFramebuffer(Je,lt,Je+Ye,lt+Fe,qe,Et,qe+Ye,Et+Fe,Y.COLOR_BUFFER_BIT,Y.NEAREST):ls?Y.copyTexSubImage3D($e,Oe,qe,Et,Jt+qn,Je,lt,Ye,Fe):Y.copyTexSubImage2D($e,Oe,qe,Et,Je,lt,Ye,Fe);Ae.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ls?P.isDataTexture||P.isData3DTexture?Y.texSubImage3D($e,Oe,qe,Et,Jt,Ye,Fe,Ge,Dt,gn,Ut.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D($e,Oe,qe,Et,Jt,Ye,Fe,Ge,Dt,Ut.data):Y.texSubImage3D($e,Oe,qe,Et,Jt,Ye,Fe,Ge,Dt,gn,Ut):P.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Oe,qe,Et,Ye,Fe,Dt,gn,Ut.data):P.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Oe,qe,Et,Ut.width,Ut.height,Dt,Ut.data):Y.texSubImage2D(Y.TEXTURE_2D,Oe,qe,Et,Ye,Fe,Dt,gn,Ut);Ae.pixelStorei(Y.UNPACK_ROW_LENGTH,Tn),Ae.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Tt),Ae.pixelStorei(Y.UNPACK_SKIP_PIXELS,as),Ae.pixelStorei(Y.UNPACK_SKIP_ROWS,xn),Ae.pixelStorei(Y.UNPACK_SKIP_IMAGES,na),Oe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Y.generateMipmap($e),Ae.unbindTexture()},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&X.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?X.setTextureCube(P,0):P.isData3DTexture?X.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?X.setTexture2DArray(P,0):X.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){q=0,D=0,K=null,Ae.reset(),De.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}});function gM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Hp),this.state=Rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function _M(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case jn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case jn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case jn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Sd)}function EM(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function MM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent(Sd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Hp))}function bM(i){this.enabled!==!1&&this._handleKeyDown(i)}function vM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case An.ROTATE:if(this.enableRotate===!1){this.state=Rt.NONE;break}this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case An.PAN:if(this.enablePan===!1){this.state=Rt.NONE;break}this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case An.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case An.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(Sd)}function wM(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function TM(i){this.enabled!==!1&&i.preventDefault()}function SM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function RM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ip,Sd,Hp,fc,Lp,mM,sn,Ln,Rt,Td,pc,Dp=ki(()=>{zr();Ip={type:"change"},Sd={type:"start"},Hp={type:"end"},fc=new Ii,Lp=new Bn,mM=Math.cos(70*nd.DEG2RAD),sn=new F,Ln=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Td=1e-6,pc=class extends Sr{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:jn.ROTATE,MIDDLE:jn.DOLLY,RIGHT:jn.PAN},this.touches={ONE:An.ROTATE,TWO:An.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Un,this._lastTargetPosition=new F,this._quat=new Un().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new F,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new F,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xM.bind(this),this._onPointerDown=gM.bind(this),this._onPointerUp=yM.bind(this),this._onContextMenu=TM.bind(this),this._onMouseWheel=MM.bind(this),this._onKeyDown=bM.bind(this),this._onTouchStart=vM.bind(this),this._onTouchMove=wM.bind(this),this._onMouseDown=_M.bind(this),this._onMouseMove=EM.bind(this),this._interceptControlDown=SM.bind(this),this._interceptControlUp=RM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ip),this.update(),this.state=Rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;sn.copy(t).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ln:n>Math.PI&&(n-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),t.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let r=sn.length();a=this._clampDistance(r*this._scale);let l=r-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let r=new F(this._mouse.x,this._mouse.y,0);r.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(fc.origin.copy(this.object.position),fc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fc.direction))<mM?this.object.lookAt(this.target):(Lp.setFromNormalAndCoplanarPoint(this.object.up,this.target),fc.intersectPlane(Lp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Td||this._lastTargetPosition.distanceToSquared(this.target)>Td?(this.dispatchEvent(Ip),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){sn.setFromMatrixColumn(t,0),sn.multiplyScalar(-e),this._panOffset.add(sn)}_panUp(e,t){this.screenSpacePanning===!0?sn.setFromMatrixColumn(t,1):(sn.setFromMatrixColumn(t,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(e),this._panOffset.add(sn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let o=sn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/n.clientHeight,this.object.matrix),this._panUp(2*t*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,o=t-n.top,a=n.width,r=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),o=.5*(e.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,r=(e.pageY+t.y)*.5;this._updateZoomParameters(a,r)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function It(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function AM(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),o=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${o})`}function Gr(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Bt.has(n))return Bt.get(n);let s=256,o=256,a=It(s,o),r=a.getContext("2d"),l=It(s,o),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,o),r.fillStyle=e,r.fillRect(0,0,s,o);for(let u=0;u<480;u++){let g=u*73%s,y=u*137%o;r.fillStyle=u%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",r.fillRect(g,y,3,2)}if(r.fillStyle="rgba(72, 68, 62, 0.28)",r.fillRect(0,o-22,s,22),i==="bungalow_plain"){r.strokeStyle="rgba(92, 50, 38, 0.22)",r.lineWidth=1;for(let u=12;u<o-22;u+=14)r.beginPath(),r.moveTo(0,u),r.lineTo(s,u),r.stroke()}else if(i==="bungalow_unit_front"){r.strokeStyle="rgba(92, 50, 38, 0.22)",r.lineWidth=1;for(let v=12;v<o-22;v+=14)r.beginPath(),r.moveTo(0,v),r.lineTo(s,v),r.stroke();r.fillStyle="rgba(84, 46, 34, 0.16)",r.fillRect(0,0,5,o-22),r.fillRect(s-5,0,5,o-22);let u=28,g=o-144,y=56,p=122;r.fillStyle="#3f634f",r.fillRect(u,g,y,p),r.strokeStyle="#e9e1d2",r.lineWidth=3,r.strokeRect(u,g,y,p),r.fillStyle="#3a505c",r.fillRect(u+5,g+5,y-10,22),r.strokeStyle="#e9e1d2",r.lineWidth=1.5,r.beginPath(),r.moveTo(u+y/2,g+5),r.lineTo(u+y/2,g+27),r.stroke();let m=104,E=o-142,M=124,x=74;r.fillStyle="#3c525f",r.fillRect(m,E,M,x),r.strokeStyle="#f2eadb",r.lineWidth=4,r.strokeRect(m,E,M,x),r.fillStyle="#cfc5b4",r.fillRect(m-4,E+x+1,M+8,7),r.lineWidth=2,r.beginPath(),r.moveTo(m+M/3,E),r.lineTo(m+M/3,E+x),r.moveTo(m+M*2/3,E),r.lineTo(m+M*2/3,E+x),r.moveTo(m,E+x*.32),r.lineTo(m+M,E+x*.32),r.stroke(),c.fillStyle="#ffcb77",c.fillRect(m+4,E+4,M-8,x-8),c.fillRect(u+6,g+6,y-12,20)}else if(i==="bungalow_unit_back"){r.strokeStyle="rgba(92, 50, 38, 0.22)",r.lineWidth=1;for(let m=12;m<o-22;m+=14)r.beginPath(),r.moveTo(0,m),r.lineTo(s,m),r.stroke();r.fillStyle="rgba(84, 46, 34, 0.14)",r.fillRect(0,0,4,o-22),r.fillRect(s-4,0,4,o-22);let u=78,g=o-146,y=100,p=64;r.fillStyle="#3c525f",r.fillRect(u,g,y,p),r.strokeStyle="#f2eadb",r.lineWidth=4,r.strokeRect(u,g,y,p),r.fillStyle="#cfc5b4",r.fillRect(u-4,g+p+1,y+8,6),r.lineWidth=2,r.beginPath(),r.moveTo(u+y/2,g),r.lineTo(u+y/2,g+p),r.moveTo(u,g+p*.36),r.lineTo(u+y,g+p*.36),r.stroke(),c.fillStyle="#ffcb77",c.fillRect(u+4,g+4,y-8,p-8)}else if(i==="bungalow"){r.strokeStyle="rgba(92, 50, 38, 0.22)",r.lineWidth=1;for(let y=12;y<o-22;y+=14)r.beginPath(),r.moveTo(0,y),r.lineTo(s,y),r.stroke();let u=4,g=s/u;for(let y=0;y<u;y++){let p=y*g;if(y===1)r.fillStyle="#4e6c5a",r.fillRect(p+14,o-108,34,86),r.strokeStyle="#33483b",r.lineWidth=2,r.strokeRect(p+14,o-108,34,86);else{let m=p+12,E=o-118,M=38,x=48;r.fillStyle="#3e5460",r.fillRect(m,E,M,x),r.strokeStyle="#f2eadb",r.lineWidth=3,r.strokeRect(m,E,M,x),r.lineWidth=1.5,r.beginPath(),r.moveTo(m+M/2,E),r.lineTo(m+M/2,E+x),r.moveTo(m,E+x*.45),r.lineTo(m+M,E+x*.45),r.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(m+3,E+3,M-6,x-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let m=8;m<o-22;m+=10)r.beginPath(),r.moveTo(0,m),r.lineTo(s,m),r.stroke()}let u=Math.max(3,Math.min(7,t)),g=3,y=(o-28)/u,p=s/g;for(let m=0;m<u;m++){let E=10+m*y;r.fillStyle="rgba(80, 75, 65, 0.14)",r.fillRect(0,E+y-3,s,2);for(let M=0;M<g;M++){let x=M*p,v=M===1,w=Math.round(p*.54),_=x+(p-w)/2,b=E+6,C=y*.58;r.fillStyle="#435c69",r.fillRect(_,b,w,C),r.strokeStyle="#efe9dc",r.lineWidth=2.2,r.strokeRect(_,b,w,C),r.beginPath(),r.moveTo(_+w/2,b),r.lineTo(_+w/2,b+C),r.stroke(),v&&(r.fillStyle=AM(e,-18),r.fillRect(_-4,b+C*.55,w+8,y*.34),r.strokeStyle="rgba(50,55,52,0.35)",r.lineWidth=1.5,r.strokeRect(_-4,b+C*.55,w+8,y*.34));let A=(m*17+M*31+t*13)%10;A<6&&(c.fillStyle=A%2===0?"#ffd07d":"#ffba5c",c.fillRect(_+2,b+2,w-4,v?C*.5:C-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;r.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",r.fillRect(0,o*.56,s,10);for(let y=0;y<6;y++){let p=y*g;r.fillStyle="rgba(70, 68, 62, 0.16)",r.fillRect(p,0,5,o);let m=p+9,E=24,M=g-14,x=82;r.fillStyle="#3d5159",r.fillRect(m,E,M,x),r.strokeStyle="#cdd6d6",r.lineWidth=1.5,r.strokeRect(m,E,M,x);for(let v=1;v<3;v++)r.beginPath(),r.moveTo(m+M*v/3,E),r.lineTo(m+M*v/3,E+x),r.stroke();for(let v=1;v<4;v++)r.beginPath(),r.moveTo(m,E+x*v/4),r.lineTo(m+M,E+x*v/4),r.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(m+2,E+2,M-4,x-4)),(y===2||y===3)&&(r.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",r.fillRect(p+6,o-96,g-8,96),r.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",r.lineWidth=2,r.strokeRect(p+6,o-96,g-8,96))}}else if(i==="school"){r.fillStyle="#8b3e36",r.fillRect(0,o-28,s,28),r.fillStyle="#c83b2c",r.fillRect(0,0,s,10);let u=Math.max(2,Math.min(3,t)),g=6,y=(o-42)/u,p=s/g;for(let m=0;m<u;m++){let E=14+m*y;for(let M=0;M<g;M++){let x=M*p+6,v=E+10,w=p-12,_=y*.64;r.fillStyle="#475c66",r.fillRect(x,v,w,_),r.strokeStyle="#8e322b",r.lineWidth=2.5,r.strokeRect(x,v,w,_),r.lineWidth=1.4,r.beginPath(),r.moveTo(x+w/2,v),r.lineTo(x+w/2,v+_),r.moveTo(x,v+_*.36),r.lineTo(x+w,v+_*.36),r.stroke(),(m+M)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(x+2,v+2,w-4,_-4))}}}else{let u=Math.max(2,Math.min(5,t)),g=3,y=(o-34)/u,p=s/g;r.fillStyle=i==="school"?"#b8533b":"#6b7576",r.fillRect(0,0,s,12);for(let m=0;m<u;m++){let E=16+m*y;r.fillStyle="rgba(80, 75, 65, 0.12)",r.fillRect(0,E+y-3,s,2);for(let M=0;M<g;M++){let x=Math.round(p*.52),v=M*p+(p-x)/2,w=E+6,_=y*.64;r.fillStyle="#3f5a69",r.fillRect(v,w,x,_),r.strokeStyle="#f5f0e6",r.lineWidth=2.4,r.strokeRect(v,w,x,_),r.lineWidth=1.6,r.beginPath(),r.moveTo(v+x/2,w),r.lineTo(v+x/2,w+_),r.moveTo(v,w+_*.35),r.lineTo(v+x,w+_*.35),r.stroke(),(m+M)%2===0&&(c.fillStyle="#ffda88",c.fillRect(v+2,w+2,x-4,_-4))}}}let h=new St(a);h.wrapS=ci,h.wrapT=Pn,h.colorSpace=ut,h.anisotropy=4;let f=new St(l);f.wrapS=ci,f.wrapT=Pn;let d={map:h,emissiveMap:f};return Bt.set(n,d),d}function Rd(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Bt.has(t))return Bt.get(t);let n=(m,E)=>{let M=It(m,E),x=M.getContext("2d");x.fillStyle=i,x.fillRect(0,0,m,E),x.strokeStyle="rgba(92, 50, 38, 0.22)",x.lineWidth=1;for(let v=12;v<E-18;v+=12)x.beginPath(),x.moveTo(0,v),x.lineTo(m,v),x.stroke();return x.fillStyle="#e8e0cf",x.fillRect(0,0,m,10),x.fillStyle="rgba(72, 68, 62, 0.34)",x.fillRect(0,E-18,m,18),{c:M,ctx:x}},s=(m,E,M,x,v,w)=>{m.fillStyle="#e6dfd0",m.fillRect(M-4,x+w,v+8,6),m.fillStyle="#38515e",m.fillRect(M,x,v,w),m.strokeStyle="#f4ede0",m.lineWidth=3.2,m.strokeRect(M,x,v,w),m.lineWidth=1.8,m.beginPath(),m.moveTo(M+v/2,x),m.lineTo(M+v/2,x+w),m.moveTo(M,x+w*.36),m.lineTo(M+v,x+w*.36),m.stroke(),E&&(E.fillStyle="#ffd680",E.fillRect(M+3,x+3,v-6,w-6))},o=(m,E,M,x,v,w)=>{m.fillStyle="#ece5d6",m.fillRect(M-4,x-4,v+8,w+4),m.fillStyle="#3f6350",m.fillRect(M,x,v,w),m.strokeStyle="#253c30",m.lineWidth=2.5,m.strokeRect(M,x,v,w),m.fillStyle="#3a5360",m.fillRect(M+8,x+8,v-16,30),m.strokeStyle="#ece5d6",m.lineWidth=1.6,m.strokeRect(M+8,x+8,v-16,30),E&&(E.fillStyle="#ffcf72",E.fillRect(M+9,x+9,v-18,28)),m.fillStyle="#dfd6b6",m.fillRect(M+v-10,x+w*.54,5,9)},a=256,r=144,{c:l,ctx:c}=n(a,r),h=It(a,r),f=h.getContext("2d");f.fillStyle="#000000",f.fillRect(0,0,a,r),e==="one_door_one_window"?(o(c,f,34,34,62,r-18-34),s(c,f,134,40,84,58)):(s(c,f,22,42,54,52),s(c,f,a-22-54,42,54,52),o(c,f,104,38,48,r-18-38));let{c:d}=n(a,r),u=new St(l);u.colorSpace=ut;let g=new St(h);g.colorSpace=ut;let y=new St(d);y.colorSpace=ut;let p={frontMap:u,frontEmissive:g,sideMap:y};return Bt.set(t,p),p}function Np(i="#a54f40"){let e=`exact_school|${i}`;if(Bt.has(e))return Bt.get(e);let t=(D,K,N)=>{D.fillStyle=i,D.fillRect(0,0,K,N);let O=8,W=18;D.strokeStyle="rgba(235, 224, 206, 0.24)",D.lineWidth=1;for(let Z=0;Z<N;Z+=O){D.beginPath(),D.moveTo(0,Z),D.lineTo(K,Z),D.stroke();let se=Z/O%2*(W/2);for(let G=se;G<K;G+=W)(G*13+Z*7)%11===0?(D.fillStyle="rgba(70, 26, 18, 0.14)",D.fillRect(G+1,Z+1,W-2,O-2)):(G*17+Z*5)%13===0&&(D.fillStyle="rgba(215, 130, 102, 0.12)",D.fillRect(G+1,Z+1,W-2,O-2)),D.beginPath(),D.moveTo(G,Z),D.lineTo(G,Z+O),D.stroke()}D.fillStyle="rgba(55, 20, 16, 0.28)",D.fillRect(0,0,K,10),D.fillStyle="rgba(82, 34, 28, 0.36)",D.fillRect(0,N-16,K,16)},n=(D,K,N,O,W,Z,se=!0)=>{D.fillStyle="#d6cfc2",D.fillRect(N-2,O+Z,W+4,4),D.fillStyle="#384c57",D.fillRect(N,O,W,Z),D.strokeStyle="#7c251d",D.lineWidth=2.6,D.strokeRect(N,O,W,Z),D.strokeStyle="#923026",D.lineWidth=1.4;for(let G=1;G<3;G++)D.beginPath(),D.moveTo(N+W*G/3,O),D.lineTo(N+W*G/3,O+Z),D.stroke();for(let G=1;G<4;G++)D.beginPath(),D.moveTo(N,O+Z*G/4),D.lineTo(N+W,O+Z*G/4),D.stroke();se&&K&&(K.fillStyle="#ffd985",K.fillRect(N+3,O+3,W-6,Z-6))},s=1024,o=256,a=It(s,o),r=a.getContext("2d"),l=It(s,o),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,o),t(r,s,o);let h=24,d=(s-h*2)/16,u=d*.62,g=72,y=76,p=22,m=148;[0,2,4,6,10,12,14,16].forEach(D=>{let K=h+D*d-5;r.fillStyle="rgba(220, 198, 178, 0.32)",r.fillRect(K,10,10,o-26),r.strokeStyle="rgba(72, 28, 20, 0.25)",r.lineWidth=1,r.strokeRect(K,10,10,o-26)});let M={1:"团",2:"结",3:"紧",4:"张"},x={11:"严",12:"肃",13:"活",14:"泼"};for(let D=0;D<16;D++){let K=h+(D+.5)*d,N=K-u/2;if(n(r,c,N,p,u,g,D%3!==1),D===7){let W=d*1.66,Z=104,se=h+7*d+(d*2-W)/2,G=o-Z-4;r.fillStyle="#2d3538",r.fillRect(se,G,W,Z),r.strokeStyle="#6d2b22",r.lineWidth=3,r.strokeRect(se,G,W,Z),r.strokeStyle="#8b999e",r.lineWidth=2,r.beginPath(),r.moveTo(se+W/2,G),r.lineTo(se+W/2,G+Z),r.moveTo(se,G+28),r.lineTo(se+W,G+28),r.stroke(),c.fillStyle="#ffe5a3",c.fillRect(se+8,G+8,W-16,Z-18)}else D!==8&&n(r,c,N,m,u,y,D%2===0);let O=M[D]||x[D]||null;if(O){let se=K-21,G=100;r.fillStyle="#f8f4ea",r.fillRect(se,G,42,42),r.strokeStyle="rgba(130, 118, 102, 0.65)",r.lineWidth=1.6,r.strokeRect(se,G,42,42),r.fillStyle="#c82b23",r.font='bold 30px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(O,K,G+42/2+1)}}let v=It(s,o),w=v.getContext("2d");t(w,s,o);for(let D=0;D<16;D++){let N=h+(D+.5)*d-u/2;n(w,null,N,p,u,g,!1),n(w,null,N,m,u,y,!1)}let _=It(256,256),b=_.getContext("2d"),C=It(256,256),A=C.getContext("2d");A.fillStyle="#000000",A.fillRect(0,0,256,256),t(b,256,256),n(b,A,96,24,64,72,!0),n(b,A,96,148,64,76,!0);let I=It(512,256),H=I.getContext("2d"),z=It(512,256),L=z.getContext("2d");L.fillStyle="#000000",L.fillRect(0,0,512,256),t(H,512,256);for(let D=0;D<5;D++){let K=32+D*94;if(n(H,L,K,24,54,72,D%2===0),D===2){let N=K-6,O=66,W=104,Z=256-W-4;H.fillStyle="#ebe4d6",H.fillRect(N-5,Z-5,O+10,W+5),H.fillStyle="#335947",H.fillRect(N,Z,O,W),H.strokeStyle="#1f362b",H.lineWidth=3,H.strokeRect(N,Z,O,W),H.fillStyle="#2d434e",H.fillRect(N+5,Z+5,O-10,20),H.fillRect(N+6,Z+30,O/2-9,40),H.fillRect(N+O/2+3,Z+30,O/2-9,40),H.strokeStyle="#ece5d6",H.lineWidth=1.8,H.strokeRect(N+5,Z+5,O-10,20),H.strokeRect(N+6,Z+30,O/2-9,40),H.strokeRect(N+O/2+3,Z+30,O/2-9,40),H.strokeStyle="#1c2f26",H.lineWidth=2.4,H.beginPath(),H.moveTo(N+O/2,Z+27),H.lineTo(N+O/2,Z+W),H.stroke(),H.fillStyle="#e6d8b5",H.fillRect(N+O/2-7,Z+64,4,12),H.fillRect(N+O/2+3,Z+64,4,12),L.fillStyle="#ffd984",L.fillRect(N+6,Z+6,O-12,18),L.fillRect(N+7,Z+31,O/2-11,38),L.fillRect(N+O/2+4,Z+31,O/2-11,38)}else n(H,L,K,148,54,76,D%2===1)}let U=(D,K=!0)=>{let N=new St(D);return K&&(N.colorSpace=ut),N.anisotropy=4,N},q={mainFront:U(a,!0),mainEmissive:U(l,!1),mainBack:U(v,!0),wingFront:U(_,!0),wingFrontEmissive:U(C,!1),wingWest:U(I,!0),wingWestEmissive:U(z,!1)};return Bt.set(e,q),q}function Bp(){if(Bt.has("red_brick_fence"))return Bt.get("red_brick_fence");let i=256,e=128,t=It(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,o=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let r=12;r<e-14;r+=s){n.beginPath(),n.moveTo(0,r),n.lineTo(i,r),n.stroke();let l=Math.floor(r/s),c=l%2*(o/2);for(let h=c-o;h<i;h+=o){let f=(l*17+Math.abs(h)*13)%11;f<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,r+1,o-2,s-2)):f>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,r+1,o-2,s-2)),n.beginPath(),n.moveTo(h,r),n.lineTo(h,r+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let a=new St(t);return a.wrapS=ci,a.wrapT=Pn,a.colorSpace=ut,a.anisotropy=4,Bt.set("red_brick_fence",a),a}function Up(i="#a6493b"){let e=`auditorium|${i}`;if(Bt.has(e))return Bt.get(e);let t=(y,p,m)=>{y.fillStyle=i,y.fillRect(0,0,p,m);let E=8,M=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let x=0;x<m;x+=E){y.beginPath(),y.moveTo(0,x),y.lineTo(p,x),y.stroke();let v=x/E%2*(M/2);for(let w=v;w<p;w+=M)(w*11+x*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(w+1,x+1,M-2,E-2)),y.beginPath(),y.moveTo(w,x),y.lineTo(w,x+E),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,p,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,m-24,p,24)},n=It(512,256),s=n.getContext("2d"),o=It(512,256),a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,512,256),t(s,512,256);let r=6,l=512/r;for(let y=0;y<r;y++){let p=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(p,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(p,12,10,220);let m=p+20,E=46,M=l-30,x=136,v=M/2,w=_=>{_.beginPath(),_.arc(m+v,E+v,v,Math.PI,0,!1),_.lineTo(m+M,E+x),_.lineTo(m,E+x),_.closePath()};s.fillStyle="#32444f",w(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(m+v,E),s.lineTo(m+v,E+x);for(let _=1;_<=3;_++)s.moveTo(m,E+v+(x-v)*_/4),s.lineTo(m+M,E+v+(x-v)*_/4);s.stroke(),a.fillStyle="#ffd57a",w(a),a.fill()}let c=It(512,256),h=c.getContext("2d"),f=It(512,256),d=f.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let p=166+y*62,m=132,E=54,M=112;h.fillStyle="#8b241c",h.fillRect(p,m,E,M),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(p,m,E,M),h.fillStyle="#3b4e5a",h.fillRect(p+8,m+10,E-16,40),d.fillStyle="#ffe194",d.fillRect(p+8,m+10,E-16,40),h.fillStyle="#364854",h.fillRect(p+4,m-42,E-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(p+4,m-42,E-8,30),d.fillStyle="#ffd67d",d.fillRect(p+6,m-40,E-12,26)}[48,386].forEach((y,p)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=p===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(p===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),d.fillStyle="#ffd57a",d.fillRect(y+15,49,48,64)});let u=(y,p=!0)=>{let m=new St(y);return p&&(m.colorSpace=ut),m.anisotropy=4,m},g={sideMap:u(n,!0),sideEmissive:u(o,!1),frontMap:u(c,!0),frontEmissive:u(f,!1)};return Bt.set(e,g),g}function Fp(){if(Bt.has("red_brick_tower"))return Bt.get("red_brick_tower");let i=256,e=256,t=It(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,o=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(o/2);for(let f=h-o;f<i;f+=o){let d=(c*19+Math.abs(f)*13)%13;d<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(f+1,l+1,o-2,s-2)):d>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(f+1,l+1,o-2,s-2)),n.beginPath(),n.moveTo(f,l),n.lineTo(f,l+s),n.stroke()}}let a=n.createLinearGradient(0,0,0,34);a.addColorStop(0,"rgba(42, 24, 18, 0.32)"),a.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=a,n.fillRect(0,0,i,34);let r=new St(t);return r.wrapS=ci,r.wrapT=ci,r.colorSpace=ut,r.anisotropy=4,Bt.set("red_brick_tower",r),r}function Op(i="#c9866b"){let e=`old_shop|${i}`;if(Bt.has(e))return Bt.get(e);let t=512,n=256,s=It(t,n),o=s.getContext("2d"),a=It(t,n),r=a.getContext("2d");r.fillStyle="#000000",r.fillRect(0,0,t,n),o.fillStyle=i,o.fillRect(0,0,t,n),o.strokeStyle="rgba(235, 224, 206, 0.22)",o.lineWidth=1;for(let u=12;u<n;u+=10)o.beginPath(),o.moveTo(0,u),o.lineTo(t,u),o.stroke();o.fillStyle="#e7dfd0",o.fillRect(0,0,t,14),o.fillStyle="#f3ebd8",o.fillRect(14,26,t-28,66),o.strokeStyle="#9e3828",o.lineWidth=3,o.strokeRect(14,26,t-28,66),o.fillStyle="#b93224",o.font='bold 34px "Microsoft YaHei", "SimHei", serif',o.textAlign="center",o.textBaseline="middle",o.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),o.fillStyle="#7b3e30",o.fillRect(0,102,t,10);let l=5,c=t/l;for(let u=0;u<l;u++){let g=u*c;if(o.fillStyle="rgba(235, 224, 208, 0.35)",o.fillRect(g,112,8,n-112),u===2){let y=g+12,p=122,m=c-18,E=n-p-4;o.fillStyle="#38584b",o.fillRect(y,p,m,E),o.strokeStyle="#f5efe0",o.lineWidth=3,o.strokeRect(y,p,m,E),o.fillStyle="#4e6f7a",o.fillRect(y+7,p+10,m/2-11,E*.52),o.fillRect(y+m/2+4,p+10,m/2-11,E*.52),r.fillStyle="#ffe091",r.fillRect(y+7,p+10,m/2-11,E*.52),r.fillRect(y+m/2+4,p+10,m/2-11,E*.52)}else{let y=g+11,p=122,m=c-16,E=96;o.fillStyle="#3f5a66",o.fillRect(y,p,m,E),o.fillStyle="rgba(245, 218, 165, 0.38)",o.fillRect(y+6,p+28,m-12,5),o.fillRect(y+6,p+56,m-12,5),o.fillStyle="rgba(218, 86, 62, 0.55)",o.fillRect(y+10,p+16,16,12),o.fillRect(y+38,p+44,18,12),o.fillStyle="rgba(242, 198, 92, 0.55)",o.fillRect(y+32,p+16,20,12),o.fillRect(y+14,p+44,16,12),o.strokeStyle="#f3ecdc",o.lineWidth=3,o.strokeRect(y,p,m,E),o.lineWidth=1.6,o.beginPath(),o.moveTo(y+m/2,p),o.lineTo(y+m/2,p+E),o.moveTo(y,p+24),o.lineTo(y+m,p+24),o.stroke(),o.fillStyle="rgba(92, 42, 32, 0.38)",o.fillRect(y-2,p+E+2,m+4,n-(p+E+2)),r.fillStyle="#ffd982",r.fillRect(y+3,p+3,m-6,E-6)}}let h=new St(s);h.colorSpace=ut,h.anisotropy=4;let f=new St(a),d={map:h,emissiveMap:f};return Bt.set(e,d),d}function kp(){let i=It(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,o=768,a=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,o,a),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,o,a),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+a),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+o-112,148,112,216),e.strokeRect(n+o-42,204,42,104),e.beginPath(),e.arc(n+o-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let r=new St(i);return r.colorSpace=ut,r.anisotropy=4,r}function zp(){let t=It(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let a=0;a<1400;a++){let r=a*113%724,l=a*67%476;n.fillStyle=a%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(r,l,4,3)}let s=(a,r,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(a,r,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(a,r,l,c);let h=a+l/2,f=r+c/2;n.beginPath(),n.moveTo(a,f),n.lineTo(a+l,f),n.stroke(),n.beginPath(),n.arc(h,f,30,0,Math.PI*2),n.stroke();let d=74,u=92;n.strokeRect(h-d/2,r,d,u),n.beginPath(),n.arc(h,r+u,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,r+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-d/2,r+c-u,d,u),n.beginPath(),n.arc(h,r+c-u,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,r+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let o=new St(t);return o.colorSpace=ut,o.anisotropy=4,o}function Gp(){let i=It(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,o=n*61%256,a=22+n%34;e.fillStyle=`rgba(${a},${a},${a+4},0.55)`,e.fillRect(s,o,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new St(i);return t.colorSpace=ut,t}function Ms(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(vo.has(n))return vo.get(n);let s=It(512,96),o=s.getContext("2d");o.fillStyle=e,o.fillRect(0,0,512,96),o.strokeStyle="rgba(255, 244, 214, 0.8)",o.lineWidth=4,o.strokeRect(6,6,500,84),o.fillStyle=t,o.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',o.textAlign="center",o.textBaseline="middle",o.fillText(i,256,50,470);let a=new St(s);return a.colorSpace=ut,vo.set(n,a),a}function CM(i="2004 记忆档案",e="2004.08"){let t=It(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let o=0;o<4;o++){let a=40+o*48;n.lineTo(a+36,175),n.lineTo(a+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let o=0;o<4;o++)for(let a=0;a<6;a++)n.fillRect(334+a*27,170+o*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Vp(i,e,t,n){let s=It(512,360),o=s.getContext("2d"),a=h=>{if(o.fillStyle="#f8f3e4",o.fillRect(0,0,512,360),o.strokeStyle="#5a4232",o.lineWidth=14,o.strokeRect(7,7,498,346),h){let y=h.width/h.height,p=468/258,m=0,E=0,M=h.width,x=h.height;y>p?(M=h.height*p,m=(h.width-M)/2):(x=h.width/p,E=(h.height-x)/2),o.drawImage(h,m,E,M,x,22,22,468,258)}o.fillStyle="#2d3b36",o.font='bold 24px "Microsoft YaHei", serif',o.textAlign="left",o.fillText(e||"老社区记忆",24,318,340),o.fillStyle="#b44834",o.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',o.textAlign="right",o.fillText(t||"2004",488,318)},r=new St(s);r.colorSpace=ut;let l=i||CM(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{a(c),r.needsUpdate=!0,n&&n(r)},c.src=l,r}function Wp(i="main"){let e=`shaolin_poster|${i}`;if(Bt.has(e))return Bt.get(e);let t=384,n=272,s=It(t,n),o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,n);a.addColorStop(0,"#a82218"),a.addColorStop(.42,"#dc5b28"),a.addColorStop(.75,"#f2b84b"),a.addColorStop(1,"#4b251a"),o.fillStyle=a,o.fillRect(0,0,t,n),o.fillStyle="rgba(255, 232, 168, 0.72)",o.beginPath(),o.arc(i==="main"?112:272,118,66,0,Math.PI*2),o.fill(),o.fillStyle="#6f291c",o.beginPath(),o.moveTo(0,215),o.lineTo(68,152),o.lineTo(132,185),o.lineTo(205,138),o.lineTo(288,178),o.lineTo(352,146),o.lineTo(t,172),o.lineTo(t,n),o.lineTo(0,n),o.closePath(),o.fill();let r=i==="main"?235:42;o.fillStyle="#331510",o.fillRect(r,162,108,64),o.beginPath(),o.moveTo(r-18,164),o.lineTo(r+54,132),o.lineTo(r+126,164),o.closePath(),o.fill(),o.fillRect(r+96,112,18,105),o.beginPath(),o.moveTo(r+90,114),o.lineTo(r+105,92),o.lineTo(r+120,114),o.closePath(),o.fill();let l=i==="main"?108:280,c=166;o.fillStyle="#24100c",o.strokeStyle="#24100c",o.beginPath(),o.arc(l,c-38,12,0,Math.PI*2),o.fill(),o.lineWidth=13,o.lineCap="round",o.beginPath(),o.moveTo(l,c-26),o.lineTo(l-6,c+8),o.stroke(),o.lineWidth=9,o.beginPath(),o.moveTo(l-6,c+6),o.lineTo(l-34,c+42),o.moveTo(l-6,c+6),o.lineTo(l+34,c+18),o.stroke(),o.lineWidth=7,o.beginPath(),o.moveTo(l-2,c-18),o.lineTo(l+24,c-28),o.moveTo(l-2,c-18),o.lineTo(l-24,c-4),o.stroke(),o.strokeStyle="#f6d88c",o.lineWidth=5,o.beginPath(),o.moveTo(l-58,c+12),o.lineTo(l+62,c-46),o.stroke(),o.strokeStyle="#f7e4b2",o.lineWidth=6,o.strokeRect(8,8,t-16,n-16),o.strokeStyle="#8b1c14",o.lineWidth=2,o.strokeRect(14,14,t-28,n-28),o.textAlign="center",o.textBaseline="middle",o.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',o.lineWidth=10,o.strokeStyle="#3a0e0a",o.strokeText("少林寺",t*.5,68),o.lineWidth=4,o.strokeStyle="#ffe596",o.strokeText("少林寺",t*.5,68),o.fillStyle="#d92218",o.fillText("少林寺",t*.5,68),o.fillStyle="rgba(42, 15, 11, 0.88)",o.fillRect(16,n-56,t-32,38),o.fillStyle="#ffe7a6",o.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?o.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):o.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new St(s);return h.colorSpace=ut,h.anisotropy=4,Bt.set(e,h),h}function Xp(){let i="auditorium_ticket_window";if(Bt.has(i))return Bt.get(i);let e=256,t=192,n=It(e,t),s=n.getContext("2d"),o=It(e,t),a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let r=18,l=18,c=e-36,h=t-36,f=s.createLinearGradient(0,l,0,l+h);f.addColorStop(0,"#5a6a68"),f.addColorStop(1,"#364446"),s.fillStyle=f,s.fillRect(r,l,c,h),a.fillStyle="#ffd982",a.fillRect(r+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(r,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let p=r+c*y/6;s.beginPath(),s.moveTo(p,l),s.lineTo(p,l+h-42),s.stroke()}s.beginPath(),s.moveTo(r,l+h-42),s.lineTo(r+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let d=new St(n);d.colorSpace=ut;let u=new St(o);u.colorSpace=ut;let g={map:d,emissiveMap:u};return Bt.set(i,g),g}function Yp(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(vo.has(n))return vo.get(n);let s=128,o=560,a=It(s,o),r=a.getContext("2d");r.fillStyle=e,r.fillRect(0,0,s,o),r.strokeStyle="#9c2c22",r.lineWidth=6,r.strokeRect(5,5,s-10,o-10),r.strokeStyle="#d4c8b4",r.lineWidth=2,r.strokeRect(12,12,s-24,o-24),r.fillStyle="#756f66",[22,o-22].forEach(y=>{r.beginPath(),r.arc(s/2,y,4.5,0,Math.PI*2),r.fill()});let l=Array.from(i),c=36,d=(o-c-36)/Math.max(1,l.length),u=Math.min(44,Math.floor(d*.86));r.fillStyle=t,r.font=`bold ${u}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,r.textAlign="center",r.textBaseline="middle",l.forEach((y,p)=>{r.fillText(y,s/2,c+d*(p+.5))});let g=new St(a);return g.colorSpace=ut,g.anisotropy=4,vo.set(n,g),g}var Bt,vo,Ad=ki(()=>{zr();Bt=new Map,vo=new Map});function Cd(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),o=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],a=0,r=0;for(let c=0;c<e;c++){let{x:h,y:f,z:d,w:u,h:g,d:y}=i[c];for(let p=0;p<6;p++){let m=o[p],E=a;for(let M=0;M<4;M++){let x=a*3;t[x]=h+m.c[M][0]*u,t[x+1]=f+m.c[M][1]*g,t[x+2]=d+m.c[M][2]*y,n[x]=m.n[0],n[x+1]=m.n[1],n[x+2]=m.n[2],a++}s[r++]=E,s[r++]=E+1,s[r++]=E+2,s[r++]=E,s[r++]=E+2,s[r++]=E+3}}let l=new Yt;return l.setAttribute("position",new cn(t,3)),l.setAttribute("normal",new cn(n,3)),l.setIndex(new cn(s,1)),l}function Ke(i){let e=new or(i.geometry,28),t=new ao(e,PM);return i.add(t),t}function Ne(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function mc(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function qp(i,e,t){let n=new Le;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:o}=Ne(i.u,i.v,e);n.position.set(s,0,o),n.rotation.y=i.rot||0;let a=i.w,r=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",w=Rd(i.wallColor||"#c98468",x),_=new B({map:w.frontMap,emissive:new et(16763248),emissiveMap:w.frontEmissive,emissiveIntensity:0}),b=new B({map:w.sideMap}),C=new B({color:i.roofColor||"#8d5b49"}),A=new B({color:15130576});t.litMaterials.push(_);let I=new S(new J(a,l,r),[b,b,C,b,_,b]);I.position.y=l/2,I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let H=new S(new J(a+.5,.42,r+.5),C);H.position.y=l+.21,H.castShadow=!0,Ke(H),n.add(H);let z=v?-a*.24:0,L=v?Math.min(1.65,a*.42):Math.min(2.6,a*.36),U=new S(new J(L,.16,.95),A);U.position.set(z,Math.min(2.65,l*.76),r/2+.47),U.castShadow=!0,Ke(U),n.add(U);let q=new S(new J(L-.1,.22,.8),A);if(q.position.set(z,.11,r/2+.4),q.receiveShadow=!0,n.add(q),i.signText){let K=Ms(i.signText,"#355c4a","#faf3e1"),N=new S(new Ht(Math.min(2.8,a*.68),.56),new Nt({map:K,side:qt}));N.position.set(0,l+.18,r/2+.3),n.add(N)}let D=new S(new J(a-.2,.24,r-.2),new B({color:16054267}));return D.position.y=l+.46,D.visible=!1,n.add(D),t.snowMeshes.push(D),n}if(c==="old_shop"){let x=Op(i.wallColor||"#c9866b"),v=new B({map:x.map,emissive:new et(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),w=new B({color:i.wallColor||"#c9866b"}),_=new B({color:i.roofColor||"#8d5b49"}),b=new B({color:"#e6ded0"});t.litMaterials.push(v);let C=new S(new J(a,l,r),[w,w,_,w,v,w]);C.position.y=l/2,C.castShadow=!0,C.receiveShadow=!0,Ke(C),n.add(C);let A=new S(new J(a+.4,.9,.45),b);A.position.set(0,l+.45,r/2-.15),Ke(A),n.add(A);let I=Math.min(2,r*.26),H=new Mn;H.moveTo(-r/2-.3,0),H.lineTo(0,I),H.lineTo(r/2+.3,0),H.closePath();let z=new kn(H,{depth:a+.5,bevelEnabled:!1});z.translate(0,0,-(a+.5)/2),z.rotateY(Math.PI/2);let L=new S(z,_);L.position.y=l,L.castShadow=!0,Ke(L),n.add(L);let U=new S(new J(a-1.2,.22,1.5),new B({color:"#b44332"}));U.position.set(0,3.65,r/2+.72),U.rotation.x=.16,U.castShadow=!0,n.add(U);let q=new S(new J(a+.6,.4,1.4),new B({color:"#d4ccbc"}));q.position.set(0,.2,r/2+.7),q.receiveShadow=!0,n.add(q);let D=L.clone();return D.material=new B({color:16054267}),D.position.y=l+.14,D.visible=!1,n.add(D),t.snowMeshes.push(D),n}if(c==="auditorium"){let x=Up(i.wallColor||"#a6493b"),v=new B({color:i.wallColor||"#a6493b"}),w=new B({color:i.roofColor||"#c54330"}),_=new B({color:"#ece4d2"}),b=new B({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),C=new B({map:x.sideMap,emissive:new et(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),A=new B({map:x.frontMap,emissive:new et(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(C,A);let I=new S(new J(a,l,r),[C,C,w,v,A,C]);I.position.set(0,l/2,0),I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let H=Math.min(5.6,Math.max(3.6,r*.24)),z=new Mn;z.moveTo(-r/2-1,0),z.lineTo(0,H),z.lineTo(r/2+1,0),z.closePath();let L=new kn(z,{depth:a+1.6,bevelEnabled:!1});L.translate(0,0,-(a+1.6)/2),L.rotateY(Math.PI/2);let U=new S(L,w);U.position.y=l,U.castShadow=!0,U.receiveShadow=!0,Ke(U),n.add(U);let q=new S(new J(a+1.8,.45,.65),_);q.position.set(0,l+H+.1,0),n.add(q);let D=Math.min(a*.62,19),K=4.6,N=l*.84;for(let T=0;T<3;T++){let V=new S(new J(D+2.6-T*.7,.35,K+2.2-T*.65),_);V.position.set(0,.175+T*.34,r/2+K/2+.3-T*.15),V.receiveShadow=!0,n.add(V)}[-.42,-.16,.16,.42].forEach(T=>{let V=D*T,re=new S(new J(.95,N-1,.95),_);re.position.set(V,(N-1)/2+.9,r/2+K-.5),re.castShadow=!0,Ke(re),n.add(re)});let W=new S(new J(D+1.4,1.45,K+.6),v);W.position.set(0,N+.45,r/2+K/2),W.castShadow=!0,Ke(W),n.add(W);let Z=3.2,se=new Mn;se.moveTo(-D/2-.9,0),se.lineTo(0,Z),se.lineTo(D/2+.9,0),se.closePath();let G=new kn(se,{depth:K+.8,bevelEnabled:!1});G.translate(0,0,-(K+.8)/2);let oe=new S(G,w);oe.position.set(0,N+1.15,r/2+K/2),oe.castShadow=!0,Ke(oe),n.add(oe);let ce=new Mn;for(let T=0;T<10;T++){let V=T*Math.PI/5-Math.PI/2,re=T%2===0?1.15:.48,j=Math.cos(V)*re,xe=-Math.sin(V)*re;T===0?ce.moveTo(j,xe):ce.lineTo(j,xe)}ce.closePath();let ge=new S(new kn(ce,{depth:.25,bevelEnabled:!1}),b);ge.position.set(0,N+2.45,r/2+K+.42),n.add(ge);let me=i.signText||"职工大礼堂",Pe=Ms(me,"#a82b1e","#ffefbf"),We=new S(new Ht(Math.min(D-.8,14),1.35),new Nt({map:Pe}));We.position.set(0,N+.45,r/2+K+.34),n.add(We);let Ee=(a-D)/2,Me=Math.min(7.2,Math.max(4.6,Ee*.72)),Se=Me*(272/384),ne=new B({color:6039068}),_e=new B({color:3885126});[{x:-(D/2+Ee/2),variant:"main"},{x:+(D/2+Ee/2),variant:"schedule"}].forEach(({x:T,variant:V})=>{let re=new Le;re.position.set(T,3.85,r/2+.14);let j=new S(new J(Me+.55,Se+.55,.24),ne);j.castShadow=!0,Ke(j),re.add(j);let xe=Wp(V),ve=new B({map:xe,emissive:new et(16768928),emissiveMap:xe,emissiveIntensity:0});t.litMaterials.push(ve);let de=new S(new Ht(Me,Se),ve);de.position.z=.14,re.add(de);let fe=new S(new J(Me+.9,.16,.72),_e);fe.position.set(0,Se/2+.34,.3),fe.rotation.x=.16,fe.castShadow=!0,re.add(fe),n.add(re)});let Q=new Le;Q.position.set(a/2,0,Math.min(r*.22,3.6)),Q.rotation.y=Math.PI/2;let we=Xp(),Te=new B({map:we.map,emissive:new et(16764784),emissiveMap:we.emissiveMap,emissiveIntensity:0});t.litMaterials.push(Te);let Ve=new S(new J(3.6,2.55,.28),_);Ve.position.set(0,2.35,.12),Ve.castShadow=!0,Ke(Ve);let Ue=new S(new Ht(3.25,2.2),Te);Ue.position.set(0,2.35,.28),Q.add(Ve,Ue);let je=new S(new J(3.9,.22,.72),_);je.position.set(0,1.15,.38),je.castShadow=!0,Ke(je);let Xe=new S(new J(3.5,1.05,.32),new B({color:12366754}));Xe.position.set(0,.525,.16),Q.add(je,Xe);let ct=Ms("售票处 · 少林寺","#b82e20","#fff5d8"),Y=new S(new Ht(3.8,.78),new Nt({map:ct,side:qt}));Y.position.set(0,4.18,.24),Q.add(Y);let xt=new S(new J(4.5,.18,1.85),w);xt.position.set(0,3.72,.96),xt.rotation.x=.18,xt.castShadow=!0,Ke(xt),Q.add(xt);let Ze=new S(new J(10.5,.14,2.7),new B({color:13946303}));Ze.position.set(-2.6,.07,1.35),Ze.receiveShadow=!0,Q.add(Ze);let yt=new B({color:3498316}),Ae=8.4,ee=-7.2,ue=new S(new he(.045,.045,Ae,6),yt);ue.rotation.z=Math.PI/2,ue.position.set(ee+Ae/2,1.02,2.38);let X=ue.clone();X.position.y=.56,Q.add(ue,X);for(let T=0;T<=4;T++){let V=new S(new he(.055,.055,1.08,6),yt);V.position.set(ee+Ae*T/4,.54,2.38),V.castShadow=!0,Q.add(V)}n.add(Q);let R=U.clone();if(R.material=new B({color:16120060}),R.scale.set(.99,1.03,.99),R.position.y=l+.2,R.visible=!1,n.add(R),t.snowMeshes.push(R),i.memory&&i.memory.showBillboard){let T=Pd(i);T.position.set(a*.45,0,r/2+6.5),n.add(T),t.billboards.push(T)}return n}if(c==="school"){let x=Np(i.wallColor||"#a54f40"),v=new B({color:i.wallColor||"#a54f40"}),w=new B({color:"#8f2d25"}),_=new B({color:"#8d8881"}),b=new B({map:x.mainFront,emissive:new et(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),C=new B({map:x.mainBack}),A=new B({map:x.wingFront,emissive:new et(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),I=new B({map:x.wingWest,emissive:new et(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(b,A,I);let H=Math.max(6.5,a*.13),z=a-H*2,L=3.2,U=r+L,q=new S(new J(z,l,r),[v,v,_,v,b,C]);q.position.set(0,l/2,0),q.castShadow=!0,q.receiveShadow=!0,Ke(q),n.add(q);let D=new S(new J(z+.8,.48,r+.9),w);D.position.set(0,l+.24,.05),Ke(D),n.add(D);let K=new S(new J(z-.6,.16,r-.6),_);K.position.set(0,l+.45,.05),n.add(K);let N=new S(new J(H,l+.35,U),[v,I,_,v,A,v]);N.position.set(-z/2-H/2,(l+.35)/2,L/2),N.castShadow=!0,N.receiveShadow=!0,Ke(N),n.add(N);let O=new S(new J(H+.7,.48,U+.9),w);O.position.set(N.position.x,l+.59,L/2),Ke(O),n.add(O);let W=new S(new J(H-.6,.16,U-.6),_);W.position.set(N.position.x,l+.8,L/2),n.add(W);let Z=new S(new J(H,l+.35,U),[I,v,_,v,A,v]);Z.position.set(z/2+H/2,(l+.35)/2,L/2),Z.castShadow=!0,Z.receiveShadow=!0,Ke(Z),n.add(Z);let se=new S(new J(H+.7,.48,U+.9),w);se.position.set(Z.position.x,l+.59,L/2),Ke(se),n.add(se);let G=new S(new J(H-.6,.16,U-.6),_);G.position.set(Z.position.x,l+.8,L/2),n.add(G);let oe=new B({color:14209216});[-1,1].forEach(we=>{let Te=new Le;Te.position.set(we*(a/2),0,L/2),Te.rotation.y=we>0?Math.PI/2:-Math.PI/2;let Ve=new S(new J(3.2,.24,1.35),w);Ve.position.set(0,3.45,.66),Ve.castShadow=!0,Ke(Ve),Te.add(Ve);let Ue=new S(new J(3.3,.2,1.45),oe);Ue.position.set(0,.1,.72),Ue.receiveShadow=!0;let je=new S(new J(2.8,.18,.95),oe);je.position.set(0,.28,.48),je.receiveShadow=!0,Te.add(Ue,je),n.add(Te)});let ce=new S(new J(5.6,.35,2),w);ce.position.set(0,3.8,r/2+1),ce.castShadow=!0,n.add(ce);let ge=new S(new J(a+1.6,.65,3.2),new B({color:10504765}));ge.position.set(0,.32,r/2+1.6),ge.receiveShadow=!0,n.add(ge);let me=new S(new J(11.5,.9,3.6),new B({color:9518129}));me.position.set(1.5,.45,r/2+3.4),me.receiveShadow=!0,Ke(me),n.add(me);let Pe=new B({color:13357266}),We=new S(new he(.1,.12,1.3,6),new B({color:5593694}));We.position.set(0,l+1.15,r/2-.8);let Ee=new S(new en(.42,.95,8),Pe);Ee.position.set(-.42,l+1.65,r/2-.5),Ee.rotation.z=Math.PI/2.6;let Me=Ee.clone();Me.position.x=.42,Me.rotation.z=-Math.PI/2.6,n.add(We,Ee,Me);let Se=new B({color:16185595}),ne=new S(new J(z-.4,.3,r-.4),Se);ne.position.set(0,l+.68,0),ne.visible=!1;let _e=new S(new J(H-.4,.3,U-.4),Se);_e.position.set(N.position.x,l+1,L/2),_e.visible=!1;let Q=_e.clone();if(Q.position.x=Z.position.x,n.add(ne,_e,Q),t.snowMeshes.push(ne,_e,Q),i.memory&&i.memory.showBillboard){let we=Pd(i);we.position.set(-a*.58,0,r/2+6.5),n.add(we),t.billboards.push(we)}return n}let h=c==="bungalow",f=h?a>=30?8:a>=18?4:a>=10?2:1:1,d=null,u=null,g=null,y=new B({color:i.wallColor||"#dfd5c3"}),p=new B({color:i.roofColor||"#7d8f8e"});if(h){let x=Gr("bungalow_unit_front",i.wallColor,1),v=Gr("bungalow_unit_back",i.wallColor,1),w=Gr("bungalow_plain",i.wallColor,1),_=x.map.clone();_.needsUpdate=!0,_.repeat.set(f,1);let b=x.emissiveMap.clone();b.needsUpdate=!0,b.repeat.set(f,1);let C=v.map.clone();C.needsUpdate=!0,C.repeat.set(f,1);let A=v.emissiveMap.clone();A.needsUpdate=!0,A.repeat.set(f,1),d=new B({map:_,emissive:new et(16758876),emissiveMap:b,emissiveIntensity:0}),u=new B({map:C,emissive:new et(16758876),emissiveMap:A,emissiveIntensity:0}),g=new B({map:w.map}),t.litMaterials.push(d,u)}else{let{map:x,emissiveMap:v}=Gr(c,i.wallColor,i.floors||1),w=x.clone();w.needsUpdate=!0,w.repeat.set(Math.max(1,Math.round(a/14)),1);let _=v.clone();_.needsUpdate=!0,_.repeat.set(Math.max(1,Math.round(a/14)),1);let b=x.clone();b.needsUpdate=!0,b.repeat.set(Math.max(1,Math.round(r/14)),1);let C=v.clone();C.needsUpdate=!0,C.repeat.set(Math.max(1,Math.round(r/14)),1),d=new B({map:w,emissive:new et(16758876),emissiveMap:_,emissiveIntensity:0}),u=d,g=new B({map:b,emissive:new et(16758876),emissiveMap:C,emissiveIntensity:0}),t.litMaterials.push(d,g)}let m=new J(a,l,r),E=new S(m,[g,g,p,y,d,u]);E.position.y=l/2,E.castShadow=!0,E.receiveShadow=!0,Ke(E),n.add(E);let M=(x,v,w=0)=>{let _=new B({color:16185595}),b=new S(x,_);return b.position.y=v,b.rotation.x=w,b.visible=!1,n.add(b),t.snowMeshes.push(b),b};if(c==="apt_red"){let x=Math.min(4.2,r*.24),v=new Mn;v.moveTo(-r/2-.6,0),v.lineTo(0,x),v.lineTo(r/2+.6,0),v.closePath();let w=new kn(v,{depth:a+1,bevelEnabled:!1});w.translate(0,0,-(a+1)/2),w.rotateY(Math.PI/2);let _=new S(w,p);_.position.y=l,_.castShadow=!0,_.receiveShadow=!0,Ke(_),n.add(_);let b=_.clone();b.material=new B({color:16120060}),b.scale.set(.99,1.03,.99),b.position.y=l+.18,b.visible=!1,n.add(b),t.snowMeshes.push(b)}else if(c==="school"){let x=new S(new J(a+.6,.95,r+.6),new B({color:15921129}));x.position.y=l+.48,Ke(x),n.add(x);let v=new S(new J(a+1.2,.9,2.2),new B({color:10046015}));v.position.set(0,.45,r/2+1.1),n.add(v),M(new J(a-.4,.35,r-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,r*.22),v=new Mn;v.moveTo(-r/2-.3,0),v.lineTo(0,x),v.lineTo(r/2+.3,0),v.closePath();let w=new kn(v,{depth:a+.5,bevelEnabled:!1});w.translate(0,0,-(a+.5)/2),w.rotateY(Math.PI/2);let _=new S(w,p);_.position.y=l,_.castShadow=!0,Ke(_),n.add(_);let b=new B({color:9261635}),C=f>=8?4:Math.max(1,Math.round(f/2));for(let I=0;I<C;I++){let H=-a/2+a/C*(I+.5),z=new S(new J(.62,1.45,.62),b);z.position.set(H,l+x*.75,-r*.14),n.add(z)}if(r<=8&&!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let H=r,z=.26,L=r/2,U=r/2+H,q=f,D=a/q,K=[],N=[],O=[];for(let ge=0;ge<=q;ge++){let me=-a/2+ge*D;K.push({x:me,y:1.8/2,z:L+H/2,w:z,h:1.8,d:H+z}),N.push({x:me,y:1.8+.04,z:L+H/2,w:z+.08,h:.08,d:H+z+.08})}let W=Math.min(1.65,D*.36),Z=1.72;for(let ge=0;ge<q;ge++){let me=-a/2+ge*D,Pe=me+D,We=(me+Pe)/2,Ee=We-W/2,Me=We+W/2,Se=Ee-me;Se>.15&&(K.push({x:(me+Ee)/2,y:1.8/2,z:U,w:Se,h:1.8,d:z}),N.push({x:(me+Ee)/2,y:1.8+.04,z:U,w:Se+.06,h:.08,d:z+.08}));let ne=Pe-Me;ne>.15&&(K.push({x:(Me+Pe)/2,y:1.8/2,z:U,w:ne,h:1.8,d:z}),N.push({x:(Me+Pe)/2,y:1.8+.04,z:U,w:ne+.06,h:.08,d:z+.08})),K.push({x:Ee,y:(1.8+.14)/2,z:U,w:.38,h:1.8+.14,d:.4},{x:Me,y:(1.8+.14)/2,z:U,w:.38,h:1.8+.14,d:.4}),N.push({x:We,y:1.8+.16,z:U,w:W+.62,h:.14,d:.48});let _e=(W-.12)/2;O.push({x:We-_e/2-.03,y:Z/2,z:U,w:_e,h:Z,d:.12},{x:We+_e/2+.03,y:Z/2,z:U,w:_e,h:Z,d:.12})}let se=new S(Cd(K),IM);se.castShadow=!0,se.receiveShadow=!0;let G=new S(Cd(N),LM);G.receiveShadow=!0;let oe=new S(Cd(O),HM);oe.castShadow=!0;let ce=new S(new J(a,.08,H),DM);ce.position.set(0,.04,L+H/2),ce.receiveShadow=!0,n.add(ce,se,G,oe)}let A=_.clone();A.material=new B({color:16054267}),A.position.y=l+.12,A.visible=!1,n.add(A),t.snowMeshes.push(A)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(r/15))),v=r/x,w=Math.min(4.2,v*.28),_=new B({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(_);for(let b=0;b<x;b++){let C=-r/2+v*(b+.5),A=new Mn;A.moveTo(-v/2,0),A.lineTo(-v/2+v*.18,w),A.lineTo(v/2,0),A.closePath();let I=new kn(A,{depth:a-.6,bevelEnabled:!1});I.translate(0,0,-(a-.6)/2),I.rotateY(Math.PI/2);let H=new S(I,p);H.position.set(0,l,C),H.castShadow=!0,Ke(H),n.add(H);let z=new S(new J(a-2.4,w*.72,.25),_);z.position.set(0,l+w*.45,C-v*.36),z.rotation.x=-.25,n.add(z);let L=H.clone();L.material=new B({color:15988731}),L.position.y=l+.15,L.visible=!1,n.add(L),t.snowMeshes.push(L)}}else if(c==="apt_grey"){let x=new S(new J(a+.5,.9,r+.5),y);x.position.y=l+.45,Ke(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(a/18)));for(let w=0;w<v;w++){let _=-a*.34+a*.68*w/(v-1),b=new S(new J(4.2,2.5,4.4),y);b.position.set(_,l+1.25,-r*.12),b.castShadow=!0,Ke(b),n.add(b)}M(new J(a-.4,.35,r-.4),l+.85)}else if(c==="office_building"){let x=new S(new J(a+.8,1.1,r+.8),y);x.position.y=l+.55,Ke(x),n.add(x),M(new J(a-.4,.35,r-.4),l+.95)}else if(c==="boiler_house"){let x=new S(new J(a+.6,1.4,r+.6),p);x.position.y=l+.7,Ke(x),n.add(x);let v=new S(new J(22,2.6,3.2),new B({color:5659746}));v.position.set(a/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,Ke(v),n.add(v),M(new J(a-.5,.35,r-.5),l+1.45)}else{let x=new S(new J(a+.5,.8,r+.5),p);x.position.y=l+.4,Ke(x),n.add(x),M(new J(a-.5,.35,r-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new B({color:15130576}),w=new B({color:x?13620436:9344406}),_=new B({color:x?7286052:c==="apt_red"?3890251:4019550}),b=new B({color:3493210,emissive:16765562,emissiveIntensity:0}),C=new B({color:13946303});t.litMaterials.push(b);let A=Math.min(3.45,Math.max(2.6,l*.34)),I=(H,z,L,U,q)=>{if(U<7.5)return;let D=new Le;D.position.set(H,0,z),D.rotation.y=L;let K=Math.min(U*.24,q&&x?5.6:3.8),N=q&&x?2.4:1.55,O=new S(new J(K+1.15,A+.65,.28),v);O.position.set(0,(A+.65)/2,.12),Ke(O),D.add(O);let W=(K-.14)/2;[-1,1].forEach(ce=>{let ge=ce*(W/2+.04),me=new S(new J(W,A-.12,.12),_);me.position.set(ge,(A-.12)/2+.12,.26),D.add(me);let Pe=new S(new J(W*.66,A*.44,.05),b);Pe.position.set(ge,A*.62,.31),D.add(Pe);let We=new S(new J(.08,.36,.08),v);We.position.set(ce*.18,A*.42,.34),D.add(We)});let Z=new S(new J(K-.1,.42,.08),b);Z.position.set(0,A+.18,.28),D.add(Z);let se=new S(new J(K+1.7,.28,N),w);se.position.set(0,A+.66,N/2+.05),se.castShadow=!0,Ke(se),D.add(se),[-1,1].forEach(ce=>{let ge=new S(new J(.24,A+.45,.24),v);ge.position.set(ce*(K/2+.62),(A+.45)/2+.12,N-.18),ge.castShadow=!0,D.add(ge)});let G=new S(new J(K+2.1,.2,N+.55),C);G.position.set(0,.1,(N+.55)/2),G.receiveShadow=!0;let oe=new S(new J(K+1.5,.18,N+.1),C);oe.position.set(0,.28,(N+.1)/2),oe.receiveShadow=!0,D.add(G,oe),n.add(D)};I(0,r/2,0,a,!0),I(0,-r/2,Math.PI,a,!0),I(a/2,0,Math.PI/2,r,!1),I(-a/2,0,-Math.PI/2,r,!1)}if(i.signText){let x=Math.min(a*.78,Math.max(12,i.signText.length*2.5)),v=2.6,w=c==="office_building"||c==="school"||c==="apt_red",_=Ms(i.signText,w?"#b63a28":"#2d4f49","#fff8e8"),b=new S(new J(x,v,.45),[p,p,p,p,new Nt({map:_}),new Nt({map:_})]),C=c==="apt_red"?l+4.4:l+2.2;b.position.set(0,C,0),n.add(b)}if(i.memory&&i.memory.showBillboard){let x=Pd(i);x.position.set(0,0,r/2+5.2),n.add(x),t.billboards.push(x)}return n}function Pd(i){let e=new Le;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new B({color:5981750}),n=new S(new he(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let o=Vp(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),a=new Nt({map:o}),r=new B({color:6440757}),l=new S(new J(7.2,5.1,.28),[r,r,r,r,a,a]);return l.position.y=5.4,l.castShadow=!0,Ke(l),e.add(l),e}function $p(i,e,t){let n=new Le;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:o}=Ne(i.u,i.v,e);n.position.set(s,0,o);let a=i.scale||1;if(i.type==="chimney"){let r=new S(new he(2.8,3.8,6,12),new B({color:8023139}));r.position.y=3,r.castShadow=!0,n.add(r);let l=6,c=4.8;for(let h=0;h<l;h++){let f=2.65-h*.22,d=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new S(new he(d,f,c,12),new B({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*a,z:o}),n.scale.setScalar(a)}else if(i.type==="water_tower"){let r=Fp(),l=r.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=r.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new B({map:l}),f=new B({map:c}),d=new B({color:9275262}),u=new B({color:4145991}),g=new S(new he(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Ke(g),n.add(g);for(let w=0;w<5;w++){let _=3.2+w*2.8,b=2.55-_/16.5*.5+.06,C=new S(new bn(b,.09,6,18),u);C.rotation.x=Math.PI/2,C.position.y=_,n.add(C)}let y=new S(new he(2.1,2.08,3.2,16),d);y.position.y=18.1,y.castShadow=!0,n.add(y);let p=new S(new he(4.15,2.15,1.8,18),d);p.position.y=20.6,p.castShadow=!0,Ke(p),n.add(p);let m=new S(new he(4.2,4.1,5.4,18),f);m.position.y=24.2,m.castShadow=!0,m.receiveShadow=!0,Ke(m),n.add(m);let E=new S(new he(4.42,4.35,.55,18),d);E.position.y=27.15,Ke(E),n.add(E);let M=new S(new bn(4.15,.06,6,20),u);M.rotation.x=Math.PI/2,M.position.y=28.45;let x=M.clone();x.position.y=27.95,n.add(M,x);for(let w=0;w<12;w++){let _=w/12*Math.PI*2,b=new S(new he(.045,.045,1.1,5),u);b.position.set(Math.cos(_)*4.15,27.95,Math.sin(_)*4.15),n.add(b)}let v=new S(new he(.04,.06,3.2,6),u);v.position.set(0,29,0),n.add(v),n.scale.setScalar(a)}else if(i.type==="football_goal"){let r=new B({color:16250352}),l=new B({color:16777215,transparent:!0,opacity:.35,side:qt}),c=6.8,h=2.6,f=2,d=new S(new he(.11,.11,h,8),r);d.position.set(-c/2,h/2,0),d.castShadow=!0;let u=d.clone();u.position.x=c/2;let g=new S(new he(.11,.11,c+.2,8),r);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new S(new he(.07,.07,Math.hypot(h,f),6),r);y.position.set(-c/2,h/2,-f/2),y.rotation.x=Math.atan2(f,h);let p=y.clone();p.position.x=c/2;let m=new S(new Ht(c,Math.hypot(h,f)),l);m.position.set(0,h/2,-f/2),m.rotation.x=Math.atan2(f,h);let E=new Mn;E.moveTo(0,0),E.lineTo(f,0),E.lineTo(0,h),E.closePath();let M=new mr(E),x=new S(M,l);x.rotation.y=Math.PI/2,x.position.set(-c/2,0,0);let v=x.clone();v.position.x=c/2,n.add(d,u,g,y,p,m,x,v),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="court_lamp"){let r=new B({color:9344410}),l=new B({color:3885134}),c=new B({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new S(new he(.32,.42,.8,8),new B({color:10262155}));h.position.y=.4;let f=new S(new he(.11,.2,9.2,8),r);f.position.y=5,f.castShadow=!0;let d=new S(new J(1.8,.12,.12),r);d.position.set(.85,9.3,0),d.rotation.z=.14;let u=new S(new J(1.1,.36,1.45),l);u.position.set(1.65,9.38,0),u.rotation.z=-.35,Ke(u);let g=new S(new Ht(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Nt({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:qt}),p=new S(new en(4.8,9,12,1,!0),y);p.position.set(2.8,4.6,0),p.rotation.z=.18,p.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(p),n.add(h,f,d,u,g,p),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="basketball_hoop"){let r=new B({color:2909094}),l=new B({color:2255042}),c=new B({color:14637096}),h=new S(new he(.14,.18,3.6,8),r);h.position.set(0,1.8,-.7),h.castShadow=!0;let f=new S(new J(.16,.16,1),r);f.position.set(0,3.5,-.25);let d=new S(new J(2.1,1.35,.14),l);d.position.set(0,3.65,.25),d.castShadow=!0,Ke(d);let u=new S(new bn(.3,.05,6,12),c);u.rotation.x=Math.PI/2,u.position.set(0,3.22,.62),n.add(h,f,d,u),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="playground_gear"){let r=new B({color:3895198}),l=new B({color:16052195}),c=new B({color:14859906}),h=new B({color:15124630}),f=new B({color:14471350}),d=new Le;d.position.set(1.35,0,0);let u=new S(new J(4.2,.12,2.4),f);u.position.y=.06,u.receiveShadow=!0,d.add(u);let g=4.4,y=3.4;[-y/2,y/2].forEach(x=>{let v=new S(new he(.095,.11,g,8),r);v.position.set(x,g/2,0),v.castShadow=!0,d.add(v),[-1,1].forEach(w=>{let _=new S(new he(.055,.065,1.8,6),r);_.position.set(x,.72,w*.48),_.rotation.x=-w*.56,_.castShadow=!0,d.add(_)})});let p=new S(new he(.095,.095,y+.35,8),r);p.rotation.z=Math.PI/2,p.position.set(0,g,0),p.castShadow=!0,d.add(p);let m=2.05;[-.52,.52].forEach(x=>{let v=new S(new J(.16,.18,.16),r);v.position.set(x,g-.05,0);let w=new S(new he(.032,.032,m,6),l);w.position.set(x,g-m/2-.08,0),w.castShadow=!0;let _=new S(new bn(.24,.048,8,16),c);_.position.set(x,g-m-.28,0),_.castShadow=!0,d.add(v,w,_)}),n.add(d);let E=new Le;E.position.set(-2.4,0,0);let M=new S(new J(2.2,.12,4.4),f);M.position.y=.06,M.receiveShadow=!0,E.add(M),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([x,v])=>{let w=new S(new he(.075,.09,1.85,8),r);w.position.set(x,.96,v),w.castShadow=!0,E.add(w)}),[-.45,.45].forEach(x=>{let v=new S(new he(.07,.07,3.8,8),h);v.rotation.x=Math.PI/2,v.position.set(x,1.92,0),v.castShadow=!0,E.add(v)}),n.add(E),n.scale.setScalar(a)}else if(i.type==="parallel_bars"){let r=new B({color:13221547}),l=new B({color:14602936}),c=new B({color:2909084}),h=new B({color:15124630}),f=new S(new J(6.4,.14,3.4),r);f.position.y=.07,f.receiveShadow=!0;let d=new S(new J(5.9,.16,2.9),l);d.position.y=.08,d.receiveShadow=!0,n.add(f,d),[-1.75,1.75].forEach(g=>{let y=new S(new J(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let p=new S(new he(.085,.105,2.05,8),c);p.position.set(g,1.15,y),p.castShadow=!0;let m=new S(new J(.22,.16,.22),c);m.position.set(g,2.16,y),n.add(p,m)}),[-.56,.56].forEach(g=>{let y=new S(new he(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="coal_pile"){let r=new B({color:2500652}),l=new B({color:1711135}),c=new S(new en(13.5,8.2,7),r);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Ke(c),n.add(c);let h=new S(new en(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let f=new S(new en(7.8,4.4,6),r);f.position.set(-7.5,2.2,-3.5),f.castShadow=!0,n.add(f),n.scale.setScalar(a)}else if(i.type==="iron_gate"){let r=new B({color:10635835}),l=new B({color:14275266}),c=new B({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new B({color:i.barColor||3884107}),f=i.span||12.6,d=f<8,u=d?.92:1.35,g=d?3.35:3.8;if([-f/2,f/2].forEach(M=>{let x=new S(new J(u,g,u),r);x.position.set(M,g/2,0),x.castShadow=!0,x.receiveShadow=!0,Ke(x);let v=new S(new J(u+.24,.24,u+.24),l);v.position.set(M,g+.12,0),Ke(v);let w=new S(new ot(d?.26:.34,10,10),c);w.position.set(M,g+.48,0),n.add(x,v,w)}),i.plaqueText){let M=Yp(i.plaqueText,"#faf6ec","#b8251e"),x=Math.min(.62,u*.68),v=Math.min(2.65,g*.78),w=new S(new J(x+.06,v+.06,.08),new B({color:15130576}));w.position.set(f/2,g*.52,-u/2-.05),w.castShadow=!0;let _=new S(new Ht(x,v),new Nt({map:M}));_.position.set(f/2,g*.52,-u/2-.1),_.rotation.y=Math.PI,n.add(w,_)}let y=(M,x)=>{let v=new Le,w=2.75,_=x;[.32,1.75,2.25,w-.1].forEach(C=>{let A=new S(new J(M,.1,.1),h);A.position.set(_*M/2,C,0),A.castShadow=!0,v.add(A)}),[.06,M-.06].forEach(C=>{let A=new S(new J(.12,w,.12),h);A.position.set(_*C,w/2+.15,0),v.add(A)});let b=Math.max(6,Math.round(M/.42));for(let C=1;C<b;C++){let A=_*(M*(C/b)),I=new S(new he(.032,.032,w-.22,6),h);I.position.set(A,w/2+.18,0),I.castShadow=!0,v.add(I);let H=new S(new en(.055,.2,4),h);if(H.position.set(A,w+.14,0),v.add(H),C%2===1){let z=new S(new bn(.18,.028,6,12),h);z.position.set(A,2,0),v.add(z)}}return v},p=f/2-(d?.48:.72),m=y(p,1);m.position.set(-f/2+(d?.45:.68),0,0),m.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let E=y(p,-1);E.position.set(f/2-(d?.45:.68),0,0),E.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(m,E),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="factory_gate"){let r=new B({color:15261903}),l=new B({color:11942954}),c=new S(new J(2.2,7.6,2.2),r);c.position.set(-7.2,3.8,0),c.castShadow=!0,Ke(c);let h=c.clone();h.position.set(7.2,3.8,0);let f=new S(new J(17.6,2.4,2.6),l);f.position.set(0,7.6,0),f.castShadow=!0,Ke(f);let d=Ms(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),u=new S(new Ht(15.6,2),new Nt({map:d,side:qt}));u.position.set(0,7.6,1.36);let g=u.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=Rd("#e4dccb"),p=new B({map:y.frontMap,emissive:new et(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),m=new B({map:y.sideMap});t.litMaterials.push(p);let E=new S(new J(5.2,3.6,4.2),[m,m,r,r,p,p]);E.position.set(11.4,1.8,0),E.castShadow=!0,Ke(E);let M=new S(new J(5.8,.5,4.8),l);M.position.set(11.4,3.8,0),n.add(c,h,f,u,g,E,M),n.scale.setScalar(a)}else if(i.type==="statue"){let r=new B({color:15986403}),l=new B({color:14275010}),c=new B({color:11813938}),h=new B({color:6063438});t.foliageMaterials.push(h);let f=new S(new J(6.8,.35,6.8),l);f.position.y=.175,f.receiveShadow=!0,Ke(f);let d=new S(new J(6.1,.38,6.1),h);d.position.y=.22;let u=new S(new J(4.8,.45,4.8),l);u.position.y=.58,u.receiveShadow=!0,Ke(u);let g=new S(new J(3.6,.45,3.6),r);g.position.y=1.03,g.receiveShadow=!0,Ke(g);let y=new S(new J(2.3,3.5,2.3),r);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Ke(y);let p=new S(new J(2.7,.36,2.7),l);p.position.y=4.92,p.castShadow=!0,Ke(p);let m=new S(new J(1.5,.72,.08),c);m.position.set(0,3.3,1.16);let E=new Le;E.position.y=5.1;let M=new S(new he(.95,1.05,.32,12),r);M.position.y=.16;let x=new S(new he(.58,.86,2.35,10),r);x.position.y=1.48,x.castShadow=!0;let v=new S(new he(.68,.58,1.55,10),r);v.position.y=3.35,v.scale.set(1.15,1,.72),v.castShadow=!0;let w=new S(new he(.18,.16,1.55,8),r);w.position.set(-.78,3.15,.05),w.rotation.z=.14,w.castShadow=!0;let _=new S(new he(.19,.17,1.05,8),r);_.position.set(.84,3.85,.32),_.rotation.z=-.68,_.rotation.x=-.45,_.castShadow=!0;let b=new S(new he(.16,.13,.95,8),r);b.position.set(1.26,4.48,.62),b.rotation.z=-.32,b.rotation.x=-.35,b.castShadow=!0;let C=new S(new he(.22,.26,.35,8),r);C.position.y=4.25;let A=new S(new ot(.46,12,12),r);A.position.set(0,4.72,.04),A.scale.set(.95,1.08,1),A.castShadow=!0,E.add(M,x,v,w,_,b,C,A),n.add(f,d,u,g,y,p,m,E),n.rotation.y=i.rot||0,n.scale.setScalar(a)}else if(i.type==="roundabout"){let r=new S(new he(7.2,7.6,.8,24),new B({color:14275266}));r.position.y=.4,r.receiveShadow=!0;let l=new S(new he(6.2,6.2,.9,24),new B({color:7115611}));l.position.y=.55;let c=new S(new fn(2.6,1),new B({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(r,l,c),n.scale.setScalar(a)}else if(i.type==="flagpole"){let r=new S(new J(5.2,1.04,5.2),new B({color:15130576}));r.position.y=.52,r.receiveShadow=!0;let l=new S(new he(.14,.2,13.5,8),new B({color:14278112}));l.position.y=7.2;let c=new S(new Ht(3.2,2),new B({color:14169128,side:qt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(r,l,c)}else if(i.type==="bulletin"){let r=new B({color:6051663}),l=new S(new J(.3,3.2,.3),r);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new S(new J(6.8,2.2,.35),new B({color:3497548}));h.position.y=2.4;let f=new S(new J(7.6,.45,1.4),new B({color:12075824}));f.position.y=3.7,n.add(l,c,h,f)}else if(i.type==="tree"){let r=Math.abs(Math.round(s*13+o*7))%3,l=[5800523,6787411,5010498],c=new B({color:l[r]});if(c.userData.summerColor=l[r],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new S(new he(.24,.42,4.6,7),new B({color:10195588}));h.position.y=2.3,h.castShadow=!0;let f=new S(new fn(2.15,1),c);f.position.set(0,4.9,0),f.scale.set(.88,1.35,.88),f.castShadow=!0;let d=new S(new fn(1.75,1),c);d.position.set(0,6.9,0),d.scale.set(.82,1.35,.82),d.castShadow=!0;let u=new S(new fn(1.15,1),c);u.position.set(0,8.3,0),u.scale.set(.75,1.25,.75),u.castShadow=!0,n.add(h,f,d,u)}else{let h=new S(new he(.38,.56,4.4,6),new B({color:8151629}));h.position.y=2.2,h.castShadow=!0;let f=new S(new fn(3.1,1),c);f.position.set(0,6.2,0),f.scale.set(1,1.25,1),f.castShadow=!0;let d=new S(new fn(2.2,1),c);d.position.set(1.2,4.8,.8),d.castShadow=!0,n.add(h,f,d)}n.scale.setScalar(a)}return n}function Wr(i=!1){let e=new Le,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new B({color:15781800}),o=new B({color:n}),a=new B({color:2897474}),r=new B({color:2435116}),l=new B({color:2301725});if(i){let M=new B({color:2237994}),x=new B({color:13620954}),v=[],w=G=>{let oe=new Le;oe.position.set(0,.46,G);let ce=new S(new bn(.46,.065,6,14),M);ce.rotation.y=Math.PI/2,ce.castShadow=!0;let ge=new S(new J(.05,.84,.04),x),me=new S(new J(.05,.04,.84),x);oe.add(ce,ge,me),e.add(oe),v.push(oe)};w(.76),w(-.76);let _=new S(new he(.036,.036,1.05,6),M);_.rotation.x=Math.PI/2,_.position.set(0,.94,.05);let b=new S(new he(.036,.036,.92,6),M);b.rotation.x=-.82,b.position.set(0,.68,.25);let C=new S(new he(.036,.036,.86,6),M);C.rotation.x=-.22,C.position.set(0,.76,-.32);let A=new S(new he(.035,.035,.82,6),M);A.rotation.x=-.26,A.position.set(0,.82,.64);let I=new S(new J(.24,.09,.34),M);I.position.set(0,1.18,-.38);let H=new S(new he(.032,.032,.74,8),x);H.rotation.z=Math.PI/2,H.position.set(0,1.24,.56),[-.36,.36].forEach(G=>{let oe=new S(new he(.042,.042,.16,6),M);oe.rotation.z=Math.PI/2,oe.position.set(G,1.24,.52),e.add(oe)}),e.add(_,b,C,A,I,H);let z=new Le;z.position.set(0,1.16,-.28);let L=G=>{let oe=new Le;oe.position.set(G,.06,.06);let ce=new S(new he(.11,.095,.72,7),a);ce.position.y=-.34,ce.castShadow=!0;let ge=new S(new J(.16,.1,.28),r);return ge.position.set(0,-.7,.08),oe.add(ce,ge),oe},U=L(-.2),q=L(.2);z.add(U,q);let D=new Le;D.rotation.x=.24;let K=new S(new he(.29,.32,.84,8),o);K.position.y=.44,K.castShadow=!0,D.add(K);let N=G=>{let oe=new Le;oe.position.set(G*.34,.74,.04);let ce=new S(new he(.085,.075,.78,7),o);ce.position.y=-.38,ce.castShadow=!0;let ge=new S(new ot(.085,7,7),s);return ge.position.y=-.78,oe.add(ce,ge),oe.rotation.x=-1.16,oe.rotation.z=G*.04,oe},O=N(-1),W=N(1);D.add(O,W);let Z=new S(new ot(.28,9,9),s);Z.position.set(0,1.08,.02),Z.castShadow=!0;let se=new S(new ot(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return se.position.set(0,1.12,.02),D.add(Z,se),z.add(D),e.add(z),e.userData={isCyclist:!0,wheels:v,legL:U,legR:q,armL:O,armR:W},e}let c=new Le;e.add(c);let h=M=>{let x=new Le;x.position.set(M,.76,0);let v=new S(new he(.12,.1,.74,7),a);v.position.y=-.37,v.castShadow=!0;let w=new S(new J(.18,.11,.28),r);return w.position.set(0,-.72,.05),x.add(v,w),x},f=h(-.15),d=h(.15),u=new S(new he(.3,.34,.84,8),o);u.position.y=1.18,u.castShadow=!0;let g=M=>{let x=new Le;x.position.set(M,1.5,0);let v=new S(new he(.088,.078,.64,7),o);v.position.y=-.31,v.castShadow=!0;let w=new S(new ot(.08,7,7),s);return w.position.y=-.65,x.add(v,w),x},y=g(-.37),p=g(.37),m=new S(new ot(.3,9,9),s);m.position.y=1.88,m.castShadow=!0;let E=new S(new ot(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return E.position.y=1.92,c.add(f,d,u,y,p,m,E),e.userData={isCyclist:!1,root:c,legL:f,legR:d,armL:y,armR:p},e}function Zp(i="red",e=!1){let t=new Le,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,o=new B({color:15847336}),a=new B({color:n}),r=new B({color:s}),l=new B({color:16052712}),c=M=>{let x=new Le;x.position.set(M,.62,0);let v=new S(new he(.115,.105,.28,7),r);v.position.y=-.14;let w=new S(new he(.088,.078,.3,7),o);w.position.y=-.42,w.castShadow=!0;let _=new S(new J(.17,.1,.27),l);return _.position.set(0,-.58,.05),x.add(v,w,_),x},h=c(-.14),f=c(.14),d=new S(new he(.27,.32,.78,8),a);d.position.y=1,d.castShadow=!0;let u=M=>{let x=new Le;x.position.set(M,1.3,0);let v=new S(new he(.085,.08,.22,6),a);v.position.y=-.1;let w=new S(new he(.07,.062,.36,6),o);w.position.y=-.36,w.castShadow=!0;let _=new S(new ot(.068,6,6),o);return _.position.y=-.56,x.add(v,w,_),x},g=u(-.34),y=u(.34),p=new S(new en(.18,.32,4),new B({color:14822436}));p.rotation.x=Math.PI,p.position.set(0,1.32,.22);let m=new S(new ot(.29,8,8),o);m.position.y=1.66,m.castShadow=!0;let E=new S(new ot(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new B({color:2301982}));return E.position.y=1.71,t.add(h,f,d,g,y,p,m,E),t.userData.legL=h,t.userData.legR=f,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function Jp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let o=s/22%2*14;o<128;o+=28)e.beginPath(),e.arc(o,s,7,0,Math.PI*2),e.fill();let t=new St(i);t.colorSpace=ut;let n=new S(new ot(.42,12,12),new B({map:t}));return n.castShadow=!0,n}function Kp(i=14240568,e=2765885,t=1.05){let n=new Le,s=new B({color:e}),o=new B({color:15847336}),a=new B({color:i}),r=new B({color:16052712}),l=m=>{let E=new Le;E.position.set(m,.64,0);let M=new S(new he(.115,.105,.28,7),s);M.position.y=-.14;let x=new S(new he(.088,.08,.32,7),o);x.position.y=-.44,x.castShadow=!0;let v=new S(new J(.17,.1,.28),r);return v.position.set(0,-.6,.05),E.add(M,x,v),E},c=l(-.14),h=l(.14),f=new S(new he(.28,.33,.84,8),a);f.position.y=1.04,f.castShadow=!0;let d=m=>{let E=new Le;E.position.set(m*.35,1.36,.04);let M=new S(new he(.085,.08,.2,6),a);M.position.y=-.09;let x=new S(new he(.072,.065,.4,6),o);x.position.y=-.36,x.castShadow=!0;let v=new S(new ot(.072,6,6),o);return v.position.y=-.58,E.add(M,x,v),E.rotation.z=-m*.2,E},u=d(-1),g=d(1),y=new S(new ot(.28,8,8),o);y.position.y=1.69,y.castShadow=!0;let p=new S(new ot(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new B({color:2236189}));return p.position.y=1.74,n.add(c,h,f,u,g,y,p),n.userData.legL=c,n.userData.legR=h,n.userData.armL=u,n.userData.armR=g,n.scale.setScalar(t),n}function jp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new St(i);t.colorSpace=ut;let n=new S(new ot(.36,10,10),new B({map:t}));return n.castShadow=!0,n}function Qp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Le,s=new Le;n.add(s);let o=[],a=[],r=Me=>{let _e=document.createElement("canvas");_e.width=512,_e.height=192;let Q=_e.getContext("2d"),we=document.createElement("canvas");we.width=512,we.height=192;let Te=we.getContext("2d");Te.fillStyle="#000000",Te.fillRect(0,0,512,192),Q.fillStyle=t.upper,Q.fillRect(0,0,512,98),Q.fillStyle=t.lower,Q.fillRect(0,98,512,68),Q.fillStyle=t.skirt,Q.fillRect(0,166,512,26),Q.fillStyle=t.stripe,Q.fillRect(0,106,512,6),Q.fillStyle="rgba(255,255,255,0.45)",Q.fillRect(0,115,512,2),Q.fillStyle="#faf3e2",Q.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',Q.textAlign="center",Q.textBaseline="middle",Q.fillText(t.sideText,512*.5,140);let Ve=7,Ue=20,je=10,Xe=(512-Ue*2-je*(Ve-1))/Ve;for(let xt=0;xt<Ve;xt++){let Ze=Ue+xt*(Xe+je);if(Me&&(xt===0||xt===4)){Q.fillStyle=t.upper,Q.fillRect(Ze,18,Xe,152),Q.fillStyle=t.lower,Q.fillRect(Ze,98,Xe,72),Q.strokeStyle="#474c52",Q.lineWidth=3,Q.strokeRect(Ze+1,19,Xe-2,150),Q.beginPath(),Q.moveTo(Ze+Xe*.5,19),Q.lineTo(Ze+Xe*.5,169),Q.stroke();for(let Ae=0;Ae<2;Ae++){let ee=Ze+5+Ae*(Xe*.5-2),ue=Xe*.5-8;Q.fillStyle="#334857",Q.fillRect(ee,26,ue,66),Q.fillStyle="rgba(210,235,248,0.22)",Q.fillRect(ee+2,28,ue-4,22),Te.fillStyle="#ffd984",Te.fillRect(ee+1,27,ue-2,64)}}else Q.fillStyle="#cfd4d8",Q.fillRect(Ze-2,22,Xe+4,68),Q.fillStyle="#2d4150",Q.fillRect(Ze+2,26,Xe-4,60),Q.fillStyle="rgba(218, 238, 250, 0.24)",Q.fillRect(Ze+3,27,Xe-6,17),Q.fillStyle="#aeb6bc",Q.fillRect(Ze+1,45,Xe-2,3),Q.fillRect(Ze+Xe*.5-1,47,2,39),Te.fillStyle="#ffd67a",Te.fillRect(Ze+3,27,Xe-6,58)}[118,394].forEach(xt=>{Q.fillStyle="#232629",Q.beginPath(),Q.arc(xt,192,34,Math.PI,0),Q.fill()});let ct=new St(_e);ct.colorSpace=ut;let Y=new St(we);return Y.colorSpace=ut,{map:ct,emap:Y}},l=()=>{let Me=document.createElement("canvas");Me.width=256,Me.height=48;let Se=Me.getContext("2d");Se.fillStyle="#fffaf0",Se.fillRect(0,0,256,48),Se.strokeStyle="#3d4248",Se.lineWidth=5,Se.strokeRect(2,2,252,44),Se.fillStyle=t.signTextColor,Se.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',Se.textAlign="center",Se.textBaseline="middle",Se.fillText(t.routeText,128,25);let ne=new St(Me);return ne.colorSpace=ut,ne},c=r(!0),h=r(!1),f=new B({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),d=new B({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});o.push(f,d);let u=new B({color:t.upperHex}),g=new B({color:t.lowerHex}),y=new B({color:t.skirtHex}),p=new B({color:14015198}),m=new B({color:3225148}),E=new B({color:2834512,emissive:16766336,emissiveIntensity:0});o.push(E);let M=11.2,x=2.95,v=2.72,w=.65,_=[d,f,u,m,u,u],b=new S(new J(x,v,M),_);b.position.y=w+v/2,b.castShadow=!0,b.receiveShadow=!0,Ke(b,2762274,.25),s.add(b);let C=new S(new J(x+.04,1.25,.14),g);C.position.set(0,w+.72,M/2+.02);let A=new S(new J(x+.05,.34,.16),y);A.position.set(0,w+.17,M/2+.03);let I=new S(new J(x+.06,.1,.16),u);I.position.set(0,w+1.22,M/2+.03);let H=C.clone();H.position.z=-M/2-.02;let z=A.clone();z.position.z=-M/2-.03;let L=I.clone();L.position.z=-M/2-.03,s.add(C,A,I,H,z,L);let U=new S(new J(x-.22,.24,M-.24),u);U.position.y=w+v+.12,U.castShadow=!0,Ke(U,3880496,.2),s.add(U),[-3.2,0,3.1].forEach(Me=>{let Se=new S(new J(1.15,.14,.95),u);Se.position.set(0,w+v+.3,Me),Se.rotation.x=-.08,Ke(Se,4933184,.22),s.add(Se)}),[-.64,.64].forEach(Me=>{let Se=new S(new J(1.16,.92,.08),E);Se.position.set(Me,w+1.88,M/2+.04),s.add(Se);let ne=new S(new J(.05,.45,.04),m);ne.position.set(Me-.18,w+1.62,M/2+.1),ne.rotation.z=-.45,s.add(ne)});let q=new S(new J(.12,.96,.1),u);q.position.set(0,w+1.88,M/2+.05),s.add(q);let D=new B({map:l(),emissive:16770216,emissiveIntensity:0});o.push(D);let K=new S(new J(1.9,.34,.12),m);K.position.set(0,w+2.52,M/2+.04);let N=new S(new Ht(1.82,.28),D);N.position.set(0,w+2.52,M/2+.11),s.add(K,N);let O=new S(new J(1.2,.44,.08),m);O.position.set(0,w+.68,M/2+.08);let W=new S(new J(.28,.28,.06),p);W.rotation.z=Math.PI/4,W.position.set(0,w+1.05,M/2+.1),s.add(O,W);let Z=new B({color:16775388,emissive:16769162,emissiveIntensity:0});o.push(Z);let se=new B({color:15109416}),G=new Nt({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:qt});[-1.02,1.02].forEach(Me=>{let Se=new S(new he(.22,.22,.1,14),p);Se.rotation.x=Math.PI/2,Se.position.set(Me,w+.68,M/2+.08);let ne=new S(new he(.17,.17,.12,14),Z);ne.rotation.x=Math.PI/2,ne.position.set(Me,w+.68,M/2+.09);let _e=new S(new J(.22,.12,.08),se);_e.position.set(Me*1.18,w+.94,M/2+.08),s.add(Se,ne,_e);let Q=new S(new en(1.75,7.2,12,1,!0),G);Q.rotation.x=-Math.PI/2-.08,Q.position.set(Me,w+.42,M/2+3.7),Q.visible=!1,a.push(Q),s.add(Q)}),[-1,1].forEach(Me=>{let Se=new S(new J(.46,.05,.05),m);Se.position.set(Me*(x/2+.2),w+2.1,M/2+.12);let ne=new S(new J(.12,.44,.22),m);ne.position.set(Me*(x/2+.42),w+1.92,M/2+.18),s.add(Se,ne)}),[-.85,0,.85].forEach(Me=>{let Se=new S(new J(.74,.78,.08),E);Se.position.set(Me,w+1.88,-M/2-.04),s.add(Se)});let oe=new B({color:14234150,emissive:16726824,emissiveIntensity:0});o.push(oe),[-1.08,1.08].forEach(Me=>{let Se=new S(new J(.32,.2,.1),oe);Se.position.set(Me,w+.74,-M/2-.08),s.add(Se)});let ce=new S(new J(x+.18,.26,.26),p);ce.position.set(0,w+.12,M/2+.16);let ge=ce.clone();ge.position.z=-M/2-.16,s.add(ce,ge);let me=new B({color:2237736}),Pe=new B({color:14212310}),We=[];return[[-x/2+.06,.62,3.35],[x/2-.06,.62,3.35],[-x/2+.06,.62,-3.25],[x/2-.06,.62,-3.25]].forEach(([Me,Se,ne])=>{let _e=new Le;_e.position.set(Me,Se,ne);let Q=new S(new he(.62,.62,.36,16),me);Q.rotation.z=Math.PI/2,Q.castShadow=!0;let we=new S(new he(.34,.34,.4,12),Pe);we.rotation.z=Math.PI/2;let Te=new S(new J(.42,.48,.1),m);_e.add(Q,we,Te),n.add(_e),We.push(_e)}),n.userData.bodyGroup=s,n.userData.wheels=We,n.userData.litMaterials=o,n.userData.headlightCones=a,n}function $t(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:o=15250744,scale:a=1}=i,r=new Le,l=new Le;r.add(l);let c=new B({color:16044715}),h=new B({color:e}),f=new B({color:t}),d=new B({color:2301725}),u=new B({color:16052712}),g=b=>{let C=new Le;C.position.set(b,.56,0);let A=new S(new he(.1,.085,.5,7),f);A.position.y=-.25,A.castShadow=!0;let I=new S(new J(.18,.11,.28),u);return I.position.set(0,-.5,.05),C.add(A,I),C},y=g(-.13),p=g(.13);l.add(y,p);let m=new S(new he(.24,.27,.64,8),h);if(m.position.y=.88,m.castShadow=!0,l.add(m),n){let b=new S(new en(.36,.34,10),f);b.position.y=.62,b.castShadow=!0,l.add(b)}let E=b=>{let C=new Le;C.position.set(b,1.12,0);let A=new S(new he(.08,.075,.22,6),h);A.position.y=-.1;let I=new S(new he(.068,.062,.34,6),c);return I.position.y=-.34,I.castShadow=!0,C.add(A,I),C},M=E(-.3),x=E(.3);l.add(M,x);let v=new Le;v.position.set(0,1.44,0);let w=new S(new ot(.28,10,10),c);w.castShadow=!0;let _=new S(new ot(.295,10,7,0,Math.PI*2,0,Math.PI*.56),d);if(_.position.y=.04,v.add(w,_),n){let b=new B({color:15087922});[-1,1].forEach(C=>{let A=new S(new ot(.065,6,6),b);A.position.set(C*.28,.08,-.04);let I=new S(new ot(.11,7,7),d);I.position.set(C*.36,.02,-.06),I.scale.set(.85,1.25,.85),v.add(A,I)})}else if(s){let b=new B({color:o}),C=new S(new he(.26,.29,.14,10),b);C.position.y=.22;let A=new S(new J(.34,.04,.22),b);A.position.set(0,.17,.24),v.add(C,A)}return l.add(v),r.userData={root:l,legL:y,legR:p,armL:M,armR:x,headGroup:v},r.scale.setScalar(a*1.12),r}function em(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,o=new Le,a=new Le;o.add(a);let r=new B({color:15847336}),l=new B({color:e}),c=new B({color:t}),h=new B({color:2367518}),f=v=>{let w=new Le;w.position.set(v,.78,0);let _=new S(new he(.13,.11,.78,7),c);return _.position.y=-.39,_.castShadow=!0,w.add(_),w},d=f(-.15),u=f(.15);a.add(d,u);let g=new S(new he(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,a.add(g);let y=v=>{let w=new Le;w.position.set(v,1.56,0);let _=new S(new he(.095,.085,.72,6),l);_.position.y=-.34,_.castShadow=!0;let b=new S(new ot(.085,6,6),r);return b.position.y=-.72,w.add(_,b),w},p=y(-.4),m=y(.4);a.add(p,m);let E=new Le;E.position.set(0,1.94,0);let M=new S(new ot(.31,10,10),r);M.castShadow=!0;let x=new S(new ot(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(x.position.y=.04,E.add(M,x),n){let v=new S(new ot(.13,7,7),h);v.position.set(0,-.02,-.32),E.add(v)}return a.add(E),o.userData={root:a,legL:d,legR:u,armL:p,armR:m,headGroup:E},o.scale.setScalar(s*1.1),o}function tm(i="bench"){let e=new Le,t=new B({color:15716522}),n=i==="bench"?4744314:8080472,s=new B({color:n}),o=new B({color:15525592}),a=new B({color:2896957}),r=new B({color:14212320}),l=new B({color:10910290}),c=new B({color:16184298}),h=new B({color:i==="bench"?15660023:16049103}),f=new B({color:14467194}),d=new Le;if(d.position.set(0,0,.92),i==="cart"){let W=new B({color:2500909});[-.56,.56].forEach(se=>{let G=new S(new bn(.32,.055,6,14),W);G.rotation.y=Math.PI/2,G.position.set(se,.34,0),G.castShadow=!0,d.add(G)});let Z=new S(new he(.04,.04,.48,6),l);Z.position.set(0,.24,-.45),d.add(Z),[-.36,.36].forEach(se=>{let G=new S(new he(.035,.035,.72,6),l);G.rotation.x=Math.PI/2-.28,G.position.set(se,.78,-.62),d.add(G)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([W,Z])=>{let se=new S(new J(.08,.52,.08),l);se.position.set(W,.26,Z),se.castShadow=!0,d.add(se)});let u=.68,g=.52+u/2,y=new S(new J(1.02,u,.76),c);y.position.y=g,y.castShadow=!0,Ke(y),d.add(y);let p=Ms("冰  棍","#f7f4eb","#c82b22"),m=new Nt({map:p,side:qt}),E=new S(new Ht(.86,.42),m);E.position.set(0,g,.39);let M=new S(new Ht(.66,.4),m);M.position.set(-.52,g,0),M.rotation.y=-Math.PI/2;let x=M.clone();x.position.x=.52,x.rotation.y=Math.PI/2,d.add(E,M,x);let v=new S(new J(1.08,.14,.82),h);v.position.set(0,g+u/2+.06,0),v.castShadow=!0,Ke(v),d.add(v),e.add(d);let w=new Le,_=i==="bench";if(_){let W=new S(new J(.68,.08,.42),l);W.position.set(0,.52,-.15);let Z=new S(new J(.08,.52,.36),l);Z.position.set(-.24,.26,-.15);let se=Z.clone();se.position.x=.24,e.add(W,Z,se),w.position.set(0,-.24,-.15)}else w.position.set(0,0,-.18);[-.14,.14].forEach(W=>{let Z=new S(new he(.11,.095,.68,7),a);Z.position.set(W,_?.54:.34,_?.18:0),_&&(Z.rotation.x=-.65),w.add(Z)});let b=new S(new he(.28,.34,.82,8),s);b.position.y=1.06,b.castShadow=!0;let C=new S(new J(.46,.62,.08),o);C.position.set(0,.96,.3),w.add(b,C);let A=new Le;A.position.set(-.36,1.38,0);let I=new S(new he(.085,.075,.62,6),s);I.position.y=-.3,A.add(I),A.rotation.x=-.35;let H=new Le;H.position.set(.36,1.38,0);let z=new S(new he(.085,.075,.62,6),s);z.position.y=-.3,H.add(z);let L=new Le;L.position.set(0,-.62,.08);let U=new S(new he(.02,.025,.28,5),l);U.rotation.x=Math.PI/2,U.position.z=.12;let q=new S(new he(.24,.24,.03,12),f);q.rotation.z=Math.PI/2,q.position.set(0,.04,.32),L.add(U,q),H.add(L),H.rotation.x=-.95,w.add(A,H);let D=new Le;D.position.set(0,1.72,0);let K=new S(new ot(.29,10,10),t);K.castShadow=!0;let N=new S(new ot(.305,10,7,0,Math.PI*2,0,Math.PI*.58),r);N.position.y=.04;let O=new S(new ot(.13,8,8),r);return O.position.set(0,.02,-.3),D.add(K,N,O),w.add(D),e.add(w),e.userData={armR:H,fanGroup:L,headGroup:D},e.scale.setScalar(1.12),e}function nm(i=4545134){let e=new Le,t=new B({color:3093819}),n=new B({color:1974564}),s=new B({color:8019008}),o=new B({color:2040358}),a=new B({color:3093562}),r=new B({color:3882820}),l=new B({color:15716522}),c=new B({color:i}),h=new B({color:2502200}),f=[],d=(L,U,q,D)=>{let K=new Le;K.position.set(U,q,D);let N=new S(new bn(L,.065,6,14),n);N.rotation.y=Math.PI/2,N.castShadow=!0;let O=new S(new J(.08,L*1.8,.06),t),W=new S(new J(.08,.06,L*1.8),t);K.add(N,O,W),e.add(K),f.push(K)};d(.46,-.78,.46,.85),d(.46,.78,.46,.85),d(.32,0,.32,-.68);let u=new S(new J(1.42,.14,1.95),s);u.position.set(0,.66,.65),u.castShadow=!0,Ke(u);let g=new S(new J(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let p=new S(new J(1.42,.44,.1),s);p.position.set(0,.92,1.6);let m=p.clone();m.position.z=-.3,e.add(u,g,y,p,m);let E=new S(new fn(.68,1),o);E.scale.set(1.05,.72,1.15),E.position.set(-.08,1.06,.92),E.castShadow=!0;let M=new S(new fn(.52,0),a);M.scale.set(1.1,.62,.95),M.position.set(.24,1.02,.36),M.castShadow=!0,e.add(E,M);for(let L=0;L<2;L++)for(let U=0;U<3;U++){let q=new S(new he(.14,.14,.18,10),r);q.position.set(-.36+U*.32,.84+L*.19,-.05),q.castShadow=!0,e.add(q)}let x=new S(new he(.03,.03,1.15,6),s);x.position.set(.42,1.48,.62),x.rotation.z=-.38,x.rotation.x=.22;let v=new S(new J(.32,.04,.36),t);v.position.set(.22,1.06,.78),v.rotation.x=.3,e.add(x,v),[-.5,.5].forEach(L=>{let U=new S(new he(.038,.038,.92,6),t);U.rotation.x=Math.PI/2-.36,U.position.set(L,.98,-.68),e.add(U)});let w=new Le;w.position.set(0,0,-1.28);let _=L=>{let U=new Le;U.position.set(L,.78,0);let q=new S(new he(.12,.1,.78,7),h);return q.position.y=-.39,q.castShadow=!0,U.add(q),U},b=_(-.16),C=_(.16),A=new Le;A.position.y=.78,A.rotation.x=.24;let I=new S(new he(.3,.33,.86,8),c);I.position.y=.44,I.castShadow=!0,A.add(I),[-.36,.36].forEach(L=>{let U=new S(new he(.085,.08,.72,6),c);U.position.set(L,.62,.32),U.rotation.x=-1.25,U.castShadow=!0,A.add(U)});let H=new S(new ot(.29,10,10),l);H.position.y=1.08,H.castShadow=!0;let z=new S(new he(.28,.31,.14,10),new B({color:3884109}));return z.position.y=1.32,A.add(H,z),w.add(b,C,A),e.add(w),e.userData={wheels:f,legL:b,legR:C},e.scale.setScalar(1.12),e}function im(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:o=!1,hasBag:a=!1,scale:r=1}=i,l=new Le,c=new Le;l.add(c);let h=new B({color:15781800}),f=new B({color:e}),d=new B({color:t}),u=new B({color:s?13817562:2301725}),g=_=>{let b=new Le;b.position.set(_,.78,0);let C=new S(new he(.12,.1,.78,7),d);return C.position.y=-.39,C.castShadow=!0,b.add(C),b},y=g(-.15),p=g(.15);c.add(y,p);let m=new S(new he(.3,.34,.86,8),f);m.position.y=1.21,m.castShadow=!0,c.add(m);let E=_=>{let b=new Le;b.position.set(_,1.54,0);let C=new S(new he(.09,.08,.68,6),f);return C.position.y=-.33,C.castShadow=!0,b.add(C),b},M=E(-.38),x=E(.38);if(c.add(M,x),o){let _=new Le;_.position.set(.06,-.72,.08);let b=new S(new he(.22,.16,.28,8),new B({color:13209419})),C=new S(new fn(.17,0),new B({color:5672268}));C.position.y=.16,_.add(b,C),x.add(_)}if(a){let _=new S(new J(.36,.42,.18),new B({color:6124114}));_.position.set(0,1.22,-.34),c.add(_)}let v=new S(new ot(.3,10,10),h);v.position.y=1.92,v.castShadow=!0;let w=new S(new ot(.315,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(w.position.y=1.96,c.add(v,w),n){let _=new S(new ot(.12,7,7),u);_.position.set(0,1.9,-.3),c.add(_)}return l.userData={root:c,legL:y,legR:p,armL:M,armR:x},l.scale.setScalar(r*1.08),l}function Id(i="admin"){let e=bs[i]||bs.admin,t=new Le,n=new Le;t.add(n);let s=new B({color:16044974}),o=new B({color:e.jacket}),a=new B({color:16447471}),r=new B({color:e.pants}),l=new B({color:15920870}),c=new B({color:2235674}),h=new B({color:e.hat}),f=new B({color:e.hatBand}),d=new B({color:9394996}),u=new S(new fo(.68,.92,24),new Nt({color:e.ring,transparent:!0,opacity:i==="admin"?.48:.36,side:qt,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.14,t.add(u);let g=U=>{let q=new Le;q.position.set(U,.8,0);let D=new S(new he(.125,.105,.72,8),r);D.position.y=-.36,D.castShadow=!0;let K=new S(new J(.22,.14,.34),l);return K.position.set(0,-.73,.06),K.castShadow=!0,q.add(D,K),q},y=g(-.155),p=g(.155);n.add(y,p);let m=new S(new he(.32,.36,.88,9),o);m.position.y=1.24,m.castShadow=!0;let E=new S(new he(.22,.25,.12,8),a);E.position.y=1.7;let M=new S(new J(.05,.78,.04),a);M.position.set(0,1.24,.34),n.add(m,E,M);let x=new S(new J(.16,.34,.34),d);x.position.set(-.37,.96,-.02),x.castShadow=!0;let v=new S(new J(.07,.96,.44),d);v.position.set(-.04,1.32,0),v.rotation.z=.56,n.add(x,v);let w=U=>{let q=new Le;q.position.set(U,1.56,0);let D=new S(new he(.095,.082,.6,7),o);D.position.y=-.3,D.castShadow=!0;let K=new S(new ot(.09,7,7),s);return K.position.y=-.63,q.add(D,K),q},_=w(-.4),b=w(.4);n.add(_,b);let C=new Le;C.position.set(0,1.96,0);let A=new S(new ot(.31,12,12),s);A.castShadow=!0;let I=new S(new ot(.322,10,7,0,Math.PI*2,0,Math.PI*.52),c);I.position.y=.03;let H=new S(new he(.52,.54,.06,14),h);H.position.y=.22,H.castShadow=!0;let z=new S(new he(.28,.33,.24,12),h);z.position.y=.35,z.castShadow=!0;let L=new S(new he(.335,.338,.07,12),f);return L.position.y=.27,C.add(A,I,H,z,L),n.add(C),t.userData={root:n,legL:y,legR:p,armL:_,armR:b,headGroup:C,ring:u},t.scale.setScalar(1.28),t}function sm(i,e,t){let n=new Le,{x:s,z:o}=Ne(i.u,i.v,e);n.position.set(s,0,o),n.rotation.y=i.rot||0,n.userData={kind:"ugc_prop",id:i.id,item:i};let a=i.propType;if(a==="ugc_poplar"){let r=new S(new he(.28,.42,3.8,7),new B({color:8086347}));r.position.y=1.9,r.castShadow=!0;let l=new B({color:5670730});l.userData={summerColor:5670730},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new S(new en(1.75,5.2,8),l);c.position.y=5.4,c.castShadow=!0;let h=new S(new en(1.25,3.8,8),l);h.position.y=7.8,h.castShadow=!0,n.add(r,c,h)}else if(a==="ugc_lawn"){let r=new S(new J(8.4,.24,5.6),new B({color:12958632}));r.position.y=.12,r.receiveShadow=!0;let l=new B({color:6789717});l.userData={summerColor:6789717},t&&t.foliageMaterials&&t.foliageMaterials.push(l);let c=new S(new J(7.9,.16,5.1),l);c.position.y=.2,c.receiveShadow=!0,n.add(r,c);let h=new B({color:5209923});h.userData={summerColor:5209923},t&&t.foliageMaterials&&t.foliageMaterials.push(h),[[-2.6,-1.3],[2.4,1.2],[.2,-1.4]].forEach(([f,d])=>{let u=new S(new fn(.62,0),h);u.position.set(f,.56,d),u.castShadow=!0,n.add(u)})}else if(a==="ugc_trashbin"){let r=new S(new J(1.4,.22,.8),new B({color:12038048}));r.position.y=.11;let l=new B({color:3043158}),c=new S(new J(.54,1.12,.52),l);c.position.set(-.32,.78,0),c.castShadow=!0;let h=new S(new J(.54,1.12,.52),new B({color:3898511}));h.position.set(.32,.78,0),h.castShadow=!0;let f=new S(new J(1.36,.14,.66),new B({color:4674650}));f.position.y=1.56,f.castShadow=!0,[-.58,.58].forEach(d=>{let u=new S(new J(.08,1.4,.08),new B({color:3818311}));u.position.set(d,.88,0),n.add(u)}),n.add(r,c,h,f)}else if(a==="ugc_bench"){let r=new B({color:10771e3}),l=new B({color:3028283}),c=new S(new J(2.8,.14,.72),r);c.position.set(0,.68,.04),c.castShadow=!0;let h=new S(new J(2.8,.56,.12),r);h.position.set(0,1.12,-.32),h.rotation.x=-.16,h.castShadow=!0,[-1.12,1.12].forEach(f=>{let d=new S(new J(.12,.68,.12),l);d.position.set(f,.34,.28);let u=new S(new J(.12,1.16,.12),l);u.position.set(f,.58,-.26),n.add(d,u)}),n.add(c,h)}else if(a==="ugc_flowerbed"){let r=new S(new he(1.9,2,.56,10),new B({color:11030331}));r.position.y=.28,r.castShadow=!0;let l=new S(new he(1.64,1.64,.14,10),new B({color:6048314}));l.position.y=.52;let c=new B({color:5540424});c.userData={summerColor:5540424},t&&t.foliageMaterials&&t.foliageMaterials.push(c);let h=new S(new ot(1.42,10,6,0,Math.PI*2,0,Math.PI*.55),c);h.position.y=.5,h.scale.set(1,.58,1),n.add(r,l,h);let f=[15227471,16041038,15237032,16751426];for(let d=0;d<8;d++){let u=d/8*Math.PI*2,g=d%2===0?.92:.45,y=new S(new ot(.22,6,6),new B({color:f[d%f.length]}));y.position.set(Math.cos(u)*g,.98+d%2*.22,Math.sin(u)*g),n.add(y)}}else if(a==="ugc_stonetable"){let r=new B({color:14209733}),l=new B({color:12169892}),c=new S(new he(.32,.42,.92,10),l);c.position.y=.46,c.castShadow=!0;let h=new S(new he(1.18,1.18,.18,14),r);h.position.y=.98,h.castShadow=!0,h.receiveShadow=!0,n.add(c,h);for(let f=0;f<4;f++){let d=f/4*Math.PI*2+Math.PI/4,u=new S(new he(.36,.34,.56,10),r);u.position.set(Math.cos(d)*1.62,.28,Math.sin(d)*1.62),u.castShadow=!0,n.add(u)}}else if(a==="ugc_lamp"){let r=new B({color:4542550}),l=new S(new he(.08,.13,6.2,8),r);l.position.y=3.1,l.castShadow=!0;let c=new S(new J(1.2,.09,.09),r);c.position.set(.55,6.05,0);let h=new B({color:16774091,emissive:16765562,emissiveIntensity:0});t&&t.litMaterials&&t.litMaterials.push(h);let f=new S(new ot(.26,8,8),h);f.position.set(1.08,5.88,0);let d=new S(new en(2.6,5.8,12,1,!0),new Nt({color:16769689,transparent:!0,opacity:.16,side:qt,depthWrite:!1}));d.position.set(1.08,2.95,0),d.visible=!1,t&&t.lampCones&&t.lampCones.push(d),n.add(l,c,f,d)}else if(a==="ugc_bike"){let r=new B({color:1974822}),l=new B({color:13620956}),c=y=>{let p=new Le;p.position.set(0,.44,y);let m=new S(new bn(.4,.055,6,14),r);m.rotation.y=Math.PI/2;let E=new S(new bn(.32,.02,5,12),l);return E.rotation.y=Math.PI/2,p.add(m,E),p};n.add(c(.76),c(-.76));let h=new S(new he(.032,.032,1.18,6),r);h.rotation.x=Math.PI/2,h.position.set(0,.96,.06);let f=new S(new he(.03,.03,.84,6),r);f.position.set(0,.72,-.32);let d=new S(new J(.24,.09,.34),new B({color:6044452}));d.position.set(0,1.15,-.34);let u=new S(new he(.03,.03,.96,6),l);u.position.set(0,.84,.62),u.rotation.x=-.22;let g=new S(new he(.026,.026,.76,6),l);g.rotation.z=Math.PI/2,g.position.set(0,1.28,.56),n.add(h,f,d,u,g),n.scale.setScalar(1.22)}return n}function om(i,e){let t=new Le,{x:n,z:s}=Ne(i.u,i.v,e),o=Math.max(0,Number(i.y)||4);t.position.set(n,o,s),t.userData={kind:"ugc_home",id:i.id,item:i};let a=new S(new he(.09,.11,2.2,6),new B({color:13191477}));a.position.y=1.1;let r=new S(new ot(.26,10,10),new B({color:16041038}));return r.position.y=2.25,t.add(a,r),t}function Ld(i=16764744){let e=new Le,t=new Nt({color:i,transparent:!0,opacity:.9,side:qt,depthWrite:!1}),n=new S(new fo(.35,.62,18),t);n.rotation.x=-Math.PI/2,e.add(n);let s=[],o=new pr(.16,0);for(let a=0;a<8;a++){let r=new Nt({color:a%2===0?i:16775126,transparent:!0,opacity:.95,depthWrite:!1}),l=new S(o,r),c=a/8*Math.PI*2;l.userData={dirX:Math.cos(c),dirZ:Math.sin(c),dirY:.75+a%3*.35},e.add(l),s.push(l)}return e.visible=!1,e.userData={ring:n,ringMat:t,sparks:s},e}function NM(){if(Vr)return Vr;let i=document.createElement("canvas");i.width=256,i.height=256;let e=i.getContext("2d");e.fillStyle="#e7c688",e.fillRect(0,0,256,256),e.strokeStyle="#6b4220",e.lineWidth=4,e.strokeRect(10,10,236,236);let t=24,n=20,s=8,o=9,a=(256-t*2)/s,r=(256-n*2)/o;e.lineWidth=2;for(let c=0;c<=o;c++){let h=n+c*r;e.beginPath(),e.moveTo(t,h),e.lineTo(256-t,h),e.stroke()}for(let c=0;c<=s;c++){let h=t+c*a;e.beginPath(),e.moveTo(h,n),e.lineTo(h,n+4*r),e.stroke(),e.beginPath(),e.moveTo(h,n+5*r),e.lineTo(h,n+9*r),e.stroke()}e.beginPath(),e.moveTo(t,n+4*r),e.lineTo(t,n+5*r),e.moveTo(256-t,n+4*r),e.lineTo(256-t,n+5*r),e.stroke();let l=c=>{e.beginPath(),e.moveTo(t+3*a,n+c*r),e.lineTo(t+5*a,n+(c+2)*r),e.moveTo(t+5*a,n+c*r),e.lineTo(t+3*a,n+(c+2)*r),e.stroke()};return l(0),l(7),e.fillStyle="#5c3418",e.font="bold 17px serif",e.textAlign="center",e.textBaseline="middle",e.fillText("楚 河",82,128),e.fillText("汉 界",174,128),Vr=new St(i),Vr.colorSpace=ut,Vr}function Xr({shirtHex:i=15460575,pantsHex:e=3029319,hatType:t="none",seated:n=!1,holdCards:s=!1,holdFan:o=!1,scale:a=1.02}={}){let r=new Le,l=new Le;r.add(l);let c=new B({color:15780259}),h=new B({color:14212320}),f=new B({color:i}),d=new B({color:e}),u=new B({color:1974308}),g=b=>{let C=new Le;if(n){C.position.set(b*.14,.5,.04);let A=new S(new J(.15,.14,.42),d);A.position.set(0,0,.18),A.castShadow=!0;let I=new S(new J(.14,.44,.14),d);I.position.set(0,-.22,.34),I.castShadow=!0;let H=new S(new J(.15,.09,.22),u);H.position.set(0,-.45,.38),C.add(A,I,H)}else{C.position.set(b*.12,.78,0);let A=new S(new J(.15,.72,.15),d);A.position.y=-.36,A.castShadow=!0;let I=new S(new J(.16,.1,.23),u);I.position.set(0,-.73,.04),C.add(A,I)}return C},y=g(-1),p=g(1),m=n?.52:.78,E=new S(new J(.46,.62,.26),f);E.position.y=m+.31,E.castShadow=!0;let M=new Le;M.position.y=m+.68;let x=new S(new ot(.2,10,10),c);if(x.position.y=.14,x.castShadow=!0,M.add(x),t==="straw"){let b=new B({color:14661740}),C=new B({color:7030056}),A=new S(new he(.36,.38,.04,14),b);A.position.y=.26;let I=new S(new he(.18,.22,.14,12),b);I.position.y=.33;let H=new S(new he(.215,.22,.04,12),C);H.position.y=.29,M.add(A,I,H)}else if(t==="cap"){let b=new B({color:4148828}),C=new S(new he(.2,.21,.12,12),b);C.position.y=.26;let A=new S(new J(.28,.03,.18),b);A.position.set(0,.22,.16),M.add(C,A)}else{let b=new S(new ot(.205,10,8,0,Math.PI*2,0,Math.PI*.56),h);b.position.y=.16,M.add(b)}let v=b=>{let C=new Le;C.position.set(b*.3,m+.56,0);let A=new S(new J(.13,.52,.13),f);A.position.y=-.24,A.castShadow=!0;let I=new S(new ot(.065,6,6),c);return I.position.y=-.52,C.add(A,I),C},w=v(-1),_=v(1);if(s){let b=new B({color:16513264}),C=new B({color:13187883});for(let A=-1;A<=1;A++){let I=new S(new J(.14,.2,.015),A===0?C:b);I.position.set(A*.055,-.5,.08+Math.abs(A)*.008),I.rotation.z=-A*.22,w.add(I)}}if(o){let b=new S(new he(.018,.022,.22,6),new B({color:9134646}));b.position.set(0,-.56,.1),b.rotation.x=Math.PI*.35;let C=new S(new he(.2,.18,.02,10),new B({color:14270074}));C.rotation.x=Math.PI*.5,C.position.set(0,-.62,.28),_.add(b,C)}return l.add(y,p,E,M,w,_),r.scale.setScalar(a),r.userData={root:l,torso:E,headGroup:M,armL:w,armR:_,legL:y,legR:p},r}function rm(){let i=new Le,e=new B({color:8540466}),t=new B({color:10184769}),n=new S(new J(1.62,.1,1.62),e);n.position.y=.84,n.castShadow=!0,n.receiveShadow=!0,i.add(n),[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]].forEach(([p,m])=>{let E=new S(new J(.11,.82,.11),e);E.position.set(p,.41,m),E.castShadow=!0,i.add(E)});let s=new B({map:NM()}),o=new S(new J(1.06,.03,1.16),s);o.position.set(0,.905,0),i.add(o);let a=new B({color:12858920}),r=new B({color:2501166}),l=new B({color:15323035}),c=new he(.052,.055,.028,10),h=[[-.36,.42],[-.14,.44],[.02,.48],[.22,.4],[.38,.34],[-.28,.22],[.16,.24],[-.04,.14],[.3,.12],[-.2,.06]],f=[[-.34,-.44],[-.12,-.42],[.04,-.48],[.24,-.38],[.36,-.32],[-.24,-.2],[.14,-.26],[0,-.14],[-.36,-.1],[.26,-.06]],d=(p,m,E)=>{let M=new S(c,[l,E,l]);return M.position.set(p,.935,m),i.add(M),M};h.forEach(([p,m])=>d(p,m,a)),f.forEach(([p,m])=>d(p,m,r));let u=d(.08,.02,a),g=new S(new he(.07,.068,.15,10),new B({color:16052710}));g.position.set(.64,.96,.56);let y=new S(new he(.072,.072,.035,10),new B({color:12729388}));return y.position.set(.64,.97,.56),i.add(g,y),[-1.22,1.22].forEach(p=>{let m=new S(new J(.54,.08,.54),t);m.position.set(p,.48,0),m.castShadow=!0;let E=new S(new J(.42,.44,.42),e);E.position.set(p,.22,0),i.add(m,E)}),i.userData={activePiece:u},i}function am(){let i=new Le,e=new B({color:8015407}),t=new B({color:4157010}),n=new B({color:10053184}),s=new S(new J(1.7,.1,1.7),e);s.position.y=.84,s.castShadow=!0,s.receiveShadow=!0;let o=new S(new J(1.48,.02,1.48),t);o.position.y=.895,i.add(s,o),[[-.72,-.72],[.72,-.72],[-.72,.72],[.72,.72]].forEach(([f,d])=>{let u=new S(new J(.11,.82,.11),e);u.position.set(f,.41,d),u.castShadow=!0,i.add(u)});let a=new B({color:16513264}),r=new B({color:13647922}),l=new B({color:3497873}),c=new S(new J(.16,.07,.22),l);c.position.set(-.34,.94,-.26),i.add(c),[[-.08,.05,.3],[.1,-.04,-.5],[.02,.12,1.1],[-.12,-.1,.8]].forEach(([f,d,u],g)=>{let y=new S(new J(.15,.015,.21),g%2===0?a:r);y.position.set(f,.915+g*.005,d),y.rotation.y=u,i.add(y)});let h=new S(new J(.16,.018,.22),a);return h.position.set(0,.94,0),i.add(h),[[-.62,.6],[.6,-.58]].forEach(([f,d])=>{let u=new S(new he(.068,.066,.14,10),new B({color:15986660}));u.position.set(f,.97,d),i.add(u)}),[[0,-1.26],[0,1.26],[-1.26,0],[1.26,0]].forEach(([f,d])=>{let u=new S(new J(.52,.08,.52),n);u.position.set(f,.48,d),u.castShadow=!0;let g=new S(new J(.4,.44,.4),e);g.position.set(f,.22,d),i.add(u,g)}),i.userData={flyingCard:h},i}var PM,IM,LM,HM,DM,bs,Vr,Hd=ki(()=>{zr();Ad();PM=new fs({color:3551274,transparent:!0,opacity:.34}),IM=new B({color:11955284}),LM=new B({color:13616822}),HM=new B({color:3826768}),DM=new B({color:14274750});bs={admin:{label:"管理员装扮",badgeBg:"#2e9e7e",jacket:3055230,hat:15911244,hatBand:13191477,pants:2767698,ring:15906891},blue:{label:"天蓝工装",badgeBg:"#3b7bc4",jacket:3898308,hat:2708101,hatBand:16184298,pants:2437701,ring:6069990},red:{label:"砖红运动衫",badgeBg:"#c84b36",jacket:13126454,hat:16050901,hatBand:10038044,pants:2896962,ring:14904408},orange:{label:"暖橘毛衣",badgeBg:"#de7c2c",jacket:14580780,hat:16177291,hatBand:8210718,pants:3884116,ring:15900491},purple:{label:"丁香紫夹克",badgeBg:"#7a59a8",jacket:8018344,hat:15919610,hatBand:5125493,pants:2896196,ring:10452945},khaki:{label:"复古卡其",badgeBg:"#a67f4c",jacket:11898200,hat:4875083,hatBand:7030568,pants:3683632,ring:13740658},green:{label:"松绿校服",badgeBg:"#3a8a56",jacket:3836502,hat:16113018,hatBand:1989685,pants:2702151,ring:5880443}};Vr=null});function wo(i){return BM.get(i)||Nd[0]}function vs(i){return UM.get(i)||Bd[0]}function mi(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function gc(){try{let i=localStorage.getItem(Dd),e=i?JSON.parse(i):{};return e&&typeof e=="object"?e:{}}catch{return{}}}function lm(i,e){if(!i||!e)return;let t=gc();t[i]=e;try{localStorage.setItem(Dd,JSON.stringify(t))}catch{}}function FM(i){let e=gc();delete e[i];try{localStorage.setItem(Dd,JSON.stringify(e))}catch{}}function cm(i){return gc()[i]||""}function hm({showToast:i,onUgcChanged:e,onCloseMode:t,onOpenUgcMode:n,onLocateUV:s}){let o=document.getElementById("ugcPanel"),a=document.getElementById("closeUgcBtn"),r=document.querySelectorAll(".ugc-tab-btn"),l=document.getElementById("ugcHomeSec"),c=document.getElementById("ugcPropSec"),h=document.getElementById("ugcHomePickHint"),f=document.getElementById("ugcAvatarGrid"),d=document.getElementById("ugcHomeName"),u=document.getElementById("ugcHomeAddr"),g=document.getElementById("ugcHomeStory"),y=document.getElementById("btnSubmitUgcHome"),p=document.getElementById("btnCancelHomeEdit"),m=document.getElementById("ugcPropGrid"),E=document.getElementById("ugcPropAuthor"),M=document.getElementById("ugcPropNote"),x=document.getElementById("ugcPropRot"),v=document.getElementById("ugcPropPickTip"),w=document.getElementById("ugcPropEditRow"),_=document.getElementById("btnSavePropEdit"),b=document.getElementById("btnCancelPropEdit"),C=document.getElementById("ugcMyBox"),A=document.getElementById("ugcMyCount"),I=document.getElementById("ugcMyList"),H=document.getElementById("ugcDetailCard"),z=document.getElementById("closeUgcDetailBtn"),L=document.getElementById("ugcDetailAvatar"),U=document.getElementById("ugcDetailTitle"),q=document.getElementById("ugcDetailSub"),D=document.getElementById("ugcDetailBody"),K=document.getElementById("ugcDetailMeta"),N=document.getElementById("ugcDetailActions"),O=document.getElementById("btnUgcDetailEdit"),W=document.getElementById("btnUgcDetailDelete"),Z="home",se="boy",G="ugc_poplar",oe=null,ce=null,ge=null,me=null,Pe=null,We=!1,Ee=!1,Me={homes:[],props:[],roamers:[]};function Se(X="",R={}){let T={...R},V=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(V&&(T.Authorization=`Bearer ${V}`),X){let re=cm(X);re&&(T["X-Owner-Token"]=re)}return T}function ne(X){return!!(cm(X)||sessionStorage.getItem("hhht_guestbook_admin_token"))}function _e(){f&&(f.innerHTML=Nd.map(X=>`
      <button type="button" class="avatar-chip ${X.key===se?"active":""}" data-avatar="${X.key}" title="${X.label}">
        <span class="av-ico" style="background:${X.bg}">${X.emoji}</span>
        <span class="av-lbl">${X.label}</span>
      </button>
    `).join(""))}function Q(){m&&(m.innerHTML=Bd.map(X=>`
      <button type="button" class="ugc-prop-chip ${X.type===G?"active":""}" data-proptype="${X.type}" title="${X.desc}">
        <span class="up-ico">${X.icon}</span>
        <span class="up-lbl">${X.label}</span>
      </button>
    `).join(""))}function we(){if(!C||!I)return;let X=gc(),R=(Me.homes||[]).filter(j=>!j.hidden&&X[j.id]),T=(Me.props||[]).filter(j=>!j.hidden&&X[j.id]),V=R.length+T.length;if(V===0){C.style.display="none";return}C.style.display="block",A&&(A.textContent=`${V} 项`);let re=[];R.forEach(j=>{let xe=wo(j.avatar),ve=j.address?`${j.name} · ${j.address}`:j.name;re.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:${xe.bg}">${xe.emoji}</span>
            <span class="ugc-my-name" title="${mi(ve)}">${mi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${j.u},${j.v}">定位</button>
            <button type="button" class="edit" data-my-edit="home:${mi(j.id)}">修改</button>
            <button type="button" class="del" data-my-del="home:${mi(j.id)}">删除</button>
          </div>
        </div>
      `)}),T.forEach(j=>{let xe=vs(j.propType),ve=j.note?`${xe.label}（${j.note}）`:xe.label;re.push(`
        <div class="ugc-my-item">
          <div class="ugc-my-main">
            <span class="ugc-my-ico" style="background:#e8f5ee">${xe.icon}</span>
            <span class="ugc-my-name" title="${mi(ve)}">${mi(ve)}</span>
          </div>
          <div class="ugc-my-btns">
            <button type="button" data-my-loc="${j.u},${j.v}">定位</button>
            <button type="button" class="edit" data-my-edit="prop:${mi(j.id)}">修改</button>
            <button type="button" class="del" data-my-del="prop:${mi(j.id)}">删除</button>
          </div>
        </div>
      `)}),I.innerHTML=re.join("")}function Te(){ge=null,me=null,oe=null,ce=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),w&&(w.style.display="none"),Ue()}function Ve(X){Z=X,r.forEach(R=>R.classList.toggle("active",R.dataset.ugcTab===X)),l&&(l.style.display=X==="home"?"block":"none"),c&&(c.style.display=X==="prop"?"block":"none"),Ue()}function Ue(){if(h)if(ge){let X=oe&&oe.buildingName?`（${oe.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✏️ 正在修改你的家庭门牌${X}：可改头像/文字，也可双击地图换位置，改完点「保存修改」`}else if(oe){let X=oe.buildingName?`（${oe.buildingName}）`:"";h.className="ugc-pick-hint ready",h.textContent=`✅ 已选定位置${X}，填写下方信息后点「挂上我家门牌」（也可重新双击地图换位置）`}else h.className="ugc-pick-hint",h.textContent="👆 请先在 3D 大院里双击你家所在的房子或院子位置";if(v){let X=vs(G);me?v.textContent=`✏️ 正在修改「${X.icon} ${X.label}」：可换物件样式/改角度/改备注，双击 3D 地面可挪到新位置，改完点下方「保存物件修改」`:v.textContent=`👆 当前已选「${X.icon} ${X.label}」，双击 3D 大院里的任意地面即可种下/摆放！`}}async function je(X=!0){try{let R=await fetch("/api/ugc",{headers:Se(),cache:"no-store"}),T=await R.json();if(!R.ok||!T.ok)throw new Error(T.error||"加载失败");return Me={homes:Array.isArray(T.homes)?T.homes:[],props:Array.isArray(T.props)?T.props:[],roamers:Array.isArray(T.roamers)?T.roamers:[]},we(),e&&e(Me),Me}catch(R){return!X&&i&&i(`加载玩家标注失败：${R.message}`),Me}}function Xe(X){X&&(ue(),n&&!We&&n(),me=null,w&&(w.style.display="none"),ge=X.id,se=X.avatar||"boy",oe={u:X.u,v:X.v,y:X.y||4.2,buildingName:X.buildingName||""},d&&(d.value=X.name||""),u&&(u.value=X.address||""),g&&(g.value=X.story||""),y&&(y.textContent="💾 保存我家修改"),p&&(p.style.display="inline-flex"),_e(),Ve("home"),d&&d.focus())}function ct(X){X&&(ue(),n&&!We&&n(),ge=null,y&&(y.textContent="📍 挂上我家门牌（全院可见）"),p&&(p.style.display="none"),me=X.id,G=X.propType||"ugc_poplar",ce={u:X.u,v:X.v},E&&(E.value=X.author||""),M&&(M.value=X.note||""),x&&(x.value=String(Math.round((X.rot||0)*180/Math.PI))),w&&(w.style.display="flex"),Q(),Ve("prop"))}async function Y(){if(Ee)return;if(!oe){i("请先在 3D 大院画面里点一下你家所在的位置");return}let X=d.value.trim(),R=u.value.trim(),T=g.value.trim();if(!X){i("请填写你的称呼或家庭名称"),d.focus();return}Ee=!0,y.disabled=!0,y.textContent=ge?"保存中…":"提交中…";try{let V={name:X,address:R,story:T,avatar:se,u:oe.u,v:oe.v,y:oe.y,buildingName:oe.buildingName||""};if(ge){let re=await fetch(`/api/ugc/home/${encodeURIComponent(ge)}`,{method:"PUT",headers:Se(ge,{"Content-Type":"application/json"}),body:JSON.stringify(V)}),j=await re.json();if(!re.ok||!j.ok)throw new Error(j.error||"修改失败");let xe=Me.homes.findIndex(ve=>ve.id===ge);xe>=0&&(Me.homes[xe]=j.item),d.value="",u.value="",g.value="",Te(),we(),e&&e(Me),i(`✅ 已更新「${j.item.name}」的家庭门牌！`)}else{let re=await fetch("/api/ugc/home",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(V)}),j=await re.json();if(!re.ok||!j.ok)throw new Error(j.error||"保存失败");j.editToken&&lm(j.item.id,j.editToken),Me.homes.unshift(j.item),oe=null,d.value="",u.value="",g.value="",Ue(),we(),e&&e(Me),i(`🏡 已挂上「${j.item.name}」门牌！你可随时点击门牌自行修改或删除`)}}catch(V){i(`操作失败：${V.message}`)}finally{Ee=!1,y.disabled=!1,y.textContent=ge?"💾 保存我家修改":"📍 挂上我家门牌（全院可见）"}}async function xt(){if(Ee||!me)return;let X=vs(G),R=E?E.value.trim():"",T=M?M.value.trim():"",V=(Number(x?x.value:0)||0)*Math.PI/180;Ee=!0,_&&(_.disabled=!0,_.textContent="保存中…");try{let re={propType:G,author:R||"热心老街坊",note:T,rot:V};ce&&(re.u=ce.u,re.v=ce.v);let j=await fetch(`/api/ugc/prop/${encodeURIComponent(me)}`,{method:"PUT",headers:Se(me,{"Content-Type":"application/json"}),body:JSON.stringify(re)}),xe=await j.json();if(!j.ok||!xe.ok)throw new Error(xe.error||"修改失败");let ve=Me.props.findIndex(de=>de.id===me);ve>=0&&(Me.props[ve]=xe.item),Te(),we(),e&&e(Me),i(`✅ 已更新「${X.icon} ${X.label}」！`)}catch(re){i(`修改失败：${re.message}`)}finally{Ee=!1,_&&(_.disabled=!1,_.textContent="💾 保存物件修改")}}async function Ze(X,R){if(Ee)return!1;let T=vs(G),V=E?E.value.trim():"",re=M?M.value.trim():"",j=(Number(x?x.value:0)||0)*Math.PI/180;Ee=!0;try{let xe=await fetch("/api/ugc/prop",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({propType:G,author:V||"热心老街坊",note:re,u:X,v:R,rot:j})}),ve=await xe.json();if(!xe.ok||!ve.ok)throw new Error(ve.error||"摆放失败");return ve.editToken&&lm(ve.item.id,ve.editToken),Me.props.unshift(ve.item),we(),e&&e(Me),i(`已添置「${T.icon} ${T.label}」！点击物件或下方列表可随时修改/删除`),!0}catch(xe){return i(`添置失败：${xe.message}`),!1}finally{Ee=!1}}async function yt(X,R){if(window.confirm("确认删除你添加的这一项吗？"))try{let T=await fetch(`/api/ugc/${X}/${encodeURIComponent(R)}`,{method:"DELETE",headers:Se(R)}),V=await T.json();if(!T.ok||!V.ok)throw new Error(V.error||"删除失败");FM(R),X==="home"?(Me.homes=Me.homes.filter(re=>re.id!==R),ge===R&&Te()):(Me.props=Me.props.filter(re=>re.id!==R),me===R&&Te()),Pe&&Pe.item&&Pe.item.id===R&&ue(),we(),e&&e(Me),i("已删除你添加的内容")}catch(T){i(`删除失败：${T.message}`)}}function Ae(X){if(!H||!X)return;Pe={kind:"home",item:X};let R=wo(X.avatar);L.textContent=R.emoji,L.style.background=R.bg,U.textContent=X.name,q.textContent=[X.address,X.buildingName].filter(Boolean).join(" · ")||"老厂大院住户",D.innerHTML=X.story?mi(X.story).replace(/\r?\n/g,"<br>"):'<span style="color:#8a8072;">这位老街坊在这里留下了家的印记。</span>',K.textContent=X.updatedAt?`标注于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`标注于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ne(X.id)?"flex":"none"),H.classList.add("open")}function ee(X){if(!H||!X)return;Pe={kind:"prop",item:X};let R=vs(X.propType);L.textContent=R.icon,L.style.background="#e8f5ee",U.textContent=R.label,q.textContent=`由「${X.author||"热心老街坊"}」添置`,D.innerHTML=X.note?mi(X.note).replace(/\r?\n/g,"<br>"):`<span style="color:#8a8072;">${R.desc}，让老厂大院更有烟火气。</span>`,K.textContent=X.updatedAt?`添置于 ${X.createdAt||""} · 更新于 ${X.updatedAt}`:`添置于 ${X.createdAt||"老厂记忆"}`,N&&(N.style.display=ne(X.id)?"flex":"none"),H.classList.add("open")}function ue(){Pe=null,H&&H.classList.remove("open")}return r.forEach(X=>{X.onclick=()=>Ve(X.dataset.ugcTab)}),f&&f.addEventListener("click",X=>{let R=X.target.closest("[data-avatar]");R&&(se=R.getAttribute("data-avatar"),_e())}),m&&m.addEventListener("click",X=>{let R=X.target.closest("[data-proptype]");R&&(G=R.getAttribute("data-proptype"),Q(),Ue())}),y&&(y.onclick=Y),p&&(p.onclick=()=>{d.value="",u.value="",g.value="",Te()}),_&&(_.onclick=xt),b&&(b.onclick=()=>Te()),a&&(a.onclick=()=>{t&&t()}),z&&(z.onclick=ue),O&&(O.onclick=()=>{Pe&&(Pe.kind==="home"?Xe(Pe.item):ct(Pe.item))}),W&&(W.onclick=()=>{Pe&&yt(Pe.kind,Pe.item.id)}),I&&I.addEventListener("click",X=>{let R=X.target.closest("[data-my-loc]");if(R&&s){let[re,j]=R.getAttribute("data-my-loc").split(",").map(Number);s(re,j);return}let T=X.target.closest("[data-my-edit]");if(T){let[re,j]=T.getAttribute("data-my-edit").split(":"),ve=(re==="home"?Me.homes:Me.props).find(de=>de.id===j);ve&&(re==="home"?Xe(ve):ct(ve));return}let V=X.target.closest("[data-my-del]");if(V){let[re,j]=V.getAttribute("data-my-del").split(":");yt(re,j)}}),_e(),Q(),Ve("home"),{show(X){We=!!X,o&&o.classList.toggle("open",We),We?we():Te(),Ue()},isOpen:()=>We,getActiveTab:()=>Z,getState:()=>Me,reload:je,openHomeDetail:Ae,openPropDetail:ee,closeDetail:ue,handleMapPick({u:X,v:R,y:T,buildingName:V}){return We?Z==="home"?(oe={u:X,v:R,y:T||4.2,buildingName:V||""},Ue(),i(ge?"已更新门牌新位置，点击「保存我家修改」生效":V?`已选中「${V}」，请填写称呼和故事挂牌`:"已选中大院位置，请填写称呼和故事挂牌"),d&&d.focus(),!0):Z==="prop"?me?(ce={u:X,v:R},i("已选定小物件新位置，点击「保存物件修改」立即挪过去"),!0):(Ze(X,R),!0):!1:!1}}}var Dd,Nd,Bd,BM,UM,Ud=ki(()=>{Dd="hhht_my_ugc_tokens_v1",Nd=[{key:"boy",emoji:"👦",label:"红领巾少年",bg:"#fce8c8"},{key:"girl",emoji:"👧",label:"麻花辫姑娘",bg:"#fde2e4"},{key:"worker",emoji:"👷",label:"老厂师傅",bg:"#dcecf7"},{key:"woman",emoji:"👩",label:"大院大姐",bg:"#f8e1f0"},{key:"grandpa",emoji:"👴",label:"退休爷爷",bg:"#e6eadf"},{key:"grandma",emoji:"👵",label:"慈祥奶奶",bg:"#f3e5d8"},{key:"cyclist",emoji:"🚲",label:"二八青年",bg:"#ddf1ea"},{key:"ball",emoji:"🏀",label:"球场少年",bg:"#ffebd6"},{key:"youth",emoji:"🎸",label:"文艺青年",bg:"#e8e2f8"},{key:"cat",emoji:"🐱",label:"院里大橘",bg:"#fff0cc"}],Bd=[{type:"ugc_poplar",icon:"🌳",label:"白杨树",desc:"北方大院高大白杨"},{type:"ugc_lawn",icon:"🌿",label:"绿草坪",desc:"镶边小草坪与灌木"},{type:"ugc_trashbin",icon:"🗑️",label:"垃圾桶",desc:"复古双格果皮箱"},{type:"ugc_bench",icon:"🪑",label:"院子长椅",desc:"红木条铸铁长椅"},{type:"ugc_flowerbed",icon:"🌺",label:"小花坛",desc:"红砖彩花小花池"},{type:"ugc_stonetable",icon:"🪨",label:"石桌石凳",desc:"夏夜乘凉下棋石桌"},{type:"ugc_lamp",icon:"💡",label:"老式路灯",desc:"傍晚自动亮暖光"},{type:"ugc_bike",icon:"🚲",label:"二八大杠",desc:"停放在院门口"}],BM=new Map(Nd.map(i=>[i.key,i])),UM=new Map(Bd.map(i=>[i.type,i]))});function wt(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function yc(i){return wt(i).replace(/\r?\n/g,"<br>")}function dm({showToast:i,onAdminDataChanged:e,onLocateUV:t,getBuildingPins:n,onDeleteBuildingPin:s,onRestoreBuildingPin:o,onRenameBuildingPin:a,onAdminAuthChanged:r}){let l=document.getElementById("btnOpenGuestbook"),c=document.getElementById("btnOpenAdminDesk"),h=document.getElementById("gbCountBadge"),f=document.getElementById("guestbookOverlay"),d=document.getElementById("closeGuestbookBtn"),u=document.getElementById("btnToggleAdminLogin"),g=document.getElementById("gbAdminBadgeWrap"),y=document.getElementById("btnAdminLogout"),p=document.getElementById("gbAdminLoginBar"),m=document.getElementById("gbAdminPwd"),E=document.getElementById("btnAdminLoginSubmit"),M=document.getElementById("btnAdminLoginCancel"),x=document.getElementById("gbAdminTabs"),v=document.querySelectorAll(".gb-admin-tab"),w=document.getElementById("gbMessagesView"),_=document.getElementById("gbAdminHomesView"),b=document.getElementById("gbAdminPropsView"),C=document.getElementById("gbAdminRoamersView"),A=document.getElementById("gbAdminPinsView"),I=document.getElementById("gbAdminHomesList"),H=document.getElementById("gbAdminPropsList"),z=document.getElementById("gbAdminRoamersList"),L=document.getElementById("gbAdminPinsList"),U=document.getElementById("gbAdminPinSearch"),q=document.getElementById("gbForm"),D=document.getElementById("gbName"),K=document.getElementById("gbContent"),N=document.getElementById("gbSubmitBtn"),O=document.getElementById("gbList"),W=document.getElementById("gbListCount"),Z=sessionStorage.getItem(xc)||"",se=!1,G="messages",oe=null,ce=[],ge={homes:[],props:[],roamers:[]},me=null,Pe=!1;function We(ee={}){let ue={...ee};return Z&&(ue.Authorization=`Bearer ${Z}`),ue}function Ee(ee){G=ee,v.forEach(ue=>ue.classList.toggle("active",ue.dataset.adminTab===ee)),w&&(w.style.display=ee==="messages"?"flex":"none"),_&&(_.style.display=ee==="homes"?"flex":"none"),A&&(A.style.display=ee==="pins"?"flex":"none"),b&&(b.style.display=ee==="props"?"flex":"none"),C&&(C.style.display=ee==="roamers"?"flex":"none"),ee==="pins"&&Q()}function Me(){u&&(u.style.display=se?"none":"inline-flex"),g&&(g.style.display=se?"inline-flex":"none"),se&&p&&(p.style.display="none"),x&&(x.style.display=se?"flex":"none"),c&&(c.classList.toggle("is-admin",se),c.innerHTML=se?"🛡️<span>管理</span>":"🔑<span>管理</span>",c.title=se?"已登录管理员：点击管理全院标签与内容":"管理员登录：删除或修改标签、物件与留言"),se||Ee("messages"),r&&r(se)}function Se(){let ee=ce.filter(j=>!j.hidden).length;if(h&&(h.textContent=ee>99?"99+":String(ee),h.style.display=ee>0?"inline-flex":"none"),W){let j=ce.filter(xe=>xe.hidden).length;W.textContent=se&&j>0?`共 ${ce.length} 条（含 ${j} 条已屏蔽）`:`共 ${ce.length} 条留言`}let ue=document.querySelector('[data-admin-tab="messages"]'),X=document.querySelector('[data-admin-tab="homes"]'),R=document.querySelector('[data-admin-tab="pins"]'),T=document.querySelector('[data-admin-tab="props"]'),V=document.querySelector('[data-admin-tab="roamers"]'),re=n?n().filter(j=>j.visible).length:0;ue&&(ue.textContent=`💬 留言 (${ce.length})`),X&&(X.textContent=`🏡 家庭标签 (${ge.homes.length})`),R&&(R.textContent=`🏷️ 建筑标签 (${re})`),T&&(T.textContent=`🌱 玩家物件 (${ge.props.length})`),V&&(V.textContent=`🚶 溜达小人 (${ge.roamers.length})`)}function ne(){if(Se(),!!O){if(ce.length===0){O.innerHTML='<div class="gb-empty">还没有留言，写几句对老厂大院的回忆吧！</div>';return}O.innerHTML=ce.map(ee=>{let ue=se&&ee.hidden?'<span class="gb-hidden-pill">已屏蔽（游客不可见）</span>':"",X=se?`
          <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-hide-msg="${wt(ee.id)}">
            ${ee.hidden?"恢复显示":"屏蔽"}
          </button>
          <button type="button" class="gb-del-btn" data-del-id="${wt(ee.id)}">删除</button>
        `:"",R="";ee.adminReply?R=`
          <div class="gb-reply-box">
            <div class="gb-reply-head">
              <span class="gb-reply-badge">🏛️ 管理员回复</span>
              <span class="gb-time">${wt(ee.repliedAt||"")}</span>
            </div>
            <div class="gb-reply-body">${yc(ee.adminReply)}</div>
          </div>
        `:se||(R='<div class="gb-wait-tip">⏳ 等待管理员回复（游客之间不可互评）</div>');let T="";return se&&(me===ee.id?T=`
            <div class="gb-admin-reply-form">
              <textarea class="gb-reply-textarea" data-reply-input="${wt(ee.id)}" rows="2" maxlength="500" placeholder="输入管理员回复…">${wt(ee.adminReply||"")}</textarea>
              <div class="gb-admin-reply-btns">
                <button type="button" class="gb-reply-save-btn" data-reply-save="${wt(ee.id)}">✅ 发布回复</button>
                <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
              </div>
            </div>
          `:T=`
            <div class="gb-admin-actions">
              <button type="button" class="gb-open-reply-btn" data-open-reply="${wt(ee.id)}">
                ${ee.adminReply?"✏️ 修改回复":"✍️ 管理员回复"}
              </button>
            </div>
          `),`
        <article class="gb-item ${ee.hidden?"is-hidden":""}" data-id="${wt(ee.id)}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar">${wt((ee.name||"客").slice(0,1))}</span>
              <strong class="gb-author-name">${wt(ee.name)}</strong>
              ${ue}
            </div>
            <div class="gb-item-meta">
              <span class="gb-time">${wt(ee.createdAt||"")}</span>
              ${X}
            </div>
          </div>
          <div class="gb-item-content">${yc(ee.content)}</div>
          ${R}
          ${T}
        </article>
      `}).join("")}}function _e(){Se(),I&&(ge.homes.length?I.innerHTML=ge.homes.map(ee=>{let ue=wo(ee.avatar),X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ue.bg}">${ue.emoji}</span>
                  <strong class="gb-author-name">${wt(ee.name)}</strong>
                  ${ee.address?`<span class="gb-contact-chip">${wt(ee.address)}</span>`:""}
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${wt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${ee.u}" data-locate-v="${ee.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="home:${wt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="home:${wt(ee.id)}">删除</button>
                </div>
              </div>
              <div class="gb-item-content">${ee.story?yc(ee.story):'<span style="color:#8a8072;">（未填文字故事）</span>'}</div>
            </article>
          `}).join(""):I.innerHTML='<div class="gb-empty">还没有老街坊标注「我家」。</div>'),H&&(ge.props.length?H.innerHTML=ge.props.map(ee=>{let ue=vs(ee.propType),X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:#e8f5ee">${ue.icon}</span>
                  <strong class="gb-author-name">${ue.label}</strong>
                  <span class="gb-contact-chip">by ${wt(ee.author||"热心老街坊")}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${wt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-loc-btn" data-locate-u="${ee.u}" data-locate-v="${ee.v}">定位</button>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="prop:${wt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="prop:${wt(ee.id)}">删除</button>
                </div>
              </div>
              ${ee.note?`<div class="gb-item-content">${yc(ee.note)}</div>`:""}
            </article>
          `}).join(""):H.innerHTML='<div class="gb-empty">还没有老街坊添置小物件。</div>'),z&&(ge.roamers.length?z.innerHTML=ge.roamers.map(ee=>{let ue=bs[ee.style]||bs.blue,X=ee.hidden?'<span class="gb-hidden-pill">已屏蔽</span>':"";return`
            <article class="gb-item ${ee.hidden?"is-hidden":""}">
              <div class="gb-item-head">
                <div class="gb-author-row">
                  <span class="gb-author-avatar" style="background:${ue.badgeBg};color:#fff;">🚶</span>
                  <strong class="gb-author-name">${wt(ee.name)}</strong>
                  <span class="gb-contact-chip">${wt(ue.label)}</span>
                  ${X}
                </div>
                <div class="gb-item-meta">
                  <span class="gb-time">${wt(ee.createdAt||"")}</span>
                  <button type="button" class="gb-hide-btn ${ee.hidden?"is-restore":""}" data-ugc-hide="roamer:${wt(ee.id)}">${ee.hidden?"恢复":"屏蔽"}</button>
                  <button type="button" class="gb-del-btn" data-ugc-del="roamer:${wt(ee.id)}">删除</button>
                </div>
              </div>
            </article>
          `}).join(""):z.innerHTML='<div class="gb-empty">目前仅有常驻「小强」在院里溜达，还没有其他老街坊派出小人。</div>'),Q()}function Q(){if(!L||!n)return;let ee=(U?U.value:"").trim().toLowerCase(),ue=n(),X=ee?ue.filter(R=>(R.label||"").toLowerCase().includes(ee)||(R.name||"").toLowerCase().includes(ee)||(R.zone||"").toLowerCase().includes(ee)):ue;if(!X.length){L.innerHTML=`<div class="gb-empty">${ee?"没有匹配的建筑标签。":"当前大院没有带气泡标签的建筑。"}</div>`;return}L.innerHTML=X.map(R=>{let T=R.visible?"":'<span class="gb-hidden-pill">已删除/隐藏</span>';return`
        <article class="gb-item ${R.visible?"":"is-hidden"}">
          <div class="gb-item-head">
            <div class="gb-author-row">
              <span class="gb-author-avatar" style="background:${R.visible?"#fdebe7":"#e6dfd1"};color:#b53f2c;">🏷️</span>
              <strong class="gb-author-name">${wt(R.label||R.name)}</strong>
              ${R.zone?`<span class="gb-contact-chip">${wt(R.zone)}</span>`:""}
              ${T}
            </div>
            <div class="gb-item-meta">
              <button type="button" class="gb-loc-btn" data-locate-u="${R.u}" data-locate-v="${R.v}">定位</button>
              <button type="button" class="gb-hide-btn" data-pin-rename="${wt(R.id)}" data-pin-cur="${wt(R.label||R.name)}">改名</button>
              ${R.visible?`<button type="button" class="gb-del-btn" data-pin-del="${wt(R.id)}">删除标签</button>`:`<button type="button" class="gb-hide-btn is-restore" data-pin-restore="${wt(R.id)}">恢复显示</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function we(ee=!1){try{let[ue,X]=await Promise.all([fetch("/api/guestbook",{headers:We(),cache:"no-store"}),fetch("/api/ugc",{headers:We(),cache:"no-store"})]),R=await ue.json();if(!ue.ok||!R.ok)throw new Error(R.error||"加载失败");if(se=!!R.isAdmin,!se&&Z&&(Z="",sessionStorage.removeItem(xc)),ce=Array.isArray(R.messages)?R.messages:[],X.ok){let T=await X.json();T&&T.ok&&(ge={homes:Array.isArray(T.homes)?T.homes:[],props:Array.isArray(T.props)?T.props:[],roamers:Array.isArray(T.roamers)?T.roamers:[]})}Me(),ne(),se&&_e()}catch(ue){!ee&&i&&i(`留言板加载失败：${ue.message}`)}}async function Te(ee){if(ee.preventDefault(),Pe)return;let ue=D.value.trim(),X=K.value.trim();if(!ue){i("请填写你的名字或称呼"),D.focus();return}if(X.length<2){i("请至少写 2 个字"),K.focus();return}Pe=!0,N.disabled=!0,N.textContent="提交中…";try{let R=await fetch("/api/guestbook",{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({name:ue,content:X})}),T=await R.json();if(!R.ok||!T.ok)throw new Error(T.error||"提交失败");ce.unshift(T.message),D.value="",K.value="",ne(),i("留言成功！管理员看到后会为您回复")}catch(R){i(`提交失败：${R.message}`)}finally{Pe=!1,N.disabled=!1,N.textContent="📮 发留言"}}async function Ve(){let ee=m.value.trim();if(!ee){i("请输入管理员口令"),m.focus();return}E.disabled=!0;try{let ue=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:ee})}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"口令错误");Z=X.token,sessionStorage.setItem(xc,Z),m.value="",await we(!0),e&&e(),oe?(Ee(oe),oe=null):Ee("homes"),i("管理员登录成功！已进入全院标签与内容管理界面")}catch(ue){i(ue.message||"口令验证失败"),m.select()}finally{E.disabled=!1}}async function Ue(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:We()})}catch{}Z="",se=!1,me=null,sessionStorage.removeItem(xc),await we(!0),e&&e(),i("已退出管理员模式")}async function je(ee,ue){let X=String(ue||"").trim();if(!X){i("请输入回复内容");return}try{let R=await fetch(`/api/guestbook/${encodeURIComponent(ee)}/reply`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({reply:X})}),T=await R.json();if(!R.ok||!T.ok)throw new Error(T.error||"回复失败");let V=ce.findIndex(re=>re.id===ee);V>=0&&(ce[V]=T.message),me=null,ne(),i("管理员回复已发布")}catch(R){i(`回复失败：${R.message}`)}}async function Xe(ee){try{let ue=await fetch(`/api/guestbook/${encodeURIComponent(ee)}/hide`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({})}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"操作失败");let R=ce.findIndex(T=>T.id===ee);R>=0&&(ce[R]=X.message),ne(),i(X.message.hidden?"已屏蔽该留言（游客不可见，后台保留可恢复）":"已恢复显示该留言")}catch(ue){i(`操作失败：${ue.message}`)}}async function ct(ee){if(window.confirm("确认彻底删除这条留言吗？"))try{let ue=await fetch(`/api/guestbook/${encodeURIComponent(ee)}`,{method:"DELETE",headers:We()}),X=await ue.json();if(!ue.ok||!X.ok)throw new Error(X.error||"删除失败");ce=ce.filter(R=>R.id!==ee),ne(),i("已彻底删除该留言")}catch(ue){i(`删除失败：${ue.message}`)}}async function Y(ee,ue){try{let X=await fetch(`/api/ugc/${ee}/${encodeURIComponent(ue)}/hide`,{method:"POST",headers:We({"Content-Type":"application/json"}),body:JSON.stringify({})}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"操作失败");let T=ee==="home"?ge.homes:ee==="prop"?ge.props:ge.roamers,V=T.findIndex(re=>re.id===ue);V>=0&&(T[V]=R.item),_e(),e&&e(),i(R.item.hidden?"已屏蔽该项（前台已隐藏，随时可恢复）":"已恢复前台显示")}catch(X){i(`操作失败：${X.message}`)}}async function xt(ee,ue){if(window.confirm("确认彻底删除这条记录吗？删除后无法恢复。"))try{let X=await fetch(`/api/ugc/${ee}/${encodeURIComponent(ue)}`,{method:"DELETE",headers:We()}),R=await X.json();if(!X.ok||!R.ok)throw new Error(R.error||"删除失败");ee==="home"?ge.homes=ge.homes.filter(T=>T.id!==ue):ee==="prop"?ge.props=ge.props.filter(T=>T.id!==ue):ge.roamers=ge.roamers.filter(T=>T.id!==ue),_e(),e&&e(),i("已彻底删除")}catch(X){i(`删除失败：${X.message}`)}}function Ze(ee=null){f&&(f.classList.add("open"),we(!1).then(()=>{se&&ee&&Ee(ee)}))}function yt(ee="homes"){f&&(f.classList.add("open"),oe=ee,we(!1).then(()=>{se?(Ee(ee),oe=null):p&&(p.style.display="flex",m&&m.focus())}))}function Ae(){f&&(f.classList.remove("open"),me=null,oe=null,p&&(p.style.display="none"))}return l&&(l.onclick=()=>Ze("messages")),c&&(c.onclick=()=>yt("homes")),U&&U.addEventListener("input",Q),d&&(d.onclick=Ae),f&&f.addEventListener("click",ee=>{ee.target===f&&Ae()}),window.addEventListener("keydown",ee=>{ee.key==="Escape"&&f&&f.classList.contains("open")&&Ae()}),q&&q.addEventListener("submit",Te),v.forEach(ee=>{ee.onclick=()=>Ee(ee.dataset.adminTab)}),u&&p&&(u.onclick=()=>{let ee=p.style.display==="flex";p.style.display=ee?"none":"flex",!ee&&m&&m.focus()}),M&&p&&(M.onclick=()=>{p.style.display="none"}),E&&(E.onclick=Ve),m&&m.addEventListener("keydown",ee=>{ee.key==="Enter"&&(ee.preventDefault(),Ve())}),y&&(y.onclick=Ue),O&&O.addEventListener("click",ee=>{let ue=ee.target.closest("[data-open-reply]");if(ue&&se){me=ue.getAttribute("data-open-reply"),ne();let V=O.querySelector(`[data-reply-input="${CSS.escape(me)}"]`);V&&V.focus();return}if(ee.target.closest("[data-reply-cancel]")){me=null,ne();return}let X=ee.target.closest("[data-reply-save]");if(X&&se){let V=X.getAttribute("data-reply-save"),re=O.querySelector(`[data-reply-input="${CSS.escape(V)}"]`);je(V,re?re.value:"");return}let R=ee.target.closest("[data-hide-msg]");if(R&&se){Xe(R.getAttribute("data-hide-msg"));return}let T=ee.target.closest("[data-del-id]");T&&se&&ct(T.getAttribute("data-del-id"))}),[I,H,z,L].forEach(ee=>{ee&&ee.addEventListener("click",async ue=>{let X=ue.target.closest("[data-locate-u]");if(X&&t){let xe=Number(X.getAttribute("data-locate-u")),ve=Number(X.getAttribute("data-locate-v"));Ae(),t(xe,ve);return}let R=ue.target.closest("[data-pin-del]");if(R&&se&&s){let xe=R.getAttribute("data-pin-del");if(!window.confirm("确认删除地图上的这个建筑气泡标签吗？（同步全院生效，随时可在后台恢复）"))return;await s(xe)&&(Se(),Q());return}let T=ue.target.closest("[data-pin-restore]");if(T&&se&&o){let xe=T.getAttribute("data-pin-restore");await o(xe)&&(Se(),Q());return}let V=ue.target.closest("[data-pin-rename]");if(V&&se&&a){let xe=V.getAttribute("data-pin-rename"),ve=V.getAttribute("data-pin-cur")||"",de=window.prompt("请输入新的建筑标签名称（1~20字）：",ve);if(de===null)return;let fe=de.trim();if(!fe||fe.length>20){i("标签名称需为 1~20 字");return}await a(xe,fe)&&(Se(),Q());return}let re=ue.target.closest("[data-ugc-hide]");if(re&&se){let[xe,ve]=re.getAttribute("data-ugc-hide").split(":");Y(xe,ve);return}let j=ue.target.closest("[data-ugc-del]");if(j&&se){let[xe,ve]=j.getAttribute("data-ugc-del").split(":");xt(xe,ve)}})}),we(!0),{open:Ze,openAdminDesk:yt,close:Ae,reload:()=>we(!0),refreshPins:Q}}var xc,um=ki(()=>{Ud();Hd();xc="hhht_guestbook_admin_token"});function OM(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let o=0;o<2;o++){let a=s.getChannelData(o),r=0,l=0,c=0,h=0,f=0,d=0,u=0;for(let y=0;y<n;y++){let p=Math.random()*2-1;r=.99886*r+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,f=.55*f+p*.5329522,d=-.7616*d-p*.016898,a[y]=(r+l+c+h+f+d+u+p*.5362)*.06,u=p*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let p=y/g;a[y]=a[y]*p+a[n-g+y]*(1-p)}}return s}function fm({showToast:i}){let e=new Audio;e.preload="none",e.setAttribute("playsinline",""),e.setAttribute("webkit-playsinline","");let t=null,n=null,s=null,o=!1,a=[],r=null,l=null,c=null,h=null,f=null,d=!1,u=!1,g=!1,y=0,p=-1,m=!0,E=!0,M=.5,x=.38,v="summer",w=document.getElementById("btnAudioToggle"),_=document.getElementById("audioFabLabel"),b=document.getElementById("audioPanel"),C=document.getElementById("closeAudioPanelBtn"),A=document.getElementById("btnAudioPlayPause"),I=document.getElementById("btnAudioPrev"),H=document.getElementById("btnAudioNext"),z=document.getElementById("audioTrackTitle"),L=document.getElementById("audioTrackSub"),U=document.getElementById("chkAudioMusic"),q=document.getElementById("chkAudioLeaves"),D=document.getElementById("rngAudioMusic"),K=document.getElementById("rngAudioLeaves");function N(){if(t)return t;let Ee=window.AudioContext||window.webkitAudioContext;return Ee?(t=new Ee,n=t.createGain(),n.gain.value=E?x:0,n.connect(t.destination),s=OM(t,7),t):null}function O(){if(!E)return;let Ee=N();if(!Ee||(Ee.state==="suspended"&&Ee.resume().catch(()=>{}),o))return;o=!0,a=[],l=Ee.createGain(),l.gain.value=.36,f=Ee.createStereoPanner?Ee.createStereoPanner():null,f?(l.connect(f),f.connect(n)):l.connect(n);let Me=Ee.createBufferSource();Me.buffer=s,Me.loop=!0,c=Ee.createBiquadFilter(),c.type="bandpass",c.frequency.value=2850,c.Q.value=1.15;let Se=Ee.createGain();Se.gain.value=.65,Me.connect(c),c.connect(Se),Se.connect(l);let ne=Ee.createBufferSource();ne.buffer=s,ne.loop=!0,h=Ee.createBiquadFilter(),h.type="bandpass",h.frequency.value=820,h.Q.value=.85;let _e=Ee.createGain();_e.gain.value=.42,ne.connect(h),h.connect(_e),_e.connect(l),Me.start(0,.2),ne.start(0,2.4),a.push(Me,ne);let Q=()=>{if(!o||!t)return;let we=t.currentTime,Te=.48+.24*Math.sin(we*.41)+.16*Math.sin(we*.19+1.4)+.1*Math.sin(we*.93+.7),Ve=Math.max(.16,Math.min(1,Te)),Ue=2650,je=760,Xe=1;v==="autumn"?(Ue=3100,je=880,Xe=1.12):v==="winter"?(Ue=1650,je=520,Xe=.78):v==="dusk"&&(Ue=2350,je=680,Xe=.94),l&&l.gain.setTargetAtTime(Ve*.56*Xe,we,.18),c&&c.frequency.setTargetAtTime(Ue+Ve*900,we,.2),h&&h.frequency.setTargetAtTime(je+Ve*300,we,.25),f&&f.pan.setTargetAtTime(Math.sin(we*.23)*.42,we,.3),r=requestAnimationFrame(Q)};r=requestAnimationFrame(Q)}function W(){o=!1,r&&(cancelAnimationFrame(r),r=null),a.forEach(Ee=>{try{Ee.stop()}catch{}}),a=[]}function Z(){e.volume=m?Math.max(0,Math.min(1,M)):0,t&&n&&n.gain.setTargetAtTime(E?x:1e-4,t.currentTime,.12)}function se(){let Ee=Yr[y];w&&(w.classList.toggle("playing",d),w.title=d?`正在播放：${Ee.title}`:"怀旧口琴音乐盒（6首自动循环 · 音量50%）"),_&&(_.textContent=d?"演奏":"音乐"),A&&(A.textContent=d?"⏸ 暂停":"▶ 播放"),z&&(z.textContent=Ee.title),L&&(L.textContent=Ee.subtitle)}function G(Ee=!0){let Me=Yr[y];if(p!==y||!e.src)e.src=Me.src,p=y;else if(Ee)try{e.currentTime=0}catch{}Z(),se()}function oe(){g&&(g=!1,window.removeEventListener("pointerdown",ce,!0),window.removeEventListener("touchstart",ce,!0),window.removeEventListener("keydown",ce,!0))}function ce(){oe(),!(u||d)&&me(!0)}function ge(){g||u||(g=!0,window.addEventListener("pointerdown",ce,!0),window.addEventListener("touchstart",ce,!0),window.addEventListener("keydown",ce,!0))}async function me(Ee=!1){u=!1,G(!1),Z();try{return await e.play(),d=!0,oe(),E&&O(),se(),!0}catch{return d=!1,se(),Ee?ge():i&&i("请点击「▶ 播放」开启口琴音乐"),!1}}function Pe(Ee=!0){Ee&&(u=!0,oe()),d=!1;try{e.pause()}catch{}W(),se()}function We(Ee,Me=!1){y=(y+Ee+Yr.length)%Yr.length,G(!0),d||!u?me(Me):se(),!Me&&i&&i(`🎵 已切换：${Yr[y].title}`)}return e.addEventListener("ended",()=>{u||We(1,!0)}),e.addEventListener("error",()=>{!d||u||setTimeout(()=>{u||We(1,!0)},800)}),w&&b&&(w.onclick=Ee=>{Ee.stopPropagation();let Me=!b.classList.contains("open");b.classList.toggle("open",Me),!d&&Me&&me(!1)}),C&&b&&(C.onclick=()=>b.classList.remove("open")),A&&(A.onclick=()=>{d?Pe(!0):me(!1)}),I&&(I.onclick=()=>We(-1)),H&&(H.onclick=()=>We(1)),U&&(U.onchange=()=>{m=U.checked,Z()}),q&&(q.onchange=()=>{E=q.checked,E&&d?O():W(),Z()}),D&&(D.value=String(Math.round(M*100)),D.oninput=()=>{M=Math.max(0,Math.min(1,Number(D.value)/100)),Z()}),K&&(K.value=String(Math.round(x*100)),K.oninput=()=>{x=Math.max(0,Math.min(1,Number(K.value)/100)),Z()}),document.addEventListener("pointerdown",Ee=>{!b||!b.classList.contains("open")||b.contains(Ee.target)||w&&w.contains(Ee.target)||b.classList.remove("open")}),document.addEventListener("WeixinJSBridgeReady",()=>{!u&&!d&&me(!0)},!1),se(),{startAutoPlay:()=>{!u&&!d&&me(!0)},setSeason:Ee=>{v=Ee||"summer"},isPlaying:()=>d,play:()=>me(!1),pause:()=>Pe(!0)}}var Yr,pm=ki(()=>{Yr=[{id:"houlai",title:"后来 · 口琴演奏",subtitle:"吹口琴的小园园 · 怀旧口琴独奏 (1/6)",src:"./assets/music/01_houlai.mp3"},{id:"canon",title:"卡农 Canon · 口琴演奏",subtitle:"经典治愈旋律 · 吹口琴的小园园 (2/6)",src:"./assets/music/02_canon.mp3"},{id:"xiayu",title:"下雨的时候 · 口琴演奏",subtitle:"如诗如梦的时光 · 吹口琴的小园园 (3/6)",src:"./assets/music/03_xiayu.mp3"},{id:"silence_full",title:"寂静之声 · 口琴完整版",subtitle:"经典怀旧口琴演奏 (4/6)",src:"./assets/music/04_silence_full.mp3"},{id:"silence_graduate",title:"寂静之声 · 毕业生主题曲",subtitle:"吹口琴的小园园 · 经典口琴演绎 (5/6)",src:"./assets/music/05_silence_graduate.mp3"},{id:"houhuiwuqi",title:"后会无期 · 口琴演奏",subtitle:"吹口琴的小园园 · 告别与重逢 (6/6)",src:"./assets/music/06_houhuiwuqi.mp3"}]});var Tb=r0(()=>{zr();Dp();Hd();Ad();um();pm();Ud();var zd="hhht_machine_tool_2004_v30",kM=document.getElementById("canvasWrap"),Vn=new Ko;Vn.background=new et(15722712);Vn.fog=new Jo(15722712,72e-5);var Ct=new Sn(42,window.innerWidth/window.innerHeight,.5,2200);Ct.position.set(295,290,325);var Hc=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),Vt;try{Vt=new Or({antialias:!Hc,powerPreference:"high-performance"})}catch{Vt=new Or({antialias:!1})}Vt.setSize(window.innerWidth,window.innerHeight);Vt.setPixelRatio(Math.min(window.devicePixelRatio||1,Hc?1.5:2));Vt.shadowMap.enabled=!0;Vt.shadowMap.type=El;Vt.toneMapping=Ar;Vt.toneMappingExposure=1.06;kM.appendChild(Vt.domElement);var Ft=new pc(Ct,Vt.domElement);Ft.enableDamping=!0;Ft.dampingFactor=.07;Ft.maxPolarAngle=Math.PI/2-.04;Ft.minDistance=16;Ft.maxDistance=880;Ft.screenSpacePanning=!1;Ft.zoomToCursor=!0;Ft.mouseButtons={LEFT:jn.PAN,MIDDLE:jn.ROTATE,RIGHT:null};Ft.touches={ONE:An.ROTATE,TWO:An.DOLLY_PAN};Ft.rotateSpeed=.78;Ft.panSpeed=.95;Ft.target.set(0,0,10);var bc=new _r(16775659,10195070,.92);Vn.add(bc);var Hn=new br(16773590,1.45);Hn.position.set(220,310,190);Hn.castShadow=!0;var mm=Hc?1024:2048;Hn.shadow.mapSize.set(mm,mm);Hn.shadow.camera.near=40;Hn.shadow.camera.far=1100;var Dc=360;Hn.shadow.camera.left=-Dc;Hn.shadow.camera.right=Dc;Hn.shadow.camera.top=Dc;Hn.shadow.camera.bottom=-Dc;Hn.shadow.bias=-45e-5;Vn.add(Hn);var _i=null,tt=null,kt="orbit",Nc="summer",Zr=.52,vc=!1,Hm=!0,Gd=!0,Dm=null,$r=null,Zt=new Le,Qi=new Le,ws=new Le,st=new Le,Vd=new Le;Vn.add(Zt,Qi,ws,st,Vd);var wc=[],Bi={homes:[],props:[]},mn=null,Wd=null,ns=null,jt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},Tc=new Map,_c=[],qr=[],ae={players:[],ball:null,ballPos:new F,ballTarget:new F,ballStart:new F,passT:0,passDur:1.2,pauseTimer:0,bounds:null,goalWest:null,goalEast:null,goalBurst:null,attackTeam:"red",phase:"dribble",passCount:0,carrier:null,receiver:null,shooter:null,phaseTimer:0,goalCornerZ:0,keeperDiveDir:1},Xd=[],Lo=[],Yd=[],qd=[],ht={chessTable:null,cardTable:null,chessPlayers:[],chessSpectators:[],cardPlayers:[],cardSpectators:[],chessMoveTimer:0,chessTurn:0,cardMoveTimer:0,cardTurn:0},Ao={jumpRope:null,rubberBand:null,hideSeek:null},Cs={fireworks:null,marbles:null,chickenFights:[]},ii={barsPlayers:[],ringsPlayer:null,spectators:[]},Gn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},$d=[],Rc="admin_panqiang",Zd="hhht_my_roamer_v1",gm=["ew_6","ew_8","school_front","al_6_hall","ew_5","mid_gate_s","fac_off_s","ew_9","plaza_e","ew_4","fac_main_s","ew_3"],gt={agents:[],stops:[],followedId:null};function is(){try{let i=localStorage.getItem(Zd);if(!i)return null;let e=JSON.parse(i);return e&&e.id&&e.editToken?e:null}catch{return null}}function Jr(i){try{i?localStorage.setItem(Zd,JSON.stringify(i)):localStorage.removeItem(Zd)}catch{}}function Ts(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var be={mesh:null,pos:new F(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},on=null;function zM(i){for(;Zt.children.length;)Zt.remove(Zt.children[0]);let e=i.meta.worldSize||600,t=new Ht(e*4,e*4),n=new B({color:15196105}),s=new S(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,Zt.add(s),Wd=s;let o=new S(new J(e+12,8,e+12),new B({color:13286560}));o.position.y=-4.25,o.receiveShadow=!0,Zt.add(o);let a=new S(new Ht(e,e),new B({color:14537400}));a.rotation.x=-Math.PI/2,a.position.y=-.08,a.receiveShadow=!0,a.userData={kind:"ground"},Zt.add(a),mn=new S(new Ht(e,e),new B({color:16777215,transparent:!0,opacity:Zr,depthWrite:!1})),mn.rotation.x=-Math.PI/2,mn.position.y=.04,mn.receiveShadow=!0,mn.visible=!1,mn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},Zt.add(mn);let r=new B({color:12367528,transparent:!0,opacity:.72}),l=new B({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(M=>{let x=Ne(M.u1,M.v1,e),v=Ne(M.u2,M.v2,e),w=v.x-x.x,_=v.z-x.z,b=Math.hypot(w,_),C=new S(new Ht(M.width||10,b),M.style==="avenue"?r:l);C.rotation.x=-Math.PI/2,C.rotation.z=-Math.atan2(w,_),C.position.set((x.x+v.x)/2,.09,(x.z+v.z)/2),C.receiveShadow=!0,Zt.add(C)});let c=kp(),h=zp(),f=Gp();(i.zones||[]).forEach(M=>{let x=((M.u1+M.u2)/2-.5)*e,v=((M.v1+M.v2)/2-.5)*e,w=Math.abs(M.u2-M.u1)*e,_=Math.abs(M.v2-M.v1)*e;if(M.type==="playground"){let b=new S(new Ht(w,_),new B({map:c,transparent:!0,opacity:.92}));b.rotation.x=-Math.PI/2,b.position.set(x,.14,v),b.receiveShadow=!0,Zt.add(b)}else if(M.type==="basketball_courts"){let b=new S(new Ht(w,_),new B({map:h,transparent:!0,opacity:.94}));b.rotation.x=-Math.PI/2,b.position.set(x,.15,v),b.receiveShadow=!0,Zt.add(b)}else if(M.type==="coal_yard"){let b=new S(new Ht(w,_),new B({map:f,transparent:!0,opacity:.92}));b.rotation.x=-Math.PI/2,b.position.set(x,.14,v),b.receiveShadow=!0,Zt.add(b)}else if(M.type==="plaza"){let b=new S(new Ht(w,_),new B({color:14274487,transparent:!0,opacity:.8}));b.rotation.x=-Math.PI/2,b.position.set(x,.12,v),b.receiveShadow=!0,Zt.add(b)}else if(M.type==="triangle_garden"){let b=new Mn;b.moveTo(-w/2,-_/2),b.lineTo(w/2,-_/2),b.lineTo(w/2,_/2),b.closePath();let C=new kn(b,{depth:.5,bevelEnabled:!1});C.rotateX(Math.PI/2);let A=new B({color:6786902});jt.foliageMaterials.push(A);let I=new S(C,A);I.position.set(x,.55,v),I.receiveShadow=!0,Zt.add(I)}});let d=Bp(),u=new B({color:9585461}),g=new B({color:8614760}),y=3,p=(M,x,v,w)=>{let _=Ne(M,x,e),b=Ne(v,w,e),C=b.x-_.x,A=b.z-_.z,I=Math.hypot(C,A);if(I<1)return;let H=d.clone();H.needsUpdate=!0,H.repeat.set(Math.max(1,Math.round(I/8)),1);let z=new B({map:H}),L=new S(new J(.65,y,I),[z,z,g,u,u,u]);L.position.set((_.x+b.x)/2,y/2,(_.z+b.z)/2),L.rotation.y=Math.atan2(C,A),L.castShadow=!0,L.receiveShadow=!0,Zt.add(L);let U=Math.max(2,Math.floor(I/12)+1),q=new J(.95,y+.18,.95);for(let D=0;D<U;D++){let K=D/(U-1),N=new S(q,u);N.position.set(_.x+C*K,(y+.18)/2,_.z+A*K),N.castShadow=!0,Zt.add(N)}};p(.082,.025,.082,.31),p(.082,.334,.082,.962),p(.965,.025,.965,.31),p(.965,.334,.965,.962),p(.082,.025,.965,.025),p(.082,.962,.326,.962),p(.382,.962,.965,.962),p(.082,.468,.424,.468),p(.448,.468,.642,.468),p(.678,.468,.965,.468),p(.7755,.34,.78,.34);let m=(M,x,v,w,_=2.2)=>{let b=Ne(M,x,e),C=Ne(v,w,e),A=C.x-b.x,I=C.z-b.z,H=Math.hypot(A,I);if(H<.8)return;let z=d.clone();z.needsUpdate=!0,z.repeat.set(Math.max(1,Math.round(H/7)),1);let L=new B({map:z}),U=new S(new J(.45,_,H),[L,L,g,u,u,u]);U.position.set((b.x+C.x)/2,_/2,(b.z+C.z)/2),U.rotation.y=Math.atan2(A,I),U.castShadow=!0,U.receiveShadow=!0,Zt.add(U);let q=Math.max(2,Math.floor(H/10)+1),D=new J(.68,_+.14,.68);for(let K=0;K<q;K++){let N=K/(q-1),O=new S(D,u);O.position.set(b.x+A*N,(_+.14)/2,b.z+I*N),O.castShadow=!0,Zt.add(O)}};m(.546,.352,.546,.376),m(.68,.352,.68,.376),m(.546,.388,.546,.425),m(.68,.388,.68,.425),m(.606,.425,.622,.425),m(.7,.3543,.7,.3652,2.8),m(.7,.379,.7,.3898,2.8),m(.7,.4036,.7,.468,2.8),((M,x,v,w)=>{let _=Ne(M,x,e),b=Ne(v,w,e),C=b.x-_.x,A=b.z-_.z,I=Math.hypot(C,A);if(I<1)return;let H=new Le;H.position.set(_.x,0,_.z),H.rotation.y=Math.atan2(C,A);let z=new B({color:12367272}),L=new B({color:10260096}),U=new B({color:12108490}),q=new S(new J(.42,.55,I),z);q.position.set(0,.275,I/2),q.castShadow=!0,q.receiveShadow=!0,H.add(q),[.72,1.92,2.28].forEach(G=>{let oe=new S(new J(.09,.08,I),U);oe.position.set(0,G,I/2),oe.castShadow=!0,H.add(oe)});let D=Math.max(2,Math.round(I/5)),K=new J(.56,2.55,.56),N=new J(.68,.14,.68);for(let G=0;G<=D;G++){let oe=I*G/D,ce=new S(K,L);ce.position.set(0,1.275,oe),ce.castShadow=!0;let ge=new S(N,z);ge.position.set(0,2.6,oe),H.add(ce,ge)}let O=.42,W=new he(.028,.028,1.9,5),Z=new en(.048,.16,4),se=new bn(.14,.024,5,10);for(let G=.35;G<I-.3;G+=O){let oe=G%(I/D);if(oe<.34||oe>I/D-.34)continue;let ce=new S(W,U);ce.position.set(0,1.5,G),ce.castShadow=!0;let ge=new S(Z,U);if(ge.position.set(0,2.5,G),H.add(ce,ge),Math.round(G/O)%2===0){let me=new S(se,U);me.rotation.y=Math.PI/2,me.position.set(0,2.1,G),H.add(me)}}Zt.add(H)})(.866,.339,.965,.339)}function GM(i=null){for(;Qi.children.length;)Qi.remove(Qi.children[0]);Tc.clear(),jt.litMaterials.length=0,jt.foliageMaterials.length=0,jt.snowMeshes.length=0,jt.billboards.length=0,jt.flags.length=0,jt.smokeEmitters.length=0,jt.lampCones.length=0;let e=tt.meta.worldSize||600;(tt.buildings||[]).forEach(t=>{let n=qp(t,e,jt);Qi.add(n),Tc.set(t.id,n)}),(tt.props||[]).forEach(t=>{let n=$p(t,e,jt);Qi.add(n)}),jt.billboards.forEach(t=>{t.visible=Gd}),su(Nc,!0),i&&Tc.has(i)?jr(i):ri(),Uc(),zc(),Bc(),ou()}function VM(){for(;st.children.length;)st.remove(st.children[0]);qr.length=0;let i=tt.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let o=0;o<12;o++){let a=e[o%e.length],r=Ne(a.u1,a.v1,i),l=Ne(a.u2,a.v2,i),c=Wr(!0);st.add(c),qr.push({mesh:c,points:[r,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Ne(.44,.1,i),Ne(.438,.322,i),Ne(.436,.468,i),Ne(.434,.486,i),Ne(.362,.486,i),Ne(.355,.54,i),Ne(.355,.84,i)],[Ne(.69,.322,i),Ne(.44,.322,i),Ne(.436,.468,i),Ne(.442,.505,i),Ne(.442,.562,i),Ne(.655,.562,i)],[Ne(.18,.322,i),Ne(.436,.322,i),Ne(.436,.468,i),Ne(.432,.486,i),Ne(.358,.486,i),Ne(.354,.562,i),Ne(.18,.562,i)]];for(let o=0;o<14;o++){let a=t[o%t.length],r=Wr(!0);st.add(r);let l=[],c=0;for(let f=0;f<a.length-1;f++){let d=Math.hypot(a[f+1].x-a[f].x,a[f+1].z-a[f].z);l.push(d),c+=d}let h=o%2===0?1:-1;qr.push({mesh:r,points:a,segLens:l,totalLen:c,t:(o/14+Math.random()*.05)%1,dir:h,speed:(8.5+o%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+o%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let o=0;o<4;o++){let a=Ne(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),r=Ne(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Wr(!1);st.add(l),qr.push({mesh:l,points:[a,r],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}WM(i),YM(i),$M(i),JM(i),jM(i),eb(i),nb(i),sb(i),rb(i),db(i),be.mesh=Wr(!1);let s=new S(new he(.32,.36,.2,10),new B({color:13191477}));s.position.y=2.18,be.mesh.add(s),be.mesh.scale.setScalar(1.3),be.mesh.position.copy(be.pos),be.mesh.visible=!1,Vn.add(be.mesh)}function Ac(i,e){if(!i)return;if(e<=0||e>=1){i.visible=!1;return}i.visible=!0;let{ring:t,ringMat:n,sparks:s}=i.userData,o=1-e;if(t&&n&&(t.scale.setScalar(1+e*3.8),n.opacity=o*.88),s)for(let a of s){let r=a.userData,l=e*2.4;a.position.set(r.dirX*l,r.dirY*e*2.6-e*e*1.4,r.dirZ*l),a.rotation.y=e*6,a.scale.setScalar(Math.max(.01,o*1.15)),a.material.opacity=o*.95}}function WM(i){ae.players=[];let e=Ne(.794,.398,i),t=Ne(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,o=t.x-e.x,a=t.z-e.z;ae.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:o,fh:a};let r=Ne(.79,.424,i),l=Ne(.934,.424,i);ae.goalWest=new F(r.x-.55,1.1,r.z),ae.goalEast=new F(l.x+.55,1.1,l.z);let c=[{rx:-.47,rz:0,keeper:!0,role:"gk"},{rx:-.32,rz:-.3,role:"def"},{rx:-.34,rz:0,role:"def"},{rx:-.32,rz:.3,role:"def"},{rx:-.14,rz:-.32,role:"mid"},{rx:-.1,rz:.04,role:"mid"},{rx:-.14,rz:.32,role:"mid"},{rx:.08,rz:-.24,role:"fwd"},{rx:.14,rz:0,role:"fwd"},{rx:.08,rz:.24,role:"fwd"}],h=[{rx:.47,rz:0,keeper:!0,role:"gk"},{rx:.32,rz:-.3,role:"def"},{rx:.34,rz:0,role:"def"},{rx:.32,rz:.3,role:"def"},{rx:.14,rz:-.32,role:"mid"},{rx:.1,rz:-.04,role:"mid"},{rx:.14,rz:.32,role:"mid"},{rx:-.08,rz:-.24,role:"fwd"},{rx:-.14,rz:0,role:"fwd"},{rx:-.08,rz:.24,role:"fwd"}],f=(g,y)=>{y.forEach((p,m)=>{let E=Zp(g,!!p.keeper),M=n+p.rx*o,x=s+p.rz*a;E.position.set(M,0,x),st.add(E),ae.players.push({mesh:E,team:g,role:p.role,isKeeper:!!p.keeper,homeX:M,homeZ:x,speed:p.keeper?6:p.role==="fwd"?8.8:7.2+m%3*.6,phase:m*1.1+(g==="blue"?.5:0)})})};f("red",c),f("blue",h);let d=Jp();ae.ball=d,ae.ballPos.set(n,.42,s),ae.ballStart.copy(ae.ballPos),ae.ballTarget.copy(ae.ballPos),d.position.copy(ae.ballPos),st.add(d);let u=Ld(16765517);st.add(u),ae.goalBurst=u,ae.attackTeam="red",ae.phase="dribble",ae.passCount=0,ae.carrier=ae.players.find(g=>g.team==="red"&&g.role==="mid")||ae.players[5],ae.receiver=null,ae.shooter=null,ae.phaseTimer=1.1}function XM(i,e){if(!ae.ball||!ae.bounds)return;let t=ae.bounds,n=ae.attackTeam==="red"?1:-1,s=ae.attackTeam==="red"?ae.goalEast:ae.goalWest,o=ae.players.filter(h=>h.team===ae.attackTeam&&!h.isKeeper),a=o.filter(h=>h.role==="fwd");if(ae.phase==="dribble"){let h=ae.carrier||o[0],f=Math.sin(h.mesh.rotation.y),d=Math.cos(h.mesh.rotation.y);ae.ballPos.set(h.mesh.position.x+f*.95,.42+Math.abs(Math.sin(e*10))*.14,h.mesh.position.z+d*.95),ae.ball.position.copy(ae.ballPos),ae.ball.rotation.x+=i*7,ae.phaseTimer-=i;let u=Math.abs(s.x-h.mesh.position.x);if(ae.phaseTimer<=0)if(ae.passCount<2&&u>16){let g=ae.passCount===0?o.filter(E=>E!==h&&E.role!=="def"):a.filter(E=>E!==h),y=g.length?g[Math.floor(Math.random()*g.length)]:a[0];ae.receiver=y,ae.ballStart.copy(ae.ballPos);let p=Math.max(t.minX+6,Math.min(t.maxX-6,y.mesh.position.x+n*6.5)),m=Math.max(t.minZ+3,Math.min(t.maxZ-3,y.mesh.position.z*.7+t.cz*.3));ae.ballTarget.set(p,.42,m),ae.passT=0,ae.passDur=Math.max(.65,Math.min(1.25,ae.ballStart.distanceTo(ae.ballTarget)/22)),ae.phase="pass",ae.passCount++}else{ae.shooter=h,ae.ballStart.copy(ae.ballPos);let g=Math.random()<.5?-1:1;ae.goalCornerZ=t.cz+g*(1.2+Math.random()*1.1),ae.keeperDiveDir=-g,ae.ballTarget.set(s.x,1.35+Math.random()*.55,ae.goalCornerZ),ae.passT=0,ae.passDur=Math.max(.55,Math.min(.95,ae.ballStart.distanceTo(ae.ballTarget)/30)),ae.phase="shoot"}}else if(ae.phase==="pass")if(ae.passT+=i/ae.passDur,ae.passT>=1)ae.ballPos.copy(ae.ballTarget),ae.ball.position.copy(ae.ballPos),ae.carrier=ae.receiver||a[0],ae.phase="dribble",ae.phaseTimer=ae.passCount>=2?1.15:.95;else{let h=ae.passT;ae.ballPos.lerpVectors(ae.ballStart,ae.ballTarget,h),ae.ballPos.y=.42+Math.sin(h*Math.PI)*1.55,ae.ball.position.copy(ae.ballPos),ae.ball.rotation.x+=i*10,ae.ball.rotation.z+=i*6}else if(ae.phase==="shoot")if(ae.passT+=i/ae.passDur,ae.passT>=1)ae.ballPos.set(s.x,.55,ae.goalCornerZ),ae.ball.position.copy(ae.ballPos),ae.goalBurst&&ae.goalBurst.position.set(s.x-n*.8,1.4,ae.goalCornerZ),ae.phase="celebrate",ae.phaseTimer=1.85;else{let h=ae.passT;ae.ballPos.lerpVectors(ae.ballStart,ae.ballTarget,h),ae.ballPos.y+=Math.sin(h*Math.PI)*1.35,ae.ball.position.copy(ae.ballPos),ae.ball.rotation.x+=i*18,ae.ball.rotation.z+=i*12}else if(ae.phase==="celebrate"){ae.phaseTimer-=i;let h=1-Math.max(0,ae.phaseTimer)/1.85;Ac(ae.goalBurst,Math.min(1,h*1.35));let f=Math.abs(Math.sin(h*Math.PI*3))*Math.max(0,1-h*1.8)*.65;if(ae.ball.position.set(s.x,.42+f,ae.goalCornerZ),ae.phaseTimer<=0){Ac(ae.goalBurst,1),ae.attackTeam=ae.attackTeam==="red"?"blue":"red",ae.phase="dribble",ae.passCount=0;let d=ae.players.find(u=>u.team===ae.attackTeam&&u.role==="mid")||ae.players.find(u=>u.team===ae.attackTeam&&!u.isKeeper);ae.carrier=d,ae.receiver=null,ae.shooter=null,ae.phaseTimer=1.05,ae.ballPos.set(t.cx,.42,t.cz),ae.ball.position.copy(ae.ballPos),d&&d.mesh.position.set(t.cx-(ae.attackTeam==="red"?1.2:-1.2),0,t.cz)}}let r=ae.ballPos,l=null,c=1/0;for(let h of ae.players){if(h.isKeeper||h.team===ae.attackTeam)continue;let f=Math.hypot(h.mesh.position.x-r.x,h.mesh.position.z-r.z);f<c&&(c=f,l=h)}for(let h of ae.players){let f=h.team===ae.attackTeam,d=h.isKeeper&&!f;if(ae.phase==="celebrate"){if(h.mesh.rotation.z=0,f){let E=Math.abs(Math.sin(e*9.5+h.phase));h.mesh.position.y=E*(h===ae.shooter?.72:.42),h.mesh.rotation.y=Math.atan2(s.x-h.mesh.position.x,t.cz-h.mesh.position.z),h.mesh.userData.legL.rotation.x=0,h.mesh.userData.legR.rotation.x=0,h.mesh.userData.armL&&h.mesh.userData.armR&&(h.mesh.userData.armL.rotation.x=-2.65,h.mesh.userData.armR.rotation.x=-2.65,h.mesh.userData.armL.rotation.z=.35,h.mesh.userData.armR.rotation.z=-.35)}else h.mesh.position.y=0,h.mesh.userData.armL&&h.mesh.userData.armR&&(h.mesh.userData.armL.rotation.x=-.2,h.mesh.userData.armR.rotation.x=-.2,h.mesh.userData.armL.rotation.z=.3,h.mesh.userData.armR.rotation.z=-.3);continue}h.mesh.position.y=0,h.mesh.rotation.z=0;let u,g;if(h.isKeeper)if(u=h.homeX,d&&ae.phase==="shoot"){let E=Math.min(1,ae.passT*1.25);g=t.cz+ae.keeperDiveDir*E*2.5,h.mesh.position.y=Math.sin(E*Math.PI)*.55,h.mesh.rotation.z=-ae.keeperDiveDir*E*.85}else g=t.cz+Math.max(-2.8,Math.min(2.8,(r.z-t.cz)*.55));else if(h===ae.carrier&&ae.phase==="dribble")u=s.x-n*(ae.passCount>=2?10.5:18),g=t.cz+Math.sin(e*1.6+h.phase)*4.5;else if(h===ae.receiver&&ae.phase==="pass")u=ae.ballTarget.x,g=ae.ballTarget.z;else if(h===l)u=r.x+n*2,g=r.z;else{let E=n*(f?11:5.5)+(r.x-t.cx)*.35;u=h.homeX+E+Math.sin(e*1.2+h.phase)*2.2,g=h.homeZ+(r.z-t.cz)*.32+Math.cos(e*1.1+h.phase)*2,u=Math.max(t.minX+3.5,Math.min(t.maxX-3.5,u)),g=Math.max(t.minZ+1.8,Math.min(t.maxZ-1.8,g))}let y=u-h.mesh.position.x,p=g-h.mesh.position.z,m=Math.hypot(y,p);if(m>.35){let E=h===ae.carrier||h===ae.receiver?1.38:1,M=Math.min(m,h.speed*E*i);h.mesh.position.x+=y/m*M,h.mesh.position.z+=p/m*M,h.mesh.rotation.y=Math.atan2(y,p);let x=Math.sin(e*12+h.phase)*.62;h.mesh.userData.legL.rotation.x=x,h.mesh.userData.legR.rotation.x=-x,h.mesh.userData.armL&&h.mesh.userData.armR&&(h.mesh.userData.armL.rotation.x=-x*.85,h.mesh.userData.armR.rotation.x=x*.85,h.mesh.userData.armL.rotation.z=.14,h.mesh.userData.armR.rotation.z=-.14)}else h.mesh.rotation.y=Math.atan2(r.x-h.mesh.position.x,r.z-h.mesh.position.z),h.mesh.userData.legL.rotation.x=0,h.mesh.userData.legR.rotation.x=0,h.mesh.userData.armL&&h.mesh.userData.armR&&(h.mesh.userData.armL.rotation.x=h.isKeeper?-.95:0,h.mesh.userData.armR.rotation.x=h.isKeeper?-.95:0,h.mesh.userData.armL.rotation.z=h.isKeeper?.65:.12,h.mesh.userData.armR.rotation.z=h.isKeeper?-.65:-.12)}}function YM(i){Xd.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,hu:.9052,hvn:.344,hvs:.38,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,hu:.9349,hvn:.344,hvs:.38,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,hu:.475,hvn:.3515,hvs:.3915,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,hu:.508,hvn:.3515,hvs:.3915,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,o)=>{let a=Ne(s.u1,s.v1,i),r=Ne(s.u2,s.v2,i),l=(a.x+r.x)/2,c=(a.z+r.z)/2,h=r.x-a.x,f=r.z-a.z,d=Ne(s.hu,s.hvn,i),u=Ne(s.hu,s.hvs,i),g=new F(d.x,3.22,d.z+.62),y=new F(u.x,3.22,u.z-.62),p=[],m=(x,v,w,_)=>{v.forEach((b,C)=>{let A=Kp(w,_,s.scale),I=l+b.rx*h,H=c+b.rz*f;A.position.set(I,0,H),st.add(A),p.push({mesh:A,team:x,roleIdx:C,rx:b.rx,rz:b.rz,speed:5.4+C%3*.7,phase:o*1.7+x*2.1+C*.9})})};m(0,t,s.teamA,2699834),m(1,n,s.teamB,15986662);let E=jp();E.position.set(l,1.2,c),st.add(E);let M=Ld(16755251);st.add(M),Xd.push({bounds:{minX:a.x,maxX:r.x,minZ:a.z,maxZ:r.z,cx:l,cz:c,cw:h,ch:f},hoopNorth:g,hoopSouth:y,players:p,ball:E,goalBurst:M,attackTeam:o%2,carrierIdx:o%2===0?0:5,mode:"dribble",passCount:0,timer:.9+o*.35,flightT:0,flightDur:.75,flightStart:new F(l,1.2,c),flightEnd:new F(l,1.2,c),activeHoop:o%2===0?g:y,nextCarrierIdx:0})})}function qM(i,e){for(let t of Xd){let n=t.bounds,s=t.attackTeam===0?-1:1,o=t.attackTeam===0?t.hoopNorth:t.hoopSouth;t.players.forEach((r,l)=>{let c=r.team===t.attackTeam;if(t.mode==="celebrate"){if(c){let E=Math.abs(Math.sin(e*10+r.phase));r.mesh.position.y=E*(l===t.carrierIdx?.58:.32),r.mesh.userData.armL.rotation.x=-2.5,r.mesh.userData.armR.rotation.x=-2.5}else r.mesh.position.y=0,r.mesh.userData.armL.rotation.x=-.3,r.mesh.userData.armR.rotation.x=-.3;r.mesh.userData.legL.rotation.x=0,r.mesh.userData.legR.rotation.x=0;return}let h=s*(c?n.ch*.24:n.ch*.29),f=r.rx*n.cw*(c?.92:.72),d=Math.abs(r.rz)*n.ch*.56*s,u=n.cx+f+Math.sin(e*1.45+r.phase)*1.15,g=n.cz+h*.36+d+Math.cos(e*1.3+r.phase)*1.05;l===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.3+r.phase)*(n.cw*.24),g=n.cz+s*(n.ch*(t.passCount>=1?.3:.16))),u=Math.max(n.minX+.75,Math.min(n.maxX-.75,u)),g=Math.max(n.minZ+1,Math.min(n.maxZ-1,g));let y=u-r.mesh.position.x,p=g-r.mesh.position.z,m=Math.hypot(y,p);if(m>.2){let E=Math.min(m,r.speed*i);r.mesh.position.x+=y/m*E,r.mesh.position.z+=p/m*E,r.mesh.rotation.y=Math.atan2(y,p);let M=Math.sin(e*10.5+r.phase)*.48;r.mesh.userData.legL.rotation.x=M,r.mesh.userData.legR.rotation.x=-M}else r.mesh.rotation.y=Math.atan2(o.x-r.mesh.position.x,o.z-r.mesh.position.z),r.mesh.userData.legL.rotation.x=0,r.mesh.userData.legR.rotation.x=0;if(l===t.carrierIdx&&t.mode==="shoot_arc"&&t.flightT<.42)r.mesh.rotation.y=Math.atan2(o.x-r.mesh.position.x,o.z-r.mesh.position.z),r.mesh.position.y=Math.sin(t.flightT/.42*Math.PI)*.85,r.mesh.userData.armL.rotation.x=-2.55,r.mesh.userData.armR.rotation.x=-2.55;else{r.mesh.position.y=0;let E=c?-.45:-1.15+Math.sin(e*4+r.phase)*.25;r.mesh.userData.armL.rotation.x=E,r.mesh.userData.armR.rotation.x=l===t.carrierIdx?-.7+Math.sin(e*14)*.35:E}});let a=t.players[t.carrierIdx];if(t.mode==="dribble"){let r=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,l=Math.sin(a.mesh.rotation.y),c=Math.cos(a.mesh.rotation.y);if(t.ball.position.set(a.mesh.position.x+l*.62,.36+r,a.mesh.position.z+c*.62),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,t.passCount<1){t.mode="pass",t.flightDur=.52;let h=t.attackTeam===0?0:5,f=h+(t.carrierIdx-h+1+Math.floor(Math.random()*4))%5;t.nextCarrierIdx=f;let d=t.players[f];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z),t.passCount++}else t.mode="shoot_arc",t.flightDur=.92,t.activeHoop=o,t.flightEnd.set(o.x,o.y+.18,o.z)}else if(t.mode==="pass")t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=.95+Math.random()*.55):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.25,t.ball.rotation.x+=i*9);else if(t.mode==="shoot_arc")t.flightT+=i/t.flightDur,t.flightT>=1?(t.mode="swish_drop",t.flightT=0,t.flightDur=.58,t.goalBurst&&t.goalBurst.position.set(t.activeHoop.x,t.activeHoop.y-.15,t.activeHoop.z)):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*2.85,t.ball.rotation.x+=i*13);else if(t.mode==="swish_drop")if(t.flightT+=i/t.flightDur,Ac(t.goalBurst,Math.min(1,t.flightT)),t.flightT>=1)Ac(t.goalBurst,1),t.mode="celebrate",t.timer=.85;else{let r=t.flightT,l;if(r<.65){let c=r/.65;l=t.activeHoop.y+.18-c*c*(t.activeHoop.y-.18)}else{let c=(r-.65)/.35;l=.36+Math.sin(c*Math.PI)*.92}t.ball.position.set(t.activeHoop.x,l,t.activeHoop.z),t.ball.rotation.x+=i*6}else t.mode==="celebrate"&&(t.timer-=i,t.timer<=0&&(t.attackTeam=1-t.attackTeam,t.passCount=0,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.15+Math.random()*.5))}}function $M(i){Lo.length=0,Yd.length=0,qd.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([a,r])=>{let l=Ne(a,r,i);return new F(l.x,0,l.z)}),n=new ho(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((a,r)=>{let l=Qp(a.color);st.add(l),l.userData.litMaterials&&Yd.push(...l.userData.litMaterials),l.userData.headlightCones&&qd.push(...l.userData.headlightCones);let c=n.getPointAt(a.startU),h=n.getTangentAt(a.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),Lo.push({mesh:l,curve:n,totalLen:s,u:a.startU,speedMps:a.speedMps,phase:r*2.1})})}function ZM(i,e){if(!Lo.length)return;let t=.62;for(let n of Lo){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let o=n.curve.getPointAt(n.u),a=n.curve.getTangentAt(n.u);n.mesh.position.set(o.x,0,o.z),n.mesh.rotation.y=Math.atan2(a.x,a.z);let r=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=r;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function JM(i){let e=Ne(.347,.236,i),t=$t({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=$t({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=$t({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let o=[],a=new B({color:16246468}),r=16;for(let M=0;M<r;M++){let x=new S(new he(.045,.045,1,6),a);st.add(x),o.push(x)}st.add(t,n,s),Ao.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:o};let l=Ne(.347,.194,i),c=$t({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=$t({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let f=$t({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});f.position.set(l.x,0,l.z),f.rotation.y=Math.PI*.5;let u=[new B({color:16018565}),new B({color:16240455})].map(M=>{let x=new S(new he(.032,.032,1,6),M),v=new S(new he(.032,.032,1,6),M);return st.add(x,v),{segA:x,segB:v}});st.add(c,h,f),Ao.rubberBand={center:l,holderN:c,holderS:h,jumper:f,bands:u};let g=Ne(.3522,.157,i),y=$t({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),st.add(y);let p=[Ne(.3522,.157,i),Ne(.347,.156,i),Ne(.3465,.146,i),Ne(.347,.162,i),Ne(.3465,.171,i),Ne(.35,.168,i),Ne(.348,.157,i),Ne(.3522,.157,i)],E=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((M,x)=>{let v=Ne(M.u,M.v,i),w=$t(M);return w.position.set(v.x,0,v.z),w.rotation.y=M.peekDirX>0?Math.PI*.5:-Math.PI*.5,st.add(w),{mesh:w,baseX:v.x,baseZ:v.z,peekDirX:M.peekDirX,phase:x*1.9}});Ao.hideSeek={seeker:y,countSpot:g,patrolWaypoints:p,hiders:E}}function Fd(i,e,t){let n=t.x-e.x,s=t.y-e.y,o=t.z-e.z,a=Math.hypot(n,s,o)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,a,1);let r=new F(n/a,s/a,o/a);i.quaternion.setFromUnitVectors(new F(0,1,0),r)}function KM(i,e){let t=Ao.jumpRope;if(t){let o=e*5,a=Math.sin(o),r=Math.cos(o);t.turnerN.userData.armR.rotation.x=-.8+a*.65,t.turnerN.userData.armR.rotation.z=-.25+r*.35,t.turnerS.userData.armR.rotation.x=-.8+a*.65,t.turnerS.userData.armR.rotation.z=-.25+r*.35;let{x:l,z:c}=t.center,h=1.05+a*.24,f=r*.26,d=t.ropeSegs.length,u=[];for(let p=0;p<=d;p++){let m=p/d,E=Math.sin(m*Math.PI),M=l+f+r*1.48*E,x=Math.max(.08,h+.35*E+a*1.38*E),v=c-2.15+4.3*m;u.push(new F(M,x,v))}for(let p=0;p<d;p++)Fd(t.ropeSegs[p],u[p],u[p+1]);let g=Math.max(0,-a-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=Ao.rubberBand;if(n){let o=e*4.4,a=Math.abs(Math.sin(o)),r=Math.sin(o*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+r*.42,0,c+Math.sin(o*.25)*.35),n.jumper.userData.root.position.y=a*.48,n.jumper.userData.legL.rotation.x=Math.sin(o)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(o)*.55,n.jumper.userData.armL.rotation.z=.35+a*.45,n.jumper.userData.armR.rotation.z=-.35-a*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(o*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(o*.5)*.16;let h=.48,f=(1-a)*.12;[-.24,.24].forEach((d,u)=>{let g=new F(l+d,h,c-2.28),y=new F(l+d,h,c+2.28),p=u===0&&r<0||u===1&&r>=0?f:0,m=new F(l+d+r*.08,h-p,n.jumper.position.z);Fd(n.bands[u].segA,g,m),Fd(n.bands[u].segB,m,y)})}let s=Ao.hideSeek;if(s){let o=e%14,a=o<5,r=s.seeker;if(a)r.position.set(s.countSpot.x,0,s.countSpot.z),r.rotation.y=Math.PI*.5,r.userData.root.position.y=0,r.userData.armL.rotation.x=-2.25,r.userData.armR.rotation.x=-2.25,r.userData.armL.rotation.z=-.35,r.userData.armR.rotation.z=.35,r.userData.legL.rotation.x=0,r.userData.legR.rotation.x=0,r.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(o-5)/9,c=s.patrolWaypoints,h=c.length-1,f=Math.min(h-1e-4,l*h),d=Math.floor(f),u=f-d,g=c[d],y=c[d+1],p=g.x+(y.x-g.x)*u,m=g.z+(y.z-g.z)*u;r.position.set(p,0,m);let E=y.x-g.x,M=y.z-g.z;Math.hypot(E,M)>.01&&(r.rotation.y=Math.atan2(E,M));let x=Math.sin(e*11);r.userData.root.position.y=Math.abs(x)*.12,r.userData.legL.rotation.x=x*.65,r.userData.legR.rotation.x=-x*.65,r.userData.armL.rotation.x=-x*.55,r.userData.armR.rotation.x=x*.55,r.userData.armL.rotation.z=.12,r.userData.armR.rotation.z=-.12,r.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(r.position.x-l.baseX,r.position.z-l.baseZ),h=!a&&c<7.2,f=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let d=l.baseX+l.peekDirX*(.35+f*.65);l.mesh.position.x+=(d-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=a?-2.2:-.35,l.mesh.userData.armR.rotation.z=a?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function jM(i){let e=Ne(.691,.232,i),t=new B({color:14232610}),n=new B({color:16042056}),s=new B({color:3811876}),o=new F(e.x-1.35,0,e.z+.55),a=new S(new he(.16,.2,.56,10),t);a.position.set(o.x,.28,o.z);let r=new S(new he(.175,.175,.12,10),n);r.position.set(o.x,.36,o.z),st.add(a,r);let l=[],c=[16771704,16754232,16734774,16775368];for(let N=0;N<16;N++){let O=new S(new ot(.095,6,6),new Nt({color:c[N%c.length]}));st.add(O),l.push({mesh:O,seed:N*.618,ang:N/16*Math.PI*2*2.3,rad:.35+N%5*.24,maxH:2.3+N%4*.65})}let h=new F(e.x+1.25,0,e.z+.65);for(let N=0;N<7;N++){let O=new S(new he(.055,.055,.26,6),t);O.rotation.z=Math.PI/2,O.rotation.y=N%2===0?.55:-.55,O.position.set(h.x+(N%2===0?-.14:.14),.06,h.z-.55+N*.18),st.add(O)}for(let N=0;N<20;N++){let O=N*2.399%(Math.PI*2),W=.4+N*37%10*.16,Z=new S(new J(.14,.02,.09),N%4===0?n:t);Z.position.set(h.x+Math.cos(O)*W,.02,h.z+Math.sin(O)*W),Z.rotation.y=O,st.add(Z)}let f=new S(new ot(.45,8,8),new Nt({color:16765514,transparent:!0,opacity:.9}));f.position.set(h.x,.28,h.z);let d=new S(new fn(.65,1),new B({color:15461092,transparent:!0,opacity:.45}));d.position.set(h.x,.9,h.z),st.add(f,d);let u=new F(e.x,0,e.z-.35),g=new S(new he(.12,.12,.46,8),t);g.position.set(u.x,.23,u.z),st.add(g);let y=new S(new he(.1,.13,.52,8),new Nt({color:16769126})),p=new S(new en(.18,1.35,8),new Nt({color:16749614,transparent:!0,opacity:.85}));p.position.y=-.85,y.add(p),st.add(y);let m=new S(new ot(.75,10,10),new Nt({color:16770170,transparent:!0,opacity:.95}));m.position.set(u.x,.45,u.z),st.add(m);let E=[],M=[16730942,16767050,4973567,16740064,7798650],x=24;for(let N=0;N<x;N++){let O=Math.acos(1-2*(N+.5)/x),W=Math.PI*(1+Math.sqrt(5))*N,Z=Math.sin(O)*Math.cos(W),se=Math.cos(O),G=Math.sin(O)*Math.sin(W),oe=new Nt({color:M[N%M.length],transparent:!0,opacity:1}),ce=new S(new ot(.24,7,7),oe);st.add(ce),E.push({mesh:ce,dir:new F(Z,se,G),speed:4.8+N%3*.9})}let v=$t({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});st.add(v);let _=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((N,O)=>{let W=$t({...N,scale:.98}),Z=e.x+N.dx,se=e.z+N.dz;return W.position.set(Z,0,se),W.rotation.y=Math.atan2(e.x-Z,e.z-se),st.add(W),{mesh:W,phase:O*1.15}});Cs.fireworks={center:e,fountPos:o,fountainSparks:l,crkPos:h,crackerFlash:f,crackerSmoke:d,etjPos:u,etjRocket:y,etjGroundFlash:m,burstStars:E,lighter:v,watchers:_};let b=Ne(.691,.192,i),C=new B({color:9403490}),A=new B({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([N,O])=>{let W=new S(new he(.24,.28,.04,12),A);W.position.set(b.x+N,.02,b.z+O);let Z=new S(new he(.16,.16,.05,10),C);Z.position.set(b.x+N,.025,b.z+O),st.add(W,Z)});let H=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],z=(N,O,W)=>{let Z=new S(new ot(.115,10,10),new B({color:N,emissive:N,emissiveIntensity:.18}));return Z.position.set(O,.115,W),Z.castShadow=!0,st.add(Z),Z},L=z(H[0],b.x-.9,b.z),U=z(H[1],b.x+.15,b.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([N,O],W)=>{z(H[(W+2)%H.length],b.x+N,b.z+O)});let D=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((N,O)=>{let W=$t({...N,scale:.98}),Z=1.55,se=b.x+Math.cos(N.ang)*Z,G=b.z+Math.sin(N.ang)*Z;return W.position.set(se,0,G),W.rotation.y=Math.atan2(b.x-se,b.z-G),W.userData.root.position.y=-.3,W.userData.legL.rotation.x=-.78,W.userData.legR.rotation.x=-.78,st.add(W),{mesh:W,x:se,z:G,phase:O*1.5}});Cs.marbles={center:b,kids:D,shooterMarble:L,targetMarble:U},Cs.chickenFights=[],[{center:Ne(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Ne(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(N=>{let O=$t({...N.a,scale:1.02}),W=$t({...N.b,scale:1.02});O.rotation.y=0,W.rotation.y=Math.PI,[O,W].forEach(Z=>{Z.userData.legR.rotation.x=-1.32,Z.userData.legR.rotation.z=-.45,Z.userData.armL.rotation.x=-.95,Z.userData.armR.rotation.x=-.95,Z.userData.armL.rotation.z=-.22,Z.userData.armR.rotation.z=.22}),st.add(O,W),Cs.chickenFights.push({center:N.center,kidA:O,kidB:W,phase:N.phase})})}function QM(i,e){let t=Cs.fireworks;if(t){for(let M of t.fountainSparks){let x=(e*1.85+M.seed)%1,v=.56+Math.sin(x*Math.PI)*M.maxH,w=x*M.rad;M.mesh.position.set(t.fountPos.x+Math.cos(M.ang+e*1.4)*w,v,t.fountPos.z+Math.sin(M.ang+e*1.4)*w),M.mesh.scale.setScalar(Math.max(.15,(1-x)*1.35))}let o=Math.sin(e*26)>.55;t.crackerFlash.visible=o,o&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let a=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+a*.8,.6+a*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+a*1.9),t.crackerSmoke.material.opacity=.45*(1-a);let r=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,f=t.etjPos.z-.85,d=t.lighter;if(r<.9){let M=Math.min(1,r/.45);d.position.set(l+(h-l)*M,0,c+(f-c)*M),d.rotation.y=Math.atan2(t.etjPos.x-d.position.x,t.etjPos.z-d.position.z),d.userData.root.position.y=-.22*M,d.userData.armR.rotation.x=-1.25,d.userData.armL.rotation.x=-.3,d.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-M),d.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-M)}else if(r<1.55){let M=(r-.9)/.65;d.position.set(h+(l-h)*M,0,f+(c-f)*M),d.rotation.y=Math.PI;let x=Math.sin(e*18);d.userData.root.position.y=Math.abs(x)*.16,d.userData.legL.rotation.x=x*.78,d.userData.legR.rotation.x=-x*.78,d.userData.armL.rotation.x=-2.4,d.userData.armR.rotation.x=-2.4}else{d.position.set(l,0,c),d.rotation.y=0,d.userData.legL.rotation.x=0,d.userData.legR.rotation.x=0;let M=r>2.55?Math.max(0,Math.sin((r-2.55)*10)):0;d.userData.root.position.y=M*.34,d.userData.armL.rotation.x=-2.55,d.userData.armR.rotation.x=-2.55,d.userData.headGroup.rotation.x=-.45}let u=r>=1.5&&r<1.9;if(t.etjGroundFlash.visible=u,u){let M=(r-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+M*1.8),t.etjGroundFlash.material.opacity=1-M}let g=r>=1.72&&r<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let M=(r-1.72)/.8299999999999998,x=1-Math.pow(1-M,1.8);t.etjRocket.position.set(t.etjPos.x,.5+x*(y-.5),t.etjPos.z)}let p=r>=2.55&&r<4.25;for(let M of t.burstStars)if(M.mesh.visible=p,p){let x=(r-2.55)/1.7000000000000002,v=(1-Math.pow(1-x,2.2))*M.speed,w=x*x*3.8;M.mesh.position.set(t.etjPos.x+M.dir.x*v,y+M.dir.y*v-w,t.etjPos.z+M.dir.z*v),M.mesh.scale.setScalar(Math.max(.15,(1-x*.75)*1.4)),M.mesh.material.opacity=Math.max(0,1-x*x)}let m=r>=1.35&&r<2.65,E=r>=1.85&&r<4.15;for(let M of t.watchers){let x=M.mesh.userData;m?(x.armL.rotation.x=-2.35,x.armR.rotation.x=-2.35,x.armL.rotation.z=-.35,x.armR.rotation.z=.35):(x.armL.rotation.x=p?-2.7:-.25,x.armR.rotation.x=p?-2.7:-.25,x.armL.rotation.z=p?.45:.15,x.armR.rotation.z=p?-.45:-.15),x.headGroup.rotation.x=E?-.48:0;let v=p?Math.max(0,Math.sin(e*7.5+M.phase))*.32:0;x.root.position.y=v}}let n=Cs.marbles;if(n){let o=Math.floor(e/2.4)%n.kids.length,a=e%2.4/2.4,r=n.kids[o];n.kids.forEach((g,y)=>{let p=g.mesh.userData;if(y===o){let m=a>.32&&a<.52?-1.45:-.85;p.armR.rotation.x=m,p.armL.rotation.x=-.45,p.headGroup.rotation.x=.35}else p.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,p.armL.rotation.x=-.5,p.headGroup.rotation.x=.28,p.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(r.x-n.center.x)*.62,c=n.center.z+(r.z-n.center.z)*.62,h=n.center.x+(n.center.x-r.x)*.08,f=n.center.z+(n.center.z-r.z)*.08,d=n.center.x+(n.center.x-r.x)*.55,u=n.center.z+(n.center.z-r.z)*.55;if(a<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,f);else if(a<.62){let g=(a-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(f-c)*g),n.targetMarble.position.set(h,.115,f)}else{let g=Math.min(1,(a-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,f),n.targetMarble.position.set(h+(d-h)*y,.115,f+(u-f)*y)}}for(let s of Cs.chickenFights){let o=(e+s.phase)%2.2,a=1.25,r=0,l=0;if(o<1.1){let c=o/1.1;a=1.25-c*.72,r=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(o<1.38){let c=(o-1.1)/.28;a=.53+Math.sin(c*Math.PI)*.12,r=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(o-1.38)/.82;a=.53+c*.72,r=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-a),s.kidB.position.set(s.center.x,0,s.center.z+a),s.kidA.userData.root.position.y=r,s.kidB.userData.root.position.y=r,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function eb(i){ii.barsPlayers=[],ii.ringsPlayer=null,ii.spectators=[];let e=tt&&tt.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Ne(t.u,t.v,i),a=2.26*(t.scale||1.12),r=$t({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=a-.62*l;r.position.set(s.x,c,s.z),r.rotation.y=0,r.userData.armL.rotation.z=-.3,r.userData.armR.rotation.z=.3,st.add(r),ii.barsPlayers.push({mesh:r,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=$t({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,st.add(h),ii.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Ne(n.u,n.v,i),o=n.scale||1,a=s.x-2.4*o,r=s.z,l=1.92*o,c=$t({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,f=l-.62*h;c.position.set(a,f,r),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,st.add(c),ii.barsPlayers.push({mesh:c,baseX:a,baseY:f,baseZ:r,phase:1.7,swingAmp:.85,travelAmp:.35});let d=s.x+1.35*o,u=s.z,g=1.89*o,y=$t({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),p=.98*1.12,m=g-1.6*p;y.position.set(d,m,u),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,st.add(y),ii.ringsPlayer={mesh:y,baseX:d,baseY:m,baseZ:u};let E=$t({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});E.position.set(d+.2,0,u+2.35),E.rotation.y=Math.PI,st.add(E),ii.spectators.push({mesh:E,phase:2.1})}}function tb(i,e){for(let n of ii.barsPlayers){let s=n.mesh.userData,o=Math.sin(e*3.8+n.phase),a=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-a,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=o*n.swingAmp,s.legR.rotation.x=o*n.swingAmp,s.root.rotation.x=-o*.2,s.armL.rotation.x=o*.16,s.armR.rotation.x=o*.16,s.headGroup.rotation.x=o*.12}let t=ii.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,o=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+o*.36,n.legR.rotation.x=-.58-s*.55+o*.36,n.root.rotation.x=o*.16,n.headGroup.rotation.x=-.18}for(let n of ii.spectators){let s=n.mesh.userData,o=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=o*.14,s.armL.rotation.x=-1.6-o*.5,s.armR.rotation.x=-1.6-o*.5,s.headGroup.rotation.x=-.25}}function nb(i){Gn.grannies=[],Gn.iceBuyerKid=null,Gn.coalTrikes=[],Gn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((r,l)=>{let c=tm(r.variant),h=Ne(r.u,r.v,i);c.position.set(h.x,0,h.z),c.rotation.y=r.rotY,st.add(c),Gn.grannies.push({mesh:c,phase:l*1.6})});let t=$t({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Ne(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,st.add(t),Gn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((r,l)=>{let c=Ne(r.u1,r.v1,i),h=Ne(r.u2,r.v2,i),f=Math.hypot(h.x-c.x,h.z-c.z)||1,d=nm(r.shirt);st.add(d),Gn.coalTrikes.push({mesh:d,p1:c,p2:h,totalLen:f,t:r.startT,dir:r.dir,lane:r.lane,speedMps:r.speedMps,phase:l*2})});let o=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((r,l)=>{let c=o[l%o.length],h=l===0||l===6,f=h?$t({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):im({...c,scale:c.isElder?.94:1}),d=Ne(r.u1,r.v1,i),u=Ne(r.u2,r.v2,i),g=Math.hypot(u.x-d.x,u.z-d.z)||1;st.add(f),Gn.pedestrians.push({mesh:f,p1:d,p2:u,totalLen:g,t:r.t,dir:r.dir,lane:r.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function ib(i,e){for(let t of Gn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Gn.iceBuyerKid){let t=Gn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Gn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,o=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,r=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,r)||1,c=-r/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,o+h*t.lane),t.mesh.rotation.y=Math.atan2(a,r);let f=t.mesh.userData;if(f.wheels){let u=n/.44;for(let g of f.wheels)g.rotation.x+=u}let d=Math.sin(e*5.6+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=d*.52,f.legR.rotation.x=-d*.52)}for(let t of Gn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,o=t.p1.z+(t.p2.z-t.p1.z)*t.t,a=(t.p2.x-t.p1.x)*t.dir,r=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(a,r)||1,c=-r/l,h=a/l;t.mesh.position.set(s+c*t.lane,0,o+h*t.lane),t.mesh.rotation.y=Math.atan2(a,r);let f=t.mesh.userData,d=Math.sin(e*5.8+t.phase);f.legL&&f.legR&&(f.legL.rotation.x=d*.48,f.legR.rotation.x=-d*.48),f.armL&&f.armR&&(f.armL.rotation.x=-d*.34,f.armR.rotation.x=d*.28),f.root&&(f.root.position.y=Math.abs(d)*.05)}}function sb(i){$d.length=0;let e=(tt&&tt.buildings||[]).find(a=>a.type==="auditorium");if(!e)return;let t=Ne(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((a,r)=>{let l=a.kind==="child"?$t({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isGirl:!!a.isGirl,hasCap:!!a.hasCap,capHex:a.capHex,scale:.96}):em({shirtHex:a.shirtHex,pantsHex:a.pantsHex,isWoman:!!a.isWoman,scale:1}),c=n+a.dx,h=s+a.dz;l.position.set(c,.14,h);let f=a.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=f,st.add(l),$d.push({mesh:l,role:a.role,baseX:c,baseZ:h,baseRotY:f,phase:r*1.35})})}function ob(i,e){for(let t of $d){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let o=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=o*.24,n.armL.rotation.z=.22+o*.28,n.armR.rotation.z=-.22-o*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}function rb(i){ht.chessPlayers=[],ht.chessSpectators=[],ht.cardPlayers=[],ht.cardSpectators=[],ht.chessTable=null,ht.cardTable=null;let e=(tt&&tt.buildings||[]).find(g=>g.type==="auditorium");if(!e)return;let t=Ne(e.u,e.v,i),n=t.z+e.d/2+8.6,s=t.x-13.6,o=n,a=rm();a.position.set(s,0,o),st.add(a),ht.chessTable=a,[{dx:-1.22,dz:0,rotY:Math.PI/2,shirtHex:15855334,pantsHex:2897990,hatType:"straw",holdFan:!1},{dx:1.22,dz:0,rotY:-Math.PI/2,shirtHex:6056824,pantsHex:2370613,hatType:"cap",holdFan:!1}].forEach((g,y)=>{let p=Xr({shirtHex:g.shirtHex,pantsHex:g.pantsHex,hatType:g.hatType,seated:!0,scale:1.04});p.position.set(s+g.dx,0,o+g.dz),p.rotation.y=g.rotY,st.add(p),ht.chessPlayers.push({mesh:p,side:y,phase:y*1.9})}),[{dx:-.35,dz:-1.42,rotY:.18,shirtHex:7109734,pantsHex:2765628,hatType:"none",holdFan:!0,role:"fan"},{dx:.65,dz:-1.36,rotY:-.35,shirtHex:15130315,pantsHex:3489869,hatType:"cap",holdFan:!1,role:"point"},{dx:.12,dz:1.44,rotY:Math.PI-.1,shirtHex:3889528,pantsHex:2568248,hatType:"straw",holdFan:!1,role:"backhands"}].forEach((g,y)=>{let p=Xr({shirtHex:g.shirtHex,pantsHex:g.pantsHex,hatType:g.hatType,seated:!1,holdFan:g.holdFan,scale:1.02});p.position.set(s+g.dx,0,o+g.dz),p.rotation.y=g.rotY,st.add(p),ht.chessSpectators.push({mesh:p,role:g.role,baseRotY:g.rotY,phase:y*1.7+.4})});let c=t.x+15.2,h=n+.4,f=am();f.position.set(c,0,h),st.add(f),ht.cardTable=f,[{dx:0,dz:-1.26,rotY:0,shirtHex:15723746,pantsHex:2831938,hatType:"none"},{dx:1.26,dz:0,rotY:-Math.PI/2,shirtHex:4942466,pantsHex:2502200,hatType:"cap"},{dx:0,dz:1.26,rotY:Math.PI,shirtHex:7042914,pantsHex:3094594,hatType:"straw"},{dx:-1.26,dz:0,rotY:Math.PI/2,shirtHex:14273460,pantsHex:3160904,hatType:"none"}].forEach((g,y)=>{let p=Xr({shirtHex:g.shirtHex,pantsHex:g.pantsHex,hatType:g.hatType,seated:!0,holdCards:!0,scale:1.04});p.position.set(c+g.dx,0,h+g.dz),p.rotation.y=g.rotY,st.add(p),ht.cardPlayers.push({mesh:p,seat:y,phase:y*1.45})}),[{dx:-1.28,dz:-1.22,rotY:Math.PI*.25,shirtHex:6123130,pantsHex:2831422,hatType:"straw",holdFan:!0},{dx:1.26,dz:1.18,rotY:-Math.PI*.75,shirtHex:15262420,pantsHex:3424333,hatType:"cap",holdFan:!1}].forEach((g,y)=>{let p=Xr({shirtHex:g.shirtHex,pantsHex:g.pantsHex,hatType:g.hatType,seated:!1,holdFan:g.holdFan,scale:1.02});p.position.set(c+g.dx,0,h+g.dz),p.rotation.y=g.rotY,st.add(p),ht.cardSpectators.push({mesh:p,holdFan:g.holdFan,baseRotY:g.rotY,phase:y*2.1+.8})}),ht.chessMoveTimer=0,ht.chessTurn=0,ht.cardMoveTimer=0,ht.cardTurn=0}function ab(i,e){if(ht.chessTable){ht.chessMoveTimer+=i;let t=2.6;ht.chessMoveTimer>=t&&(ht.chessMoveTimer-=t,ht.chessTurn=1-ht.chessTurn);let n=ht.chessMoveTimer/t;ht.chessPlayers.forEach((o,a)=>{let r=o.mesh.userData,l=a===ht.chessTurn;if(r.headGroup.rotation.x=.24+Math.sin(e*1.8+o.phase)*.06,r.headGroup.rotation.y=Math.sin(e*1.2+o.phase)*.14,l&&n>.45&&n<.85){let c=Math.sin((n-.45)/.4*Math.PI);r.armR.rotation.x=-.65-c*.72,r.armL.rotation.x=-.42}else r.armR.rotation.x=-.58+Math.sin(e*2.2+o.phase)*.08,r.armL.rotation.x=-.48});let s=ht.chessTable.userData.activePiece;if(s){let o=ht.chessTurn===0?.14:-.14,a=ht.chessTurn===0?.06:-.06,r=n>.48&&n<.82?Math.sin((n-.48)/.34*Math.PI)*.22:0;s.position.x+=(o-s.position.x)*Math.min(1,i*6),s.position.z+=(a-s.position.z)*Math.min(1,i*6),s.position.y=.935+r}ht.chessSpectators.forEach(o=>{let a=o.mesh.userData;a.headGroup.rotation.x=.28+Math.sin(e*2.1+o.phase)*.08,a.headGroup.rotation.y=Math.sin(e*1.5+o.phase)*.22,o.role==="backhands"?(a.armL.rotation.x=.48,a.armR.rotation.x=.48,a.armL.rotation.z=-.25,a.armR.rotation.z=.25):o.role==="point"?(a.armR.rotation.x=-.95+Math.sin(e*3.2+o.phase)*.24,a.armL.rotation.x=.35):(a.armR.rotation.x=-.75+Math.sin(e*4.5+o.phase)*.25,a.armR.rotation.z=-.18,a.armL.rotation.x=.32)})}if(ht.cardTable){ht.cardMoveTimer+=i;let t=1.65;ht.cardMoveTimer>=t&&(ht.cardMoveTimer-=t,ht.cardTurn=(ht.cardTurn+1)%4);let n=ht.cardMoveTimer/t,s=[[0,-.62],[.62,0],[0,.62],[-.62,0]];ht.cardPlayers.forEach((a,r)=>{let l=a.mesh.userData,c=r===ht.cardTurn;if(l.armL.rotation.x=-.98+Math.sin(e*2.5+a.phase)*.06,l.headGroup.rotation.x=.2+Math.sin(e*2.2+a.phase)*.07,l.headGroup.rotation.y=Math.sin(e*1.9+a.phase)*.24,c&&n>.35&&n<.78){let h=Math.sin((n-.35)/.43*Math.PI);l.armR.rotation.x=-.75-h*.95}else l.armR.rotation.x=-.62+Math.sin(e*3+a.phase)*.1});let o=ht.cardTable.userData.flyingCard;if(o){let a=s[ht.cardTurn],r=n<.45?0:Math.min(1,(n-.45)/.35);o.position.set(a[0]*(1-r),.94+Math.sin(r*Math.PI)*.28,a[1]*(1-r)),o.rotation.y=r*2.4+ht.cardTurn*1.1}ht.cardSpectators.forEach(a=>{let r=a.mesh.userData;r.headGroup.rotation.x=.25,r.headGroup.rotation.y=Math.sin(e*2+a.phase)*.32,a.holdFan?(r.armR.rotation.x=-.78+Math.sin(e*4.8+a.phase)*.28,r.armL.rotation.x=.36):(r.armL.rotation.x=.45,r.armR.rotation.x=.45)})}}var si={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},lb=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],cb=(()=>{let i={};return Object.keys(si).forEach(e=>{i[e]=[]}),lb.forEach(([e,t])=>{let n=si[e],s=si[t];if(!n||!s)return;let o=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:o}),i[t].push({id:e,w:o})}),i})();function Nm(i,e){let t="ew_7",n=1/0;for(let[s,o]of Object.entries(si)){let a=Math.hypot(o.u-i,o.v-e);a<n&&(n=a,t=s)}return t}function hb(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(si).forEach(r=>{t[r]=1/0}),t[i]=0;;){let r=null,l=1/0;for(let c of Object.keys(si))!s.has(c)&&t[c]<l&&(l=t[c],r=c);if(!r||r===e)break;s.add(r);for(let c of cb[r]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=r)}}let o=[],a=e;for(;a&&(o.push(a),a!==i);)a=n[a];return o.reverse(),o.length>0&&o[0]===i?o:[i,e]}function Bm(i){if(!tt)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(tt.buildings||[]).forEach(o=>{if(!o.showPin&&!o.pinLabel&&!o.memory&&!o.userEdited)return;let a=o.userEdited&&(o.customLabel||o.name)||o.pinLabel||o.name;if(!a)return;let r=n[o.id]||Nm(o.u,o.v),l=si[r],c=Ne(l.u,l.v,i),h=Ne(o.u,o.v,i),f=`b_${o.id}`;t.has(f)||(t.add(f),e.push({id:f,label:a,nodeId:r,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(o=>{let a=si[o.nodeId];a&&e.push({id:o.id,label:o.label,nodeId:o.nodeId,standPos:Ne(a.u,a.v,i),lookPos:Ne(o.lookU,o.lookV,i)})}),e}function Cc(i){let e=[...gt.stops];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}i.targetStop&&e.length>1&&e[0].id===i.targetStop.id&&e.push(e.shift()),i.queue=e}function Um(i){return gt.agents.find(e=>e.id===i)||null}function Bc(){if(!tt||!gt.agents.length)return;let i=tt.meta.worldSize||600;gt.stops=Bm(i),gt.agents.forEach(e=>{if(e.targetStop){let t=gt.stops.find(n=>n.id===e.targetStop.id);t&&(e.targetStop.label=t.label)}Cc(e),Ho(e)}),Hs()}function iu(i){if(!i||!gt.stops.length)return;i.queue.length||Cc(i);let e=i.queue.shift();i.queue.length||Cc(i),i.nextPreviewStop=i.queue[0]||null;let t=tt.meta.worldSize||600,n=mc(i.pos.x,i.pos.z,t),s=i.currentNodeId||Nm(n.u,n.v),o=hb(s,e.nodeId),a=[];o.forEach((r,l)=>{let c=si[r];if(!c)return;let h=Ne(c.u,c.v,t);l===0&&Math.hypot(h.x-i.pos.x,h.z-i.pos.z)<2.2||a.push({x:h.x,z:h.z,nodeId:r})}),a.length===0&&a.push({x:e.standPos.x,z:e.standPos.z,nodeId:e.nodeId}),i.targetStop=e,i.path=a,i.pathIdx=0,i.mode="walk",Ho(i),gt.followedId===i.id&&Hs()}function Ho(i){if(!i||!i.pinEl)return;let e=i.targetStop?i.targetStop.label:"大院街区",t=i.mode==="dwell"?"正在":"前往",n=Ts(i.name),s=Ts(e),o=gt.followedId===i.id;i.pinEl.className=`roamer-pin ${i.isAdmin?"is-admin":i.isMine?"is-mine":"is-guest"}${o?" is-followed":""}`,i.isAdmin?i.pinEl.innerHTML=`<span class="roamer-role-tag">${n}</span><span>${t}：${s}</span>`:i.isMine?i.pinEl.innerHTML=`<span class="roamer-role-tag">✨ 我</span><span>${n} · ${t}：${s}</span>`:i.pinEl.innerHTML=`<span class="roamer-role-tag">🚶 老街坊</span><span>${n} · ${t}：${s}</span>`}function Hs(){gt.agents.forEach(Ho);let i=document.getElementById("roamerHud");if(!i)return;let e=gt.followedId?Um(gt.followedId):null;if(!e){i.style.display="none";return}i.style.display="flex";let t=Ts(e.targetStop?e.targetStop.label:"大院街区"),n=Ts(e.nextPreviewStop?e.nextPreviewStop.label:"下一处地标"),s=e.isAdmin?`🚶 ${Ts(e.name)}`:e.isMine?`✨ 我的小人 · ${Ts(e.name)}`:`🚶 老街坊 · ${Ts(e.name)}`,o=e.mode==="dwell"?`<strong>${s}</strong> 正在参观「${t}」· 下一站 ${n}`:`<strong>${s}</strong> 正前往「${t}」`,r=is()?'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="修改我的小人名字/装扮或退出溜达">✏️ 我的小人</button>':'<button id="btnRoamerOpenMine" class="roamer-hud-btn accent" title="起个名字，派自己的小人进大院溜达">✨ 我也来溜达</button>',l=gt.agents.length>1?`<button id="btnRoamerSwitch" class="roamer-hud-btn" title="切换跟拍大院里的下一位小人">🔄 换一位 (${gt.agents.length})</button>`:"";i.innerHTML=`
    <span>${o}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="让TA立刻前往下一个标注地点">⏭️ 去下一站</button>
    ${l}
    ${r}
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="退出跟拍视角">✕ 退出</button>
  `;let c=document.getElementById("btnRoamerNext"),h=document.getElementById("btnRoamerSwitch"),f=document.getElementById("btnRoamerOpenMine"),d=document.getElementById("btnRoamerStop");c&&(c.onclick=()=>{iu(e)}),h&&(h.onclick=()=>{let u=gt.agents.findIndex(y=>y.id===e.id),g=gt.agents[(u+1)%gt.agents.length];g&&Ds(g.id)}),f&&(f.onclick=()=>{Jd()}),d&&(d.onclick=()=>{Ns()})}function Ds(i=Rc){let e=Um(i)||gt.agents[0];if(!e||!e.mesh)return;kt!=="orbit"&&ss("orbit"),ri(),gt.followedId=e.id,kc(e.isMine?"lm_my_roamer":"lm_roamer");let t=e.pos;oi([t.x+24,24,t.z+30],[t.x,1.8,t.z]),Hs();let n=e.name;Gt(`已开始跟着「${n}」溜达！可随时滚轮缩放或中键旋转查看四周`)}function Ns(i=!1){gt.followedId&&(gt.followedId=null,(Ic==="lm_roamer"||Ic==="lm_my_roamer")&&kc(""),Hs(),i||Gt("已退出跟拍，大家会继续在大院里自由溜达"))}function Fm({id:i,name:e,style:t,isAdmin:n=!1,isMine:s=!1,spawnNodeId:o="ew_7",W:a}){let r=Id(n?"admin":t);st.add(r);let l=si[o]||si.ew_7,c=Ne(l.u,l.v,a),h=new F(c.x,0,c.z);r.position.copy(h);let f=document.createElement("button");f.className="roamer-pin",f.title=`点击跟着「${e}」逛大院`,f.onclick=u=>{u.stopPropagation(),Ds(i)},document.body.appendChild(f);let d={id:i,name:e,style:n?"admin":t,isAdmin:n,isMine:s,mesh:r,pinEl:f,pos:h,yaw:0,queue:[],currentNodeId:o,targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,speed:n?7.4:6.3+Math.random()*1.4,animPhase:Math.random()*Math.PI*2};if(Cc(d),n){let u=d.queue.findIndex(g=>g.id==="b_red_auditorium"||g.id==="b_primary_school");if(u>0){let[g]=d.queue.splice(u,1);d.queue.unshift(g)}}return iu(d),d}function Om(i){i&&(i.mesh&&i.mesh.parent&&i.mesh.parent.remove(i.mesh),i.pinEl&&i.pinEl.parentNode&&i.pinEl.parentNode.removeChild(i.pinEl))}function db(i){gt.agents.forEach(Om),gt.agents=[],gt.stops=Bm(i);let e=Fm({id:Rc,name:"小强",style:"admin",isAdmin:!0,isMine:!1,spawnNodeId:"ew_7",W:i});gt.agents.push(e),Bi&&Array.isArray(Bi.roamers)&&km(Bi.roamers)}function km(i=[]){if(!tt)return;let e=tt.meta.worldSize||600,t=(Array.isArray(i)?i:[]).filter(r=>r&&!r.hidden).slice(0,20),n=is();n&&!t.some(r=>r.id===n.id)&&((Array.isArray(i)?i:[]).some(l=>l&&l.id===n.id)||(Jr(null),n=null));let s=n?n.id:null,o=new Set(t.map(r=>r.id)),a=[];gt.agents.forEach(r=>{r.isAdmin||o.has(r.id)?a.push(r):(gt.followedId===r.id&&(gt.followedId=null),Om(r))}),gt.agents=a,t.forEach((r,l)=>{let c=!!(s&&r.id===s);c&&n&&(n.name!==r.name||n.style!==r.style)&&Jr({...n,name:r.name,style:r.style});let h=gt.agents.find(f=>f.id===r.id);if(h){if(h.name=r.name,h.isMine=c,h.style!==r.style){h.style=r.style;let f=h.pos.clone(),d=h.yaw;h.mesh&&h.mesh.parent&&h.mesh.parent.remove(h.mesh);let u=Id(r.style);u.position.copy(f),u.rotation.y=d,st.add(u),h.mesh=u}Ho(h)}else{let f=gm[l%gm.length],d=Fm({id:r.id,name:r.name,style:r.style,isAdmin:!1,isMine:c,spawnNodeId:f,W:e});gt.agents.push(d)}}),zc(),Hs(),ou()}function ub(i,e){let t=(n,s,o)=>{let a=(s-n+Math.PI*3)%(Math.PI*2)-Math.PI;return n+a*Math.min(1,o)};for(let n of gt.agents){let s=n.mesh;if(!s)continue;let o=s.userData,a=n.pos.x,r=n.pos.z,l=e+(n.animPhase||0);if(n.mode==="walk"){let c=n.path[n.pathIdx];if(!c)n.mode="dwell",n.dwellTimer=3.6+Math.random()*1.4,Ho(n),gt.followedId===n.id&&Hs();else{let h=c.x-n.pos.x,f=c.z-n.pos.z,d=Math.hypot(h,f),u=n.speed*i;if(d<=u+.35)n.pos.x=c.x,n.pos.z=c.z,c.nodeId&&(n.currentNodeId=c.nodeId),n.pathIdx++,n.pathIdx>=n.path.length&&(n.mode="dwell",n.dwellTimer=3.8+Math.random()*1.4,Ho(n),gt.followedId===n.id&&Hs());else{n.pos.x+=h/d*u,n.pos.z+=f/d*u;let y=Math.atan2(h,f);n.yaw=t(n.yaw,y,i*8)}let g=Math.sin(l*7.2);o.legL&&o.legR&&(o.legL.rotation.x=g*.52,o.legR.rotation.x=-g*.52),o.armL&&o.armR&&(o.armL.rotation.x=-g*.42,o.armR.rotation.x=g*.42,o.armR.rotation.z=0),o.headGroup&&(o.headGroup.rotation.y=Math.sin(l*1.6)*.14),o.root&&(o.root.position.y=Math.abs(g)*.08)}}else{if(n.dwellTimer-=i,n.targetStop&&n.targetStop.lookPos){let c=n.targetStop.lookPos.x-n.pos.x,h=n.targetStop.lookPos.z-n.pos.z;Math.hypot(c,h)>.5&&(n.yaw=t(n.yaw,Math.atan2(c,h),i*5))}if(o.legL&&o.legR&&(o.legL.rotation.x*=.85,o.legR.rotation.x*=.85),o.armL&&o.armR){o.armL.rotation.x*=.85;let c=Math.max(0,Math.sin(l*1.8));o.armR.rotation.x=-.35-c*.55}o.headGroup&&(o.headGroup.rotation.y=Math.sin(l*2.1)*.42),o.root&&(o.root.position.y=Math.sin(l*2.5)*.025),n.dwellTimer<=0&&iu(n)}if(s.position.copy(n.pos),s.rotation.y=n.yaw,o.ring){let c=1+Math.sin(l*3.4)*.1;o.ring.scale.setScalar(c)}if(gt.followedId===n.id&&kt==="orbit"){let c=n.pos.x-a,h=n.pos.z-r;on?(on.endPos.x+=c,on.endPos.z+=h,on.endLook.x+=c,on.endLook.z+=h):(Ct.position.x+=c,Ct.position.z+=h,Ft.target.x+=c,Ft.target.z+=h)}}}var Ui=document.getElementById("roamerLoginOverlay"),xm=document.getElementById("closeRoamerModalBtn"),Ec=document.getElementById("roamerModalTitle"),Mc=document.getElementById("roamerModalSub"),gi=document.getElementById("roamerNameInput"),Pc=document.getElementById("roamerStyleGrid"),es=document.getElementById("btnRoamerSave"),To=document.getElementById("btnRoamerFollowMine"),ts=document.getElementById("btnRoamerLeave"),Sc=["blue","red","orange","purple","khaki","green"],Do="blue",Co=!1;function zm(){Pc&&(Pc.innerHTML=Sc.map(i=>{let e=bs[i];return`
      <button type="button" class="roamer-style-chip ${i===Do?"active":""}" data-rstyle="${i}">
        <span class="roamer-style-swatch" style="background:${e.badgeBg}"></span>
        <span>${e.label}</span>
      </button>
    `}).join(""))}function Jd(){if(!Ui)return;let i=is();if(i)Ec&&(Ec.textContent=`🚶 我的小人「${i.name}」正在大院溜达`),Mc&&(Mc.textContent="你可以随时给自己的小人改名、换装扮，或退出溜达让TA回家休息"),gi&&(gi.value=i.name||""),Do=Sc.includes(i.style)?i.style:"blue",es&&(es.textContent="💾 保存修改"),To&&(To.style.display="inline-flex"),ts&&(ts.style.display="inline-flex");else{if(Ec&&(Ec.textContent="🚶 报到入园 · 起个名字去溜达"),Mc&&(Mc.textContent="起个名字登录后，大院里就会多出一个属于你的小人到处串门溜达"),gi){let e=document.getElementById("ugcHomeName");gi.value=e&&e.value.trim()?e.value.trim().slice(0,12):""}Do=Sc[Math.floor(Math.random()*Sc.length)],es&&(es.textContent="🚶 登录并出发溜达"),To&&(To.style.display="none"),ts&&(ts.style.display="none")}zm(),Ui.classList.add("open"),setTimeout(()=>{gi&&gi.focus()},60)}function Bs(){Ui&&Ui.classList.remove("open")}Pc&&Pc.addEventListener("click",i=>{let e=i.target.closest("[data-rstyle]");e&&(Do=e.getAttribute("data-rstyle"),zm())});xm&&(xm.onclick=Bs);Ui&&Ui.addEventListener("click",i=>{i.target===Ui&&Bs()});window.addEventListener("keydown",i=>{i.key==="Escape"&&Ui&&Ui.classList.contains("open")&&Bs()});To&&(To.onclick=()=>{let i=is();Bs(),i&&Ds(i.id)});es&&(es.onclick=async()=>{if(Co)return;let i=gi?gi.value.trim():"";if(i.length<1||i.length>12){Gt("请给自己起个名字（1~12个字）"),gi&&gi.focus();return}let e=is();Co=!0,es.disabled=!0;try{if(e){let t=await fetch(`/api/ugc/roamer/${encodeURIComponent(e.id)}`,{method:"PUT",headers:{"Content-Type":"application/json","X-Owner-Token":e.editToken},body:JSON.stringify({name:i,style:Do})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"修改失败");Jr({...e,name:n.item.name,style:n.item.style}),await Qt.reload(!0),Bs(),Ds(e.id),Gt(`已更新你的溜达小人「${n.item.name}」！`)}else{let t=await fetch("/api/ugc/roamer",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:i,style:Do})}),n=await t.json();if(!t.ok||!n.ok)throw new Error(n.error||"入园失败");Jr({id:n.item.id,name:n.item.name,style:n.item.style,editToken:n.editToken}),await Qt.reload(!0),Bs(),Ds(n.item.id),Gt(`欢迎「${n.item.name}」进院！你的专属小人已经出发溜达啦`)}}catch(t){Gt(`操作失败：${t.message}`)}finally{Co=!1,es.disabled=!1}});ts&&(ts.onclick=async()=>{let i=is();if(!(!i||Co)&&window.confirm(`确认让你的小人「${i.name}」退出大院溜达吗？`)){Co=!0,ts.disabled=!0;try{let e=await fetch(`/api/ugc/roamer/${encodeURIComponent(i.id)}`,{method:"DELETE",headers:{"X-Owner-Token":i.editToken}});if(e.status!==404){let t=await e.json().catch(()=>({}));if(!e.ok||!t.ok)throw new Error(t.error||"退出失败")}Jr(null),gt.followedId===i.id&&Ns(!0),await Qt.reload(!0),Bs(),Gt(`「${i.name}」已回家休息，欢迎随时再来大院溜达！`)}catch(e){Gt(`退出失败：${e.message}`)}finally{Co=!1,ts.disabled=!1}}});function fb(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new Yt;t.setAttribute("position",new cn(e,3));let n=new lo({color:16777215,size:2.3,transparent:!0,opacity:.85});ns=new er(t,n),ns.visible=!1,Vn.add(ns)}function su(i,e=!1){Nc=i,document.querySelectorAll(".season-btn").forEach(o=>{o.classList.toggle("active",o.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;Vn.background.setHex(n.sky),Vn.fog.color.setHex(n.sky),Vn.fog.density=n.fogDensity,Hn.color.setHex(n.sunColor),Hn.intensity=n.sunInt,Hn.position.set(...n.sunPos),bc.color.setHex(n.hemiSky),bc.groundColor.setHex(n.hemiGround),bc.intensity=n.hemiInt,Wd&&Wd.material.color.setHex(n.snow?15199730:15196105),jt.litMaterials.forEach(o=>{o.emissiveIntensity=n.emissive}),jt.lampCones.forEach(o=>{o.visible=n.emissive>=.3}),Yd.forEach(o=>{o.emissiveIntensity=n.emissive}),qd.forEach(o=>{o.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];jt.foliageMaterials.forEach((o,a)=>{n.foliageMode==="autumn"?o.color.setHex(s[a%s.length]):n.foliageMode==="winter"?o.color.setHex(9346451):n.foliageMode==="dusk"?o.color.setHex(4613698):o.color.setHex(o.userData.summerColor||5800523)}),jt.snowMeshes.forEach(o=>{o.visible=n.snow}),ns&&(ns.visible=n.snow),tu&&tu.setSeason(i),e||Gt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var Kr=document.getElementById("pinLayer"),Kd=[];function Gm(i,e){let t=0,n=0,s=o=>{let a=performance.now();a-n<260||(n=a,t=0,e(o))};i.addEventListener("dblclick",o=>{o.stopPropagation(),s(o)}),i.addEventListener("click",o=>{o.stopPropagation();let a=performance.now();a-t<=480&&a-n>=260?s(o):t=a})}function Uc(){if(Kr.querySelectorAll(".memory-pin").forEach(e=>e.remove()),Kd.length=0,!tt)return;let i=tt.meta.worldSize||600;tt.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.title="双击查看建筑记忆或填写标注",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,Gm(n,()=>{kt==="ugc"?Qt.handleMapPick({u:e.u,v:e.v,y:(e.height||4)+.5,buildingName:e.name}):(ea(e),eu(e))}),Kr.appendChild(n);let{x:s,z:o}=Ne(e.u,e.v,i);Kd.push({el:n,pos:new F(s,(e.height||10)+5.5,o),building:e})})}function pb(i){for(Bi=i||{homes:[],props:[]};ws.children.length;)ws.remove(ws.children[0]);if(wc.forEach(t=>{t.el&&t.el.parentNode&&t.el.parentNode.removeChild(t.el)}),wc.length=0,!tt)return;let e=tt.meta.worldSize||600;(Bi.props||[]).forEach(t=>{if(t.hidden)return;let n=sm(t,e,jt);ws.add(n)}),(Bi.homes||[]).forEach(t=>{if(t.hidden)return;let n=om(t,e);ws.add(n);let s=wo(t.avatar),o=document.createElement("button");o.className="home-pin";let a=t.address?`${t.name} · ${t.address}`:t.name;o.title="双击查看或修改家庭标注",o.innerHTML=`<span class="home-pin-av" style="background:${s.bg}">${s.emoji}</span><span>${a}</span>`,Gm(o,()=>{Qt.openHomeDetail(t);let{x:c,z:h}=Ne(t.u,t.v,e);oi([c+28,28,h+34],[c,(t.y||4)*.6,h])}),Kr.appendChild(o);let{x:r,z:l}=Ne(t.u,t.v,e);wc.push({el:o,pos:new F(r,(Number(t.y)||4.2)+2.6,l),item:t})}),km(Bi.roamers||[]),su(Nc,!0),ou()}function mb(){let i=window.innerWidth,e=window.innerHeight,t=new F;for(let n of gt.agents)if(!(!n.pinEl||!n.mesh))if(kt!=="orbit"&&kt!=="ugc")n.pinEl.style.display="none";else if(t.set(n.pos.x,4.4,n.pos.z).project(Ct),t.z>1)n.pinEl.style.display="none";else{let s=(t.x*.5+.5)*i,o=(-t.y*.5+.5)*e;s<-120||s>i+120||o<-40||o>e+40?n.pinEl.style.display="none":(n.pinEl.style.display="flex",n.pinEl.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${o.toFixed(1)}px)`)}if(!Hm){Kr.style.display="none";return}Kr.style.display="block";for(let n of Kd){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,o=(-t.y*.5+.5)*e;s<-80||s>i+80||o<-40||o>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${o.toFixed(1)}px)`)}for(let n of wc){if(t.copy(n.pos).project(Ct),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,o=(-t.y*.5+.5)*e;s<-100||s>i+100||o<-40||o>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${o.toFixed(1)}px)`)}}var Wn=document.getElementById("memoryCard"),Is=document.getElementById("photoLightbox"),gb=document.getElementById("lightboxImg"),xb=document.getElementById("lightboxCaption"),pn=null,wn=[],xi=0;function Fc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),o=document.getElementById("memThumbBar"),a=wn[xi]||wn[0];i.src=a.src,e.textContent=a.caption||"老社区实拍记忆";let r=wn.length>1;t.style.display=r?"block":"none",n.style.display=r?"block":"none",s.style.display=r?"inline-block":"none",s.textContent=`${xi+1} / ${wn.length}`,o.innerHTML="",o.style.display=r?"flex":"none",r&&wn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===xi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{xi=c,Fc()},o.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{wn.length<=1||(xi=(xi-1+wn.length)%wn.length,Fc())};document.getElementById("btnNextPhoto").onclick=()=>{wn.length<=1||(xi=(xi+1)%wn.length,Fc())};document.getElementById("memPhoto").onclick=()=>{let i=wn[xi];i&&(gb.src=i.src,xb.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,Is.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>Is.classList.remove("open");Is.addEventListener("click",i=>{i.target===Is&&Is.classList.remove("open")});function ea(i){pn=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Wn.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?wn=e.photos:e.photo?wn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:wn=[],xi=0,t&&(t.style.display=wn.length>0?"block":"none"),wn.length>0&&Fc();let n=document.getElementById("memAdminBar"),s=document.getElementById("btnMemAdminDelPin"),o=!!sessionStorage.getItem("hhht_guestbook_admin_token");if(n&&(n.style.display=o?"flex":"none"),s){let a=!!(i.showPin||i.pinLabel);s.textContent=a?"🗑️ 删除此气泡标签":"🏷️ 恢复气泡标签"}Wn.classList.add("open")}var ym=document.getElementById("btnMemAdminRename"),_m=document.getElementById("btnMemAdminDelPin");ym&&(ym.onclick=async()=>{if(!pn)return;let i=pn.pinLabel||pn.name||"",e=window.prompt("请输入新的建筑标签名称（1~20字）：",i);if(e===null)return;let t=e.trim();if(!t||t.length>20){Gt("标签名称需为 1~20 字");return}await Zm(pn.id,t)&&ea(pn)});_m&&(_m.onclick=async()=>{if(!pn)return;if(!!(pn.showPin||pn.pinLabel)){if(!window.confirm(`确认删除地图上「${pn.pinLabel||pn.name}」的气泡标签吗？（全院生效，随时可在管理台恢复）`))return;await qm(pn.id)&&(Wn.classList.remove("open"),ri())}else await $m(pn.id)&&ea(pn)});document.getElementById("closeMemoryBtn").onclick=()=>{Wn.classList.remove("open"),ri()};window.addEventListener("keydown",i=>{i.key==="Escape"&&(Is.classList.contains("open")?Is.classList.remove("open"):Wn.classList.contains("open")?Wn.classList.remove("open"):kt==="ugc"&&ss("orbit"),Qt.closeDetail())});var Em=document.getElementById("btnMarkHomeHere");Em&&(Em.onclick=()=>{let i=pn;Wn.classList.remove("open"),ss("ugc"),i&&Qt.handleMapPick({u:i.u,v:i.v,y:(i.height||4)+.5,buildingName:i.name})});function ri(){Dm=null,$r&&(Vn.remove($r),$r=null)}function jr(i){ri(),Dm=i;let e=Tc.get(i);e&&($r=new Tr(e,14175285),Vn.add($r))}var Ss=new vr,Po=new Re,Io={x:0,y:0,button:-1},yi=new Map,Qr=!1,So=0;function Vm(){Ns(!0),kt==="walk"&&ss("orbit"),ri(),kc("lm_all"),oi([12,565,445],[12,0,-4]),Gt("已显示全院全景")}Vt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});Vt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});Vt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});Vt.domElement.addEventListener("pointerdown",i=>{if(on=null,Io={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(yi.set(i.pointerId,{x:i.clientX,y:i.clientY}),yi.size>=2){Qr=!0,be.dragging=!1;let e=Array.from(yi.values());So=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else Qr=!1,kt==="walk"&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY);return}kt==="walk"&&(i.button===0||i.button===1)&&(be.dragging=!0,be.lastX=i.clientX,be.lastY=i.clientY)});Vt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&yi.has(i.pointerId)&&(yi.set(i.pointerId,{x:i.clientX,y:i.clientY}),kt==="walk"&&yi.size===2)){let e=Array.from(yi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(So>0&&Math.abs(t-So)>1.5){let n=So/Math.max(10,t);be.firstPerson?be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov*n)):be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*n)),So=t}return}if(kt==="walk"&&be.dragging){let e=i.clientX-be.lastX,t=i.clientY-be.lastY;be.lastX=i.clientX,be.lastY=i.clientY,be.yaw-=e*.0055,be.pitch=Math.max(-.55,Math.min(.35,be.pitch-t*.0035))}});var Wm=i=>{i.pointerType==="touch"?(yi.delete(i.pointerId),yi.size<2&&(So=0),yi.size===0&&(be.dragging=!1,setTimeout(()=>{Qr=!1},120))):be.dragging=!1,i.button===2&&Io.button===2&&Math.hypot(i.clientX-Io.x,i.clientY-Io.y)<=8&&i.target===Vt.domElement&&Vm()};window.addEventListener("pointerup",Wm);window.addEventListener("pointercancel",Wm);var jd=0,Mm=0,bm=0,Qd=0;function Xm(i,e){let t=performance.now();t-Qd<260||(Qd=t,jd=0,yb(i,e))}Vt.domElement.addEventListener("dblclick",i=>{i.button!==0||Qr||Xm(i.clientX,i.clientY)});function yb(i,e){if(document.body.classList.contains("is-zen-preview"))return;let t=Vt.domElement.getBoundingClientRect();if(Po.x=(i-t.left)/t.width*2-1,Po.y=-((e-t.top)/t.height)*2+1,Ss.setFromCamera(Po,Ct),kt==="ugc"){if(Qt.getActiveTab()==="home"){let r=Ss.intersectObjects(Qi.children,!0);if(r.length>0){let l=r[0].object;for(;l&&!l.userData.kind;)l=l.parent;if(l&&l.userData.kind==="building"){let c=l.userData.item,h=r[0].point,{u:f,v:d}=mc(h.x,h.z,tt.meta.worldSize);jr(c.id),Qt.handleMapPick({u:f,v:d,y:(c.height||4)+.4,buildingName:c.name});return}}}let a=Ss.intersectObjects(Zt.children,!0);if(a.length>0){let r=a[0].point,{u:l,v:c}=mc(r.x,r.z,tt.meta.worldSize);if(Qt.handleMapPick({u:l,v:c,y:.4,buildingName:""}))return}return}let n=Ss.intersectObjects(ws.children,!0);if(n.length>0){let o=n[0].object;for(;o&&!o.userData.kind;)o=o.parent;if(o&&o.userData.kind==="ugc_home"){Wn.classList.remove("open"),Qt.openHomeDetail(o.userData.item);return}if(o&&o.userData.kind==="ugc_prop"){Wn.classList.remove("open"),Qt.openPropDetail(o.userData.item);return}}let s=Ss.intersectObjects(Qi.children,!0);if(s.length>0){let o=s[0].object;for(;o&&!o.userData.kind;)o=o.parent;if(o&&o.userData.kind==="building"){let a=o.userData.item;Qt.closeDetail(),jr(a.id),ea(a);return}}}Vt.domElement.addEventListener("click",i=>{if(i.button!==0||Qr||Math.hypot(i.clientX-Io.x,i.clientY-Io.y)>9)return;let e=performance.now();if(e-jd<=480&&e-Qd>=260&&Math.hypot(i.clientX-Mm,i.clientY-bm)<=24){Xm(i.clientX,i.clientY);return}if(jd=e,Mm=i.clientX,bm=i.clientY,kt==="orbit"&&(ri(),Qt.closeDetail()),kt==="walk"){let n=Vt.domElement.getBoundingClientRect();Po.x=(i.clientX-n.left)/n.width*2-1,Po.y=-((i.clientY-n.top)/n.height)*2+1,Ss.setFromCamera(Po,Ct);let s=Ss.intersectObjects(Zt.children,!0);if(s.length>0){let o=s[0].point,a=tt.meta.worldSize/2-8;be.targetPoint=new F(Math.max(-a,Math.min(a,o.x)),0,Math.max(-a,Math.min(a,o.z)))}}});var _b=document.getElementById("walkHint");function ss(i){if(i!=="orbit"&&Ns(!0),kt=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),Qt.show(i==="ugc"),_b.style.display=i==="walk"?"flex":"none",i==="walk")Ft.enabled=!1,Wn.classList.remove("open"),Qt.closeDetail(),ri(),be.mesh&&(be.mesh.visible=!be.firstPerson,be.mesh.position.copy(be.pos)),Gt("已进入大院漫步！WASD或方向键行走，拖拽转视角，滚轮或双指缩放");else{Ft.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-e)>.1&&(Ct.fov=e,Ct.updateProjectionMatrix()),be.targetPoint=null,be.mesh&&(be.mesh.visible=!1),i==="ugc"?(Wn.classList.remove("open"),Qt.closeDetail(),Gt("🏡 标注我家或选小物件，直接点击 3D 大院即可挂门牌 / 装扮！")):ri()}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>ss(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(be.firstPerson=!be.firstPerson,be.mesh&&kt==="walk"&&(be.mesh.visible=!be.firstPerson),!be.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(Ct.fov-i)>.1&&(Ct.fov=i,Ct.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=be.firstPerson?"切第三人称小人":"切第一人称视角"};function Oc(i){if(kt==="walk")if(be.firstPerson)be.targetFpFov=Math.max(22,Math.min(72,be.targetFpFov+i*5));else{let e=i>0?1.22:.82;be.targetCamDist=Math.max(6,Math.min(95,be.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>Oc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>Oc(1);Vt.domElement.addEventListener("wheel",i=>{if(on=null,kt!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&Oc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!0,be.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!0,be.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!0,be.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!0,be.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(be.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(be.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(be.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(be.keys.d=!1)});function oi(i,e){if(kt==="walk"){be.pos.set(e[0],0,e[2]+18),be.targetPoint=null;return}on={startPos:Ct.position.clone(),endPos:new F(...i),startLook:Ft.target.clone(),endLook:new F(...e),t:0}}function eu(i,e=!0){if(!i)return;let{x:t,z:n}=Ne(i.u,i.v,tt.meta.worldSize),s=i.height||8,o=Math.max(i.w||18,i.d||14),a=Math.max(30,Math.min(115,o*.95+16)),r=Math.max(18,Math.min(68,o*.45+10)),l=Math.max(22,Math.min(82,s+o*.55+10));oi([t+r,l,n+a],[t,s*.42,n]),e&&kt!=="walk"&&jr(i.id)}var Ic="lm_all";function kc(i){Ic=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function zc(){let i=document.getElementById("landmarkBar");if(!i||!tt)return;i.innerHTML="";let e=tt.buildings||[],t=new Map(e.map(o=>[o.id,o])),n=new Set,s=(o,a,r,l,c,h="")=>{let f=document.createElement("button");f.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Ic===o?" active":""),f.dataset.lmId=o,f.title=r,f.innerHTML=`<span>${a}</span><span>${r}</span>`,f.onclick=()=>{o!=="lm_roamer"&&o!=="lm_my_roamer"&&Ns(!0),kc(o),f.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(f)};(tt.landmarks||[]).forEach((o,a)=>{let r=o.name,l=null;if(o.buildingId){if(l=t.get(o.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(r=l.customLabel||l.name||o.name)}if(s(o.id,o.icon||"📍",r,!!(l&&l.userEdited),()=>{if(o.dynamicTarget==="bus"&&(ri(),Lo.length>0)){let c=Lo[0].mesh.position;oi([c.x+30,22,c.z+34],[c.x,2.2,c.z]),Gt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=o.u!==void 0&&(Math.abs(l.u-o.u)>.004||Math.abs(l.v-o.v)>.004);if(!o.usePresetView||c||l.userEdited){eu(l,!0);return}oi(o.cam,o.look),kt!=="walk"&&jr(l.id);return}ri(),oi(o.cam,o.look)}),a===0){s("lm_roamer","🚶","跟着小强溜达",!1,()=>{gt.followedId===Rc?Ns():Ds(Rc)},"is-roamer");let c=is(),h=c?`我的小人·${c.name.length>5?c.name.slice(0,5)+"…":c.name}`:"我也来溜达";s("lm_my_roamer",c?"🎒":"✨",h,!1,()=>{let f=is();f?gt.followedId===f.id?Jd():Ds(f.id):Jd()},"is-my-roamer")}}),e.forEach(o=>{if(!o.userEdited||n.has(o.id))return;let a=o.customLabel||o.memory&&o.memory.title||o.name||"标注建筑",r=a.length>10?a.slice(0,10)+"…":a,l=`lm_custom_${o.id}`;s(l,"📌",r,!0,()=>{eu(o,!0)})})}var Ls=document.getElementById("landmarkBar"),vm=document.getElementById("lmScrollLeft"),wm=document.getElementById("lmScrollRight");vm&&Ls&&(vm.onclick=()=>{Ls.scrollBy({left:-260,behavior:"smooth"})});wm&&Ls&&(wm.onclick=()=>{Ls.scrollBy({left:260,behavior:"smooth"})});Ls&&Ls.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),Ls.scrollLeft+=i.deltaY*.9)},{passive:!1});var Lc=document.getElementById("toggleSat");function Eb(){if(!mn||!mn.userData||mn.userData.satLoaded)return;mn.userData.satLoaded=!0;let e=new xr().load(mn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=ut,e.anisotropy=4,mn.material.map=e,mn.material.needsUpdate=!0}function Ym(){let i=vc&&Zr>.01;Lc&&(Lc.checked=i),mn&&(i&&Eb(),mn.material.opacity=Zr,mn.visible=i)}Lc&&Lc.addEventListener("change",i=>{vc=i.target.checked,vc&&Zr<=.01&&(Zr=.52),Ym(),Gt(vc?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>su(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{Hm=i.target.checked});var Tm=document.getElementById("toggleBillboards");Tm&&Tm.addEventListener("change",i=>{Gd=i.target.checked,jt.billboards.forEach(e=>{e.visible=Gd})});var Sm=null;function Gt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Sm),Sm=setTimeout(()=>e.classList.remove("show"),2600)}function ou(){if(!tt)return;let i=(Bi.homes||[]).filter(s=>!s.hidden).length,e=(Bi.props||[]).filter(s=>!s.hidden).length,t=gt.agents.length||1,n=document.getElementById("statsText");n&&(n.textContent=`建筑 ${tt.buildings.length} 栋 · 标注 ${i} 户 · 物件 ${e} 件 · 溜达 ${t} 人`)}function Mb(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(a=>!n.has(a.id));let o=new Map(t.buildings.map((a,r)=>[a.id,r]));return Object.entries(s).forEach(([a,r])=>{!r||typeof r!="object"||(o.has(a)?t.buildings[o.get(a)]=r:t.buildings.push(r))}),t}var Qt=hm({showToast:Gt,onUgcChanged:i=>pb(i),onCloseMode:()=>ss("orbit"),onOpenUgcMode:()=>ss("ugc"),onLocateUV:(i,e)=>{if(!tt)return;let{x:t,z:n}=Ne(i,e,tt.meta.worldSize||566);oi([t+28,30,n+34],[t,3,n])}});async function ru(){let i=sessionStorage.getItem("hhht_guestbook_admin_token")||"";if(!i)return Gt("请先登录管理员后台后再操作"),!1;if(!tt||!_i)return!1;let e=new Map((_i.buildings||[]).map(r=>[r.id,r])),t=new Set((tt.buildings||[]).map(r=>r.id)),n={};(tt.buildings||[]).forEach(r=>{let l=e.get(r.id);(!l||JSON.stringify(r)!==JSON.stringify(l))&&(n[r.id]=r)});let s=(_i.buildings||[]).filter(r=>!t.has(r.id)).map(r=>r.id),o=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify({overrides:{version:1,buildings:n,deletedIds:s}})}),a=await o.json().catch(()=>({}));if(!o.ok||!a.ok)return Gt(`云端同步失败：${a.error||o.status}`),!1;try{localStorage.setItem(zd,JSON.stringify(tt))}catch{}return!0}function bb(){if(!tt)return[];let i=new Map((_i&&_i.buildings||[]).map(t=>[t.id,t])),e=[];return(tt.buildings||[]).forEach(t=>{let n=i.get(t.id),s=!!(t.showPin||t.pinLabel),o=!!(n&&(n.showPin||n.pinLabel));!s&&!o||e.push({id:t.id,label:t.pinLabel||n&&n.pinLabel||t.name,name:t.name,zone:t.zone||"",u:t.u,v:t.v,visible:s})}),e.sort((t,n)=>Number(n.visible)-Number(t.visible)),e}async function qm(i){if(!tt)return!1;let e=(tt.buildings||[]).find(s=>s.id===i);if(!e)return!1;let t={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!1,e.pinLabel="",await ru()?(Uc(),Bc(),Gt(`已删除建筑标签「${t.pinLabel||e.name}」（全院已同步）`),!0):(e.showPin=t.showPin,e.pinLabel=t.pinLabel,!1)}async function $m(i){if(!tt)return!1;let e=(tt.buildings||[]).find(o=>o.id===i);if(!e)return!1;let t=(_i&&_i.buildings||[]).find(o=>o.id===i),n={showPin:e.showPin,pinLabel:e.pinLabel};return e.showPin=!0,e.pinLabel=t&&t.pinLabel||e.name||"标注建筑",await ru()?(Uc(),Bc(),Gt(`已恢复显示建筑标签「${e.pinLabel}」（全院已同步）`),!0):(e.showPin=n.showPin,e.pinLabel=n.pinLabel,!1)}async function Zm(i,e){if(!tt)return!1;let t=(tt.buildings||[]).find(o=>o.id===i);if(!t)return!1;let n={name:t.name,pinLabel:t.pinLabel,showPin:t.showPin,customLabel:t.customLabel,userEdited:t.userEdited};return t.showPin=!0,t.pinLabel=e,t.name=e,t.customLabel=e,t.userEdited=!0,t.memory&&(t.memory.title=e),await ru()?(Uc(),zc(),Bc(),Gt(`已将标签改名为「${e}」（全院已同步）`),!0):(Object.assign(t,n),!1)}var FT=dm({showToast:Gt,onAdminDataChanged:()=>Qt.reload(!0),onLocateUV:(i,e)=>{if(!tt)return;let{x:t,z:n}=Ne(i,e,tt.meta.worldSize||566);oi([t+28,30,n+34],[t,3,n])},getBuildingPins:bb,onDeleteBuildingPin:qm,onRestoreBuildingPin:$m,onRenameBuildingPin:Zm,onAdminAuthChanged:()=>{pn&&Wn.classList.contains("open")&&ea(pn)}}),tu=fm({showToast:Gt}),Rm=new wr,Od=0;function Jm(){var t;requestAnimationFrame(Jm);let i=Math.min(.05,Rm.getDelta()),e=Rm.getElapsedTime();if(on){on.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,on.t),3);Ct.position.lerpVectors(on.startPos,on.endPos,n),Ft.target.lerpVectors(on.startLook,on.endLook,n),on.t>=1&&(on=null)}if(kt==="walk"){let n=24*i,s=new F(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),o=new F(Math.cos(be.yaw),0,-Math.sin(be.yaw)),a=new F;be.keys.w&&a.add(s),be.keys.s&&a.sub(s),be.keys.a&&a.sub(o),be.keys.d&&a.add(o);let r=!1;if(a.lengthSq()>0)a.normalize().multiplyScalar(n),be.pos.add(a),be.mesh.rotation.y=Math.atan2(a.x,a.z),r=!0;else if(be.targetPoint){let c=be.targetPoint.clone().sub(be.pos),h=c.length();h<1.2?be.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),be.pos.add(c),be.yaw=Math.atan2(-c.x,-c.z),be.mesh.rotation.y=Math.atan2(c.x,c.z),r=!0)}if(be.mesh&&be.mesh.userData&&be.mesh.userData.legL){let c=be.mesh.userData,h=r?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=tt==null?void 0:tt.meta)==null?void 0:t.worldSize)||600)/2-8;if(be.pos.x=Math.max(-l,Math.min(l,be.pos.x)),be.pos.z=Math.max(-l,Math.min(l,be.pos.z)),be.mesh&&be.mesh.position.copy(be.pos),be.firstPerson){be.fpFov+=(be.targetFpFov-be.fpFov)*Math.min(1,i*10),Math.abs(Ct.fov-be.fpFov)>.05&&(Ct.fov=be.fpFov,Ct.updateProjectionMatrix()),Ct.position.set(be.pos.x,3.2,be.pos.z);let c=new F(be.pos.x-Math.sin(be.yaw)*20,3.2+Math.sin(be.pitch)*14,be.pos.z-Math.cos(be.yaw)*20);Ct.lookAt(c)}else{be.camDist+=(be.targetCamDist-be.camDist)*Math.min(1,i*10);let c=be.camDist,f=c*.48+1.4-be.pitch*(c*.55);Ct.position.set(be.pos.x+Math.sin(be.yaw)*c,Math.max(2.6,f),be.pos.z+Math.cos(be.yaw)*c),Ct.lookAt(be.pos.x,3,be.pos.z)}}else Ft.update();for(let n of qr){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,o,a,r,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,o=l[0].z+(l[1].z-l[0].z)*n.t,a=(l[1].x-l[0].x)*n.dir,r=(l[1].z-l[0].z)*n.dir;else{let u=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&u>n.segLens[g];)u-=n.segLens[g],g++;let y=n.segLens[g]>0?u/n.segLens[g]:0,p=l[g],m=l[g+1];s=p.x+(m.x-p.x)*y,o=p.z+(m.z-p.z)*y,a=(m.x-p.x)*n.dir,r=(m.z-p.z)*n.dir}let c=Math.hypot(a,r)||1,h=-r/c,f=a/c;n.mesh.position.set(s+h*n.laneOffset,0,o+f*n.laneOffset),n.mesh.rotation.y=Math.atan2(a,r);let d=n.mesh.userData;if(d){if(d.isCyclist){let u=e*9+n.laneOffset;if(d.wheels)for(let g of d.wheels)g.rotation.x+=i*16;d.legL&&d.legR&&(d.legL.rotation.x=-.35+Math.sin(u)*.48,d.legR.rotation.x=-.35-Math.sin(u)*.48)}else if(d.legL&&d.legR){let u=Math.sin(e*6+n.t*15)*.46;d.legL.rotation.x=u,d.legR.rotation.x=-u,d.armL&&d.armR&&(d.armL.rotation.x=-u*.72,d.armR.rotation.x=u*.72)}}}if(XM(i,e),qM(i,e),ZM(i,e),KM(i,e),QM(i,e),tb(i,e),ib(i,e),ob(i,e),ab(i,e),ub(i,e),Od+=i,Od>.42&&jt.smokeEmitters.length>0){Od=0;for(let n of jt.smokeEmitters){let s=new S(new fn(2.1,1),new B({color:Nc==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),Vd.add(s),_c.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=_c.length-1;n>=0;n--){let s=_c[n];if(s.age+=i,s.age>=s.life){Vd.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),_c.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let o=s.age/s.life;s.mesh.scale.setScalar(1+o*2.8),s.mesh.material.opacity=.72*(1-o)}if(jt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),ns&&ns.visible){let n=ns.geometry.attributes.position;for(let s=0;s<n.count;s++){let o=n.getY(s)-18*i,a=n.getX(s)+Math.sin(e+s)*4*i;o<0&&(o=210),n.setXY(s,a,o)}n.needsUpdate=!0}mb(),Vt.render(Vn,Ct)}var au=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);au&&document.body.classList.add("is-touch");var Rs=document.getElementById("hudTopleft"),As=document.getElementById("btnHudCollapse"),kd=document.getElementById("controlTipText"),Ro=document.getElementById("btnTouchGestureMode"),Am=document.getElementById("btnTouchZoomIn"),Cm=document.getElementById("btnTouchZoomOut"),Pm=document.getElementById("btnTouchOverview"),nu="rotate";function Km(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function jm(i=!1){let e=nu==="pan";Ft.touches=e?{ONE:An.PAN,TWO:An.DOLLY_ROTATE}:{ONE:An.ROTATE,TWO:An.DOLLY_PAN},Ro&&(Ro.classList.toggle("is-pan",e),Ro.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',Ro.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),kd&&(au||Km()?kd.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":kd.textContent="左键拖动平移 · 双击建筑/标签查看填写 · 中键旋转 · 滚轮缩放 · 右键全览"),i||Gt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Qm(i){if(kt==="walk"){Oc(i<1?-1:1);return}on=null;let e=Ct.position.clone().sub(Ft.target),t=Math.max(Ft.minDistance,Math.min(Ft.maxDistance,e.length()*i));e.setLength(t);let n=Ft.target.clone().add(e);on={startPos:Ct.position.clone(),endPos:n,startLook:Ft.target.clone(),endLook:Ft.target.clone(),t:0}}Ro&&(Ro.onclick=()=>{nu=nu==="rotate"?"pan":"rotate",jm(!1)});Am&&(Am.onclick=()=>Qm(.74));Cm&&(Cm.onclick=()=>Qm(1.35));Pm&&(Pm.onclick=()=>Vm());As&&Rs&&(As.onclick=i=>{i.stopPropagation();let e=Rs.classList.toggle("is-collapsed");As.classList.toggle("active",!e)},document.addEventListener("pointerdown",i=>{Rs.classList.contains("is-collapsed")||Rs.contains(i.target)||As.contains(i.target)||(Rs.classList.add("is-collapsed"),As.classList.remove("active"))}));var Im=document.getElementById("btnZenFullscreen"),Lm=document.getElementById("btnExitZen"),Ps=!1;function lu(){return document.fullscreenElement||document.webkitFullscreenElement||document.msFullscreenElement||null}function vb(){Rs&&Rs.classList.add("is-collapsed"),As&&As.classList.remove("active");let i=document.getElementById("audioPanel");if(i&&i.classList.remove("open"),Wn.classList.remove("open"),Qt.closeDetail(),Ns(!0),kt!=="orbit"&&ss("orbit"),document.body.classList.add("is-zen-preview"),Ps=!1,window.innerHeight>window.innerWidth?oi([186,56,14],[182,4,-82]):oi([185,38,-14],[182,4,-82]),!(Hc||au||Km())){let n=document.documentElement,s=n.requestFullscreen||n.webkitRequestFullscreen||n.msRequestFullscreen;if(s&&!lu())try{let o=s.call(n);Ps=!0,o&&typeof o.catch=="function"&&o.catch(()=>{Ps=!1})}catch{Ps=!1}}setTimeout(os,80)}function cu(){if(document.body.classList.remove("is-zen-preview"),Ps=!1,lu()){let i=document.exitFullscreen||document.webkitExitFullscreen||document.msExitFullscreen;if(i)try{let e=i.call(document);e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}setTimeout(os,80)}Im&&(Im.onclick=()=>{document.body.classList.contains("is-zen-preview")?cu():vb()});Lm&&(Lm.onclick=()=>cu());var e0=()=>{!lu()&&Ps&&document.body.classList.contains("is-zen-preview")&&(document.body.classList.remove("is-zen-preview"),Ps=!1),setTimeout(os,80)};document.addEventListener("fullscreenchange",e0);document.addEventListener("webkitfullscreenchange",e0);window.addEventListener("keydown",i=>{i.key==="Escape"&&document.body.classList.contains("is-zen-preview")&&cu()});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),be.keys[e]=!0,be.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),be.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function os(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;Ct.aspect=t,kt==="walk"&&be.firstPerson||(Ct.fov=t<.85?52:42),Ct.updateProjectionMatrix(),Vt.setSize(i,e),Vt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),jm(!0)}window.addEventListener("resize",os);window.addEventListener("orientationchange",()=>{setTimeout(os,120),setTimeout(os,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",os);os();async function wb(){_i=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(_i)),t=!1;try{let o=await fetch("/api/community",{cache:"no-store"});if(o.ok){let a=await o.json();if(a&&a.ok&&a.overrides){let r=a.overrides;Object.keys(r.buildings||{}).length+(r.deletedIds||[]).length>0&&(e=Mb(_i,r),t=!0)}}}catch{}let n=localStorage.getItem(zd);if(n&&!t)try{tt=JSON.parse(n)}catch{tt=e}else if(tt=e,t)try{localStorage.setItem(zd,JSON.stringify(tt))}catch{}zM(tt),GM(),VM(),fb(),zc(),Ym(),Qt.reload(!0);let s=document.getElementById("loadingMask");s&&(s.style.display="none"),Jm(),tu.startAutoPlay()}wb().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});Tb();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
