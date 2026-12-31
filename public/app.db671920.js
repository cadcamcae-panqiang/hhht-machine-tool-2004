(()=>{var Li=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var rm=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=Bs("canvas");return i.style.display="block",i}function Eh(...i){let e="THREE."+i.shift();Us?Us("log",e,...i):console.log(e,...i)}function jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=jd(i);let e="THREE."+i.shift();if(Us)Us("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=jd(i);let e="THREE."+i.shift();if(Us)Us("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mr(...i){let e=i.join(" ");e in Hu||(Hu[e]=!0,nt(...i))}function Qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Mh(i,e){return(i%e+e)%e}function lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cm(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function hm(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function um(i,e=1){return e-Math.abs(Mh(i,e*2)-e)}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mm(i,e){return i+Math.random()*(e-i)}function gm(i){return i*(.5-Math.random())}function xm(i){i!==void 0&&(Nu=i);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ym(i){return i*Ls}function _m(i){return i*Fs}function Em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,e){if(e.constructor===Float32Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nf(i,e){if(e.constructor===Float32Array)return i;let t=bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function bm(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:e,whitePoint:n,transfer:Rr,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function pc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}function xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function wc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Om(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;Xo.copy(a),Xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xo);return c<t.near||c>t.far?null:{distance:c,point:Xo.clone(),object:i}}function qo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Go),i.getVertexPosition(l,zo),i.getVertexPosition(c,Vo);let h=Om(i,e,t,n,Go,zo,Vo,$u);if(h){let d=new k;_i.getBarycoord($u,Go,zo,Vo,d),s&&(h.uv=_i.getInterpolatedAttribute(s,a,l,c,d,new ve)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,l,c,d,new ve)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};_i.getNormal(Go,zo,Vo,u.normal),h.face=u,h.barycoord=d}return h}function $o(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Sa.fromBufferAttribute(a,s),wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Sa,wa,Ic,ju)>n)return;Ic.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ic);if(!(c<e.near||c>e.far))return{distance:c,point:ju.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function nd(i,e,t,n,s,r,o){let a=Gc.distanceSqToPoint(i);if(a<t){let l=new k;Gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function wh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function rd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gm(i,e){let t=1-i;return t*t*e}function zm(i,e){return 2*(1-i)*i*e}function Vm(i,e){return i*i*e}function br(i,e,t,n){return Gm(i,e)+zm(i,t)+Vm(i,n)}function Wm(i,e){let t=1-i;return t*t*t*e}function Xm(i,e){let t=1-i;return 3*t*t*i*e}function qm(i,e){return 3*(1-i)*i*i*e}function Ym(i,e){return i*i*i*e}function Sr(i,e,t,n,s){return Wm(i,e)+Xm(i,t)+qm(i,n)+Ym(i,s)}function Zm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Vr(r,o,t,a,l,c,0),o}function rf(i,e,t,n,s){let r;if(s===h0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=od(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=od(o/n|0,i[o],i[o+1],r);return r&&qs(r,r.next)&&(Xr(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(qs(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Xr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&s0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Jm(i,n,s,r):$m(i)){e.push(l.i,i.i,c.i),Xr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Km(rs(i),e),Vr(i,e,t,n,s,r,2)):o===2&&jm(i,e,t,n,s,r):Vr(rs(i),e,t,n,s,r,1);break}}}function $m(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Er(s,a,r,l,o,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),y=Math.max(a,l,c),m=Math.max(h,d,u),p=Vc(f,g,e,t,n),M=Vc(y,m,e,t,n),E=i.prevZ,_=i.nextZ;for(;E&&E.z>=p&&_&&_.z<=M;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Er(a,h,l,d,c,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0||(E=E.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Er(a,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=y&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Er(a,h,l,d,c,u,E.x,E.y)&&Gt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Er(a,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Km(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qs(n,s)&&af(n,t,t.next,s)&&Wr(n,s)&&Wr(s,n)&&(e.push(n.i,t.i,s.i),Xr(t),Xr(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function jm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a0(o,a)){let l=lf(o,a);o=rs(o,o.next),l=rs(l,l.next),Vr(o,e,t,n,s,r,0),Vr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=rf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o0(c))}s.sort(e0);for(let r=0;r<s.length;r++)t=t0(s[r],t);return t}function e0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function t0(i,e){let t=n0(i,e);if(!t)return e;let n=lf(t,i);return rs(n,n.next),rs(t,t.next)}function n0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(qs(i,t))return t;do{if(qs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&of(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Wr(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&i0(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function i0(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function s0(i,e,t,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Vc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function of(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Er(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&of(i,e,t,n,s,r,o,a)}function a0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!l0(i,e)&&(Wr(i,e)&&Wr(e,i)&&c0(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||qs(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qs(i,e){return i.x===e.x&&i.y===e.y}function af(i,e,t,n){let s=na(Gt(i,e,t)),r=na(Gt(i,e,n)),o=na(Gt(t,n,i)),a=na(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&ta(i,t,e)||r===0&&ta(i,n,e)||o===0&&ta(t,i,n)||a===0&&ta(t,e,n))}function ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function na(i){return i>0?1:i<0?-1:0}function l0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function c0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lf(i,e){let t=Wc(i.i,i.x,i.y),n=Wc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function od(i,e,t,n){let s=Wc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ld(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function d0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function f0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cd(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function p0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}function As(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function x0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function y0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=hf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=x0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ud(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function dd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function yd(i,e){return i.distance-e.distance}function Zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],e,t,!0)}}function Ch(i,e,t,n){let s=R0(n);switch(t){case fh:return i*e;case mh:return i*e/s.components*s.byteLength;case il:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case sl:return i*e*2/s.components*s.byteLength;case ph:return i*e*3/s.components*s.byteLength;case jn:return i*e*4/s.components*s.byteLength;case rl:return i*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case cl:return Math.max(i,16)*Math.max(e,8)/4;case ol:case ll:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:case fl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case fo:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case po:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R0(i){switch(i){case Rn:case ch:return{byteLength:1,components:1};case Qs:case hh:case Kn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case $n:case el:case Jn:return{byteLength:4,components:1};case uh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Zn,bn,_d,Jc,Ed,ro,$a,Js,Vi,Sn,$t,os,Ks,Kc,jc,Qc,Md,as,vd,bd,Sd,wd,Td,Rd,Ad,Cd,eh,th,Pd,Id,Ld,Dd,Hd,Nd,Bd,Ud,Fd,ha,ua,da,Hs,fa,pa,ma,ga,Ja,Od,kd,oi,nh,ih,sh,oo,rh,oh,ah,lh,ls,js,Ka,ja,ii,wn,xa,on,Gd,ao,vn,Qa,Ti,Rn,ch,hh,Qs,el,$n,Jn,Kn,tl,nl,cs,uh,dh,fh,ph,jn,Mi,Ri,mh,il,Wi,sl,rl,lo,co,ho,uo,ol,al,ll,cl,hl,ul,dl,fl,pl,fo,ml,gl,xl,yl,_l,El,Ml,vl,bl,Sl,wl,Tl,Rl,Al,Cl,Pl,Il,Ll,Dl,Hl,po,Nl,wr,ya,aa,Uc,Fc,Oc,kc,zd,Bl,Vd,Ai,pt,Tr,Rr,wt,la,Wd,Xd,qd,Yd,gh,Zd,$d,xh,yh,Jd,_h,Gn,Ns,Hu,Us,ef,Yn,dn,Nu,Ls,Fs,Sh,Ph,ve,Dn,Ih,k,dc,Bu,Lh,ot,fc,Uu,Fu,_t,ys,_a,Sm,Os,wm,mc,pn,Dh,Ft,Ea,Hn,Ar,Ma,Za,Ct,_s,Wn,Tm,Rm,Di,Io,Pn,Ou,ku,vi,ks,Am,Gu,Es,pi,Lo,mr,Cm,Pm,zu,Vu,Wu,Xu,Im,Ms,gc,an,Fe,Lm,Gs,sf,Hi,Do,et,fn,Cr,Pr,Xn,mi,yc,gi,vs,bs,qu,_c,Ec,Mc,vc,bc,Sc,_i,bi,xi,qn,Ho,Ss,ws,Ts,Ni,Bi,es,gr,No,Bo,ts,Zt,Uo,Dm,rn,Ir,Lr,Mt,Hm,xr,Tc,Fi,Nm,kn,Rc,Rs,In,yr,sn,zt,Ac,Bm,Um,Ln,Fm,si,yi,Cc,Fo,Oo,Si,Ot,Yu,ns,ko,Zu,Go,zo,Vo,Pc,Wo,$u,Xo,A,va,is,km,Yo,Oi,Ju,ba,ss,Sa,wa,Ku,_r,Zo,Ic,ju,Ta,Qu,ed,zs,Vs,td,Gc,Jo,Ko,Dr,Hr,Tt,wi,Nr,Br,ee,fe,mn,Ra,gn,jo,Qo,Lc,ea,Ur,Nn,Ws,Aa,id,sd,Dc,Hc,Nc,Xs,Fr,Ca,Or,Pa,kr,Ia,Gr,zc,La,zr,xn,Xc,ni,Bn,u0,Pt,qr,Yr,lt,Tn,cf,m0,g0,ri,Da,G,Ha,Na,ki,Ba,Ua,Fa,Oa,Un,Gi,ka,Ga,za,Zr,zi,Va,ca,Wa,uf,Ys,Cs,Xa,$r,Jr,Kr,Bc,fd,pd,qa,sa,ra,ti,jr,Ui,md,gd,Mn,Qr,qc,eo,Ps,Is,Zs,Ya,Rh,_0,Ah,E0,M0,v0,b0,S0,w0,T0,Yc,Bt,vM,xd,to,no,$s,Hh,$c,oa,io,so,Nh=Li(()=>{Zn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_d=0,Jc=1,Ed=2,ro=1,$a=2,Js=3,Vi=0,Sn=1,$t=2,os=0,Ks=1,Kc=2,jc=3,Qc=4,Md=5,as=100,vd=101,bd=102,Sd=103,wd=104,Td=200,Rd=201,Ad=202,Cd=203,eh=204,th=205,Pd=206,Id=207,Ld=208,Dd=209,Hd=210,Nd=211,Bd=212,Ud=213,Fd=214,ha=0,ua=1,da=2,Hs=3,fa=4,pa=5,ma=6,ga=7,Ja=0,Od=1,kd=2,oi=0,nh=1,ih=2,sh=3,oo=4,rh=5,oh=6,ah=7,lh=300,ls=301,js=302,Ka=303,ja=304,ii=1e3,wn=1001,xa=1002,on=1003,Gd=1004,ao=1005,vn=1006,Qa=1007,Ti=1008,Rn=1009,ch=1010,hh=1011,Qs=1012,el=1013,$n=1014,Jn=1015,Kn=1016,tl=1017,nl=1018,cs=1020,uh=35902,dh=35899,fh=1021,ph=1022,jn=1023,Mi=1026,Ri=1027,mh=1028,il=1029,Wi=1030,sl=1031,rl=1033,lo=33776,co=33777,ho=33778,uo=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,dl=37496,fl=37488,pl=37489,fo=37490,ml=37491,gl=37808,xl=37809,yl=37810,_l=37811,El=37812,Ml=37813,vl=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,Rl=37819,Al=37820,Cl=37821,Pl=36492,Il=36494,Ll=36495,Dl=36283,Hl=36284,po=36285,Nl=36286,wr=2300,ya=2301,aa=2302,Uc=2303,Fc=2400,Oc=2401,kc=2402,zd=3200,Bl=0,Vd=1,Ai="",pt="srgb",Tr="srgb-linear",Rr="linear",wt="srgb",la=7680,Wd=519,Xd=512,qd=513,Yd=514,gh=515,Zd=516,$d=517,xh=518,yh=519,Jd=35044,_h="300 es",Gn=2e3,Ns=2001;Hu={},Us=null;ef={[ha]:ha,[da]:ma,[fa]:fa,[Hs]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:Hs},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,Ls=Math.PI/180,Fs=180/Math.PI;Sh={DEG2RAD:Ls,RAD2DEG:Fs,generateUUID:hs,clamp:ft,euclideanModulo:Mh,mapLinear:lm,inverseLerp:cm,lerp:vr,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:ym,radToDeg:_m,isPowerOfTwo:Em,ceilPowerOfTwo:Mm,floorPowerOfTwo:vh,setQuaternionFromProperEuler:vm,normalize:nf,denormalize:tf},Ph=class Ph{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;ve=Ph,Dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,a=Math.sin(a*M)/E,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+y*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;k=Ih,dc=new k,Bu=new Dn,Lh=class Lh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],E=s[4],_=s[7],S=s[2],b=s[5],x=s[8];return r[0]=o*y+a*M+l*S,r[3]=o*m+a*E+l*b,r[6]=o*p+a*_+l*x,r[1]=c*y+h*M+d*S,r[4]=c*m+h*E+d*b,r[7]=c*p+h*_+d*x,r[2]=u*y+f*M+g*S,r[5]=u*m+f*E+g*b,r[8]=u*p+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lh.prototype.isMatrix3=!0;ot=Lh,fc=new ot,Uu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t=bm();_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Bs("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};wm=0,mc=new k,pn=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=vn,o=Ti,a=jn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=hs(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=lh;pn.DEFAULT_ANISOTROPY=1;Dh=class Dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,_=(f+1)/2,S=(p+1)/2,b=(h+u)/4,x=(d+y)/4,v=(g+m)/4;return E>_&&E>S?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=x/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=v/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;Ft=Dh,Ea=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ma=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Za=class Za{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/_s.setFromMatrixColumn(e,0).length(),r=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Rm)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Di.crossVectors(n,Pn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Di.crossVectors(n,Pn)),Di.normalize(),Io.crossVectors(Pn,Di),s[0]=Di.x,s[4]=Io.x,s[8]=Pn.x,s[1]=Di.y,s[5]=Io.y,s[9]=Pn.y,s[2]=Di.z,s[6]=Io.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],E=n[7],_=n[11],S=n[15],b=s[0],x=s[4],v=s[8],P=s[12],R=s[1],D=s[5],B=s[9],V=s[13],L=s[2],O=s[6],q=s[10],U=s[14],H=s[3],w=s[7],I=s[11],F=s[15];return r[0]=o*b+a*R+l*L+c*H,r[4]=o*x+a*D+l*O+c*w,r[8]=o*v+a*B+l*q+c*I,r[12]=o*P+a*V+l*U+c*F,r[1]=h*b+d*R+u*L+f*H,r[5]=h*x+d*D+u*O+f*w,r[9]=h*v+d*B+u*q+f*I,r[13]=h*P+d*V+u*U+f*F,r[2]=g*b+y*R+m*L+p*H,r[6]=g*x+y*D+m*O+p*w,r[10]=g*v+y*B+m*q+p*I,r[14]=g*P+y*V+m*U+p*F,r[3]=M*b+E*R+_*L+S*H,r[7]=M*x+E*D+_*O+S*w,r[11]=M*v+E*B+_*q+S*I,r[15]=M*P+E*V+_*U+S*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],M=l*f-c*u,E=a*f-c*d,_=a*u-l*d,S=o*f-c*h,b=o*u-l*h,x=o*d-a*h;return t*(y*M-m*E+p*_)-n*(g*M-m*S+p*b)+s*(g*E-y*S+p*x)-r*(g*_-y*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=t*a-n*o,E=t*l-s*o,_=t*c-r*o,S=n*l-s*a,b=n*c-r*a,x=s*c-r*l,v=h*y-d*g,P=h*m-u*g,R=h*p-f*g,D=d*m-u*y,B=d*p-f*y,V=u*p-f*m,L=M*V-E*B+_*D+S*R-b*P+x*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=(a*V-l*B+c*D)*O,e[1]=(s*B-n*V-r*D)*O,e[2]=(y*x-m*b+p*S)*O,e[3]=(u*b-d*x-f*S)*O,e[4]=(l*R-o*V-c*P)*O,e[5]=(t*V-s*R+r*P)*O,e[6]=(m*_-g*x-p*E)*O,e[7]=(h*x-u*_+f*E)*O,e[8]=(o*B-a*R+c*v)*O,e[9]=(n*R-t*B-r*v)*O,e[10]=(g*b-y*_+p*M)*O,e[11]=(d*_-h*b-f*M)*O,e[12]=(a*P-o*D-l*v)*O,e[13]=(t*D-n*P+s*v)*O,e[14]=(y*E-g*S-m*M)*O,e[15]=(h*S-d*E+u*M)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,m=o*d,p=a*d,M=l*c,E=l*h,_=l*d,S=n.x,b=n.y,x=n.z;return s[0]=(1-(y+p))*S,s[1]=(f+_)*S,s[2]=(g-E)*S,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+E)*x,s[9]=(m-M)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,d=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,t.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Gn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===Gn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ns)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===Gn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ns)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Za.prototype.isMatrix4=!0;Ct=Za,_s=new k,Wn=new Ct,Tm=new k(0,0,0),Rm=new k(1,1,1),Di=new k,Io=new k,Pn=new k,Ou=new Ct,ku=new Dn,vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Am=0,Gu=new k,Es=new Dn,pi=new Ct,Lo=new k,mr=new k,Cm=new k,Pm=new Dn,zu=new k(1,0,0),Vu=new k(0,1,0),Wu=new k(0,0,1),Xu={type:"added"},Im={type:"removed"},Ms={type:"childadded",child:null},gc={type:"childremoved",child:null},an=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new vi,n=new Dn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ot}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(zu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lo.copy(e):Lo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(mr,Lo,this.up):pi.lookAt(Lo,mr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(pi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new k(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fe=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Do={h:0,s:0,l:0};et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Mh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=xc(o,r,e+1/3),this.g=xc(o,r,e),this.b=xc(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return _t.workingToColorSpace(fn.copy(this),e),Math.round(ft(fn.r*255,0,255))*65536+Math.round(ft(fn.g*255,0,255))*256+Math.round(ft(fn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=pt){_t.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Do);let n=vr(Hi.h,Do.h,t),s=vr(Hi.s,Do.s,t),r=vr(Hi.l,Do.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new et;et.NAMES=sf;Cr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Pr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xn=new k,mi=new k,yc=new k,gi=new k,vs=new k,bs=new k,qu=new k,_c=new k,Ec=new k,Mc=new k,vc=new Ft,bc=new Ft,Sc=new Ft,_i=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Xn.subVectors(e,t),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Xn.subVectors(s,t),mi.subVectors(n,t),yc.subVectors(e,t);let o=Xn.dot(Xn),a=Xn.dot(mi),l=Xn.dot(yc),c=mi.dot(mi),h=mi.dot(yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(o,gi.y),l.addScaledVector(a,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return vc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(bc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,n,s){return Xn.subVectors(n,t),mi.subVectors(e,t),Xn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Xn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;vs.subVectors(s,n),bs.subVectors(r,n),_c.subVectors(e,n);let l=vs.dot(_c),c=bs.dot(_c);if(l<=0&&c<=0)return t.copy(n);Ec.subVectors(e,s);let h=vs.dot(Ec),d=bs.dot(Ec);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(vs,o);Mc.subVectors(e,r);let f=vs.dot(Mc),g=bs.dot(Mc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(bs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return qu.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(qu,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(vs,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),No.subVectors(this.max,gr),Ss.subVectors(e.a,gr),ws.subVectors(e.b,gr),Ts.subVectors(e.c,gr),Ni.subVectors(ws,Ss),Bi.subVectors(Ts,ws),es.subVectors(Ss,Ts);let t=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-es.z,es.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,es.z,0,-es.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-es.y,es.x,0];return!wc(t,Ss,ws,Ts,No)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,Ss,ws,Ts,No))?!1:(Bo.crossVectors(Ni,Bi),t=[Bo.x,Bo.y,Bo.z],wc(t,Ss,ws,Ts,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new k,new k,new k,new k,new k,new k,new k,new k],qn=new k,Ho=new bi,Ss=new k,ws=new k,Ts=new k,Ni=new k,Bi=new k,es=new k,gr=new k,No=new k,Bo=new k,ts=new k;Zt=new k,Uo=new ve,Dm=0,rn=class extends Yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jd,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}},Ir=class extends rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lr=class extends rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new bi,xr=new k,Tc=new k,Fi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Tc)),this.expandByPoint(xr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nm=0,kn=new Ct,Rc=new an,Rs=new k,In=new bi,yr=new bi,sn=new k,zt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(In.min,yr.min),In.expandByPoint(sn),sn.addVectors(In.max,yr.max),In.expandByPoint(sn)):(In.expandByPoint(yr.min),In.expandByPoint(yr.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),sn.add(Rs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new k,l[P]=new k;let h=new k,d=new k,u=new k,f=new ve,g=new ve,y=new ve,m=new k,p=new k;function M(P,R,D){c[P]=c[R]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(B),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(B),a[P].add(m),a[R].add(m),a[D].add(m),l[P].add(p),l[R].add(p),l[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,R=E.length;P<R;++P){let D=E[P],B=D.start,V=D.count;for(let L=B,O=B+V;L<O;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new k,S=new k,b=new k,x=new k;function v(P){b.fromBufferAttribute(s,P),x.copy(b);let R=a[P];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),S.crossVectors(x,R);let B=S.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,B)}for(let P=0,R=n.count;P<R;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new rn(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new k,Bm=new k,Um=new ot,Ln=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Um.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fm=0,si=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Ks,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yi=new k,Cc=new k,Fo=new k,Oo=new k,Si=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cc).addScaledVector(Fo,u),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,M=n.y-o.y,E=n.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,v,P,R,D,B,V,L,O,q,U,H;if(_>=S&&_>=b?(P=l,B=d,O=g,H=p,l>=0?(x=c,v=h,R=u,D=f,V=y,L=m,q=M,U=E):(x=h,v=c,R=f,D=u,V=m,L=y,q=E,U=M)):S>=b?(P=c,B=u,O=y,H=M,c>=0?(x=h,v=l,R=f,D=d,V=m,L=g,q=E,U=p):(x=l,v=h,R=d,D=f,V=g,L=m,q=p,U=E)):(P=h,B=f,O=m,H=E,h>=0?(x=l,v=c,R=d,D=u,V=g,L=y,q=p,U=M):(x=c,v=l,R=u,D=d,V=y,L=g,q=M,U=p)),P===0)return null;let w=x/P,I=v/P,F=1/P,Y=R-w*B,me=D-I*B,W=V-w*O,ie=L-I*O,de=q-w*H,we=U-I*H,j=de*ie-we*W,pe=Y*we-me*de,He=W*me-ie*Y;if(s){if(j<0||pe<0||He<0)return null}else if((j<0||pe<0||He<0)&&(j>0||pe>0||He>0))return null;let Re=j+pe+He;if(Re===0)return null;let be=F*(j*B+pe*O+He*H);return(Re>0?be<0:be>0)?null:this.at(be/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yu=new Ct,ns=new Si,ko=new Fi,Zu=new k,Go=new k,zo=new k,Vo=new k,Pc=new k,Wo=new k,$u=new k,Xo=new k,A=class extends an{constructor(e=new zt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Pc.fromBufferAttribute(d,e),o?Wo.addScaledVector(Pc,h):Wo.addScaledVector(Pc.sub(t),h))}t.add(Wo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(ko.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ko,Zu)===null||ns.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,S=E;_<S;_+=3){let b=a.getX(_),x=a.getX(_+1),v=a.getX(_+2);s=qo(this,p,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),E=a.getX(m+1),_=a.getX(m+2);s=qo(this,o,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,S=E;_<S;_+=3){let b=_,x=_+1,v=_+2;s=qo(this,p,e,n,c,h,d,b,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let M=m,E=m+1,_=m+2;s=qo(this,o,e,n,c,h,d,M,E,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};va=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=on,h=on,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},is=new Fi,km=new ve(.5,.5),Yo=new k,Oi=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],M=r[12],E=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,p-g,S-M).normalize(),s[1].setComponents(c+o,f+h,p+g,S+M).normalize(),s[2].setComponents(c+a,f+d,p+y,S+E).normalize(),s[3].setComponents(c-a,f-d,p-y,S-E).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,S-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,S-_).normalize(),t===Gn)s[5].setComponents(c+l,f+u,p+m,S+_).normalize();else if(t===Ns)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);let t=km.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new Ct,ba=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},ss=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sa=new k,wa=new k,Ku=new Ct,_r=new Si,Zo=new Fi,Ic=new k,ju=new k,Ta=class extends an{constructor(e=new zt,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(wa);e.setAttribute("lineDistance",new Mt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,e.ray.intersectsSphere(Zo)===!1)return;Ku.copy(s).invert(),_r.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),M=h.getX(y+1),E=$o(this,e,_r,l,p,M,y);E&&t.push(E)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=$o(this,e,_r,l,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=$o(this,e,_r,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=$o(this,e,_r,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Qu=new k,ed=new k,zs=class extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Qu.fromBufferAttribute(t,s),ed.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Qu.distanceTo(ed);e.setAttribute("lineDistance",new Mt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vs=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new Ct,Gc=new Si,Jo=new Fi,Ko=new k,Dr=class extends an{constructor(e=new zt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;td.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(td);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);Ko.fromBufferAttribute(d,m),nd(Ko,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,y=f;g<y;g++)Ko.fromBufferAttribute(d,g),nd(Ko,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Hr=class extends pn{constructor(e=[],t=ls,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tt=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class extends pn{constructor(e,t,n=$n,s,r,o,a=on,l=on,c,h=Mi,d=1){if(h!==Mi&&h!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends wi{constructor(e,t=$n,n=ls,s,r,o=on,a=on,l,c=Mi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ee=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,m,p,M,E,_,S,b,x,v,P){let R=_/x,D=S/v,B=_/2,V=S/2,L=b/2,O=x+1,q=v+1,U=0,H=0,w=new k;for(let I=0;I<q;I++){let F=I*D-V;for(let Y=0;Y<O;Y++){let me=Y*R-B;w[y]=me*M,w[m]=F*E,w[p]=L,c.push(w.x,w.y,w.z),w[y]=0,w[m]=0,w[p]=b>0?1:-1,h.push(w.x,w.y,w.z),d.push(Y/x),d.push(1-I/v),U+=1}}for(let I=0;I<v;I++)for(let F=0;F<x;F++){let Y=u+F+O*I,me=u+F+O*(I+1),W=u+(F+1)+O*(I+1),ie=u+(F+1)+O*I;l.push(Y,me,ie),l.push(me,W,ie),H+=6}a.addGroup(f,H,P),f+=H,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},fe=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;M(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function M(){let _=new k,S=new k,b=0,x=(t-e)/n;for(let v=0;v<=r;v++){let P=[],R=v/r,D=R*(t-e)+e;for(let B=0;B<=s;B++){let V=B/s,L=V*l+a,O=Math.sin(L),q=Math.cos(L);S.x=D*O,S.y=-R*n+m,S.z=D*q,d.push(S.x,S.y,S.z),_.set(O,x,q).normalize(),u.push(_.x,_.y,_.z),f.push(V,1-R),P.push(g++)}y.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let R=y[P][v],D=y[P+1][v],B=y[P+1][v+1],V=y[P][v+1];(e>0||P!==0)&&(h.push(R,D,V),b+=3),(t>0||P!==r-1)&&(h.push(D,B,V),b+=3)}c.addGroup(p,b,0),p+=b}function E(_){let S=g,b=new ve,x=new k,v=0,P=_===!0?e:t,R=_===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let L=B/s*l+a,O=Math.cos(L),q=Math.sin(L);x.x=P*q,x.y=m*R,x.z=P*O,d.push(x.x,x.y,x.z),u.push(0,R,0),b.x=O*.5+.5,b.y=q*.5*R+.5,f.push(b.x,b.y),g++}for(let B=0;B<s;B++){let V=S+B,L=D+B;_===!0?h.push(L,L+1,V):h.push(L+1,L,V),v+=3}c.addGroup(p,v,_===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mn=class i extends fe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ra=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let E=new k,_=new k,S=new k;for(let b=0;b<t.length;b+=3)f(t[b+0],E),f(t[b+1],_),f(t[b+2],S),l(E,_,S,M)}function l(M,E,_,S){let b=S+1,x=[];for(let v=0;v<=b;v++){x[v]=[];let P=M.clone().lerp(_,v/b),R=E.clone().lerp(_,v/b),D=b-v;for(let B=0;B<=D;B++)B===0&&v===b?x[v][B]=P:x[v][B]=P.clone().lerp(R,B/D)}for(let v=0;v<b;v++)for(let P=0;P<2*(b-v)-1;P++){let R=Math.floor(P/2);P%2===0?(u(x[v][R+1]),u(x[v+1][R]),u(x[v][R])):(u(x[v][R+1]),u(x[v+1][R+1]),u(x[v+1][R]))}}function c(M){let E=new k;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(M),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let M=new k;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let _=m(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let E=o[M+0],_=o[M+2],S=o[M+4],b=Math.max(E,_,S),x=Math.min(E,_,S);b>.9&&x<.1&&(E<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let _=M*3;E.x=e[_+0],E.y=e[_+1],E.z=e[_+2]}function g(){let M=new k,E=new k,_=new k,S=new k,b=new ve,x=new ve,v=new ve;for(let P=0,R=0;P<r.length;P+=9,R+=6){M.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),b.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),S.copy(M).add(E).add(_).divideScalar(3);let D=m(S);y(b,R+0,M,D),y(x,R+2,E,D),y(v,R+4,_,D)}}function y(M,E,_,S){S<0&&M.x===1&&(o[E]=M.x-1),_.x===0&&_.z===0&&(o[E]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},gn=class i extends Ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jo=new k,Qo=new k,Lc=new k,ea=new _i,Ur=class extends zt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ls*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:m,c:p}=ea;if(y.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ea.getNormal(Lc),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let E=(M+1)%3,_=d[M],S=d[E],b=ea[h[M]],x=ea[h[E]],v=`${_}_${S}`,P=`${S}_${_}`,R=u.get(P);R?(Lc.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),u.set(P,null)):u.has(v)||u.set(v,{index0:c[M],index1:c[E],normal:Lc.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:m}=g;jo.fromBufferAttribute(a,y),Qo.fromBufferAttribute(a,m),f.push(jo.x,jo.y,jo.z),f.push(Qo.x,Qo.y,Qo.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],a=new k,l=new Ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ws=class extends Nn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Aa=class extends Ws{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};id=new k,sd=new k,Dc=new wh,Hc=new wh,Nc=new wh,Xs=class extends Nn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(sd.subVectors(s[0],s[1]).add(s[0]),c=sd);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(id.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=id),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Dc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),Hc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),Nc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Hc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Nc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Dc.calc(l),Hc.calc(l),Nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Fr=class extends Nn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Nn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,s.x,r.x,o.x,a.x),Sr(e,s.y,r.y,o.y,a.y),Sr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends Nn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Nn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Nn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Nn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(br(e,s.x,r.x,o.x),br(e,s.y,r.y,o.y),br(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(rd(a,l.x,c.x,h.x,d.x),rd(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Xs,CubicBezierCurve:Fr,CubicBezierCurve3:Ca,EllipseCurve:Ws,LineCurve:Or,LineCurve3:Pa,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Ia,SplineCurve:Gr}),La=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},zr=class extends La{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Or(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new kr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Fr(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ws(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xn=class extends zr{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zr().fromJSON(s))}return this}};Xc=class{static triangulate(e,t,n=2){return Zm(e,t,n)}},ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ad(e),ld(n,e);let o=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,ld(n,t[l]);let a=Xc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Bn=class i extends zt{constructor(e=new xn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:u0,E,_=!1,S,b,x,v;if(p){E=p.getSpacedPoints(h),_=!0,u=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ne),b=new k,x=new k,v=new k}u||(m=0,f=0,g=0,y=0);let P=a.extractPoints(c),R=P.shape,D=P.holes;if(!ni.isClockWise(R)){R=R.reverse();for(let ne=0,J=D.length;ne<J;ne++){let $=D[ne];ni.isClockWise($)&&(D[ne]=$.reverse())}}function V(ne){let $=10000000000000001e-36,ge=ne[0];for(let oe=1;oe<=ne.length;oe++){let Ne=oe%ne.length,Ae=ne[Ne],Ye=Ae.x-ge.x,Ve=Ae.y-ge.y,Xe=Ye*Ye+Ve*Ve,X=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ge.x),Math.abs(ge.y)),st=$*X*X;if(Xe<=st){ne.splice(Ne,1),oe--;continue}ge=Ae}}V(R),D.forEach(V);let L=D.length,O=R;for(let ne=0;ne<L;ne++){let J=D[ne];R=R.concat(J)}function q(ne,J,$){return J||rt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(J,$)}let U=R.length;function H(ne,J,$){let ge,oe,Ne,Ae=ne.x-J.x,Ye=ne.y-J.y,Ve=$.x-ne.x,Xe=$.y-ne.y,X=Ae*Ae+Ye*Ye,st=Ae*Xe-Ye*Ve;if(Math.abs(st)>Number.EPSILON){let ze=Math.sqrt(X),it=Math.sqrt(Ve*Ve+Xe*Xe),ye=J.x-Ye/ze,Et=J.y+Ae/ze,We=$.x-Xe/it,Qe=$.y+Ve/it,N=((We-ye)*Xe-(Qe-Et)*Ve)/(Ae*Xe-Ye*Ve);ge=ye+Ae*N-ne.x,oe=Et+Ye*N-ne.y;let T=ge*ge+oe*oe;if(T<=2)return new ve(ge,oe);Ne=Math.sqrt(T/2)}else{let ze=!1;Ae>Number.EPSILON?Ve>Number.EPSILON&&(ze=!0):Ae<-Number.EPSILON?Ve<-Number.EPSILON&&(ze=!0):Math.sign(Ye)===Math.sign(Xe)&&(ze=!0),ze?(ge=-Ye,oe=Ae,Ne=Math.sqrt(X)):(ge=Ae,oe=Ye,Ne=Math.sqrt(X/2))}return new ve(ge/Ne,oe/Ne)}let w=[];for(let ne=0,J=O.length,$=J-1,ge=ne+1;ne<J;ne++,$++,ge++)$===J&&($=0),ge===J&&(ge=0),w[ne]=H(O[ne],O[$],O[ge]);let I=[],F,Y=w.concat();for(let ne=0,J=L;ne<J;ne++){let $=D[ne];F=[];for(let ge=0,oe=$.length,Ne=oe-1,Ae=ge+1;ge<oe;ge++,Ne++,Ae++)Ne===oe&&(Ne=0),Ae===oe&&(Ae=0),F[ge]=H($[ge],$[Ne],$[Ae]);I.push(F),Y=Y.concat(F)}let me;if(m===0)me=ni.triangulateShape(O,D);else{let ne=[],J=[];for(let $=0;$<m;$++){let ge=$/m,oe=f*Math.cos(ge*Math.PI/2),Ne=g*Math.sin(ge*Math.PI/2)+y;for(let Ae=0,Ye=O.length;Ae<Ye;Ae++){let Ve=q(O[Ae],w[Ae],Ne);pe(Ve.x,Ve.y,-oe),ge===0&&ne.push(Ve)}for(let Ae=0,Ye=L;Ae<Ye;Ae++){let Ve=D[Ae];F=I[Ae];let Xe=[];for(let X=0,st=Ve.length;X<st;X++){let ze=q(Ve[X],F[X],Ne);pe(ze.x,ze.y,-oe),ge===0&&Xe.push(ze)}ge===0&&J.push(Xe)}}me=ni.triangulateShape(ne,J)}let W=me.length,ie=g+y;for(let ne=0;ne<U;ne++){let J=u?q(R[ne],Y[ne],ie):R[ne];_?(x.copy(S.normals[0]).multiplyScalar(J.x),b.copy(S.binormals[0]).multiplyScalar(J.y),v.copy(E[0]).add(x).add(b),pe(v.x,v.y,v.z)):pe(J.x,J.y,0)}for(let ne=1;ne<=h;ne++)for(let J=0;J<U;J++){let $=u?q(R[J],Y[J],ie):R[J];_?(x.copy(S.normals[ne]).multiplyScalar($.x),b.copy(S.binormals[ne]).multiplyScalar($.y),v.copy(E[ne]).add(x).add(b),pe(v.x,v.y,v.z)):pe($.x,$.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){let J=ne/m,$=f*Math.cos(J*Math.PI/2),ge=g*Math.sin(J*Math.PI/2)+y;for(let oe=0,Ne=O.length;oe<Ne;oe++){let Ae=q(O[oe],w[oe],ge);pe(Ae.x,Ae.y,d+$)}for(let oe=0,Ne=D.length;oe<Ne;oe++){let Ae=D[oe];F=I[oe];for(let Ye=0,Ve=Ae.length;Ye<Ve;Ye++){let Xe=q(Ae[Ye],F[Ye],ge);_?pe(Xe.x,Xe.y+E[h-1].y,E[h-1].x+$):pe(Xe.x,Xe.y,d+$)}}}de(),we();function de(){let ne=s.length/3;if(u){let J=0,$=U*J;for(let ge=0;ge<W;ge++){let oe=me[ge];He(oe[2]+$,oe[1]+$,oe[0]+$)}J=h+m*2,$=U*J;for(let ge=0;ge<W;ge++){let oe=me[ge];He(oe[0]+$,oe[1]+$,oe[2]+$)}}else{for(let J=0;J<W;J++){let $=me[J];He($[2],$[1],$[0])}for(let J=0;J<W;J++){let $=me[J];He($[0]+U*h,$[1]+U*h,$[2]+U*h)}}n.addGroup(ne,s.length/3-ne,0)}function we(){let ne=s.length/3,J=0;j(O,J),J+=O.length;for(let $=0,ge=D.length;$<ge;$++){let oe=D[$];j(oe,J),J+=oe.length}n.addGroup(ne,s.length/3-ne,1)}function j(ne,J){let $=ne.length;for(;--$>=0;){let ge=$,oe=$-1;oe<0&&(oe=ne.length-1);for(let Ne=0,Ae=h+m*2;Ne<Ae;Ne++){let Ye=U*Ne,Ve=U*(Ne+1),Xe=J+ge+Ye,X=J+oe+Ye,st=J+oe+Ve,ze=J+ge+Ve;Re(Xe,X,st,ze)}}}function pe(ne,J,$){l.push(ne),l.push(J),l.push($)}function He(ne,J,$){be(ne),be(J),be($);let ge=s.length/3,oe=M.generateTopUV(n,s,ge-3,ge-2,ge-1);xe(oe[0]),xe(oe[1]),xe(oe[2])}function Re(ne,J,$,ge){be(ne),be(J),be(ge),be(J),be($),be(ge);let oe=s.length/3,Ne=M.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);xe(Ne[0]),xe(Ne[1]),xe(Ne[3]),xe(Ne[1]),xe(Ne[2]),xe(Ne[3])}function be(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function xe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zc[s.type]().fromJSON(s)),new i(n,e.options)}},u0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-d),new ve(u,1-g),new ve(y,1-p)]:[new ve(a,1-l),new ve(h,1-d),new ve(f,1-g),new ve(m,1-p)]}};Pt=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let E=0;E<c;E++){let _=E*d-r;g.push(_,-M,0),y.push(0,0,1),m.push(E/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let E=M+c*p,_=M+c*(p+1),S=M+1+c*(p+1),b=M+1+c*p;f.push(E,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qr=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new k,g=new ve;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let M=p+m,E=M,_=M+n+1,S=M+n+2,b=M+1;a.push(E,_,b),a.push(_,S,b)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yr=class i extends zt{constructor(e=new xn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let M=g[m];ni.isClockWise(M)===!0&&(g[m]=M.reverse())}let y=ni.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){let M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=y.length;m<p;m++){let M=y[m],E=M[0]+d,_=M[1]+d,S=M[2]+d;n.push(E,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return f0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};lt=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new k,u=new k,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,_=o+E*a,S=e*Math.cos(_),b=Math.sqrt(e*e-S*S),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let P=v/t,R=s+P*r;d.x=-b*Math.cos(R),d.y=S,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(P+x,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=h[p][M+1],_=h[p][M],S=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&f.push(E,_,b),(p!==n-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Tn=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new k,f=new k,g=new k;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,M=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(p,M,_),l.push(M,E,_)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};cf={clone:us,merge:yn},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},G=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Na=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,a=2*t-n;break;case kc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=e,l=2*n-t;break;case kc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,M=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+M*o[c+S]+E*o[l+S]+_*o[d+S];return r}},Ua=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Fa=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],p=f*u+g*2,M=d[p],E=d[p+1],_=e*u+g*2,S=h[_],b=h[_+1],x=y0(n,t,M,S,s);r[g]=hf(x,y,E,b,m)}return r}};Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ia(e.settings)&&(n.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ia(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ia(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&am(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ya;Gi=class extends Un{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";Ga=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="number";za=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Zr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Un{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=wr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;Va=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="vector";ca={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Wa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Wa,Ys=class{constructor(e){this.manager=e!==void 0?e:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";Cs=new WeakMap,Xa=class extends Ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ca.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Cs.get(o);d===void 0&&(d=[],Cs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Bs("img");function l(){h(),t&&t(this);let d=Cs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Cs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),ca.remove(`image:${e}`);let u=Cs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ca.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},$r=class extends Ys{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new Xa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Jr=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bc=new Ct,fd=new k,pd=new k,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sa=new k,ra=new Dn,ti=new k,jr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,ra,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(sa,ra,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new k,md=new ve,gd=new ve,Mn=class extends jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qr=class extends jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qc=class extends qa{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ps=-90,Is=1,Zs=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ps,Is,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Ps,Is,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Ps,Is,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Ps,Is,e,t);a.layers=this.layers,this.add(a);let l=new Mn(Ps,Is,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Ps,Is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Rh="\\[\\]\\.:\\/",_0=new RegExp("["+Rh+"]","g"),Ah="[^"+Rh+"]",E0="[^"+Rh.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",Ah),v0=/(WCOD+)?/.source.replace("WCOD",E0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),w0=new RegExp("^"+M0+v0+b0+S0+"$"),T0=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(e){let t=w0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Yc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];vM=new Float32Array(1),xd=new Ct,to=class{constructor(e,t,n=0,s=1/0){this.ray=new Si(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,t=!0,n=[]){return Zc(e,this,n,t),n.sort(yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,n,t);return n.sort(yd),n}};no=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},$s=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hh=class Hh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hh.prototype.isMatrix2=!0;$c=Hh,oa=new bi,io=class extends zs{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new zt;r.setIndex(new rn(n,1)),r.setAttribute("position",new rn(s,3)),super(r,new ss({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&oa.setFromObject(this.object),oa.isEmpty())return;let e=oa.min,t=oa.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},so=class extends Yn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Df(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function hy(i,e,t,n,s,r){let o=new et(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let _=M.backgroundBlurriness>0;E=e.get(E,_)}return E}function g(M){let E=!1,_=f(M);_===null?m(o,a):_&&_.isColor&&(m(_,1),E=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(M,E){let _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new A(new ee(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:us(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==wt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new A(new Pt(2,2),new ri({name:"BackgroundMaterial",uniforms:us(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(Ul,Th(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:y,dispose:p}}function uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,B,V,L,O){let q=!1,U=d(D,L,V,B);r!==U&&(r=U,c(r.object)),q=f(D,L,V,O),q&&g(D,L,V,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(D,B,V,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,B,V,L){let O=L.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let U=D.isInstancedMesh===!0?D.id:0,H=q[U];H===void 0&&(H={},q[U]=H);let w=H[V.id];w===void 0&&(w={},H[V.id]=w);let I=w[O];return I===void 0&&(I=u(l()),w[O]=I),I}function u(D){let B=[],V=[],L=[];for(let O=0;O<t;O++)B[O]=0,V[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,B,V,L){let O=r.attributes,q=B.attributes,U=0,H=V.getAttributes();for(let w in H)if(H[w].location>=0){let F=O[w],Y=q[w];if(Y===void 0&&(w==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),w==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function g(D,B,V,L){let O={},q=B.attributes,U=0,H=V.getAttributes();for(let w in H)if(H[w].location>=0){let F=q[w];F===void 0&&(w==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),w==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),O[w]=Y,U++}r.attributes=O,r.attributesNum=U,r.index=L}function y(){let D=r.newAttributes;for(let B=0,V=D.length;B<V;B++)D[B]=0}function m(D){p(D,0)}function p(D,B){let V=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;V[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),O[D]!==B&&(i.vertexAttribDivisor(D,B),O[D]=B)}function M(){let D=r.newAttributes,B=r.enabledAttributes;for(let V=0,L=B.length;V<L;V++)B[V]!==D[V]&&(i.disableVertexAttribArray(V),B[V]=0)}function E(D,B,V,L,O,q,U){U===!0?i.vertexAttribIPointer(D,B,V,O,q):i.vertexAttribPointer(D,B,V,L,O,q)}function _(D,B,V,L){y();let O=L.attributes,q=V.getAttributes(),U=B.defaultAttributeValues;for(let H in q){let w=q[H];if(w.location>=0){let I=O[H];if(I===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(I=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(I=D.instanceColor)),I!==void 0){let F=I.normalized,Y=I.itemSize,me=e.get(I);if(me===void 0)continue;let W=me.buffer,ie=me.type,de=me.bytesPerElement,we=ie===i.INT||ie===i.UNSIGNED_INT||I.gpuType===el;if(I.isInterleavedBufferAttribute){let j=I.data,pe=j.isInterleavedBuffer===!0?j.stride:j.itemSize,He=I.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let Re=0;Re<w.locationSize;Re++)p(w.location+Re,j.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Re=0;Re<w.locationSize;Re++)m(w.location+Re);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Re=0;Re<w.locationSize;Re++)E(w.location+Re,Y/w.locationSize,ie,F,pe*de,(He+Y/w.locationSize*Re)*de,we)}else{if(I.isInstancedBufferAttribute){for(let j=0;j<w.locationSize;j++)p(w.location+j,I.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let j=0;j<w.locationSize;j++)m(w.location+j);i.bindBuffer(i.ARRAY_BUFFER,W);for(let j=0;j<w.locationSize;j++)E(w.location+j,Y/w.locationSize,ie,F,Y*de,Y/w.locationSize*j*de,we)}}else if(U!==void 0){let F=U[H];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(w.location,F);break;case 3:i.vertexAttrib3fv(w.location,F);break;case 4:i.vertexAttrib4fv(w.location,F);break;default:i.vertexAttrib1fv(w.location,F)}}}}M()}function S(){P();for(let D in n){let B=n[D];for(let V in B){let L=B[V];for(let O in L){let q=L[O];for(let U in q)h(q[U].object),delete q[U];delete L[O]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let V in B){let L=B[V];for(let O in L){let q=L[O];for(let U in q)h(q[U].object),delete q[U];delete L[O]}}delete n[D.id]}function x(D){for(let B in n){let V=n[B];for(let L in V){let O=V[L];if(O[D.id]===void 0)continue;let q=O[D.id];for(let U in q)h(q[U].object),delete q[U];delete O[D.id]}}}function v(D){for(let B in n){let V=n[B],L=D.isInstancedMesh===!0?D.id:0,O=V[L];if(O!==void 0){for(let q in O){let U=O[q];for(let H in U)h(U[H].object),delete U[H];delete O[q]}delete V[L],Object.keys(V).length===0&&delete n[B]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function dy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==jn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==Jn&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:_,maxSamples:S,samples:b}}function py(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ln,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,E=M*4,_=p.clippingState||null;l.value=_,_=h(g,u,E,f);for(let S=0;S!==E;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,_=f;E!==y;++E,_+=4)o.copy(d[E]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function ff(i,e,t){return new xo(i,{minFilter:Ti,generateMipmaps:e,type:Kn,colorSpace:Tr,depthBuffer:t})}function _o(i,e,t){return new ri({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Sn,blending:os,depthTest:!1,depthWrite:!1})}function Ey(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function My(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function vy(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function pf(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function by(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ka||f===ja)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new xo(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ka||f===ja,y=f===ls||f===js;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ol(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Ol(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Ka?u.mapping=ls:f===ja&&(u.mapping=js),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mr("WebGLRenderer: "+n+" extension not supported."),s}}}function wy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?Lr:Ir,_=new E(Math.ceil(M/3)*6,1),S=_.array;if(y!==null){let x=y.array;p=y.version;for(let v=0,P=0;v<M;v+=3){let R=x[v+0],D=x[v+1],B=x[v+2];S[P++]=R,S[P++]=D,S[P++]=D,S[P++]=B,S[P++]=B,S[P++]=R}}else{p=m.version;for(let x=0,v=0;x<M;x+=3){let P=x+0,R=x+1,D=x+2;S[v++]=P,S[v++]=R,S[v++]=R,S[v++]=D,S[v++]=D,S[v++]=P}}_.version=p;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Ty(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ry(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ay(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let _=a.attributes.position.count*E,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*S*4*d),x=new Ar(b,_,S,d);x.type=Jn,x.needsUpdate=!0;let v=E*4;for(let R=0;R<d;R++){let D=m[R],B=p[R],V=M[R],L=_*S*4*R;for(let O=0;O<D.count;O++){let q=O*v;f===!0&&(s.fromBufferAttribute(D,O),b[L+q+0]=s.x,b[L+q+1]=s.y,b[L+q+2]=s.z,b[L+q+3]=0),g===!0&&(s.fromBufferAttribute(B,O),b[L+q+4]=s.x,b[L+q+5]=s.y,b[L+q+6]=s.z,b[L+q+7]=0),y===!0&&(s.fromBufferAttribute(V,O),b[L+q+8]=s.x,b[L+q+9]=s.y,b[L+q+10]=s.z,b[L+q+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ve(_,S)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Cy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function Iy(i,e,t,n,s,r){let o=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),f=new Qr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,M=null,E=[],_=!1;this.setSize=function(S,b){o.setSize(S,b),a!==null&&a.setSize(S,b),l!==null&&l.setSize(S,b);for(let x=0;x<E.length;x++){let v=E[x];v.setSize&&v.setSize(S,b)}},this.setEffects=function(S){E=S,_=E.length>0&&E[0].isRenderPass===!0;let b=o.width,x=o.height;E.length>0&&a===null&&(a=new Hn(b,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(b,x,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(P=>P.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new wi(b,x),r===!0&&(c.format=Ri,c.type=cs)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(b,x),v&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,b){if(m||S.toneMapping===oi&&E.length===0)return!1;if(M=b,b!==null){let x=b.width,v=b.height;(o.width!==x||o.height!==v)&&this.setSize(x,v)}return _===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=oi,!0},this.hasRenderPass=function(){return _},this.end=function(S,b){S.toneMapping=p,m=!0;let x=o,v=a;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(S,v,x,b),R.needsSwap!==!1&&(x=v,v=v===a?l:a))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,d.defines={},_t.getTransfer(g)===wt&&(d.defines.SRGB_TRANSFER="");let P=Py[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(M),S.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=xf[e];t===void 0&&(t=new Int32Array(e),xf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function By(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),Kt(t,n)}}function Uy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),Kt(t,n)}}function Fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Kt(t,n)}}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=yh,i.needsUpdate=!0),i}function Yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(Ff):r=Uf,t.setTexture2D(e||r,s)}function Zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function $y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Of):r=zf,t.setTextureCube(e||r,s)}function Jy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kf,s)}function Ky(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Hy;case 35666:return Ny;case 35674:return By;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return Oy;case 35667:case 35671:return ky;case 35668:case 35672:return Gy;case 35669:case 35673:return zy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Jy}}function jy(i,e){i.uniform1fv(this.addr,e)}function Qy(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function e_(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function t_(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function n_(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function i_(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function s_(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function o_(i,e){i.uniform2iv(this.addr,e)}function a_(i,e){i.uniform3iv(this.addr,e)}function l_(i,e){i.uniform4iv(this.addr,e)}function c_(i,e){i.uniform1uiv(this.addr,e)}function h_(i,e){i.uniform2uiv(this.addr,e)}function u_(i,e){i.uniform3uiv(this.addr,e)}function d_(i,e){i.uniform4uiv(this.addr,e)}function f_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gl(Ff):o=Uf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gf,r[o])}function m_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gl(Of):o=zf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function g_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||kf,r[o])}function x_(i){switch(i){case 5126:return jy;case 35664:return Qy;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function Mf(i,e){i.seq.push(e),i.map[e.id]=e}function y_(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mf(t,c===void 0?new Fh(a,i,e):new Oh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new kh(a),Mf(t,d)),t=d}}}function vf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function M_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function v_(i){_t._getMatrix(bf,_t.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Rr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+M_(i.getShaderSource(e),a)}else return r}function b_(i,e){let t=v_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function w_(i,e){let t=S_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function T_(){_t.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function A_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Gh(i){return i.replace(P_,I_)}function I_(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gh(t)}function Rf(i){return i.replace(L_,D_)}function D_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function N_(i){return H_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":B_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function k_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=N_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=U_(t),d=O_(t),u=R_(t),f=A_(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(go).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(go).join(`
`),m.length>0&&(m+=`
`)):(y=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?mt.tonemapping_pars_fragment:"",t.toneMapping!==oi?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),T_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=Gh(o),o=wf(o,t),o=Tf(o,t),a=Gh(a),a=wf(a,t),a=Tf(a,t),o=Rf(o),a=Rf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+o,E=p+m+a,_=vf(s,s.VERTEX_SHADER,M),S=vf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,_),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(_)||"",V=s.getShaderInfoLog(S)||"",L=D.trim(),O=B.trim(),q=V.trim(),U=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let w=Sf(s,_,"vertex"),I=Sf(s,S,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+w+`
`+I)}else L!==""?nt("WebGLProgram: Program Info Log:",L):(O===""||q==="")&&(H=!1);H&&(R.diagnostics={runnable:U,programLog:L,vertexShader:{log:O,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new er(s,g),v=C_(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,__)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}function z_(i){return i===Wi||i===fo||i===po}function V_(i,e,t,n,s,r){let o=new ks,a=new zh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,P,R,D,B){let V=R.fog,L=D.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||O,q),H=u[x.type],w=n.precision;x.precision!==null&&(w=n.getMaxPrecision(x.precision),w!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",w,"instead."));let I=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=I!==void 0?I.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let me,W,ie,de;if(H){let Ue=li[H];me=Ue.vertexShader,W=Ue.fragmentShader}else{me=x.vertexShader,W=x.fragmentShader;let Ue=a.getVertexShaderStage(x),Rt=a.getFragmentShaderStage(x);a.update(x,Ue,Rt),ie=Ue.id,de=Rt.id}let we=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,Re=!!x.map,be=!!x.matcap,xe=!!U,ne=xe&&U.isPMREMTexture===!0,J=!!x.aoMap,$=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,Ne=!!x.displacementMap,Ae=!!x.emissiveMap,Ye=!!x.metalnessMap,Ve=!!x.roughnessMap,Xe=x.anisotropy>0,X=x.clearcoat>0,st=x.diffuseRoughness>0,ze=x.dispersion>0,it=x.retroreflectivity>0,ye=x.iridescence>0,Et=x.sheen>0,We=x.transmission>0,Qe=Xe&&!!x.anisotropyMap,N=X&&!!x.clearcoatMap,T=X&&!!x.clearcoatNormalMap,K=X&&!!x.clearcoatRoughnessMap,_e=st&&!!x.diffuseRoughnessMap,re=ye&&!!x.iridescenceMap,Me=ye&&!!x.iridescenceThicknessMap,Se=Et&&!!x.sheenColorMap,ae=Et&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Pe=!!x.specularColorMap,z=!!x.specularIntensityMap,he=We&&!!x.transmissionMap,le=We&&!!x.thicknessMap,Le=!!x.gradientMap,Ce=!!x.alphaMap,Ie=x.alphaTest>0,je=!!x.alphaHash,dt=!!x.extensions,Te=oi;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Te=i.toneMapping);let tt=ne?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ut={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:W,defines:x.defines,customVertexShaderID:ie,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:w,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:be,envMap:xe,envMapMode:xe&&U.mapping,envMapPMREM:ne,envMapMaxLod:ne?tt.length-1:null,envMapSize:ne?tt[0].width:null,aoMap:J,lightMap:$,bumpMap:ge,normalMap:oe,displacementMap:Ne,emissiveMap:Ae,normalMapObjectSpace:oe&&x.normalMapType===Vd,normalMapTangentSpace:oe&&x.normalMapType===Bl,packedNormalMap:oe&&x.normalMapType===Bl&&z_(x.normalMap.format),metalnessMap:Ye,roughnessMap:Ve,anisotropy:Xe,anisotropyMap:Qe,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:st,diffuseRoughnessMap:_e,dispersion:ze,retroreflection:it,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:Me,sheen:Et,sheenColorMap:Se,sheenRoughnessMap:ae,specularMap:ce,specularColorMap:Pe,specularIntensityMap:z,transmission:We,transmissionMap:he,thicknessMap:le,gradientMap:Le,opaque:x.transparent===!1&&x.blending===Ks&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ie,alphaHash:je,combine:x.combine,mapUv:Re&&f(x.map.channel),aoMapUv:J&&f(x.aoMap.channel),lightMapUv:$&&f(x.lightMap.channel),bumpMapUv:ge&&f(x.bumpMap.channel),normalMapUv:oe&&f(x.normalMap.channel),displacementMapUv:Ne&&f(x.displacementMap.channel),emissiveMapUv:Ae&&f(x.emissiveMap.channel),metalnessMapUv:Ye&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:Qe&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:ce&&f(x.specularMap.channel),specularColorMapUv:Pe&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:he&&f(x.transmissionMap.channel),thicknessMapUv:le&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(oe||Xe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Re||Ce),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ut.vertexUv1s=l.has(1),ut.vertexUv2s=l.has(2),ut.vertexUv3s=l.has(3),l.clear(),ut}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)v.push(P),v.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(v,x),p(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function p(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let v=u[x.type],P;if(v){let R=li[v];P=cf.clone(R.uniforms)}else P=x.uniforms;return P}function E(x,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new k_(i,v,x,s),c.push(P),h.set(v,P)),P}function _(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function W_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function X_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,y,m,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=o(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=p),e++,M}function l(u,f,g,y,m,p,M){M.reversedDepth===!0&&(m=-m);let E=a(u,f,g,y,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(u,f,g,y,m,p){let M=a(u,f,g,y,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||X_),n.length>1&&n.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function q_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Pf,i.set(n,[o])):s>=r.length?(o=new Pf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new et};break;case"SpotLight":t={position:new k,direction:new k,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Z_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function J_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){let e=new Y_,t=Z_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Ct,o=new Ct;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,M=0,E=0,_=0,S=0,b=0,x=0,v=0,P=0,R=0;c.sort(J_);for(let B=0,V=c.length;B<V;B++){let L=c[B],O=L.color,q=L.intensity,U=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Wi?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*q,d+=O.g*q,u+=O.b*q;else if(L.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(L.sh.coefficients[w],q);R++}else if(L.isSunLight){let w=e.get(L);if(w.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize.copy(I.mapSize).multiply(I.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=H;let Y=I.getViewportCount();for(let me=0;me<Y;me++)n.sunShadowMatrix[y+me]=I.getMatrix(me),n.sunShadowCascade[y+me]=I._cascadeData[me];y+=Y,g++}n.sun[f]=w,f++}else if(L.isDirectionalLight){let w=e.get(L);if(w.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=w,m++}else if(L.isSpotLight){let w=e.get(L);w.position.setFromMatrixPosition(L.matrixWorld),w.color.copy(O).multiplyScalar(q),w.distance=U,w.coneCos=Math.cos(L.angle),w.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),w.decay=L.decay,n.spot[M]=w;let I=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,I.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[M]=I.matrix,L.castShadow){let F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,n.spotShadow[M]=F,n.spotShadowMap[M]=H,x++}M++}else if(L.isRectAreaLight){let w=e.get(L);w.color.copy(O).multiplyScalar(q),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=w,E++}else if(L.isPointLight){let w=e.get(L);if(w.color.copy(L.color).multiplyScalar(L.intensity),w.distance=L.distance,w.decay=L.decay,L.castShadow){let I=L.shadow,F=t.get(L);F.shadowIntensity=I.intensity,F.shadowBias=I.bias,F.shadowNormalBias=I.normalBias,F.shadowRadius=I.radius,F.shadowMapSize=I.mapSize,F.shadowCameraNear=I.camera.near,F.shadowCameraFar=I.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=L.shadow.matrix,b++}n.point[p]=w,p++}else if(L.isHemisphereLight){let w=e.get(L);w.skyColor.copy(L.color).multiplyScalar(q),w.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=w,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==M||D.rectAreaLength!==E||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==x||D.numSpotMaps!==v||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=M,D.rectAreaLength=E,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=x,D.numSpotMaps=v,D.numLightProbes=R,n.version=$_++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let _=c[M];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function If(i){let e=new K_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function j_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new If(i),e.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function iE(i,e,t){let n=new Oi,s=new ve,r=new ve,o=new Ft,a=new Ha,l=new Na,c={},h=t.maxTextureSize,d={[Vi]:Sn,[Sn]:Vi,[$t]:$t},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Q_,fragmentShader:eE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new A(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let p=this.type;this.render=function(b,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===$a&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(os),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let V=p!==this.type;V&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=b.length;L<O;L++){let q=b[L],U=q.shadow;if(U===void 0){nt("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let w=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=w,U.map===null||V===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Js){if(q.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hn(s.x,s.y,{format:Wi,type:Kn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new wi(s.x,s.y,Jn),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=Mi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on}else q.isPointLight?(U.map=new xo(s.x),U.map.depthTexture=new Nr(s.x,$n)):(U.map=new Hn(s.x,s.y),U.map.depthTexture=new wi(s.x,s.y,$n)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=Mi,this.type===ro?(U.map.depthTexture.compareFunction=w?xh:gh,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=on,U.map.depthTexture.magFilter=on);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let I=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,v);let F=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let Y=0;Y<I;Y++){let me=U.getCamera(Y);if(q.isPointLight){let W=U.camera,ie=U.matrix,de=q.distance||W.far;de!==W.far&&(W.far=de,W.updateProjectionMatrix()),mo.setFromMatrixPosition(q.matrixWorld),W.position.copy(mo),Uh.copy(W.position),Uh.add(tE[Y]),W.up.copy(nE[Y]),W.lookAt(Uh),W.updateMatrixWorld(),ie.makeTranslation(-mo.x,-mo.y,-mo.z),Lf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Lf,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(Y);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),B.viewport(o)}n=U.getFrustum(Y),_(x,v,me,q,F,this.type)}U.isPointLightShadow!==!0&&this.type===Js&&M(U,v),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,D)};function M(b,x){let v=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Hn(s.x,s.y,{format:Wi,type:Kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,v,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function E(b,x,v,P){let R=null,D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,V=x.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let O=L[V];O===void 0&&(O=R.clone(),L[V]=O,x.addEventListener("dispose",S)),R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Js?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=v}return R}function _(b,x,v,P,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Js)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let L=e.update(b),O=b.material;if(Array.isArray(O)){let q=L.groups;for(let U=0,H=q.length;U<H;U++){let w=q[U],I=O[w.materialIndex];if(I&&I.visible){let F=E(b,I,P,D);b.onBeforeShadow(i,b,x,v,L,F,w),i.renderBufferDirect(v,null,L,F,b,w),b.onAfterShadow(i,b,x,v,L,F,w)}}}else if(O.visible){let q=E(b,O,P,D);b.onBeforeShadow(i,b,x,v,L,q,null),i.renderBufferDirect(v,null,L,q,b,null),b.onAfterShadow(i,b,x,v,L,q,null)}}let V=b.children;for(let L=0,O=V.length;L<O;L++)_(V[L],x,v,P,R,D)}function S(b){b.target.removeEventListener("dispose",S);for(let v in c){let P=c[v],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function sE(i,e){function t(){let z=!1,he=new Ft,le=null,Le=new Ft(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!z&&(i.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,Ie,je,dt,Te){Te===!0&&(Ce*=dt,Ie*=dt,je*=dt),he.set(Ce,Ie,je,dt),Le.equals(he)===!1&&(i.clearColor(Ce,Ie,je,dt),Le.copy(he))},reset:function(){z=!1,le=null,Le.set(-1,0,0,0)}}}function n(){let z=!1,he=!1,le=null,Le=null,Ce=null;return{setReversed:function(Ie){if(he!==Ie){let je=e.get("EXT_clip_control");Ie?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),he=Ie;let dt=Ce;Ce=null,this.setClear(dt)}},getReversed:function(){return he},setTest:function(Ie){Ie?j(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Ie){le!==Ie&&!z&&(i.depthMask(Ie),le=Ie)},setFunc:function(Ie){if(he&&(Ie=ef[Ie]),Le!==Ie){switch(Ie){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ie}},setLocked:function(Ie){z=Ie},setClear:function(Ie){Ce!==Ie&&(Ce=Ie,he&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){z=!1,le=null,Le=null,Ce=null,he=!1}}}function s(){let z=!1,he=null,le=null,Le=null,Ce=null,Ie=null,je=null,dt=null,Te=null;return{setTest:function(tt){z||(tt?j(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(tt){he!==tt&&!z&&(i.stencilMask(tt),he=tt)},setFunc:function(tt,ut,Ue){(le!==tt||Le!==ut||Ce!==Ue)&&(i.stencilFunc(tt,ut,Ue),le=tt,Le=ut,Ce=Ue)},setOp:function(tt,ut,Ue){(Ie!==tt||je!==ut||dt!==Ue)&&(i.stencilOp(tt,ut,Ue),Ie=tt,je=ut,dt=Ue)},setLocked:function(tt){z=tt},setClear:function(tt){Te!==tt&&(i.clearStencil(tt),Te=tt)},reset:function(){z=!1,he=null,le=null,Le=null,Ce=null,Ie=null,je=null,dt=null,Te=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,M=null,E=null,_=null,S=null,b=null,x=null,v=new et(0,0,0),P=0,R=!1,D=null,B=null,V=null,L=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(w)[1]),U=H>=1):w.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),U=H>=2);let I=null,F={},Y=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),W=new Ft().fromArray(Y),ie=new Ft().fromArray(me);function de(z,he,le,Le){let Ce=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(z,Ie),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<le;je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(he+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ie}let we={};we[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Hs),ge(!1),oe(Jc),j(i.CULL_FACE),J(os);function j(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function pe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function He(z,he){return u[z]!==he?(i.bindFramebuffer(z,he),u[z]=he,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(z,he){let le=g,Le=!1;if(z){le=f.get(he),le===void 0&&(le=[],f.set(he,le));let Ce=z.textures;if(le.length!==Ce.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,je=Ce.length;Ie<je;Ie++)le[Ie]=i.COLOR_ATTACHMENT0+Ie;le.length=Ce.length,Le=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Le=!0);Le&&i.drawBuffers(le)}function be(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let xe={[as]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[bd]:i.FUNC_REVERSE_SUBTRACT};xe[Sd]=i.MIN,xe[wd]=i.MAX;let ne={[Td]:i.ZERO,[Rd]:i.ONE,[Ad]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[Hd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Pd]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Id]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[Ud]:i.CONSTANT_ALPHA,[Fd]:i.ONE_MINUS_CONSTANT_ALPHA};function J(z,he,le,Le,Ce,Ie,je,dt,Te,tt){if(z===os){m===!0&&(pe(i.BLEND),m=!1);return}if(m===!1&&(j(i.BLEND),m=!0),z!==Md){if(z!==p||tt!==R){if((M!==as||S!==as)&&(i.blendEquation(i.FUNC_ADD),M=as,S=as),tt)switch(z){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",z);break}E=null,_=null,b=null,x=null,v.set(0,0,0),P=0,p=z,R=tt}return}Ce=Ce||he,Ie=Ie||le,je=je||Le,(he!==M||Ce!==S)&&(i.blendEquationSeparate(xe[he],xe[Ce]),M=he,S=Ce),(le!==E||Le!==_||Ie!==b||je!==x)&&(i.blendFuncSeparate(ne[le],ne[Le],ne[Ie],ne[je]),E=le,_=Le,b=Ie,x=je),(dt.equals(v)===!1||Te!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Te),v.copy(dt),P=Te),p=z,R=!1}function $(z,he){z.side===$t?pe(i.CULL_FACE):j(i.CULL_FACE);let le=z.side===Sn;he&&(le=!le),ge(le),z.blending===Ks&&z.transparent===!1?J(os):J(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Le=z.stencilWrite;a.setTest(Le),Le&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function oe(z){z!==_d?(j(i.CULL_FACE),z!==B&&(z===Jc?i.cullFace(i.BACK):z===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),B=z}function Ne(z){z!==V&&(U&&i.lineWidth(z),V=z)}function Ae(z,he,le){z?(j(i.POLYGON_OFFSET_FILL),(L!==he||O!==le)&&(L=he,O=le,o.getReversed()&&(he=-he,le=-le),i.polygonOffset(he,le))):pe(i.POLYGON_OFFSET_FILL)}function Ye(z){z?j(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function Ve(z){z===void 0&&(z=i.TEXTURE0+q-1),I!==z&&(i.activeTexture(z),I=z)}function Xe(z,he,le){le===void 0&&(I===null?le=i.TEXTURE0+q-1:le=I);let Le=F[le];Le===void 0&&(Le={type:void 0,texture:void 0},F[le]=Le),(Le.type!==z||Le.texture!==he)&&(I!==le&&(i.activeTexture(le),I=le),i.bindTexture(z,he||we[z]),Le.type=z,Le.texture=he)}function X(){let z=F[I];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function it(){try{i.texSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function ye(){try{i.texSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function Qe(){try{i.texStorage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function N(){try{i.texStorage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){rt("WebGLState:",z)}}function K(){try{i.texImage3D(...arguments)}catch(z){rt("WebGLState:",z)}}function _e(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function re(z,he){d[z]!==he&&(i.pixelStorei(z,he),d[z]=he)}function Me(z){W.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),W.copy(z))}function Se(z){ie.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ie.copy(z))}function ae(z,he){let le=c.get(he);le===void 0&&(le=new WeakMap,c.set(he,le));let Le=le.get(z);Le===void 0&&(Le=i.getUniformBlockIndex(he,z.name),i.uniformBlockBinding(he,Le,Le),le.set(z,Le))}function ce(z,he,le){let Ce=c.get(he).get(z);l[Ce]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,le),l[Ce]=le)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},I=null,F={},u={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,M=null,E=null,_=null,S=null,b=null,x=null,v=new et(0,0,0),P=0,R=!1,D=null,B=null,V=null,L=null,O=null,W.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:pe,bindFramebuffer:He,drawBuffers:Re,useProgram:be,setBlending:J,setMaterial:$,setFlipSided:ge,setCullFace:oe,setLineWidth:Ne,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:Ve,bindTexture:Xe,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ze,texImage2D:T,texImage3D:K,pixelStorei:re,getParameter:_e,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:Qe,texStorage3D:N,texSubImage2D:it,texSubImage3D:ye,compressedTexSubImage2D:Et,compressedTexSubImage3D:We,scissor:Me,viewport:Se,reset:Pe}}function rE(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return m?new OffscreenCanvas(N,T):Bs("canvas")}function M(N,T,K){let _e=1,re=Qe(N);if((re.width>K||re.height>K)&&(_e=K/Math.max(re.width,re.height)),_e<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let Me=Math.floor(_e*re.width),Se=Math.floor(_e*re.height);u===void 0&&(u=p(Me,Se));let ae=T?p(Me,Se):u;return ae.width=Me,ae.height=Se,ae.getContext("2d").drawImage(N,0,0,Me,Se),nt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Me+"x"+Se+")."),ae}else return"data"in N&&nt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function E(N){return N.generateMipmaps}function _(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,T,K,_e,re,Me=!1){if(N!==null){if(i[N]!==void 0)return i[N];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Se;_e&&(Se=e.get("EXT_texture_norm16"),Se||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=T;if(T===i.RED&&(K===i.FLOAT&&(ae=i.R32F),K===i.HALF_FLOAT&&(ae=i.R16F),K===i.UNSIGNED_BYTE&&(ae=i.R8),K===i.UNSIGNED_SHORT&&Se&&(ae=Se.R16_EXT),K===i.SHORT&&Se&&(ae=Se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.R8UI),K===i.UNSIGNED_SHORT&&(ae=i.R16UI),K===i.UNSIGNED_INT&&(ae=i.R32UI),K===i.BYTE&&(ae=i.R8I),K===i.SHORT&&(ae=i.R16I),K===i.INT&&(ae=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ae=i.RG32F),K===i.HALF_FLOAT&&(ae=i.RG16F),K===i.UNSIGNED_BYTE&&(ae=i.RG8),K===i.UNSIGNED_SHORT&&Se&&(ae=Se.RG16_EXT),K===i.SHORT&&Se&&(ae=Se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RG8UI),K===i.UNSIGNED_SHORT&&(ae=i.RG16UI),K===i.UNSIGNED_INT&&(ae=i.RG32UI),K===i.BYTE&&(ae=i.RG8I),K===i.SHORT&&(ae=i.RG16I),K===i.INT&&(ae=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),K===i.UNSIGNED_INT&&(ae=i.RGB32UI),K===i.BYTE&&(ae=i.RGB8I),K===i.SHORT&&(ae=i.RGB16I),K===i.INT&&(ae=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),K===i.UNSIGNED_INT&&(ae=i.RGBA32UI),K===i.BYTE&&(ae=i.RGBA8I),K===i.SHORT&&(ae=i.RGBA16I),K===i.INT&&(ae=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Se&&(ae=Se.RGB16_EXT),K===i.SHORT&&Se&&(ae=Se.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),T===i.RGBA){let ce=Me?Rr:_t.getTransfer(re);K===i.FLOAT&&(ae=i.RGBA32F),K===i.HALF_FLOAT&&(ae=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ae=ce===wt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Se&&(ae=Se.RGBA16_EXT),K===i.SHORT&&Se&&(ae=Se.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(N,T){let K;return N?T===null||T===$n||T===cs?K=i.DEPTH24_STENCIL8:T===Jn?K=i.DEPTH32F_STENCIL8:T===Qs&&(K=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===cs?K=i.DEPTH_COMPONENT24:T===Jn?K=i.DEPTH_COMPONENT32F:T===Qs&&(K=i.DEPTH_COMPONENT16),K}function v(N,T){return E(N)===!0||N.isFramebufferTexture&&N.minFilter!==on&&N.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function P(N){let T=new WeakRef(N);n.get(N).__ref=T,g.add(T),y.register(N,T,T)}function R(N){let T=n.get(N).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function D(N){V(N.target)}function B(N){L(N.target)}function V(N){N.removeEventListener("dispose",D),R(N),q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function L(N){N.removeEventListener("dispose",B),R(N),H(N)}function O(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):V(T))}g.clear(),d.clear()}function q(N){let T=n.get(N);if(T.__webglInit===void 0)return;let K=N.source,_e=f.get(K);if(_e){let re=_e[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&U(N),Object.keys(_e).length===0&&f.delete(K)}n.remove(N)}function U(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let K=N.source,_e=f.get(K);delete _e[T.__cacheKey],o.memory.textures--}function H(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&V(K),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let Me=0;Me<T.__webglFramebuffer[re].length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[re][Me]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _e=N.textures;for(let re=0,Me=_e.length;re<Me;re++){let Se=n.get(_e[re]);Se.__webglTexture&&(i.deleteTexture(Se.__webglTexture),o.memory.textures--),n.remove(_e[re])}n.remove(N)}let w=0;function I(){w=0}function F(){return w}function Y(N){w=N}function me(){let N=w;return N>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,N}function W(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ie(N,T){let K=n.get(N);if(N.isVideoTexture&&Et(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let _e=N.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,N,T);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function de(N,T){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){$(K,N,T);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function we(N,T){let K=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){$(K,N,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function j(N,T){let K=n.get(N);if(N.version>0&&K.__version!==N.version){ge(K,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let pe={[ii]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},He={[on]:i.NEAREST,[Gd]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},Re={[Xd]:i.NEVER,[yh]:i.ALWAYS,[qd]:i.LESS,[gh]:i.LEQUAL,[Yd]:i.EQUAL,[xh]:i.GEQUAL,[Zd]:i.GREATER,[$d]:i.NOTEQUAL};function be(N,T){if(T.type===Jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Qa||T.magFilter===ao||T.magFilter===Ti||T.minFilter===vn||T.minFilter===Qa||T.minFilter===ao||T.minFilter===Ti)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,pe[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,pe[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,pe[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,He[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,He[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==ao&&T.minFilter!==Ti||T.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(N,T){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),P(T));let _e=T.source,re=f.get(_e);re===void 0&&(re={},f.set(_e,re));let Me=W(T);if(Me!==N.__cacheKey){re[Me]===void 0&&(re[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),re[Me].usedTimes++;let Se=re[N.__cacheKey];Se!==void 0&&(re[N.__cacheKey].usedTimes--,Se.usedTimes===0&&U(T)),N.__cacheKey=Me,N.__webglTexture=re[Me].texture}return K}function ne(N,T,K){return Math.floor(Math.floor(N/K)/T)}function J(N,T,K,_e){let Me=N.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,_e,T.data);else{Me.sort((z,he)=>z.start-he.start);let Se=0;for(let z=1;z<Me.length;z++){let he=Me[Se],le=Me[z],Le=he.start+he.count,Ce=ne(le.start,T.width,4),Ie=ne(he.start,T.width,4);le.start<=Le+1&&Ce===Ie&&ne(le.start+le.count-1,T.width,4)===Ce?he.count=Math.max(he.count,le.start+le.count-he.start):(++Se,Me[Se]=le)}Me.length=Se+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,he=Me.length;z<he;z++){let le=Me[z],Le=Math.floor(le.start/4),Ce=Math.ceil(le.count/4),Ie=Le%T.width,je=Math.floor(Le/T.width),dt=Ce,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ie,je,dt,Te,K,_e,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(N,T,K){let _e=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=i.TEXTURE_3D);let re=xe(N,T),Me=T.source;t.bindTexture(_e,N.__webglTexture,i.TEXTURE0+K);let Se=n.get(Me);if(Me.version!==Se.__version||re===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap!="undefined"&&T.image instanceof ImageBitmap)===!1){let Te=_t.getPrimaries(_t.workingColorSpace),tt=T.colorSpace===Ai?null:_t.getPrimaries(T.colorSpace),ut=T.colorSpace===Ai||Te===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=M(T.image,!1,s.maxTextureSize);ce=We(T,ce);let Pe=r.convert(T.format,T.colorSpace),z=r.convert(T.type),he=b(T.internalFormat,Pe,z,T.normalized,T.colorSpace,T.isVideoTexture);be(_e,T);let le,Le=T.mipmaps,Ce=T.isVideoTexture!==!0,Ie=Se.__version===void 0||re===!0,je=Me.dataReady,dt=v(T,ce);if(T.isDepthTexture)he=x(T.format===Ri,T.type),Ie&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Pe,z,null));else if(T.isDataTexture)if(Le.length>0){Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,dt,he,Le[0].width,Le[0].height);for(let Te=0,tt=Le.length;Te<tt;Te++)le=Le[Te],Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,z,le.data):t.texImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,Pe,z,le.data);T.generateMipmaps=!1}else Ce?(Ie&&t.texStorage2D(i.TEXTURE_2D,dt,he,ce.width,ce.height),je&&J(T,ce,Pe,z)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Pe,z,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,Le[0].width,Le[0].height,ce.depth);for(let Te=0,tt=Le.length;Te<tt;Te++)if(le=Le[Te],T.format!==jn)if(Pe!==null)if(Ce){if(je)if(T.layerUpdates.size>0){let ut=Ch(le.width,le.height,T.format,T.type);for(let Ue of T.layerUpdates){let Rt=le.data.subarray(Ue*ut/le.data.BYTES_PER_ELEMENT,(Ue+1)*ut/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Ue,le.width,le.height,1,Pe,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ce.depth,Pe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,he,le.width,le.height,ce.depth,0,le.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ce.depth,Pe,z,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,he,le.width,le.height,ce.depth,0,Pe,z,le.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&Ie&&t.texStorage2D(i.TEXTURE_2D,dt,he,Le[0].width,Le[0].height);for(let Te=0,tt=Le.length;Te<tt;Te++)le=Le[Te],T.format!==jn?Pe!==null?Ce?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,le.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,z,le.data):t.texImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,Pe,z,le.data)}else if(T.isDataArrayTexture)if(Ce){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,ce.width,ce.height,ce.depth),je)if(T.layerUpdates.size>0){let Te=Ch(ce.width,ce.height,T.format,T.type);for(let tt of T.layerUpdates){let ut=ce.data.subarray(tt*Te/ce.data.BYTES_PER_ELEMENT,(tt+1)*Te/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ce.width,ce.height,1,Pe,z,ut)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Pe,z,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,Pe,z,ce.data);else if(T.isData3DTexture)Ce?(Ie&&t.texStorage3D(i.TEXTURE_3D,dt,he,ce.width,ce.height,ce.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Pe,z,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,Pe,z,ce.data);else if(T.isFramebufferTexture){if(Ie)if(Ce)t.texStorage2D(i.TEXTURE_2D,dt,he,ce.width,ce.height);else{let Te=ce.width,tt=ce.height;for(let ut=0;ut<dt;ut++)t.texImage2D(i.TEXTURE_2D,ut,he,Te,tt,0,Pe,z,null),Te>>=1,tt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ce.parentNode!==Te){Te.appendChild(ce),d.add(T),Te.onpaint=tt=>{let ut=tt.changedElements;for(let Ue of d)ut.includes(Ue.image)&&(Ue.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ut=i.RGBA,Ue=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,Ue,Rt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ce&&Ie){let Te=Qe(Le[0]);t.texStorage2D(i.TEXTURE_2D,dt,he,Te.width,Te.height)}for(let Te=0,tt=Le.length;Te<tt;Te++)le=Le[Te],Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Pe,z,le):t.texImage2D(i.TEXTURE_2D,Te,he,Pe,z,le);T.generateMipmaps=!1}else if(Ce){if(Ie){let Te=Qe(ce);t.texStorage2D(i.TEXTURE_2D,dt,he,Te.width,Te.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,z,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,Pe,z,ce);E(T)&&T.mipmapsAutoUpdate===!0&&_(_e),Se.__version=Me.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ge(N,T,K){if(T.image.length!==6)return;let _e=xe(N,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+K);let Me=n.get(re);if(re.version!==Me.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);let Se=_t.getPrimaries(_t.workingColorSpace),ae=T.colorSpace===Ai?null:_t.getPrimaries(T.colorSpace),ce=T.colorSpace===Ai||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,he=[];for(let Ue=0;Ue<6;Ue++)!Pe&&!z?he[Ue]=M(T.image[Ue],!0,s.maxCubemapSize):he[Ue]=z?T.image[Ue].image:T.image[Ue],he[Ue]=We(T,he[Ue]);let le=he[0],Le=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Ie=b(T.internalFormat,Le,Ce,T.normalized,T.colorSpace),je=T.isVideoTexture!==!0,dt=Me.__version===void 0||_e===!0,Te=re.dataReady,tt=v(T,le);be(i.TEXTURE_CUBE_MAP,T);let ut;if(T.isDepthTexture){if(Ie=x(T.format===Ri,T.type),dt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ie,le.width,le.height,0,Le,Ce,null)}else if(Pe){je&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ie,le.width,le.height);for(let Ue=0;Ue<6;Ue++){ut=he[Ue].mipmaps;for(let Rt=0;Rt<ut.length;Rt++){let tn=ut[Rt];T.format!==jn?Le!==null?je?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,0,0,tn.width,tn.height,Le,tn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,Ie,tn.width,tn.height,0,tn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,0,0,tn.width,tn.height,Le,Ce,tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,Ie,tn.width,tn.height,0,Le,Ce,tn.data)}}}else{if(ut=T.mipmaps,je&&dt){ut.length>0&&tt++;let Ue=Qe(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Ie,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(z){je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he[Ue].width,he[Ue].height,Le,Ce,he[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ie,he[Ue].width,he[Ue].height,0,Le,Ce,he[Ue].data);for(let Rt=0;Rt<ut.length;Rt++){let Pi=ut[Rt].image[Ue].image;je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,0,0,Pi.width,Pi.height,Le,Ce,Pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,Ie,Pi.width,Pi.height,0,Le,Ce,Pi.data)}}else{je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Le,Ce,he[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Ie,Le,Ce,he[Ue]);for(let Rt=0;Rt<ut.length;Rt++){let tn=ut[Rt];je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,0,0,Le,Ce,tn.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,Ie,Le,Ce,tn.image[Ue])}}}E(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Me.__version=re.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function oe(N,T,K,_e,re,Me){let Se=r.convert(K.format,K.colorSpace),ae=r.convert(K.type),ce=b(K.internalFormat,Se,ae,K.normalized,K.colorSpace),Pe=n.get(T),z=n.get(K);if(z.__renderTarget=T,!Pe.__hasExternalTextures){let he=Math.max(1,T.width>>Me),le=Math.max(1,T.height>>Me);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Me,ce,he,le,T.depth,0,Se,ae,null):t.texImage2D(re,Me,ce,he,le,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,re,z.__webglTexture,0,it(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,re,z.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(N,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let _e=T.depthTexture,re=_e&&_e.isDepthTexture?_e.type:null,Me=x(T.stencilBuffer,re),Se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(T),Me,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(T),Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,N)}else{let _e=T.textures;for(let re=0;re<_e.length;re++){let Me=_e[re],Se=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),ce=b(Me.internalFormat,Se,ae,Me.normalized,Me.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(T),ce,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(T),ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ce,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(N,T,K){let _e=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let Me=_e?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),_e?j(T.depthTexture,0):ie(T.depthTexture,0);let Se=re.__webglTexture,ae=it(T),ce=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Pe=T.depthTexture.format===Ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Mi)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ce,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ce,Se,0);else if(T.depthTexture.format===Ri)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ce,Se,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ce,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(N){let T=n.get(N),K=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let _e=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",re)};_e.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=_e}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)Ae(T.__webglFramebuffer[_e],N,_e);else N.texture.mipmaps.length>0?Ae(T.__webglFramebuffer[0],N,0):Ae(T.__webglFramebuffer,N,0);else if(K){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=i.createRenderbuffer(),Ne(T.__webglDepthbuffer[_e],N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ne(T.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(N,T,K){let _e=n.get(N);T!==void 0&&oe(_e.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ye(N)}function Xe(N){let T=N.texture,K=n.get(N),_e=n.get(T);N.addEventListener("dispose",B),P(N);let re=N.textures,Me=N.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=T.version,o.memory.textures++),Me){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let ce=0;ce<T.mipmaps.length;ce++)K.__webglFramebuffer[ae][ce]=i.createFramebuffer()}else K.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)K.__webglFramebuffer[ae]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,ce=re.length;ae<ce;ae++){let Pe=n.get(re[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let ce=re[ae];K.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Pe=r.convert(ce.format,ce.colorSpace),z=r.convert(ce.type),he=b(ce.internalFormat,Pe,z,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),le=it(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,he,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(K.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),be(i.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)oe(K.__webglFramebuffer[ae][ce],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else oe(K.__webglFramebuffer[ae],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);E(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let ae=0,ce=re.length;ae<ce;ae++){let Pe=re[ae],z=n.get(Pe),he=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(he=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,z.__webglTexture),be(he,Pe),oe(K.__webglFramebuffer,N,Pe,i.COLOR_ATTACHMENT0+ae,he,0),E(Pe)&&_(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,_e.__webglTexture),be(ae,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)oe(K.__webglFramebuffer[ce],N,T,i.COLOR_ATTACHMENT0,ae,ce);else oe(K.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,ae,0);E(T)?_(ae):T.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ye(N)}function X(N){let T=N.textures;for(let K=0,_e=T.length;K<_e;K++){let re=T[K];if(E(re)&&re.mipmapsAutoUpdate===!0){let Me=S(N),Se=n.get(re).__webglTexture;t.bindTexture(Me,Se),_(Me),t.unbindTexture()}}}let st=[];function ze(N){if(N.samples>0){if(ye(N)===!1){let T=N.textures,K=N.width,_e=N.height,re=i.COLOR_BUFFER_BIT,Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(N),ae=T.length>1;if(ae)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let z=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,re,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&st.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let z=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function it(N){return Math.min(s.maxSamples,N.samples)}function ye(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function We(N,T){let K=N.colorSpace,_e=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Tr&&K!==Ai&&(_t.getTransfer(K)===wt?(_e!==jn||re!==Rn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",K)),T}function Qe(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=I,this.getTextureUnits=F,this.setTextureUnits=Y,this.setTexture2D=ie,this.setTexture2DArray=de,this.setTexture3D=we,this.setTextureCube=j,this.rebindTextures=Ve,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ye,this.dispose=O}function oE(i,e){function t(n,s=Ai){let r,o=_t.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===ph)return i.RGB;if(n===jn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ri)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===fo||n===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===yl||n===_l||n===El||n===Ml||n===vl||n===bl||n===Sl||n===wl||n===Tl||n===Rl||n===Al||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Hl||n===po||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function hE(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Th(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,_=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(cE.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uE(i,e,t,n){let s={},r={};function o(M,E){let _=E.program;n.uniformBlockBinding(M,_,s[M.id])}function a(M,E){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m));let S=E.program;n.updateUBOMapping(M,S);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let E=i.createBuffer(),_=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],_=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,x=_.length;b<x;b++){let v=_[b];if(Array.isArray(v))for(let P=0,R=v.length;P<R;P++)h(v[P],b,P,S);else h(v,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,E,_,S){if(u(M,E,_,S)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let v=0;for(let P=0;P<x.length;P++){let R=x[P],D=y(R,!0);d(R,M.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,E,_){typeof M=="number"||typeof M=="boolean"?E[_]=M:M.isMatrix3?(E[_]=M.elements[0],E[_+1]=M.elements[1],E[_+2]=M.elements[2],E[_+3]=0,E[_+4]=M.elements[3],E[_+5]=M.elements[4],E[_+6]=M.elements[5],E[_+7]=0,E[_+8]=M.elements[6],E[_+9]=M.elements[7],E[_+10]=M.elements[8],E[_+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-_),_):M.toArray(E,_)}function u(M,E,_,S){let b=M.value,x=E+"_"+_;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let v=S[x],P=!1;for(let R=0;R<b.length;R++)f(b[R],v,R)===!0&&(P=!0);return P}return f(b,S,x)}function f(M,E,_){if(E[_]===void 0)return typeof M=="number"||typeof M=="boolean"?E[_]=M:ArrayBuffer.isView(M)?E[_]=M.slice():E[_]=M.clone(),!0;{let S=E[_];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return E[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function g(M){let E=M.uniforms,_=0,S=16;for(let x=0,v=E.length;x<v;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,D=P.length;R<D;R++){let B=P[R],V=Array.isArray(B.value)?B.value:[B.value],L=Array.isArray(E[x])||Array.isArray(B.value),O=_;for(let U=0,H=V.length;U<H;U++){let w=V[U],I=y(w,L),F=_%S,Y=F%I.boundary,me=F+Y;_+=Y,me!==0&&S-me<I.storage&&(_+=S-me),U===0&&(O=_),_+=I.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let b=_%S;return b>0&&(_+=S-b),M.__size=_,M.__cache={},this}function y(M,E){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}function fE(){return ai===null&&(ai=new va(dE,16,16,Wi,Kn),ai.name="DFG_LUT",ai.minFilter=vn,ai.magFilter=vn,ai.wrapS=wn,ai.wrapT=wn,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var P0,I0,L0,D0,H0,N0,B0,U0,F0,O0,k0,G0,z0,V0,W0,X0,q0,Y0,Z0,$0,J0,K0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,Eg,Mg,vg,bg,Sg,wg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,Sx,wx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,ey,ty,ny,iy,sy,ry,oy,ay,ly,mt,Oe,li,Ul,cy,Hf,xo,df,my,gy,Nf,Bf,xy,yy,_y,Ol,Py,Uf,Ff,Of,kf,Gf,zf,gf,xf,yf,_f,Ef,Fh,Oh,kh,Bh,er,__,E_,bf,S_,Fl,P_,L_,H_,B_,F_,G_,zh,Vh,$_,Q_,eE,tE,nE,Lf,mo,Uh,aE,lE,Wh,Xh,cE,Vf,dE,ai,yo,Eo=Li(()=>{Nh();Nh();P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Ag=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`uniform float backgroundBlurriness;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:P0,alphahash_pars_fragment:I0,alphamap_fragment:L0,alphamap_pars_fragment:D0,alphatest_fragment:H0,alphatest_pars_fragment:N0,aomap_fragment:B0,aomap_pars_fragment:U0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:k0,beginnormal_vertex:G0,bsdfs:z0,iridescence_fragment:V0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Z0,color_fragment:$0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:j0,common:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:_g,lights_pars_begin:Eg,lights_toon_fragment:vg,lights_toon_pars_fragment:bg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Ag,lights_fragment_maps:Cg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ig,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Ng,map_fragment:Bg,map_pars_fragment:Ug,map_particle_fragment:Fg,map_particle_pars_fragment:Og,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:zg,morphcolor_vertex:Vg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:$g,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:tx,iridescence_pars_fragment:nx,opaque_fragment:ix,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ox,dithering_fragment:ax,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:yx,specularmap_fragment:_x,specularmap_pars_fragment:Ex,tonemapping_fragment:Mx,tonemapping_pars_fragment:vx,transmission_fragment:bx,transmission_pars_fragment:Sx,uv_pars_fragment:wx,uv_pars_vertex:Tx,uv_vertex:Rx,worldpos_vertex:Ax,background_vert:Cx,background_frag:Px,backgroundCube_vert:Ix,backgroundCube_frag:Lx,cube_vert:Dx,cube_frag:Hx,depth_vert:Nx,depth_frag:Bx,distance_vert:Ux,distance_frag:Fx,equirect_vert:Ox,equirect_frag:kx,linedashed_vert:Gx,linedashed_frag:zx,meshbasic_vert:Vx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:$x,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:ny,points_vert:iy,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:ly},Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},li={basic:{uniforms:yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:yn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:yn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:yn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:yn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:yn([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:yn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:yn([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:yn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:yn([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:yn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:yn([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};li.physical={uniforms:yn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};Ul={r:0,b:0,g:0},cy=new Ct,Hf=new ot;Hf.set(-1,0,0,0,1,0,0,0,1);xo=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:os});r.uniforms.tEquirect.value=t;let o=new A(s,r),a=t.minFilter;return t.minFilter===Ti&&(t.minFilter=vn),new Zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},df=256,my=3,gy=20,Nf=256,Bf=16,xy=3,yy=new k,_y=new et,Ol=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new A(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=yy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(_y));let m=new Zs(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(df,vh(e))}_fromTexture(e,t){e.mapping===ls||e.mapping===js?this._setSize(e.image.length===0?df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ff(e,!1,!1),n=Math.log2(e)-my;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ff(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ls||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ey(),this._integrationMaterial=My());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-xy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};Py={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};Uf=new pn,Ff=new wi(1,1),Of=new Nr(1),kf=new Ar,Gf=new Ma,zf=new Hr,gf=[],xf=[],yf=new Float32Array(16),_f=new Float32Array(9),Ef=new Float32Array(4);Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);y_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};__=37297,E_=0;bf=new ot;S_={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[oo]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};Fl=new k;P_=/^[ \t]*#include +<([\w\d./]+)>/gm;L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;H_={[ro]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};B_={[js]:"ENVMAP_MODE_REFRACTION"};F_={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[Od]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};G_=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};$_=0;Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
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
}`,tE=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],nE=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Lf=new Ct,mo=new k,Uh=new k;aE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lE=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:aE,fragmentShader:lE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",m=new Wh,p={},M=t.getContextAttributes(),E=null,_=null,S=[],b=[],x=new ve,v=null,P=null,R=new Mn;R.viewport=new Ft;let D=new Mn;D.viewport=new Ft;let B=[R,D],V=new Ya,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=S[W];return ie===void 0&&(ie=new Gs,S[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=S[W];return ie===void 0&&(ie=new Gs,S[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=S[W];return ie===void 0&&(ie=new Gs,S[W]=ie),ie.getHandSpace()};function q(W){let ie=b.indexOf(W.inputSource);if(ie===-1)return;let de=S[ie];de!==void 0&&(de.update(W.inputSource,W.frame,c||o),de.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let W=0;W<S.length;W++){let ie=b[W];ie!==null&&(b[W]=null,S[W].disconnect(ie))}L=null,O=null,m.reset();for(let W in p)delete p[W];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),P!==null){let W=P.camera;W.fov=P.fov,W.zoom=P.zoom,W.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,we=null,j=null;M.depth&&(j=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Ri:Mi,we=M.stencil?cs:$n);let pe={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Hn(u.textureWidth,u.textureHeight,{format:jn,type:Rn,depthTexture:new wi(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Hn(f.framebufferWidth,f.framebufferHeight,{format:jn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(W){for(let ie=0;ie<W.removed.length;ie++){let de=W.removed[ie],we=b.indexOf(de);we>=0&&(b[we]=null,S[we].disconnect(de))}for(let ie=0;ie<W.added.length;ie++){let de=W.added[ie],we=b.indexOf(de);if(we===-1){for(let pe=0;pe<S.length;pe++)if(pe>=b.length){b.push(de),we=pe;break}else if(b[pe]===null){b[pe]=de,we=pe;break}if(we===-1)break}let j=S[we];j&&j.connect(de)}}function w(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ie=W.near,de=W.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(de=m.depthFar)),V.near=D.near=R.near=ie,V.far=D.far=R.far=de,(L!==V.near||O!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,O=V.far),V.layers.mask=W.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let we=W.parent,j=V.cameras;w(V,we);for(let pe=0;pe<j.length;pe++)w(j[pe],we);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&W.isPerspectiveCamera&&(P={camera:W,fov:W.fov,zoom:W.zoom}),I(W,V,we)};function I(W,ie,de){de===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(W){return p[W]};let F=null;function Y(W,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let we=!1;de.length!==V.cameras.length&&(V.cameras.length=0,we=!0);for(let Re=0;Re<de.length;Re++){let be=de[Re],xe=null;if(f!==null)xe=f.getViewport(be);else{let J=d.getViewSubImage(u,be);xe=J.viewport,Re===0&&(e.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(_))}let ne=B[Re];ne===void 0&&(ne=new Mn,ne.layers.enable(Re),ne.viewport=new Ft,B[Re]=ne),ne.matrix.fromArray(be.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(be.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(xe.x,xe.y,xe.width,xe.height),Re===0&&(V.matrix.copy(ne.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),we===!0&&V.cameras.push(ne)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Re=d.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(j&&j.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<de.length;Re++){let be=de[Re].camera;if(be){let xe=p[be];xe||(xe=new Br,p[be]=xe);let ne=d.getCameraImage(be);xe.sourceTexture=ne}}}}for(let de=0;de<S.length;de++){let we=b[de],j=S[de];we!==null&&j!==void 0&&j.update(we,ie,c||o)}F&&F(W,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let me=new Df;me.setAnimationLoop(Y),this.setAnimationLoop=function(W){F=W},this.dispose=function(){}}},cE=new Ct,Vf=new ot;Vf.set(-1,0,0,0,1,0,0,0,1);dE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;yo=class{constructor(e={}){let{canvas:t=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([rl,sl,il]),p=new Set([Rn,$n,Qs,cs,tl,nl]),M=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,b=null,x=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,B=null,V=null,L=null,O=null;this._outputColorSpace=pt;let q=0,U=0,H=null,w=-1,I=null,F=new Ft,Y=new Ft,me=null,W=new et(0),ie=0,de=t.width,we=t.height,j=1,pe=null,He=null,Re=new Ft(0,0,de,we),be=new Ft(0,0,de,we),xe=!1,ne=new Oi,J=new ba,$=!1,ge=!1,oe=new Ct,Ne=new k,Ae=new Ft,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Xe(){return H===null?j:1}let X=n;function st(C,Z){return t.getContext(C,Z)}let ze,it,ye,Et,We,Qe,N,T,K,_e,re,Me,Se,ae,ce,Pe,z,he,le,Le,Ce,Ie,je;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),X===null){let Z="webgl2";if(X=st(Z,C),X===null)throw st(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),rt("WebGLRenderer: "+C.message),C}function dt(){ze=new Sy(X),ze.init(),Ce=new oE(X,ze),it=new fy(X,ze,e,Ce),ye=new sE(X,ze),it.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),V=X.createFramebuffer(),L=X.createFramebuffer(),O=X.createFramebuffer(),Et=new Ry(X),We=new W_,Qe=new rE(X,ze,ye,We,it,Ce,Et),N=new by(R),T=new C0(X),Ie=new uy(X,T),K=new wy(X,T,Et,Ie),_e=new Cy(X,K,T,Ie,Et),he=new Ay(X,it,Qe),ce=new py(We),re=new V_(R,N,ze,it,Ie,ce),Me=new hE(R,We),Se=new q_,ae=new j_(ze),z=new hy(R,N,ye,_e,g,l),Pe=new iE(R,_e,it),je=new uE(X,Et,it,ye),le=new dy(X,ze,Et),Le=new Ty(X,ze,Et),Et.programs=re.programs,R.capabilities=it,R.extensions=ze,R.properties=We,R.renderLists=Se,R.shadowMap=Pe,R.state=ye,R.info=Et}y!==Rn&&(P=new Iy(y,t.width,t.height,a,s,r));let Te=new Xh(R,X);this.xr=Te,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(de,we,!1))},this.getSize=function(C){return C.set(de,we)},this.setSize=function(C,Z,se=!0){if(Te.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}de=C,we=Z,t.width=Math.floor(C*j),t.height=Math.floor(Z*j),se===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(de*j,we*j).floor()},this.setDrawingBufferSize=function(C,Z,se){de=C,we=Z,j=se,t.width=Math.floor(C*se),t.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===Rn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,Z,se,Q){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,Z,se,Q),ye.viewport(F.copy(Re).multiplyScalar(Xe()).round())},this.getScissor=function(C){return C.copy(be)},this.setScissor=function(C,Z,se,Q){C.isVector4?be.set(C.x,C.y,C.z,C.w):be.set(C,Z,se,Q),ye.scissor(Y.copy(be).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){ye.setScissorTest(xe=C)},this.setOpaqueSort=function(C){pe=C},this.setTransparentSort=function(C){He=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,se=!0){let Q=0;if(C){let te=!1;if(H!==null){let Be=H.texture.format;te=m.has(Be)}if(te){let Be=H.texture.type,qe=p.has(Be),De=z.getClearColor(),ke=z.getClearAlpha(),Je=De.r,at=De.g,xt=De.b;qe?(M[0]=Je,M[1]=at,M[2]=xt,M[3]=ke,X.clearBufferuiv(X.COLOR,0,M)):(E[0]=Je,E[1]=at,E[2]=xt,E[3]=ke,X.clearBufferiv(X.COLOR,0,E))}else Q|=X.COLOR_BUFFER_BIT}Z&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),z.dispose(),Se.dispose(),ae.dispose(),Qe.dispose(),We.dispose(),N.dispose(),_e.dispose(),K.dispose(),Ie.dispose(),je.dispose(),re.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Su),Te.removeEventListener("sessionend",wu),Ki.stop()};function tt(C){C.preventDefault(),Eh("WebGLRenderer: Context Lost."),D=!0}function ut(){Eh("WebGLRenderer: Context Restored."),D=!1;let C=Et.autoReset,Z=Pe.enabled,se=Pe.autoUpdate,Q=Pe.needsUpdate,te=Pe.type;dt(),Et.autoReset=C,Pe.enabled=Z,Pe.autoUpdate=se,Pe.needsUpdate=Q,Pe.type=te}function Ue(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let Z=C.target;Z.removeEventListener("dispose",Rt),tn(Z)}function tn(C){Pi(C),We.remove(C)}function Pi(C){let Z=We.get(C).programs;Z!==void 0&&(Z.forEach(function(se){re.releaseProgram(se)}),C.isShaderMaterial&&re.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,Q,te,Be){Z===null&&(Z=Ye);let qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,De=nm(C,Z,se,Q,te);ye.setMaterial(Q,qe);let ke=se.index,Je=1;if(Q.wireframe===!0){if(ke=K.getWireframeAttribute(se),ke===void 0)return;Je=2}let at=se.drawRange,xt=se.attributes.position,Ze=at.start*Je,yt=(at.start+at.count)*Je;Be!==null&&(Ze=Math.max(Ze,Be.start*Je),yt=Math.min(yt,(Be.start+Be.count)*Je)),ke!==null?(Ze=Math.max(Ze,0),yt=Math.min(yt,ke.count)):xt!=null&&(Ze=Math.max(Ze,0),yt=Math.min(yt,xt.count));let Yt=yt-Ze;if(Yt<0||Yt===1/0)return;Ie.setup(te,Q,De,se,ke);let Ht,Lt=le;if(ke!==null&&(Ht=T.get(ke),Lt=Le,Lt.setIndex(Ht)),te.isMesh)Q.wireframe===!0?(ye.setLineWidth(Q.wireframeLinewidth*Xe()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(te.isLine){let hn=Q.linewidth;hn===void 0&&(hn=1),ye.setLineWidth(hn*Xe()),te.isLineSegments?Lt.setMode(X.LINES):te.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else te.isPoints?Lt.setMode(X.POINTS):te.isSprite&&Lt.setMode(X.TRIANGLES);if(te.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let hn=te._multiDrawStarts,$e=te._multiDrawCounts,En=te._multiDrawCount,bt=ke?T.get(ke).bytesPerElement:1,ji=We.get(Q).currentProgram.getUniforms();for(let un=0;un<En;un++)ji.setValue(X,"_gl_DrawID",un),Lt.render(hn[un]/bt,$e[un])}else if(te.isInstancedMesh)Lt.renderInstances(Ze,Yt,te.count);else if(se.isInstancedBufferGeometry){let hn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,$e=Math.min(se.instanceCount,hn);Lt.renderInstances(Ze,Yt,$e)}else Lt.render(Ze,Yt)};function bu(C,Z,se,Q){B!==null&&C.isNodeMaterial&&B.setObject(Q,C),$===!0&&ce.setState(C,se,!1),C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,pr(C,Z,Q),C.side=Vi,C.needsUpdate=!0,pr(C,Z,Q),C.side=$t):pr(C,Z,Q)}this.compile=function(C,Z,se=null){se===null&&(se=C),B!==null&&B.renderStart(C,Z,se),b=ae.get(se),b.init(Z),v.push(b),se.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),C!==se&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(b.pushLight(te),te.castShadow&&b.pushShadow(te))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),ge=this.localClippingEnabled,$=ce.init(this.clippingPlanes,ge),$===!0&&ce.setGlobalState(this.clippingPlanes,Z),B!==null&&Pe.render(b.state.shadowsArray,se,Z);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Be=te.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let De=Be[qe];bu(De,se,Z,te),Q.add(De)}else bu(Be,se,Z,te),Q.add(Be)}),b=v.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(C,Z,se=null){let Q=this.compile(C,Z,se);return new Promise(te=>{function Be(){if(Q.forEach(function(qe){let ke=We.get(qe).currentProgram;(ke===void 0||ke.isReady())&&Q.delete(qe)}),Q.size===0){te(C);return}setTimeout(Be,10)}ze.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let hc=null;function em(C){hc&&hc(C)}function Su(){Ki.stop()}function wu(){Ki.start()}let Ki=new Df;Ki.setAnimationLoop(em),typeof self!="undefined"&&Ki.setContext(self),this.setAnimationLoop=function(C){hc=C,Te.setAnimationLoop(C),C===null?Ki.stop():Ki.start()},Te.addEventListener("sessionstart",Su),Te.addEventListener("sessionend",wu),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(C,Z);let se=Te.enabled===!0&&Te.isPresenting===!0,Q=P!==null&&(H===null||se)&&P.begin(R,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Z),Z=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,H),b=ae.get(C,v.length),b.init(Z),b.state.textureUnits=Qe.getTextureUnits(),v.push(b),oe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?J.setFromArrayCamera(Z):ne.setFromProjectionMatrix(oe,Gn,Z.reversedDepth),ge=this.localClippingEnabled,$=ce.init(this.clippingPlanes,ge),S=Se.get(C,x.length),S.init(),x.push(S),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let qe=R.xr.getDepthSensingMesh();qe!==null&&uc(qe,Z,-1/0,R.sortObjects)}uc(C,Z,0,R.sortObjects),S.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(pe,He),Ve=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ve&&z.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),$===!0&&ce.beginShadows();let te=b.state.shadowsArray;if(Pe.render(te,C,Z),$===!0&&ce.endShadows(),(Q&&P.hasRenderPass())===!1){let qe=S.opaque,De=S.transmissive;if(b.setupLights(),Z.isArrayCamera){let ke=Z.cameras;if(De.length>0)for(let Je=0,at=ke.length;Je<at;Je++){let xt=ke[Je];Ru(qe,De,C,xt)}Ve&&z.render(C);for(let Je=0,at=ke.length;Je<at;Je++){let xt=ke[Je];Tu(S,C,xt,xt.viewport)}}else De.length>0&&Ru(qe,De,C,Z),Ve&&z.render(C),Tu(S,C,Z)}H!==null&&U===0&&(Qe.updateMultisampleRenderTarget(H),Qe.updateRenderTargetMipmap(H)),Q&&P.end(R),C.isScene===!0&&C.onAfterRender(R,C,Z),Ie.resetDefaultState(),w=-1,I=null,v.pop(),v.length>0?(b=v[v.length-1],Qe.setTextureUnits(b.state.textureUnits),$===!0&&ce.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,B!==null&&B.renderEnd()};function uc(C,Z,se,Q){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let qe=Z.isArrayCamera?J:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){Q&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let De=_e.update(C),ke=C.material;ke.visible&&S.push(C,De,ke,se,Ae.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=Z.isArrayCamera?J:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){let De=_e.update(C),ke=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ae.copy(De.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(ke)){let Je=De.groups;for(let at=0,xt=Je.length;at<xt;at++){let Ze=Je[at],yt=ke[Ze.materialIndex];yt&&yt.visible&&S.push(C,De,yt,se,Ae.z,Ze,Z)}}else ke.visible&&S.push(C,De,ke,se,Ae.z,null,Z)}}}let Be=C.children;for(let qe=0,De=Be.length;qe<De;qe++)uc(Be[qe],Z,se,Q)}function Tu(C,Z,se,Q){let{opaque:te,transmissive:Be,transparent:qe}=C;b.setupLightsView(se),$===!0&&ce.setGlobalState(R.clippingPlanes,se),Q&&ye.viewport(F.copy(Q)),te.length>0&&Co(te,Z,se),Be.length>0&&Co(Be,Z,se),qe.length>0&&Co(qe,Z,se),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ru(C,Z,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Ze=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new Hn(1,1,{generateMipmaps:!0,type:Ze?Kn:Rn,minFilter:Ti,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Be=b.state.transmissionRenderTarget[Q.id],qe=Q.viewport||F;Be.setSize(qe.z*R.transmissionResolutionScale,qe.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),ke=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(W),ie=R.getClearAlpha(),ie<1&&R.setClearColor(16777215,.5),R.clear(),Ve&&z.render(se);let at=R.toneMapping;R.toneMapping=oi;let xt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),$===!0&&ce.setGlobalState(R.clippingPlanes,Q),Co(C,se,Q),Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let yt=0,Yt=Z.length;yt<Yt;yt++){let Ht=Z[yt],{object:Lt,geometry:hn,material:$e,group:En}=Ht;if($e.side===$t&&Lt.layers.test(Q.layers)){let bt=$e.side;$e.side=Sn,$e.needsUpdate=!0,Au(Lt,se,Q,hn,$e,En),$e.side=bt,$e.needsUpdate=!0,Ze=!0}}Ze===!0&&(Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be))}R.setRenderTarget(De,ke,Je),R.setClearColor(W,ie),xt!==void 0&&(Q.viewport=xt),R.toneMapping=at}function Co(C,Z,se){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Be=C.length;te<Be;te++){let qe=C[te],{object:De,geometry:ke,group:Je}=qe,at=qe.material;at.allowOverride===!0&&Q!==null&&(at=Q),De.layers.test(se.layers)&&Au(De,Z,se,ke,at,Je)}}function Au(C,Z,se,Q,te,Be){B!==null&&te.isNodeMaterial&&B.setObject(C,te),C.onBeforeRender(R,Z,se,Q,te,Be),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(R,Z,se,Q,C,Be),te.transparent===!0&&te.side===$t&&te.forceSinglePass===!1?(te.side=Sn,te.needsUpdate=!0,R.renderBufferDirect(se,Z,Q,te,C,Be),te.side=Vi,te.needsUpdate=!0,R.renderBufferDirect(se,Z,Q,te,C,Be),te.side=$t):R.renderBufferDirect(se,Z,Q,te,C,Be),C.onAfterRender(R,Z,se,Q,te,Be)}function Cu(C){let Z=0;for(let se of C)se.texture!==null&&Z++;return Z}function pr(C,Z,se){Z.isScene!==!0&&(Z=Ye);let Q=We.get(C),te=b.state.lights,Be=b.state.shadowsArray,qe=te.state.version,De=re.getParameters(C,te.state,Be,Z,se,b.state.lightProbeGridArray),ke=re.getProgramCacheKey(De),Je=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let at=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=N.get(C.envMap||Q.environment,at),Q.envMapRotation=Q.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",Rt),Je=new Map,Q.programs=Je,Q.programVariants=new Map);let xt=Je.get(ke);if(xt!==void 0){if(Q.currentProgram===xt&&Q.lightsStateVersion===qe)return Iu(C,De),xt}else De.uniforms=re.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,se,De),C.onBeforeCompile(De,R),xt=re.acquireProgram(De,ke),Je.set(ke,xt),Q.uniforms=De.uniforms;let Ze=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=ce.uniform),Iu(C,De),Q.needsLights=sm(C),Q.lightsStateVersion=qe,Q.needsLights&&(Ze.ambientLightColor.value=te.state.ambient,Ze.lightProbe.value=te.state.probe,Ze.sunLights.value=te.state.sun,Ze.sunLightShadows.value=te.state.sunShadow,Ze.directionalLights.value=te.state.directional,Ze.directionalLightShadows.value=te.state.directionalShadow,Ze.spotLights.value=te.state.spot,Ze.spotLightShadows.value=te.state.spotShadow,Ze.rectAreaLights.value=te.state.rectArea,Ze.ltc_1.value=te.state.rectAreaLTC1,Ze.ltc_2.value=te.state.rectAreaLTC2,Ze.pointLights.value=te.state.point,Ze.pointLightShadows.value=te.state.pointShadow,Ze.hemisphereLights.value=te.state.hemi,Ze.sunShadowMatrix.value=te.state.sunShadowMatrix,Ze.sunShadowCascade.value=te.state.sunShadowCascade,Ze.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ze.spotLightMatrix.value=te.state.spotLightMatrix,Ze.spotLightMap.value=te.state.spotLightMap,Ze.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Cu(b.state.lightProbeGridArray),Q.currentProgram=xt,Q.uniformsList=null,xt}function tm(C,Z,se,Q,te){let Be=We.get(C),qe=Be.currentProgram.id+","+Q+","+te,De=Be.programVariants.get(qe);return De===void 0?(De=pr(C,Z,se),Be.programVariants.set(qe,De)):(Be.currentProgram=De,Be.uniformsList=null,Be.outputColorSpace=Q,Be.toneMapping=te),De}function Pu(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=er.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Iu(C,Z){let se=We.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function nm(C,Z,se,Q,te){Z.isScene!==!0&&(Z=Ye),Qe.resetTextureUnits();let Be=Z.fog,qe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,De=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_t.workingColorSpace,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Je=N.get(Q.envMap||qe,ke),at=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,xt=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ze=!!se.morphAttributes.position,yt=!!se.morphAttributes.normal,Yt=!!se.morphAttributes.color,Ht=oi;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ht=R.toneMapping);let Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,hn=Lt!==void 0?Lt.length:0,$e=We.get(Q),En=b.state.lights;if($===!0&&(ge===!0||C!==I)){let kt=C===I&&Q.id===w;ce.setState(Q,C,kt)}let bt=!1,ji=!1;Q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==En.state.version||te.isBatchedMesh&&$e.batching===!1||!te.isBatchedMesh&&$e.batching===!0||te.isBatchedMesh&&$e.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&$e.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&$e.instancing===!1||!te.isInstancedMesh&&$e.instancing===!0||te.isSkinnedMesh&&$e.skinning===!1||!te.isSkinnedMesh&&$e.skinning===!0||te.isInstancedMesh&&$e.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&$e.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&$e.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&$e.instancingMorph===!1&&te.morphTexture!==null||$e.envMap!==Je||Q.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ce.numPlanes||$e.numIntersection!==ce.numIntersection)||$e.vertexAlphas!==at||$e.vertexTangents!==xt||$e.morphTargets!==Ze||$e.morphNormals!==yt||$e.morphColors!==Yt||$e.morphTargetsCount!==hn||$e.numLightProbeGrids!==Cu(b.state.lightProbeGridArray)?bt=!0:($e.outputColorSpace!==De||$e.toneMapping!==Ht)&&(ji=!0):(bt=!0,$e.__version=Q.version);let un=$e.currentProgram;(bt===!0||ji===!0)&&(un=ji===!0?tm(Q,Z,te,De,Ht):pr(Q,Z,te),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,un,$e));let Po=!1,Ii=!1,Qi=!1,vt=un.getUniforms(),ln=$e.uniforms;if(ye.useProgram(un.program)&&(Po=!0,Ii=!0,Qi=!0),Q.id!==w&&(w=Q.id,Ii=!0),Po||I!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(X,"projectionMatrix",C.projectionMatrix),vt.setValue(X,"viewMatrix",C.matrixWorldInverse);let nn=vt.map.cameraPosition;nn!==void 0&&nn.setValue(X,Ne.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&vt.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),I!==C&&(I=C,Ii=!0,Qi=!0)}if($e.needsLights&&(En.state.sunShadowMap.length>0&&vt.setValue(X,"sunShadowMap",En.state.sunShadowMap,Qe),En.state.directionalShadowMap.length>0&&vt.setValue(X,"directionalShadowMap",En.state.directionalShadowMap,Qe),En.state.spotShadowMap.length>0&&vt.setValue(X,"spotShadowMap",En.state.spotShadowMap,Qe),En.state.pointShadowMap.length>0&&vt.setValue(X,"pointShadowMap",En.state.pointShadowMap,Qe)),te.isSkinnedMesh){vt.setOptional(X,te,"bindMatrix"),vt.setOptional(X,te,"bindMatrixInverse");let kt=te.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),vt.setValue(X,"boneTexture",kt.boneTexture,Qe))}te.isBatchedMesh&&(vt.setOptional(X,te,"batchingTexture"),vt.setValue(X,"batchingTexture",te._matricesTexture,Qe),vt.setOptional(X,te,"batchingIdTexture"),vt.setValue(X,"batchingIdTexture",te._indirectTexture,Qe),vt.setOptional(X,te,"batchingColorTexture"),te._colorsTexture!==null&&vt.setValue(X,"batchingColorTexture",te._colorsTexture,Qe));let Vn=se.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&he.update(te,se,un),(Ii||$e.receiveShadow!==te.receiveShadow)&&($e.receiveShadow=te.receiveShadow,vt.setValue(X,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(ln.envMapIntensity.value=Z.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=fE()),Ii){if(vt.setValue(X,"toneMappingExposure",R.toneMappingExposure),$e.needsLights&&im(ln,Qi),Be&&Q.fog===!0&&Me.refreshFogUniforms(ln,Be),Me.refreshMaterialUniforms(ln,Q,j,we,b.state.transmissionRenderTarget[C.id]),$e.needsLights&&$e.numLightProbeGrids>0){let kt=_,nn=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(kt.textures[nn]=fi.texture,kt.min[nn]=fi.boundingBox.min,kt.max[nn]=fi.boundingBox.max,kt.resolution[nn]=fi.resolution,nn++);for(let fi in kt)kt[fi].length=nn;ln.probesSH.value=kt.textures,ln.probesMin.value=kt.min,ln.probesMax.value=kt.max,ln.probesResolution.value=kt.resolution}er.upload(X,Pu($e),ln,Qe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(er.upload(X,Pu($e),ln,Qe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(X,"center",te.center),vt.setValue(X,"modelViewMatrix",te.modelViewMatrix),vt.setValue(X,"normalMatrix",te.normalMatrix),vt.setValue(X,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let nn=0,fi=kt.length;nn<fi;nn++){let Du=kt[nn];je.update(Du,un),je.bind(Du,un)}}return un}function im(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function sm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,Z,se){let Q=We.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=Z,We.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let se=We.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,se=0){H=C,q=Z,U=se;let Q=null,te=!1,Be=!1;if(C){let De=We.get(C);if(De.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(X.FRAMEBUFFER,De.__webglFramebuffer),F.copy(C.viewport),Y.copy(C.scissor),me=C.scissorTest,ye.viewport(F),ye.scissor(Y),ye.setScissorTest(me),w=-1;return}else if(De.__webglFramebuffer===void 0)Qe.setupRenderTarget(C);else if(De.__hasExternalTextures)Qe.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(De.__boundDepthTexture!==at){if(at!==null&&We.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Be=!0);let Je=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[Z])?Q=Je[Z][se]:Q=Je[Z],te=!0):C.samples>0&&Qe.useMultisampledRTT(C)===!1?Q=We.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?Q=Je[se]:Q=Je,F.copy(C.viewport),Y.copy(C.scissor),me=C.scissorTest}else F.copy(Re).multiplyScalar(j).floor(),Y.copy(be).multiplyScalar(j).floor(),me=xe;if(se!==0&&(Q=V),ye.bindFramebuffer(X.FRAMEBUFFER,Q)&&ye.drawBuffers(C,Q),ye.viewport(F),ye.scissor(Y),ye.setScissorTest(me),te){let De=We.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,De.__webglTexture,se)}else if(Be){let De=Z;for(let ke=0;ke<C.textures.length;ke++){let Je=We.get(C.textures[ke]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+ke,Je.__webglTexture,se,De)}}else if(C!==null&&se!==0){let De=We.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,De.__webglTexture,se)}w=-1};function Lu(C){let Z=We.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=it.textureFormatReadable(C.format),Z.__typeReadable=it.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,se,Q,te,Be,qe,De=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke){ye.bindFramebuffer(X.FRAMEBUFFER,ke);try{let Je=C.textures[De],at=Je.format,xt=Je.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+De);let Ze=Lu(Je);if(Ze.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-Q&&se>=0&&se<=C.height-te&&X.readPixels(Z,se,Q,te,Ce.convert(at),Ce.convert(xt),Be)}finally{let Je=H!==null?We.get(H).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,Z,se,Q,te,Be,qe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke)if(Z>=0&&Z<=C.width-Q&&se>=0&&se<=C.height-te){ye.bindFramebuffer(X.FRAMEBUFFER,ke);let Je=C.textures[De],at=Je.format,xt=Je.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+De);let Ze=Lu(Je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,yt),X.bufferData(X.PIXEL_PACK_BUFFER,Be.byteLength,X.STREAM_READ),X.readPixels(Z,se,Q,te,Ce.convert(at),Ce.convert(xt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Yt=H!==null?We.get(H).__webglFramebuffer:null;ye.bindFramebuffer(X.FRAMEBUFFER,Yt);let Ht=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Qd(X,Ht,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,yt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Be),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(yt),X.deleteSync(Ht),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,se=0){let Q=Math.pow(2,-se),te=Math.floor(C.image.width*Q),Be=Math.floor(C.image.height*Q),qe=Z!==null?Z.x:0,De=Z!==null?Z.y:0;Qe.setTexture2D(C,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,qe,De,te,Be),ye.unbindTexture()},this.copyTextureToTexture=function(C,Z,se=null,Q=null,te=0,Be=0){let qe,De,ke,Je,at,xt,Ze,yt,Yt,Ht=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(se!==null)qe=se.max.x-se.min.x,De=se.max.y-se.min.y,ke=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,at=se.min.y,xt=se.isBox3?se.min.z:0;else{let vt=Math.pow(2,-te);qe=Math.floor(Ht.width*vt),De=Math.floor(Ht.height*vt),C.isDataArrayTexture?ke=Ht.depth:C.isData3DTexture?ke=Math.floor(Ht.depth*vt):ke=1,Je=0,at=0,xt=0}Q!==null?(Ze=Q.x,yt=Q.y,Yt=Q.z):(Ze=0,yt=0,Yt=0);let Lt=Ce.convert(Z.format),hn=Ce.convert(Z.type),$e;Z.isData3DTexture?(Qe.setTexture3D(Z,0),$e=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Qe.setTexture2DArray(Z,0),$e=X.TEXTURE_2D_ARRAY):(Qe.setTexture2D(Z,0),$e=X.TEXTURE_2D),ye.activeTexture(X.TEXTURE0),ye.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),ye.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),ye.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);let En=ye.getParameter(X.UNPACK_ROW_LENGTH),bt=ye.getParameter(X.UNPACK_IMAGE_HEIGHT),ji=ye.getParameter(X.UNPACK_SKIP_PIXELS),un=ye.getParameter(X.UNPACK_SKIP_ROWS),Po=ye.getParameter(X.UNPACK_SKIP_IMAGES);ye.pixelStorei(X.UNPACK_ROW_LENGTH,Ht.width),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ht.height),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,Je),ye.pixelStorei(X.UNPACK_SKIP_ROWS,at),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,xt);let Ii=C.isDataArrayTexture||C.isData3DTexture,Qi=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let vt=We.get(C),ln=We.get(Z),Vn=We.get(vt.__renderTarget),kt=We.get(ln.__renderTarget);ye.bindFramebuffer(X.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let nn=0;nn<ke;nn++)Ii&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,We.get(C).__webglTexture,te,xt+nn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,We.get(Z).__webglTexture,Be,Yt+nn)),X.blitFramebuffer(Je,at,Je+qe,at+De,Ze,yt,Ze+qe,yt+De,X.DEPTH_BUFFER_BIT,X.NEAREST);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||We.has(C)){let vt=We.get(C),ln=We.get(Z);ye.bindFramebuffer(X.READ_FRAMEBUFFER,L),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,O);for(let Vn=0;Vn<ke;Vn++)Ii?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,vt.__webglTexture,te,xt+Vn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,vt.__webglTexture,te),Qi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ln.__webglTexture,Be,Yt+Vn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ln.__webglTexture,Be),te!==0?X.blitFramebuffer(Je,at,Je+qe,at+De,Ze,yt,Ze+qe,yt+De,X.COLOR_BUFFER_BIT,X.NEAREST):Qi?X.copyTexSubImage3D($e,Be,Ze,yt,Yt+Vn,Je,at,qe,De):X.copyTexSubImage2D($e,Be,Ze,yt,Je,at,qe,De);ye.bindFramebuffer(X.READ_FRAMEBUFFER,null),ye.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Qi?C.isDataTexture||C.isData3DTexture?X.texSubImage3D($e,Be,Ze,yt,Yt,qe,De,ke,Lt,hn,Ht.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D($e,Be,Ze,yt,Yt,qe,De,ke,Lt,Ht.data):X.texSubImage3D($e,Be,Ze,yt,Yt,qe,De,ke,Lt,hn,Ht):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Be,Ze,yt,qe,De,Lt,hn,Ht.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Be,Ze,yt,Ht.width,Ht.height,Lt,Ht.data):X.texSubImage2D(X.TEXTURE_2D,Be,Ze,yt,qe,De,Lt,hn,Ht);ye.pixelStorei(X.UNPACK_ROW_LENGTH,En),ye.pixelStorei(X.UNPACK_IMAGE_HEIGHT,bt),ye.pixelStorei(X.UNPACK_SKIP_PIXELS,ji),ye.pixelStorei(X.UNPACK_SKIP_ROWS,un),ye.pixelStorei(X.UNPACK_SKIP_IMAGES,Po),Be===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&X.generateMipmap($e),ye.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Qe.setTextureCube(C,0):C.isData3DTexture?Qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Qe.setTexture2DArray(C,0):Qe.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){q=0,U=0,H=null,ye.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}});function mE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function gE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function xE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function yE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Zn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Zn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Zh)}function _E(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function EE(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qf))}function ME(i){this.enabled!==!1&&this._handleKeyDown(i)}function vE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bn.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case bn.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case bn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case bn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Zh)}function bE(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function SE(i){this.enabled!==!1&&i.preventDefault()}function wE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function TE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wf,Zh,qf,zl,Xf,pE,jt,An,St,Yh,Vl,Yf=Li(()=>{Eo();Wf={type:"change"},Zh={type:"start"},qf={type:"end"},zl=new Si,Xf=new Ln,pE=Math.cos(70*Sh.DEG2RAD),jt=new k,An=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6,Vl=class extends so{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zn.ROTATE,MIDDLE:Zn.DOLLY,RIGHT:Zn.PAN},this.touches={ONE:bn.ROTATE,TWO:bn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Dn,this._lastTargetPosition=new k,this._quat=new Dn().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new k,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new k,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gE.bind(this),this._onPointerDown=mE.bind(this),this._onPointerUp=xE.bind(this),this._onContextMenu=SE.bind(this),this._onMouseWheel=EE.bind(this),this._onKeyDown=ME.bind(this),this._onTouchStart=vE.bind(this),this._onTouchMove=bE.bind(this),this._onMouseDown=yE.bind(this),this._onMouseMove=_E.bind(this),this._interceptControlDown=wE.bind(this),this._interceptControlUp=TE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;jt.copy(t).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=An:n>Math.PI&&(n-=An),s<-Math.PI?s+=An:s>Math.PI&&(s-=An),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),t.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=jt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<pE?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?An/60*this.autoRotateSpeed*e:An/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){jt.setFromMatrixColumn(t,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,t){this.screenSpacePanning===!0?jt.setFromMatrixColumn(t,1):(jt.setFromMatrixColumn(t,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;jt.copy(s).sub(this.target);let r=jt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-An*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(An*this._rotateDelta.x/t.clientHeight),this._rotateUp(An*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function At(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function RE(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function Zf(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Dt.has(n))return Dt.get(n);let s=256,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),a.fillStyle=e,a.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;a.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",a.fillRect(g,y,3,2)}if(a.fillStyle="rgba(72, 68, 62, 0.28)",a.fillRect(0,r-22,s,22),i==="bungalow"){a.strokeStyle="rgba(92, 50, 38, 0.22)",a.lineWidth=1;for(let y=12;y<r-22;y+=14)a.beginPath(),a.moveTo(0,y),a.lineTo(s,y),a.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let m=y*g;if(y===1)a.fillStyle="#4e6c5a",a.fillRect(m+14,r-108,34,86),a.strokeStyle="#33483b",a.lineWidth=2,a.strokeRect(m+14,r-108,34,86);else{let p=m+12,M=r-118,E=38,_=48;a.fillStyle="#3e5460",a.fillRect(p,M,E,_),a.strokeStyle="#f2eadb",a.lineWidth=3,a.strokeRect(p,M,E,_),a.lineWidth=1.5,a.beginPath(),a.moveTo(p+E/2,M),a.lineTo(p+E/2,M+_),a.moveTo(p,M+_*.45),a.lineTo(p+E,M+_*.45),a.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(p+3,M+3,E-6,_-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){a.strokeStyle="rgba(235, 224, 206, 0.22)",a.lineWidth=1;for(let p=8;p<r-22;p+=10)a.beginPath(),a.moveTo(0,p),a.lineTo(s,p),a.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,m=s/g;for(let p=0;p<f;p++){let M=10+p*y;a.fillStyle="rgba(80, 75, 65, 0.14)",a.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=E*m,S=E===1,b=Math.round(m*.54),x=_+(m-b)/2,v=M+6,P=y*.58;a.fillStyle="#435c69",a.fillRect(x,v,b,P),a.strokeStyle="#efe9dc",a.lineWidth=2.2,a.strokeRect(x,v,b,P),a.beginPath(),a.moveTo(x+b/2,v),a.lineTo(x+b/2,v+P),a.stroke(),S&&(a.fillStyle=RE(e,-18),a.fillRect(x-4,v+P*.55,b+8,y*.34),a.strokeStyle="rgba(50,55,52,0.35)",a.lineWidth=1.5,a.strokeRect(x-4,v+P*.55,b+8,y*.34));let R=(p*17+E*31+t*13)%10;R<6&&(c.fillStyle=R%2===0?"#ffd07d":"#ffba5c",c.fillRect(x+2,v+2,b-4,S?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;a.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",a.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let m=y*g;a.fillStyle="rgba(70, 68, 62, 0.16)",a.fillRect(m,0,5,r);let p=m+9,M=24,E=g-14,_=82;a.fillStyle="#3d5159",a.fillRect(p,M,E,_),a.strokeStyle="#cdd6d6",a.lineWidth=1.5,a.strokeRect(p,M,E,_);for(let S=1;S<3;S++)a.beginPath(),a.moveTo(p+E*S/3,M),a.lineTo(p+E*S/3,M+_),a.stroke();for(let S=1;S<4;S++)a.beginPath(),a.moveTo(p,M+_*S/4),a.lineTo(p+E,M+_*S/4),a.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(p+2,M+2,E-4,_-4)),(y===2||y===3)&&(a.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",a.fillRect(m+6,r-96,g-8,96),a.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",a.lineWidth=2,a.strokeRect(m+6,r-96,g-8,96))}}else if(i==="school"){a.fillStyle="#8b3e36",a.fillRect(0,r-28,s,28),a.fillStyle="#c83b2c",a.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,m=s/g;for(let p=0;p<f;p++){let M=14+p*y;for(let E=0;E<g;E++){let _=E*m+6,S=M+10,b=m-12,x=y*.64;a.fillStyle="#475c66",a.fillRect(_,S,b,x),a.strokeStyle="#8e322b",a.lineWidth=2.5,a.strokeRect(_,S,b,x),a.lineWidth=1.4,a.beginPath(),a.moveTo(_+b/2,S),a.lineTo(_+b/2,S+x),a.moveTo(_,S+x*.36),a.lineTo(_+b,S+x*.36),a.stroke(),(p+E)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(_+2,S+2,b-4,x-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,m=s/g;a.fillStyle=i==="school"?"#b8533b":"#6b7576",a.fillRect(0,0,s,12);for(let p=0;p<f;p++){let M=16+p*y;a.fillStyle="rgba(80, 75, 65, 0.12)",a.fillRect(0,M+y-3,s,2);for(let E=0;E<g;E++){let _=Math.round(m*.52),S=E*m+(m-_)/2,b=M+6,x=y*.64;a.fillStyle="#3f5a69",a.fillRect(S,b,_,x),a.strokeStyle="#f5f0e6",a.lineWidth=2.4,a.strokeRect(S,b,_,x),a.lineWidth=1.6,a.beginPath(),a.moveTo(S+_/2,b),a.lineTo(S+_/2,b+x),a.moveTo(S,b+x*.35),a.lineTo(S+_,b+x*.35),a.stroke(),(p+E)%2===0&&(c.fillStyle="#ffda88",c.fillRect(S+2,b+2,_-4,x-4))}}}let h=new Tt(o);h.wrapS=ii,h.wrapT=wn,h.colorSpace=pt,h.anisotropy=4;let d=new Tt(l);d.wrapS=ii,d.wrapT=wn;let u={map:h,emissiveMap:d};return Dt.set(n,u),u}function $h(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Dt.has(t))return Dt.get(t);let n=(p,M)=>{let E=At(p,M),_=E.getContext("2d");_.fillStyle=i,_.fillRect(0,0,p,M),_.strokeStyle="rgba(92, 50, 38, 0.22)",_.lineWidth=1;for(let S=12;S<M-18;S+=12)_.beginPath(),_.moveTo(0,S),_.lineTo(p,S),_.stroke();return _.fillStyle="#e8e0cf",_.fillRect(0,0,p,10),_.fillStyle="rgba(72, 68, 62, 0.34)",_.fillRect(0,M-18,p,18),{c:E,ctx:_}},s=(p,M,E,_,S,b)=>{p.fillStyle="#e6dfd0",p.fillRect(E-4,_+b,S+8,6),p.fillStyle="#38515e",p.fillRect(E,_,S,b),p.strokeStyle="#f4ede0",p.lineWidth=3.2,p.strokeRect(E,_,S,b),p.lineWidth=1.8,p.beginPath(),p.moveTo(E+S/2,_),p.lineTo(E+S/2,_+b),p.moveTo(E,_+b*.36),p.lineTo(E+S,_+b*.36),p.stroke(),M&&(M.fillStyle="#ffd680",M.fillRect(E+3,_+3,S-6,b-6))},r=(p,M,E,_,S,b)=>{p.fillStyle="#ece5d6",p.fillRect(E-4,_-4,S+8,b+4),p.fillStyle="#3f6350",p.fillRect(E,_,S,b),p.strokeStyle="#253c30",p.lineWidth=2.5,p.strokeRect(E,_,S,b),p.fillStyle="#3a5360",p.fillRect(E+8,_+8,S-16,30),p.strokeStyle="#ece5d6",p.lineWidth=1.6,p.strokeRect(E+8,_+8,S-16,30),M&&(M.fillStyle="#ffcf72",M.fillRect(E+9,_+9,S-18,28)),p.fillStyle="#dfd6b6",p.fillRect(E+S-10,_+b*.54,5,9)},o=256,a=144,{c:l,ctx:c}=n(o,a),h=At(o,a),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,o,a),e==="one_door_one_window"?(r(c,d,34,34,62,a-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,o-22-54,42,54,52),r(c,d,104,38,48,a-18-38));let{c:u}=n(o,a),f=new Tt(l);f.colorSpace=pt;let g=new Tt(h);g.colorSpace=pt;let y=new Tt(u);y.colorSpace=pt;let m={frontMap:f,frontEmissive:g,sideMap:y};return Dt.set(t,m),m}function $f(i="#a54f40"){let e=`exact_school|${i}`;if(Dt.has(e))return Dt.get(e);let t=(U,H,w)=>{U.fillStyle=i,U.fillRect(0,0,H,w);let I=8,F=18;U.strokeStyle="rgba(235, 224, 206, 0.24)",U.lineWidth=1;for(let Y=0;Y<w;Y+=I){U.beginPath(),U.moveTo(0,Y),U.lineTo(H,Y),U.stroke();let me=Y/I%2*(F/2);for(let W=me;W<H;W+=F)(W*13+Y*7)%11===0?(U.fillStyle="rgba(70, 26, 18, 0.14)",U.fillRect(W+1,Y+1,F-2,I-2)):(W*17+Y*5)%13===0&&(U.fillStyle="rgba(215, 130, 102, 0.12)",U.fillRect(W+1,Y+1,F-2,I-2)),U.beginPath(),U.moveTo(W,Y),U.lineTo(W,Y+I),U.stroke()}U.fillStyle="rgba(55, 20, 16, 0.28)",U.fillRect(0,0,H,10),U.fillStyle="rgba(82, 34, 28, 0.36)",U.fillRect(0,w-16,H,16)},n=(U,H,w,I,F,Y,me=!0)=>{U.fillStyle="#d6cfc2",U.fillRect(w-2,I+Y,F+4,4),U.fillStyle="#384c57",U.fillRect(w,I,F,Y),U.strokeStyle="#7c251d",U.lineWidth=2.6,U.strokeRect(w,I,F,Y),U.strokeStyle="#923026",U.lineWidth=1.4;for(let W=1;W<3;W++)U.beginPath(),U.moveTo(w+F*W/3,I),U.lineTo(w+F*W/3,I+Y),U.stroke();for(let W=1;W<4;W++)U.beginPath(),U.moveTo(w,I+Y*W/4),U.lineTo(w+F,I+Y*W/4),U.stroke();me&&H&&(H.fillStyle="#ffd985",H.fillRect(w+3,I+3,F-6,Y-6))},s=1024,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(a,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,m=22,p=148;[0,2,4,6,10,12,14,16].forEach(U=>{let H=h+U*u-5;a.fillStyle="rgba(220, 198, 178, 0.32)",a.fillRect(H,10,10,r-26),a.strokeStyle="rgba(72, 28, 20, 0.25)",a.lineWidth=1,a.strokeRect(H,10,10,r-26)});let E={1:"团",2:"结",3:"紧",4:"张"},_={11:"严",12:"肃",13:"活",14:"泼"};for(let U=0;U<16;U++){let H=h+(U+.5)*u,w=H-f/2;if(n(a,c,w,m,f,g,U%3!==1),U===7){let F=u*1.66,Y=104,me=h+7*u+(u*2-F)/2,W=r-Y-4;a.fillStyle="#2d3538",a.fillRect(me,W,F,Y),a.strokeStyle="#6d2b22",a.lineWidth=3,a.strokeRect(me,W,F,Y),a.strokeStyle="#8b999e",a.lineWidth=2,a.beginPath(),a.moveTo(me+F/2,W),a.lineTo(me+F/2,W+Y),a.moveTo(me,W+28),a.lineTo(me+F,W+28),a.stroke(),c.fillStyle="#ffe5a3",c.fillRect(me+8,W+8,F-16,Y-18)}else U!==8&&n(a,c,w,p,f,y,U%2===0);let I=E[U]||_[U]||null;if(I){let me=H-21,W=100;a.fillStyle="#f8f4ea",a.fillRect(me,W,42,42),a.strokeStyle="rgba(130, 118, 102, 0.65)",a.lineWidth=1.6,a.strokeRect(me,W,42,42),a.fillStyle="#c82b23",a.font='bold 30px "Microsoft YaHei", "SimHei", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(I,H,W+42/2+1)}}let S=At(s,r),b=S.getContext("2d");t(b,s,r);for(let U=0;U<16;U++){let w=h+(U+.5)*u-f/2;n(b,null,w,m,f,g,!1),n(b,null,w,p,f,y,!1)}let x=At(256,256),v=x.getContext("2d"),P=At(256,256),R=P.getContext("2d");R.fillStyle="#000000",R.fillRect(0,0,256,256),t(v,256,256),n(v,R,96,24,64,72,!0),n(v,R,96,148,64,76,!0);let D=At(512,256),B=D.getContext("2d"),V=At(512,256),L=V.getContext("2d");L.fillStyle="#000000",L.fillRect(0,0,512,256),t(B,512,256);for(let U=0;U<5;U++){let H=32+U*94;if(n(B,L,H,24,54,72,U%2===0),U===2){let w=H-6,I=66,F=104,Y=256-F-4;B.fillStyle="#ebe4d6",B.fillRect(w-5,Y-5,I+10,F+5),B.fillStyle="#335947",B.fillRect(w,Y,I,F),B.strokeStyle="#1f362b",B.lineWidth=3,B.strokeRect(w,Y,I,F),B.fillStyle="#2d434e",B.fillRect(w+5,Y+5,I-10,20),B.fillRect(w+6,Y+30,I/2-9,40),B.fillRect(w+I/2+3,Y+30,I/2-9,40),B.strokeStyle="#ece5d6",B.lineWidth=1.8,B.strokeRect(w+5,Y+5,I-10,20),B.strokeRect(w+6,Y+30,I/2-9,40),B.strokeRect(w+I/2+3,Y+30,I/2-9,40),B.strokeStyle="#1c2f26",B.lineWidth=2.4,B.beginPath(),B.moveTo(w+I/2,Y+27),B.lineTo(w+I/2,Y+F),B.stroke(),B.fillStyle="#e6d8b5",B.fillRect(w+I/2-7,Y+64,4,12),B.fillRect(w+I/2+3,Y+64,4,12),L.fillStyle="#ffd984",L.fillRect(w+6,Y+6,I-12,18),L.fillRect(w+7,Y+31,I/2-11,38),L.fillRect(w+I/2+4,Y+31,I/2-11,38)}else n(B,L,H,148,54,76,U%2===1)}let O=(U,H=!0)=>{let w=new Tt(U);return H&&(w.colorSpace=pt),w.anisotropy=4,w},q={mainFront:O(o,!0),mainEmissive:O(l,!1),mainBack:O(S,!0),wingFront:O(x,!0),wingFrontEmissive:O(P,!1),wingWest:O(D,!0),wingWestEmissive:O(V,!1)};return Dt.set(e,q),q}function Jf(){if(Dt.has("red_brick_fence"))return Dt.get("red_brick_fence");let i=256,e=128,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let a=12;a<e-14;a+=s){n.beginPath(),n.moveTo(0,a),n.lineTo(i,a),n.stroke();let l=Math.floor(a/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,a+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,a+1,r-2,s-2)),n.beginPath(),n.moveTo(h,a),n.lineTo(h,a+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let o=new Tt(t);return o.wrapS=ii,o.wrapT=wn,o.colorSpace=pt,o.anisotropy=4,Dt.set("red_brick_fence",o),o}function Kf(i="#a6493b"){let e=`auditorium|${i}`;if(Dt.has(e))return Dt.get(e);let t=(y,m,p)=>{y.fillStyle=i,y.fillRect(0,0,m,p);let M=8,E=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let _=0;_<p;_+=M){y.beginPath(),y.moveTo(0,_),y.lineTo(m,_),y.stroke();let S=_/M%2*(E/2);for(let b=S;b<m;b+=E)(b*11+_*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(b+1,_+1,E-2,M-2)),y.beginPath(),y.moveTo(b,_),y.lineTo(b,_+M),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,m,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,p-24,m,24)},n=At(512,256),s=n.getContext("2d"),r=At(512,256),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,512,256),t(s,512,256);let a=6,l=512/a;for(let y=0;y<a;y++){let m=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(m,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(m,12,10,220);let p=m+20,M=46,E=l-30,_=136,S=E/2,b=x=>{x.beginPath(),x.arc(p+S,M+S,S,Math.PI,0,!1),x.lineTo(p+E,M+_),x.lineTo(p,M+_),x.closePath()};s.fillStyle="#32444f",b(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(p+S,M),s.lineTo(p+S,M+_);for(let x=1;x<=3;x++)s.moveTo(p,M+S+(_-S)*x/4),s.lineTo(p+E,M+S+(_-S)*x/4);s.stroke(),o.fillStyle="#ffd57a",b(o),o.fill()}let c=At(512,256),h=c.getContext("2d"),d=At(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let m=166+y*62,p=132,M=54,E=112;h.fillStyle="#8b241c",h.fillRect(m,p,M,E),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(m,p,M,E),h.fillStyle="#3b4e5a",h.fillRect(m+8,p+10,M-16,40),u.fillStyle="#ffe194",u.fillRect(m+8,p+10,M-16,40),h.fillStyle="#364854",h.fillRect(m+4,p-42,M-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(m+4,p-42,M-8,30),u.fillStyle="#ffd67d",u.fillRect(m+6,p-40,M-12,26)}[48,386].forEach((y,m)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=m===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(m===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,m=!0)=>{let p=new Tt(y);return m&&(p.colorSpace=pt),p.anisotropy=4,p},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Dt.set(e,g),g}function jf(){if(Dt.has("red_brick_tower"))return Dt.get("red_brick_tower");let i=256,e=256,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let o=n.createLinearGradient(0,0,0,34);o.addColorStop(0,"rgba(42, 24, 18, 0.32)"),o.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=o,n.fillRect(0,0,i,34);let a=new Tt(t);return a.wrapS=ii,a.wrapT=ii,a.colorSpace=pt,a.anisotropy=4,Dt.set("red_brick_tower",a),a}function Qf(i="#c9866b"){let e=`old_shop|${i}`;if(Dt.has(e))return Dt.get(e);let t=512,n=256,s=At(t,n),r=s.getContext("2d"),o=At(t,n),a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,m=122,p=c-18,M=n-m-4;r.fillStyle="#38584b",r.fillRect(y,m,p,M),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,m,p,M),r.fillStyle="#4e6f7a",r.fillRect(y+7,m+10,p/2-11,M*.52),r.fillRect(y+p/2+4,m+10,p/2-11,M*.52),a.fillStyle="#ffe091",a.fillRect(y+7,m+10,p/2-11,M*.52),a.fillRect(y+p/2+4,m+10,p/2-11,M*.52)}else{let y=g+11,m=122,p=c-16,M=96;r.fillStyle="#3f5a66",r.fillRect(y,m,p,M),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,m+28,p-12,5),r.fillRect(y+6,m+56,p-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,m+16,16,12),r.fillRect(y+38,m+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,m+16,20,12),r.fillRect(y+14,m+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,m,p,M),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+p/2,m),r.lineTo(y+p/2,m+M),r.moveTo(y,m+24),r.lineTo(y+p,m+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,m+M+2,p+4,n-(m+M+2)),a.fillStyle="#ffd982",a.fillRect(y+3,m+3,p-6,M-6)}}let h=new Tt(s);h.colorSpace=pt,h.anisotropy=4;let d=new Tt(o),u={map:h,emissiveMap:d};return Dt.set(e,u),u}function ep(){let i=At(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,o=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,o),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,o),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+o),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let a=new Tt(i);return a.colorSpace=pt,a.anisotropy=4,a}function tp(){let t=At(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let o=0;o<1400;o++){let a=o*113%724,l=o*67%476;n.fillStyle=o%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(a,l,4,3)}let s=(o,a,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(o,a,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(o,a,l,c);let h=o+l/2,d=a+c/2;n.beginPath(),n.moveTo(o,d),n.lineTo(o+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,a,u,f),n.beginPath(),n.arc(h,a+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,a+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,a+c-f,u,f),n.beginPath(),n.arc(h,a+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,a+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Tt(t);return r.colorSpace=pt,r.anisotropy=4,r}function np(){let i=At(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,o=22+n%34;e.fillStyle=`rgba(${o},${o},${o+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Tt(i);return t.colorSpace=pt,t}function ds(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(nr.has(n))return nr.get(n);let s=At(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let o=new Tt(s);return o.colorSpace=pt,nr.set(n,o),o}function Wl(i="2004 记忆档案",e="2004.08"){let t=At(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let o=40+r*48;n.lineTo(o+36,175),n.lineTo(o+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let o=0;o<6;o++)n.fillRect(334+o*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function ip(i,e,t,n){let s=At(512,360),r=s.getContext("2d"),o=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,m=468/258,p=0,M=0,E=h.width,_=h.height;y>m?(E=h.height*m,p=(h.width-E)/2):(_=h.width/m,M=(h.height-_)/2),r.drawImage(h,p,M,E,_,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},a=new Tt(s);a.colorSpace=pt;let l=i||Wl(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{o(c),a.needsUpdate=!0,n&&n(a)},c.src=l,a}function sp(i="main"){let e=`shaolin_poster|${i}`;if(Dt.has(e))return Dt.get(e);let t=384,n=272,s=At(t,n),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#a82218"),o.addColorStop(.42,"#dc5b28"),o.addColorStop(.75,"#f2b84b"),o.addColorStop(1,"#4b251a"),r.fillStyle=o,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let a=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(a,162,108,64),r.beginPath(),r.moveTo(a-18,164),r.lineTo(a+54,132),r.lineTo(a+126,164),r.closePath(),r.fill(),r.fillRect(a+96,112,18,105),r.beginPath(),r.moveTo(a+90,114),r.lineTo(a+105,92),r.lineTo(a+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Tt(s);return h.colorSpace=pt,h.anisotropy=4,Dt.set(e,h),h}function rp(){let i="auditorium_ticket_window";if(Dt.has(i))return Dt.get(i);let e=256,t=192,n=At(e,t),s=n.getContext("2d"),r=At(e,t),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let a=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(a,l,c,h),o.fillStyle="#ffd982",o.fillRect(a+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(a,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let m=a+c*y/6;s.beginPath(),s.moveTo(m,l),s.lineTo(m,l+h-42),s.stroke()}s.beginPath(),s.moveTo(a,l+h-42),s.lineTo(a+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Tt(n);u.colorSpace=pt;let f=new Tt(r);f.colorSpace=pt;let g={map:u,emissiveMap:f};return Dt.set(i,g),g}function op(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(nr.has(n))return nr.get(n);let s=128,r=560,o=At(s,r),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,s,r),a.strokeStyle="#9c2c22",a.lineWidth=6,a.strokeRect(5,5,s-10,r-10),a.strokeStyle="#d4c8b4",a.lineWidth=2,a.strokeRect(12,12,s-24,r-24),a.fillStyle="#756f66",[22,r-22].forEach(y=>{a.beginPath(),a.arc(s/2,y,4.5,0,Math.PI*2),a.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));a.fillStyle=t,a.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,a.textAlign="center",a.textBaseline="middle",l.forEach((y,m)=>{a.fillText(y,s/2,c+u*(m+.5))});let g=new Tt(o);return g.colorSpace=pt,g.anisotropy=4,nr.set(n,g),g}var Dt,nr,Xl=Li(()=>{Eo();Dt=new Map,nr=new Map});function Jh(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],o=0,a=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let m=0;m<6;m++){let p=r[m],M=o;for(let E=0;E<4;E++){let _=o*3;t[_]=h+p.c[E][0]*f,t[_+1]=d+p.c[E][1]*g,t[_+2]=u+p.c[E][2]*y,n[_]=p.n[0],n[_+1]=p.n[1],n[_+2]=p.n[2],o++}s[a++]=M,s[a++]=M+1,s[a++]=M+2,s[a++]=M,s[a++]=M+2,s[a++]=M+3}}let l=new zt;return l.setAttribute("position",new rn(t,3)),l.setAttribute("normal",new rn(n,3)),l.setIndex(new rn(s,1)),l}function Ke(i){let e=new Ur(i.geometry,28),t=new zs(e,AE);return i.add(t),t}function Ge(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function jh(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function ap(i,e,t){let n=new Fe;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let o=i.w,a=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",P=$h(i.wallColor||"#c98468",x),R=new G({map:P.frontMap,emissive:new et(16763248),emissiveMap:P.frontEmissive,emissiveIntensity:0}),D=new G({map:P.sideMap}),B=new G({color:i.roofColor||"#8d5b49"}),V=new G({color:15130576});t.litMaterials.push(R);let L=new A(new ee(o,l,a),[D,D,B,D,R,D]);L.position.y=l/2,L.castShadow=!0,L.receiveShadow=!0,Ke(L),n.add(L);let O=new A(new ee(o+.5,.42,a+.5),B);O.position.y=l+.21,O.castShadow=!0,Ke(O),n.add(O);let q=v?-o*.24:0,U=v?Math.min(1.65,o*.42):Math.min(2.6,o*.36),H=new A(new ee(U,.16,.95),V);H.position.set(q,Math.min(2.65,l*.76),a/2+.47),H.castShadow=!0,Ke(H),n.add(H);let w=new A(new ee(U-.1,.22,.8),V);if(w.position.set(q,.11,a/2+.4),w.receiveShadow=!0,n.add(w),i.signText){let F=ds(i.signText,"#355c4a","#faf3e1"),Y=new A(new Pt(Math.min(2.8,o*.68),.56),new Ot({map:F,side:$t}));Y.position.set(0,l+.18,a/2+.3),n.add(Y)}let I=new A(new ee(o-.2,.24,a-.2),new G({color:16054267}));return I.position.y=l+.46,I.visible=!1,n.add(I),t.snowMeshes.push(I),n}if(c==="old_shop"){let x=Qf(i.wallColor||"#c9866b"),v=new G({map:x.map,emissive:new et(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),P=new G({color:i.wallColor||"#c9866b"}),R=new G({color:i.roofColor||"#8d5b49"}),D=new G({color:"#e6ded0"});t.litMaterials.push(v);let B=new A(new ee(o,l,a),[P,P,R,P,v,P]);B.position.y=l/2,B.castShadow=!0,B.receiveShadow=!0,Ke(B),n.add(B);let V=new A(new ee(o+.4,.9,.45),D);V.position.set(0,l+.45,a/2-.15),Ke(V),n.add(V);let L=Math.min(2,a*.26),O=new xn;O.moveTo(-a/2-.3,0),O.lineTo(0,L),O.lineTo(a/2+.3,0),O.closePath();let q=new Bn(O,{depth:o+.5,bevelEnabled:!1});q.translate(0,0,-(o+.5)/2),q.rotateY(Math.PI/2);let U=new A(q,R);U.position.y=l,U.castShadow=!0,Ke(U),n.add(U);let H=new A(new ee(o-1.2,.22,1.5),new G({color:"#b44332"}));H.position.set(0,3.65,a/2+.72),H.rotation.x=.16,H.castShadow=!0,n.add(H);let w=new A(new ee(o+.6,.4,1.4),new G({color:"#d4ccbc"}));w.position.set(0,.2,a/2+.7),w.receiveShadow=!0,n.add(w);let I=U.clone();return I.material=new G({color:16054267}),I.position.y=l+.14,I.visible=!1,n.add(I),t.snowMeshes.push(I),n}if(c==="auditorium"){let x=Kf(i.wallColor||"#a6493b"),v=new G({color:i.wallColor||"#a6493b"}),P=new G({color:i.roofColor||"#c54330"}),R=new G({color:"#ece4d2"}),D=new G({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),B=new G({map:x.sideMap,emissive:new et(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),V=new G({map:x.frontMap,emissive:new et(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(B,V);let L=new A(new ee(o,l,a),[B,B,P,v,V,B]);L.position.set(0,l/2,0),L.castShadow=!0,L.receiveShadow=!0,Ke(L),n.add(L);let O=Math.min(5.6,Math.max(3.6,a*.24)),q=new xn;q.moveTo(-a/2-1,0),q.lineTo(0,O),q.lineTo(a/2+1,0),q.closePath();let U=new Bn(q,{depth:o+1.6,bevelEnabled:!1});U.translate(0,0,-(o+1.6)/2),U.rotateY(Math.PI/2);let H=new A(U,P);H.position.y=l,H.castShadow=!0,H.receiveShadow=!0,Ke(H),n.add(H);let w=new A(new ee(o+1.8,.45,.65),R);w.position.set(0,l+O+.1,0),n.add(w);let I=Math.min(o*.62,19),F=4.6,Y=l*.84;for(let re=0;re<3;re++){let Me=new A(new ee(I+2.6-re*.7,.35,F+2.2-re*.65),R);Me.position.set(0,.175+re*.34,a/2+F/2+.3-re*.15),Me.receiveShadow=!0,n.add(Me)}[-.42,-.16,.16,.42].forEach(re=>{let Me=I*re,Se=new A(new ee(.95,Y-1,.95),R);Se.position.set(Me,(Y-1)/2+.9,a/2+F-.5),Se.castShadow=!0,Ke(Se),n.add(Se)});let W=new A(new ee(I+1.4,1.45,F+.6),v);W.position.set(0,Y+.45,a/2+F/2),W.castShadow=!0,Ke(W),n.add(W);let ie=3.2,de=new xn;de.moveTo(-I/2-.9,0),de.lineTo(0,ie),de.lineTo(I/2+.9,0),de.closePath();let we=new Bn(de,{depth:F+.8,bevelEnabled:!1});we.translate(0,0,-(F+.8)/2);let j=new A(we,P);j.position.set(0,Y+1.15,a/2+F/2),j.castShadow=!0,Ke(j),n.add(j);let pe=new xn;for(let re=0;re<10;re++){let Me=re*Math.PI/5-Math.PI/2,Se=re%2===0?1.15:.48,ae=Math.cos(Me)*Se,ce=-Math.sin(Me)*Se;re===0?pe.moveTo(ae,ce):pe.lineTo(ae,ce)}pe.closePath();let He=new A(new Bn(pe,{depth:.25,bevelEnabled:!1}),D);He.position.set(0,Y+2.45,a/2+F+.42),n.add(He);let Re=i.signText||"职工大礼堂",be=ds(Re,"#a82b1e","#ffefbf"),xe=new A(new Pt(Math.min(I-.8,14),1.35),new Ot({map:be}));xe.position.set(0,Y+.45,a/2+F+.34),n.add(xe);let ne=(o-I)/2,J=Math.min(7.2,Math.max(4.6,ne*.72)),$=J*(272/384),ge=new G({color:6039068}),oe=new G({color:3885126});[{x:-(I/2+ne/2),variant:"main"},{x:+(I/2+ne/2),variant:"schedule"}].forEach(({x:re,variant:Me})=>{let Se=new Fe;Se.position.set(re,3.85,a/2+.14);let ae=new A(new ee(J+.55,$+.55,.24),ge);ae.castShadow=!0,Ke(ae),Se.add(ae);let ce=sp(Me),Pe=new G({map:ce,emissive:new et(16768928),emissiveMap:ce,emissiveIntensity:0});t.litMaterials.push(Pe);let z=new A(new Pt(J,$),Pe);z.position.z=.14,Se.add(z);let he=new A(new ee(J+.9,.16,.72),oe);he.position.set(0,$/2+.34,.3),he.rotation.x=.16,he.castShadow=!0,Se.add(he),n.add(Se)});let Ne=new Fe;Ne.position.set(o/2,0,Math.min(a*.22,3.6)),Ne.rotation.y=Math.PI/2;let Ae=rp(),Ye=new G({map:Ae.map,emissive:new et(16764784),emissiveMap:Ae.emissiveMap,emissiveIntensity:0});t.litMaterials.push(Ye);let Ve=new A(new ee(3.6,2.55,.28),R);Ve.position.set(0,2.35,.12),Ve.castShadow=!0,Ke(Ve);let Xe=new A(new Pt(3.25,2.2),Ye);Xe.position.set(0,2.35,.28),Ne.add(Ve,Xe);let X=new A(new ee(3.9,.22,.72),R);X.position.set(0,1.15,.38),X.castShadow=!0,Ke(X);let st=new A(new ee(3.5,1.05,.32),new G({color:12366754}));st.position.set(0,.525,.16),Ne.add(X,st);let ze=ds("售票处 · 少林寺","#b82e20","#fff5d8"),it=new A(new Pt(3.8,.78),new Ot({map:ze,side:$t}));it.position.set(0,4.18,.24),Ne.add(it);let ye=new A(new ee(4.5,.18,1.85),P);ye.position.set(0,3.72,.96),ye.rotation.x=.18,ye.castShadow=!0,Ke(ye),Ne.add(ye);let Et=new A(new ee(10.5,.14,2.7),new G({color:13946303}));Et.position.set(-2.6,.07,1.35),Et.receiveShadow=!0,Ne.add(Et);let We=new G({color:3498316}),Qe=8.4,N=-7.2,T=new A(new fe(.045,.045,Qe,6),We);T.rotation.z=Math.PI/2,T.position.set(N+Qe/2,1.02,2.38);let K=T.clone();K.position.y=.56,Ne.add(T,K);for(let re=0;re<=4;re++){let Me=new A(new fe(.055,.055,1.08,6),We);Me.position.set(N+Qe*re/4,.54,2.38),Me.castShadow=!0,Ne.add(Me)}n.add(Ne);let _e=H.clone();if(_e.material=new G({color:16120060}),_e.scale.set(.99,1.03,.99),_e.position.y=l+.2,_e.visible=!1,n.add(_e),t.snowMeshes.push(_e),i.memory&&i.memory.showBillboard){let re=Kh(i);re.position.set(o*.45,0,a/2+6.5),n.add(re),t.billboards.push(re)}return n}if(c==="school"){let x=$f(i.wallColor||"#a54f40"),v=new G({color:i.wallColor||"#a54f40"}),P=new G({color:"#8f2d25"}),R=new G({color:"#8d8881"}),D=new G({map:x.mainFront,emissive:new et(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),B=new G({map:x.mainBack}),V=new G({map:x.wingFront,emissive:new et(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),L=new G({map:x.wingWest,emissive:new et(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(D,V,L);let O=Math.max(6.5,o*.13),q=o-O*2,U=3.2,H=a+U,w=new A(new ee(q,l,a),[v,v,R,v,D,B]);w.position.set(0,l/2,0),w.castShadow=!0,w.receiveShadow=!0,Ke(w),n.add(w);let I=new A(new ee(q+.8,.48,a+.9),P);I.position.set(0,l+.24,.05),Ke(I),n.add(I);let F=new A(new ee(q-.6,.16,a-.6),R);F.position.set(0,l+.45,.05),n.add(F);let Y=new A(new ee(O,l+.35,H),[v,L,R,v,V,v]);Y.position.set(-q/2-O/2,(l+.35)/2,U/2),Y.castShadow=!0,Y.receiveShadow=!0,Ke(Y),n.add(Y);let me=new A(new ee(O+.7,.48,H+.9),P);me.position.set(Y.position.x,l+.59,U/2),Ke(me),n.add(me);let W=new A(new ee(O-.6,.16,H-.6),R);W.position.set(Y.position.x,l+.8,U/2),n.add(W);let ie=new A(new ee(O,l+.35,H),[L,v,R,v,V,v]);ie.position.set(q/2+O/2,(l+.35)/2,U/2),ie.castShadow=!0,ie.receiveShadow=!0,Ke(ie),n.add(ie);let de=new A(new ee(O+.7,.48,H+.9),P);de.position.set(ie.position.x,l+.59,U/2),Ke(de),n.add(de);let we=new A(new ee(O-.6,.16,H-.6),R);we.position.set(ie.position.x,l+.8,U/2),n.add(we);let j=new G({color:14209216});[-1,1].forEach(Ae=>{let Ye=new Fe;Ye.position.set(Ae*(o/2),0,U/2),Ye.rotation.y=Ae>0?Math.PI/2:-Math.PI/2;let Ve=new A(new ee(3.2,.24,1.35),P);Ve.position.set(0,3.45,.66),Ve.castShadow=!0,Ke(Ve),Ye.add(Ve);let Xe=new A(new ee(3.3,.2,1.45),j);Xe.position.set(0,.1,.72),Xe.receiveShadow=!0;let X=new A(new ee(2.8,.18,.95),j);X.position.set(0,.28,.48),X.receiveShadow=!0,Ye.add(Xe,X),n.add(Ye)});let pe=new A(new ee(5.6,.35,2),P);pe.position.set(0,3.8,a/2+1),pe.castShadow=!0,n.add(pe);let He=new A(new ee(o+1.6,.65,3.2),new G({color:10504765}));He.position.set(0,.32,a/2+1.6),He.receiveShadow=!0,n.add(He);let Re=new A(new ee(11.5,.9,3.6),new G({color:9518129}));Re.position.set(1.5,.45,a/2+3.4),Re.receiveShadow=!0,Ke(Re),n.add(Re);let be=new G({color:13357266}),xe=new A(new fe(.1,.12,1.3,6),new G({color:5593694}));xe.position.set(0,l+1.15,a/2-.8);let ne=new A(new mn(.42,.95,8),be);ne.position.set(-.42,l+1.65,a/2-.5),ne.rotation.z=Math.PI/2.6;let J=ne.clone();J.position.x=.42,J.rotation.z=-Math.PI/2.6,n.add(xe,ne,J);let $=new G({color:16185595}),ge=new A(new ee(q-.4,.3,a-.4),$);ge.position.set(0,l+.68,0),ge.visible=!1;let oe=new A(new ee(O-.4,.3,H-.4),$);oe.position.set(Y.position.x,l+1,U/2),oe.visible=!1;let Ne=oe.clone();if(Ne.position.x=ie.position.x,n.add(ge,oe,Ne),t.snowMeshes.push(ge,oe,Ne),i.memory&&i.memory.showBillboard){let Ae=Kh(i);Ae.position.set(-o*.58,0,a/2+6.5),n.add(Ae),t.billboards.push(Ae)}return n}let{map:h,emissiveMap:d}=Zf(c,i.wallColor,i.floors||1),u=h.clone();u.needsUpdate=!0,u.repeat.set(Math.max(1,Math.round(o/14)),1);let f=d.clone();f.needsUpdate=!0,f.repeat.set(Math.max(1,Math.round(o/14)),1);let g=h.clone();g.needsUpdate=!0,g.repeat.set(Math.max(1,Math.round(a/14)),1);let y=d.clone();y.needsUpdate=!0,y.repeat.set(Math.max(1,Math.round(a/14)),1);let m=new G({map:u,emissive:new et(16758876),emissiveMap:f,emissiveIntensity:0}),p=new G({map:g,emissive:new et(16758876),emissiveMap:y,emissiveIntensity:0}),M=new G({color:i.wallColor||"#dfd5c3"}),E=new G({color:i.roofColor||"#7d8f8e"});t.litMaterials.push(m,p);let _=new ee(o,l,a),S=new A(_,[p,p,E,M,m,m]);S.position.y=l/2,S.castShadow=!0,S.receiveShadow=!0,Ke(S),n.add(S);let b=(x,v,P=0)=>{let R=new G({color:16185595}),D=new A(x,R);return D.position.y=v,D.rotation.x=P,D.visible=!1,n.add(D),t.snowMeshes.push(D),D};if(c==="apt_red"){let x=Math.min(4.2,a*.24),v=new xn;v.moveTo(-a/2-.6,0),v.lineTo(0,x),v.lineTo(a/2+.6,0),v.closePath();let P=new Bn(v,{depth:o+1,bevelEnabled:!1});P.translate(0,0,-(o+1)/2),P.rotateY(Math.PI/2);let R=new A(P,E);R.position.y=l,R.castShadow=!0,R.receiveShadow=!0,Ke(R),n.add(R);let D=R.clone();D.material=new G({color:16120060}),D.scale.set(.99,1.03,.99),D.position.y=l+.18,D.visible=!1,n.add(D),t.snowMeshes.push(D)}else if(c==="school"){let x=new A(new ee(o+.6,.95,a+.6),new G({color:15921129}));x.position.y=l+.48,Ke(x),n.add(x);let v=new A(new ee(o+1.2,.9,2.2),new G({color:10046015}));v.position.set(0,.45,a/2+1.1),n.add(v),b(new ee(o-.4,.35,a-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,a*.22),v=new xn;v.moveTo(-a/2-.3,0),v.lineTo(0,x),v.lineTo(a/2+.3,0),v.closePath();let P=new Bn(v,{depth:o+.5,bevelEnabled:!1});P.translate(0,0,-(o+.5)/2),P.rotateY(Math.PI/2);let R=new A(P,E);R.position.y=l,R.castShadow=!0,Ke(R),n.add(R);let D=new G({color:9261635}),B=Math.max(1,Math.min(3,Math.floor(o/14)));for(let L=0;L<B;L++){let O=-o*.35+(B===1?o*.35:o*.7*L/(B-1)),q=new A(new ee(.65,1.5,.65),D);q.position.set(O,l+x*.75,-a*.15),n.add(q)}if(!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let U=a/2,H=a/2+2.2,w=o>=26?5:o>=14?3:1,I=o/w,F=[],Y=[],me=[];for(let He=0;He<=w;He++){let Re=-o/2+He*I;F.push({x:Re,y:1.8/2,z:U+2.2/2,w:.28,h:1.8,d:2.2+.28}),Y.push({x:Re,y:1.8+.04,z:U+2.2/2,w:.28+.08,h:.08,d:2.2+.28+.08})}let W=Math.min(2.15,I*.36),ie=1.74;for(let He=0;He<w;He++){let Re=-o/2+He*I,be=Re+I,xe=(Re+be)/2,ne=xe-W/2,J=xe+W/2,$=ne-Re;$>.15&&(F.push({x:(Re+ne)/2,y:1.8/2,z:H,w:$,h:1.8,d:.28}),Y.push({x:(Re+ne)/2,y:1.8+.04,z:H,w:$+.06,h:.08,d:.28+.08}));let ge=be-J;ge>.15&&(F.push({x:(J+be)/2,y:1.8/2,z:H,w:ge,h:1.8,d:.28}),Y.push({x:(J+be)/2,y:1.8+.04,z:H,w:ge+.06,h:.08,d:.28+.08})),F.push({x:ne,y:(1.8+.14)/2,z:H,w:.38,h:1.8+.14,d:.4},{x:J,y:(1.8+.14)/2,z:H,w:.38,h:1.8+.14,d:.4}),Y.push({x:xe,y:1.8+.16,z:H,w:W+.62,h:.14,d:.48});let oe=(W-.12)/2;me.push({x:xe-oe/2-.03,y:ie/2,z:H,w:oe,h:ie,d:.12},{x:xe+oe/2+.03,y:ie/2,z:H,w:oe,h:ie,d:.12})}let de=new A(Jh(F),CE);de.castShadow=!0,de.receiveShadow=!0;let we=new A(Jh(Y),PE);we.receiveShadow=!0;let j=new A(Jh(me),IE);j.castShadow=!0;let pe=new A(new ee(o,.08,2.2),LE);pe.position.set(0,.04,U+2.2/2),pe.receiveShadow=!0,n.add(pe,de,we,j)}let V=R.clone();V.material=new G({color:16054267}),V.position.y=l+.12,V.visible=!1,n.add(V),t.snowMeshes.push(V)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(a/15))),v=a/x,P=Math.min(4.2,v*.28),R=new G({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(R);for(let D=0;D<x;D++){let B=-a/2+v*(D+.5),V=new xn;V.moveTo(-v/2,0),V.lineTo(-v/2+v*.18,P),V.lineTo(v/2,0),V.closePath();let L=new Bn(V,{depth:o-.6,bevelEnabled:!1});L.translate(0,0,-(o-.6)/2),L.rotateY(Math.PI/2);let O=new A(L,E);O.position.set(0,l,B),O.castShadow=!0,Ke(O),n.add(O);let q=new A(new ee(o-2.4,P*.72,.25),R);q.position.set(0,l+P*.45,B-v*.36),q.rotation.x=-.25,n.add(q);let U=O.clone();U.material=new G({color:15988731}),U.position.y=l+.15,U.visible=!1,n.add(U),t.snowMeshes.push(U)}}else if(c==="apt_grey"){let x=new A(new ee(o+.5,.9,a+.5),M);x.position.y=l+.45,Ke(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(o/18)));for(let P=0;P<v;P++){let R=-o*.34+o*.68*P/(v-1),D=new A(new ee(4.2,2.5,4.4),M);D.position.set(R,l+1.25,-a*.12),D.castShadow=!0,Ke(D),n.add(D)}b(new ee(o-.4,.35,a-.4),l+.85)}else if(c==="office_building"){let x=new A(new ee(o+.8,1.1,a+.8),M);x.position.y=l+.55,Ke(x),n.add(x),b(new ee(o-.4,.35,a-.4),l+.95)}else if(c==="boiler_house"){let x=new A(new ee(o+.6,1.4,a+.6),E);x.position.y=l+.7,Ke(x),n.add(x);let v=new A(new ee(22,2.6,3.2),new G({color:5659746}));v.position.set(o/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,Ke(v),n.add(v),b(new ee(o-.5,.35,a-.5),l+1.45)}else{let x=new A(new ee(o+.5,.8,a+.5),E);x.position.y=l+.4,Ke(x),n.add(x),b(new ee(o-.5,.35,a-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new G({color:15130576}),P=new G({color:x?13620436:9344406}),R=new G({color:x?7286052:c==="apt_red"?3890251:4019550}),D=new G({color:3493210,emissive:16765562,emissiveIntensity:0}),B=new G({color:13946303});t.litMaterials.push(D);let V=Math.min(3.45,Math.max(2.6,l*.34)),L=(O,q,U,H,w)=>{if(H<7.5)return;let I=new Fe;I.position.set(O,0,q),I.rotation.y=U;let F=Math.min(H*.24,w&&x?5.6:3.8),Y=w&&x?2.4:1.55,me=new A(new ee(F+1.15,V+.65,.28),v);me.position.set(0,(V+.65)/2,.12),Ke(me),I.add(me);let W=(F-.14)/2;[-1,1].forEach(pe=>{let He=pe*(W/2+.04),Re=new A(new ee(W,V-.12,.12),R);Re.position.set(He,(V-.12)/2+.12,.26),I.add(Re);let be=new A(new ee(W*.66,V*.44,.05),D);be.position.set(He,V*.62,.31),I.add(be);let xe=new A(new ee(.08,.36,.08),v);xe.position.set(pe*.18,V*.42,.34),I.add(xe)});let ie=new A(new ee(F-.1,.42,.08),D);ie.position.set(0,V+.18,.28),I.add(ie);let de=new A(new ee(F+1.7,.28,Y),P);de.position.set(0,V+.66,Y/2+.05),de.castShadow=!0,Ke(de),I.add(de),[-1,1].forEach(pe=>{let He=new A(new ee(.24,V+.45,.24),v);He.position.set(pe*(F/2+.62),(V+.45)/2+.12,Y-.18),He.castShadow=!0,I.add(He)});let we=new A(new ee(F+2.1,.2,Y+.55),B);we.position.set(0,.1,(Y+.55)/2),we.receiveShadow=!0;let j=new A(new ee(F+1.5,.18,Y+.1),B);j.position.set(0,.28,(Y+.1)/2),j.receiveShadow=!0,I.add(we,j),n.add(I)};L(0,a/2,0,o,!0),L(0,-a/2,Math.PI,o,!0),L(o/2,0,Math.PI/2,a,!1),L(-o/2,0,-Math.PI/2,a,!1)}if(i.signText){let x=Math.min(o*.78,Math.max(12,i.signText.length*2.5)),v=2.6,P=c==="office_building"||c==="school"||c==="apt_red",R=ds(i.signText,P?"#b63a28":"#2d4f49","#fff8e8"),D=new A(new ee(x,v,.45),[E,E,E,E,new Ot({map:R}),new Ot({map:R})]),B=c==="apt_red"?l+4.4:l+2.2;D.position.set(0,B,0),n.add(D)}if(i.memory&&i.memory.showBillboard){let x=Kh(i);x.position.set(0,0,a/2+5.2),n.add(x),t.billboards.push(x)}return n}function Kh(i){let e=new Fe;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new G({color:5981750}),n=new A(new fe(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=ip(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),o=new Ot({map:r}),a=new G({color:6440757}),l=new A(new ee(7.2,5.1,.28),[a,a,a,a,o,o]);return l.position.y=5.4,l.castShadow=!0,Ke(l),e.add(l),e}function lp(i,e,t){let n=new Fe;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r);let o=i.scale||1;if(i.type==="chimney"){let a=new A(new fe(2.8,3.8,6,12),new G({color:8023139}));a.position.y=3,a.castShadow=!0,n.add(a);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new A(new fe(u,d,c,12),new G({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*o,z:r}),n.scale.setScalar(o)}else if(i.type==="water_tower"){let a=jf(),l=a.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=a.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new G({map:l}),d=new G({map:c}),u=new G({color:9275262}),f=new G({color:4145991}),g=new A(new fe(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Ke(g),n.add(g);for(let b=0;b<5;b++){let x=3.2+b*2.8,v=2.55-x/16.5*.5+.06,P=new A(new Tn(v,.09,6,18),f);P.rotation.x=Math.PI/2,P.position.y=x,n.add(P)}let y=new A(new fe(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let m=new A(new fe(4.15,2.15,1.8,18),u);m.position.y=20.6,m.castShadow=!0,Ke(m),n.add(m);let p=new A(new fe(4.2,4.1,5.4,18),d);p.position.y=24.2,p.castShadow=!0,p.receiveShadow=!0,Ke(p),n.add(p);let M=new A(new fe(4.42,4.35,.55,18),u);M.position.y=27.15,Ke(M),n.add(M);let E=new A(new Tn(4.15,.06,6,20),f);E.rotation.x=Math.PI/2,E.position.y=28.45;let _=E.clone();_.position.y=27.95,n.add(E,_);for(let b=0;b<12;b++){let x=b/12*Math.PI*2,v=new A(new fe(.045,.045,1.1,5),f);v.position.set(Math.cos(x)*4.15,27.95,Math.sin(x)*4.15),n.add(v)}let S=new A(new fe(.04,.06,3.2,6),f);S.position.set(0,29,0),n.add(S),n.scale.setScalar(o)}else if(i.type==="football_goal"){let a=new G({color:16250352}),l=new G({color:16777215,transparent:!0,opacity:.35,side:$t}),c=6.8,h=2.6,d=2,u=new A(new fe(.11,.11,h,8),a);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new A(new fe(.11,.11,c+.2,8),a);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new A(new fe(.07,.07,Math.hypot(h,d),6),a);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let m=y.clone();m.position.x=c/2;let p=new A(new Pt(c,Math.hypot(h,d)),l);p.position.set(0,h/2,-d/2),p.rotation.x=Math.atan2(d,h);let M=new xn;M.moveTo(0,0),M.lineTo(d,0),M.lineTo(0,h),M.closePath();let E=new Yr(M),_=new A(E,l);_.rotation.y=Math.PI/2,_.position.set(-c/2,0,0);let S=_.clone();S.position.x=c/2,n.add(u,f,g,y,m,p,_,S),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="court_lamp"){let a=new G({color:9344410}),l=new G({color:3885134}),c=new G({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new A(new fe(.32,.42,.8,8),new G({color:10262155}));h.position.y=.4;let d=new A(new fe(.11,.2,9.2,8),a);d.position.y=5,d.castShadow=!0;let u=new A(new ee(1.8,.12,.12),a);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new A(new ee(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,Ke(f);let g=new A(new Pt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ot({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:$t}),m=new A(new mn(4.8,9,12,1,!0),y);m.position.set(2.8,4.6,0),m.rotation.z=.18,m.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(m),n.add(h,d,u,f,g,m),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="basketball_hoop"){let a=new G({color:2909094}),l=new G({color:2255042}),c=new G({color:14637096}),h=new A(new fe(.14,.18,3.6,8),a);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new A(new ee(.16,.16,1),a);d.position.set(0,3.5,-.25);let u=new A(new ee(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,Ke(u);let f=new A(new Tn(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="playground_gear"){let a=new G({color:3895198}),l=new G({color:16052195}),c=new G({color:14859906}),h=new G({color:15124630}),d=new G({color:14471350}),u=new Fe;u.position.set(1.35,0,0);let f=new A(new ee(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(_=>{let S=new A(new fe(.095,.11,g,8),a);S.position.set(_,g/2,0),S.castShadow=!0,u.add(S),[-1,1].forEach(b=>{let x=new A(new fe(.055,.065,1.8,6),a);x.position.set(_,.72,b*.48),x.rotation.x=-b*.56,x.castShadow=!0,u.add(x)})});let m=new A(new fe(.095,.095,y+.35,8),a);m.rotation.z=Math.PI/2,m.position.set(0,g,0),m.castShadow=!0,u.add(m);let p=2.05;[-.52,.52].forEach(_=>{let S=new A(new ee(.16,.18,.16),a);S.position.set(_,g-.05,0);let b=new A(new fe(.032,.032,p,6),l);b.position.set(_,g-p/2-.08,0),b.castShadow=!0;let x=new A(new Tn(.24,.048,8,16),c);x.position.set(_,g-p-.28,0),x.castShadow=!0,u.add(S,b,x)}),n.add(u);let M=new Fe;M.position.set(-2.4,0,0);let E=new A(new ee(2.2,.12,4.4),d);E.position.y=.06,E.receiveShadow=!0,M.add(E),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([_,S])=>{let b=new A(new fe(.075,.09,1.85,8),a);b.position.set(_,.96,S),b.castShadow=!0,M.add(b)}),[-.45,.45].forEach(_=>{let S=new A(new fe(.07,.07,3.8,8),h);S.rotation.x=Math.PI/2,S.position.set(_,1.92,0),S.castShadow=!0,M.add(S)}),n.add(M),n.scale.setScalar(o)}else if(i.type==="parallel_bars"){let a=new G({color:13221547}),l=new G({color:14602936}),c=new G({color:2909084}),h=new G({color:15124630}),d=new A(new ee(6.4,.14,3.4),a);d.position.y=.07,d.receiveShadow=!0;let u=new A(new ee(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new A(new ee(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let m=new A(new fe(.085,.105,2.05,8),c);m.position.set(g,1.15,y),m.castShadow=!0;let p=new A(new ee(.22,.16,.22),c);p.position.set(g,2.16,y),n.add(m,p)}),[-.56,.56].forEach(g=>{let y=new A(new fe(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="coal_pile"){let a=new G({color:2500652}),l=new G({color:1711135}),c=new A(new mn(13.5,8.2,7),a);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Ke(c),n.add(c);let h=new A(new mn(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new A(new mn(7.8,4.4,6),a);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(o)}else if(i.type==="iron_gate"){let a=new G({color:10635835}),l=new G({color:14275266}),c=new G({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new G({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(E=>{let _=new A(new ee(f,g,f),a);_.position.set(E,g/2,0),_.castShadow=!0,_.receiveShadow=!0,Ke(_);let S=new A(new ee(f+.24,.24,f+.24),l);S.position.set(E,g+.12,0),Ke(S);let b=new A(new lt(u?.26:.34,10,10),c);b.position.set(E,g+.48,0),n.add(_,S,b)}),i.plaqueText){let E=op(i.plaqueText,"#faf6ec","#b8251e"),_=Math.min(.62,f*.68),S=Math.min(2.65,g*.78),b=new A(new ee(_+.06,S+.06,.08),new G({color:15130576}));b.position.set(d/2,g*.52,-f/2-.05),b.castShadow=!0;let x=new A(new Pt(_,S),new Ot({map:E}));x.position.set(d/2,g*.52,-f/2-.1),x.rotation.y=Math.PI,n.add(b,x)}let y=(E,_)=>{let S=new Fe,b=2.75,x=_;[.32,1.75,2.25,b-.1].forEach(P=>{let R=new A(new ee(E,.1,.1),h);R.position.set(x*E/2,P,0),R.castShadow=!0,S.add(R)}),[.06,E-.06].forEach(P=>{let R=new A(new ee(.12,b,.12),h);R.position.set(x*P,b/2+.15,0),S.add(R)});let v=Math.max(6,Math.round(E/.42));for(let P=1;P<v;P++){let R=x*(E*(P/v)),D=new A(new fe(.032,.032,b-.22,6),h);D.position.set(R,b/2+.18,0),D.castShadow=!0,S.add(D);let B=new A(new mn(.055,.2,4),h);if(B.position.set(R,b+.14,0),S.add(B),P%2===1){let V=new A(new Tn(.18,.028,6,12),h);V.position.set(R,2,0),S.add(V)}}return S},m=d/2-(u?.48:.72),p=y(m,1);p.position.set(-d/2+(u?.45:.68),0,0),p.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let M=y(m,-1);M.position.set(d/2-(u?.45:.68),0,0),M.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(p,M),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="factory_gate"){let a=new G({color:15261903}),l=new G({color:11942954}),c=new A(new ee(2.2,7.6,2.2),a);c.position.set(-7.2,3.8,0),c.castShadow=!0,Ke(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new A(new ee(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,Ke(d);let u=ds(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new A(new Pt(15.6,2),new Ot({map:u,side:$t}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=$h("#e4dccb"),m=new G({map:y.frontMap,emissive:new et(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),p=new G({map:y.sideMap});t.litMaterials.push(m);let M=new A(new ee(5.2,3.6,4.2),[p,p,a,a,m,m]);M.position.set(11.4,1.8,0),M.castShadow=!0,Ke(M);let E=new A(new ee(5.8,.5,4.8),l);E.position.set(11.4,3.8,0),n.add(c,h,d,f,g,M,E),n.scale.setScalar(o)}else if(i.type==="statue"){let a=new G({color:15986403}),l=new G({color:14275010}),c=new G({color:11813938}),h=new G({color:6063438});t.foliageMaterials.push(h);let d=new A(new ee(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,Ke(d);let u=new A(new ee(6.1,.38,6.1),h);u.position.y=.22;let f=new A(new ee(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,Ke(f);let g=new A(new ee(3.6,.45,3.6),a);g.position.y=1.03,g.receiveShadow=!0,Ke(g);let y=new A(new ee(2.3,3.5,2.3),a);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Ke(y);let m=new A(new ee(2.7,.36,2.7),l);m.position.y=4.92,m.castShadow=!0,Ke(m);let p=new A(new ee(1.5,.72,.08),c);p.position.set(0,3.3,1.16);let M=new Fe;M.position.y=5.1;let E=new A(new fe(.95,1.05,.32,12),a);E.position.y=.16;let _=new A(new fe(.58,.86,2.35,10),a);_.position.y=1.48,_.castShadow=!0;let S=new A(new fe(.68,.58,1.55,10),a);S.position.y=3.35,S.scale.set(1.15,1,.72),S.castShadow=!0;let b=new A(new fe(.18,.16,1.55,8),a);b.position.set(-.78,3.15,.05),b.rotation.z=.14,b.castShadow=!0;let x=new A(new fe(.19,.17,1.05,8),a);x.position.set(.84,3.85,.32),x.rotation.z=-.68,x.rotation.x=-.45,x.castShadow=!0;let v=new A(new fe(.16,.13,.95,8),a);v.position.set(1.26,4.48,.62),v.rotation.z=-.32,v.rotation.x=-.35,v.castShadow=!0;let P=new A(new fe(.22,.26,.35,8),a);P.position.y=4.25;let R=new A(new lt(.46,12,12),a);R.position.set(0,4.72,.04),R.scale.set(.95,1.08,1),R.castShadow=!0,M.add(E,_,S,b,x,v,P,R),n.add(d,u,f,g,y,m,p,M),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="roundabout"){let a=new A(new fe(7.2,7.6,.8,24),new G({color:14275266}));a.position.y=.4,a.receiveShadow=!0;let l=new A(new fe(6.2,6.2,.9,24),new G({color:7115611}));l.position.y=.55;let c=new A(new gn(2.6,1),new G({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(a,l,c),n.scale.setScalar(o)}else if(i.type==="flagpole"){let a=new A(new ee(5.2,1.04,5.2),new G({color:15130576}));a.position.y=.52,a.receiveShadow=!0;let l=new A(new fe(.14,.2,13.5,8),new G({color:14278112}));l.position.y=7.2;let c=new A(new Pt(3.2,2),new G({color:14169128,side:$t}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(a,l,c)}else if(i.type==="bulletin"){let a=new G({color:6051663}),l=new A(new ee(.3,3.2,.3),a);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new A(new ee(6.8,2.2,.35),new G({color:3497548}));h.position.y=2.4;let d=new A(new ee(7.6,.45,1.4),new G({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let a=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new G({color:l[a]});if(c.userData.summerColor=l[a],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new A(new fe(.24,.42,4.6,7),new G({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new A(new gn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new A(new gn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new A(new gn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new A(new fe(.38,.56,4.4,6),new G({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new A(new gn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new A(new gn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(o)}return n}function Mo(i=!1){let e=new Fe,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new G({color:15781800}),r=new G({color:n}),o=new G({color:2897474}),a=new G({color:2435116}),l=new G({color:2301725});if(i){let E=new G({color:2237994}),_=new G({color:13620954}),S=[],b=W=>{let ie=new Fe;ie.position.set(0,.46,W);let de=new A(new Tn(.46,.065,6,14),E);de.rotation.y=Math.PI/2,de.castShadow=!0;let we=new A(new ee(.05,.84,.04),_),j=new A(new ee(.05,.04,.84),_);ie.add(de,we,j),e.add(ie),S.push(ie)};b(.76),b(-.76);let x=new A(new fe(.036,.036,1.05,6),E);x.rotation.x=Math.PI/2,x.position.set(0,.94,.05);let v=new A(new fe(.036,.036,.92,6),E);v.rotation.x=-.82,v.position.set(0,.68,.25);let P=new A(new fe(.036,.036,.86,6),E);P.rotation.x=-.22,P.position.set(0,.76,-.32);let R=new A(new fe(.035,.035,.82,6),E);R.rotation.x=-.26,R.position.set(0,.82,.64);let D=new A(new ee(.24,.09,.34),E);D.position.set(0,1.18,-.38);let B=new A(new fe(.032,.032,.74,8),_);B.rotation.z=Math.PI/2,B.position.set(0,1.24,.56),[-.36,.36].forEach(W=>{let ie=new A(new fe(.042,.042,.16,6),E);ie.rotation.z=Math.PI/2,ie.position.set(W,1.24,.52),e.add(ie)}),e.add(x,v,P,R,D,B);let V=new Fe;V.position.set(0,1.16,-.28);let L=W=>{let ie=new Fe;ie.position.set(W,.06,.06);let de=new A(new fe(.11,.095,.72,7),o);de.position.y=-.34,de.castShadow=!0;let we=new A(new ee(.16,.1,.28),a);return we.position.set(0,-.7,.08),ie.add(de,we),ie},O=L(-.2),q=L(.2);V.add(O,q);let U=new Fe;U.rotation.x=.24;let H=new A(new fe(.29,.32,.84,8),r);H.position.y=.44,H.castShadow=!0,U.add(H);let w=W=>{let ie=new Fe;ie.position.set(W*.34,.74,.04);let de=new A(new fe(.085,.075,.78,7),r);de.position.y=-.38,de.castShadow=!0;let we=new A(new lt(.085,7,7),s);return we.position.y=-.78,ie.add(de,we),ie.rotation.x=-1.16,ie.rotation.z=W*.04,ie},I=w(-1),F=w(1);U.add(I,F);let Y=new A(new lt(.28,9,9),s);Y.position.set(0,1.08,.02),Y.castShadow=!0;let me=new A(new lt(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return me.position.set(0,1.12,.02),U.add(Y,me),V.add(U),e.add(V),e.userData={isCyclist:!0,wheels:S,legL:O,legR:q,armL:I,armR:F},e}let c=new Fe;e.add(c);let h=E=>{let _=new Fe;_.position.set(E,.76,0);let S=new A(new fe(.12,.1,.74,7),o);S.position.y=-.37,S.castShadow=!0;let b=new A(new ee(.18,.11,.28),a);return b.position.set(0,-.72,.05),_.add(S,b),_},d=h(-.15),u=h(.15),f=new A(new fe(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=E=>{let _=new Fe;_.position.set(E,1.5,0);let S=new A(new fe(.088,.078,.64,7),r);S.position.y=-.31,S.castShadow=!0;let b=new A(new lt(.08,7,7),s);return b.position.y=-.65,_.add(S,b),_},y=g(-.37),m=g(.37),p=new A(new lt(.3,9,9),s);p.position.y=1.88,p.castShadow=!0;let M=new A(new lt(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return M.position.y=1.92,c.add(d,u,f,y,m,p,M),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:m},e}function cp(i="red",e=!1){let t=new Fe,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new G({color:15847336}),o=new G({color:n}),a=new G({color:s}),l=new G({color:16052712}),c=E=>{let _=new Fe;_.position.set(E,.62,0);let S=new A(new fe(.115,.105,.28,7),a);S.position.y=-.14;let b=new A(new fe(.088,.078,.3,7),r);b.position.y=-.42,b.castShadow=!0;let x=new A(new ee(.17,.1,.27),l);return x.position.set(0,-.58,.05),_.add(S,b,x),_},h=c(-.14),d=c(.14),u=new A(new fe(.27,.32,.78,8),o);u.position.y=1,u.castShadow=!0;let f=E=>{let _=new Fe;_.position.set(E,1.3,0);let S=new A(new fe(.085,.08,.22,6),o);S.position.y=-.1;let b=new A(new fe(.07,.062,.36,6),r);b.position.y=-.36,b.castShadow=!0;let x=new A(new lt(.068,6,6),r);return x.position.y=-.56,_.add(S,b,x),_},g=f(-.34),y=f(.34),m=new A(new mn(.18,.32,4),new G({color:14822436}));m.rotation.x=Math.PI,m.position.set(0,1.32,.22);let p=new A(new lt(.29,8,8),r);p.position.y=1.66,p.castShadow=!0;let M=new A(new lt(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new G({color:2301982}));return M.position.y=1.71,t.add(h,d,u,g,y,m,p,M),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function hp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Tt(i);t.colorSpace=pt;let n=new A(new lt(.42,12,12),new G({map:t}));return n.castShadow=!0,n}function up(i=14240568,e=2765885,t=1.05){let n=new Fe,s=new G({color:e}),r=new G({color:15847336}),o=new G({color:i}),a=new G({color:16052712}),l=p=>{let M=new Fe;M.position.set(p,.64,0);let E=new A(new fe(.115,.105,.28,7),s);E.position.y=-.14;let _=new A(new fe(.088,.08,.32,7),r);_.position.y=-.44,_.castShadow=!0;let S=new A(new ee(.17,.1,.28),a);return S.position.set(0,-.6,.05),M.add(E,_,S),M},c=l(-.14),h=l(.14),d=new A(new fe(.28,.33,.84,8),o);d.position.y=1.04,d.castShadow=!0;let u=p=>{let M=new Fe;M.position.set(p*.35,1.36,.04);let E=new A(new fe(.085,.08,.2,6),o);E.position.y=-.09;let _=new A(new fe(.072,.065,.4,6),r);_.position.y=-.36,_.castShadow=!0;let S=new A(new lt(.072,6,6),r);return S.position.y=-.58,M.add(E,_,S),M.rotation.z=-p*.2,M},f=u(-1),g=u(1),y=new A(new lt(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let m=new A(new lt(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new G({color:2236189}));return m.position.y=1.74,n.add(c,h,d,f,g,y,m),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function dp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Tt(i);t.colorSpace=pt;let n=new A(new lt(.36,10,10),new G({map:t}));return n.castShadow=!0,n}function fp(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Fe,s=new Fe;n.add(s);let r=[],o=[],a=be=>{let J=document.createElement("canvas");J.width=512,J.height=192;let $=J.getContext("2d"),ge=document.createElement("canvas");ge.width=512,ge.height=192;let oe=ge.getContext("2d");oe.fillStyle="#000000",oe.fillRect(0,0,512,192),$.fillStyle=t.upper,$.fillRect(0,0,512,98),$.fillStyle=t.lower,$.fillRect(0,98,512,68),$.fillStyle=t.skirt,$.fillRect(0,166,512,26),$.fillStyle=t.stripe,$.fillRect(0,106,512,6),$.fillStyle="rgba(255,255,255,0.45)",$.fillRect(0,115,512,2),$.fillStyle="#faf3e2",$.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',$.textAlign="center",$.textBaseline="middle",$.fillText(t.sideText,512*.5,140);let Ne=7,Ae=20,Ye=10,Ve=(512-Ae*2-Ye*(Ne-1))/Ne;for(let st=0;st<Ne;st++){let ze=Ae+st*(Ve+Ye);if(be&&(st===0||st===4)){$.fillStyle=t.upper,$.fillRect(ze,18,Ve,152),$.fillStyle=t.lower,$.fillRect(ze,98,Ve,72),$.strokeStyle="#474c52",$.lineWidth=3,$.strokeRect(ze+1,19,Ve-2,150),$.beginPath(),$.moveTo(ze+Ve*.5,19),$.lineTo(ze+Ve*.5,169),$.stroke();for(let ye=0;ye<2;ye++){let Et=ze+5+ye*(Ve*.5-2),We=Ve*.5-8;$.fillStyle="#334857",$.fillRect(Et,26,We,66),$.fillStyle="rgba(210,235,248,0.22)",$.fillRect(Et+2,28,We-4,22),oe.fillStyle="#ffd984",oe.fillRect(Et+1,27,We-2,64)}}else $.fillStyle="#cfd4d8",$.fillRect(ze-2,22,Ve+4,68),$.fillStyle="#2d4150",$.fillRect(ze+2,26,Ve-4,60),$.fillStyle="rgba(218, 238, 250, 0.24)",$.fillRect(ze+3,27,Ve-6,17),$.fillStyle="#aeb6bc",$.fillRect(ze+1,45,Ve-2,3),$.fillRect(ze+Ve*.5-1,47,2,39),oe.fillStyle="#ffd67a",oe.fillRect(ze+3,27,Ve-6,58)}[118,394].forEach(st=>{$.fillStyle="#232629",$.beginPath(),$.arc(st,192,34,Math.PI,0),$.fill()});let Xe=new Tt(J);Xe.colorSpace=pt;let X=new Tt(ge);return X.colorSpace=pt,{map:Xe,emap:X}},l=()=>{let be=document.createElement("canvas");be.width=256,be.height=48;let xe=be.getContext("2d");xe.fillStyle="#fffaf0",xe.fillRect(0,0,256,48),xe.strokeStyle="#3d4248",xe.lineWidth=5,xe.strokeRect(2,2,252,44),xe.fillStyle=t.signTextColor,xe.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',xe.textAlign="center",xe.textBaseline="middle",xe.fillText(t.routeText,128,25);let ne=new Tt(be);return ne.colorSpace=pt,ne},c=a(!0),h=a(!1),d=new G({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new G({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new G({color:t.upperHex}),g=new G({color:t.lowerHex}),y=new G({color:t.skirtHex}),m=new G({color:14015198}),p=new G({color:3225148}),M=new G({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(M);let E=11.2,_=2.95,S=2.72,b=.65,x=[u,d,f,p,f,f],v=new A(new ee(_,S,E),x);v.position.y=b+S/2,v.castShadow=!0,v.receiveShadow=!0,Ke(v,2762274,.25),s.add(v);let P=new A(new ee(_+.04,1.25,.14),g);P.position.set(0,b+.72,E/2+.02);let R=new A(new ee(_+.05,.34,.16),y);R.position.set(0,b+.17,E/2+.03);let D=new A(new ee(_+.06,.1,.16),f);D.position.set(0,b+1.22,E/2+.03);let B=P.clone();B.position.z=-E/2-.02;let V=R.clone();V.position.z=-E/2-.03;let L=D.clone();L.position.z=-E/2-.03,s.add(P,R,D,B,V,L);let O=new A(new ee(_-.22,.24,E-.24),f);O.position.y=b+S+.12,O.castShadow=!0,Ke(O,3880496,.2),s.add(O),[-3.2,0,3.1].forEach(be=>{let xe=new A(new ee(1.15,.14,.95),f);xe.position.set(0,b+S+.3,be),xe.rotation.x=-.08,Ke(xe,4933184,.22),s.add(xe)}),[-.64,.64].forEach(be=>{let xe=new A(new ee(1.16,.92,.08),M);xe.position.set(be,b+1.88,E/2+.04),s.add(xe);let ne=new A(new ee(.05,.45,.04),p);ne.position.set(be-.18,b+1.62,E/2+.1),ne.rotation.z=-.45,s.add(ne)});let q=new A(new ee(.12,.96,.1),f);q.position.set(0,b+1.88,E/2+.05),s.add(q);let U=new G({map:l(),emissive:16770216,emissiveIntensity:0});r.push(U);let H=new A(new ee(1.9,.34,.12),p);H.position.set(0,b+2.52,E/2+.04);let w=new A(new Pt(1.82,.28),U);w.position.set(0,b+2.52,E/2+.11),s.add(H,w);let I=new A(new ee(1.2,.44,.08),p);I.position.set(0,b+.68,E/2+.08);let F=new A(new ee(.28,.28,.06),m);F.rotation.z=Math.PI/4,F.position.set(0,b+1.05,E/2+.1),s.add(I,F);let Y=new G({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(Y);let me=new G({color:15109416}),W=new Ot({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:$t});[-1.02,1.02].forEach(be=>{let xe=new A(new fe(.22,.22,.1,14),m);xe.rotation.x=Math.PI/2,xe.position.set(be,b+.68,E/2+.08);let ne=new A(new fe(.17,.17,.12,14),Y);ne.rotation.x=Math.PI/2,ne.position.set(be,b+.68,E/2+.09);let J=new A(new ee(.22,.12,.08),me);J.position.set(be*1.18,b+.94,E/2+.08),s.add(xe,ne,J);let $=new A(new mn(1.75,7.2,12,1,!0),W);$.rotation.x=-Math.PI/2-.08,$.position.set(be,b+.42,E/2+3.7),$.visible=!1,o.push($),s.add($)}),[-1,1].forEach(be=>{let xe=new A(new ee(.46,.05,.05),p);xe.position.set(be*(_/2+.2),b+2.1,E/2+.12);let ne=new A(new ee(.12,.44,.22),p);ne.position.set(be*(_/2+.42),b+1.92,E/2+.18),s.add(xe,ne)}),[-.85,0,.85].forEach(be=>{let xe=new A(new ee(.74,.78,.08),M);xe.position.set(be,b+1.88,-E/2-.04),s.add(xe)});let ie=new G({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(ie),[-1.08,1.08].forEach(be=>{let xe=new A(new ee(.32,.2,.1),ie);xe.position.set(be,b+.74,-E/2-.08),s.add(xe)});let de=new A(new ee(_+.18,.26,.26),m);de.position.set(0,b+.12,E/2+.16);let we=de.clone();we.position.z=-E/2-.16,s.add(de,we);let j=new G({color:2237736}),pe=new G({color:14212310}),He=[];return[[-_/2+.06,.62,3.35],[_/2-.06,.62,3.35],[-_/2+.06,.62,-3.25],[_/2-.06,.62,-3.25]].forEach(([be,xe,ne])=>{let J=new Fe;J.position.set(be,xe,ne);let $=new A(new fe(.62,.62,.36,16),j);$.rotation.z=Math.PI/2,$.castShadow=!0;let ge=new A(new fe(.34,.34,.4,12),pe);ge.rotation.z=Math.PI/2;let oe=new A(new ee(.42,.48,.1),p);J.add($,ge,oe),n.add(J),He.push(J)}),n.userData.bodyGroup=s,n.userData.wheels=He,n.userData.litMaterials=r,n.userData.headlightCones=o,n}function Vt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:o=1}=i,a=new Fe,l=new Fe;a.add(l);let c=new G({color:16044715}),h=new G({color:e}),d=new G({color:t}),u=new G({color:2301725}),f=new G({color:16052712}),g=v=>{let P=new Fe;P.position.set(v,.56,0);let R=new A(new fe(.1,.085,.5,7),d);R.position.y=-.25,R.castShadow=!0;let D=new A(new ee(.18,.11,.28),f);return D.position.set(0,-.5,.05),P.add(R,D),P},y=g(-.13),m=g(.13);l.add(y,m);let p=new A(new fe(.24,.27,.64,8),h);if(p.position.y=.88,p.castShadow=!0,l.add(p),n){let v=new A(new mn(.36,.34,10),d);v.position.y=.62,v.castShadow=!0,l.add(v)}let M=v=>{let P=new Fe;P.position.set(v,1.12,0);let R=new A(new fe(.08,.075,.22,6),h);R.position.y=-.1;let D=new A(new fe(.068,.062,.34,6),c);return D.position.y=-.34,D.castShadow=!0,P.add(R,D),P},E=M(-.3),_=M(.3);l.add(E,_);let S=new Fe;S.position.set(0,1.44,0);let b=new A(new lt(.28,10,10),c);b.castShadow=!0;let x=new A(new lt(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(x.position.y=.04,S.add(b,x),n){let v=new G({color:15087922});[-1,1].forEach(P=>{let R=new A(new lt(.065,6,6),v);R.position.set(P*.28,.08,-.04);let D=new A(new lt(.11,7,7),u);D.position.set(P*.36,.02,-.06),D.scale.set(.85,1.25,.85),S.add(R,D)})}else if(s){let v=new G({color:r}),P=new A(new fe(.26,.29,.14,10),v);P.position.y=.22;let R=new A(new ee(.34,.04,.22),v);R.position.set(0,.17,.24),S.add(P,R)}return l.add(S),a.userData={root:l,legL:y,legR:m,armL:E,armR:_,headGroup:S},a.scale.setScalar(o*1.12),a}function pp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Fe,o=new Fe;r.add(o);let a=new G({color:15847336}),l=new G({color:e}),c=new G({color:t}),h=new G({color:2367518}),d=S=>{let b=new Fe;b.position.set(S,.78,0);let x=new A(new fe(.13,.11,.78,7),c);return x.position.y=-.39,x.castShadow=!0,b.add(x),b},u=d(-.15),f=d(.15);o.add(u,f);let g=new A(new fe(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,o.add(g);let y=S=>{let b=new Fe;b.position.set(S,1.56,0);let x=new A(new fe(.095,.085,.72,6),l);x.position.y=-.34,x.castShadow=!0;let v=new A(new lt(.085,6,6),a);return v.position.y=-.72,b.add(x,v),b},m=y(-.4),p=y(.4);o.add(m,p);let M=new Fe;M.position.set(0,1.94,0);let E=new A(new lt(.31,10,10),a);E.castShadow=!0;let _=new A(new lt(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(_.position.y=.04,M.add(E,_),n){let S=new A(new lt(.13,7,7),h);S.position.set(0,-.02,-.32),M.add(S)}return o.add(M),r.userData={root:o,legL:u,legR:f,armL:m,armR:p,headGroup:M},r.scale.setScalar(s*1.1),r}function mp(i="bench"){let e=new Fe,t=new G({color:15716522}),n=i==="bench"?4744314:8080472,s=new G({color:n}),r=new G({color:15525592}),o=new G({color:2896957}),a=new G({color:14212320}),l=new G({color:10910290}),c=new G({color:16184298}),h=new G({color:i==="bench"?15660023:16049103}),d=new G({color:14467194}),u=new Fe;if(u.position.set(0,0,.92),i==="cart"){let F=new G({color:2500909});[-.56,.56].forEach(me=>{let W=new A(new Tn(.32,.055,6,14),F);W.rotation.y=Math.PI/2,W.position.set(me,.34,0),W.castShadow=!0,u.add(W)});let Y=new A(new fe(.04,.04,.48,6),l);Y.position.set(0,.24,-.45),u.add(Y),[-.36,.36].forEach(me=>{let W=new A(new fe(.035,.035,.72,6),l);W.rotation.x=Math.PI/2-.28,W.position.set(me,.78,-.62),u.add(W)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([F,Y])=>{let me=new A(new ee(.08,.52,.08),l);me.position.set(F,.26,Y),me.castShadow=!0,u.add(me)});let f=.68,g=.52+f/2,y=new A(new ee(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,Ke(y),u.add(y);let m=ds("冰  棍","#f7f4eb","#c82b22"),p=new Ot({map:m,side:$t}),M=new A(new Pt(.86,.42),p);M.position.set(0,g,.39);let E=new A(new Pt(.66,.4),p);E.position.set(-.52,g,0),E.rotation.y=-Math.PI/2;let _=E.clone();_.position.x=.52,_.rotation.y=Math.PI/2,u.add(M,E,_);let S=new A(new ee(1.08,.14,.82),h);S.position.set(0,g+f/2+.06,0),S.castShadow=!0,Ke(S),u.add(S),e.add(u);let b=new Fe,x=i==="bench";if(x){let F=new A(new ee(.68,.08,.42),l);F.position.set(0,.52,-.15);let Y=new A(new ee(.08,.52,.36),l);Y.position.set(-.24,.26,-.15);let me=Y.clone();me.position.x=.24,e.add(F,Y,me),b.position.set(0,-.24,-.15)}else b.position.set(0,0,-.18);[-.14,.14].forEach(F=>{let Y=new A(new fe(.11,.095,.68,7),o);Y.position.set(F,x?.54:.34,x?.18:0),x&&(Y.rotation.x=-.65),b.add(Y)});let v=new A(new fe(.28,.34,.82,8),s);v.position.y=1.06,v.castShadow=!0;let P=new A(new ee(.46,.62,.08),r);P.position.set(0,.96,.3),b.add(v,P);let R=new Fe;R.position.set(-.36,1.38,0);let D=new A(new fe(.085,.075,.62,6),s);D.position.y=-.3,R.add(D),R.rotation.x=-.35;let B=new Fe;B.position.set(.36,1.38,0);let V=new A(new fe(.085,.075,.62,6),s);V.position.y=-.3,B.add(V);let L=new Fe;L.position.set(0,-.62,.08);let O=new A(new fe(.02,.025,.28,5),l);O.rotation.x=Math.PI/2,O.position.z=.12;let q=new A(new fe(.24,.24,.03,12),d);q.rotation.z=Math.PI/2,q.position.set(0,.04,.32),L.add(O,q),B.add(L),B.rotation.x=-.95,b.add(R,B);let U=new Fe;U.position.set(0,1.72,0);let H=new A(new lt(.29,10,10),t);H.castShadow=!0;let w=new A(new lt(.305,10,7,0,Math.PI*2,0,Math.PI*.58),a);w.position.y=.04;let I=new A(new lt(.13,8,8),a);return I.position.set(0,.02,-.3),U.add(H,w,I),b.add(U),e.add(b),e.userData={armR:B,fanGroup:L,headGroup:U},e.scale.setScalar(1.12),e}function gp(i=4545134){let e=new Fe,t=new G({color:3093819}),n=new G({color:1974564}),s=new G({color:8019008}),r=new G({color:2040358}),o=new G({color:3093562}),a=new G({color:3882820}),l=new G({color:15716522}),c=new G({color:i}),h=new G({color:2502200}),d=[],u=(L,O,q,U)=>{let H=new Fe;H.position.set(O,q,U);let w=new A(new Tn(L,.065,6,14),n);w.rotation.y=Math.PI/2,w.castShadow=!0;let I=new A(new ee(.08,L*1.8,.06),t),F=new A(new ee(.08,.06,L*1.8),t);H.add(w,I,F),e.add(H),d.push(H)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new A(new ee(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,Ke(f);let g=new A(new ee(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let m=new A(new ee(1.42,.44,.1),s);m.position.set(0,.92,1.6);let p=m.clone();p.position.z=-.3,e.add(f,g,y,m,p);let M=new A(new gn(.68,1),r);M.scale.set(1.05,.72,1.15),M.position.set(-.08,1.06,.92),M.castShadow=!0;let E=new A(new gn(.52,0),o);E.scale.set(1.1,.62,.95),E.position.set(.24,1.02,.36),E.castShadow=!0,e.add(M,E);for(let L=0;L<2;L++)for(let O=0;O<3;O++){let q=new A(new fe(.14,.14,.18,10),a);q.position.set(-.36+O*.32,.84+L*.19,-.05),q.castShadow=!0,e.add(q)}let _=new A(new fe(.03,.03,1.15,6),s);_.position.set(.42,1.48,.62),_.rotation.z=-.38,_.rotation.x=.22;let S=new A(new ee(.32,.04,.36),t);S.position.set(.22,1.06,.78),S.rotation.x=.3,e.add(_,S),[-.5,.5].forEach(L=>{let O=new A(new fe(.038,.038,.92,6),t);O.rotation.x=Math.PI/2-.36,O.position.set(L,.98,-.68),e.add(O)});let b=new Fe;b.position.set(0,0,-1.28);let x=L=>{let O=new Fe;O.position.set(L,.78,0);let q=new A(new fe(.12,.1,.78,7),h);return q.position.y=-.39,q.castShadow=!0,O.add(q),O},v=x(-.16),P=x(.16),R=new Fe;R.position.y=.78,R.rotation.x=.24;let D=new A(new fe(.3,.33,.86,8),c);D.position.y=.44,D.castShadow=!0,R.add(D),[-.36,.36].forEach(L=>{let O=new A(new fe(.085,.08,.72,6),c);O.position.set(L,.62,.32),O.rotation.x=-1.25,O.castShadow=!0,R.add(O)});let B=new A(new lt(.29,10,10),l);B.position.y=1.08,B.castShadow=!0;let V=new A(new fe(.28,.31,.14,10),new G({color:3884109}));return V.position.y=1.32,R.add(B,V),b.add(v,P,R),e.add(b),e.userData={wheels:d,legL:v,legR:P},e.scale.setScalar(1.12),e}function xp(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:o=!1,scale:a=1}=i,l=new Fe,c=new Fe;l.add(c);let h=new G({color:15781800}),d=new G({color:e}),u=new G({color:t}),f=new G({color:s?13817562:2301725}),g=x=>{let v=new Fe;v.position.set(x,.78,0);let P=new A(new fe(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,v.add(P),v},y=g(-.15),m=g(.15);c.add(y,m);let p=new A(new fe(.3,.34,.86,8),d);p.position.y=1.21,p.castShadow=!0,c.add(p);let M=x=>{let v=new Fe;v.position.set(x,1.54,0);let P=new A(new fe(.09,.08,.68,6),d);return P.position.y=-.33,P.castShadow=!0,v.add(P),v},E=M(-.38),_=M(.38);if(c.add(E,_),r){let x=new Fe;x.position.set(.06,-.72,.08);let v=new A(new fe(.22,.16,.28,8),new G({color:13209419})),P=new A(new gn(.17,0),new G({color:5672268}));P.position.y=.16,x.add(v,P),_.add(x)}if(o){let x=new A(new ee(.36,.42,.18),new G({color:6124114}));x.position.set(0,1.22,-.34),c.add(x)}let S=new A(new lt(.3,10,10),h);S.position.y=1.92,S.castShadow=!0;let b=new A(new lt(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(b.position.y=1.96,c.add(S,b),n){let x=new A(new lt(.12,7,7),f);x.position.set(0,1.9,-.3),c.add(x)}return l.userData={root:c,legL:y,legR:m,armL:E,armR:_},l.scale.setScalar(a*1.08),l}function yp(){let i=new Fe,e=new Fe;i.add(e);let t=new G({color:16044974}),n=new G({color:3055230}),s=new G({color:16447471}),r=new G({color:2767698}),o=new G({color:15920870}),a=new G({color:2235674}),l=new G({color:15911244}),c=new G({color:13191477}),h=new G({color:9394996}),d=new A(new qr(.68,.92,24),new Ot({color:15906891,transparent:!0,opacity:.42,side:$t,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.14,i.add(d);let u=V=>{let L=new Fe;L.position.set(V,.8,0);let O=new A(new fe(.125,.105,.72,8),r);O.position.y=-.36,O.castShadow=!0;let q=new A(new ee(.22,.14,.34),o);return q.position.set(0,-.73,.06),q.castShadow=!0,L.add(O,q),L},f=u(-.155),g=u(.155);e.add(f,g);let y=new A(new fe(.32,.36,.88,9),n);y.position.y=1.24,y.castShadow=!0;let m=new A(new fe(.22,.25,.12,8),s);m.position.y=1.7;let p=new A(new ee(.05,.78,.04),s);p.position.set(0,1.24,.34),e.add(y,m,p);let M=new A(new ee(.16,.34,.34),h);M.position.set(-.37,.96,-.02),M.castShadow=!0;let E=new A(new ee(.07,.96,.44),h);E.position.set(-.04,1.32,0),E.rotation.z=.56,e.add(M,E);let _=V=>{let L=new Fe;L.position.set(V,1.56,0);let O=new A(new fe(.095,.082,.6,7),n);O.position.y=-.3,O.castShadow=!0;let q=new A(new lt(.09,7,7),t);return q.position.y=-.63,L.add(O,q),L},S=_(-.4),b=_(.4);e.add(S,b);let x=new Fe;x.position.set(0,1.96,0);let v=new A(new lt(.31,12,12),t);v.castShadow=!0;let P=new A(new lt(.322,10,7,0,Math.PI*2,0,Math.PI*.52),a);P.position.y=.03;let R=new A(new fe(.52,.54,.06,14),l);R.position.y=.22,R.castShadow=!0;let D=new A(new fe(.28,.33,.24,12),l);D.position.y=.35,D.castShadow=!0;let B=new A(new fe(.335,.338,.07,12),c);return B.position.y=.27,x.add(v,P,R,D,B),e.add(x),i.userData={root:e,legL:f,legR:g,armL:S,armR:b,headGroup:x,ring:d},i.scale.setScalar(1.28),i}var AE,CE,PE,IE,LE,_p=Li(()=>{Eo();Xl();AE=new ss({color:3551274,transparent:!0,opacity:.34}),CE=new G({color:11955284}),PE=new G({color:13616822}),IE=new G({color:3826768}),LE=new G({color:14274750})});function HE(i,e=840){return new Promise((t,n)=>{let s=new FileReader;s.onload=r=>{let o=new Image;o.onload=()=>{let a=Math.min(1,e/o.width),l=Math.round(o.width*a),c=Math.round(o.height*a),h=document.createElement("canvas");h.width=l,h.height=c,h.getContext("2d").drawImage(o,0,0,l,c),t(h.toDataURL("image/jpeg",.84))},o.onerror=n,o.src=r.target.result},s.onerror=n,s.readAsDataURL(i)})}function Ep(i){let e=document.getElementById("editorPanel"),t=document.getElementById("presetGrid"),n=document.getElementById("editFormWrap"),s=document.getElementById("editEmptyTip"),r=document.getElementById("placeBanner"),o=document.getElementById("btnDemolishMode"),a=document.getElementById("btnUndoEdit"),l=null,c=null,h=!1,d=!1,u=[];function f(){let H=i.getData();H&&(u.push(JSON.stringify(H)),u.length>25&&u.shift(),g())}function g(){a&&(a.disabled=u.length===0,a.textContent=u.length?`↩️ 撤销(${u.length})`:"↩️ 撤销")}g(),a.addEventListener("click",()=>{if(!u.length){i.showToast("没有可撤销的操作");return}let H=JSON.parse(u.pop());g(),i.replaceData(H,!0),b(null),i.showToast("已撤销上一步操作")}),t.innerHTML="",DE.forEach(H=>{let w=document.createElement("button");w.className="preset-btn",w.textContent=`+ ${H.label}`,w.dataset.key=H.key,w.title=H.isProp?H.label:`${H.label}（${H.w}m × ${H.d}m）`,w.addEventListener("click",()=>{l&&l.key===H.key?y():(y(),m(H))}),t.appendChild(w)});function y(){l=null,c=null,h=!1,d=!1,t.querySelectorAll(".preset-btn").forEach(I=>I.classList.remove("active"));let H=document.getElementById("btnMoveBuilding");H&&H.classList.remove("active");let w=document.getElementById("btnClonePlace");w&&w.classList.remove("active"),o&&o.classList.remove("active"),_()}function m(H){l=H,t.querySelectorAll(".preset-btn").forEach(w=>{w.classList.toggle("active",H&&w.dataset.key===H.key)}),_()}function p(H){h=H;let w=document.getElementById("btnMoveBuilding");w&&w.classList.toggle("active",h),_()}function M(H){c=H?JSON.parse(JSON.stringify(H)):null;let w=document.getElementById("btnClonePlace");w&&w.classList.toggle("active",!!c),_()}function E(H){d=H,o&&o.classList.toggle("active",d),_()}function _(){if(d)r.style.display="flex",r.innerHTML='<span>🔨 <strong>快速拆除模式</strong>：直接点击任意建筑、树木或设施即可拆除（支持撤销）</span><button id="cancelActionBtn">退出拆除</button>',document.getElementById("cancelActionBtn").onclick=()=>y();else if(c)r.style.display="flex",r.innerHTML=`<span>📋 <strong>连续复制模式</strong>：点击卫星图连续摆放同款「${c.name}」（${c.w}×${c.d}m）</span><button id="cancelActionBtn">完成</button>`,document.getElementById("cancelActionBtn").onclick=()=>y();else if(l){r.style.display="flex";let H=l.isProp?"":`（${l.w}×${l.d}m）`;r.innerHTML=`<span>📍 请点击卫星图连续放置：<strong>${l.label}${H}</strong></span><button id="cancelActionBtn">完成</button>`,document.getElementById("cancelActionBtn").onclick=()=>y()}else h?(r.style.display="flex",r.innerHTML='<span>🧭 请点击卫星图上的新位置移动当前建筑</span><button id="cancelActionBtn">取消</button>',document.getElementById("cancelActionBtn").onclick=()=>y()):r.style.display="none"}o.addEventListener("click",()=>{let H=!d;y(),E(H)});let S=!1;function b(H){if(S=!1,!H){s.style.display="block",n.style.display="none";return}s.style.display="none",n.style.display="block";let w=H.memory||{year:"老厂记忆",title:H.name,story:"",photo:"",photoCaption:"",showBillboard:!1};document.getElementById("edName").value=H.name||"",document.getElementById("edZone").value=H.zone||"",document.getElementById("edType").value=H.type||"apt_grey",document.getElementById("edW").value=H.w,document.getElementById("edD").value=H.d,document.getElementById("edFloors").value=H.floors||1,document.getElementById("edHeight").value=+(H.height||10).toFixed(1),document.getElementById("edRot").value=Math.round((H.rot||0)*180/Math.PI),document.getElementById("edWallColor").value=H.wallColor||"#e2d5bf",document.getElementById("edRoofColor").value=H.roofColor||"#7d8c8e",document.getElementById("edSignText").value=H.signText||"",document.getElementById("edMemYear").value=w.year||"老厂记忆",document.getElementById("edMemTitle").value=w.title||"",document.getElementById("edMemStory").value=w.story||"",document.getElementById("edMemBillboard").checked=!!w.showBillboard;let I=document.getElementById("edPhotoPreview");I.src=w.photo||Wl(w.title||H.name,w.year||"老厂记忆")}function x(H=!1){var de,we;let w=i.getSelectedBuilding();if(!w)return;H||f(),w.name=document.getElementById("edName").value.trim()||"未命名建筑",w.zone=document.getElementById("edZone").value.trim()||"大院",w.type=document.getElementById("edType").value,w.w=Math.max(4,parseFloat(document.getElementById("edW").value)||w.w),w.d=Math.max(3,parseFloat(document.getElementById("edD").value)||w.d),w.floors=Math.max(1,parseInt(document.getElementById("edFloors").value,10)||1),w.height=Math.max(2.5,parseFloat(document.getElementById("edHeight").value)||w.floors*3.2),w.rot=(parseFloat(document.getElementById("edRot").value)||0)*Math.PI/180,w.wallColor=document.getElementById("edWallColor").value,w.roofColor=document.getElementById("edRoofColor").value,w.signText=document.getElementById("edSignText").value.trim();let I=document.getElementById("edMemTitle").value.trim(),F=document.getElementById("edMemStory").value.trim(),Y=document.getElementById("edMemYear").value.trim()||"老厂记忆",me=document.getElementById("edMemBillboard").checked,W=w.memory?w.memory.photo:"",ie=w.memory&&Array.isArray(w.memory.photos)?w.memory.photos:null;!S&&I&&I!==w.name&&I.length<=18&&(w.name=I,document.getElementById("edName").value=I),w.pinLabel&&(w.pinLabel=w.name),I||F||W||ie&&ie.length||me?w.memory={year:Y,title:I||w.name,story:F,photo:W||"",photoCaption:W?((de=w.memory)==null?void 0:de.photoCaption)||"老照片档案":"可在编辑模式上传老照片",photos:ie||(W?[{src:W,caption:((we=w.memory)==null?void 0:we.photoCaption)||"老照片档案"}]:[]),showBillboard:me}:w.memory=null,H||(w.userEdited=!0,w.customLabel=I&&I.length<=16?I:w.name),i.saveLocal(),i.rebuildScene(w.id),H||(i.isAdminLoggedIn&&i.isAdminLoggedIn()&&i.syncCloud?i.syncCloud(!1):i.showToast("已本地保存！在上方输入管理员口令登录即可同步到全院线上"))}document.getElementById("btnApplyEdit").addEventListener("click",()=>x(!1));let v=null,P=!0,R=(H=!1)=>{if(i.getSelectedBuilding()){if(H){let I=Math.max(1,parseInt(document.getElementById("edFloors").value,10)||1),F=I===1?3.5:+(I*3.1+1).toFixed(1);document.getElementById("edHeight").value=F}P&&(f(),P=!1),clearTimeout(v),v=setTimeout(()=>{x(!0)},90)}};["edW","edD","edHeight","edRot","edWallColor","edRoofColor","edSignText","edName","edMemTitle"].forEach(H=>{let w=document.getElementById(H);w&&(w.addEventListener("focus",()=>{P=!0}),w.addEventListener("input",()=>{H==="edName"&&(S=!0),R(!1)}))});let B=document.getElementById("edFloors");B.addEventListener("focus",()=>{P=!0}),B.addEventListener("input",()=>R(!0)),document.getElementById("edType").addEventListener("change",()=>{P=!0,R(!1)}),document.getElementById("edMemBillboard").addEventListener("change",()=>{P=!0,R(!1)}),document.getElementById("btnMoveBuilding").addEventListener("click",()=>{if(!i.getSelectedBuilding())return;let H=!h;y(),p(H)}),document.getElementById("btnClonePlace").addEventListener("click",()=>{let H=i.getSelectedBuilding();if(!H)return;let w=!c;y(),w&&M(H)});function L(H){let w=i.getSelectedBuilding();if(!w)return;f();let I=i.getData(),F=I.meta.worldSize||566,Y=w.type==="bungalow"?5.2:10,me=H==="east"?(w.w+6)/F:0,W=H==="south"?(w.d+Y)/F:0,ie=JSON.parse(JSON.stringify(w));ie.id=`b_copy_${Date.now()}_${Math.floor(Math.random()*1e3)}`,ie.u=+(w.u+me).toFixed(4),ie.v=+(w.v+W).toFixed(4),ie.memory=null,I.buildings.push(ie),i.saveLocal(),i.rebuildScene(ie.id),b(ie),i.showToast(`已按相同尺寸（${ie.w}×${ie.d}m）${H==="south"?"往南顺延复制一排":"往东并排复制一栋"}`)}document.getElementById("btnCloneSouth").addEventListener("click",()=>L("south")),document.getElementById("btnCloneEast").addEventListener("click",()=>L("east"));let O=(H,w)=>{let I=i.getSelectedBuilding();I&&(f(),I.u=+(I.u+H).toFixed(4),I.v=+(I.v+w).toFixed(4),i.saveLocal(),i.rebuildScene(I.id))};document.getElementById("nudgeN").onclick=()=>O(0,-.003),document.getElementById("nudgeS").onclick=()=>O(0,.003),document.getElementById("nudgeW").onclick=()=>O(-.003,0),document.getElementById("nudgeE").onclick=()=>O(.003,0);function q(H){var F;let w=i.getData(),I=w.buildings.find(Y=>Y.id===H);I&&(f(),w.buildings=w.buildings.filter(Y=>Y.id!==H),((F=i.getSelectedBuilding())==null?void 0:F.id)===H&&(i.clearSelection(),b(null)),i.saveLocal(),i.rebuildScene(),i.showToast(`已拆除「${I.name}」（可点右上角撤销）`))}function U(H){let w=i.getData(),I=w.props.find(F=>F.id===H);I&&(f(),w.props=w.props.filter(F=>F.id!==H),i.saveLocal(),i.rebuildScene(),i.showToast(`已移除「${I.name||I.type}」（可点右上角撤销）`))}return document.getElementById("btnDeleteBuilding").addEventListener("click",()=>{let H=i.getSelectedBuilding();H&&q(H.id)}),window.addEventListener("keydown",H=>{if(H.key!=="Delete"||document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let w=i.getSelectedBuilding();w&&e.classList.contains("open")&&q(w.id)}),document.getElementById("edPhotoInput").addEventListener("change",async H=>{let w=H.target.files[0],I=i.getSelectedBuilding();if(!(!w||!I)){try{f();let F=await HE(w,840);I.memory?(I.memory.photo=F,I.memory.photoCaption=w.name,Array.isArray(I.memory.photos)||(I.memory.photos=[]),I.memory.photos.unshift({src:F,caption:w.name}),I.memory.showBillboard=!0):I.memory={year:document.getElementById("edMemYear").value||"老厂记忆",title:document.getElementById("edMemTitle").value||I.name,story:document.getElementById("edMemStory").value||"",photo:F,photoCaption:w.name,photos:[{src:F,caption:w.name}],showBillboard:!0},document.getElementById("edMemBillboard").checked=!0,document.getElementById("edPhotoPreview").src=F,i.saveLocal(),i.rebuildScene(I.id),i.showToast("老照片已绑定，并在街角立起实景画框！")}catch{i.showToast("照片读取失败，请重试")}H.target.value=""}}),document.getElementById("btnClearPhoto").addEventListener("click",()=>{let H=i.getSelectedBuilding();!H||!H.memory||(f(),H.memory.photo="",H.memory.photos=[],document.getElementById("edPhotoPreview").src=Wl(H.memory.title||H.name,H.memory.year||"老厂记忆"),i.saveLocal(),i.rebuildScene(H.id),i.showToast("已恢复默认复古占位图"))}),document.getElementById("btnExportJson").addEventListener("click",()=>{let H=i.getData(),w=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),I=document.createElement("a");I.href=URL.createObjectURL(w),I.download=`呼和浩特机床附件厂_记忆大院_${new Date().toISOString().slice(0,10)}.json`,I.click(),URL.revokeObjectURL(I.href),i.showToast("已导出完整社区与老照片存档 JSON")}),document.getElementById("importJsonInput").addEventListener("change",H=>{let w=H.target.files[0];if(!w)return;let I=new FileReader;I.onload=F=>{try{let Y=JSON.parse(F.target.result);if(!Y.buildings||!Array.isArray(Y.buildings))throw new Error("格式不正确");f(),i.replaceData(Y),i.showToast(`已导入存档（共 ${Y.buildings.length} 栋建筑）`)}catch{i.showToast("JSON 文件格式错误")}},I.readAsText(w,"utf-8"),H.target.value=""}),document.getElementById("btnResetDefault").addEventListener("click",()=>{confirm("确定恢复到默认初始数据吗？（未导出的本地修改将被清空）")&&(u.length=0,g(),i.resetDefault())}),{show(H){e.classList.toggle("open",H),H&&i.refreshCloudUI&&i.refreshCloudUI(),H||y()},isDemolishMode:()=>d,renderSelectedBuilding:b,handleObjectDemolish(H,w){return d?H==="building"?(q(w),!0):H==="prop"?(U(w),!0):!1:!1},handleGroundClick(H,w){if(c){f();let I=i.getData(),F=JSON.parse(JSON.stringify(c));return F.id=`b_clone_${Date.now()}_${Math.floor(Math.random()*1e3)}`,F.u=+H.toFixed(4),F.v=+w.toFixed(4),F.memory=null,I.buildings.push(F),i.saveLocal(),i.rebuildScene(F.id),b(F),i.showToast(`已复制放置「${F.name}」（${F.w}×${F.d}m），可继续点击放置`),!0}if(l){f();let I=i.getData();if(l.isProp){let F={id:`p_custom_${Date.now()}`,type:l.propType,variant:l.variant||"normal",name:l.label,u:+H.toFixed(4),v:+w.toFixed(4),scale:l.scale||1};I.props.push(F),i.saveLocal(),i.rebuildScene(),i.showToast(`已在卫星图放置「${l.label}」，可继续点击摆放`)}else{let F=`b_custom_${Date.now()}`,Y={id:F,name:l.label,zone:w<.47?"职工生活区":"生产厂区",type:l.buildType||l.key,u:+H.toFixed(4),v:+w.toFixed(4),w:l.w,d:l.d,floors:l.floors,height:l.height,rot:0,wallColor:l.wallColor,roofColor:l.roofColor,signText:l.signText,memory:null};I.buildings.push(Y),i.saveLocal(),i.rebuildScene(F),b(Y),i.showToast(`已放置「${Y.name}」（${Y.w}×${Y.d}m），可继续点击放置或点完成`)}return!0}if(h){let I=i.getSelectedBuilding();if(I)return f(),I.u=+H.toFixed(4),I.v=+w.toFixed(4),i.saveLocal(),i.rebuildScene(I.id),y(),i.showToast(`已将「${I.name}」移动到新位置`),!0}return!1}}}var DE,Mp=Li(()=>{Xl();DE=[{key:"bungalow_long",buildType:"bungalow",label:"红砖平房·长",w:42.5,d:6.5,floors:1,height:3.5,wallColor:"#c9866b",roofColor:"#9c6e58",signText:""},{key:"bungalow_mid",buildType:"bungalow",label:"红砖平房·中",w:34.5,d:6.5,floors:1,height:3.5,wallColor:"#d49a7c",roofColor:"#8d6552",signText:""},{key:"bungalow_short",buildType:"bungalow",label:"红砖平房·短",w:20,d:6.5,floors:1,height:3.5,wallColor:"#c37f64",roofColor:"#946a55",signText:""},{key:"apt_red",buildType:"apt_red",label:"红顶宿舍楼",w:46,d:14,floors:5,height:16.4,wallColor:"#ddd2c1",roofColor:"#c94c38",signText:""},{key:"apt_grey",buildType:"apt_grey",label:"灰顶板楼",w:48,d:14,floors:5,height:16,wallColor:"#cec4b5",roofColor:"#7a8f8e",signText:""},{key:"auditorium",buildType:"auditorium",label:"红砖红顶礼堂",w:34,d:20,floors:2,height:9.2,wallColor:"#a6493b",roofColor:"#c54330",signText:"职工大礼堂"},{key:"public_hall",buildType:"public_hall",label:"小卖部/公建",w:22,d:12,floors:2,height:7.4,wallColor:"#e8dfc9",roofColor:"#8d9b99",signText:"大院小卖部"},{key:"sawtooth_factory",buildType:"sawtooth_factory",label:"锯齿大厂房",w:68,d:32,floors:2,height:11.5,wallColor:"#d7d1c5",roofColor:"#7c8b8e",signText:"新建车间"},{key:"tree",label:"大白杨树",isProp:!0,propType:"tree",variant:"poplar",scale:.94},{key:"coal_pile",label:"黑煤堆",isProp:!0,propType:"coal_pile",scale:1.2}]});function zn(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function vp(i){return zn(i).replace(/\r?\n/g,"<br>")}function bp({showToast:i}){let e=document.getElementById("btnOpenGuestbook"),t=document.getElementById("gbCountBadge"),n=document.getElementById("guestbookOverlay"),s=document.getElementById("closeGuestbookBtn"),r=document.getElementById("btnToggleAdminLogin"),o=document.getElementById("gbAdminBadgeWrap"),a=document.getElementById("btnAdminLogout"),l=document.getElementById("gbAdminLoginBar"),c=document.getElementById("gbAdminPwd"),h=document.getElementById("btnAdminLoginSubmit"),d=document.getElementById("btnAdminLoginCancel"),u=document.getElementById("gbAdminName"),f=document.getElementById("gbAdminEmailLink"),g=document.getElementById("btnMailtoAdmin"),y=document.getElementById("btnCopyAdminEmail"),m=document.getElementById("gbMailAutoStatus"),p=document.getElementById("btnTestSmtpEmail"),M=document.getElementById("gbForm"),E=document.getElementById("gbName"),_=document.getElementById("gbContact"),S=document.getElementById("gbContent"),b=document.getElementById("gbSubmitBtn"),x=document.getElementById("gbList"),v=document.getElementById("gbListCount"),P=sessionStorage.getItem(ql)||"",R=!1,D={name:"潘强",email:"qiang.pan@cadcamcae.cn"},B=null,V=[],L=null,O=!1;function q(j={}){let pe={...j};return P&&(pe.Authorization=`Bearer ${P}`),pe}function U(){r&&(r.style.display=R?"none":"inline-flex"),o&&(o.style.display=R?"inline-flex":"none"),R&&l&&(l.style.display="none"),u&&(u.textContent=D.name||"潘强");let j=`mailto:${encodeURIComponent(D.email)}?subject=${encodeURIComponent("【呼和浩特机床附件厂3D记忆大院】老街坊留言与资料提供")}`;f&&(f.textContent=D.email,f.href=j),g&&(g.href=j),m&&(R&&B?(m.style.display="inline-flex",m.classList.toggle("enabled",!!B.enabled),B.kvBound===!1?m.textContent="待绑定 Cloudflare KV":m.textContent=B.enabled?"自动提醒已开启":B.kvBound?"自动提醒待配 RESEND_API_KEY":"自动提醒待配置发件箱"):m.style.display="none"),p&&(p.style.display=R?"inline-flex":"none")}function H(){let j=V.length;t&&(t.textContent=j>99?"99+":String(j),t.style.display=j>0?"inline-flex":"none"),v&&(v.textContent=`共 ${j} 条留言`)}function w(){if(H(),!!x){if(V.length===0){x.innerHTML='<div class="gb-empty">还没有留言，欢迎第一位老街坊留下记忆与线索！</div>';return}x.innerHTML=V.map(j=>{let pe=R?`<span class="gb-contact-chip" title="仅管理员可见">📞 ${zn(j.contact||"未填")}</span>`:"",He=R?`<button type="button" class="gb-del-btn" data-del-id="${zn(j.id)}" title="管理员删除该留言">删除</button>`:"",Re="";j.adminReply?Re=`
            <div class="gb-reply-box">
              <div class="gb-reply-head">
                <span class="gb-reply-badge">🏛️ 管理员回复</span>
                <span class="gb-time">${zn(j.repliedAt||"")}</span>
              </div>
              <div class="gb-reply-body">${vp(j.adminReply)}</div>
            </div>
          `:R||(Re='<div class="gb-wait-tip">⏳ 已收悉，等待管理员核实回复（游客之间不可互相回复）</div>');let be="";return R&&(L===j.id?be=`
              <div class="gb-admin-reply-form">
                <textarea class="gb-reply-textarea" data-reply-input="${zn(j.id)}" rows="2" maxlength="800" placeholder="输入管理员官方回答…">${zn(j.adminReply||"")}</textarea>
                <div class="gb-admin-reply-btns">
                  <button type="button" class="gb-reply-save-btn" data-reply-save="${zn(j.id)}">✅ 发布官方回复</button>
                  <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
                </div>
              </div>
            `:be=`
              <div class="gb-admin-actions">
                <button type="button" class="gb-open-reply-btn" data-open-reply="${zn(j.id)}">
                  ${j.adminReply?"✏️ 修改管理员回复":"✍️ 管理员回复"}
                </button>
              </div>
            `),`
          <article class="gb-item" data-id="${zn(j.id)}">
            <div class="gb-item-head">
              <div class="gb-author-row">
                <span class="gb-author-avatar">${zn((j.name||"客").slice(0,1))}</span>
                <strong class="gb-author-name">${zn(j.name)}</strong>
                ${pe}
              </div>
              <div class="gb-item-meta">
                <span class="gb-time">${zn(j.createdAt||"")}</span>
                ${He}
              </div>
            </div>
            <div class="gb-item-content">${vp(j.content)}</div>
            ${Re}
            ${be}
          </article>
        `}).join("")}}async function I(j=!1){try{let pe=await fetch("/api/guestbook",{headers:q()}),He=await pe.json();if(!pe.ok||!He.ok)throw new Error(He.error||"加载失败");R=!!He.isAdmin,He.adminContact&&He.adminContact.email&&(D=He.adminContact),B=He.mailStatus||null,!R&&P&&(P="",sessionStorage.removeItem(ql)),V=Array.isArray(He.messages)?He.messages:[],U(),w()}catch(pe){!j&&i&&i(`留言板加载失败：${pe.message}`)}}async function F(j){if(j.preventDefault(),O)return;let pe=E.value.trim(),He=_.value.trim(),Re=S.value.trim();if(!pe){i("请先填写您的姓名或称呼"),E.focus();return}if(He.length<3){i("请填写有效的联系方式（手机号/微信号等，仅管理员可见）"),_.focus();return}if(Re.length<2){i("请至少输入 2 个字的留言内容"),S.focus();return}O=!0,b.disabled=!0,b.textContent="提交中…";try{let be=await fetch("/api/guestbook",{method:"POST",headers:q({"Content-Type":"application/json"}),body:JSON.stringify({name:pe,contact:He,content:Re})}),xe=await be.json();if(!be.ok||!xe.ok)throw new Error(xe.error||"提交失败");V.unshift(xe.message),E.value="",_.value="",S.value="",w(),i(xe.emailQueued?`留言提交成功！已自动邮件通知管理员 ${D.name}`:"留言提交成功！管理员核实后将为您回复（也可点上方直接发邮件）")}catch(be){i(`提交失败：${be.message}`)}finally{O=!1,b.disabled=!1,b.textContent="📮 提交留言"}}async function Y(){let j=c.value.trim();if(!j){i("请输入管理员口令"),c.focus();return}h.disabled=!0;try{let pe=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:j})}),He=await pe.json();if(!pe.ok||!He.ok)throw new Error(He.error||"口令错误");P=He.token,sessionStorage.setItem(ql,P),c.value="",await I(!0),i("管理员登录成功！现可查看联系方式并回复留言")}catch(pe){i(pe.message||"管理员验证失败"),c.select()}finally{h.disabled=!1}}async function me(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:q()})}catch{}P="",R=!1,L=null,sessionStorage.removeItem(ql),await I(!0),i("已退出管理员模式")}async function W(j,pe){let He=String(pe||"").trim();if(!He){i("请先输入管理员回复内容");return}try{let Re=await fetch(`/api/guestbook/${encodeURIComponent(j)}/reply`,{method:"POST",headers:q({"Content-Type":"application/json"}),body:JSON.stringify({reply:He})}),be=await Re.json();if(!Re.ok||!be.ok)throw new Error(be.error||"回复失败");let xe=V.findIndex(ne=>ne.id===j);xe>=0&&(V[xe]=be.message),L=null,w(),i("管理员回复已发布")}catch(Re){i(`回复失败：${Re.message}`)}}async function ie(j){if(window.confirm("确认删除这条留言吗？删除后无法恢复。"))try{let pe=await fetch(`/api/guestbook/${encodeURIComponent(j)}`,{method:"DELETE",headers:q()}),He=await pe.json();if(!pe.ok||!He.ok)throw new Error(He.error||"删除失败");V=V.filter(Re=>Re.id!==j),L===j&&(L=null),w(),i("已删除该条留言")}catch(pe){i(`删除失败：${pe.message}`)}}function de(){n&&(n.classList.add("open"),I(!1))}function we(){n&&(n.classList.remove("open"),L=null,l&&(l.style.display="none"))}return e&&(e.onclick=de),s&&(s.onclick=we),n&&n.addEventListener("click",j=>{j.target===n&&we()}),window.addEventListener("keydown",j=>{j.key==="Escape"&&n&&n.classList.contains("open")&&we()}),M&&M.addEventListener("submit",F),r&&l&&(r.onclick=()=>{let j=l.style.display==="flex";l.style.display=j?"none":"flex",!j&&c&&c.focus()}),d&&l&&(d.onclick=()=>{l.style.display="none"}),h&&(h.onclick=Y),c&&c.addEventListener("keydown",j=>{j.key==="Enter"&&(j.preventDefault(),Y())}),a&&(a.onclick=me),y&&(y.onclick=async()=>{let j=D.email||"qiang.pan@cadcamcae.cn";try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(j);else{let pe=document.createElement("input");pe.value=j,document.body.appendChild(pe),pe.select(),document.execCommand("copy"),document.body.removeChild(pe)}i(`已复制管理员邮箱：${j}`)}catch{i(`管理员邮箱：${j}`)}}),p&&(p.onclick=async()=>{p.disabled=!0,p.textContent="发送中…";try{let j=await fetch("/api/guestbook/admin/test-email",{method:"POST",headers:q()}),pe=await j.json();j.ok&&pe.ok?i(`✅ 测试邮件已成功发往 ${pe.to}！`):i(pe.error||"请先配置 smtp.local.json 发件箱授权码")}catch(j){i(`测试发信失败：${j.message}`)}finally{p.disabled=!1,p.textContent="📨 测试发信"}}),x&&x.addEventListener("click",j=>{let pe=j.target.closest("[data-open-reply]");if(pe&&R){L=pe.getAttribute("data-open-reply"),w();let xe=x.querySelector(`[data-reply-input="${CSS.escape(L)}"]`);xe&&xe.focus();return}if(j.target.closest("[data-reply-cancel]")){L=null,w();return}let Re=j.target.closest("[data-reply-save]");if(Re&&R){let xe=Re.getAttribute("data-reply-save"),ne=x.querySelector(`[data-reply-input="${CSS.escape(xe)}"]`);W(xe,ne?ne.value:"");return}let be=j.target.closest("[data-del-id]");if(be&&R){let xe=be.getAttribute("data-del-id");ie(xe)}}),I(!0),{open:de,close:we,reload:()=>I(!0)}}var ql,Sp=Li(()=>{ql="hhht_guestbook_admin_token"});function wp(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=NE[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function BE(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let o=0;o<2;o++){let a=r.getChannelData(o),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,a[c]=l*h*.65}}return r}function UE(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let m=Math.random()*2-1;a=.99886*a+m*.0555179,l=.99332*l+m*.0750759,c=.969*c+m*.153852,h=.8665*h+m*.3104856,d=.55*d+m*.5329522,u=-.7616*u-m*.016898,o[y]=(a+l+c+h+d+u+f+m*.5362)*.06,f=m*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let m=y/g;o[y]=o[y]*m+o[n-g+y]*(1-m)}}return s}function Tp({showToast:i}){let e=null,t=null,n=null,s=null,r=null,o=null,a=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,m=!0,p=!0,M=.58,E=.52,_="summer",S=null,b=0,x=0,v=0,P=0,R=document.getElementById("btnAudioToggle"),D=document.getElementById("audioFabLabel"),B=document.getElementById("audioPanel"),V=document.getElementById("closeAudioPanelBtn"),L=document.getElementById("btnAudioPlayPause"),O=document.getElementById("btnAudioPrev"),q=document.getElementById("btnAudioNext"),U=document.getElementById("audioTrackTitle"),H=document.getElementById("audioTrackSub"),w=document.getElementById("chkAudioMusic"),I=document.getElementById("chkAudioLeaves"),F=document.getElementById("rngAudioMusic"),Y=document.getElementById("rngAudioLeaves");function me(){if(e)return e;let J=window.AudioContext||window.webkitAudioContext;if(!J)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new J,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=BE(e,2.2,2.5);let $=e.createGain();return $.gain.value=.34,r.connect($),$.connect(t),n=e.createGain(),n.gain.value=m?M:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=p?E:0,s.connect(t),o=UE(e,7),e}function W(J,$,ge){if(!e||!J||ge<=.04)return;let oe=$,Ne=oe+ge,Ae=e.createGain(),Ye=Math.min(.11,ge*.24),Ve=Math.min(.18,ge*.28),Xe=.24;Ae.gain.setValueAtTime(1e-4,oe),Ae.gain.linearRampToValueAtTime(Xe,oe+Ye),Ae.gain.setValueAtTime(Xe*.88,Math.max(oe+Ye+.01,Ne-Ve)),Ae.gain.exponentialRampToValueAtTime(1e-4,Ne+.04);let X=e.createBiquadFilter();X.type="bandpass",X.frequency.setValueAtTime(Math.min(1850,Math.max(760,J*1.95)),oe),X.Q.value=1.35;let st=e.createBiquadFilter();st.type="lowpass",st.frequency.setValueAtTime(2200,oe),st.Q.value=.7,st.connect(Ae),X.connect(Ae),Ae.connect(n);let ze=e.createOscillator(),it=e.createOscillator(),ye=e.createOscillator();ze.type="sawtooth",it.type="sawtooth",ye.type="triangle",ze.frequency.setValueAtTime(J*.994,oe),ze.frequency.exponentialRampToValueAtTime(J,oe+.055),it.frequency.setValueAtTime(J*.994,oe),it.frequency.exponentialRampToValueAtTime(J,oe+.055),it.detune.setValueAtTime(7.8,oe),ye.frequency.setValueAtTime(J,oe);let Et=e.createGain();Et.gain.value=.34;let We=e.createGain();We.gain.value=.34;let Qe=e.createGain();if(Qe.gain.value=.56,ze.connect(Et),Et.connect(X),Et.connect(st),it.connect(We),We.connect(X),We.connect(st),ye.connect(Qe),Qe.connect(st),ge>.55){let N=e.createOscillator(),T=e.createGain();N.frequency.value=5.1,T.gain.setValueAtTime(0,oe),T.gain.linearRampToValueAtTime(3.2,oe+.32),N.connect(T),T.connect(ze.detune),T.connect(it.detune),N.start(oe),N.stop(Ne+.06)}if(o){let N=e.createBufferSource();N.buffer=o;let T=e.createBiquadFilter();T.type="bandpass",T.frequency.value=1450,T.Q.value=2;let K=e.createGain();K.gain.setValueAtTime(1e-4,oe),K.gain.linearRampToValueAtTime(.032,oe+.04),K.gain.exponentialRampToValueAtTime(1e-4,Math.min(Ne,oe+.18)),N.connect(T),T.connect(K),K.connect(n),N.start(oe,Math.random()*4,Math.min(.22,ge))}ze.start(oe),it.start(oe),ye.start(oe),ze.stop(Ne+.06),it.stop(Ne+.06),ye.stop(Ne+.06)}function ie(J,$,ge){if(!e||!J||!J.length)return;let oe=Math.min(.45,ge/Math.max(3,J.length+1));(J.length>=3?[J[0],J[1],J[2],J[1]]:J).forEach((Ae,Ye)=>{let Ve=wp(Ae);if(!Ve)return;let Xe=$+Ye*oe;if(Xe>=$+ge)return;let X=Math.min(ge-Ye*oe+.4,1.8),st=e.createOscillator();st.type="triangle",st.frequency.setValueAtTime(Ve,Xe);let ze=e.createBiquadFilter();ze.type="lowpass",ze.frequency.setValueAtTime(980,Xe),ze.frequency.exponentialRampToValueAtTime(340,Xe+X);let it=e.createGain();it.gain.setValueAtTime(1e-4,Xe),it.gain.linearRampToValueAtTime(Ye===0?.085:.058,Xe+.025),it.gain.exponentialRampToValueAtTime(1e-4,Xe+X),st.connect(ze),ze.connect(it),it.connect(n),st.start(Xe),st.stop(Xe+X+.05)})}function de(){if(!e||a)return;a=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let J=e.createBufferSource();J.buffer=o,J.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let $=e.createGain();$.gain.value=.72,J.connect(d),d.connect($),$.connect(h);let ge=e.createBufferSource();ge.buffer=o,ge.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let oe=e.createGain();oe.gain.value=.46,ge.connect(u),u.connect(oe),oe.connect(h);let Ne=e.createBufferSource();Ne.buffer=o,Ne.loop=!0;let Ae=e.createBiquadFilter();Ae.type="highpass",Ae.frequency.value=4400;let Ye=e.createGain();Ye.gain.value=.16,Ne.connect(Ae),Ae.connect(Ye),Ye.connect(h),J.start(0,.2),ge.start(0,2.4),Ne.start(0,4.1),l.push(J,ge,Ne);let Ve=()=>{if(!a||!e)return;let Xe=e.currentTime,X=.5+.24*Math.sin(Xe*.41)+.16*Math.sin(Xe*.19+1.4)+.1*Math.sin(Xe*.93+.7),st=Math.max(.16,Math.min(1,X)),ze=2650,it=760,ye=1;_==="autumn"?(ze=3100,it=880,ye=1.12):_==="winter"?(ze=1650,it=520,ye=.78):_==="dusk"&&(ze=2350,it=680,ye=.94),h&&h.gain.setTargetAtTime(st*.65*ye,Xe,.18),d&&d.frequency.setTargetAtTime(ze+st*950,Xe,.2),u&&u.frequency.setTargetAtTime(it+st*320,Xe,.25),f&&f.pan.setTargetAtTime(Math.sin(Xe*.23)*.42,Xe,.3),c=requestAnimationFrame(Ve)};c=requestAnimationFrame(Ve)}function we(){a=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(J=>{try{J.stop()}catch{}}),l=[]}function j(){if(!g||!e)return;let J=Xi[y],$=60/J.bpm,ge=e.currentTime+.28;for(;x<ge;){let[oe,Ne]=J.melody[b],Ae=Ne*$;if(m&&oe&&oe!=="R"&&W(wp(oe),x,Ae*.94),x+=Ae,b++,b>=J.melody.length){y=(y+1)%Xi.length,b=0,v=0,x+=1.6,P=x,ne();break}}for(;P<ge;){let oe=Xi[y].chords;if(!oe||!oe.length)break;let[Ne,Ae]=oe[v%oe.length],Ye=Ae*$;m&&ie(Ne,P,Ye),P+=Ye,v++}}function pe(){if(!e)return;let J=e.currentTime;n&&n.gain.setTargetAtTime(m?M:1e-4,J,.08),s&&s.gain.setTargetAtTime(p?E:1e-4,J,.12)}function He(){let J=me();if(!J)return;J.state==="suspended"&&J.resume(),g=!0,pe(),de(),b=0,v=0;let $=J.currentTime+.08;x=$,P=$,clearInterval(S),S=setInterval(j,90),j(),ne()}function Re(){g=!1,clearInterval(S),S=null,we(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),ne()}function be(J){if(y=(y+J+Xi.length)%Xi.length,b=0,v=0,g&&e){let $=e.currentTime+.06;x=$,P=$}else He();ne(),i&&i(`正在演奏：${Xi[y].title}`)}function xe(J){_=J||"summer"}function ne(){let J=Xi[y];R&&R.classList.toggle("playing",g),D&&(D.textContent=g?`演奏中 · ${J.title.split(" · ")[0]}`:"怀旧口琴"),L&&(L.textContent=g?"⏸ 暂停":"▶ 播放"),U&&(U.textContent=J.title),H&&(H.textContent=J.subtitle),w&&(w.checked=m),I&&(I.checked=p)}return R&&B&&(R.onclick=J=>{J.stopPropagation();let $=!B.classList.contains("open");B.classList.toggle("open",$),!g&&$&&(He(),i&&i("🎵 已开启《往事只能回味》复音口琴与白杨树叶沙沙声"))}),V&&B&&(V.onclick=()=>B.classList.remove("open")),document.addEventListener("click",J=>{!B||!B.classList.contains("open")||B.contains(J.target)||R&&R.contains(J.target)||B.classList.remove("open")}),L&&(L.onclick=()=>{g?(Re(),i&&i("已暂停怀旧口琴与风声")):(He(),i&&i(`🎵 正在演奏：${Xi[y].title}`))}),O&&(O.onclick=()=>be(-1)),q&&(q.onclick=()=>be(1)),w&&(w.onchange=J=>{m=J.target.checked,pe()}),I&&(I.onchange=J=>{p=J.target.checked,pe()}),F&&(F.value=String(Math.round(M*100)),F.oninput=J=>{M=Number(J.target.value)/100,M>.01&&!m&&(m=!0,w&&(w.checked=!0)),pe()}),Y&&(Y.value=String(Math.round(E*100)),Y.oninput=J=>{E=Number(J.target.value)/100,E>.01&&!p&&(p=!0,I&&(I.checked=!0)),pe()}),ne(),{startPlayback:He,stopPlayback:Re,setSeason:xe,isPlaying:()=>g}}var NE,Xi,Rp=Li(()=>{NE={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Xi=[{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var EM=rm(()=>{Eo();Yf();_p();Xl();Mp();Sp();Rp();var Kl="hhht_machine_tool_2004_v29",FE=document.getElementById("canvasWrap"),On=new Pr;On.background=new et(15722712);On.fog=new Cr(15722712,72e-5);var It=new Mn(42,window.innerWidth/window.innerHeight,.5,2200);It.position.set(295,290,325);var xu=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),Wt;try{Wt=new yo({antialias:!xu,powerPreference:"high-performance"})}catch{Wt=new yo({antialias:!1})}Wt.setSize(window.innerWidth,window.innerHeight);Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,xu?1.5:2));Wt.shadowMap.enabled=!0;Wt.shadowMap.type=$a;Wt.toneMapping=oo;Wt.toneMappingExposure=1.06;FE.appendChild(Wt.domElement);var Nt=new Vl(It,Wt.domElement);Nt.enableDamping=!0;Nt.dampingFactor=.07;Nt.maxPolarAngle=Math.PI/2-.04;Nt.minDistance=16;Nt.maxDistance=880;Nt.screenSpacePanning=!1;Nt.zoomToCursor=!0;Nt.mouseButtons={LEFT:Zn.PAN,MIDDLE:Zn.ROTATE,RIGHT:null};Nt.touches={ONE:bn.ROTATE,TWO:bn.DOLLY_PAN};Nt.rotateSpeed=.78;Nt.panSpeed=.95;Nt.target.set(0,0,10);var Zl=new Kr(16775659,10195070,.92);On.add(Zl);var Cn=new eo(16773590,1.45);Cn.position.set(220,310,190);Cn.castShadow=!0;var Ap=xu?1024:2048;Cn.shadow.mapSize.set(Ap,Ap);Cn.shadow.camera.near=40;Cn.shadow.camera.far=1100;var sc=360;Cn.shadow.camera.left=-sc;Cn.shadow.camera.right=sc;Cn.shadow.camera.top=sc;Cn.shadow.camera.bottom=-sc;Cn.shadow.bias=-45e-5;On.add(Cn);var or=null,ht=null,Ut="orbit",yu="summer",$i=.52,Ci=!1,ci=null,kp=!0,su=!0,jl=null,So=null,Xt=new Fe,qi=new Fe,ct=new Fe,ru=new Fe;On.add(Xt,qi,ct,ru);var cn=null,ou=null,Zi=null,Qt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},$l=new Map,Yl=[],bo=[],gt={players:[],ball:null,ballPos:new k,ballTarget:new k,ballStart:new k,passT:0,passDur:1.2,pauseTimer:0,bounds:null},au=[],hr=[],lu=[],cu=[],ar={jumpRope:null,rubberBand:null,hideSeek:null},ps={fireworks:null,marbles:null,chickenFights:[]},Qn={barsPlayers:[],ringsPlayer:null,spectators:[]},Fn={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},hu=[],Ee={mesh:null,pinEl:null,pos:new k,yaw:0,stops:[],queue:[],currentNodeId:"ew_7",targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,follow:!1,speed:7.4},ue={mesh:null,pos:new k(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},en=null;function uu(i){for(;Xt.children.length;)Xt.remove(Xt.children[0]);let e=i.meta.worldSize||600,t=new Pt(e*4,e*4),n=new G({color:15196105}),s=new A(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,Xt.add(s),ou=s;let r=new A(new ee(e+12,8,e+12),new G({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,Xt.add(r);let o=new A(new Pt(e,e),new G({color:14537400}));o.rotation.x=-Math.PI/2,o.position.y=-.08,o.receiveShadow=!0,o.userData={kind:"ground"},Xt.add(o),cn=new A(new Pt(e,e),new G({color:16777215,transparent:!0,opacity:$i,depthWrite:!1})),cn.rotation.x=-Math.PI/2,cn.position.y=.04,cn.receiveShadow=!0,cn.visible=!1,cn.userData={kind:"ground",satUrl:i.meta.satelliteImage||"./assets/satellite_2004.jpg",satLoaded:!1},Xt.add(cn);let a=new G({color:12367528,transparent:!0,opacity:.72}),l=new G({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(E=>{let _=Ge(E.u1,E.v1,e),S=Ge(E.u2,E.v2,e),b=S.x-_.x,x=S.z-_.z,v=Math.hypot(b,x),P=new A(new Pt(E.width||10,v),E.style==="avenue"?a:l);P.rotation.x=-Math.PI/2,P.rotation.z=-Math.atan2(b,x),P.position.set((_.x+S.x)/2,.09,(_.z+S.z)/2),P.receiveShadow=!0,Xt.add(P)});let c=ep(),h=tp(),d=np();(i.zones||[]).forEach(E=>{let _=((E.u1+E.u2)/2-.5)*e,S=((E.v1+E.v2)/2-.5)*e,b=Math.abs(E.u2-E.u1)*e,x=Math.abs(E.v2-E.v1)*e;if(E.type==="playground"){let v=new A(new Pt(b,x),new G({map:c,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,S),v.receiveShadow=!0,Xt.add(v)}else if(E.type==="basketball_courts"){let v=new A(new Pt(b,x),new G({map:h,transparent:!0,opacity:.94}));v.rotation.x=-Math.PI/2,v.position.set(_,.15,S),v.receiveShadow=!0,Xt.add(v)}else if(E.type==="coal_yard"){let v=new A(new Pt(b,x),new G({map:d,transparent:!0,opacity:.92}));v.rotation.x=-Math.PI/2,v.position.set(_,.14,S),v.receiveShadow=!0,Xt.add(v)}else if(E.type==="plaza"){let v=new A(new Pt(b,x),new G({color:14274487,transparent:!0,opacity:.8}));v.rotation.x=-Math.PI/2,v.position.set(_,.12,S),v.receiveShadow=!0,Xt.add(v)}else if(E.type==="triangle_garden"){let v=new xn;v.moveTo(-b/2,-x/2),v.lineTo(b/2,-x/2),v.lineTo(b/2,x/2),v.closePath();let P=new Bn(v,{depth:.5,bevelEnabled:!1});P.rotateX(Math.PI/2);let R=new G({color:6786902});Qt.foliageMaterials.push(R);let D=new A(P,R);D.position.set(_,.55,S),D.receiveShadow=!0,Xt.add(D)}});let u=Jf(),f=new G({color:9585461}),g=new G({color:8614760}),y=3,m=(E,_,S,b)=>{let x=Ge(E,_,e),v=Ge(S,b,e),P=v.x-x.x,R=v.z-x.z,D=Math.hypot(P,R);if(D<1)return;let B=u.clone();B.needsUpdate=!0,B.repeat.set(Math.max(1,Math.round(D/8)),1);let V=new G({map:B}),L=new A(new ee(.65,y,D),[V,V,g,f,f,f]);L.position.set((x.x+v.x)/2,y/2,(x.z+v.z)/2),L.rotation.y=Math.atan2(P,R),L.castShadow=!0,L.receiveShadow=!0,Xt.add(L);let O=Math.max(2,Math.floor(D/12)+1),q=new ee(.95,y+.18,.95);for(let U=0;U<O;U++){let H=U/(O-1),w=new A(q,f);w.position.set(x.x+P*H,(y+.18)/2,x.z+R*H),w.castShadow=!0,Xt.add(w)}};m(.082,.025,.082,.31),m(.082,.334,.082,.962),m(.965,.025,.965,.31),m(.965,.334,.965,.962),m(.082,.025,.965,.025),m(.082,.962,.326,.962),m(.382,.962,.965,.962),m(.082,.468,.424,.468),m(.448,.468,.642,.468),m(.678,.468,.965,.468),m(.7755,.34,.78,.34);let p=(E,_,S,b,x=2.2)=>{let v=Ge(E,_,e),P=Ge(S,b,e),R=P.x-v.x,D=P.z-v.z,B=Math.hypot(R,D);if(B<.8)return;let V=u.clone();V.needsUpdate=!0,V.repeat.set(Math.max(1,Math.round(B/7)),1);let L=new G({map:V}),O=new A(new ee(.45,x,B),[L,L,g,f,f,f]);O.position.set((v.x+P.x)/2,x/2,(v.z+P.z)/2),O.rotation.y=Math.atan2(R,D),O.castShadow=!0,O.receiveShadow=!0,Xt.add(O);let q=Math.max(2,Math.floor(B/10)+1),U=new ee(.68,x+.14,.68);for(let H=0;H<q;H++){let w=H/(q-1),I=new A(U,f);I.position.set(v.x+R*w,(x+.14)/2,v.z+D*w),I.castShadow=!0,Xt.add(I)}};p(.546,.352,.546,.376),p(.68,.352,.68,.376),p(.546,.388,.546,.425),p(.68,.388,.68,.425),p(.606,.425,.622,.425),p(.7,.3543,.7,.3652,2.8),p(.7,.379,.7,.3898,2.8),p(.7,.4036,.7,.468,2.8),((E,_,S,b)=>{let x=Ge(E,_,e),v=Ge(S,b,e),P=v.x-x.x,R=v.z-x.z,D=Math.hypot(P,R);if(D<1)return;let B=new Fe;B.position.set(x.x,0,x.z),B.rotation.y=Math.atan2(P,R);let V=new G({color:12367272}),L=new G({color:10260096}),O=new G({color:12108490}),q=new A(new ee(.42,.55,D),V);q.position.set(0,.275,D/2),q.castShadow=!0,q.receiveShadow=!0,B.add(q),[.72,1.92,2.28].forEach(W=>{let ie=new A(new ee(.09,.08,D),O);ie.position.set(0,W,D/2),ie.castShadow=!0,B.add(ie)});let U=Math.max(2,Math.round(D/5)),H=new ee(.56,2.55,.56),w=new ee(.68,.14,.68);for(let W=0;W<=U;W++){let ie=D*W/U,de=new A(H,L);de.position.set(0,1.275,ie),de.castShadow=!0;let we=new A(w,V);we.position.set(0,2.6,ie),B.add(de,we)}let I=.42,F=new fe(.028,.028,1.9,5),Y=new mn(.048,.16,4),me=new Tn(.14,.024,5,10);for(let W=.35;W<D-.3;W+=I){let ie=W%(D/U);if(ie<.34||ie>D/U-.34)continue;let de=new A(F,O);de.position.set(0,1.5,W),de.castShadow=!0;let we=new A(Y,O);if(we.position.set(0,2.5,W),B.add(de,we),Math.round(W/I)%2===0){let j=new A(me,O);j.rotation.y=Math.PI/2,j.position.set(0,2.1,W),B.add(j)}}Xt.add(B)})(.866,.339,.965,.339)}function Jl(i=null){for(;qi.children.length;)qi.remove(qi.children[0]);$l.clear(),Qt.litMaterials.length=0,Qt.foliageMaterials.length=0,Qt.snowMeshes.length=0,Qt.billboards.length=0,Qt.flags.length=0,Qt.smokeEmitters.length=0,Qt.lampCones.length=0;let e=ht.meta.worldSize||600;(ht.buildings||[]).forEach(t=>{let n=ap(t,e,Qt);qi.add(n),$l.set(t.id,n)}),(ht.props||[]).forEach(t=>{let n=lp(t,e,Qt);qi.add(n)}),Qt.billboards.forEach(t=>{t.visible=su}),Wp(yu,!0),i&&$l.has(i)?dr(i):ei(),cM(),nc(),rM(),gM()}function OE(){for(;ct.children.length;)ct.remove(ct.children[0]);bo.length=0;let i=ht.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let o=e[r%e.length],a=Ge(o.u1,o.v1,i),l=Ge(o.u2,o.v2,i),c=Mo(!0);ct.add(c),bo.push({mesh:c,points:[a,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Ge(.44,.1,i),Ge(.438,.322,i),Ge(.436,.468,i),Ge(.434,.486,i),Ge(.362,.486,i),Ge(.355,.54,i),Ge(.355,.84,i)],[Ge(.69,.322,i),Ge(.44,.322,i),Ge(.436,.468,i),Ge(.442,.505,i),Ge(.442,.562,i),Ge(.655,.562,i)],[Ge(.18,.322,i),Ge(.436,.322,i),Ge(.436,.468,i),Ge(.432,.486,i),Ge(.358,.486,i),Ge(.354,.562,i),Ge(.18,.562,i)]];for(let r=0;r<14;r++){let o=t[r%t.length],a=Mo(!0);ct.add(a);let l=[],c=0;for(let d=0;d<o.length-1;d++){let u=Math.hypot(o[d+1].x-o[d].x,o[d+1].z-o[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;bo.push({mesh:a,points:o,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let o=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),a=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=Mo(!1);ct.add(l),bo.push({mesh:l,points:[o,a],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}kE(i),zE(i),WE(i),qE(i),ZE(i),JE(i),jE(i),eM(i),oM(i),ue.mesh=Mo(!1);let s=new A(new fe(.32,.36,.2,10),new G({color:13191477}));s.position.y=2.18,ue.mesh.add(s),ue.mesh.scale.setScalar(1.3),ue.mesh.position.copy(ue.pos),ue.mesh.visible=!1,On.add(ue.mesh)}function kE(i){gt.players=[];let e=Ge(.794,.398,i),t=Ge(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,o=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:o};let a=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=cp(d,!!f.keeper),m=n+f.rx*r,p=s+f.rz*o;y.position.set(m,0,p),ct.add(y),gt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:m,homeZ:p,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",a),c("blue",l);let h=hp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function GE(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));gt.ballTarget.set(u,.42,f);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,o=null,a=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<a&&(a=c,o=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===o?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function zE(i){au.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let o=Ge(s.u1,s.v1,i),a=Ge(s.u2,s.v2,i),l=(o.x+a.x)/2,c=(o.z+a.z)/2,h=a.x-o.x,d=a.z-o.z,u=[],f=(y,m,p,M)=>{m.forEach((E,_)=>{let S=up(p,M,s.scale),b=l+E.rx*h,x=c+E.rz*d;S.position.set(b,0,x),ct.add(S),u.push({mesh:S,team:y,roleIdx:_,rx:E.rx,rz:E.rz,speed:4.8+_%3*.7,phase:r*1.7+y*2.1+_*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=dp();g.position.set(l,1.2,c),ct.add(g),au.push({bounds:{minX:o.x,maxX:a.x,minZ:o.z,maxZ:a.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new k(l,3.25,o.z+.6),hoopSouth:new k(l,3.25,a.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new k(l,1.2,c),flightEnd:new k(l,1.2,c),nextCarrierIdx:0})})}function VE(i,e){for(let t of au){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((o,a)=>{let l=o.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=o.rx*n.cw*(l?.95:.72),d=Math.abs(o.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+o.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+o.phase)*1.15;a===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+o.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-o.mesh.position.x,y=f-o.mesh.position.z,m=Math.hypot(g,y);if(m>.2){let p=Math.min(m,o.speed*i);o.mesh.position.x+=g/m*p,o.mesh.position.z+=y/m*p,o.mesh.rotation.y=Math.atan2(g,y);let M=Math.sin(e*10+o.phase)*.45;o.mesh.userData.legL.rotation.x=M,o.mesh.userData.legR.rotation.x=-M}else{let p=s<0?n.minZ:n.maxZ;o.mesh.rotation.y=Math.atan2(n.cx-o.mesh.position.x,p-o.mesh.position.z),o.mesh.userData.legL.rotation.x=0,o.mesh.userData.legR.rotation.x=0}if(a===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)o.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,o.mesh.userData.armL.rotation.x=-2.4,o.mesh.userData.armR.rotation.x=-2.4;else{o.mesh.position.y=0;let p=l?-.45:-1.1+Math.sin(e*4+o.phase)*.25;o.mesh.userData.armL.rotation.x=p,o.mesh.userData.armR.rotation.x=a===t.carrierIdx?-.7+Math.sin(e*14)*.35:p}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let o=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,a=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+a*.65,.36+o,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function WE(i){hr.length=0,lu.length=0,cu.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([o,a])=>{let l=Ge(o,a,i);return new k(l.x,0,l.z)}),n=new Xs(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((o,a)=>{let l=fp(o.color);ct.add(l),l.userData.litMaterials&&lu.push(...l.userData.litMaterials),l.userData.headlightCones&&cu.push(...l.userData.headlightCones);let c=n.getPointAt(o.startU),h=n.getTangentAt(o.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),hr.push({mesh:l,curve:n,totalLen:s,u:o.startU,speedMps:o.speedMps,phase:a*2.1})})}function XE(i,e){if(!hr.length)return;let t=.62;for(let n of hr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),o=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(o.x,o.z);let a=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=a;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function qE(i){let e=Ge(.347,.236,i),t=Vt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Vt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Vt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],o=new G({color:16246468}),a=16;for(let E=0;E<a;E++){let _=new A(new fe(.045,.045,1,6),o);ct.add(_),r.push(_)}ct.add(t,n,s),ar.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=Ge(.347,.194,i),c=Vt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Vt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=Vt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new G({color:16018565}),new G({color:16240455})].map(E=>{let _=new A(new fe(.032,.032,1,6),E),S=new A(new fe(.032,.032,1,6),E);return ct.add(_,S),{segA:_,segB:S}});ct.add(c,h,d),ar.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=Ge(.3522,.157,i),y=Vt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let m=[Ge(.3522,.157,i),Ge(.347,.156,i),Ge(.3465,.146,i),Ge(.347,.162,i),Ge(.3465,.171,i),Ge(.35,.168,i),Ge(.348,.157,i),Ge(.3522,.157,i)],M=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((E,_)=>{let S=Ge(E.u,E.v,i),b=Vt(E);return b.position.set(S.x,0,S.z),b.rotation.y=E.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(b),{mesh:b,baseX:S.x,baseZ:S.z,peekDirX:E.peekDirX,phase:_*1.9}});ar.hideSeek={seeker:y,countSpot:g,patrolWaypoints:m,hiders:M}}function Qh(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,o,1);let a=new k(n/o,s/o,r/o);i.quaternion.setFromUnitVectors(new k(0,1,0),a)}function YE(i,e){let t=ar.jumpRope;if(t){let r=e*5,o=Math.sin(r),a=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+o*.65,t.turnerN.userData.armR.rotation.z=-.25+a*.35,t.turnerS.userData.armR.rotation.x=-.8+o*.65,t.turnerS.userData.armR.rotation.z=-.25+a*.35;let{x:l,z:c}=t.center,h=1.05+o*.24,d=a*.26,u=t.ropeSegs.length,f=[];for(let m=0;m<=u;m++){let p=m/u,M=Math.sin(p*Math.PI),E=l+d+a*1.48*M,_=Math.max(.08,h+.35*M+o*1.38*M),S=c-2.15+4.3*p;f.push(new k(E,_,S))}for(let m=0;m<u;m++)Qh(t.ropeSegs[m],f[m],f[m+1]);let g=Math.max(0,-o-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=ar.rubberBand;if(n){let r=e*4.4,o=Math.abs(Math.sin(r)),a=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+a*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=o*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+o*.45,n.jumper.userData.armR.rotation.z=-.35-o*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-o)*.12;[-.24,.24].forEach((u,f)=>{let g=new k(l+u,h,c-2.28),y=new k(l+u,h,c+2.28),m=f===0&&a<0||f===1&&a>=0?d:0,p=new k(l+u+a*.08,h-m,n.jumper.position.z);Qh(n.bands[f].segA,g,p),Qh(n.bands[f].segB,p,y)})}let s=ar.hideSeek;if(s){let r=e%14,o=r<5,a=s.seeker;if(o)a.position.set(s.countSpot.x,0,s.countSpot.z),a.rotation.y=Math.PI*.5,a.userData.root.position.y=0,a.userData.armL.rotation.x=-2.25,a.userData.armR.rotation.x=-2.25,a.userData.armL.rotation.z=-.35,a.userData.armR.rotation.z=.35,a.userData.legL.rotation.x=0,a.userData.legR.rotation.x=0,a.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],m=g.x+(y.x-g.x)*f,p=g.z+(y.z-g.z)*f;a.position.set(m,0,p);let M=y.x-g.x,E=y.z-g.z;Math.hypot(M,E)>.01&&(a.rotation.y=Math.atan2(M,E));let _=Math.sin(e*11);a.userData.root.position.y=Math.abs(_)*.12,a.userData.legL.rotation.x=_*.65,a.userData.legR.rotation.x=-_*.65,a.userData.armL.rotation.x=-_*.55,a.userData.armR.rotation.x=_*.55,a.userData.armL.rotation.z=.12,a.userData.armR.rotation.z=-.12,a.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(a.position.x-l.baseX,a.position.z-l.baseZ),h=!o&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=o?-2.2:-.35,l.mesh.userData.armR.rotation.z=o?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function ZE(i){let e=Ge(.691,.232,i),t=new G({color:14232610}),n=new G({color:16042056}),s=new G({color:3811876}),r=new k(e.x-1.35,0,e.z+.55),o=new A(new fe(.16,.2,.56,10),t);o.position.set(r.x,.28,r.z);let a=new A(new fe(.175,.175,.12,10),n);a.position.set(r.x,.36,r.z),ct.add(o,a);let l=[],c=[16771704,16754232,16734774,16775368];for(let w=0;w<16;w++){let I=new A(new lt(.095,6,6),new Ot({color:c[w%c.length]}));ct.add(I),l.push({mesh:I,seed:w*.618,ang:w/16*Math.PI*2*2.3,rad:.35+w%5*.24,maxH:2.3+w%4*.65})}let h=new k(e.x+1.25,0,e.z+.65);for(let w=0;w<7;w++){let I=new A(new fe(.055,.055,.26,6),t);I.rotation.z=Math.PI/2,I.rotation.y=w%2===0?.55:-.55,I.position.set(h.x+(w%2===0?-.14:.14),.06,h.z-.55+w*.18),ct.add(I)}for(let w=0;w<20;w++){let I=w*2.399%(Math.PI*2),F=.4+w*37%10*.16,Y=new A(new ee(.14,.02,.09),w%4===0?n:t);Y.position.set(h.x+Math.cos(I)*F,.02,h.z+Math.sin(I)*F),Y.rotation.y=I,ct.add(Y)}let d=new A(new lt(.45,8,8),new Ot({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new A(new gn(.65,1),new G({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(d,u);let f=new k(e.x,0,e.z-.35),g=new A(new fe(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),ct.add(g);let y=new A(new fe(.1,.13,.52,8),new Ot({color:16769126})),m=new A(new mn(.18,1.35,8),new Ot({color:16749614,transparent:!0,opacity:.85}));m.position.y=-.85,y.add(m),ct.add(y);let p=new A(new lt(.75,10,10),new Ot({color:16770170,transparent:!0,opacity:.95}));p.position.set(f.x,.45,f.z),ct.add(p);let M=[],E=[16730942,16767050,4973567,16740064,7798650],_=24;for(let w=0;w<_;w++){let I=Math.acos(1-2*(w+.5)/_),F=Math.PI*(1+Math.sqrt(5))*w,Y=Math.sin(I)*Math.cos(F),me=Math.cos(I),W=Math.sin(I)*Math.sin(F),ie=new Ot({color:E[w%E.length],transparent:!0,opacity:1}),de=new A(new lt(.24,7,7),ie);ct.add(de),M.push({mesh:de,dir:new k(Y,me,W),speed:4.8+w%3*.9})}let S=Vt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(S);let x=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((w,I)=>{let F=Vt({...w,scale:.98}),Y=e.x+w.dx,me=e.z+w.dz;return F.position.set(Y,0,me),F.rotation.y=Math.atan2(e.x-Y,e.z-me),ct.add(F),{mesh:F,phase:I*1.15}});ps.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:p,burstStars:M,lighter:S,watchers:x};let v=Ge(.691,.192,i),P=new G({color:9403490}),R=new G({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([w,I])=>{let F=new A(new fe(.24,.28,.04,12),R);F.position.set(v.x+w,.02,v.z+I);let Y=new A(new fe(.16,.16,.05,10),P);Y.position.set(v.x+w,.025,v.z+I),ct.add(F,Y)});let B=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],V=(w,I,F)=>{let Y=new A(new lt(.115,10,10),new G({color:w,emissive:w,emissiveIntensity:.18}));return Y.position.set(I,.115,F),Y.castShadow=!0,ct.add(Y),Y},L=V(B[0],v.x-.9,v.z),O=V(B[1],v.x+.15,v.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([w,I],F)=>{V(B[(F+2)%B.length],v.x+w,v.z+I)});let U=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((w,I)=>{let F=Vt({...w,scale:.98}),Y=1.55,me=v.x+Math.cos(w.ang)*Y,W=v.z+Math.sin(w.ang)*Y;return F.position.set(me,0,W),F.rotation.y=Math.atan2(v.x-me,v.z-W),F.userData.root.position.y=-.3,F.userData.legL.rotation.x=-.78,F.userData.legR.rotation.x=-.78,ct.add(F),{mesh:F,x:me,z:W,phase:I*1.5}});ps.marbles={center:v,kids:U,shooterMarble:L,targetMarble:O},ps.chickenFights=[],[{center:Ge(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Ge(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(w=>{let I=Vt({...w.a,scale:1.02}),F=Vt({...w.b,scale:1.02});I.rotation.y=0,F.rotation.y=Math.PI,[I,F].forEach(Y=>{Y.userData.legR.rotation.x=-1.32,Y.userData.legR.rotation.z=-.45,Y.userData.armL.rotation.x=-.95,Y.userData.armR.rotation.x=-.95,Y.userData.armL.rotation.z=-.22,Y.userData.armR.rotation.z=.22}),ct.add(I,F),ps.chickenFights.push({center:w.center,kidA:I,kidB:F,phase:w.phase})})}function $E(i,e){let t=ps.fireworks;if(t){for(let E of t.fountainSparks){let _=(e*1.85+E.seed)%1,S=.56+Math.sin(_*Math.PI)*E.maxH,b=_*E.rad;E.mesh.position.set(t.fountPos.x+Math.cos(E.ang+e*1.4)*b,S,t.fountPos.z+Math.sin(E.ang+e*1.4)*b),E.mesh.scale.setScalar(Math.max(.15,(1-_)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let o=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+o*.8,.6+o*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+o*1.9),t.crackerSmoke.material.opacity=.45*(1-o);let a=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(a<.9){let E=Math.min(1,a/.45);u.position.set(l+(h-l)*E,0,c+(d-c)*E),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*E,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-E),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-E)}else if(a<1.55){let E=(a-.9)/.65;u.position.set(h+(l-h)*E,0,d+(c-d)*E),u.rotation.y=Math.PI;let _=Math.sin(e*18);u.userData.root.position.y=Math.abs(_)*.16,u.userData.legL.rotation.x=_*.78,u.userData.legR.rotation.x=-_*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let E=a>2.55?Math.max(0,Math.sin((a-2.55)*10)):0;u.userData.root.position.y=E*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=a>=1.5&&a<1.9;if(t.etjGroundFlash.visible=f,f){let E=(a-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+E*1.8),t.etjGroundFlash.material.opacity=1-E}let g=a>=1.72&&a<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let E=(a-1.72)/.8299999999999998,_=1-Math.pow(1-E,1.8);t.etjRocket.position.set(t.etjPos.x,.5+_*(y-.5),t.etjPos.z)}let m=a>=2.55&&a<4.25;for(let E of t.burstStars)if(E.mesh.visible=m,m){let _=(a-2.55)/1.7000000000000002,S=(1-Math.pow(1-_,2.2))*E.speed,b=_*_*3.8;E.mesh.position.set(t.etjPos.x+E.dir.x*S,y+E.dir.y*S-b,t.etjPos.z+E.dir.z*S),E.mesh.scale.setScalar(Math.max(.15,(1-_*.75)*1.4)),E.mesh.material.opacity=Math.max(0,1-_*_)}let p=a>=1.35&&a<2.65,M=a>=1.85&&a<4.15;for(let E of t.watchers){let _=E.mesh.userData;p?(_.armL.rotation.x=-2.35,_.armR.rotation.x=-2.35,_.armL.rotation.z=-.35,_.armR.rotation.z=.35):(_.armL.rotation.x=m?-2.7:-.25,_.armR.rotation.x=m?-2.7:-.25,_.armL.rotation.z=m?.45:.15,_.armR.rotation.z=m?-.45:-.15),_.headGroup.rotation.x=M?-.48:0;let S=m?Math.max(0,Math.sin(e*7.5+E.phase))*.32:0;_.root.position.y=S}}let n=ps.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,o=e%2.4/2.4,a=n.kids[r];n.kids.forEach((g,y)=>{let m=g.mesh.userData;if(y===r){let p=o>.32&&o<.52?-1.45:-.85;m.armR.rotation.x=p,m.armL.rotation.x=-.45,m.headGroup.rotation.x=.35}else m.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,m.armL.rotation.x=-.5,m.headGroup.rotation.x=.28,m.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(a.x-n.center.x)*.62,c=n.center.z+(a.z-n.center.z)*.62,h=n.center.x+(n.center.x-a.x)*.08,d=n.center.z+(n.center.z-a.z)*.08,u=n.center.x+(n.center.x-a.x)*.55,f=n.center.z+(n.center.z-a.z)*.55;if(o<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(o<.62){let g=(o-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(o-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of ps.chickenFights){let r=(e+s.phase)%2.2,o=1.25,a=0,l=0;if(r<1.1){let c=r/1.1;o=1.25-c*.72,a=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;o=.53+Math.sin(c*Math.PI)*.12,a=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;o=.53+c*.72,a=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-o),s.kidB.position.set(s.center.x,0,s.center.z+o),s.kidA.userData.root.position.y=a,s.kidB.userData.root.position.y=a,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function JE(i){Qn.barsPlayers=[],Qn.ringsPlayer=null,Qn.spectators=[];let e=ht&&ht.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Ge(t.u,t.v,i),o=2.26*(t.scale||1.12),a=Vt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=o-.62*l;a.position.set(s.x,c,s.z),a.rotation.y=0,a.userData.armL.rotation.z=-.3,a.userData.armR.rotation.z=.3,ct.add(a),Qn.barsPlayers.push({mesh:a,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Vt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),Qn.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Ge(n.u,n.v,i),r=n.scale||1,o=s.x-2.4*r,a=s.z,l=1.92*r,c=Vt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(o,d,a),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),Qn.barsPlayers.push({mesh:c,baseX:o,baseY:d,baseZ:a,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=Vt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),m=.98*1.12,p=g-1.6*m;y.position.set(u,p,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),Qn.ringsPlayer={mesh:y,baseX:u,baseY:p,baseZ:f};let M=Vt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});M.position.set(u+.2,0,f+2.35),M.rotation.y=Math.PI,ct.add(M),Qn.spectators.push({mesh:M,phase:2.1})}}function KE(i,e){for(let n of Qn.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),o=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-o,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=Qn.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of Qn.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function jE(i){Fn.grannies=[],Fn.iceBuyerKid=null,Fn.coalTrikes=[],Fn.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((a,l)=>{let c=mp(a.variant),h=Ge(a.u,a.v,i);c.position.set(h.x,0,h.z),c.rotation.y=a.rotY,ct.add(c),Fn.grannies.push({mesh:c,phase:l*1.6})});let t=Vt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Ge(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Fn.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((a,l)=>{let c=Ge(a.u1,a.v1,i),h=Ge(a.u2,a.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=gp(a.shirt);ct.add(u),Fn.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:a.startT,dir:a.dir,lane:a.lane,speedMps:a.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((a,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?Vt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):xp({...c,scale:c.isElder?.94:1}),u=Ge(a.u1,a.v1,i),f=Ge(a.u2,a.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;ct.add(d),Fn.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:a.t,dir:a.dir,lane:a.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function QE(i,e){for(let t of Fn.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Fn.iceBuyerKid){let t=Fn.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Fn.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of Fn.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function eM(i){hu.length=0;let e=(ht&&ht.buildings||[]).find(o=>o.type==="auditorium");if(!e)return;let t=Ge(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((o,a)=>{let l=o.kind==="child"?Vt({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isGirl:!!o.isGirl,hasCap:!!o.hasCap,capHex:o.capHex,scale:.96}):pp({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isWoman:!!o.isWoman,scale:1}),c=n+o.dx,h=s+o.dz;l.position.set(c,.14,h);let d=o.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,ct.add(l),hu.push({mesh:l,role:o.role,baseX:c,baseZ:h,baseRotY:d,phase:a*1.35})})}function tM(i,e){for(let t of hu){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var di={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},nM=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],iM=(()=>{let i={};return Object.keys(di).forEach(e=>{i[e]=[]}),nM.forEach(([e,t])=>{let n=di[e],s=di[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function Gp(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(di)){let o=Math.hypot(r.u-i,r.v-e);o<n&&(n=o,t=s)}return t}function sM(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(di).forEach(a=>{t[a]=1/0}),t[i]=0;;){let a=null,l=1/0;for(let c of Object.keys(di))!s.has(c)&&t[c]<l&&(l=t[c],a=c);if(!a||a===e)break;s.add(a);for(let c of iM[a]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=a)}}let r=[],o=e;for(;o&&(r.push(o),o!==i);)o=n[o];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function zp(i){if(!ht)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(ht.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let o=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!o)return;let a=n[r.id]||Gp(r.u,r.v),l=di[a],c=Ge(l.u,l.v,i),h=Ge(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:o,nodeId:a,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let o=di[r.nodeId];o&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:Ge(o.u,o.v,i),lookPos:Ge(r.lookU,r.lookV,i)})}),e}function Ql(){let i=[...Ee.stops];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}Ee.targetStop&&i.length>1&&i[0].id===Ee.targetStop.id&&i.push(i.shift()),Ee.queue=i}function rM(){if(!ht||!Ee.mesh)return;let i=ht.meta.worldSize||600;if(Ee.stops=zp(i),Ee.targetStop){let e=Ee.stops.find(t=>t.id===Ee.targetStop.id);e&&(Ee.targetStop.label=e.label)}Ql(),ur()}function _u(){if(!Ee.stops.length)return;Ee.queue.length||Ql();let i=Ee.queue.shift();Ee.queue.length||Ql(),Ee.nextPreviewStop=Ee.queue[0]||null;let e=ht.meta.worldSize||600,t=jh(Ee.pos.x,Ee.pos.z,e),n=Ee.currentNodeId||Gp(t.u,t.v),s=sM(n,i.nodeId),r=[];s.forEach((o,a)=>{let l=di[o];if(!l)return;let c=Ge(l.u,l.v,e);a===0&&Math.hypot(c.x-Ee.pos.x,c.z-Ee.pos.z)<2.2||r.push({x:c.x,z:c.z,nodeId:o})}),r.length===0&&r.push({x:i.standPos.x,z:i.standPos.z,nodeId:i.nodeId}),Ee.targetStop=i,Ee.path=r,Ee.pathIdx=0,Ee.mode="walk",ur()}function ur(){let i=document.getElementById("roamerHud"),e=Ee.targetStop?Ee.targetStop.label:"大院街区",t=Ee.nextPreviewStop?Ee.nextPreviewStop.label:"下一处标注地标";if(Ee.pinEl){let o=Ee.mode==="dwell"?`📍 正在溜达：${e}`:`🚶 前往：${e}`;Ee.pinEl.innerHTML=`<span class="roamer-dot"></span><span>${o}</span>`}if(!i)return;if(!Ee.follow){i.style.display="none";return}i.style.display="flex";let n=Ee.mode==="dwell"?`正在参观 <strong>「${e}」</strong> · 下一站 ${t}`:`正在溜达前往 <strong>「${e}」</strong>`;i.innerHTML=`
    <span>🚶 ${n}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="立刻前往下一个标注地点">⏭️ 去下一站</button>
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="停止跟拍小人">✕ 退出跟拍</button>
  `;let s=document.getElementById("btnRoamerNext"),r=document.getElementById("btnRoamerStop");s&&(s.onclick=()=>{_u()}),r&&(r.onclick=()=>{Ro()})}function Vp(){if(!Ee.mesh)return;Ut!=="orbit"&&fr("orbit"),ei(),Ee.follow=!0,ac("lm_roamer");let i=Ee.pos;cr([i.x+24,24,i.z+30],[i.x,1.8,i.z]),ur(),qt("已开始跟着小人溜达！可随时滚轮缩放或中键旋转查看四周")}function Ro(i=!1){Ee.follow&&(Ee.follow=!1,Eu==="lm_roamer"&&ac(""),ur(),i||qt("已退出跟拍，小人会继续在大院各标注地点自由溜达"))}function oM(i){Ee.pinEl&&Ee.pinEl.parentNode&&Ee.pinEl.parentNode.removeChild(Ee.pinEl);let e=yp();ct.add(e),Ee.mesh=e;let t=di.ew_7,n=Ge(t.u,t.v,i);Ee.pos.set(n.x,0,n.z),Ee.currentNodeId="ew_7",e.position.copy(Ee.pos);let s=document.createElement("button");s.className="roamer-pin",s.title="点击跟着这位小人逛大院所有标注地点",s.onclick=o=>{o.stopPropagation(),Vp()},document.body.appendChild(s),Ee.pinEl=s,Ee.stops=zp(i),Ql();let r=Ee.queue.findIndex(o=>o.id==="b_red_auditorium"||o.id==="b_primary_school");if(r>0){let[o]=Ee.queue.splice(r,1);Ee.queue.unshift(o)}_u()}function aM(i,e){let t=Ee.mesh;if(!t)return;let n=t.userData,s=Ee.pos.x,r=Ee.pos.z,o=(a,l,c)=>{let h=(l-a+Math.PI*3)%(Math.PI*2)-Math.PI;return a+h*Math.min(1,c)};if(Ee.mode==="walk"){let a=Ee.path[Ee.pathIdx];if(!a)Ee.mode="dwell",Ee.dwellTimer=3.6+Math.random()*1.4,ur();else{let l=a.x-Ee.pos.x,c=a.z-Ee.pos.z,h=Math.hypot(l,c),d=Ee.speed*i;if(h<=d+.35)Ee.pos.x=a.x,Ee.pos.z=a.z,a.nodeId&&(Ee.currentNodeId=a.nodeId),Ee.pathIdx++,Ee.pathIdx>=Ee.path.length&&(Ee.mode="dwell",Ee.dwellTimer=3.8+Math.random()*1.4,ur());else{Ee.pos.x+=l/h*d,Ee.pos.z+=c/h*d;let f=Math.atan2(l,c);Ee.yaw=o(Ee.yaw,f,i*8)}let u=Math.sin(e*7.2);n.legL&&n.legR&&(n.legL.rotation.x=u*.52,n.legR.rotation.x=-u*.52),n.armL&&n.armR&&(n.armL.rotation.x=-u*.42,n.armR.rotation.x=u*.42,n.armR.rotation.z=0),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.6)*.14),n.root&&(n.root.position.y=Math.abs(u)*.08)}}else{if(Ee.dwellTimer-=i,Ee.targetStop&&Ee.targetStop.lookPos){let a=Ee.targetStop.lookPos.x-Ee.pos.x,l=Ee.targetStop.lookPos.z-Ee.pos.z;Math.hypot(a,l)>.5&&(Ee.yaw=o(Ee.yaw,Math.atan2(a,l),i*5))}if(n.legL&&n.legR&&(n.legL.rotation.x*=.85,n.legR.rotation.x*=.85),n.armL&&n.armR){n.armL.rotation.x*=.85;let a=Math.max(0,Math.sin(e*1.8));n.armR.rotation.x=-.35-a*.55}n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*2.1)*.42),n.root&&(n.root.position.y=Math.sin(e*2.5)*.025),Ee.dwellTimer<=0&&_u()}if(t.position.copy(Ee.pos),t.rotation.y=Ee.yaw,n.ring){let a=1+Math.sin(e*3.4)*.1;n.ring.scale.setScalar(a)}if(Ee.follow&&Ut==="orbit"){let a=Ee.pos.x-s,l=Ee.pos.z-r;en?(en.endPos.x+=a,en.endPos.z+=l,en.endLook.x+=a,en.endLook.z+=l):(It.position.x+=a,It.position.z+=l,Nt.target.x+=a,Nt.target.z+=l)}}function lM(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new zt;t.setAttribute("position",new rn(e,3));let n=new Vs({color:16777215,size:2.3,transparent:!0,opacity:.85});Zi=new Dr(t,n),Zi.visible=!1,On.add(Zi)}function Wp(i,e=!1){yu=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;On.background.setHex(n.sky),On.fog.color.setHex(n.sky),On.fog.density=n.fogDensity,Cn.color.setHex(n.sunColor),Cn.intensity=n.sunInt,Cn.position.set(...n.sunPos),Zl.color.setHex(n.hemiSky),Zl.groundColor.setHex(n.hemiGround),Zl.intensity=n.hemiInt,ou&&ou.material.color.setHex(n.snow?15199730:15196105),Qt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),Qt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),lu.forEach(r=>{r.emissiveIntensity=n.emissive}),cu.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];Qt.foliageMaterials.forEach((r,o)=>{n.foliageMode==="autumn"?r.color.setHex(s[o%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),Qt.snowMeshes.forEach(r=>{r.visible=n.snow}),Zi&&(Zi.visible=n.snow),Np&&Np.setSeason(i),e||qt(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var ec=document.getElementById("pinLayer"),du=[];function cM(){if(ec.innerHTML="",du.length=0,!ht)return;let i=ht.meta.worldSize||600;ht.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,n.onclick=o=>{o.stopPropagation(),Ut==="edit"?(dr(e.id),Yi.renderSelectedBuilding(e)):(Xp(e),pu(e))},ec.appendChild(n);let{x:s,z:r}=Ge(e.u,e.v,i);du.push({el:n,pos:new k(s,(e.height||10)+5.5,r),building:e})})}function hM(){let i=window.innerWidth,e=window.innerHeight,t=new k;if(Ee.pinEl&&Ee.mesh)if(Ut!=="orbit")Ee.pinEl.style.display="none";else if(t.set(Ee.pos.x,4.4,Ee.pos.z).project(It),t.z>1)Ee.pinEl.style.display="none";else{let n=(t.x*.5+.5)*i,s=(-t.y*.5+.5)*e;n<-100||n>i+100||s<-40||s>e+40?Ee.pinEl.style.display="none":(Ee.pinEl.style.display="flex",Ee.pinEl.style.transform=`translate(-50%, -100%) translate(${n.toFixed(1)}px, ${s.toFixed(1)}px)`)}if(!kp){ec.style.display="none";return}ec.style.display="block";for(let n of du){if(t.copy(n.pos).project(It),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var Ji=document.getElementById("memoryCard"),gs=document.getElementById("photoLightbox"),uM=document.getElementById("lightboxImg"),dM=document.getElementById("lightboxCaption"),fu=null,_n=[],hi=0;function rc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),o=_n[hi]||_n[0];i.src=o.src,e.textContent=o.caption||"老社区实拍记忆";let a=_n.length>1;t.style.display=a?"block":"none",n.style.display=a?"block":"none",s.style.display=a?"inline-block":"none",s.textContent=`${hi+1} / ${_n.length}`,r.innerHTML="",r.style.display=a?"flex":"none",a&&_n.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===hi?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{hi=c,rc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{_n.length<=1||(hi=(hi-1+_n.length)%_n.length,rc())};document.getElementById("btnNextPhoto").onclick=()=>{_n.length<=1||(hi=(hi+1)%_n.length,rc())};document.getElementById("memPhoto").onclick=()=>{let i=_n[hi];i&&(uM.src=i.src,dM.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,gs.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>gs.classList.remove("open");gs.addEventListener("click",i=>{i.target===gs&&gs.classList.remove("open")});function Xp(i){fu=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。";let t=Ji.querySelector(".mem-photo-wrap");Array.isArray(e.photos)&&e.photos.length>0?_n=e.photos:e.photo?_n=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:_n=[],hi=0,t&&(t.style.display=_n.length>0?"block":"none"),_n.length>0&&rc(),Ji.classList.add("open")}document.getElementById("closeMemoryBtn").onclick=()=>{Ji.classList.remove("open"),Ut!=="edit"&&ei()};document.getElementById("closeEditorBtn").onclick=()=>{fr("orbit")};window.addEventListener("keydown",i=>{i.key==="Escape"&&(gs.classList.contains("open")?gs.classList.remove("open"):Ji.classList.contains("open")?Ji.classList.remove("open"):Ut==="edit"&&fr("orbit"))});document.getElementById("btnEditFromMemory").onclick=()=>{if(!fu)return;let i=fu;Ji.classList.remove("open"),fr("edit"),dr(i.id),Yi.renderSelectedBuilding(i)};function ei(){jl=null,So&&(On.remove(So),So=null)}function dr(i){ei(),jl=i;let e=$l.get(i);e&&(So=new io(e,14175285),On.add(So))}function fM(){return!jl||!ht?null:ht.buildings.find(i=>i.id===jl)||null}var vo=new to,eu=new ve,lr={x:0,y:0,button:-1},ui=new Map,tc=!1,ir=0;function qp(){Ro(!0),Ut==="walk"&&fr("orbit"),ei(),ac("lm_all"),cr([12,565,445],[12,0,-4]),qt("已显示全院全景")}Wt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});Wt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});Wt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});Wt.domElement.addEventListener("pointerdown",i=>{if(en=null,lr={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(ui.set(i.pointerId,{x:i.clientX,y:i.clientY}),ui.size>=2){tc=!0,ue.dragging=!1;let e=Array.from(ui.values());ir=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else tc=!1,Ut==="walk"&&(ue.dragging=!0,ue.lastX=i.clientX,ue.lastY=i.clientY);return}Ut==="walk"&&(i.button===0||i.button===1)&&(ue.dragging=!0,ue.lastX=i.clientX,ue.lastY=i.clientY)});Wt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&ui.has(i.pointerId)&&(ui.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ut==="walk"&&ui.size===2)){let e=Array.from(ui.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(ir>0&&Math.abs(t-ir)>1.5){let n=ir/Math.max(10,t);ue.firstPerson?ue.targetFpFov=Math.max(22,Math.min(72,ue.targetFpFov*n)):ue.targetCamDist=Math.max(6,Math.min(95,ue.targetCamDist*n)),ir=t}return}if(Ut==="walk"&&ue.dragging){let e=i.clientX-ue.lastX,t=i.clientY-ue.lastY;ue.lastX=i.clientX,ue.lastY=i.clientY,ue.yaw-=e*.0055,ue.pitch=Math.max(-.55,Math.min(.35,ue.pitch-t*.0035))}});var Yp=i=>{i.pointerType==="touch"?(ui.delete(i.pointerId),ui.size<2&&(ir=0),ui.size===0&&(ue.dragging=!1,setTimeout(()=>{tc=!1},120))):ue.dragging=!1,i.button===2&&lr.button===2&&Math.hypot(i.clientX-lr.x,i.clientY-lr.y)<=8&&i.target===Wt.domElement&&qp()};window.addEventListener("pointerup",Yp);window.addEventListener("pointercancel",Yp);Wt.domElement.addEventListener("click",i=>{if(i.button!==0||tc||Math.hypot(i.clientX-lr.x,i.clientY-lr.y)>9)return;let e=Wt.domElement.getBoundingClientRect();if(eu.x=(i.clientX-e.left)/e.width*2-1,eu.y=-((i.clientY-e.top)/e.height)*2+1,vo.setFromCamera(eu,It),Ut==="edit"){if(Yi.isDemolishMode()){let s=vo.intersectObjects(qi.children,!0);if(s.length>0){let r=s[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&Yi.handleObjectDemolish(r.userData.kind,r.userData.id))return}return}let n=vo.intersectObjects(Xt.children,!0);if(n.length>0){let s=n[0].point,{u:r,v:o}=jh(s.x,s.z,ht.meta.worldSize);if(Yi.handleGroundClick(r,o))return}}let t=vo.intersectObjects(qi.children,!0);if(t.length>0){let n=t[0].object;for(;n&&!n.userData.kind;)n=n.parent;if(n&&n.userData.kind==="building"){let s=n.userData.item;if(dr(s.id),Ut==="edit"){Yi.renderSelectedBuilding(s);return}else{Xp(s);return}}}if(Ut==="orbit"&&ei(),Ut==="walk"){let n=vo.intersectObjects(Xt.children,!0);if(n.length>0){let s=n[0].point,r=ht.meta.worldSize/2-8;ue.targetPoint=new k(Math.max(-r,Math.min(r,s.x)),0,Math.max(-r,Math.min(r,s.z)))}}});var pM=document.getElementById("walkHint");function fr(i){if(i!=="orbit"&&Ro(!0),Ut=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),Yi.show(i==="edit"),pM.style.display=i==="walk"?"flex":"none",i==="walk")ci!==null&&(Ci=ci.show,tu(ci.opacity,!0),ci=null),Nt.enabled=!1,Ji.classList.remove("open"),ei(),ue.mesh&&(ue.mesh.visible=!ue.firstPerson,ue.mesh.position.copy(ue.pos)),qt("已进入大院漫步！WASD行走，拖拽转视角，滚轮或底部按钮缩放视野");else{Nt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(It.fov-e)>.1&&(It.fov=e,It.updateProjectionMatrix()),ue.targetPoint=null,ue.mesh&&(ue.mesh.visible=!1),i==="edit"?(Ji.classList.remove("open"),ci===null&&(ci={show:Ci,opacity:$i}),Ci=!0,$i<.72?tu(.82,!0):lc(),qt("卫星图校准模式：点击任意建筑可改名/调尺寸/上传老照片")):(ci!==null&&(Ci=ci.show,tu(ci.opacity,!0),ci=null),ei())}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>fr(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(ue.firstPerson=!ue.firstPerson,ue.mesh&&Ut==="walk"&&(ue.mesh.visible=!ue.firstPerson),!ue.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(It.fov-i)>.1&&(It.fov=i,It.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=ue.firstPerson?"切第三人称小人":"切第一人称视角"};function oc(i){if(Ut==="walk")if(ue.firstPerson)ue.targetFpFov=Math.max(22,Math.min(72,ue.targetFpFov+i*5));else{let e=i>0?1.22:.82;ue.targetCamDist=Math.max(6,Math.min(95,ue.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>oc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>oc(1);Wt.domElement.addEventListener("wheel",i=>{if(en=null,Ut!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&oc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(ue.keys.w=!0,ue.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(ue.keys.s=!0,ue.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(ue.keys.a=!0,ue.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(ue.keys.d=!0,ue.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(ue.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(ue.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(ue.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(ue.keys.d=!1)});function cr(i,e){if(Ut==="walk"){ue.pos.set(e[0],0,e[2]+18),ue.targetPoint=null;return}en={startPos:It.position.clone(),endPos:new k(...i),startLook:Nt.target.clone(),endLook:new k(...e),t:0}}function pu(i,e=!0){if(!i)return;let{x:t,z:n}=Ge(i.u,i.v,ht.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),o=Math.max(30,Math.min(115,r*.95+16)),a=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));cr([t+a,l,n+o],[t,s*.42,n]),e&&Ut!=="walk"&&dr(i.id)}var Eu="lm_all";function ac(i){Eu=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function nc(){let i=document.getElementById("landmarkBar");if(!i||!ht)return;i.innerHTML="";let e=ht.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,o,a,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(Eu===r?" active":""),d.dataset.lmId=r,d.title=a,d.innerHTML=`<span>${o}</span><span>${a}</span>`,d.onclick=()=>{r!=="lm_roamer"&&Ro(!0),ac(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(ht.landmarks||[]).forEach((r,o)=>{let a=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(a=l.customLabel||l.name||r.name)}s(r.id,r.icon||"📍",a,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(ei(),hr.length>0)){let c=hr[0].mesh.position;cr([c.x+30,22,c.z+34],[c.x,2.2,c.z]),qt("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){pu(l,!0);return}cr(r.cam,r.look),Ut!=="walk"&&dr(l.id);return}ei(),cr(r.cam,r.look)}),o===0&&s("lm_roamer","🚶","跟着小人溜达",!1,()=>{Ee.follow?Ro():Vp()},"is-roamer")}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let o=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",a=o.length>10?o.slice(0,10)+"…":o,l=`lm_custom_${r.id}`;s(l,"📌",a,!0,()=>{pu(r,!0)})})}var xs=document.getElementById("landmarkBar"),Cp=document.getElementById("lmScrollLeft"),Pp=document.getElementById("lmScrollRight");Cp&&xs&&(Cp.onclick=()=>{xs.scrollBy({left:-260,behavior:"smooth"})});Pp&&xs&&(Pp.onclick=()=>{xs.scrollBy({left:260,behavior:"smooth"})});xs&&xs.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),xs.scrollLeft+=i.deltaY*.9)},{passive:!1});var ic=document.getElementById("toggleSat");function mM(){if(!cn||!cn.userData||cn.userData.satLoaded)return;cn.userData.satLoaded=!0;let e=new $r().load(cn.userData.satUrl||"./assets/satellite_2004.jpg");e.colorSpace=pt,e.anisotropy=4,cn.material.map=e,cn.material.needsUpdate=!0}function lc(){let i=Ci&&$i>.01;ic&&(ic.checked=i),cn&&(i&&mM(),cn.material.opacity=$i,cn.visible=i)}function tu(i,e=!1){$i=i,e||(Ci=i>.01),lc()}ic&&ic.addEventListener("change",i=>{Ci=i.target.checked,Ci&&$i<=.01&&($i=.52),lc(),qt(Ci?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>Wp(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{kp=i.target.checked});var Ip=document.getElementById("toggleBillboards");Ip&&Ip.addEventListener("change",i=>{su=i.target.checked,Qt.billboards.forEach(e=>{e.visible=su})});var Lp=null;function qt(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(Lp),Lp=setTimeout(()=>e.classList.remove("show"),2600)}function gM(){if(!ht)return;let i=ht.buildings.filter(t=>t.memory).length,e=document.getElementById("statsText");e&&(e.textContent=`建筑 ${ht.buildings.length} 栋 · 记忆点 ${i} 个`)}var Mu="hhht_guestbook_admin_token";function wo(){return sessionStorage.getItem(Mu)||""}function xM(i,e){let t=JSON.parse(JSON.stringify(i));if(!e||typeof e!="object")return t;let n=new Set(Array.isArray(e.deletedIds)?e.deletedIds:[]),s=e.buildings&&typeof e.buildings=="object"?e.buildings:{};t.buildings=(t.buildings||[]).filter(o=>!n.has(o.id));let r=new Map(t.buildings.map((o,a)=>[o.id,a]));return Object.entries(s).forEach(([o,a])=>{!a||typeof a!="object"||(r.has(o)?t.buildings[r.get(o)]=a:t.buildings.push(a))}),t}function yM(i,e){let t=new Map((i.buildings||[]).map(o=>[o.id,o])),n=new Map((e.buildings||[]).map(o=>[o.id,o])),s={},r=[];for(let[o,a]of n.entries()){let l=t.get(o);(!l||JSON.stringify(l)!==JSON.stringify(a))&&(s[o]=a)}for(let o of t.keys())n.has(o)||r.push(o);return{version:1,buildings:s,deletedIds:r}}function cc(){let i=!!wo(),e=document.getElementById("edCloudGuestRow"),t=document.getElementById("edCloudAdminRow");e&&(e.style.display=i?"none":"block"),t&&(t.style.display=i?"flex":"none")}async function vu(i=!1){let e=wo();if(!e||!or||!ht)return i||qt("请先在编辑器上方输入管理员口令登录，再同步到全院"),!1;let t=document.getElementById("btnPublishCloud");t&&(t.disabled=!0,t.textContent="同步中…");try{let n=yM(or,ht),s=await fetch("/api/community",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({overrides:n})}),r=await s.json();if(s.status===401)return sessionStorage.removeItem(Mu),cc(),i||qt("管理员登录已过期，请重新输入口令登录"),!1;if(!s.ok||!r.ok)throw new Error(r.error||"同步失败");let o=document.getElementById("edCloudStatusText");return o&&(o.textContent=`🛡️ 已同步全院 (${r.changedCount} 处修改 · ${r.updatedAt||"刚刚"})`),i||qt(`✅ 已同步到全院线上（共 ${r.changedCount} 处修改），所有访客刷新即可看到！`),!0}catch(n){return i||qt(`云端同步失败：${n.message}`),!1}finally{t&&(t.disabled=!1,t.textContent="☁️ 同步全院")}}var fs=document.getElementById("edAdminPwd"),sr=document.getElementById("btnEdAdminLogin"),Dp=document.getElementById("btnPublishCloud");async function Zp(){if(!fs)return;let i=fs.value.trim();if(!i){qt("请输入管理员口令"),fs.focus();return}sr&&(sr.disabled=!0);try{let e=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:i})}),t=await e.json();if(!e.ok||!t.ok)throw new Error(t.error||"管理员口令错误");sessionStorage.setItem(Mu,t.token),fs.value="",cc(),qt("管理员登录成功！正在将当前修改同步至全院…"),await vu(!1)}catch(e){qt(e.message||"口令验证失败"),fs.select()}finally{sr&&(sr.disabled=!1)}}sr&&(sr.onclick=Zp);fs&&fs.addEventListener("keydown",i=>{i.key==="Enter"&&(i.preventDefault(),Zp())});Dp&&(Dp.onclick=()=>vu(!1));cc();function Hp(){try{localStorage.setItem(Kl,JSON.stringify(ht))}catch{qt("本地缓存空间接近上限，建议及时点击「导出 JSON」备份")}}bp({showToast:qt});var Np=Tp({showToast:qt}),Yi=Ep({getData:()=>ht,getSelectedBuilding:fM,clearSelection:ei,saveLocal:Hp,syncCloud:(i=!1)=>vu(i),isAdminLoggedIn:()=>!!wo(),refreshCloudUI:cc,rebuildScene:Jl,showToast:qt,replaceData:i=>{ht=i,Hp(),uu(ht),Jl(),nc()},resetDefault:async()=>{if(localStorage.removeItem(Kl),wo())try{await fetch("/api/community",{method:"DELETE",headers:{Authorization:`Bearer ${wo()}`}})}catch{}ht=JSON.parse(JSON.stringify(or)),uu(ht),Jl(),nc(),Yi.renderSelectedBuilding(null),qt("已恢复默认初始全院数据")}}),Bp=new no,nu=0;function $p(){var t;requestAnimationFrame($p);let i=Math.min(.05,Bp.getDelta()),e=Bp.getElapsedTime();if(en){en.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,en.t),3);It.position.lerpVectors(en.startPos,en.endPos,n),Nt.target.lerpVectors(en.startLook,en.endLook,n),en.t>=1&&(en=null)}if(Ut==="walk"){let n=24*i,s=new k(-Math.sin(ue.yaw),0,-Math.cos(ue.yaw)),r=new k(Math.cos(ue.yaw),0,-Math.sin(ue.yaw)),o=new k;ue.keys.w&&o.add(s),ue.keys.s&&o.sub(s),ue.keys.a&&o.sub(r),ue.keys.d&&o.add(r);let a=!1;if(o.lengthSq()>0)o.normalize().multiplyScalar(n),ue.pos.add(o),ue.mesh.rotation.y=Math.atan2(o.x,o.z),a=!0;else if(ue.targetPoint){let c=ue.targetPoint.clone().sub(ue.pos),h=c.length();h<1.2?ue.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),ue.pos.add(c),ue.yaw=Math.atan2(-c.x,-c.z),ue.mesh.rotation.y=Math.atan2(c.x,c.z),a=!0)}if(ue.mesh&&ue.mesh.userData&&ue.mesh.userData.legL){let c=ue.mesh.userData,h=a?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=ht==null?void 0:ht.meta)==null?void 0:t.worldSize)||600)/2-8;if(ue.pos.x=Math.max(-l,Math.min(l,ue.pos.x)),ue.pos.z=Math.max(-l,Math.min(l,ue.pos.z)),ue.mesh&&ue.mesh.position.copy(ue.pos),ue.firstPerson){ue.fpFov+=(ue.targetFpFov-ue.fpFov)*Math.min(1,i*10),Math.abs(It.fov-ue.fpFov)>.05&&(It.fov=ue.fpFov,It.updateProjectionMatrix()),It.position.set(ue.pos.x,3.2,ue.pos.z);let c=new k(ue.pos.x-Math.sin(ue.yaw)*20,3.2+Math.sin(ue.pitch)*14,ue.pos.z-Math.cos(ue.yaw)*20);It.lookAt(c)}else{ue.camDist+=(ue.targetCamDist-ue.camDist)*Math.min(1,i*10);let c=ue.camDist,d=c*.48+1.4-ue.pitch*(c*.55);It.position.set(ue.pos.x+Math.sin(ue.yaw)*c,Math.max(2.6,d),ue.pos.z+Math.cos(ue.yaw)*c),It.lookAt(ue.pos.x,3,ue.pos.z)}}else Nt.update();for(let n of bo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,o,a,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,o=(l[1].x-l[0].x)*n.dir,a=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,m=l[g],p=l[g+1];s=m.x+(p.x-m.x)*y,r=m.z+(p.z-m.z)*y,o=(p.x-m.x)*n.dir,a=(p.z-m.z)*n.dir}let c=Math.hypot(o,a)||1,h=-a/c,d=o/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(o,a);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(GE(i,e),VE(i,e),XE(i,e),YE(i,e),$E(i,e),KE(i,e),QE(i,e),tM(i,e),aM(i,e),nu+=i,nu>.42&&Qt.smokeEmitters.length>0){nu=0;for(let n of Qt.smokeEmitters){let s=new A(new gn(2.1,1),new G({color:yu==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),ru.add(s),Yl.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=Yl.length-1;n>=0;n--){let s=Yl[n];if(s.age+=i,s.age>=s.life){ru.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),Yl.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(Qt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),Zi&&Zi.visible){let n=Zi.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,o=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,o,r)}n.needsUpdate=!0}hM(),Wt.render(On,It)}var Jp=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Jp&&document.body.classList.add("is-touch");var To=document.getElementById("hudTopleft"),ms=document.getElementById("btnHudCollapse"),iu=document.getElementById("controlTipText"),rr=document.getElementById("btnTouchGestureMode"),Up=document.getElementById("btnTouchZoomIn"),Fp=document.getElementById("btnTouchZoomOut"),Op=document.getElementById("btnTouchOverview"),mu="rotate",gu=!1;function Kp(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function jp(i=!1){let e=mu==="pan";Nt.touches=e?{ONE:bn.PAN,TWO:bn.DOLLY_ROTATE}:{ONE:bn.ROTATE,TWO:bn.DOLLY_PAN},rr&&(rr.classList.toggle("is-pan",e),rr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',rr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),iu&&(Jp||Kp()?iu.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":iu.textContent="左键点选/按住平移 · 中键旋转 · 滚轮缩放 · 右键全览"),i||qt(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Qp(i){if(Ut==="walk"){oc(i<1?-1:1);return}en=null;let e=It.position.clone().sub(Nt.target),t=Math.max(Nt.minDistance,Math.min(Nt.maxDistance,e.length()*i));e.setLength(t);let n=Nt.target.clone().add(e);en={startPos:It.position.clone(),endPos:n,startLook:Nt.target.clone(),endLook:Nt.target.clone(),t:0}}rr&&(rr.onclick=()=>{mu=mu==="rotate"?"pan":"rotate",jp(!1)});Up&&(Up.onclick=()=>Qp(.74));Fp&&(Fp.onclick=()=>Qp(1.35));Op&&(Op.onclick=()=>qp());ms&&To&&(ms.onclick=()=>{gu=!0;let i=To.classList.toggle("is-collapsed");ms.textContent=i?"☰":"✕"});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),ue.keys[e]=!0,ue.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),ue.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function Ao(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;It.aspect=t,Ut==="walk"&&ue.firstPerson||(It.fov=t<.85?52:42),It.updateProjectionMatrix(),Wt.setSize(i,e),Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),To&&(Kp()?gu||(To.classList.add("is-collapsed"),ms&&(ms.textContent="☰")):(To.classList.remove("is-collapsed"),gu=!1,ms&&(ms.textContent="☰"))),jp(!0)}window.addEventListener("resize",Ao);window.addEventListener("orientationchange",()=>{setTimeout(Ao,120),setTimeout(Ao,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",Ao);Ao();async function _M(){or=await(await fetch("./data/community.json")).json();let e=JSON.parse(JSON.stringify(or)),t=!1;try{let r=await fetch("/api/community",{cache:"no-store"});if(r.ok){let o=await r.json();if(o&&o.ok&&o.overrides){let a=o.overrides;Object.keys(a.buildings||{}).length+(a.deletedIds||[]).length>0&&(e=xM(or,a),t=!0)}}}catch{}let n=localStorage.getItem(Kl);if(n&&!t)try{ht=JSON.parse(n)}catch{ht=e}else if(ht=e,t)try{localStorage.setItem(Kl,JSON.stringify(ht))}catch{}uu(ht),Jl(),OE(),lM(),nc(),lc();let s=document.getElementById("loadingMask");s&&(s.style.display="none"),$p()}_M().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});EM();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
