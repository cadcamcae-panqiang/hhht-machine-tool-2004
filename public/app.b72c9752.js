(()=>{var Li=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Jp=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=Ns("canvas");return i.style.display="block",i}function mh(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=qd(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=qd(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _r(...i){let e=i.join(" ");e in Au||(Au[e]=!0,nt(...i))}function Yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function Qp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function em(i,e,t){return i!==e?(t-i)/(e-i):0}function Er(i,e,t){return(1-t)*i+t*e}function tm(i,e,t,n){return Er(i,e,1-Math.exp(-t*n))}function nm(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function om(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function lm(i){i!==void 0&&(Cu=i);let e=Cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*Is}function hm(i){return i*Us}function um(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jd(i,e){if(e.constructor===Float32Array)return i;let t=yh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function pm(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:e,whitePoint:n,transfer:wr,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Iu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function cc(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}function dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Pm(i,e,t,n,s,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:i}}function Vo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Fo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,ko);let h=Pm(i,e,t,n,Fo,Oo,ko,Vu);if(h){let d=new G;yi.getBarycoord(Vu,Fo,Oo,ko,d),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,c,d,new ve)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,l,c,d,new ve)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,c,d,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new G,materialIndex:0};yi.getNormal(Fo,Oo,ko,u.normal),h.face=u,h.barycoord=d}return h}function qo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ma.fromBufferAttribute(a,s),va.fromBufferAttribute(a,r),t.distanceSqToSegment(Ma,va,Tc,qu)>n)return;Tc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tc);if(!(c<e.near||c>e.far))return{distance:c,point:qu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Ju(i,e,t,n,s,r,o){let a=Bc.distanceSqToPoint(i);if(a<t){let l=new G;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Eh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Qu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lm(i,e){let t=1-i;return t*t*e}function Dm(i,e){return 2*(1-i)*i*e}function Hm(i,e){return i*i*e}function Mr(i,e,t,n){return Lm(i,e)+Dm(i,t)+Hm(i,n)}function Nm(i,e){let t=1-i;return t*t*t*e}function Bm(i,e){let t=1-i;return 3*t*t*i*e}function Um(i,e){return 3*(1-i)*i*i*e}function Fm(i,e){return i*i*i*e}function vr(i,e,t,n,s){return Nm(i,e)+Bm(i,t)+Um(i,n)+Fm(i,s)}function Om(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=jd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Gr(r,o,t,a,l,c,0),o}function jd(i,e,t,n,s){let r;if(s===t0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=ed(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=ed(o/n|0,i[o],i[o+1],r);return r&&Xs(r,r.next)&&(Vr(r),r=r.next),r}function ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&$m(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gm(i,n,s,r):km(i)){e.push(l.i,i.i,c.i),Vr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zm(ss(i),e),Gr(i,e,t,n,s,r,2)):o===2&&Vm(i,e,t,n,s,r):Gr(ss(i),e,t,n,s,r,1);break}}}function km(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&yr(s,a,r,l,o,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gm(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),y=Math.max(a,l,c),m=Math.max(h,d,u),p=Fc(f,g,e,t,n),E=Fc(y,m,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=E;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&yr(a,h,l,d,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&yr(a,h,l,d,c,u,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&yr(a,h,l,d,c,u,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Xs(n,s)&&ef(n,t,t.next,s)&&zr(n,s)&&zr(s,n)&&(e.push(n.i,t.i,s.i),Vr(t),Vr(t.next),t=i=s),t=t.next}while(t!==i);return ss(t)}function Vm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=tf(o,a);o=ss(o,o.next),l=ss(l,l.next),Gr(o,e,t,n,s,r,0),Gr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=jd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Km(c))}s.sort(Xm);for(let r=0;r<s.length;r++)t=qm(s[r],t);return t}function Xm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function qm(i,e){let t=Ym(i,e);if(!t)return e;let n=tf(t,i);return ss(n,n.next),ss(t,t.next)}function Ym(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);zr(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Zm(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Zm(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function $m(i,e,t,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Km(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function yr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qd(i,e,t,n,s,r,o,a)}function jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qm(i,e)&&(zr(i,e)&&zr(e,i)&&e0(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Xs(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function ef(i,e,t,n){let s=Qo(Gt(i,e,t)),r=Qo(Gt(i,e,n)),o=Qo(Gt(t,n,i)),a=Qo(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||o===0&&jo(t,i,n)||a===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function Qm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function zr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function e0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tf(i,e){let t=Oc(i.i,i.x,i.y),n=Oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ed(i,e,t,n){let s=Oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function t0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function i0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function s0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(id(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let s in n)e[s]=n[s]}return e}function id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}function Rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function l0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function c0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=sf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=l0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function od(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function dd(i,e){return i.distance-e.distance}function Vc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vc(r[o],e,t,!0)}}function Sh(i,e,t,n){let s=y0(n);switch(t){case lh:return i*e;case hh:return i*e/s.components*s.byteLength;case el:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case tl:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case nl:return i*e*4/s.components*s.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:case ol:return Math.max(i,16)*Math.max(e,8)/4;case il:case rl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ll:case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cl:case ho:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Al:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uo:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case Sn:case sh:return{byteLength:1,components:1};case js:case rh:case Jn:return{byteLength:2,components:1};case ja:case Qa:return{byteLength:2,components:4};case Zn:case Ka:case $n:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Yn,En,fd,Xc,pd,io,qa,$s,Vi,Mn,Zt,rs,Js,qc,Yc,Zc,md,os,gd,xd,yd,_d,Ed,Md,vd,bd,$c,Jc,Sd,wd,Td,Rd,Ad,Cd,Pd,Id,Ld,aa,la,ca,Ds,ha,ua,da,fa,Ya,Dd,Hd,ri,Kc,jc,Qc,so,eh,th,nh,ih,as,Ks,Za,$a,ni,vn,pa,rn,Nd,ro,_n,Ja,wi,Sn,sh,rh,js,Ka,Zn,$n,Jn,ja,Qa,ls,oh,ah,lh,ch,Kn,Ei,Ti,hh,el,Wi,tl,nl,oo,ao,lo,co,il,sl,rl,ol,al,ll,cl,hl,ul,ho,dl,fl,pl,ml,gl,xl,yl,_l,El,Ml,vl,bl,Sl,wl,Tl,Rl,Al,Cl,Pl,Il,uo,Ll,br,ma,sa,Lc,Dc,Hc,Nc,Bd,Dl,Ud,Ri,pt,Sr,wr,wt,ra,Fd,Od,kd,Gd,uh,zd,Vd,dh,fh,Wd,ph,kn,Hs,Au,Bs,Zd,qn,hn,Cu,Is,Us,_h,wh,ve,Ln,Th,G,ac,Pu,Rh,ot,lc,Iu,Lu,_t,xs,ga,mm,Fs,gm,hc,dn,Ah,Ft,xa,Dn,Tr,ya,Xa,Ct,ys,Vn,xm,ym,Di,Ao,Cn,Du,Hu,Mi,Os,_m,Nu,_s,fi,Co,fr,Em,Mm,Bu,Uu,Fu,Ou,vm,Es,uc,on,Fe,bm,ks,Kd,Hi,Po,et,un,Rr,Ar,Wn,pi,fc,mi,Ms,vs,ku,pc,mc,gc,xc,yc,_c,yi,vi,gi,Xn,Io,bs,Ss,ws,Ni,Bi,Qi,pr,Lo,Do,es,Yt,Ho,Sm,sn,Cr,Pr,Mt,wm,mr,Mc,Fi,Tm,On,vc,Ts,Pn,gr,nn,zt,bc,Rm,Am,In,Cm,ii,xi,Sc,No,Bo,bi,Ot,Gu,ts,Uo,zu,Fo,Oo,ko,wc,Go,Vu,zo,A,_a,ns,Im,Wo,Oi,Wu,Ea,is,Ma,va,Xu,xr,Xo,Tc,qu,ba,Yu,Zu,Gs,zs,$u,Bc,Yo,Zo,Ir,Lr,Tt,Si,Dr,Hr,ee,pe,fn,Sa,pn,$o,Jo,Rc,Ko,Nr,Hn,Vs,wa,Ku,ju,Ac,Cc,Pc,Ws,Br,Ta,Ur,Ra,Fr,Aa,Or,Uc,Ca,kr,mn,kc,ti,Nn,n0,Pt,Wr,Xr,lt,bn,nf,o0,a0,si,Pa,z,Ia,La,ki,Da,Ha,Na,Ba,Bn,Gi,Ua,Fa,Oa,qr,zi,ka,oa,Ga,rf,qs,As,za,Yr,Zr,$r,Ic,ad,ld,Va,ta,na,ei,Jr,Ui,cd,hd,yn,Kr,Gc,jr,Cs,Ps,Ys,Wa,vh,h0,bh,u0,d0,f0,p0,m0,g0,x0,zc,Bt,hM,ud,Qr,eo,Zs,Ch,Wc,ia,to,no,Ph=Li(()=>{Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},En={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fd=0,Xc=1,pd=2,io=1,qa=2,$s=3,Vi=0,Mn=1,Zt=2,rs=0,Js=1,qc=2,Yc=3,Zc=4,md=5,os=100,gd=101,xd=102,yd=103,_d=104,Ed=200,Md=201,vd=202,bd=203,$c=204,Jc=205,Sd=206,wd=207,Td=208,Rd=209,Ad=210,Cd=211,Pd=212,Id=213,Ld=214,aa=0,la=1,ca=2,Ds=3,ha=4,ua=5,da=6,fa=7,Ya=0,Dd=1,Hd=2,ri=0,Kc=1,jc=2,Qc=3,so=4,eh=5,th=6,nh=7,ih=300,as=301,Ks=302,Za=303,$a=304,ni=1e3,vn=1001,pa=1002,rn=1003,Nd=1004,ro=1005,_n=1006,Ja=1007,wi=1008,Sn=1009,sh=1010,rh=1011,js=1012,Ka=1013,Zn=1014,$n=1015,Jn=1016,ja=1017,Qa=1018,ls=1020,oh=35902,ah=35899,lh=1021,ch=1022,Kn=1023,Ei=1026,Ti=1027,hh=1028,el=1029,Wi=1030,tl=1031,nl=1033,oo=33776,ao=33777,lo=33778,co=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37488,ul=37489,ho=37490,dl=37491,fl=37808,pl=37809,ml=37810,gl=37811,xl=37812,yl=37813,_l=37814,El=37815,Ml=37816,vl=37817,bl=37818,Sl=37819,wl=37820,Tl=37821,Rl=36492,Al=36494,Cl=36495,Pl=36283,Il=36284,uo=36285,Ll=36286,br=2300,ma=2301,sa=2302,Lc=2303,Dc=2400,Hc=2401,Nc=2402,Bd=3200,Dl=0,Ud=1,Ri="",pt="srgb",Sr="srgb-linear",wr="linear",wt="srgb",ra=7680,Fd=519,Od=512,kd=513,Gd=514,uh=515,zd=516,Vd=517,dh=518,fh=519,Wd=35044,ph="300 es",kn=2e3,Hs=2001;Au={},Bs=null;Zd={[aa]:aa,[ca]:da,[ha]:ha,[Ds]:ua,[la]:la,[da]:ca,[fa]:fa,[ua]:Ds},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,Is=Math.PI/180,Us=180/Math.PI;_h={DEG2RAD:Is,RAD2DEG:Us,generateUUID:cs,clamp:ft,euclideanModulo:gh,mapLinear:Qp,inverseLerp:em,lerp:Er,damp:tm,pingpong:nm,smoothstep:im,smootherstep:sm,randInt:rm,randFloat:om,randFloatSpread:am,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:um,ceilPowerOfTwo:dm,floorPowerOfTwo:xh,setQuaternionFromProperEuler:fm,normalize:Jd,denormalize:$d},wh=class wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wh.prototype.isVector2=!0;ve=wh,Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let E=Math.acos(m),M=Math.sin(E);p=Math.sin(p*E)/M,a=Math.sin(a*E)/M,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+y*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+y*a;let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;G=Th,ac=new G,Pu=new Ln,Rh=class Rh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],E=s[1],M=s[4],_=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*y+a*E+l*b,r[3]=o*m+a*M+l*S,r[6]=o*p+a*_+l*x,r[1]=c*y+h*E+d*b,r[4]=c*m+h*M+d*S,r[7]=c*p+h*_+d*x,r[2]=u*y+f*E+g*b,r[5]=u*m+f*M+g*S,r[8]=u*p+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(a*n-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(e,t)),this}rotate(e){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;ot=Rh,lc=new ot,Iu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t=pm();ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Ns("canvas")),xs.width=e.width,xs.height=e.height;let s=xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};gm=0,hc=new G,dn=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vn,s=vn,r=_n,o=wi,a=Kn,l=Sn,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=cs(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ni:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ni:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=ih;dn.DEFAULT_ANISOTROPY=1;Ah=class Ah{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,b=(p+1)/2,S=(h+u)/4,x=(d+y)/4,v=(g+m)/4;return M>_&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=v/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(d-y)/E,this.z=(u-h)/E,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ah.prototype.isVector4=!0;Ft=Ah,xa=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ya=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Xa=class Xa{constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),o=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,y=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,y=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,ym)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Di.crossVectors(n,Cn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Di.crossVectors(n,Cn)),Di.normalize(),Ao.crossVectors(Cn,Di),s[0]=Di.x,s[4]=Ao.x,s[8]=Cn.x,s[1]=Di.y,s[5]=Ao.y,s[9]=Cn.y,s[2]=Di.z,s[6]=Ao.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],E=n[3],M=n[7],_=n[11],b=n[15],S=s[0],x=s[4],v=s[8],P=s[12],w=s[1],D=s[5],B=s[9],k=s[13],I=s[2],O=s[6],q=s[10],U=s[14],H=s[3],T=s[7],L=s[11],F=s[15];return r[0]=o*S+a*w+l*I+c*H,r[4]=o*x+a*D+l*O+c*T,r[8]=o*v+a*B+l*q+c*L,r[12]=o*P+a*k+l*U+c*F,r[1]=h*S+d*w+u*I+f*H,r[5]=h*x+d*D+u*O+f*T,r[9]=h*v+d*B+u*q+f*L,r[13]=h*P+d*k+u*U+f*F,r[2]=g*S+y*w+m*I+p*H,r[6]=g*x+y*D+m*O+p*T,r[10]=g*v+y*B+m*q+p*L,r[14]=g*P+y*k+m*U+p*F,r[3]=E*S+M*w+_*I+b*H,r[7]=E*x+M*D+_*O+b*T,r[11]=E*v+M*B+_*q+b*L,r[15]=E*P+M*k+_*U+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],E=l*f-c*u,M=a*f-c*d,_=a*u-l*d,b=o*f-c*h,S=o*u-l*h,x=o*d-a*h;return t*(y*E-m*M+p*_)-n*(g*E-m*b+p*S)+s*(g*M-y*b+p*x)-r*(g*_-y*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],E=t*a-n*o,M=t*l-s*o,_=t*c-r*o,b=n*l-s*a,S=n*c-r*a,x=s*c-r*l,v=h*y-d*g,P=h*m-u*g,w=h*p-f*g,D=d*m-u*y,B=d*p-f*y,k=u*p-f*m,I=E*k-M*B+_*D+b*w-S*P+x*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/I;return e[0]=(a*k-l*B+c*D)*O,e[1]=(s*B-n*k-r*D)*O,e[2]=(y*x-m*S+p*b)*O,e[3]=(u*S-d*x-f*b)*O,e[4]=(l*w-o*k-c*P)*O,e[5]=(t*k-s*w+r*P)*O,e[6]=(m*_-g*x-p*M)*O,e[7]=(h*x-u*_+f*M)*O,e[8]=(o*B-a*w+c*v)*O,e[9]=(n*w-t*B-r*v)*O,e[10]=(g*S-y*_+p*E)*O,e[11]=(d*_-h*S-f*E)*O,e[12]=(a*P-o*D-l*v)*O,e[13]=(t*D-n*P+s*v)*O,e[14]=(y*M-g*b-m*E)*O,e[15]=(h*b-d*M+u*E)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,y=o*h,m=o*d,p=a*d,E=l*c,M=l*h,_=l*d,b=n.x,S=n.y,x=n.z;return s[0]=(1-(y+p))*b,s[1]=(f+_)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-_)*S,s[5]=(1-(u+p))*S,s[6]=(m+E)*S,s[7]=0,s[8]=(g+M)*x,s[9]=(m-E)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ys.set(s[0],s[1],s[2]).length(),a=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Vn.copy(this);let c=1/o,h=1/a,d=1/l;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(l)g=r/(o-r),y=o*r/(o-r);else if(a===kn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Hs)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(l)g=1/(o-r),y=o/(o-r);else if(a===kn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Hs)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Xa.prototype.isMatrix4=!0;Ct=Xa,ys=new G,Vn=new Ct,xm=new G(0,0,0),ym=new G(1,1,1),Di=new G,Ao=new G,Cn=new G,Du=new Ct,Hu=new Ln,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Nu=new G,_s=new Ln,fi=new Ct,Co=new G,fr=new G,Em=new G,Mm=new Ln,Bu=new G(1,0,0),Uu=new G(0,1,0),Fu=new G(0,0,1),Ou={type:"added"},vm={type:"removed"},Es={type:"childadded",child:null},uc={type:"childremoved",child:null},on=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Mi,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ot}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(fr,Co,this.up):fi.lookAt(Co,fr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(fi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Es.child=e,this.dispatchEvent(Es),Es.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),uc.child=e,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new G(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fe=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Po={h:0,s:0,l:0};et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=gh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=dc(o,r,e+1/3),this.g=dc(o,r,e),this.b=dc(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Kd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return _t.workingToColorSpace(un.copy(this),e),Math.round(ft(un.r*255,0,255))*65536+Math.round(ft(un.g*255,0,255))*256+Math.round(ft(un.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=pt){_t.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Po);let n=Er(Hi.h,Po.h,t),s=Er(Hi.s,Po.s,t),r=Er(Hi.l,Po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new et;et.NAMES=Kd;Rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ar=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new G,pi=new G,fc=new G,mi=new G,Ms=new G,vs=new G,ku=new G,pc=new G,mc=new G,gc=new G,xc=new Ft,yc=new Ft,_c=new Ft,yi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wn.subVectors(s,t),pi.subVectors(n,t),fc.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(pi),l=Wn.dot(fc),c=pi.dot(pi),h=pi.dot(fc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xc.setScalar(0),yc.setScalar(0),_c.setScalar(0),xc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),pi.subVectors(e,t),Wn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Wn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ms.subVectors(s,n),vs.subVectors(r,n),pc.subVectors(e,n);let l=Ms.dot(pc),c=vs.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let h=Ms.dot(mc),d=vs.dot(mc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ms,o);gc.subVectors(e,r);let f=Ms.dot(gc),g=vs.dot(gc);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(vs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ku.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(ku,a);let p=1/(m+y+u);return o=y*p,a=u*p,t.copy(n).addScaledVector(Ms,o).addScaledVector(vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Lo.subVectors(this.max,pr),bs.subVectors(e.a,pr),Ss.subVectors(e.b,pr),ws.subVectors(e.c,pr),Ni.subVectors(Ss,bs),Bi.subVectors(ws,Ss),Qi.subVectors(bs,ws);let t=[0,-Ni.z,Ni.y,0,-Bi.z,Bi.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Bi.z,0,-Bi.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Bi.y,Bi.x,0,-Qi.y,Qi.x,0];return!Ec(t,bs,Ss,ws,Lo)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,bs,Ss,ws,Lo))?!1:(Do.crossVectors(Ni,Bi),t=[Do.x,Do.y,Do.z],Ec(t,bs,Ss,ws,Lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new G,new G,new G,new G,new G,new G,new G,new G],Xn=new G,Io=new vi,bs=new G,Ss=new G,ws=new G,Ni=new G,Bi=new G,Qi=new G,pr=new G,Lo=new G,Do=new G,es=new G;Yt=new G,Ho=new ve,Sm=0,sn=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wd,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?yh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}},Cr=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Pr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Mt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=new vi,mr=new G,Mc=new G,Fi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Mc)),this.expandByPoint(mr.copy(e.center).sub(Mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tm=0,On=new Ct,vc=new on,Ts=new G,Pn=new vi,gr=new vi,nn=new G,zt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?Pr:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Pn.min,gr.min),Pn.expandByPoint(nn),nn.addVectors(Pn.max,gr.max),Pn.expandByPoint(nn)):(Pn.expandByPoint(gr.min),Pn.expandByPoint(gr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)nn.fromBufferAttribute(a,c),l&&(Ts.fromBufferAttribute(e,c),nn.add(Ts)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let h=new G,d=new G,u=new G,f=new ve,g=new ve,y=new ve,m=new G,p=new G;function E(P,w,D){c[P]=c[w]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let B=1/(g.x*y.y-y.x*g.y);isFinite(B)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(B),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(B),a[P].add(m),a[w].add(m),a[D].add(m),l[P].add(p),l[w].add(p),l[D].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let D=M[P],B=D.start,k=D.count;for(let I=B,O=B+k;I<O;I+=3)E(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new G,b=new G,S=new G,x=new G;function v(P){S.fromBufferAttribute(s,P),x.copy(S);let w=a[P];_.copy(w),_.sub(S.multiplyScalar(S.dot(w))).normalize(),b.crossVectors(x,w);let B=b.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,B)}for(let P=0,w=n.count;P<w;++P)c[P]&&v(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,d=new G;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new sn(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bc=new G,Rm=new G,Am=new ot,In=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bc.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Am.getNormalMatrix(e),s=this.coplanarPoint(bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cm=0,ii=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Js,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xi=new G,Sc=new G,No=new G,Bo=new G,bi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Bo.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=Bo.dot(this.direction),l=-Bo.dot(No),c=Bo.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sc).addScaledVector(No,u),f}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,E=n.y-o.y,M=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(h),x,v,P,w,D,B,k,I,O,q,U,H;if(_>=b&&_>=S?(P=l,B=d,O=g,H=p,l>=0?(x=c,v=h,w=u,D=f,k=y,I=m,q=E,U=M):(x=h,v=c,w=f,D=u,k=m,I=y,q=M,U=E)):b>=S?(P=c,B=u,O=y,H=E,c>=0?(x=h,v=l,w=f,D=d,k=m,I=g,q=M,U=p):(x=l,v=h,w=d,D=f,k=g,I=m,q=p,U=M)):(P=h,B=f,O=m,H=M,h>=0?(x=l,v=c,w=d,D=u,k=g,I=y,q=p,U=E):(x=c,v=l,w=u,D=d,k=y,I=g,q=E,U=p)),P===0)return null;let T=x/P,L=v/P,F=1/P,X=w-T*B,me=D-L*B,Y=k-T*O,re=I-L*O,ue=q-T*H,be=U-L*H,J=ue*re-be*Y,de=X*be-me*ue,Ie=Y*me-re*X;if(s){if(J<0||de<0||Ie<0)return null}else if((J<0||de<0||Ie<0)&&(J>0||de>0||Ie>0))return null;let Re=J+de+Ie;if(Re===0)return null;let Se=F*(J*B+de*O+Ie*H);return(Re>0?Se<0:Se>0)?null:this.at(Se/Re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ya,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gu=new Ct,ts=new bi,Uo=new Fi,zu=new G,Fo=new G,Oo=new G,ko=new G,wc=new G,Go=new G,Vu=new G,zo=new G,A=class extends on{constructor(e=new zt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(wc.fromBufferAttribute(d,e),o?Go.addScaledVector(wc,h):Go.addScaledVector(wc.sub(t),h))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Uo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Uo,zu)===null||ts.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),ts.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,b=M;_<b;_+=3){let S=a.getX(_),x=a.getX(_+1),v=a.getX(_+2);s=Vo(this,p,e,n,c,h,d,S,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Vo(this,o,e,n,c,h,d,E,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=o[m.materialIndex],E=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=E,b=M;_<b;_+=3){let S=_,x=_+1,v=_+2;s=Vo(this,p,e,n,c,h,d,S,x,v),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let E=m,M=m+1,_=m+2;s=Vo(this,o,e,n,c,h,d,E,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};_a=class extends dn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,h=rn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ns=new Fi,Im=new ve(.5,.5),Wo=new G,Oi=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],E=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,p-g,b-E).normalize(),s[1].setComponents(c+o,f+h,p+g,b+E).normalize(),s[2].setComponents(c+a,f+d,p+y,b+M).normalize(),s[3].setComponents(c-a,f-d,p-y,b-M).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,f-u,p-m,b-_).normalize();else if(s[4].setComponents(c-l,f-u,p-m,b-_).normalize(),t===kn)s[5].setComponents(c+l,f+u,p+m,b+_).normalize();else if(t===Hs)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Im.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wo.x=s.normal.x>0?e.max.x:e.min.x,Wo.y=s.normal.y>0?e.max.y:e.min.y,Wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new Ct,Ea=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},is=class extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new G,va=new G,Xu=new Ct,xr=new bi,Xo=new Fi,Tc=new G,qu=new G,ba=class extends on{constructor(e=new zt,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ma.fromBufferAttribute(t,s-1),va.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(va);e.setAttribute("lineDistance",new Mt(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;Xu.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Xu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),E=h.getX(y+1),M=qo(this,e,xr,l,p,E,y);M&&t.push(M)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=qo(this,e,xr,l,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=c){let p=qo(this,e,xr,l,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=qo(this,e,xr,l,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Yu=new G,Zu=new G,Gs=class extends ba{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yu.fromBufferAttribute(t,s),Zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo(Zu);e.setAttribute("lineDistance",new Mt(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zs=class extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new Ct,Bc=new bi,Yo=new Fi,Zo=new G,Ir=class extends on{constructor(e=new zt,t=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(s),Yo.radius+=r,e.ray.intersectsSphere(Yo)===!1)return;$u.copy(s).invert(),Bc.copy(e.ray).applyMatrix4($u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);Zo.fromBufferAttribute(d,m),Ju(Zo,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,y=f;g<y;g++)Zo.fromBufferAttribute(d,g),Ju(Zo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Lr=class extends dn{constructor(e=[],t=as,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tt=class extends dn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class extends dn{constructor(e,t,n=Zn,s,r,o,a=rn,l=rn,c,h=Ei,d=1){if(h!==Ei&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dr=class extends Si{constructor(e,t=Zn,n=as,s,r,o=rn,a=rn,l,c=Ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hr=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ee=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,m,p,E,M,_,b,S,x,v,P){let w=_/x,D=b/v,B=_/2,k=b/2,I=S/2,O=x+1,q=v+1,U=0,H=0,T=new G;for(let L=0;L<q;L++){let F=L*D-k;for(let X=0;X<O;X++){let me=X*w-B;T[y]=me*E,T[m]=F*M,T[p]=I,c.push(T.x,T.y,T.z),T[y]=0,T[m]=0,T[p]=S>0?1:-1,h.push(T.x,T.y,T.z),d.push(X/x),d.push(1-L/v),U+=1}}for(let L=0;L<v;L++)for(let F=0;F<x;F++){let X=u+F+O*L,me=u+F+O*(L+1),Y=u+(F+1)+O*(L+1),re=u+(F+1)+O*L;l.push(X,me,re),l.push(me,Y,re),H+=6}a.addGroup(f,H,P),f+=H,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pe=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=n/2,p=0;E(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function E(){let _=new G,b=new G,S=0,x=(t-e)/n;for(let v=0;v<=r;v++){let P=[],w=v/r,D=w*(t-e)+e;for(let B=0;B<=s;B++){let k=B/s,I=k*l+a,O=Math.sin(I),q=Math.cos(I);b.x=D*O,b.y=-w*n+m,b.z=D*q,d.push(b.x,b.y,b.z),_.set(O,x,q).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-w),P.push(g++)}y.push(P)}for(let v=0;v<s;v++)for(let P=0;P<r;P++){let w=y[P][v],D=y[P+1][v],B=y[P+1][v+1],k=y[P][v+1];(e>0||P!==0)&&(h.push(w,D,k),S+=3),(t>0||P!==r-1)&&(h.push(D,B,k),S+=3)}c.addGroup(p,S,0),p+=S}function M(_){let b=g,S=new ve,x=new G,v=0,P=_===!0?e:t,w=_===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let I=B/s*l+a,O=Math.cos(I),q=Math.sin(I);x.x=P*q,x.y=m*w,x.z=P*O,d.push(x.x,x.y,x.z),u.push(0,w,0),S.x=O*.5+.5,S.y=q*.5*w+.5,f.push(S.x,S.y),g++}for(let B=0;B<s;B++){let k=b+B,I=D+B;_===!0?h.push(I,I+1,k):h.push(I+1,I,k),v+=3}c.addGroup(p,v,_===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fn=class i extends pe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let M=new G,_=new G,b=new G;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],_),f(t[S+2],b),l(M,_,b,E)}function l(E,M,_,b){let S=b+1,x=[];for(let v=0;v<=S;v++){x[v]=[];let P=E.clone().lerp(_,v/S),w=M.clone().lerp(_,v/S),D=S-v;for(let B=0;B<=D;B++)B===0&&v===S?x[v][B]=P:x[v][B]=P.clone().lerp(w,B/D)}for(let v=0;v<S;v++)for(let P=0;P<2*(S-v)-1;P++){let w=Math.floor(P/2);P%2===0?(u(x[v][w+1]),u(x[v+1][w]),u(x[v][w])):(u(x[v][w+1]),u(x[v+1][w+1]),u(x[v+1][w]))}}function c(E){let M=new G;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(E),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let E=new G;for(let M=0;M<r.length;M+=3){E.x=r[M+0],E.y=r[M+1],E.z=r[M+2];let _=m(E)/2/Math.PI+.5,b=p(E)/Math.PI+.5;o.push(_,1-b)}g(),d()}function d(){for(let E=0;E<o.length;E+=6){let M=o[E+0],_=o[E+2],b=o[E+4],S=Math.max(M,_,b),x=Math.min(M,_,b);S>.9&&x<.1&&(M<.2&&(o[E+0]+=1),_<.2&&(o[E+2]+=1),b<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function f(E,M){let _=E*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function g(){let E=new G,M=new G,_=new G,b=new G,S=new ve,x=new ve,v=new ve;for(let P=0,w=0;P<r.length;P+=9,w+=6){E.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),S.set(o[w+0],o[w+1]),x.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),b.copy(E).add(M).add(_).divideScalar(3);let D=m(b);y(S,w+0,E,D),y(x,w+2,M,D),y(v,w+4,_,D)}}function y(E,M,_,b){b<0&&E.x===1&&(o[M]=E.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},pn=class i extends Sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$o=new G,Jo=new G,Rc=new G,Ko=new yi,Nr=class extends zt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Is*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:m,c:p}=Ko;if(y.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Ko.getNormal(Rc),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let E=0;E<3;E++){let M=(E+1)%3,_=d[E],b=d[M],S=Ko[h[E]],x=Ko[h[M]],v=`${_}_${b}`,P=`${b}_${_}`,w=u.get(P);w?(Rc.dot(w.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(x.x,x.y,x.z)),u.set(P,null)):u.has(v)||u.set(v,{index0:c[E],index1:c[M],normal:Rc.clone()})}}for(let g of u.values())if(g){let{index0:y,index1:m}=g;$o.fromBufferAttribute(a,y),Jo.fromBufferAttribute(a,m),f.push($o.x,$o.y,$o.z),f.push(Jo.x,Jo.y,Jo.z)}this.setAttribute("position",new Mt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ve:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],o=[],a=new G,l=new Ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vs=class extends Hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wa=class extends Vs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ku=new G,ju=new G,Ac=new Eh,Cc=new Eh,Pc=new Eh,Ws=class extends Hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ju.subVectors(s[0],s[1]).add(s[0]),c=ju);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ku.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ku),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ac.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),Cc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),Pc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Cc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Pc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Ac.calc(l),Cc.calc(l),Pc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Br=class extends Hn{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends Hn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(e,s.x,r.x,o.x,a.x),vr(e,s.y,r.y,o.y,a.y),vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends Hn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Hn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends Hn{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Hn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Mr(e,s.x,r.x,o.x),Mr(e,s.y,r.y,o.y),Mr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qu(a,l.x,c.x,h.x,d.x),Qu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:wa,CatmullRomCurve3:Ws,CubicBezierCurve:Br,CubicBezierCurve3:Ta,EllipseCurve:Vs,LineCurve:Ur,LineCurve3:Ra,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Aa,SplineCurve:Or}),Ca=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},kr=class extends Ca{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ur(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fr(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Br(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Or(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Vs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mn=class extends kr{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new kr().fromJSON(s))}return this}};kc=class{static triangulate(e,t,n=2){return Om(e,t,n)}},ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];td(e),nd(n,e);let o=e.length;t.forEach(td);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,nd(n,t[l]);let a=kc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Nn=class i extends zt{constructor(e=new mn([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:n0,M,_=!1,b,S,x,v;if(p){M=p.getSpacedPoints(h),_=!0,u=!1;let ne=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(h,ne),S=new G,x=new G,v=new G}u||(m=0,f=0,g=0,y=0);let P=a.extractPoints(c),w=P.shape,D=P.holes;if(!ti.isClockWise(w)){w=w.reverse();for(let ne=0,K=D.length;ne<K;ne++){let $=D[ne];ti.isClockWise($)&&(D[ne]=$.reverse())}}function k(ne){let $=10000000000000001e-36,ge=ne[0];for(let oe=1;oe<=ne.length;oe++){let Ne=oe%ne.length,Ae=ne[Ne],Ye=Ae.x-ge.x,Ve=Ae.y-ge.y,Xe=Ye*Ye+Ve*Ve,W=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ge.x),Math.abs(ge.y)),st=$*W*W;if(Xe<=st){ne.splice(Ne,1),oe--;continue}ge=Ae}}k(w),D.forEach(k);let I=D.length,O=w;for(let ne=0;ne<I;ne++){let K=D[ne];w=w.concat(K)}function q(ne,K,$){return K||rt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(K,$)}let U=w.length;function H(ne,K,$){let ge,oe,Ne,Ae=ne.x-K.x,Ye=ne.y-K.y,Ve=$.x-ne.x,Xe=$.y-ne.y,W=Ae*Ae+Ye*Ye,st=Ae*Xe-Ye*Ve;if(Math.abs(st)>Number.EPSILON){let ze=Math.sqrt(W),it=Math.sqrt(Ve*Ve+Xe*Xe),ye=K.x-Ye/ze,Et=K.y+Ae/ze,We=$.x-Xe/it,Qe=$.y+Ve/it,N=((We-ye)*Xe-(Qe-Et)*Ve)/(Ae*Xe-Ye*Ve);ge=ye+Ae*N-ne.x,oe=Et+Ye*N-ne.y;let R=ge*ge+oe*oe;if(R<=2)return new ve(ge,oe);Ne=Math.sqrt(R/2)}else{let ze=!1;Ae>Number.EPSILON?Ve>Number.EPSILON&&(ze=!0):Ae<-Number.EPSILON?Ve<-Number.EPSILON&&(ze=!0):Math.sign(Ye)===Math.sign(Xe)&&(ze=!0),ze?(ge=-Ye,oe=Ae,Ne=Math.sqrt(W)):(ge=Ae,oe=Ye,Ne=Math.sqrt(W/2))}return new ve(ge/Ne,oe/Ne)}let T=[];for(let ne=0,K=O.length,$=K-1,ge=ne+1;ne<K;ne++,$++,ge++)$===K&&($=0),ge===K&&(ge=0),T[ne]=H(O[ne],O[$],O[ge]);let L=[],F,X=T.concat();for(let ne=0,K=I;ne<K;ne++){let $=D[ne];F=[];for(let ge=0,oe=$.length,Ne=oe-1,Ae=ge+1;ge<oe;ge++,Ne++,Ae++)Ne===oe&&(Ne=0),Ae===oe&&(Ae=0),F[ge]=H($[ge],$[Ne],$[Ae]);L.push(F),X=X.concat(F)}let me;if(m===0)me=ti.triangulateShape(O,D);else{let ne=[],K=[];for(let $=0;$<m;$++){let ge=$/m,oe=f*Math.cos(ge*Math.PI/2),Ne=g*Math.sin(ge*Math.PI/2)+y;for(let Ae=0,Ye=O.length;Ae<Ye;Ae++){let Ve=q(O[Ae],T[Ae],Ne);de(Ve.x,Ve.y,-oe),ge===0&&ne.push(Ve)}for(let Ae=0,Ye=I;Ae<Ye;Ae++){let Ve=D[Ae];F=L[Ae];let Xe=[];for(let W=0,st=Ve.length;W<st;W++){let ze=q(Ve[W],F[W],Ne);de(ze.x,ze.y,-oe),ge===0&&Xe.push(ze)}ge===0&&K.push(Xe)}}me=ti.triangulateShape(ne,K)}let Y=me.length,re=g+y;for(let ne=0;ne<U;ne++){let K=u?q(w[ne],X[ne],re):w[ne];_?(x.copy(b.normals[0]).multiplyScalar(K.x),S.copy(b.binormals[0]).multiplyScalar(K.y),v.copy(M[0]).add(x).add(S),de(v.x,v.y,v.z)):de(K.x,K.y,0)}for(let ne=1;ne<=h;ne++)for(let K=0;K<U;K++){let $=u?q(w[K],X[K],re):w[K];_?(x.copy(b.normals[ne]).multiplyScalar($.x),S.copy(b.binormals[ne]).multiplyScalar($.y),v.copy(M[ne]).add(x).add(S),de(v.x,v.y,v.z)):de($.x,$.y,d/h*ne)}for(let ne=m-1;ne>=0;ne--){let K=ne/m,$=f*Math.cos(K*Math.PI/2),ge=g*Math.sin(K*Math.PI/2)+y;for(let oe=0,Ne=O.length;oe<Ne;oe++){let Ae=q(O[oe],T[oe],ge);de(Ae.x,Ae.y,d+$)}for(let oe=0,Ne=D.length;oe<Ne;oe++){let Ae=D[oe];F=L[oe];for(let Ye=0,Ve=Ae.length;Ye<Ve;Ye++){let Xe=q(Ae[Ye],F[Ye],ge);_?de(Xe.x,Xe.y+M[h-1].y,M[h-1].x+$):de(Xe.x,Xe.y,d+$)}}}ue(),be();function ue(){let ne=s.length/3;if(u){let K=0,$=U*K;for(let ge=0;ge<Y;ge++){let oe=me[ge];Ie(oe[2]+$,oe[1]+$,oe[0]+$)}K=h+m*2,$=U*K;for(let ge=0;ge<Y;ge++){let oe=me[ge];Ie(oe[0]+$,oe[1]+$,oe[2]+$)}}else{for(let K=0;K<Y;K++){let $=me[K];Ie($[2],$[1],$[0])}for(let K=0;K<Y;K++){let $=me[K];Ie($[0]+U*h,$[1]+U*h,$[2]+U*h)}}n.addGroup(ne,s.length/3-ne,0)}function be(){let ne=s.length/3,K=0;J(O,K),K+=O.length;for(let $=0,ge=D.length;$<ge;$++){let oe=D[$];J(oe,K),K+=oe.length}n.addGroup(ne,s.length/3-ne,1)}function J(ne,K){let $=ne.length;for(;--$>=0;){let ge=$,oe=$-1;oe<0&&(oe=ne.length-1);for(let Ne=0,Ae=h+m*2;Ne<Ae;Ne++){let Ye=U*Ne,Ve=U*(Ne+1),Xe=K+ge+Ye,W=K+oe+Ye,st=K+oe+Ve,ze=K+ge+Ve;Re(Xe,W,st,ze)}}}function de(ne,K,$){l.push(ne),l.push(K),l.push($)}function Ie(ne,K,$){Se(ne),Se(K),Se($);let ge=s.length/3,oe=E.generateTopUV(n,s,ge-3,ge-2,ge-1);xe(oe[0]),xe(oe[1]),xe(oe[2])}function Re(ne,K,$,ge){Se(ne),Se(K),Se(ge),Se(K),Se($),Se(ge);let oe=s.length/3,Ne=E.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);xe(Ne[0]),xe(Ne[1]),xe(Ne[3]),xe(Ne[1]),xe(Ne[2]),xe(Ne[3])}function Se(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function xe(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return i0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,e.options)}},n0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ve(r,o),new ve(a,l),new ve(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-d),new ve(u,1-g),new ve(y,1-p)]:[new ve(a,1-l),new ve(h,1-d),new ve(f,1-g),new ve(m,1-p)]}};Pt=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let E=p*u-o;for(let M=0;M<c;M++){let _=M*d-r;g.push(_,-E,0),y.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<a;E++){let M=E+c*p,_=E+c*(p+1),b=E+1+c*(p+1),S=E+1+c*p;f.push(M,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wr=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new G,g=new ve;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let E=p+m,M=E,_=E+n+1,b=E+n+2,S=E+1;a.push(M,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xr=class i extends zt{constructor(e=new mn([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(r,3)),this.setAttribute("uv",new Mt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;ti.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let E=g[m];ti.isClockWise(E)===!0&&(g[m]=E.reverse())}let y=ti.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let E=g[m];f=f.concat(E)}for(let m=0,p=f.length;m<p;m++){let E=f[m];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let m=0,p=y.length;m<p;m++){let E=y[m],M=E[0]+d,_=E[1]+d,b=E[2]+d;n.push(M,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return s0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};lt=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new G,u=new G,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let E=[],M=p/n,_=o+M*a,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b),x=0;p===0&&o===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let v=0;v<=t;v++){let P=v/t,w=s+P*r;d.x=-S*Math.cos(w),d.y=b,d.z=S*Math.sin(w),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(P+x,1-M),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let M=h[p][E+1],_=h[p][E],b=h[p+1][E],S=h[p+1][E+1];(p!==0||o>0)&&f.push(M,_,S),(p!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bn=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new G,f=new G,g=new G;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let E=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(E),f.y=(e+t*Math.cos(m))*Math.sin(E),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,E=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(p,E,_),l.push(E,M,_)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};nf={clone:hs,merge:gn},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=r0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Pa=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},z=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ya,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ia=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,a=2*t-n;break;case Nc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,l=2*n-t;break;case Nc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,E=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,M=(-1-f)*m+(1.5+f)*y+.5*g,_=f*m-f*y;for(let b=0;b!==a;++b)r[b]=p*o[h+b]+E*o[c+b]+M*o[l+b]+_*o[d+b];return r}},Ha=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Na=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ba=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[c+g],m=o[l+g],p=f*u+g*2,E=d[p],M=d[p+1],_=e*u+g*2,b=h[_],S=h[_+1],x=c0(n,t,E,b,s);r[g]=sf(x,y,M,S,m)}return r}};Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ba(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case Lc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ma;Gi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=br;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Ua=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";Fa=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="number";Oa=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},qr=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;zi=class extends Bn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=br;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;ka=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="vector";oa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(od(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!od(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rf=new Ga,qs=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";As=new WeakMap,za=class extends qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=oa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=As.get(o);d===void 0&&(d=[],As.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Ns("img");function l(){h(),t&&t(this);let d=As.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),oa.remove(`image:${e}`);let u=As.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},Yr=class extends qs{constructor(e){super(e)}load(e,t,n,s){let r=new dn,o=new za(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zr=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$r=class extends Zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ic=new Ct,ad=new G,ld=new G,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new G,na=new Ln,ei=new G,Jr=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ui=new G,cd=new ve,hd=new ve,yn=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,cd,hd),t.subVectors(hd,cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=class extends Va{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Gc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cs=-90,Ps=1,Ys=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Cs,Ps,e,t);s.layers=this.layers,this.add(s);let r=new yn(Cs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new yn(Cs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new yn(Cs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new yn(Cs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new yn(Cs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wa=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vh="\\[\\]\\.:\\/",h0=new RegExp("["+vh+"]","g"),bh="[^"+vh+"]",u0="[^"+vh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",bh),f0=/(WCOD+)?/.source.replace("WCOD",u0),p0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),m0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),g0=new RegExp("^"+d0+f0+p0+m0+"$"),x0=["material","materials","bones","map"],zc=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h0,"")}static parseTrackName(e){let t=g0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=zc;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hM=new Float32Array(1),ud=new Ct,Qr=class{constructor(e,t,n=0,s=1/0){this.ray=new bi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ud.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(e,t=!0,n=[]){return Vc(e,this,n,t),n.sort(dd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vc(e[s],this,n,t);return n.sort(dd),n}};eo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,nt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Zs=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ch=class Ch{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;Wc=Ch,ia=new vi,to=class extends Gs{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new zt;r.setIndex(new sn(n,1)),r.setAttribute("position",new sn(s,3)),super(r,new is({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&ia.setFromObject(this.object),ia.isEmpty())return;let e=ia.min,t=ia.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},no=class extends qn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Rf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function E0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function ty(i,e,t,n,s,r){let o=new et(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let _=E.backgroundBlurriness>0;M=e.get(M,_)}return M}function g(E){let M=!1,_=f(E);_===null?m(o,a):_&&_.isColor&&(m(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new A(new ee(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:hs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==wt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new A(new Pt(2,2),new si({name:"BackgroundMaterial",uniforms:hs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,M){E.getRGB(Hl,Mh(i)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,m(o,a)},render:g,addToRenderList:y,dispose:p}}function ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,B,k,I,O){let q=!1,U=d(D,I,k,B);r!==U&&(r=U,c(r.object)),q=f(D,I,k,O),q&&g(D,I,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(D,B,k,I),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,B,k,I){let O=I.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let U=D.isInstancedMesh===!0?D.id:0,H=q[U];H===void 0&&(H={},q[U]=H);let T=H[k.id];T===void 0&&(T={},H[k.id]=T);let L=T[O];return L===void 0&&(L=u(l()),T[O]=L),L}function u(D){let B=[],k=[],I=[];for(let O=0;O<t;O++)B[O]=0,k[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,B,k,I){let O=r.attributes,q=B.attributes,U=0,H=k.getAttributes();for(let T in H)if(H[T].location>=0){let F=O[T],X=q[T];if(X===void 0&&(T==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),T==="instanceColor"&&D.instanceColor&&(X=D.instanceColor)),F===void 0||F.attribute!==X||X&&F.data!==X.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function g(D,B,k,I){let O={},q=B.attributes,U=0,H=k.getAttributes();for(let T in H)if(H[T].location>=0){let F=q[T];F===void 0&&(T==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),T==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let X={};X.attribute=F,F&&F.data&&(X.data=F.data),O[T]=X,U++}r.attributes=O,r.attributesNum=U,r.index=I}function y(){let D=r.newAttributes;for(let B=0,k=D.length;B<k;B++)D[B]=0}function m(D){p(D,0)}function p(D,B){let k=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;k[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),O[D]!==B&&(i.vertexAttribDivisor(D,B),O[D]=B)}function E(){let D=r.newAttributes,B=r.enabledAttributes;for(let k=0,I=B.length;k<I;k++)B[k]!==D[k]&&(i.disableVertexAttribArray(k),B[k]=0)}function M(D,B,k,I,O,q,U){U===!0?i.vertexAttribIPointer(D,B,k,O,q):i.vertexAttribPointer(D,B,k,I,O,q)}function _(D,B,k,I){y();let O=I.attributes,q=k.getAttributes(),U=B.defaultAttributeValues;for(let H in q){let T=q[H];if(T.location>=0){let L=O[H];if(L===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(L=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(L=D.instanceColor)),L!==void 0){let F=L.normalized,X=L.itemSize,me=e.get(L);if(me===void 0)continue;let Y=me.buffer,re=me.type,ue=me.bytesPerElement,be=re===i.INT||re===i.UNSIGNED_INT||L.gpuType===Ka;if(L.isInterleavedBufferAttribute){let J=L.data,de=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ie=L.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Re=0;Re<T.locationSize;Re++)p(T.location+Re,J.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Re=0;Re<T.locationSize;Re++)m(T.location+Re);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Re=0;Re<T.locationSize;Re++)M(T.location+Re,X/T.locationSize,re,F,de*ue,(Ie+X/T.locationSize*Re)*ue,be)}else{if(L.isInstancedBufferAttribute){for(let J=0;J<T.locationSize;J++)p(T.location+J,L.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let J=0;J<T.locationSize;J++)m(T.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<T.locationSize;J++)M(T.location+J,X/T.locationSize,re,F,X*ue,X/T.locationSize*J*ue,be)}}else if(U!==void 0){let F=U[H];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(T.location,F);break;case 3:i.vertexAttrib3fv(T.location,F);break;case 4:i.vertexAttrib4fv(T.location,F);break;default:i.vertexAttrib1fv(T.location,F)}}}}E()}function b(){P();for(let D in n){let B=n[D];for(let k in B){let I=B[k];for(let O in I){let q=I[O];for(let U in q)h(q[U].object),delete q[U];delete I[O]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let k in B){let I=B[k];for(let O in I){let q=I[O];for(let U in q)h(q[U].object),delete q[U];delete I[O]}}delete n[D.id]}function x(D){for(let B in n){let k=n[B];for(let I in k){let O=k[I];if(O[D.id]===void 0)continue;let q=O[D.id];for(let U in q)h(q[U].object),delete q[U];delete O[D.id]}}}function v(D){for(let B in n){let k=n[B],I=D.isInstancedMesh===!0?D.id:0,O=k[I];if(O!==void 0){for(let q in O){let U=O[q];for(let H in U)h(U[H].object),delete U[H];delete O[q]}delete k[I],Object.keys(k).length===0&&delete n[B]}}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:E}}function iy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let v=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==$n&&!v&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:S}}function ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,M=E*4,_=p.clippingState||null;l.value=_,_=h(g,u,M,f);for(let b=0;b!==M;++b)_[b]=t[b];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==y;++M,_+=4)o.copy(d[M]).applyMatrix4(E,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function af(i,e,t){return new mo(i,{minFilter:wi,generateMipmaps:e,type:Jn,colorSpace:Sr,depthBuffer:t})}function xo(i,e,t){return new si({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:Mn,blending:rs,depthTest:!1,depthWrite:!1})}function uy(){return xo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cf}u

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
	`)}function dy(){return xo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function fy(){return xo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function lf(){return xo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cf(){return xo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function py(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Za||f===$a)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new mo(g.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Za||f===$a,y=f===as||f===Ks;if(g||y){let m=t.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Bl(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let E=u.image;return g&&E&&E.height>0||y&&E&&l(E)?(n===null&&(n=new Bl(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===Za?u.mapping=as:f===$a&&(u.mapping=Ks),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function my(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_r("WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let E=y!==null?y.array.length:m.array.length/3-1,M=m.count>=65535?Pr:Cr,_=new M(Math.ceil(E/3)*6,1),b=_.array;if(y!==null){let x=y.array;p=y.version;for(let v=0,P=0;v<E;v+=3){let w=x[v+0],D=x[v+1],B=x[v+2];b[P++]=w,b[P++]=D,b[P++]=D,b[P++]=B,b[P++]=B,b[P++]=w}}else{p=m.version;for(let x=0,v=0;x<E;x+=3){let P=x+0,w=x+1,D=x+2;b[v++]=P,b[v++]=w,b[v++]=w,b[v++]=D,b[v++]=D,b[v++]=P}}_.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function xy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _y(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*d),x=new Tr(S,_,b,d);x.type=$n,x.needsUpdate=!0;let v=M*4;for(let w=0;w<d;w++){let D=m[w],B=p[w],k=E[w],I=_*b*4*w;for(let O=0;O<D.count;O++){let q=O*v;f===!0&&(s.fromBufferAttribute(D,O),S[I+q+0]=s.x,S[I+q+1]=s.y,S[I+q+2]=s.z,S[I+q+3]=0),g===!0&&(s.fromBufferAttribute(B,O),S[I+q+4]=s.x,S[I+q+5]=s.y,S[I+q+6]=s.z,S[I+q+7]=0),y===!0&&(s.fromBufferAttribute(k,O),S[I+q+8]=s.x,S[I+q+9]=s.y,S[I+q+10]=s.z,S[I+q+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ve(_,b)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ey(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function vy(i,e,t,n,s,r){let o=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new zt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),f=new Kr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,E=null,M=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<M.length;x++){let v=M[x];v.setSize&&v.setSize(b,S)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new Dn(S,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(S,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&M.some(P=>P.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new Si(S,x),r===!0&&(c.format=Ti,c.type=ls)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let P=0;P<M.length;P++){let w=M[P];w.setSize&&w.setSize(S,x),v&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(b,S){if(m||b.toneMapping===ri&&M.length===0)return!1;if(E=S,S!==null){let x=S.width,v=S.height;(o.width!==x||o.height!==v)&&this.setSize(x,v)}return _===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=ri,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=p,m=!0;let x=o,v=a;for(let P=0;P<M.length;P++){let w=M[P];w.enabled!==!1&&(w.render(b,v,x,S),w.needsSwap!==!1&&(x=v,v=v===a?l:a))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},_t.getTransfer(g)===wt&&(d.defines.SRGB_TRANSFER="");let P=My[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(E),b.render(u,f),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ul(i,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),Jt(t,n)}}function Ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;ff.set(n),i.uniformMatrix3fv(this.addr,!1,ff),Jt(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Jt(t,n)}}function Py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function Hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Fl(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Lf):r=If,t.setTexture2D(e||r,s)}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nf,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(Df):r=Bf,t.setTextureCube(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function zy(i){switch(i){case 5126:return by;case 35664:return Sy;case 35665:return wy;case 35666:return Ty;case 35674:return Ry;case 35675:return Ay;case 35676:return Cy;case 5124:case 35670:return Py;case 35667:case 35671:return Iy;case 35668:case 35672:return Ly;case 35669:case 35673:return Dy;case 5125:return Hy;case 36294:return Ny;case 36295:return By;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Gy}}function Vy(i,e){i.uniform1fv(this.addr,e)}function Wy(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function qy(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zy(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jy(i,e){i.uniform1iv(this.addr,e)}function Ky(i,e){i.uniform2iv(this.addr,e)}function jy(i,e){i.uniform3iv(this.addr,e)}function Qy(i,e){i.uniform4iv(this.addr,e)}function e_(i,e){i.uniform1uiv(this.addr,e)}function t_(i,e){i.uniform2uiv(this.addr,e)}function n_(i,e){i.uniform3uiv(this.addr,e)}function i_(i,e){i.uniform4uiv(this.addr,e)}function s_(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(Lf):o=If;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function r_(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nf,r[o])}function o_(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(Df):o=Bf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function a_(i,e,t){let n=this.cache,s=e.length,r=Ul(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hf,r[o])}function l_(i){switch(i){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Qy;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function mf(i,e){i.seq.push(e),i.map[e.id]=e}function c_(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mf(t,c===void 0?new Dh(a,i,e):new Hh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Nh(a),mf(t,d)),t=d}}}function gf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function d_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function f_(i){_t._getMatrix(xf,_t.workingColorSpace,i);let e=`mat3( ${xf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case wr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(e),a)}else return r}function p_(i,e){let t=f_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function g_(i,e){let t=m_[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function x_(){_t.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function __(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function po(i){return i!==""}function _f(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Bh(i){return i.replace(M_,v_)}function v_(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}function Mf(i){return i.replace(b_,S_)}function S_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function T_(i){return w_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function P_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C_[i.combine]||"ENVMAP_BLENDING_NONE"}function I_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=T_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=A_(t),d=P_(t),u=y_(t),f=__(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(po).join(`
`),m.length>0&&(m+=`
`)):(y=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[vf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?mt.tonemapping_pars_fragment:"",t.toneMapping!==ri?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,p_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=Bh(o),o=_f(o,t),o=Ef(o,t),a=Bh(a),a=_f(a,t),a=Ef(a,t),o=Mf(o),a=Mf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+y+o,M=p+m+a,_=gf(s,s.VERTEX_SHADER,E),b=gf(s,s.FRAGMENT_SHADER,M);s.attachShader(g,_),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(b)||"",I=D.trim(),O=B.trim(),q=k.trim(),U=!0,H=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,b);else{let T=yf(s,_,"vertex"),L=yf(s,b,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+T+`
`+L)}else I!==""?nt("WebGLProgram: Program Info Log:",I):(O===""||q==="")&&(H=!1);H&&(w.diagnostics={runnable:U,programLog:I,vertexShader:{log:O,prefix:y},fragmentShader:{log:q,prefix:m}})}s.deleteShader(_),s.deleteShader(b),x=new Qs(s,g),v=E_(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,h_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}function D_(i){return i===Wi||i===ho||i===uo}function H_(i,e,t,n,s,r){let o=new Os,a=new Uh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,v,P,w,D,B){let k=w.fog,I=D.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||O,q),H=u[x.type],T=n.precision;x.precision!==null&&(T=n.getMaxPrecision(x.precision),T!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let L=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,F=L!==void 0?L.length:0,X=0;I.morphAttributes.position!==void 0&&(X=1),I.morphAttributes.normal!==void 0&&(X=2),I.morphAttributes.color!==void 0&&(X=3);let me,Y,re,ue;if(H){let Ue=ai[H];me=Ue.vertexShader,Y=Ue.fragmentShader}else{me=x.vertexShader,Y=x.fragmentShader;let Ue=a.getVertexShaderStage(x),Rt=a.getFragmentShaderStage(x);a.update(x,Ue,Rt),re=Ue.id,ue=Rt.id}let be=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),de=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,Re=!!x.map,Se=!!x.matcap,xe=!!U,ne=xe&&U.isPMREMTexture===!0,K=!!x.aoMap,$=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,Ne=!!x.displacementMap,Ae=!!x.emissiveMap,Ye=!!x.metalnessMap,Ve=!!x.roughnessMap,Xe=x.anisotropy>0,W=x.clearcoat>0,st=x.diffuseRoughness>0,ze=x.dispersion>0,it=x.retroreflectivity>0,ye=x.iridescence>0,Et=x.sheen>0,We=x.transmission>0,Qe=Xe&&!!x.anisotropyMap,N=W&&!!x.clearcoatMap,R=W&&!!x.clearcoatNormalMap,j=W&&!!x.clearcoatRoughnessMap,_e=st&&!!x.diffuseRoughnessMap,se=ye&&!!x.iridescenceMap,Me=ye&&!!x.iridescenceThicknessMap,we=Et&&!!x.sheenColorMap,ae=Et&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Pe=!!x.specularColorMap,V=!!x.specularIntensityMap,he=We&&!!x.transmissionMap,le=We&&!!x.thicknessMap,De=!!x.gradientMap,Ce=!!x.alphaMap,Le=x.alphaTest>0,je=!!x.alphaHash,dt=!!x.extensions,Te=ri;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Te=i.toneMapping);let tt=ne?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ht={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:Y,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:de,instancingColor:de&&D.instanceColor!==null,instancingMorph:de&&D.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:Se,envMap:xe,envMapMode:xe&&U.mapping,envMapPMREM:ne,envMapMaxLod:ne?tt.length-1:null,envMapSize:ne?tt[0].width:null,aoMap:K,lightMap:$,bumpMap:ge,normalMap:oe,displacementMap:Ne,emissiveMap:Ae,normalMapObjectSpace:oe&&x.normalMapType===Ud,normalMapTangentSpace:oe&&x.normalMapType===Dl,packedNormalMap:oe&&x.normalMapType===Dl&&D_(x.normalMap.format),metalnessMap:Ye,roughnessMap:Ve,anisotropy:Xe,anisotropyMap:Qe,clearcoat:W,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:st,diffuseRoughnessMap:_e,dispersion:ze,retroreflection:it,iridescence:ye,iridescenceMap:se,iridescenceThicknessMap:Me,sheen:Et,sheenColorMap:we,sheenRoughnessMap:ae,specularMap:ce,specularColorMap:Pe,specularIntensityMap:V,transmission:We,transmissionMap:he,thicknessMap:le,gradientMap:De,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:je,combine:x.combine,mapUv:Re&&f(x.map.channel),aoMapUv:K&&f(x.aoMap.channel),lightMapUv:$&&f(x.lightMap.channel),bumpMapUv:ge&&f(x.bumpMap.channel),normalMapUv:oe&&f(x.normalMap.channel),displacementMapUv:Ne&&f(x.displacementMap.channel),emissiveMapUv:Ae&&f(x.emissiveMap.channel),metalnessMapUv:Ye&&f(x.metalnessMap.channel),roughnessMapUv:Ve&&f(x.roughnessMap.channel),anisotropyMapUv:Qe&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:ce&&f(x.specularMap.channel),specularColorMapUv:Pe&&f(x.specularColorMap.channel),specularIntensityMapUv:V&&f(x.specularIntensityMap.channel),transmissionMapUv:he&&f(x.transmissionMap.channel),thicknessMapUv:le&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(oe||Xe),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Re||Ce),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:X,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:B.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Zt,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function y(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)v.push(P),v.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(v,x),p(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function m(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function p(x,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let v=u[x.type],P;if(v){let w=ai[v];P=nf.clone(w.uniforms)}else P=x.uniforms;return P}function M(x,v){let P=h.get(v);return P!==void 0?++P.usedTimes:(P=new I_(i,v,x,s),c.push(P),h.set(v,P)),P}function _(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:E,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function N_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,y,m,p){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},i[e]=E):(E.id=u.id,E.object=u,E.geometry=f,E.material=g,E.materialVariant=o(u),E.groupOrder=y,E.renderOrder=u.renderOrder,E.z=m,E.group=p),e++,E}function l(u,f,g,y,m,p,E){E.reversedDepth===!0&&(m=-m);let M=a(u,f,g,y,m,p);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,f,g,y,m,p){let E=a(u,f,g,y,m,p);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,f){t.length>1&&t.sort(u||B_),n.length>1&&n.sort(f||bf),s.length>1&&s.sort(f||bf)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new et};break;case"SpotLight":t={position:new G,direction:new G,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function O_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function G_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z_(i){let e=new F_,t=O_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let s=new G,r=new Ct,o=new Ct;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,E=0,M=0,_=0,b=0,S=0,x=0,v=0,P=0,w=0;c.sort(G_);for(let B=0,k=c.length;B<k;B++){let I=c[B],O=I.color,q=I.intensity,U=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wi?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=O.r*q,d+=O.g*q,u+=O.b*q;else if(I.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(I.sh.coefficients[T],q);w++}else if(I.isSunLight){let T=e.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,F=t.get(I);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[g]=F,n.sunShadowMap[g]=H;let X=L.getViewportCount();for(let me=0;me<X;me++)n.sunShadowMatrix[y+me]=L.getMatrix(me),n.sunShadowCascade[y+me]=L._cascadeData[me];y+=X,g++}n.sun[f]=T,f++}else if(I.isDirectionalLight){let T=e.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let L=I.shadow,F=t.get(I);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=I.shadow.matrix,b++}n.directional[m]=T,m++}else if(I.isSpotLight){let T=e.get(I);T.position.setFromMatrixPosition(I.matrixWorld),T.color.copy(O).multiplyScalar(q),T.distance=U,T.coneCos=Math.cos(I.angle),T.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),T.decay=I.decay,n.spot[E]=T;let L=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,L.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[E]=L.matrix,I.castShadow){let F=t.get(I);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,n.spotShadow[E]=F,n.spotShadowMap[E]=H,x++}E++}else if(I.isRectAreaLight){let T=e.get(I);T.color.copy(O).multiplyScalar(q),T.halfWidth.set(I.width*.5,0,0),T.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=T,M++}else if(I.isPointLight){let T=e.get(I);if(T.color.copy(I.color).multiplyScalar(I.intensity),T.distance=I.distance,T.decay=I.decay,I.castShadow){let L=I.shadow,F=t.get(I);F.shadowIntensity=L.intensity,F.shadowBias=L.bias,F.shadowNormalBias=L.normalBias,F.shadowRadius=L.radius,F.shadowMapSize=L.mapSize,F.shadowCameraNear=L.camera.near,F.shadowCameraFar=L.camera.far,n.pointShadow[p]=F,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=I.shadow.matrix,S++}n.point[p]=T,p++}else if(I.isHemisphereLight){let T=e.get(I);T.skyColor.copy(I.color).multiplyScalar(q),T.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[_]=T,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==E||D.rectAreaLength!==M||D.hemiLength!==_||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==S||D.numSpotShadows!==x||D.numSpotMaps!==v||D.numLightProbes!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=E,n.rectArea.length=M,n.point.length=p,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=w,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=E,D.rectAreaLength=M,D.hemiLength=_,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=S,D.numSpotShadows=x,D.numSpotMaps=v,D.numLightProbes=w,n.version=k_++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let E=0,M=c.length;E<M;E++){let _=c[E];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),d++}else if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),u++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function wf(i){let e=new z_(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wf(i),e.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Z_(i,e,t){let n=new Oi,s=new ve,r=new ve,o=new Ft,a=new Ia,l=new La,c={},h=t.maxTextureSize,d={[Vi]:Mn,[Mn]:Vi,[Zt]:Zt},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new zt;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new A(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let p=this.type;this.render=function(S,x,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===qa&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let P=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(rs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(O=>O.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,O=S.length;I<O;I++){let q=S[I],U=q.shadow;if(U===void 0){nt("WebGLShadowMap:",q,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=T,U.map===null||k===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===$s){if(q.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Dn(s.x,s.y,{format:Wi,type:Jn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),U.map.texture.name=q.name+".shadowMap",U.map.depthTexture=new Si(s.x,s.y,$n),U.map.depthTexture.name=q.name+".shadowMapDepth",U.map.depthTexture.format=Ei,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn}else q.isPointLight?(U.map=new mo(s.x),U.map.depthTexture=new Dr(s.x,Zn)):(U.map=new Dn(s.x,s.y),U.map.depthTexture=new Si(s.x,s.y,Zn)),U.map.depthTexture.name=q.name+".shadowMap",U.map.depthTexture.format=Ei,this.type===io?(U.map.depthTexture.compareFunction=T?dh:uh,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=rn,U.map.depthTexture.magFilter=rn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let L=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();q.isPointLight!==!0&&U.updateMatrices(q,v);let F=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let X=0;X<L;X++){let me=U.getCamera(X);if(q.isPointLight){let Y=U.camera,re=U.matrix,ue=q.distance||Y.far;ue!==Y.far&&(Y.far=ue,Y.updateProjectionMatrix()),fo.setFromMatrixPosition(q.matrixWorld),Y.position.copy(fo),Lh.copy(Y.position),Lh.add(q_[X]),Y.up.copy(Y_[X]),Y.lookAt(Lh),Y.updateMatrixWorld(),re.makeTranslation(-fo.x,-fo.y,-fo.z),Tf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Tf,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,X),i.clear();else{X===0&&(i.setRenderTarget(U.map),i.clear());let Y=U.getViewport(X);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}n=U.getFrustum(X),_(x,v,me,q,F,this.type)}U.isPointLightShadow!==!0&&this.type===$s&&E(U,v),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,w,D)};function E(S,x){let v=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(s.x,s.y,{format:Wi,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,v,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,v,f,y,null)}function M(S,x,v,P){let w=null,D=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=v.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=w.uuid,k=x.uuid,I=c[B];I===void 0&&(I={},c[B]=I);let O=I[k];O===void 0&&(O=w.clone(),I[k]=O,x.addEventListener("dispose",b)),w=O}if(w.visible=x.visible,w.wireframe=x.wireframe,P===$s?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:d[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=i.properties.get(w);B.light=v}return w}function _(S,x,v,P,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===$s)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let I=e.update(S),O=S.material;if(Array.isArray(O)){let q=I.groups;for(let U=0,H=q.length;U<H;U++){let T=q[U],L=O[T.materialIndex];if(L&&L.visible){let F=M(S,L,P,D);S.onBeforeShadow(i,S,x,v,I,F,T),i.renderBufferDirect(v,null,I,F,S,T),S.onAfterShadow(i,S,x,v,I,F,T)}}}else if(O.visible){let q=M(S,O,P,D);S.onBeforeShadow(i,S,x,v,I,q,null),i.renderBufferDirect(v,null,I,q,S,null),S.onAfterShadow(i,S,x,v,I,q,null)}}let k=S.children;for(let I=0,O=k.length;I<O;I++)_(k[I],x,v,P,w,D)}function b(S){S.target.removeEventListener("dispose",b);for(let v in c){let P=c[v],w=S.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function $_(i,e){function t(){let V=!1,he=new Ft,le=null,De=new Ft(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!V&&(i.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){V=Ce},setClear:function(Ce,Le,je,dt,Te){Te===!0&&(Ce*=dt,Le*=dt,je*=dt),he.set(Ce,Le,je,dt),De.equals(he)===!1&&(i.clearColor(Ce,Le,je,dt),De.copy(he))},reset:function(){V=!1,le=null,De.set(-1,0,0,0)}}}function n(){let V=!1,he=!1,le=null,De=null,Ce=null;return{setReversed:function(Le){if(he!==Le){let je=e.get("EXT_clip_control");Le?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),he=Le;let dt=Ce;Ce=null,this.setClear(dt)}},getReversed:function(){return he},setTest:function(Le){Le?J(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Le){le!==Le&&!V&&(i.depthMask(Le),le=Le)},setFunc:function(Le){if(he&&(Le=Zd[Le]),De!==Le){switch(Le){case aa:i.depthFunc(i.NEVER);break;case la:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case Ds:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Le}},setLocked:function(Le){V=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,he&&(Le=1-Le),i.clearDepth(Le))},reset:function(){V=!1,le=null,De=null,Ce=null,he=!1}}}function s(){let V=!1,he=null,le=null,De=null,Ce=null,Le=null,je=null,dt=null,Te=null;return{setTest:function(tt){V||(tt?J(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(tt){he!==tt&&!V&&(i.stencilMask(tt),he=tt)},setFunc:function(tt,ht,Ue){(le!==tt||De!==ht||Ce!==Ue)&&(i.stencilFunc(tt,ht,Ue),le=tt,De=ht,Ce=Ue)},setOp:function(tt,ht,Ue){(Le!==tt||je!==ht||dt!==Ue)&&(i.stencilOp(tt,ht,Ue),Le=tt,je=ht,dt=Ue)},setLocked:function(tt){V=tt},setClear:function(tt){Te!==tt&&(i.clearStencil(tt),Te=tt)},reset:function(){V=!1,he=null,le=null,De=null,Ce=null,Le=null,je=null,dt=null,Te=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,E=null,M=null,_=null,b=null,S=null,x=null,v=new et(0,0,0),P=0,w=!1,D=null,B=null,k=null,I=null,O=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(T)[1]),U=H>=1):T.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),U=H>=2);let L=null,F={},X=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),Y=new Ft().fromArray(X),re=new Ft().fromArray(me);function ue(V,he,le,De){let Ce=new Uint8Array(4),Le=i.createTexture();i.bindTexture(V,Le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<le;je++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(he+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Le}let be={};be[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ds),ge(!1),oe(Xc),J(i.CULL_FACE),K(rs);function J(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function de(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ie(V,he){return u[V]!==he?(i.bindFramebuffer(V,he),u[V]=he,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Re(V,he){let le=g,De=!1;if(V){le=f.get(he),le===void 0&&(le=[],f.set(he,le));let Ce=V.textures;if(le.length!==Ce.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,je=Ce.length;Le<je;Le++)le[Le]=i.COLOR_ATTACHMENT0+Le;le.length=Ce.length,De=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,De=!0);De&&i.drawBuffers(le)}function Se(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let xe={[os]:i.FUNC_ADD,[gd]:i.FUNC_SUBTRACT,[xd]:i.FUNC_REVERSE_SUBTRACT};xe[yd]=i.MIN,xe[_d]=i.MAX;let ne={[Ed]:i.ZERO,[Md]:i.ONE,[vd]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function K(V,he,le,De,Ce,Le,je,dt,Te,tt){if(V===rs){m===!0&&(de(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),V!==md){if(V!==p||tt!==w){if((E!==os||b!==os)&&(i.blendEquation(i.FUNC_ADD),E=os,b=os),tt)switch(V){case Js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",V);break}else switch(V){case Js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",V);break}M=null,_=null,S=null,x=null,v.set(0,0,0),P=0,p=V,w=tt}return}Ce=Ce||he,Le=Le||le,je=je||De,(he!==E||Ce!==b)&&(i.blendEquationSeparate(xe[he],xe[Ce]),E=he,b=Ce),(le!==M||De!==_||Le!==S||je!==x)&&(i.blendFuncSeparate(ne[le],ne[De],ne[Le],ne[je]),M=le,_=De,S=Le,x=je),(dt.equals(v)===!1||Te!==P)&&(i.blendColor(dt.r,dt.g,dt.b,Te),v.copy(dt),P=Te),p=V,w=!1}function $(V,he){V.side===Zt?de(i.CULL_FACE):J(i.CULL_FACE);let le=V.side===Mn;he&&(le=!le),ge(le),V.blending===Js&&V.transparent===!1?K(rs):K(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let De=V.stencilWrite;a.setTest(De),De&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ae(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(V){D!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),D=V)}function oe(V){V!==fd?(J(i.CULL_FACE),V!==B&&(V===Xc?i.cullFace(i.BACK):V===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),B=V}function Ne(V){V!==k&&(U&&i.lineWidth(V),k=V)}function Ae(V,he,le){V?(J(i.POLYGON_OFFSET_FILL),(I!==he||O!==le)&&(I=he,O=le,o.getReversed()&&(he=-he,le=-le),i.polygonOffset(he,le))):de(i.POLYGON_OFFSET_FILL)}function Ye(V){V?J(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Ve(V){V===void 0&&(V=i.TEXTURE0+q-1),L!==V&&(i.activeTexture(V),L=V)}function Xe(V,he,le){le===void 0&&(L===null?le=i.TEXTURE0+q-1:le=L);let De=F[le];De===void 0&&(De={type:void 0,texture:void 0},F[le]=De),(De.type!==V||De.texture!==he)&&(L!==le&&(i.activeTexture(le),L=le),i.bindTexture(V,he||be[V]),De.type=V,De.texture=he)}function W(){let V=F[L];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function it(){try{i.texSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function ye(){try{i.texSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function Qe(){try{i.texStorage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function N(){try{i.texStorage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function R(){try{i.texImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function j(){try{i.texImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function _e(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function se(V,he){d[V]!==he&&(i.pixelStorei(V,he),d[V]=he)}function Me(V){Y.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Y.copy(V))}function we(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function ae(V,he){let le=c.get(he);le===void 0&&(le=new WeakMap,c.set(he,le));let De=le.get(V);De===void 0&&(De=i.getUniformBlockIndex(he,V.name),i.uniformBlockBinding(he,De,De),le.set(V,De))}function ce(V,he,le){let Ce=c.get(he).get(V);l[Ce]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,le),l[Ce]=le)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},L=null,F={},u={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,E=null,M=null,_=null,b=null,S=null,x=null,v=new et(0,0,0),P=0,w=!1,D=null,B=null,k=null,I=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:de,bindFramebuffer:Ie,drawBuffers:Re,useProgram:Se,setBlending:K,setMaterial:$,setFlipSided:ge,setCullFace:oe,setLineWidth:Ne,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:Ve,bindTexture:Xe,unbindTexture:W,compressedTexImage2D:st,compressedTexImage3D:ze,texImage2D:R,texImage3D:j,pixelStorei:se,getParameter:_e,updateUBOMapping:ae,uniformBlockBinding:ce,texStorage2D:Qe,texStorage3D:N,texSubImage2D:it,texSubImage3D:ye,compressedTexSubImage2D:Et,compressedTexSubImage3D:We,scissor:Me,viewport:we,reset:Pe}}function J_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(N=>g.delete(N)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,R){return m?new OffscreenCanvas(N,R):Ns("canvas")}function E(N,R,j){let _e=1,se=Qe(N);if((se.width>j||se.height>j)&&(_e=j/Math.max(se.width,se.height)),_e<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let Me=Math.floor(_e*se.width),we=Math.floor(_e*se.height);u===void 0&&(u=p(Me,we));let ae=R?p(Me,we):u;return ae.width=Me,ae.height=we,ae.getContext("2d").drawImage(N,0,0,Me,we),nt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Me+"x"+we+")."),ae}else return"data"in N&&nt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),N;return N}function M(N){return N.generateMipmaps}function _(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(N,R,j,_e,se,Me=!1){if(N!==null){if(i[N]!==void 0)return i[N];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we;_e&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=R;if(R===i.RED&&(j===i.FLOAT&&(ae=i.R32F),j===i.HALF_FLOAT&&(ae=i.R16F),j===i.UNSIGNED_BYTE&&(ae=i.R8),j===i.UNSIGNED_SHORT&&we&&(ae=we.R16_EXT),j===i.SHORT&&we&&(ae=we.R16_SNORM_EXT)),R===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.R8UI),j===i.UNSIGNED_SHORT&&(ae=i.R16UI),j===i.UNSIGNED_INT&&(ae=i.R32UI),j===i.BYTE&&(ae=i.R8I),j===i.SHORT&&(ae=i.R16I),j===i.INT&&(ae=i.R32I)),R===i.RG&&(j===i.FLOAT&&(ae=i.RG32F),j===i.HALF_FLOAT&&(ae=i.RG16F),j===i.UNSIGNED_BYTE&&(ae=i.RG8),j===i.UNSIGNED_SHORT&&we&&(ae=we.RG16_EXT),j===i.SHORT&&we&&(ae=we.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RG8UI),j===i.UNSIGNED_SHORT&&(ae=i.RG16UI),j===i.UNSIGNED_INT&&(ae=i.RG32UI),j===i.BYTE&&(ae=i.RG8I),j===i.SHORT&&(ae=i.RG16I),j===i.INT&&(ae=i.RG32I)),R===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),j===i.UNSIGNED_INT&&(ae=i.RGB32UI),j===i.BYTE&&(ae=i.RGB8I),j===i.SHORT&&(ae=i.RGB16I),j===i.INT&&(ae=i.RGB32I)),R===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),j===i.UNSIGNED_INT&&(ae=i.RGBA32UI),j===i.BYTE&&(ae=i.RGBA8I),j===i.SHORT&&(ae=i.RGBA16I),j===i.INT&&(ae=i.RGBA32I)),R===i.RGB&&(j===i.UNSIGNED_SHORT&&we&&(ae=we.RGB16_EXT),j===i.SHORT&&we&&(ae=we.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),R===i.RGBA){let ce=Me?wr:_t.getTransfer(se);j===i.FLOAT&&(ae=i.RGBA32F),j===i.HALF_FLOAT&&(ae=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ae=ce===wt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&we&&(ae=we.RGBA16_EXT),j===i.SHORT&&we&&(ae=we.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(N,R){let j;return N?R===null||R===Zn||R===ls?j=i.DEPTH24_STENCIL8:R===$n?j=i.DEPTH32F_STENCIL8:R===js&&(j=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Zn||R===ls?j=i.DEPTH_COMPONENT24:R===$n?j=i.DEPTH_COMPONENT32F:R===js&&(j=i.DEPTH_COMPONENT16),j}function v(N,R){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==rn&&N.minFilter!==_n?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function P(N){let R=new WeakRef(N);n.get(N).__ref=R,g.add(R),y.register(N,R,R)}function w(N){let R=n.get(N).__ref;R!==void 0&&(g.delete(R),y.unregister(R))}function D(N){k(N.target)}function B(N){I(N.target)}function k(N){N.removeEventListener("dispose",D),w(N),q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function I(N){N.removeEventListener("dispose",B),w(N),H(N)}function O(){for(let N of g){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?I(R):k(R))}g.clear(),d.clear()}function q(N){let R=n.get(N);if(R.__webglInit===void 0)return;let j=N.source,_e=f.get(j);if(_e){let se=_e[R.__cacheKey];se.usedTimes--,se.usedTimes===0&&U(N),Object.keys(_e).length===0&&f.delete(j)}n.remove(N)}function U(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let j=N.source,_e=f.get(j);delete _e[R.__cacheKey],o.memory.textures--}function H(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&k(j),N.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let Me=0;Me<R.__webglFramebuffer[se].length;Me++)i.deleteFramebuffer(R.__webglFramebuffer[se][Me]);else i.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)i.deleteFramebuffer(R.__webglFramebuffer[se]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let _e=N.textures;for(let se=0,Me=_e.length;se<Me;se++){let we=n.get(_e[se]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(_e[se])}n.remove(N)}let T=0;function L(){T=0}function F(){return T}function X(N){T=N}function me(){let N=T;return N>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,N}function Y(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function re(N,R){let j=n.get(N);if(N.isVideoTexture&&Et(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let _e=N.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(j,N,R);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+R)}function ue(N,R){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){$(j,N,R);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+R)}function be(N,R){let j=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){$(j,N,R);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+R)}function J(N,R){let j=n.get(N);if(N.version>0&&j.__version!==N.version){ge(j,N,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+R)}let de={[ni]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Ie={[rn]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Re={[Od]:i.NEVER,[fh]:i.ALWAYS,[kd]:i.LESS,[uh]:i.LEQUAL,[Gd]:i.EQUAL,[dh]:i.GEQUAL,[zd]:i.GREATER,[Vd]:i.NOTEQUAL};function Se(N,R){if(R.type===$n&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===_n||R.magFilter===Ja||R.magFilter===ro||R.magFilter===wi||R.minFilter===_n||R.minFilter===Ja||R.minFilter===ro||R.minFilter===wi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,de[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,de[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,de[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Ie[R.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Ie[R.minFilter]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Re[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===rn||R.minFilter!==ro&&R.minFilter!==wi||R.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function xe(N,R){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",D),P(R));let _e=R.source,se=f.get(_e);se===void 0&&(se={},f.set(_e,se));let Me=Y(R);if(Me!==N.__cacheKey){se[Me]===void 0&&(se[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),se[Me].usedTimes++;let we=se[N.__cacheKey];we!==void 0&&(se[N.__cacheKey].usedTimes--,we.usedTimes===0&&U(R)),N.__cacheKey=Me,N.__webglTexture=se[Me].texture}return j}function ne(N,R,j){return Math.floor(Math.floor(N/j)/R)}function K(N,R,j,_e){let Me=N.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,j,_e,R.data);else{Me.sort((V,he)=>V.start-he.start);let we=0;for(let V=1;V<Me.length;V++){let he=Me[we],le=Me[V],De=he.start+he.count,Ce=ne(le.start,R.width,4),Le=ne(he.start,R.width,4);le.start<=De+1&&Ce===Le&&ne(le.start+le.count-1,R.width,4)===Ce?he.count=Math.max(he.count,le.start+le.count-he.start):(++we,Me[we]=le)}Me.length=we+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let V=0,he=Me.length;V<he;V++){let le=Me[V],De=Math.floor(le.start/4),Ce=Math.ceil(le.count/4),Le=De%R.width,je=Math.floor(De/R.width),dt=Ce,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Le,je,dt,Te,j,_e,R.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function $(N,R,j){let _e=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_e=i.TEXTURE_3D);let se=xe(N,R),Me=R.source;t.bindTexture(_e,N.__webglTexture,i.TEXTURE0+j);let we=n.get(Me);if(Me.version!==we.__version||se===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap!="undefined"&&R.image instanceof ImageBitmap)===!1){let Te=_t.getPrimaries(_t.workingColorSpace),tt=R.colorSpace===Ri?null:_t.getPrimaries(R.colorSpace),ht=R.colorSpace===Ri||Te===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=E(R.image,!1,s.maxTextureSize);ce=We(R,ce);let Pe=r.convert(R.format,R.colorSpace),V=r.convert(R.type),he=S(R.internalFormat,Pe,V,R.normalized,R.colorSpace,R.isVideoTexture);Se(_e,R);let le,De=R.mipmaps,Ce=R.isVideoTexture!==!0,Le=we.__version===void 0||se===!0,je=Me.dataReady,dt=v(R,ce);if(R.isDepthTexture)he=x(R.format===Ti,R.type),Le&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,he,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Pe,V,null));else if(R.isDataTexture)if(De.length>0){Ce&&Le&&t.texStorage2D(i.TEXTURE_2D,dt,he,De[0].width,De[0].height);for(let Te=0,tt=De.length;Te<tt;Te++)le=De[Te],Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,V,le.data):t.texImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,Pe,V,le.data);R.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(i.TEXTURE_2D,dt,he,ce.width,ce.height),je&&K(R,ce,Pe,V)):t.texImage2D(i.TEXTURE_2D,0,he,ce.width,ce.height,0,Pe,V,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,De[0].width,De[0].height,ce.depth);for(let Te=0,tt=De.length;Te<tt;Te++)if(le=De[Te],R.format!==Kn)if(Pe!==null)if(Ce){if(je)if(R.layerUpdates.size>0){let ht=Sh(le.width,le.height,R.format,R.type);for(let Ue of R.layerUpdates){let Rt=le.data.subarray(Ue*ht/le.data.BYTES_PER_ELEMENT,(Ue+1)*ht/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Ue,le.width,le.height,1,Pe,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ce.depth,Pe,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,he,le.width,le.height,ce.depth,0,le.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,le.width,le.height,ce.depth,Pe,V,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,he,le.width,le.height,ce.depth,0,Pe,V,le.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(i.TEXTURE_2D,dt,he,De[0].width,De[0].height);for(let Te=0,tt=De.length;Te<tt;Te++)le=De[Te],R.format!==Kn?Pe!==null?Ce?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,le.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,le.width,le.height,Pe,V,le.data):t.texImage2D(i.TEXTURE_2D,Te,he,le.width,le.height,0,Pe,V,le.data)}else if(R.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,dt,he,ce.width,ce.height,ce.depth),je)if(R.layerUpdates.size>0){let Te=Sh(ce.width,ce.height,R.format,R.type);for(let tt of R.layerUpdates){let ht=ce.data.subarray(tt*Te/ce.data.BYTES_PER_ELEMENT,(tt+1)*Te/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ce.width,ce.height,1,Pe,V,ht)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Pe,V,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,ce.width,ce.height,ce.depth,0,Pe,V,ce.data);else if(R.isData3DTexture)Ce?(Le&&t.texStorage3D(i.TEXTURE_3D,dt,he,ce.width,ce.height,ce.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Pe,V,ce.data)):t.texImage3D(i.TEXTURE_3D,0,he,ce.width,ce.height,ce.depth,0,Pe,V,ce.data);else if(R.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(i.TEXTURE_2D,dt,he,ce.width,ce.height);else{let Te=ce.width,tt=ce.height;for(let ht=0;ht<dt;ht++)t.texImage2D(i.TEXTURE_2D,ht,he,Te,tt,0,Pe,V,null),Te>>=1,tt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ce.parentNode!==Te){Te.appendChild(ce),d.add(R),Te.onpaint=tt=>{let ht=tt.changedElements;for(let Ue of d)ht.includes(Ue.image)&&(Ue.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ht=i.RGBA,Ue=i.RGBA,Rt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ht,Ue,Rt,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ce&&Le){let Te=Qe(De[0]);t.texStorage2D(i.TEXTURE_2D,dt,he,Te.width,Te.height)}for(let Te=0,tt=De.length;Te<tt;Te++)le=De[Te],Ce?je&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Pe,V,le):t.texImage2D(i.TEXTURE_2D,Te,he,Pe,V,le);R.generateMipmaps=!1}else if(Ce){if(Le){let Te=Qe(ce);t.texStorage2D(i.TEXTURE_2D,dt,he,Te.width,Te.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,V,ce)}else t.texImage2D(i.TEXTURE_2D,0,he,Pe,V,ce);M(R)&&R.mipmapsAutoUpdate===!0&&_(_e),we.__version=Me.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ge(N,R,j){if(R.image.length!==6)return;let _e=xe(N,R),se=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+j);let Me=n.get(se);if(se.version!==Me.__version||_e===!0){t.activeTexture(i.TEXTURE0+j);let we=_t.getPrimaries(_t.workingColorSpace),ae=R.colorSpace===Ri?null:_t.getPrimaries(R.colorSpace),ce=R.colorSpace===Ri||we===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Pe=R.isCompressedTexture||R.image[0].isCompressedTexture,V=R.image[0]&&R.image[0].isDataTexture,he=[];for(let Ue=0;Ue<6;Ue++)!Pe&&!V?he[Ue]=E(R.image[Ue],!0,s.maxCubemapSize):he[Ue]=V?R.image[Ue].image:R.image[Ue],he[Ue]=We(R,he[Ue]);let le=he[0],De=r.convert(R.format,R.colorSpace),Ce=r.convert(R.type),Le=S(R.internalFormat,De,Ce,R.normalized,R.colorSpace),je=R.isVideoTexture!==!0,dt=Me.__version===void 0||_e===!0,Te=se.dataReady,tt=v(R,le);Se(i.TEXTURE_CUBE_MAP,R);let ht;if(R.isDepthTexture){if(Le=x(R.format===Ti,R.type),dt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,le.width,le.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,le.width,le.height,0,De,Ce,null)}else if(Pe){je&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Le,le.width,le.height);for(let Ue=0;Ue<6;Ue++){ht=he[Ue].mipmaps;for(let Rt=0;Rt<ht.length;Rt++){let en=ht[Rt];R.format!==Kn?De!==null?je?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,0,0,en.width,en.height,De,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,Le,en.width,en.height,0,en.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,0,0,en.width,en.height,De,Ce,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt,Le,en.width,en.height,0,De,Ce,en.data)}}}else{if(ht=R.mipmaps,je&&dt){ht.length>0&&tt++;let Ue=Qe(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Le,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(V){je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,he[Ue].width,he[Ue].height,De,Ce,he[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,he[Ue].width,he[Ue].height,0,De,Ce,he[Ue].data);for(let Rt=0;Rt<ht.length;Rt++){let Pi=ht[Rt].image[Ue].image;je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,0,0,Pi.width,Pi.height,De,Ce,Pi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,Le,Pi.width,Pi.height,0,De,Ce,Pi.data)}}else{je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,De,Ce,he[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,De,Ce,he[Ue]);for(let Rt=0;Rt<ht.length;Rt++){let en=ht[Rt];je?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,0,0,De,Ce,en.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,Rt+1,Le,De,Ce,en.image[Ue])}}}M(R)&&R.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Me.__version=se.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function oe(N,R,j,_e,se,Me){let we=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),ce=S(j.internalFormat,we,ae,j.normalized,j.colorSpace),Pe=n.get(R),V=n.get(j);if(V.__renderTarget=R,!Pe.__hasExternalTextures){let he=Math.max(1,R.width>>Me),le=Math.max(1,R.height>>Me);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Me,ce,he,le,R.depth,0,we,ae,null):t.texImage2D(se,Me,ce,he,le,0,we,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,se,V.__webglTexture,0,it(R)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,se,V.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(N,R,j){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let _e=R.depthTexture,se=_e&&_e.isDepthTexture?_e.type:null,Me=x(R.stencilBuffer,se),we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(R),Me,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(R),Me,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,N)}else{let _e=R.textures;for(let se=0;se<_e.length;se++){let Me=_e[se],we=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),ce=S(Me.internalFormat,we,ae,Me.normalized,Me.colorSpace);ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(R),ce,R.width,R.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(R),ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(N,R,j){let _e=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(R.depthTexture);se.__renderTarget=R;let Me=_e?R.depthTexture.image[0]:R.depthTexture.image;(!se.__webglTexture||Me.width!==R.width||Me.height!==R.height)&&(Me.width=R.width,Me.height=R.height,R.depthTexture.needsUpdate=!0),_e?J(R.depthTexture,0):re(R.depthTexture,0);let we=se.__webglTexture,ae=it(R),ce=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Pe=R.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ei)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ce,we,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ce,we,0);else if(R.depthTexture.format===Ti)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,ce,we,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,ce,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(N){let R=n.get(N),j=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let _e=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_e){let se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_e.removeEventListener("dispose",se)};_e.addEventListener("dispose",se),R.__depthDisposeCallback=se}R.__boundDepthTexture=_e}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let _e=0;_e<6;_e++)Ae(R.__webglFramebuffer[_e],N,_e);else N.texture.mipmaps.length>0?Ae(R.__webglFramebuffer[0],N,0):Ae(R.__webglFramebuffer,N,0);else if(j){R.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[_e]),R.__webglDepthbuffer[_e]===void 0)R.__webglDepthbuffer[_e]=i.createRenderbuffer(),Ne(R.__webglDepthbuffer[_e],N,!1);else{let se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ne(R.__webglDepthbuffer,N,!1);else{let se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(N,R,j){let _e=n.get(N);R!==void 0&&oe(_e.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ye(N)}function Xe(N){let R=N.texture,j=n.get(N),_e=n.get(R);N.addEventListener("dispose",B),P(N);let se=N.textures,Me=N.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=R.version,o.memory.textures++),Me){j.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0){j.__webglFramebuffer[ae]=[];for(let ce=0;ce<R.mipmaps.length;ce++)j.__webglFramebuffer[ae][ce]=i.createFramebuffer()}else j.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let ae=0;ae<R.mipmaps.length;ae++)j.__webglFramebuffer[ae]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(we)for(let ae=0,ce=se.length;ae<ce;ae++){let Pe=n.get(se[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ye(N)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ae=0;ae<se.length;ae++){let ce=se[ae];j.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ae]);let Pe=r.convert(ce.format,ce.colorSpace),V=r.convert(ce.type),he=S(ce.internalFormat,Pe,V,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),le=it(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,he,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,j.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ne(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Se(i.TEXTURE_CUBE_MAP,R);for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)oe(j.__webglFramebuffer[ae][ce],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ce);else oe(j.__webglFramebuffer[ae],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);M(R)?_(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ae=0,ce=se.length;ae<ce;ae++){let Pe=se[ae],V=n.get(Pe),he=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(he=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,V.__webglTexture),Se(he,Pe),oe(j.__webglFramebuffer,N,Pe,i.COLOR_ATTACHMENT0+ae,he,0),M(Pe)&&_(he)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,_e.__webglTexture),Se(ae,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)oe(j.__webglFramebuffer[ce],N,R,i.COLOR_ATTACHMENT0,ae,ce);else oe(j.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,ae,0);M(R)?_(ae):R.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ye(N)}function W(N){let R=N.textures;for(let j=0,_e=R.length;j<_e;j++){let se=R[j];if(M(se)&&se.mipmapsAutoUpdate===!0){let Me=b(N),we=n.get(se).__webglTexture;t.bindTexture(Me,we),_(Me),t.unbindTexture()}}}let st=[];function ze(N){if(N.samples>0){if(ye(N)===!1){let R=N.textures,j=N.width,_e=N.height,se=i.COLOR_BUFFER_BIT,Me=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(N),ae=R.length>1;if(ae)for(let Pe=0;Pe<R.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Pe=0;Pe<R.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let V=n.get(R[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,j,_e,0,0,j,_e,se,i.NEAREST),l===!0&&(st.length=0,st.push(i.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&st.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<R.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,we.__webglColorRenderbuffer[Pe]);let V=n.get(R[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function it(N){return Math.min(s.maxSamples,N.samples)}function ye(N){let R=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Et(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function We(N,R){let j=N.colorSpace,_e=N.format,se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Sr&&j!==Ri&&(_t.getTransfer(j)===wt?(_e!==Kn||se!==Sn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",j)),R}function Qe(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=me,this.resetTextureUnits=L,this.getTextureUnits=F,this.setTextureUnits=X,this.setTexture2D=re,this.setTexture2DArray=ue,this.setTexture3D=be,this.setTextureCube=J,this.rebindTextures=Ve,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ye,this.dispose=O}function K_(i,e){function t(n,s=Ri){let r,o=_t.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Kn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===nl)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===ho||n===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ll)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hl)return r.COMPRESSED_R11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===yl||n===_l||n===El||n===Ml||n===vl||n===bl||n===Sl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Al||n===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Il||n===uo||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function tE(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Mh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,M,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,E,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Mn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Mn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),M=E.envMap,_=E.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(eE.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nE(i,e,t,n){let s={},r={};function o(E,M){let _=M.program;n.uniformBlockBinding(E,_,s[E.id])}function a(E,M){let _=s[E.id];_===void 0&&(g(E),_=l(E),s[E.id]=_,E.addEventListener("dispose",m));let b=M.program;n.updateUBOMapping(E,b);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let M=i.createBuffer(),_=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(E){let M=s[E.id],_=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=_.length;S<x;S++){let v=_[S];if(Array.isArray(v))for(let P=0,w=v.length;P<w;P++)h(v[P],S,P,b);else h(v,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,M,_,b){if(u(E,M,_,b)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let v=0;for(let P=0;P<x.length;P++){let w=x[P],D=y(w,!0);d(w,E.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,E.__data)}}function d(E,M,_){typeof E=="number"||typeof E=="boolean"?M[_]=E:E.isMatrix3?(M[_]=E.elements[0],M[_+1]=E.elements[1],M[_+2]=E.elements[2],M[_+3]=0,M[_+4]=E.elements[3],M[_+5]=E.elements[4],M[_+6]=E.elements[5],M[_+7]=0,M[_+8]=E.elements[6],M[_+9]=E.elements[7],M[_+10]=E.elements[8],M[_+11]=0):ArrayBuffer.isView(E)?M.set(E.subarray(0,M.length-_),_):E.toArray(M,_)}function u(E,M,_,b){let S=E.value,x=M+"_"+_;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let v=b[x],P=!1;for(let w=0;w<S.length;w++)f(S[w],v,w)===!0&&(P=!0);return P}return f(S,b,x)}function f(E,M,_){if(M[_]===void 0)return typeof E=="number"||typeof E=="boolean"?M[_]=E:ArrayBuffer.isView(E)?M[_]=E.slice():M[_]=E.clone(),!0;{let b=M[_];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return M[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function g(E){let M=E.uniforms,_=0,b=16;for(let x=0,v=M.length;x<v;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,D=P.length;w<D;w++){let B=P[w],k=Array.isArray(B.value)?B.value:[B.value],I=Array.isArray(M[x])||Array.isArray(B.value),O=_;for(let U=0,H=k.length;U<H;U++){let T=k[U],L=y(T,I),F=_%b,X=F%L.boundary,me=F+X;_+=X,me!==0&&b-me<L.storage&&(_+=b-me),U===0&&(O=_),_+=L.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((_-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let S=_%b;return S>0&&(_+=b-S),E.__size=_,E.__cache={},this}function y(E,M){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",E),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(E){let M=E.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:o,update:a,dispose:p}}function sE(){return oi===null&&(oi=new _a(iE,16,16,Wi,Jn),oi.name="DFG_LUT",oi.minFilter=_n,oi.magFilter=_n,oi.wrapS=vn,oi.wrapT=vn,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var M0,v0,b0,S0,w0,T0,R0,A0,C0,P0,I0,L0,D0,H0,N0,B0,U0,F0,O0,k0,G0,z0,V0,W0,X0,q0,Y0,Z0,$0,J0,K0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,Eg,Mg,vg,bg,Sg,wg,Tg,Rg,Ag,Cg,Pg,Ig,Lg,Dg,Hg,Ng,Bg,Ug,Fg,Og,kg,Gg,zg,Vg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,ex,tx,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Ex,Mx,vx,bx,Sx,wx,Tx,Rx,Ax,Cx,Px,Ix,Lx,Dx,Hx,Nx,Bx,Ux,Fx,Ox,kx,Gx,zx,Vx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,mt,Oe,ai,Hl,ey,Af,mo,of,oy,ay,Cf,Pf,ly,cy,hy,Bl,My,If,Lf,Df,Hf,Nf,Bf,hf,uf,df,ff,pf,Dh,Hh,Nh,Ih,Qs,h_,u_,xf,m_,Nl,M_,b_,w_,R_,C_,L_,Uh,Fh,k_,W_,X_,q_,Y_,Tf,fo,Lh,j_,Q_,Oh,kh,eE,Uf,iE,oi,go,yo=Li(()=>{Ph();Ph();M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,N0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Ax=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Fx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,zx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:M0,alphahash_pars_fragment:v0,alphamap_fragment:b0,alphamap_pars_fragment:S0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:R0,aomap_pars_fragment:A0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:H0,bumpmap_pars_fragment:N0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:k0,color_pars_fragment:G0,color_pars_vertex:z0,color_vertex:V0,common:W0,defaultnormal_vertex:X0,displacementmap_pars_vertex:q0,displacementmap_vertex:Y0,emissivemap_fragment:Z0,emissivemap_pars_fragment:$0,colorspace_fragment:J0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:Q0,envmap_pars_fragment:eg,envmap_pars_vertex:tg,envmap_physical_pars_fragment:dg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:yg,lights_fragment_begin:_g,lights_fragment_maps:Eg,lights_fragment_end:Mg,lightprobes_pars_fragment:vg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Rg,map_pars_fragment:Ag,map_particle_fragment:Cg,map_particle_pars_fragment:Pg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Hg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Bg,morphtarget_vertex:Ug,normal_fragment_begin:Fg,normal_fragment_maps:Og,normal_pars_fragment:kg,normal_pars_vertex:Gg,normal_vertex:zg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:Zg,packing:$g,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:jg,dithering_pars_fragment:Qg,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:xx,uv_vertex:yx,worldpos_vertex:_x,background_vert:Ex,background_frag:Mx,backgroundCube_vert:vx,backgroundCube_frag:bx,cube_vert:Sx,cube_frag:wx,depth_vert:Tx,depth_frag:Rx,distance_vert:Ax,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Hx,meshbasic_frag:Nx,meshlambert_vert:Bx,meshlambert_frag:Ux,meshmatcap_vert:Fx,meshmatcap_frag:Ox,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:zx,meshphong_frag:Vx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:$x,shadow_vert:Jx,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ai={basic:{uniforms:gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:gn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:gn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:gn([Oe.points,Oe.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:gn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:gn([Oe.common,Oe.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:gn([Oe.sprite,Oe.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:gn([Oe.common,Oe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:gn([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};Hl={r:0,b:0,g:0},ey=new Ct,Af=new ot;Af.set(-1,0,0,0,1,0,0,0,1);mo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ee(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:rs});r.uniforms.tEquirect.value=t;let o=new A(s,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=_n),new Ys(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},of=256,oy=3,ay=20,Cf=256,Pf=16,ly=3,cy=new G,hy=new et,Bl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new A(new ee(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(hy));let m=new Ys(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(of,xh(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Ks?this._setSize(e.image.length===0?of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=dy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ly)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Cf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};My={[Kc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};If=new dn,Lf=new Si(1,1),Df=new Dr(1),Hf=new Tr,Nf=new ya,Bf=new Lr,hf=[],uf=[],df=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zy(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l_(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);c_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};h_=37297,u_=0;xf=new ot;m_={[Kc]:"Linear",[jc]:"Reinhard",[Qc]:"Cineon",[so]:"ACESFilmic",[th]:"AgX",[nh]:"Neutral",[eh]:"Custom"};Nl=new G;M_=/^[ \t]*#include +<([\w\d./]+)>/gm;b_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;w_={[io]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};R_={[Ks]:"ENVMAP_MODE_REFRACTION"};C_={[Ya]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};L_=0,Uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=L_++,this.code=e,this.usedTimes=0}};k_=0;W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Y_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Tf=new Ct,fo=new G,Lh=new G;j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:j_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding!="undefined",m=new Oh,p={},E=t.getContextAttributes(),M=null,_=null,b=[],S=[],x=new ve,v=null,P=null,w=new yn;w.viewport=new Ft;let D=new yn;D.viewport=new Ft;let B=[w,D],k=new Wa,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=b[Y];return re===void 0&&(re=new ks,b[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=b[Y];return re===void 0&&(re=new ks,b[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=b[Y];return re===void 0&&(re=new ks,b[Y]=re),re.getHandSpace()};function q(Y){let re=S.indexOf(Y.inputSource);if(re===-1)return;let ue=b[re];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,c||o),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<b.length;Y++){let re=S[Y];re!==null&&(S[Y]=null,b[Y].disconnect(re))}I=null,O=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,_=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,be=null,J=null;E.depth&&(J=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=E.stencil?Ti:Ei,be=E.stencil?ls:Zn);let de={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Dn(u.textureWidth,u.textureHeight,{format:Kn,type:Sn,depthTexture:new Si(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ue={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Dn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let re=0;re<Y.removed.length;re++){let ue=Y.removed[re],be=S.indexOf(ue);be>=0&&(S[be]=null,b[be].disconnect(ue))}for(let re=0;re<Y.added.length;re++){let ue=Y.added[re],be=S.indexOf(ue);if(be===-1){for(let de=0;de<b.length;de++)if(de>=S.length){S.push(ue),be=de;break}else if(S[de]===null){S[de]=ue,be=de;break}if(be===-1)break}let J=b[be];J&&J.connect(ue)}}function T(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let re=Y.near,ue=Y.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),k.near=D.near=w.near=re,k.far=D.far=w.far=ue,(I!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),I=k.near,O=k.far),k.layers.mask=Y.layers.mask|6,w.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let be=Y.parent,J=k.cameras;T(k,be);for(let de=0;de<J.length;de++)T(J[de],be);k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),L(Y,k,be)};function L(Y,re,ue){ue===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return p[Y]};let F=null;function X(Y,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let be=!1;ue.length!==k.cameras.length&&(k.cameras.length=0,be=!0);for(let Re=0;Re<ue.length;Re++){let Se=ue[Re],xe=null;if(f!==null)xe=f.getViewport(Se);else{let K=d.getViewSubImage(u,Se);xe=K.viewport,Re===0&&(e.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(_))}let ne=B[Re];ne===void 0&&(ne=new yn,ne.layers.enable(Re),ne.viewport=new Ft,B[Re]=ne),ne.matrix.fromArray(Se.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Se.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(xe.x,xe.y,xe.width,xe.height),Re===0&&(k.matrix.copy(ne.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),be===!0&&k.cameras.push(ne)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Re=d.getDepthInformation(ue[0]);Re&&Re.isValid&&Re.texture&&m.init(Re,s.renderState)}if(J&&J.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Re=0;Re<ue.length;Re++){let Se=ue[Re].camera;if(Se){let xe=p[Se];xe||(xe=new Hr,p[Se]=xe);let ne=d.getCameraImage(Se);xe.sourceTexture=ne}}}}for(let ue=0;ue<b.length;ue++){let be=S[ue],J=b[ue];be!==null&&J!==void 0&&J.update(be,re,c||o)}F&&F(Y,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let me=new Rf;me.setAnimationLoop(X),this.setAnimationLoop=function(Y){F=Y},this.dispose=function(){}}},eE=new Ct,Uf=new ot;Uf.set(-1,0,0,0,1,0,0,0,1);iE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;go=class{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([nl,tl,el]),p=new Set([Sn,Zn,js,ls,ja,Qa]),E=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],v=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,B=null,k=null,I=null,O=null;this._outputColorSpace=pt;let q=0,U=0,H=null,T=-1,L=null,F=new Ft,X=new Ft,me=null,Y=new et(0),re=0,ue=t.width,be=t.height,J=1,de=null,Ie=null,Re=new Ft(0,0,ue,be),Se=new Ft(0,0,ue,be),xe=!1,ne=new Oi,K=new Ea,$=!1,ge=!1,oe=new Ct,Ne=new G,Ae=new Ft,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function Xe(){return H===null?J:1}let W=n;function st(C,Z){return t.getContext(C,Z)}let ze,it,ye,Et,We,Qe,N,R,j,_e,se,Me,we,ae,ce,Pe,V,he,le,De,Ce,Le,je;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){let Z="webgl2";if(W=st(Z,C),W===null)throw st(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(C){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),rt("WebGLRenderer: "+C.message),C}function dt(){ze=new my(W),ze.init(),Ce=new K_(W,ze),it=new sy(W,ze,e,Ce),ye=new $_(W,ze),it.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),k=W.createFramebuffer(),I=W.createFramebuffer(),O=W.createFramebuffer(),Et=new yy(W),We=new N_,Qe=new J_(W,ze,ye,We,it,Ce,Et),N=new py(w),R=new E0(W),Le=new ny(W,R),j=new gy(W,R,Et,Le),_e=new Ey(W,j,R,Le,Et),he=new _y(W,it,Qe),ce=new ry(We),se=new H_(w,N,ze,it,Le,ce),Me=new tE(w,We),we=new U_,ae=new V_(ze),V=new ty(w,N,ye,_e,g,l),Pe=new Z_(w,_e,it),je=new nE(W,Et,it,ye),le=new iy(W,ze,Et),De=new xy(W,ze,Et),Et.programs=se.programs,w.capabilities=it,w.extensions=ze,w.properties=We,w.renderLists=we,w.shadowMap=Pe,w.state=ye,w.info=Et}y!==Sn&&(P=new vy(y,t.width,t.height,a,s,r));let Te=new kh(w,W);this.xr=Te,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(ue,be,!1))},this.getSize=function(C){return C.set(ue,be)},this.setSize=function(C,Z,ie=!0){if(Te.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=C,be=Z,t.width=Math.floor(C*J),t.height=Math.floor(Z*J),ie===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(ue*J,be*J).floor()},this.setDrawingBufferSize=function(C,Z,ie){ue=C,be=Z,J=ie,t.width=Math.floor(C*ie),t.height=Math.floor(Z*ie),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(y===Sn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Re)},this.setViewport=function(C,Z,ie,Q){C.isVector4?Re.set(C.x,C.y,C.z,C.w):Re.set(C,Z,ie,Q),ye.viewport(F.copy(Re).multiplyScalar(Xe()).round())},this.getScissor=function(C){return C.copy(Se)},this.setScissor=function(C,Z,ie,Q){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,Z,ie,Q),ye.scissor(X.copy(Se).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){ye.setScissorTest(xe=C)},this.setOpaqueSort=function(C){de=C},this.setTransparentSort=function(C){Ie=C},this.getClearColor=function(C){return C.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ie=!0){let Q=0;if(C){let te=!1;if(H!==null){let Be=H.texture.format;te=m.has(Be)}if(te){let Be=H.texture.type,qe=p.has(Be),He=V.getClearColor(),ke=V.getClearAlpha(),Je=He.r,at=He.g,xt=He.b;qe?(E[0]=Je,E[1]=at,E[2]=xt,E[3]=ke,W.clearBufferuiv(W.COLOR,0,E)):(M[0]=Je,M[1]=at,M[2]=xt,M[3]=ke,W.clearBufferiv(W.COLOR,0,M))}else Q|=W.COLOR_BUFFER_BIT}Z&&(Q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&W.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),V.dispose(),we.dispose(),ae.dispose(),Qe.dispose(),We.dispose(),N.dispose(),_e.dispose(),j.dispose(),Le.dispose(),je.dispose(),se.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",yu),Te.removeEventListener("sessionend",_u),Ji.stop()};function tt(C){C.preventDefault(),mh("WebGLRenderer: Context Lost."),D=!0}function ht(){mh("WebGLRenderer: Context Restored."),D=!1;let C=Et.autoReset,Z=Pe.enabled,ie=Pe.autoUpdate,Q=Pe.needsUpdate,te=Pe.type;dt(),Et.autoReset=C,Pe.enabled=Z,Pe.autoUpdate=ie,Pe.needsUpdate=Q,Pe.type=te}function Ue(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let Z=C.target;Z.removeEventListener("dispose",Rt),en(Z)}function en(C){Pi(C),We.remove(C)}function Pi(C){let Z=We.get(C).programs;Z!==void 0&&(Z.forEach(function(ie){se.releaseProgram(ie)}),C.isShaderMaterial&&se.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ie,Q,te,Be){Z===null&&(Z=Ye);let qe=te.isMesh&&te.matrixWorld.determinantAffine()<0,He=Yp(C,Z,ie,Q,te);ye.setMaterial(Q,qe);let ke=ie.index,Je=1;if(Q.wireframe===!0){if(ke=j.getWireframeAttribute(ie),ke===void 0)return;Je=2}let at=ie.drawRange,xt=ie.attributes.position,Ze=at.start*Je,yt=(at.start+at.count)*Je;Be!==null&&(Ze=Math.max(Ze,Be.start*Je),yt=Math.min(yt,(Be.start+Be.count)*Je)),ke!==null?(Ze=Math.max(Ze,0),yt=Math.min(yt,ke.count)):xt!=null&&(Ze=Math.max(Ze,0),yt=Math.min(yt,xt.count));let qt=yt-Ze;if(qt<0||qt===1/0)return;Le.setup(te,Q,He,ie,ke);let Ht,Lt=le;if(ke!==null&&(Ht=R.get(ke),Lt=De,Lt.setIndex(Ht)),te.isMesh)Q.wireframe===!0?(ye.setLineWidth(Q.wireframeLinewidth*Xe()),Lt.setMode(W.LINES)):Lt.setMode(W.TRIANGLES);else if(te.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),ye.setLineWidth(ln*Xe()),te.isLineSegments?Lt.setMode(W.LINES):te.isLineLoop?Lt.setMode(W.LINE_LOOP):Lt.setMode(W.LINE_STRIP)}else te.isPoints?Lt.setMode(W.POINTS):te.isSprite&&Lt.setMode(W.TRIANGLES);if(te.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Lt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let ln=te._multiDrawStarts,$e=te._multiDrawCounts,xn=te._multiDrawCount,bt=ke?R.get(ke).bytesPerElement:1,Ki=We.get(Q).currentProgram.getUniforms();for(let cn=0;cn<xn;cn++)Ki.setValue(W,"_gl_DrawID",cn),Lt.render(ln[cn]/bt,$e[cn])}else if(te.isInstancedMesh)Lt.renderInstances(Ze,qt,te.count);else if(ie.isInstancedBufferGeometry){let ln=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,$e=Math.min(ie.instanceCount,ln);Lt.renderInstances(Ze,qt,$e)}else Lt.render(Ze,qt)};function xu(C,Z,ie,Q){B!==null&&C.isNodeMaterial&&B.setObject(Q,C),$===!0&&ce.setState(C,ie,!1),C.transparent===!0&&C.side===Zt&&C.forceSinglePass===!1?(C.side=Mn,C.needsUpdate=!0,dr(C,Z,Q),C.side=Vi,C.needsUpdate=!0,dr(C,Z,Q),C.side=Zt):dr(C,Z,Q)}this.compile=function(C,Z,ie=null){ie===null&&(ie=C),B!==null&&B.renderStart(C,Z,ie),S=ae.get(ie),S.init(Z),v.push(S),ie.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),C!==ie&&C.traverseVisible(function(te){te.isLight&&te.layers.test(Z.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),ge=this.localClippingEnabled,$=ce.init(this.clippingPlanes,ge),$===!0&&ce.setGlobalState(this.clippingPlanes,Z),B!==null&&Pe.render(S.state.shadowsArray,ie,Z);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Be=te.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let He=Be[qe];xu(He,ie,Z,te),Q.add(He)}else xu(Be,ie,Z,te),Q.add(Be)}),S=v.pop(),B!==null&&B.renderEnd(),Q},this.compileAsync=function(C,Z,ie=null){let Q=this.compile(C,Z,ie);return new Promise(te=>{function Be(){if(Q.forEach(function(qe){let ke=We.get(qe).currentProgram;(ke===void 0||ke.isReady())&&Q.delete(qe)}),Q.size===0){te(C);return}setTimeout(Be,10)}ze.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let rc=null;function Xp(C){rc&&rc(C)}function yu(){Ji.stop()}function _u(){Ji.start()}let Ji=new Rf;Ji.setAnimationLoop(Xp),typeof self!="undefined"&&Ji.setContext(self),this.setAnimationLoop=function(C){rc=C,Te.setAnimationLoop(C),C===null?Ji.stop():Ji.start()},Te.addEventListener("sessionstart",yu),Te.addEventListener("sessionend",_u),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(C,Z);let ie=Te.enabled===!0&&Te.isPresenting===!0,Q=P!==null&&(H===null||ie)&&P.begin(w,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(Z),Z=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,Z,H),S=ae.get(C,v.length),S.init(Z),S.state.textureUnits=Qe.getTextureUnits(),v.push(S),oe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?K.setFromArrayCamera(Z):ne.setFromProjectionMatrix(oe,kn,Z.reversedDepth),ge=this.localClippingEnabled,$=ce.init(this.clippingPlanes,ge),b=we.get(C,x.length),b.init(),x.push(b),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let qe=w.xr.getDepthSensingMesh();qe!==null&&oc(qe,Z,-1/0,w.sortObjects)}oc(C,Z,0,w.sortObjects),b.finish(),B!==null&&B.updateLights(S.state.lightsArray),w.sortObjects===!0&&b.sort(de,Ie),Ve=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Ve&&V.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),$===!0&&ce.beginShadows();let te=S.state.shadowsArray;if(Pe.render(te,C,Z),$===!0&&ce.endShadows(),(Q&&P.hasRenderPass())===!1){let qe=b.opaque,He=b.transmissive;if(S.setupLights(),Z.isArrayCamera){let ke=Z.cameras;if(He.length>0)for(let Je=0,at=ke.length;Je<at;Je++){let xt=ke[Je];Mu(qe,He,C,xt)}Ve&&V.render(C);for(let Je=0,at=ke.length;Je<at;Je++){let xt=ke[Je];Eu(b,C,xt,xt.viewport)}}else He.length>0&&Mu(qe,He,C,Z),Ve&&V.render(C),Eu(b,C,Z)}H!==null&&U===0&&(Qe.updateMultisampleRenderTarget(H),Qe.updateRenderTargetMipmap(H)),Q&&P.end(w),C.isScene===!0&&C.onAfterRender(w,C,Z),Le.resetDefaultState(),T=-1,L=null,v.pop(),v.length>0?(S=v[v.length-1],Qe.setTextureUnits(S.state.textureUnits),$===!0&&ce.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,B!==null&&B.renderEnd()};function oc(C,Z,ie,Q){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let qe=Z.isArrayCamera?K:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){Q&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(oe);let He=_e.update(C),ke=C.material;ke.visible&&b.push(C,He,ke,ie,Ae.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let qe=Z.isArrayCamera?K:ne;if(!C.frustumCulled||C.intersectsFrustum(qe)){let He=_e.update(C),ke=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ae.copy(He.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(oe)),Array.isArray(ke)){let Je=He.groups;for(let at=0,xt=Je.length;at<xt;at++){let Ze=Je[at],yt=ke[Ze.materialIndex];yt&&yt.visible&&b.push(C,He,yt,ie,Ae.z,Ze,Z)}}else ke.visible&&b.push(C,He,ke,ie,Ae.z,null,Z)}}}let Be=C.children;for(let qe=0,He=Be.length;qe<He;qe++)oc(Be[qe],Z,ie,Q)}function Eu(C,Z,ie,Q){let{opaque:te,transmissive:Be,transparent:qe}=C;S.setupLightsView(ie),$===!0&&ce.setGlobalState(w.clippingPlanes,ie),Q&&ye.viewport(F.copy(Q)),te.length>0&&To(te,Z,ie),Be.length>0&&To(Be,Z,ie),qe.length>0&&To(qe,Z,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Mu(C,Z,ie,Q){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let Ze=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ze?Jn:Sn,minFilter:wi,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Be=S.state.transmissionRenderTarget[Q.id],qe=Q.viewport||F;Be.setSize(qe.z*w.transmissionResolutionScale,qe.w*w.transmissionResolutionScale);let He=w.getRenderTarget(),ke=w.getActiveCubeFace(),Je=w.getActiveMipmapLevel();w.setRenderTarget(Be),w.getClearColor(Y),re=w.getClearAlpha(),re<1&&w.setClearColor(16777215,.5),w.clear(),Ve&&V.render(ie);let at=w.toneMapping;w.toneMapping=ri;let xt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),$===!0&&ce.setGlobalState(w.clippingPlanes,Q),To(C,ie,Q),Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let yt=0,qt=Z.length;yt<qt;yt++){let Ht=Z[yt],{object:Lt,geometry:ln,material:$e,group:xn}=Ht;if($e.side===Zt&&Lt.layers.test(Q.layers)){let bt=$e.side;$e.side=Mn,$e.needsUpdate=!0,vu(Lt,ie,Q,ln,$e,xn),$e.side=bt,$e.needsUpdate=!0,Ze=!0}}Ze===!0&&(Qe.updateMultisampleRenderTarget(Be),Qe.updateRenderTargetMipmap(Be))}w.setRenderTarget(He,ke,Je),w.setClearColor(Y,re),xt!==void 0&&(Q.viewport=xt),w.toneMapping=at}function To(C,Z,ie){let Q=Z.isScene===!0?Z.overrideMaterial:null;for(let te=0,Be=C.length;te<Be;te++){let qe=C[te],{object:He,geometry:ke,group:Je}=qe,at=qe.material;at.allowOverride===!0&&Q!==null&&(at=Q),He.layers.test(ie.layers)&&vu(He,Z,ie,ke,at,Je)}}function vu(C,Z,ie,Q,te,Be){B!==null&&te.isNodeMaterial&&B.setObject(C,te),C.onBeforeRender(w,Z,ie,Q,te,Be),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(w,Z,ie,Q,C,Be),te.transparent===!0&&te.side===Zt&&te.forceSinglePass===!1?(te.side=Mn,te.needsUpdate=!0,w.renderBufferDirect(ie,Z,Q,te,C,Be),te.side=Vi,te.needsUpdate=!0,w.renderBufferDirect(ie,Z,Q,te,C,Be),te.side=Zt):w.renderBufferDirect(ie,Z,Q,te,C,Be),C.onAfterRender(w,Z,ie,Q,te,Be)}function bu(C){let Z=0;for(let ie of C)ie.texture!==null&&Z++;return Z}function dr(C,Z,ie){Z.isScene!==!0&&(Z=Ye);let Q=We.get(C),te=S.state.lights,Be=S.state.shadowsArray,qe=te.state.version,He=se.getParameters(C,te.state,Be,Z,ie,S.state.lightProbeGridArray),ke=se.getProgramCacheKey(He),Je=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,Q.fog=Z.fog;let at=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=N.get(C.envMap||Q.environment,at),Q.envMapRotation=Q.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Je===void 0&&(C.addEventListener("dispose",Rt),Je=new Map,Q.programs=Je,Q.programVariants=new Map);let xt=Je.get(ke);if(xt!==void 0){if(Q.currentProgram===xt&&Q.lightsStateVersion===qe)return wu(C,He),xt}else He.uniforms=se.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,ie,He),C.onBeforeCompile(He,w),xt=se.acquireProgram(He,ke),Je.set(ke,xt),Q.uniforms=He.uniforms;let Ze=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=ce.uniform),wu(C,He),Q.needsLights=$p(C),Q.lightsStateVersion=qe,Q.needsLights&&(Ze.ambientLightColor.value=te.state.ambient,Ze.lightProbe.value=te.state.probe,Ze.sunLights.value=te.state.sun,Ze.sunLightShadows.value=te.state.sunShadow,Ze.directionalLights.value=te.state.directional,Ze.directionalLightShadows.value=te.state.directionalShadow,Ze.spotLights.value=te.state.spot,Ze.spotLightShadows.value=te.state.spotShadow,Ze.rectAreaLights.value=te.state.rectArea,Ze.ltc_1.value=te.state.rectAreaLTC1,Ze.ltc_2.value=te.state.rectAreaLTC2,Ze.pointLights.value=te.state.point,Ze.pointLightShadows.value=te.state.pointShadow,Ze.hemisphereLights.value=te.state.hemi,Ze.sunShadowMatrix.value=te.state.sunShadowMatrix,Ze.sunShadowCascade.value=te.state.sunShadowCascade,Ze.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ze.spotLightMatrix.value=te.state.spotLightMatrix,Ze.spotLightMap.value=te.state.spotLightMap,Ze.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=bu(S.state.lightProbeGridArray),Q.currentProgram=xt,Q.uniformsList=null,xt}function qp(C,Z,ie,Q,te){let Be=We.get(C),qe=Be.currentProgram.id+","+Q+","+te,He=Be.programVariants.get(qe);return He===void 0?(He=dr(C,Z,ie),Be.programVariants.set(qe,He)):(Be.currentProgram=He,Be.uniformsList=null,Be.outputColorSpace=Q,Be.toneMapping=te),He}function Su(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Qs.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function wu(C,Z){let ie=We.get(C);ie.outputColorSpace=Z.outputColorSpace,ie.batching=Z.batching,ie.batchingColor=Z.batchingColor,ie.instancing=Z.instancing,ie.instancingColor=Z.instancingColor,ie.instancingMorph=Z.instancingMorph,ie.skinning=Z.skinning,ie.morphTargets=Z.morphTargets,ie.morphNormals=Z.morphNormals,ie.morphColors=Z.morphColors,ie.morphTargetsCount=Z.morphTargetsCount,ie.numClippingPlanes=Z.numClippingPlanes,ie.numIntersection=Z.numClipIntersection,ie.vertexAlphas=Z.vertexAlphas,ie.vertexTangents=Z.vertexTangents,ie.toneMapping=Z.toneMapping}function Yp(C,Z,ie,Q,te){Z.isScene!==!0&&(Z=Ye),Qe.resetTextureUnits();let Be=Z.fog,qe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Z.environment:null,He=H===null?w.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:_t.workingColorSpace,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Je=N.get(Q.envMap||qe,ke),at=Q.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,xt=!!ie.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ze=!!ie.morphAttributes.position,yt=!!ie.morphAttributes.normal,qt=!!ie.morphAttributes.color,Ht=ri;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ht=w.toneMapping);let Lt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ln=Lt!==void 0?Lt.length:0,$e=We.get(Q),xn=S.state.lights;if($===!0&&(ge===!0||C!==L)){let kt=C===L&&Q.id===T;ce.setState(Q,C,kt)}let bt=!1,Ki=!1;Q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==xn.state.version||te.isBatchedMesh&&$e.batching===!1||!te.isBatchedMesh&&$e.batching===!0||te.isBatchedMesh&&$e.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&$e.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&$e.instancing===!1||!te.isInstancedMesh&&$e.instancing===!0||te.isSkinnedMesh&&$e.skinning===!1||!te.isSkinnedMesh&&$e.skinning===!0||te.isInstancedMesh&&$e.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&$e.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&$e.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&$e.instancingMorph===!1&&te.morphTexture!==null||$e.envMap!==Je||Q.fog===!0&&$e.fog!==Be||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==ce.numPlanes||$e.numIntersection!==ce.numIntersection)||$e.vertexAlphas!==at||$e.vertexTangents!==xt||$e.morphTargets!==Ze||$e.morphNormals!==yt||$e.morphColors!==qt||$e.morphTargetsCount!==ln||$e.numLightProbeGrids!==bu(S.state.lightProbeGridArray)?bt=!0:($e.outputColorSpace!==He||$e.toneMapping!==Ht)&&(Ki=!0):(bt=!0,$e.__version=Q.version);let cn=$e.currentProgram;(bt===!0||Ki===!0)&&(cn=Ki===!0?qp(Q,Z,te,He,Ht):dr(Q,Z,te),B&&Q.isNodeMaterial&&B.onUpdateProgram(Q,cn,$e));let Ro=!1,Ii=!1,ji=!1,vt=cn.getUniforms(),an=$e.uniforms;if(ye.useProgram(cn.program)&&(Ro=!0,Ii=!0,ji=!0),Q.id!==T&&(T=Q.id,Ii=!0),Ro||L!==C){ye.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(W,"projectionMatrix",C.projectionMatrix),vt.setValue(W,"viewMatrix",C.matrixWorldInverse);let tn=vt.map.cameraPosition;tn!==void 0&&tn.setValue(W,Ne.setFromMatrixPosition(C.matrixWorld)),it.logarithmicDepthBuffer&&vt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),L!==C&&(L=C,Ii=!0,ji=!0)}if($e.needsLights&&(xn.state.sunShadowMap.length>0&&vt.setValue(W,"sunShadowMap",xn.state.sunShadowMap,Qe),xn.state.directionalShadowMap.length>0&&vt.setValue(W,"directionalShadowMap",xn.state.directionalShadowMap,Qe),xn.state.spotShadowMap.length>0&&vt.setValue(W,"spotShadowMap",xn.state.spotShadowMap,Qe),xn.state.pointShadowMap.length>0&&vt.setValue(W,"pointShadowMap",xn.state.pointShadowMap,Qe)),te.isSkinnedMesh){vt.setOptional(W,te,"bindMatrix"),vt.setOptional(W,te,"bindMatrixInverse");let kt=te.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),vt.setValue(W,"boneTexture",kt.boneTexture,Qe))}te.isBatchedMesh&&(vt.setOptional(W,te,"batchingTexture"),vt.setValue(W,"batchingTexture",te._matricesTexture,Qe),vt.setOptional(W,te,"batchingIdTexture"),vt.setValue(W,"batchingIdTexture",te._indirectTexture,Qe),vt.setOptional(W,te,"batchingColorTexture"),te._colorsTexture!==null&&vt.setValue(W,"batchingColorTexture",te._colorsTexture,Qe));let zn=ie.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&he.update(te,ie,cn),(Ii||$e.receiveShadow!==te.receiveShadow)&&($e.receiveShadow=te.receiveShadow,vt.setValue(W,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Z.environment!==null&&(an.envMapIntensity.value=Z.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=sE()),Ii){if(vt.setValue(W,"toneMappingExposure",w.toneMappingExposure),$e.needsLights&&Zp(an,ji),Be&&Q.fog===!0&&Me.refreshFogUniforms(an,Be),Me.refreshMaterialUniforms(an,Q,J,be,S.state.transmissionRenderTarget[C.id]),$e.needsLights&&$e.numLightProbeGrids>0){let kt=_,tn=0;for(let di of S.state.lightProbeGridArray)di.texture!==null&&(kt.textures[tn]=di.texture,kt.min[tn]=di.boundingBox.min,kt.max[tn]=di.boundingBox.max,kt.resolution[tn]=di.resolution,tn++);for(let di in kt)kt[di].length=tn;an.probesSH.value=kt.textures,an.probesMin.value=kt.min,an.probesMax.value=kt.max,an.probesResolution.value=kt.resolution}Qs.upload(W,Su($e),an,Qe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Qs.upload(W,Su($e),an,Qe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(W,"center",te.center),vt.setValue(W,"modelViewMatrix",te.modelViewMatrix),vt.setValue(W,"normalMatrix",te.normalMatrix),vt.setValue(W,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let kt=Q.uniformsGroups;for(let tn=0,di=kt.length;tn<di;tn++){let Ru=kt[tn];je.update(Ru,cn),je.bind(Ru,cn)}}return cn}function Zp(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function $p(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,Z,ie){let Q=We.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=Z,We.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ie,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ie=We.get(C);ie.__webglFramebuffer=Z,ie.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ie=0){H=C,q=Z,U=ie;let Q=null,te=!1,Be=!1;if(C){let He=We.get(C);if(He.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(W.FRAMEBUFFER,He.__webglFramebuffer),F.copy(C.viewport),X.copy(C.scissor),me=C.scissorTest,ye.viewport(F),ye.scissor(X),ye.setScissorTest(me),T=-1;return}else if(He.__webglFramebuffer===void 0)Qe.setupRenderTarget(C);else if(He.__hasExternalTextures)Qe.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let at=C.depthTexture;if(He.__boundDepthTexture!==at){if(at!==null&&We.has(at)&&(C.width!==at.image.width||C.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Be=!0);let Je=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Je[Z])?Q=Je[Z][ie]:Q=Je[Z],te=!0):C.samples>0&&Qe.useMultisampledRTT(C)===!1?Q=We.get(C).__webglMultisampledFramebuffer:Array.isArray(Je)?Q=Je[ie]:Q=Je,F.copy(C.viewport),X.copy(C.scissor),me=C.scissorTest}else F.copy(Re).multiplyScalar(J).floor(),X.copy(Se).multiplyScalar(J).floor(),me=xe;if(ie!==0&&(Q=k),ye.bindFramebuffer(W.FRAMEBUFFER,Q)&&ye.drawBuffers(C,Q),ye.viewport(F),ye.scissor(X),ye.setScissorTest(me),te){let He=We.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,He.__webglTexture,ie)}else if(Be){let He=Z;for(let ke=0;ke<C.textures.length;ke++){let Je=We.get(C.textures[ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ke,Je.__webglTexture,ie,He)}}else if(C!==null&&ie!==0){let He=We.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,He.__webglTexture,ie)}T=-1};function Tu(C){let Z=We.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=it.textureFormatReadable(C.format),Z.__typeReadable=it.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ie,Q,te,Be,qe,He=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke){ye.bindFramebuffer(W.FRAMEBUFFER,ke);try{let Je=C.textures[He],at=Je.format,xt=Je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let Ze=Tu(Je);if(Ze.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-Q&&ie>=0&&ie<=C.height-te&&W.readPixels(Z,ie,Q,te,Ce.convert(at),Ce.convert(xt),Be)}finally{let Je=H!==null?We.get(H).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ie,Q,te,Be,qe,He=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(ke=ke[qe],Array.isArray(ke)&&(ke=ke[0])),ke)if(Z>=0&&Z<=C.width-Q&&ie>=0&&ie<=C.height-te){ye.bindFramebuffer(W.FRAMEBUFFER,ke);let Je=C.textures[He],at=Je.format,xt=Je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+He);let Ze=Tu(Je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.bufferData(W.PIXEL_PACK_BUFFER,Be.byteLength,W.STREAM_READ),W.readPixels(Z,ie,Q,te,Ce.convert(at),Ce.convert(xt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let qt=H!==null?We.get(H).__webglFramebuffer:null;ye.bindFramebuffer(W.FRAMEBUFFER,qt);let Ht=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Yd(W,Ht,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Be),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(yt),W.deleteSync(Ht),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ie=0){let Q=Math.pow(2,-ie),te=Math.floor(C.image.width*Q),Be=Math.floor(C.image.height*Q),qe=Z!==null?Z.x:0,He=Z!==null?Z.y:0;Qe.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,qe,He,te,Be),ye.unbindTexture()},this.copyTextureToTexture=function(C,Z,ie=null,Q=null,te=0,Be=0){let qe,He,ke,Je,at,xt,Ze,yt,qt,Ht=C.isCompressedTexture?C.mipmaps[Be]:C.image;if(ie!==null)qe=ie.max.x-ie.min.x,He=ie.max.y-ie.min.y,ke=ie.isBox3?ie.max.z-ie.min.z:1,Je=ie.min.x,at=ie.min.y,xt=ie.isBox3?ie.min.z:0;else{let vt=Math.pow(2,-te);qe=Math.floor(Ht.width*vt),He=Math.floor(Ht.height*vt),C.isDataArrayTexture?ke=Ht.depth:C.isData3DTexture?ke=Math.floor(Ht.depth*vt):ke=1,Je=0,at=0,xt=0}Q!==null?(Ze=Q.x,yt=Q.y,qt=Q.z):(Ze=0,yt=0,qt=0);let Lt=Ce.convert(Z.format),ln=Ce.convert(Z.type),$e;Z.isData3DTexture?(Qe.setTexture3D(Z,0),$e=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Qe.setTexture2DArray(Z,0),$e=W.TEXTURE_2D_ARRAY):(Qe.setTexture2D(Z,0),$e=W.TEXTURE_2D),ye.activeTexture(W.TEXTURE0),ye.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),ye.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),ye.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);let xn=ye.getParameter(W.UNPACK_ROW_LENGTH),bt=ye.getParameter(W.UNPACK_IMAGE_HEIGHT),Ki=ye.getParameter(W.UNPACK_SKIP_PIXELS),cn=ye.getParameter(W.UNPACK_SKIP_ROWS),Ro=ye.getParameter(W.UNPACK_SKIP_IMAGES);ye.pixelStorei(W.UNPACK_ROW_LENGTH,Ht.width),ye.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ht.height),ye.pixelStorei(W.UNPACK_SKIP_PIXELS,Je),ye.pixelStorei(W.UNPACK_SKIP_ROWS,at),ye.pixelStorei(W.UNPACK_SKIP_IMAGES,xt);let Ii=C.isDataArrayTexture||C.isData3DTexture,ji=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let vt=We.get(C),an=We.get(Z),zn=We.get(vt.__renderTarget),kt=We.get(an.__renderTarget);ye.bindFramebuffer(W.READ_FRAMEBUFFER,zn.__webglFramebuffer),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let tn=0;tn<ke;tn++)Ii&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(C).__webglTexture,te,xt+tn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,We.get(Z).__webglTexture,Be,qt+tn)),W.blitFramebuffer(Je,at,Je+qe,at+He,Ze,yt,Ze+qe,yt+He,W.DEPTH_BUFFER_BIT,W.NEAREST);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||We.has(C)){let vt=We.get(C),an=We.get(Z);ye.bindFramebuffer(W.READ_FRAMEBUFFER,I),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,O);for(let zn=0;zn<ke;zn++)Ii?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,vt.__webglTexture,te,xt+zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,vt.__webglTexture,te),ji?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,an.__webglTexture,Be,qt+zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,an.__webglTexture,Be),te!==0?W.blitFramebuffer(Je,at,Je+qe,at+He,Ze,yt,Ze+qe,yt+He,W.COLOR_BUFFER_BIT,W.NEAREST):ji?W.copyTexSubImage3D($e,Be,Ze,yt,qt+zn,Je,at,qe,He):W.copyTexSubImage2D($e,Be,Ze,yt,Je,at,qe,He);ye.bindFramebuffer(W.READ_FRAMEBUFFER,null),ye.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ji?C.isDataTexture||C.isData3DTexture?W.texSubImage3D($e,Be,Ze,yt,qt,qe,He,ke,Lt,ln,Ht.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D($e,Be,Ze,yt,qt,qe,He,ke,Lt,Ht.data):W.texSubImage3D($e,Be,Ze,yt,qt,qe,He,ke,Lt,ln,Ht):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Be,Ze,yt,qe,He,Lt,ln,Ht.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Be,Ze,yt,Ht.width,Ht.height,Lt,Ht.data):W.texSubImage2D(W.TEXTURE_2D,Be,Ze,yt,qe,He,Lt,ln,Ht);ye.pixelStorei(W.UNPACK_ROW_LENGTH,xn),ye.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt),ye.pixelStorei(W.UNPACK_SKIP_PIXELS,Ki),ye.pixelStorei(W.UNPACK_SKIP_ROWS,cn),ye.pixelStorei(W.UNPACK_SKIP_IMAGES,Ro),Be===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&W.generateMipmap($e),ye.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Qe.setTextureCube(C,0):C.isData3DTexture?Qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Qe.setTexture2DArray(C,0):Qe.setTexture2D(C,0),ye.unbindTexture()},this.resetState=function(){q=0,U=0,H=null,ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}});function oE(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aE(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function lE(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kf),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function cE(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case Yn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case Yn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vh)}function hE(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function uE(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(kf))}function dE(i){this.enabled!==!1&&this._handleKeyDown(i)}function fE(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case En.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case En.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case En.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case En.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(Vh)}function pE(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function mE(i){this.enabled!==!1&&i.preventDefault()}function gE(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xE(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ff,Vh,kf,Ol,Of,rE,Kt,wn,St,zh,kl,Gf=Li(()=>{yo();Ff={type:"change"},Vh={type:"start"},kf={type:"end"},Ol=new bi,Of=new In,rE=Math.cos(70*_h.DEG2RAD),Kt=new G,wn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},zh=1e-6,kl=class extends no{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Ln,this._lastTargetPosition=new G,this._quat=new Ln().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new G,this._rotateStart=new ve,this._rotateEnd=new ve,this._rotateDelta=new ve,this._panStart=new ve,this._panEnd=new ve,this._panDelta=new ve,this._dollyStart=new ve,this._dollyEnd=new ve,this._dollyDelta=new ve,this._dollyDirection=new G,this._mouse=new ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aE.bind(this),this._onPointerDown=oE.bind(this),this._onPointerUp=lE.bind(this),this._onContextMenu=mE.bind(this),this._onMouseWheel=uE.bind(this),this._onKeyDown=dE.bind(this),this._onTouchStart=fE.bind(this),this._onTouchMove=pE.bind(this),this._onMouseDown=cE.bind(this),this._onMouseMove=hE.bind(this),this._interceptControlDown=gE.bind(this),this._interceptControlUp=xE.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ff),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Kt.copy(t).sub(this.target),Kt.applyQuaternion(this._quat),this._spherical.setFromVector3(Kt),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=wn:n>Math.PI&&(n-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Kt.setFromSpherical(this._spherical),Kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Kt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new G(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ol.origin.copy(this.object.position),Ol.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ol.direction))<rE?this.object.lookAt(this.target):(Of.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ol.intersectPlane(Of,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>zh||this._lastTargetPosition.distanceToSquared(this.target)>zh?(this.dispatchEvent(Ff),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Kt.setFromMatrixColumn(t,0),Kt.multiplyScalar(-e),this._panOffset.add(Kt)}_panUp(e,t){this.screenSpacePanning===!0?Kt.setFromMatrixColumn(t,1):(Kt.setFromMatrixColumn(t,0),Kt.crossVectors(this.object.up,Kt)),Kt.multiplyScalar(e),this._panOffset.add(Kt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Kt.copy(s).sub(this.target);let r=Kt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function At(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function yE(i,e){let t=parseInt(i.replace("#",""),16),n=Math.min(255,Math.max(0,(t>>16&255)+e)),s=Math.min(255,Math.max(0,(t>>8&255)+e)),r=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${n},${s},${r})`}function zf(i,e="#e2d5bf",t=5){let n=`${i}|${e}|${t}`;if(Dt.has(n))return Dt.get(n);let s=256,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),a.fillStyle=e,a.fillRect(0,0,s,r);for(let f=0;f<480;f++){let g=f*73%s,y=f*137%r;a.fillStyle=f%2===0?"rgba(40,35,28,0.05)":"rgba(255,255,255,0.06)",a.fillRect(g,y,3,2)}if(a.fillStyle="rgba(72, 68, 62, 0.28)",a.fillRect(0,r-22,s,22),i==="bungalow"){a.strokeStyle="rgba(92, 50, 38, 0.22)",a.lineWidth=1;for(let y=12;y<r-22;y+=14)a.beginPath(),a.moveTo(0,y),a.lineTo(s,y),a.stroke();let f=4,g=s/f;for(let y=0;y<f;y++){let m=y*g;if(y===1)a.fillStyle="#4e6c5a",a.fillRect(m+14,r-108,34,86),a.strokeStyle="#33483b",a.lineWidth=2,a.strokeRect(m+14,r-108,34,86);else{let p=m+12,E=r-118,M=38,_=48;a.fillStyle="#3e5460",a.fillRect(p,E,M,_),a.strokeStyle="#f2eadb",a.lineWidth=3,a.strokeRect(p,E,M,_),a.lineWidth=1.5,a.beginPath(),a.moveTo(p+M/2,E),a.lineTo(p+M/2,E+_),a.moveTo(p,E+_*.45),a.lineTo(p+M,E+_*.45),a.stroke(),y!==3&&(c.fillStyle="#ffcb77",c.fillRect(p+3,E+3,M-6,_-6))}}}else if(i==="apt_red"||i==="apt_grey"){if(i==="apt_red"){a.strokeStyle="rgba(235, 224, 206, 0.22)",a.lineWidth=1;for(let p=8;p<r-22;p+=10)a.beginPath(),a.moveTo(0,p),a.lineTo(s,p),a.stroke()}let f=Math.max(3,Math.min(7,t)),g=3,y=(r-28)/f,m=s/g;for(let p=0;p<f;p++){let E=10+p*y;a.fillStyle="rgba(80, 75, 65, 0.14)",a.fillRect(0,E+y-3,s,2);for(let M=0;M<g;M++){let _=M*m,b=M===1,S=Math.round(m*.54),x=_+(m-S)/2,v=E+6,P=y*.58;a.fillStyle="#435c69",a.fillRect(x,v,S,P),a.strokeStyle="#efe9dc",a.lineWidth=2.2,a.strokeRect(x,v,S,P),a.beginPath(),a.moveTo(x+S/2,v),a.lineTo(x+S/2,v+P),a.stroke(),b&&(a.fillStyle=yE(e,-18),a.fillRect(x-4,v+P*.55,S+8,y*.34),a.strokeStyle="rgba(50,55,52,0.35)",a.lineWidth=1.5,a.strokeRect(x-4,v+P*.55,S+8,y*.34));let w=(p*17+M*31+t*13)%10;w<6&&(c.fillStyle=w%2===0?"#ffd07d":"#ffba5c",c.fillRect(x+2,v+2,S-4,b?P*.5:P-4))}}}else if(i==="sawtooth_factory"||i==="workshop"||i==="boiler_house"||i==="tool_workshop"){let g=s/6;a.fillStyle=i==="boiler_house"?"rgba(65, 58, 55, 0.45)":"rgba(165, 78, 62, 0.22)",a.fillRect(0,r*.56,s,10);for(let y=0;y<6;y++){let m=y*g;a.fillStyle="rgba(70, 68, 62, 0.16)",a.fillRect(m,0,5,r);let p=m+9,E=24,M=g-14,_=82;a.fillStyle="#3d5159",a.fillRect(p,E,M,_),a.strokeStyle="#cdd6d6",a.lineWidth=1.5,a.strokeRect(p,E,M,_);for(let b=1;b<3;b++)a.beginPath(),a.moveTo(p+M*b/3,E),a.lineTo(p+M*b/3,E+_),a.stroke();for(let b=1;b<4;b++)a.beginPath(),a.moveTo(p,E+_*b/4),a.lineTo(p+M,E+_*b/4),a.stroke();(y%2===0||i==="boiler_house")&&(c.fillStyle="#ffe199",c.fillRect(p+2,E+2,M-4,_-4)),(y===2||y===3)&&(a.fillStyle=i==="tool_workshop"?"#be342b":"#4e5d63",a.fillRect(m+6,r-96,g-8,96),a.strokeStyle=i==="tool_workshop"?"#7b1d17":"#2d373b",a.lineWidth=2,a.strokeRect(m+6,r-96,g-8,96))}}else if(i==="school"){a.fillStyle="#8b3e36",a.fillRect(0,r-28,s,28),a.fillStyle="#c83b2c",a.fillRect(0,0,s,10);let f=Math.max(2,Math.min(3,t)),g=6,y=(r-42)/f,m=s/g;for(let p=0;p<f;p++){let E=14+p*y;for(let M=0;M<g;M++){let _=M*m+6,b=E+10,S=m-12,x=y*.64;a.fillStyle="#475c66",a.fillRect(_,b,S,x),a.strokeStyle="#8e322b",a.lineWidth=2.5,a.strokeRect(_,b,S,x),a.lineWidth=1.4,a.beginPath(),a.moveTo(_+S/2,b),a.lineTo(_+S/2,b+x),a.moveTo(_,b+x*.36),a.lineTo(_+S,b+x*.36),a.stroke(),(p+M)%2===0&&(c.fillStyle="#ffdf93",c.fillRect(_+2,b+2,S-4,x-4))}}}else{let f=Math.max(2,Math.min(5,t)),g=3,y=(r-34)/f,m=s/g;a.fillStyle=i==="school"?"#b8533b":"#6b7576",a.fillRect(0,0,s,12);for(let p=0;p<f;p++){let E=16+p*y;a.fillStyle="rgba(80, 75, 65, 0.12)",a.fillRect(0,E+y-3,s,2);for(let M=0;M<g;M++){let _=Math.round(m*.52),b=M*m+(m-_)/2,S=E+6,x=y*.64;a.fillStyle="#3f5a69",a.fillRect(b,S,_,x),a.strokeStyle="#f5f0e6",a.lineWidth=2.4,a.strokeRect(b,S,_,x),a.lineWidth=1.6,a.beginPath(),a.moveTo(b+_/2,S),a.lineTo(b+_/2,S+x),a.moveTo(b,S+x*.35),a.lineTo(b+_,S+x*.35),a.stroke(),(p+M)%2===0&&(c.fillStyle="#ffda88",c.fillRect(b+2,S+2,_-4,x-4))}}}let h=new Tt(o);h.wrapS=ni,h.wrapT=vn,h.colorSpace=pt,h.anisotropy=4;let d=new Tt(l);d.wrapS=ni,d.wrapT=vn;let u={map:h,emissiveMap:d};return Dt.set(n,u),u}function Wh(i="#c98468",e="one_door_two_windows"){let t=`guard_house|${i}|${e}`;if(Dt.has(t))return Dt.get(t);let n=(p,E)=>{let M=At(p,E),_=M.getContext("2d");_.fillStyle=i,_.fillRect(0,0,p,E),_.strokeStyle="rgba(92, 50, 38, 0.22)",_.lineWidth=1;for(let b=12;b<E-18;b+=12)_.beginPath(),_.moveTo(0,b),_.lineTo(p,b),_.stroke();return _.fillStyle="#e8e0cf",_.fillRect(0,0,p,10),_.fillStyle="rgba(72, 68, 62, 0.34)",_.fillRect(0,E-18,p,18),{c:M,ctx:_}},s=(p,E,M,_,b,S)=>{p.fillStyle="#e6dfd0",p.fillRect(M-4,_+S,b+8,6),p.fillStyle="#38515e",p.fillRect(M,_,b,S),p.strokeStyle="#f4ede0",p.lineWidth=3.2,p.strokeRect(M,_,b,S),p.lineWidth=1.8,p.beginPath(),p.moveTo(M+b/2,_),p.lineTo(M+b/2,_+S),p.moveTo(M,_+S*.36),p.lineTo(M+b,_+S*.36),p.stroke(),E&&(E.fillStyle="#ffd680",E.fillRect(M+3,_+3,b-6,S-6))},r=(p,E,M,_,b,S)=>{p.fillStyle="#ece5d6",p.fillRect(M-4,_-4,b+8,S+4),p.fillStyle="#3f6350",p.fillRect(M,_,b,S),p.strokeStyle="#253c30",p.lineWidth=2.5,p.strokeRect(M,_,b,S),p.fillStyle="#3a5360",p.fillRect(M+8,_+8,b-16,30),p.strokeStyle="#ece5d6",p.lineWidth=1.6,p.strokeRect(M+8,_+8,b-16,30),E&&(E.fillStyle="#ffcf72",E.fillRect(M+9,_+9,b-18,28)),p.fillStyle="#dfd6b6",p.fillRect(M+b-10,_+S*.54,5,9)},o=256,a=144,{c:l,ctx:c}=n(o,a),h=At(o,a),d=h.getContext("2d");d.fillStyle="#000000",d.fillRect(0,0,o,a),e==="one_door_one_window"?(r(c,d,34,34,62,a-18-34),s(c,d,134,40,84,58)):(s(c,d,22,42,54,52),s(c,d,o-22-54,42,54,52),r(c,d,104,38,48,a-18-38));let{c:u}=n(o,a),f=new Tt(l);f.colorSpace=pt;let g=new Tt(h);g.colorSpace=pt;let y=new Tt(u);y.colorSpace=pt;let m={frontMap:f,frontEmissive:g,sideMap:y};return Dt.set(t,m),m}function Vf(i="#a54f40"){let e=`exact_school|${i}`;if(Dt.has(e))return Dt.get(e);let t=(U,H,T)=>{U.fillStyle=i,U.fillRect(0,0,H,T);let L=8,F=18;U.strokeStyle="rgba(235, 224, 206, 0.24)",U.lineWidth=1;for(let X=0;X<T;X+=L){U.beginPath(),U.moveTo(0,X),U.lineTo(H,X),U.stroke();let me=X/L%2*(F/2);for(let Y=me;Y<H;Y+=F)(Y*13+X*7)%11===0?(U.fillStyle="rgba(70, 26, 18, 0.14)",U.fillRect(Y+1,X+1,F-2,L-2)):(Y*17+X*5)%13===0&&(U.fillStyle="rgba(215, 130, 102, 0.12)",U.fillRect(Y+1,X+1,F-2,L-2)),U.beginPath(),U.moveTo(Y,X),U.lineTo(Y,X+L),U.stroke()}U.fillStyle="rgba(55, 20, 16, 0.28)",U.fillRect(0,0,H,10),U.fillStyle="rgba(82, 34, 28, 0.36)",U.fillRect(0,T-16,H,16)},n=(U,H,T,L,F,X,me=!0)=>{U.fillStyle="#d6cfc2",U.fillRect(T-2,L+X,F+4,4),U.fillStyle="#384c57",U.fillRect(T,L,F,X),U.strokeStyle="#7c251d",U.lineWidth=2.6,U.strokeRect(T,L,F,X),U.strokeStyle="#923026",U.lineWidth=1.4;for(let Y=1;Y<3;Y++)U.beginPath(),U.moveTo(T+F*Y/3,L),U.lineTo(T+F*Y/3,L+X),U.stroke();for(let Y=1;Y<4;Y++)U.beginPath(),U.moveTo(T,L+X*Y/4),U.lineTo(T+F,L+X*Y/4),U.stroke();me&&H&&(H.fillStyle="#ffd985",H.fillRect(T+3,L+3,F-6,X-6))},s=1024,r=256,o=At(s,r),a=o.getContext("2d"),l=At(s,r),c=l.getContext("2d");c.fillStyle="#000000",c.fillRect(0,0,s,r),t(a,s,r);let h=24,u=(s-h*2)/16,f=u*.62,g=72,y=76,m=22,p=148;[0,2,4,6,10,12,14,16].forEach(U=>{let H=h+U*u-5;a.fillStyle="rgba(220, 198, 178, 0.32)",a.fillRect(H,10,10,r-26),a.strokeStyle="rgba(72, 28, 20, 0.25)",a.lineWidth=1,a.strokeRect(H,10,10,r-26)});let M={1:"团",2:"结",3:"紧",4:"张"},_={11:"严",12:"肃",13:"活",14:"泼"};for(let U=0;U<16;U++){let H=h+(U+.5)*u,T=H-f/2;if(n(a,c,T,m,f,g,U%3!==1),U===7){let F=u*1.66,X=104,me=h+7*u+(u*2-F)/2,Y=r-X-4;a.fillStyle="#2d3538",a.fillRect(me,Y,F,X),a.strokeStyle="#6d2b22",a.lineWidth=3,a.strokeRect(me,Y,F,X),a.strokeStyle="#8b999e",a.lineWidth=2,a.beginPath(),a.moveTo(me+F/2,Y),a.lineTo(me+F/2,Y+X),a.moveTo(me,Y+28),a.lineTo(me+F,Y+28),a.stroke(),c.fillStyle="#ffe5a3",c.fillRect(me+8,Y+8,F-16,X-18)}else U!==8&&n(a,c,T,p,f,y,U%2===0);let L=M[U]||_[U]||null;if(L){let me=H-21,Y=100;a.fillStyle="#f8f4ea",a.fillRect(me,Y,42,42),a.strokeStyle="rgba(130, 118, 102, 0.65)",a.lineWidth=1.6,a.strokeRect(me,Y,42,42),a.fillStyle="#c82b23",a.font='bold 30px "Microsoft YaHei", "SimHei", serif',a.textAlign="center",a.textBaseline="middle",a.fillText(L,H,Y+42/2+1)}}let b=At(s,r),S=b.getContext("2d");t(S,s,r);for(let U=0;U<16;U++){let T=h+(U+.5)*u-f/2;n(S,null,T,m,f,g,!1),n(S,null,T,p,f,y,!1)}let x=At(256,256),v=x.getContext("2d"),P=At(256,256),w=P.getContext("2d");w.fillStyle="#000000",w.fillRect(0,0,256,256),t(v,256,256),n(v,w,96,24,64,72,!0),n(v,w,96,148,64,76,!0);let D=At(512,256),B=D.getContext("2d"),k=At(512,256),I=k.getContext("2d");I.fillStyle="#000000",I.fillRect(0,0,512,256),t(B,512,256);for(let U=0;U<5;U++){let H=32+U*94;if(n(B,I,H,24,54,72,U%2===0),U===2){let T=H-6,L=66,F=104,X=256-F-4;B.fillStyle="#ebe4d6",B.fillRect(T-5,X-5,L+10,F+5),B.fillStyle="#335947",B.fillRect(T,X,L,F),B.strokeStyle="#1f362b",B.lineWidth=3,B.strokeRect(T,X,L,F),B.fillStyle="#2d434e",B.fillRect(T+5,X+5,L-10,20),B.fillRect(T+6,X+30,L/2-9,40),B.fillRect(T+L/2+3,X+30,L/2-9,40),B.strokeStyle="#ece5d6",B.lineWidth=1.8,B.strokeRect(T+5,X+5,L-10,20),B.strokeRect(T+6,X+30,L/2-9,40),B.strokeRect(T+L/2+3,X+30,L/2-9,40),B.strokeStyle="#1c2f26",B.lineWidth=2.4,B.beginPath(),B.moveTo(T+L/2,X+27),B.lineTo(T+L/2,X+F),B.stroke(),B.fillStyle="#e6d8b5",B.fillRect(T+L/2-7,X+64,4,12),B.fillRect(T+L/2+3,X+64,4,12),I.fillStyle="#ffd984",I.fillRect(T+6,X+6,L-12,18),I.fillRect(T+7,X+31,L/2-11,38),I.fillRect(T+L/2+4,X+31,L/2-11,38)}else n(B,I,H,148,54,76,U%2===1)}let O=(U,H=!0)=>{let T=new Tt(U);return H&&(T.colorSpace=pt),T.anisotropy=4,T},q={mainFront:O(o,!0),mainEmissive:O(l,!1),mainBack:O(b,!0),wingFront:O(x,!0),wingFrontEmissive:O(P,!1),wingWest:O(D,!0),wingWestEmissive:O(k,!1)};return Dt.set(e,q),q}function Wf(){if(Dt.has("red_brick_fence"))return Dt.get("red_brick_fence");let i=256,e=128,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c4c3c",n.fillRect(0,0,i,e);let s=10,r=24;n.strokeStyle="rgba(232, 222, 206, 0.32)",n.lineWidth=1.2;for(let a=12;a<e-14;a+=s){n.beginPath(),n.moveTo(0,a),n.lineTo(i,a),n.stroke();let l=Math.floor(a/s),c=l%2*(r/2);for(let h=c-r;h<i;h+=r){let d=(l*17+Math.abs(h)*13)%11;d<2?(n.fillStyle="rgba(72, 28, 20, 0.22)",n.fillRect(h+1,a+1,r-2,s-2)):d>8&&(n.fillStyle="rgba(196, 108, 82, 0.2)",n.fillRect(h+1,a+1,r-2,s-2)),n.beginPath(),n.moveTo(h,a),n.lineTo(h,a+s),n.stroke()}}n.fillStyle="#7e6a5e",n.fillRect(0,0,i,12),n.fillStyle="rgba(40, 22, 16, 0.35)",n.fillRect(0,12,i,3),n.fillStyle="rgba(92, 74, 60, 0.45)",n.fillRect(0,e-14,i,14);let o=new Tt(t);return o.wrapS=ni,o.wrapT=vn,o.colorSpace=pt,o.anisotropy=4,Dt.set("red_brick_fence",o),o}function Xf(i="#a6493b"){let e=`auditorium|${i}`;if(Dt.has(e))return Dt.get(e);let t=(y,m,p)=>{y.fillStyle=i,y.fillRect(0,0,m,p);let E=8,M=20;y.strokeStyle="rgba(235, 224, 206, 0.25)",y.lineWidth=1;for(let _=0;_<p;_+=E){y.beginPath(),y.moveTo(0,_),y.lineTo(m,_),y.stroke();let b=_/E%2*(M/2);for(let S=b;S<m;S+=M)(S*11+_*7)%9===0&&(y.fillStyle="rgba(65, 22, 16, 0.16)",y.fillRect(S+1,_+1,M-2,E-2)),y.beginPath(),y.moveTo(S,_),y.lineTo(S,_+E),y.stroke()}y.fillStyle="#e7dfd0",y.fillRect(0,0,m,12),y.fillStyle="rgba(72, 26, 20, 0.42)",y.fillRect(0,p-24,m,24)},n=At(512,256),s=n.getContext("2d"),r=At(512,256),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,512,256),t(s,512,256);let a=6,l=512/a;for(let y=0;y<a;y++){let m=y*l;s.fillStyle="rgba(225, 208, 190, 0.24)",s.fillRect(m,12,10,220),s.strokeStyle="rgba(68, 26, 20, 0.32)",s.strokeRect(m,12,10,220);let p=m+20,E=46,M=l-30,_=136,b=M/2,S=x=>{x.beginPath(),x.arc(p+b,E+b,b,Math.PI,0,!1),x.lineTo(p+M,E+_),x.lineTo(p,E+_),x.closePath()};s.fillStyle="#32444f",S(s),s.fill(),s.strokeStyle="#efe7d8",s.lineWidth=3,s.stroke(),s.lineWidth=1.6,s.beginPath(),s.moveTo(p+b,E),s.lineTo(p+b,E+_);for(let x=1;x<=3;x++)s.moveTo(p,E+b+(_-b)*x/4),s.lineTo(p+M,E+b+(_-b)*x/4);s.stroke(),o.fillStyle="#ffd57a",S(o),o.fill()}let c=At(512,256),h=c.getContext("2d"),d=At(512,256),u=d.getContext("2d");u.fillStyle="#000000",u.fillRect(0,0,512,256),t(h,512,256);for(let y=0;y<3;y++){let m=166+y*62,p=132,E=54,M=112;h.fillStyle="#8b241c",h.fillRect(m,p,E,M),h.strokeStyle="#f2e8d4",h.lineWidth=2.5,h.strokeRect(m,p,E,M),h.fillStyle="#3b4e5a",h.fillRect(m+8,p+10,E-16,40),u.fillStyle="#ffe194",u.fillRect(m+8,p+10,E-16,40),h.fillStyle="#364854",h.fillRect(m+4,p-42,E-8,30),h.strokeStyle="#efe7d8",h.lineWidth=2,h.strokeRect(m+4,p-42,E-8,30),u.fillStyle="#ffd67d",u.fillRect(m+6,p-40,E-12,26)}[48,386].forEach((y,m)=>{h.fillStyle="#f4ebd6",h.fillRect(y,144,78,64),h.strokeStyle="#6f271e",h.lineWidth=3,h.strokeRect(y,144,78,64),h.fillStyle=m===0?"#c44632":"#356054",h.fillRect(y+8,152,62,34),h.fillStyle="#fff5dc",h.font='bold 13px "Microsoft YaHei", sans-serif',h.textAlign="center",h.fillText(m===0?"晚间电影":"职工大会",y+39,174),h.fillStyle="#32444f",h.fillRect(y+12,46,54,70),h.strokeStyle="#efe7d8",h.lineWidth=2.5,h.strokeRect(y+12,46,54,70),u.fillStyle="#ffd57a",u.fillRect(y+15,49,48,64)});let f=(y,m=!0)=>{let p=new Tt(y);return m&&(p.colorSpace=pt),p.anisotropy=4,p},g={sideMap:f(n,!0),sideEmissive:f(r,!1),frontMap:f(c,!0),frontEmissive:f(d,!1)};return Dt.set(e,g),g}function qf(){if(Dt.has("red_brick_tower"))return Dt.get("red_brick_tower");let i=256,e=256,t=At(i,e),n=t.getContext("2d");n.fillStyle="#9c5441",n.fillRect(0,0,i,e);let s=8,r=20;n.strokeStyle="rgba(224, 210, 192, 0.28)",n.lineWidth=1;for(let l=0;l<e;l+=s){n.beginPath(),n.moveTo(0,l),n.lineTo(i,l),n.stroke();let c=Math.floor(l/s),h=c%2*(r/2);for(let d=h-r;d<i;d+=r){let u=(c*19+Math.abs(d)*13)%13;u<3?(n.fillStyle="rgba(66, 28, 20, 0.2)",n.fillRect(d+1,l+1,r-2,s-2)):u>10&&(n.fillStyle="rgba(188, 108, 80, 0.16)",n.fillRect(d+1,l+1,r-2,s-2)),n.beginPath(),n.moveTo(d,l),n.lineTo(d,l+s),n.stroke()}}let o=n.createLinearGradient(0,0,0,34);o.addColorStop(0,"rgba(42, 24, 18, 0.32)"),o.addColorStop(1,"rgba(42, 24, 18, 0)"),n.fillStyle=o,n.fillRect(0,0,i,34);let a=new Tt(t);return a.wrapS=ni,a.wrapT=ni,a.colorSpace=pt,a.anisotropy=4,Dt.set("red_brick_tower",a),a}function Yf(i="#c9866b"){let e=`old_shop|${i}`;if(Dt.has(e))return Dt.get(e);let t=512,n=256,s=At(t,n),r=s.getContext("2d"),o=At(t,n),a=o.getContext("2d");a.fillStyle="#000000",a.fillRect(0,0,t,n),r.fillStyle=i,r.fillRect(0,0,t,n),r.strokeStyle="rgba(235, 224, 206, 0.22)",r.lineWidth=1;for(let f=12;f<n;f+=10)r.beginPath(),r.moveTo(0,f),r.lineTo(t,f),r.stroke();r.fillStyle="#e7dfd0",r.fillRect(0,0,t,14),r.fillStyle="#f3ebd8",r.fillRect(14,26,t-28,66),r.strokeStyle="#9e3828",r.lineWidth=3,r.strokeRect(14,26,t-28,66),r.fillStyle="#b93224",r.font='bold 34px "Microsoft YaHei", "SimHei", serif',r.textAlign="center",r.textBaseline="middle",r.fillText("职 工 商 店  ·  百 货 副 食",t/2,59,t-48),r.fillStyle="#7b3e30",r.fillRect(0,102,t,10);let l=5,c=t/l;for(let f=0;f<l;f++){let g=f*c;if(r.fillStyle="rgba(235, 224, 208, 0.35)",r.fillRect(g,112,8,n-112),f===2){let y=g+12,m=122,p=c-18,E=n-m-4;r.fillStyle="#38584b",r.fillRect(y,m,p,E),r.strokeStyle="#f5efe0",r.lineWidth=3,r.strokeRect(y,m,p,E),r.fillStyle="#4e6f7a",r.fillRect(y+7,m+10,p/2-11,E*.52),r.fillRect(y+p/2+4,m+10,p/2-11,E*.52),a.fillStyle="#ffe091",a.fillRect(y+7,m+10,p/2-11,E*.52),a.fillRect(y+p/2+4,m+10,p/2-11,E*.52)}else{let y=g+11,m=122,p=c-16,E=96;r.fillStyle="#3f5a66",r.fillRect(y,m,p,E),r.fillStyle="rgba(245, 218, 165, 0.38)",r.fillRect(y+6,m+28,p-12,5),r.fillRect(y+6,m+56,p-12,5),r.fillStyle="rgba(218, 86, 62, 0.55)",r.fillRect(y+10,m+16,16,12),r.fillRect(y+38,m+44,18,12),r.fillStyle="rgba(242, 198, 92, 0.55)",r.fillRect(y+32,m+16,20,12),r.fillRect(y+14,m+44,16,12),r.strokeStyle="#f3ecdc",r.lineWidth=3,r.strokeRect(y,m,p,E),r.lineWidth=1.6,r.beginPath(),r.moveTo(y+p/2,m),r.lineTo(y+p/2,m+E),r.moveTo(y,m+24),r.lineTo(y+p,m+24),r.stroke(),r.fillStyle="rgba(92, 42, 32, 0.38)",r.fillRect(y-2,m+E+2,p+4,n-(m+E+2)),a.fillStyle="#ffd982",a.fillRect(y+3,m+3,p-6,E-6)}}let h=new Tt(s);h.colorSpace=pt,h.anisotropy=4;let d=new Tt(o),u={map:h,emissiveMap:d};return Dt.set(e,u),u}function Zf(){let i=At(1024,512),e=i.getContext("2d");e.fillStyle="#d3be97",e.fillRect(0,0,1024,512);for(let l=0;l<2400;l++){let c=l*197%1024,h=l*89%512;e.fillStyle=l%2===0?"rgba(130, 102, 65, 0.14)":"rgba(255, 248, 232, 0.16)",e.fillRect(c,h,5,3)}let t=(l,c)=>{let h=(512-c*2)/2;e.beginPath(),e.arc(l+h,256,h,Math.PI/2,Math.PI*1.5),e.lineTo(1024-l-h,c),e.arc(1024-l-h,256,h,-Math.PI/2,Math.PI/2),e.closePath(),e.stroke()};e.strokeStyle="rgba(150, 136, 114, 0.42)",e.lineWidth=42,t(24,34),e.strokeStyle="rgba(255, 252, 245, 0.78)",e.lineWidth=3.5,t(14,14),e.lineWidth=2,t(28,28),t(42,42),e.lineWidth=3.5,t(56,56);let n=128,s=78,r=768,o=356;e.fillStyle="rgba(155, 152, 112, 0.28)",e.fillRect(n,s,r,o),e.strokeStyle="rgba(255, 252, 245, 0.88)",e.lineWidth=4,e.strokeRect(n,s,r,o),e.beginPath(),e.moveTo(512,s),e.lineTo(512,s+o),e.stroke(),e.beginPath(),e.arc(512,256,62,0,Math.PI*2),e.stroke(),e.fillStyle="#fffcf5",e.beginPath(),e.arc(512,256,5,0,Math.PI*2),e.fill(),e.strokeRect(n,148,112,216),e.strokeRect(n,204,42,104),e.beginPath(),e.arc(n+80,256,48,-.82,.82),e.stroke(),e.strokeRect(n+r-112,148,112,216),e.strokeRect(n+r-42,204,42,104),e.beginPath(),e.arc(n+r-80,256,48,Math.PI-.82,Math.PI+.82),e.stroke();let a=new Tt(i);return a.colorSpace=pt,a.anisotropy=4,a}function $f(){let t=At(724,476),n=t.getContext("2d");n.fillStyle="#cfc9bc",n.fillRect(0,0,724,476);for(let o=0;o<1400;o++){let a=o*113%724,l=o*67%476;n.fillStyle=o%2===0?"rgba(90,88,82,0.08)":"rgba(255,255,255,0.1)",n.fillRect(a,l,4,3)}let s=(o,a,l,c)=>{n.fillStyle="rgba(176, 168, 152, 0.42)",n.fillRect(o,a,l,c),n.strokeStyle="rgba(255, 255, 255, 0.92)",n.lineWidth=3.5,n.strokeRect(o,a,l,c);let h=o+l/2,d=a+c/2;n.beginPath(),n.moveTo(o,d),n.lineTo(o+l,d),n.stroke(),n.beginPath(),n.arc(h,d,30,0,Math.PI*2),n.stroke();let u=74,f=92;n.strokeRect(h-u/2,a,u,f),n.beginPath(),n.arc(h,a+f,28,0,Math.PI),n.stroke(),n.beginPath(),n.arc(h,a+26,98,.22,Math.PI-.22),n.stroke(),n.strokeRect(h-u/2,a+c-f,u,f),n.beginPath(),n.arc(h,a+c-f,28,Math.PI,Math.PI*2),n.stroke(),n.beginPath(),n.arc(h,a+c-26,98,Math.PI+.22,Math.PI*2-.22),n.stroke()};s(76,22,236,432),s(412,22,236,432);let r=new Tt(t);return r.colorSpace=pt,r.anisotropy=4,r}function Jf(){let i=At(256,256),e=i.getContext("2d");e.fillStyle="#2b2d30",e.fillRect(0,0,256,256);for(let n=0;n<1600;n++){let s=n*89%256,r=n*61%256,o=22+n%34;e.fillStyle=`rgba(${o},${o},${o+4},0.55)`,e.fillRect(s,r,4+n%4,3+n%3)}e.strokeStyle="rgba(110, 108, 102, 0.25)",e.lineWidth=6,e.beginPath(),e.moveTo(10,180),e.quadraticCurveTo(120,145,240,210),e.stroke();let t=new Tt(i);return t.colorSpace=pt,t}function us(i,e="#b73c2a",t="#fff7e6"){let n=`${i}|${e}|${t}`;if(tr.has(n))return tr.get(n);let s=At(512,96),r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,96),r.strokeStyle="rgba(255, 244, 214, 0.8)",r.lineWidth=4,r.strokeRect(6,6,500,84),r.fillStyle=t,r.font='bold 42px "Microsoft YaHei", "PingFang SC", "Noto Serif SC", serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,256,50,470);let o=new Tt(s);return o.colorSpace=pt,tr.set(n,o),o}function nr(i="2004 记忆档案",e="2004.08"){let t=At(560,360),n=t.getContext("2d");n.fillStyle="#f5eedc",n.fillRect(0,0,560,360);let s=n.createLinearGradient(0,20,0,290);s.addColorStop(0,"#c8d6d0"),s.addColorStop(.55,"#ead8b8"),s.addColorStop(1,"#d3ad83"),n.fillStyle=s,n.fillRect(20,20,520,275),n.fillStyle="#5c6662",n.beginPath(),n.moveTo(40,255),n.lineTo(40,195);for(let r=0;r<4;r++){let o=40+r*48;n.lineTo(o+36,175),n.lineTo(o+48,195)}n.lineTo(232,255),n.closePath(),n.fill(),n.fillStyle="#7b5548",n.fillRect(256,102,18,153),n.fillStyle="#e6ddd0",n.fillRect(256,118,18,10),n.fillRect(256,140,18,10),n.fillStyle="rgba(255,250,240,0.68)",n.beginPath(),n.arc(274,92,16,0,Math.PI*2),n.arc(294,80,20,0,Math.PI*2),n.arc(320,74,15,0,Math.PI*2),n.fill(),n.fillStyle="#8b6f5c",n.fillRect(320,158,185,97),n.fillStyle="#b4533e",n.beginPath(),n.moveTo(312,158),n.lineTo(412,132),n.lineTo(513,158),n.closePath(),n.fill(),n.fillStyle="#f6dfab";for(let r=0;r<4;r++)for(let o=0;o<6;o++)n.fillRect(334+o*27,170+r*20,14,11);return n.fillStyle="#9c8b70",n.fillRect(20,255,520,40),n.fillStyle="#e8682c",n.font='bold 20px "Consolas", monospace',n.textAlign="right",n.fillText("'04  08  18",520,282),n.fillStyle="#3b4440",n.font='bold 19px "Microsoft YaHei", serif',n.textAlign="left",n.fillText(i,26,330,380),n.fillStyle="#7d7362",n.font='14px "Microsoft YaHei", sans-serif',n.textAlign="right",n.fillText(`${e} · 待上传老照片`,536,330),t.toDataURL("image/jpeg",.88)}function Kf(i,e,t,n){let s=At(512,360),r=s.getContext("2d"),o=h=>{if(r.fillStyle="#f8f3e4",r.fillRect(0,0,512,360),r.strokeStyle="#5a4232",r.lineWidth=14,r.strokeRect(7,7,498,346),h){let y=h.width/h.height,m=468/258,p=0,E=0,M=h.width,_=h.height;y>m?(M=h.height*m,p=(h.width-M)/2):(_=h.width/m,E=(h.height-_)/2),r.drawImage(h,p,E,M,_,22,22,468,258)}r.fillStyle="#2d3b36",r.font='bold 24px "Microsoft YaHei", serif',r.textAlign="left",r.fillText(e||"老社区记忆",24,318,340),r.fillStyle="#b44834",r.font='bold 18px "Consolas", "Microsoft YaHei", sans-serif',r.textAlign="right",r.fillText(t||"2004",488,318)},a=new Tt(s);a.colorSpace=pt;let l=i||nr(e,t),c=new Image;return c.crossOrigin="anonymous",c.onload=()=>{o(c),a.needsUpdate=!0,n&&n(a)},c.src=l,a}function jf(i="main"){let e=`shaolin_poster|${i}`;if(Dt.has(e))return Dt.get(e);let t=384,n=272,s=At(t,n),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,n);o.addColorStop(0,"#a82218"),o.addColorStop(.42,"#dc5b28"),o.addColorStop(.75,"#f2b84b"),o.addColorStop(1,"#4b251a"),r.fillStyle=o,r.fillRect(0,0,t,n),r.fillStyle="rgba(255, 232, 168, 0.72)",r.beginPath(),r.arc(i==="main"?112:272,118,66,0,Math.PI*2),r.fill(),r.fillStyle="#6f291c",r.beginPath(),r.moveTo(0,215),r.lineTo(68,152),r.lineTo(132,185),r.lineTo(205,138),r.lineTo(288,178),r.lineTo(352,146),r.lineTo(t,172),r.lineTo(t,n),r.lineTo(0,n),r.closePath(),r.fill();let a=i==="main"?235:42;r.fillStyle="#331510",r.fillRect(a,162,108,64),r.beginPath(),r.moveTo(a-18,164),r.lineTo(a+54,132),r.lineTo(a+126,164),r.closePath(),r.fill(),r.fillRect(a+96,112,18,105),r.beginPath(),r.moveTo(a+90,114),r.lineTo(a+105,92),r.lineTo(a+120,114),r.closePath(),r.fill();let l=i==="main"?108:280,c=166;r.fillStyle="#24100c",r.strokeStyle="#24100c",r.beginPath(),r.arc(l,c-38,12,0,Math.PI*2),r.fill(),r.lineWidth=13,r.lineCap="round",r.beginPath(),r.moveTo(l,c-26),r.lineTo(l-6,c+8),r.stroke(),r.lineWidth=9,r.beginPath(),r.moveTo(l-6,c+6),r.lineTo(l-34,c+42),r.moveTo(l-6,c+6),r.lineTo(l+34,c+18),r.stroke(),r.lineWidth=7,r.beginPath(),r.moveTo(l-2,c-18),r.lineTo(l+24,c-28),r.moveTo(l-2,c-18),r.lineTo(l-24,c-4),r.stroke(),r.strokeStyle="#f6d88c",r.lineWidth=5,r.beginPath(),r.moveTo(l-58,c+12),r.lineTo(l+62,c-46),r.stroke(),r.strokeStyle="#f7e4b2",r.lineWidth=6,r.strokeRect(8,8,t-16,n-16),r.strokeStyle="#8b1c14",r.lineWidth=2,r.strokeRect(14,14,t-28,n-28),r.textAlign="center",r.textBaseline="middle",r.font='900 72px "KaiTi", "STKaiti", "SimHei", serif',r.lineWidth=10,r.strokeStyle="#3a0e0a",r.strokeText("少林寺",t*.5,68),r.lineWidth=4,r.strokeStyle="#ffe596",r.strokeText("少林寺",t*.5,68),r.fillStyle="#d92218",r.fillText("少林寺",t*.5,68),r.fillStyle="rgba(42, 15, 11, 0.88)",r.fillRect(16,n-56,t-32,38),r.fillStyle="#ffe7a6",r.font='bold 21px "Microsoft YaHei", "SimHei", sans-serif',i==="main"?r.fillText("大型彩色武打故事片 · 今晚 19:30 放映",t*.5,n-37):r.fillText("票价壹角 · 礼堂东侧窗口售票 ➔",t*.5,n-37);let h=new Tt(s);return h.colorSpace=pt,h.anisotropy=4,Dt.set(e,h),h}function Qf(){let i="auditorium_ticket_window";if(Dt.has(i))return Dt.get(i);let e=256,t=192,n=At(e,t),s=n.getContext("2d"),r=At(e,t),o=r.getContext("2d");o.fillStyle="#000000",o.fillRect(0,0,e,t),s.fillStyle="#ebe3d3",s.fillRect(0,0,e,t),s.strokeStyle="#8b7f6e",s.lineWidth=6,s.strokeRect(3,3,e-6,t-6);let a=18,l=18,c=e-36,h=t-36,d=s.createLinearGradient(0,l,0,l+h);d.addColorStop(0,"#5a6a68"),d.addColorStop(1,"#364446"),s.fillStyle=d,s.fillRect(a,l,c,h),o.fillStyle="#ffd982",o.fillRect(a+2,l+2,c-4,h-4),s.fillStyle="#222b2d",s.beginPath(),s.arc(e*.5,l+64,22,0,Math.PI*2),s.fill(),s.beginPath(),s.ellipse(e*.5,l+132,42,46,0,Math.PI,0),s.fill(),s.strokeStyle="#d7dfd6",s.lineWidth=4,s.strokeRect(a,l,c,h),s.strokeStyle="#2f5c49",s.lineWidth=4;for(let y=1;y<=5;y++){let m=a+c*y/6;s.beginPath(),s.moveTo(m,l),s.lineTo(m,l+h-42),s.stroke()}s.beginPath(),s.moveTo(a,l+h-42),s.lineTo(a+c,l+h-42),s.stroke(),s.fillStyle="#1b2224",s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.fill(),s.strokeStyle="#efe7d6",s.lineWidth=3,s.beginPath(),s.arc(e*.5,l+h,28,Math.PI,0),s.stroke();let u=new Tt(n);u.colorSpace=pt;let f=new Tt(r);f.colorSpace=pt;let g={map:u,emissiveMap:f};return Dt.set(i,g),g}function ep(i="呼和浩特机床附件厂子弟学校",e="#faf6ec",t="#1e2226"){let n=`vplaque|${i}|${e}|${t}`;if(tr.has(n))return tr.get(n);let s=128,r=560,o=At(s,r),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,s,r),a.strokeStyle="#9c2c22",a.lineWidth=6,a.strokeRect(5,5,s-10,r-10),a.strokeStyle="#d4c8b4",a.lineWidth=2,a.strokeRect(12,12,s-24,r-24),a.fillStyle="#756f66",[22,r-22].forEach(y=>{a.beginPath(),a.arc(s/2,y,4.5,0,Math.PI*2),a.fill()});let l=Array.from(i),c=36,u=(r-c-36)/Math.max(1,l.length),f=Math.min(44,Math.floor(u*.86));a.fillStyle=t,a.font=`bold ${f}px "KaiTi", "STKaiti", "SimHei", "Microsoft YaHei", serif`,a.textAlign="center",a.textBaseline="middle",l.forEach((y,m)=>{a.fillText(y,s/2,c+u*(m+.5))});let g=new Tt(o);return g.colorSpace=pt,g.anisotropy=4,tr.set(n,g),g}var Dt,tr,Gl=Li(()=>{yo();Dt=new Map,tr=new Map});function Xh(i){let e=i.length,t=new Float32Array(e*24*3),n=new Float32Array(e*24*3),s=new Uint32Array(e*36),r=[{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},{n:[0,-1,0],c:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}],o=0,a=0;for(let c=0;c<e;c++){let{x:h,y:d,z:u,w:f,h:g,d:y}=i[c];for(let m=0;m<6;m++){let p=r[m],E=o;for(let M=0;M<4;M++){let _=o*3;t[_]=h+p.c[M][0]*f,t[_+1]=d+p.c[M][1]*g,t[_+2]=u+p.c[M][2]*y,n[_]=p.n[0],n[_+1]=p.n[1],n[_+2]=p.n[2],o++}s[a++]=E,s[a++]=E+1,s[a++]=E+2,s[a++]=E,s[a++]=E+2,s[a++]=E+3}}let l=new zt;return l.setAttribute("position",new sn(t,3)),l.setAttribute("normal",new sn(n,3)),l.setIndex(new sn(s,1)),l}function Ke(i){let e=new Nr(i.geometry,28),t=new Gs(e,_E);return i.add(t),t}function Ge(i,e,t=600){return{x:(i-.5)*t,z:(e-.5)*t}}function Yh(i,e,t=600){return{u:i/t+.5,v:e/t+.5}}function tp(i,e,t){let n=new Fe;n.userData={kind:"building",id:i.id,item:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r),n.rotation.y=i.rot||0;let o=i.w,a=i.d,l=i.height||i.floors*3.1+1.2,c=i.type||"apt_grey";if(c==="guard_house"){let x=i.layout||"one_door_two_windows",v=x==="one_door_one_window",P=Wh(i.wallColor||"#c98468",x),w=new z({map:P.frontMap,emissive:new et(16763248),emissiveMap:P.frontEmissive,emissiveIntensity:0}),D=new z({map:P.sideMap}),B=new z({color:i.roofColor||"#8d5b49"}),k=new z({color:15130576});t.litMaterials.push(w);let I=new A(new ee(o,l,a),[D,D,B,D,w,D]);I.position.y=l/2,I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let O=new A(new ee(o+.5,.42,a+.5),B);O.position.y=l+.21,O.castShadow=!0,Ke(O),n.add(O);let q=v?-o*.24:0,U=v?Math.min(1.65,o*.42):Math.min(2.6,o*.36),H=new A(new ee(U,.16,.95),k);H.position.set(q,Math.min(2.65,l*.76),a/2+.47),H.castShadow=!0,Ke(H),n.add(H);let T=new A(new ee(U-.1,.22,.8),k);if(T.position.set(q,.11,a/2+.4),T.receiveShadow=!0,n.add(T),i.signText){let F=us(i.signText,"#355c4a","#faf3e1"),X=new A(new Pt(Math.min(2.8,o*.68),.56),new Ot({map:F,side:Zt}));X.position.set(0,l+.18,a/2+.3),n.add(X)}let L=new A(new ee(o-.2,.24,a-.2),new z({color:16054267}));return L.position.y=l+.46,L.visible=!1,n.add(L),t.snowMeshes.push(L),n}if(c==="old_shop"){let x=Yf(i.wallColor||"#c9866b"),v=new z({map:x.map,emissive:new et(16760934),emissiveMap:x.emissiveMap,emissiveIntensity:0}),P=new z({color:i.wallColor||"#c9866b"}),w=new z({color:i.roofColor||"#8d5b49"}),D=new z({color:"#e6ded0"});t.litMaterials.push(v);let B=new A(new ee(o,l,a),[P,P,w,P,v,P]);B.position.y=l/2,B.castShadow=!0,B.receiveShadow=!0,Ke(B),n.add(B);let k=new A(new ee(o+.4,.9,.45),D);k.position.set(0,l+.45,a/2-.15),Ke(k),n.add(k);let I=Math.min(2,a*.26),O=new mn;O.moveTo(-a/2-.3,0),O.lineTo(0,I),O.lineTo(a/2+.3,0),O.closePath();let q=new Nn(O,{depth:o+.5,bevelEnabled:!1});q.translate(0,0,-(o+.5)/2),q.rotateY(Math.PI/2);let U=new A(q,w);U.position.y=l,U.castShadow=!0,Ke(U),n.add(U);let H=new A(new ee(o-1.2,.22,1.5),new z({color:"#b44332"}));H.position.set(0,3.65,a/2+.72),H.rotation.x=.16,H.castShadow=!0,n.add(H);let T=new A(new ee(o+.6,.4,1.4),new z({color:"#d4ccbc"}));T.position.set(0,.2,a/2+.7),T.receiveShadow=!0,n.add(T);let L=U.clone();return L.material=new z({color:16054267}),L.position.y=l+.14,L.visible=!1,n.add(L),t.snowMeshes.push(L),n}if(c==="auditorium"){let x=Xf(i.wallColor||"#a6493b"),v=new z({color:i.wallColor||"#a6493b"}),P=new z({color:i.roofColor||"#c54330"}),w=new z({color:"#ece4d2"}),D=new z({color:"#de2a1e",emissive:"#ff5238",emissiveIntensity:.25}),B=new z({map:x.sideMap,emissive:new et(16760166),emissiveMap:x.sideEmissive,emissiveIntensity:0}),k=new z({map:x.frontMap,emissive:new et(16760166),emissiveMap:x.frontEmissive,emissiveIntensity:0});t.litMaterials.push(B,k);let I=new A(new ee(o,l,a),[B,B,P,v,k,B]);I.position.set(0,l/2,0),I.castShadow=!0,I.receiveShadow=!0,Ke(I),n.add(I);let O=Math.min(5.6,Math.max(3.6,a*.24)),q=new mn;q.moveTo(-a/2-1,0),q.lineTo(0,O),q.lineTo(a/2+1,0),q.closePath();let U=new Nn(q,{depth:o+1.6,bevelEnabled:!1});U.translate(0,0,-(o+1.6)/2),U.rotateY(Math.PI/2);let H=new A(U,P);H.position.y=l,H.castShadow=!0,H.receiveShadow=!0,Ke(H),n.add(H);let T=new A(new ee(o+1.8,.45,.65),w);T.position.set(0,l+O+.1,0),n.add(T);let L=Math.min(o*.62,19),F=4.6,X=l*.84;for(let se=0;se<3;se++){let Me=new A(new ee(L+2.6-se*.7,.35,F+2.2-se*.65),w);Me.position.set(0,.175+se*.34,a/2+F/2+.3-se*.15),Me.receiveShadow=!0,n.add(Me)}[-.42,-.16,.16,.42].forEach(se=>{let Me=L*se,we=new A(new ee(.95,X-1,.95),w);we.position.set(Me,(X-1)/2+.9,a/2+F-.5),we.castShadow=!0,Ke(we),n.add(we)});let Y=new A(new ee(L+1.4,1.45,F+.6),v);Y.position.set(0,X+.45,a/2+F/2),Y.castShadow=!0,Ke(Y),n.add(Y);let re=3.2,ue=new mn;ue.moveTo(-L/2-.9,0),ue.lineTo(0,re),ue.lineTo(L/2+.9,0),ue.closePath();let be=new Nn(ue,{depth:F+.8,bevelEnabled:!1});be.translate(0,0,-(F+.8)/2);let J=new A(be,P);J.position.set(0,X+1.15,a/2+F/2),J.castShadow=!0,Ke(J),n.add(J);let de=new mn;for(let se=0;se<10;se++){let Me=se*Math.PI/5-Math.PI/2,we=se%2===0?1.15:.48,ae=Math.cos(Me)*we,ce=-Math.sin(Me)*we;se===0?de.moveTo(ae,ce):de.lineTo(ae,ce)}de.closePath();let Ie=new A(new Nn(de,{depth:.25,bevelEnabled:!1}),D);Ie.position.set(0,X+2.45,a/2+F+.42),n.add(Ie);let Re=i.signText||"职工大礼堂",Se=us(Re,"#a82b1e","#ffefbf"),xe=new A(new Pt(Math.min(L-.8,14),1.35),new Ot({map:Se}));xe.position.set(0,X+.45,a/2+F+.34),n.add(xe);let ne=(o-L)/2,K=Math.min(7.2,Math.max(4.6,ne*.72)),$=K*(272/384),ge=new z({color:6039068}),oe=new z({color:3885126});[{x:-(L/2+ne/2),variant:"main"},{x:+(L/2+ne/2),variant:"schedule"}].forEach(({x:se,variant:Me})=>{let we=new Fe;we.position.set(se,3.85,a/2+.14);let ae=new A(new ee(K+.55,$+.55,.24),ge);ae.castShadow=!0,Ke(ae),we.add(ae);let ce=jf(Me),Pe=new z({map:ce,emissive:new et(16768928),emissiveMap:ce,emissiveIntensity:0});t.litMaterials.push(Pe);let V=new A(new Pt(K,$),Pe);V.position.z=.14,we.add(V);let he=new A(new ee(K+.9,.16,.72),oe);he.position.set(0,$/2+.34,.3),he.rotation.x=.16,he.castShadow=!0,we.add(he),n.add(we)});let Ne=new Fe;Ne.position.set(o/2,0,Math.min(a*.22,3.6)),Ne.rotation.y=Math.PI/2;let Ae=Qf(),Ye=new z({map:Ae.map,emissive:new et(16764784),emissiveMap:Ae.emissiveMap,emissiveIntensity:0});t.litMaterials.push(Ye);let Ve=new A(new ee(3.6,2.55,.28),w);Ve.position.set(0,2.35,.12),Ve.castShadow=!0,Ke(Ve);let Xe=new A(new Pt(3.25,2.2),Ye);Xe.position.set(0,2.35,.28),Ne.add(Ve,Xe);let W=new A(new ee(3.9,.22,.72),w);W.position.set(0,1.15,.38),W.castShadow=!0,Ke(W);let st=new A(new ee(3.5,1.05,.32),new z({color:12366754}));st.position.set(0,.525,.16),Ne.add(W,st);let ze=us("售票处 · 少林寺","#b82e20","#fff5d8"),it=new A(new Pt(3.8,.78),new Ot({map:ze,side:Zt}));it.position.set(0,4.18,.24),Ne.add(it);let ye=new A(new ee(4.5,.18,1.85),P);ye.position.set(0,3.72,.96),ye.rotation.x=.18,ye.castShadow=!0,Ke(ye),Ne.add(ye);let Et=new A(new ee(10.5,.14,2.7),new z({color:13946303}));Et.position.set(-2.6,.07,1.35),Et.receiveShadow=!0,Ne.add(Et);let We=new z({color:3498316}),Qe=8.4,N=-7.2,R=new A(new pe(.045,.045,Qe,6),We);R.rotation.z=Math.PI/2,R.position.set(N+Qe/2,1.02,2.38);let j=R.clone();j.position.y=.56,Ne.add(R,j);for(let se=0;se<=4;se++){let Me=new A(new pe(.055,.055,1.08,6),We);Me.position.set(N+Qe*se/4,.54,2.38),Me.castShadow=!0,Ne.add(Me)}n.add(Ne);let _e=H.clone();if(_e.material=new z({color:16120060}),_e.scale.set(.99,1.03,.99),_e.position.y=l+.2,_e.visible=!1,n.add(_e),t.snowMeshes.push(_e),i.memory&&i.memory.showBillboard){let se=qh(i);se.position.set(o*.45,0,a/2+6.5),n.add(se),t.billboards.push(se)}return n}if(c==="school"){let x=Vf(i.wallColor||"#a54f40"),v=new z({color:i.wallColor||"#a54f40"}),P=new z({color:"#8f2d25"}),w=new z({color:"#8d8881"}),D=new z({map:x.mainFront,emissive:new et(16758876),emissiveMap:x.mainEmissive,emissiveIntensity:0}),B=new z({map:x.mainBack}),k=new z({map:x.wingFront,emissive:new et(16758876),emissiveMap:x.wingFrontEmissive,emissiveIntensity:0}),I=new z({map:x.wingWest,emissive:new et(16758876),emissiveMap:x.wingWestEmissive,emissiveIntensity:0});t.litMaterials.push(D,k,I);let O=Math.max(6.5,o*.13),q=o-O*2,U=3.2,H=a+U,T=new A(new ee(q,l,a),[v,v,w,v,D,B]);T.position.set(0,l/2,0),T.castShadow=!0,T.receiveShadow=!0,Ke(T),n.add(T);let L=new A(new ee(q+.8,.48,a+.9),P);L.position.set(0,l+.24,.05),Ke(L),n.add(L);let F=new A(new ee(q-.6,.16,a-.6),w);F.position.set(0,l+.45,.05),n.add(F);let X=new A(new ee(O,l+.35,H),[v,I,w,v,k,v]);X.position.set(-q/2-O/2,(l+.35)/2,U/2),X.castShadow=!0,X.receiveShadow=!0,Ke(X),n.add(X);let me=new A(new ee(O+.7,.48,H+.9),P);me.position.set(X.position.x,l+.59,U/2),Ke(me),n.add(me);let Y=new A(new ee(O-.6,.16,H-.6),w);Y.position.set(X.position.x,l+.8,U/2),n.add(Y);let re=new A(new ee(O,l+.35,H),[I,v,w,v,k,v]);re.position.set(q/2+O/2,(l+.35)/2,U/2),re.castShadow=!0,re.receiveShadow=!0,Ke(re),n.add(re);let ue=new A(new ee(O+.7,.48,H+.9),P);ue.position.set(re.position.x,l+.59,U/2),Ke(ue),n.add(ue);let be=new A(new ee(O-.6,.16,H-.6),w);be.position.set(re.position.x,l+.8,U/2),n.add(be);let J=new z({color:14209216});[-1,1].forEach(Ae=>{let Ye=new Fe;Ye.position.set(Ae*(o/2),0,U/2),Ye.rotation.y=Ae>0?Math.PI/2:-Math.PI/2;let Ve=new A(new ee(3.2,.24,1.35),P);Ve.position.set(0,3.45,.66),Ve.castShadow=!0,Ke(Ve),Ye.add(Ve);let Xe=new A(new ee(3.3,.2,1.45),J);Xe.position.set(0,.1,.72),Xe.receiveShadow=!0;let W=new A(new ee(2.8,.18,.95),J);W.position.set(0,.28,.48),W.receiveShadow=!0,Ye.add(Xe,W),n.add(Ye)});let de=new A(new ee(5.6,.35,2),P);de.position.set(0,3.8,a/2+1),de.castShadow=!0,n.add(de);let Ie=new A(new ee(o+1.6,.65,3.2),new z({color:10504765}));Ie.position.set(0,.32,a/2+1.6),Ie.receiveShadow=!0,n.add(Ie);let Re=new A(new ee(11.5,.9,3.6),new z({color:9518129}));Re.position.set(1.5,.45,a/2+3.4),Re.receiveShadow=!0,Ke(Re),n.add(Re);let Se=new z({color:13357266}),xe=new A(new pe(.1,.12,1.3,6),new z({color:5593694}));xe.position.set(0,l+1.15,a/2-.8);let ne=new A(new fn(.42,.95,8),Se);ne.position.set(-.42,l+1.65,a/2-.5),ne.rotation.z=Math.PI/2.6;let K=ne.clone();K.position.x=.42,K.rotation.z=-Math.PI/2.6,n.add(xe,ne,K);let $=new z({color:16185595}),ge=new A(new ee(q-.4,.3,a-.4),$);ge.position.set(0,l+.68,0),ge.visible=!1;let oe=new A(new ee(O-.4,.3,H-.4),$);oe.position.set(X.position.x,l+1,U/2),oe.visible=!1;let Ne=oe.clone();if(Ne.position.x=re.position.x,n.add(ge,oe,Ne),t.snowMeshes.push(ge,oe,Ne),i.memory&&i.memory.showBillboard){let Ae=qh(i);Ae.position.set(-o*.58,0,a/2+6.5),n.add(Ae),t.billboards.push(Ae)}return n}let{map:h,emissiveMap:d}=zf(c,i.wallColor,i.floors||1),u=h.clone();u.needsUpdate=!0,u.repeat.set(Math.max(1,Math.round(o/14)),1);let f=d.clone();f.needsUpdate=!0,f.repeat.set(Math.max(1,Math.round(o/14)),1);let g=h.clone();g.needsUpdate=!0,g.repeat.set(Math.max(1,Math.round(a/14)),1);let y=d.clone();y.needsUpdate=!0,y.repeat.set(Math.max(1,Math.round(a/14)),1);let m=new z({map:u,emissive:new et(16758876),emissiveMap:f,emissiveIntensity:0}),p=new z({map:g,emissive:new et(16758876),emissiveMap:y,emissiveIntensity:0}),E=new z({color:i.wallColor||"#dfd5c3"}),M=new z({color:i.roofColor||"#7d8f8e"});t.litMaterials.push(m,p);let _=new ee(o,l,a),b=new A(_,[p,p,M,E,m,m]);b.position.y=l/2,b.castShadow=!0,b.receiveShadow=!0,Ke(b),n.add(b);let S=(x,v,P=0)=>{let w=new z({color:16185595}),D=new A(x,w);return D.position.y=v,D.rotation.x=P,D.visible=!1,n.add(D),t.snowMeshes.push(D),D};if(c==="apt_red"){let x=Math.min(4.2,a*.24),v=new mn;v.moveTo(-a/2-.6,0),v.lineTo(0,x),v.lineTo(a/2+.6,0),v.closePath();let P=new Nn(v,{depth:o+1,bevelEnabled:!1});P.translate(0,0,-(o+1)/2),P.rotateY(Math.PI/2);let w=new A(P,M);w.position.y=l,w.castShadow=!0,w.receiveShadow=!0,Ke(w),n.add(w);let D=w.clone();D.material=new z({color:16120060}),D.scale.set(.99,1.03,.99),D.position.y=l+.18,D.visible=!1,n.add(D),t.snowMeshes.push(D)}else if(c==="school"){let x=new A(new ee(o+.6,.95,a+.6),new z({color:15921129}));x.position.y=l+.48,Ke(x),n.add(x);let v=new A(new ee(o+1.2,.9,2.2),new z({color:10046015}));v.position.set(0,.45,a/2+1.1),n.add(v),S(new ee(o-.4,.35,a-.4),l+.95)}else if(c==="bungalow"){let x=Math.min(1.6,a*.22),v=new mn;v.moveTo(-a/2-.3,0),v.lineTo(0,x),v.lineTo(a/2+.3,0),v.closePath();let P=new Nn(v,{depth:o+.5,bevelEnabled:!1});P.translate(0,0,-(o+.5)/2),P.rotateY(Math.PI/2);let w=new A(P,M);w.position.y=l,w.castShadow=!0,Ke(w),n.add(w);let D=new z({color:9261635}),B=Math.max(1,Math.min(3,Math.floor(o/14)));for(let I=0;I<B;I++){let O=-o*.35+(B===1?o*.35:o*.7*I/(B-1)),q=new A(new ee(.65,1.5,.65),D);q.position.set(O,l+x*.75,-a*.15),n.add(q)}if(!(i.id&&(i.id.startsWith("b_kinder_")||i.id.startsWith("bungalow_教工排房_")))){let U=a/2,H=a/2+2.2,T=o>=26?5:o>=14?3:1,L=o/T,F=[],X=[],me=[];for(let Ie=0;Ie<=T;Ie++){let Re=-o/2+Ie*L;F.push({x:Re,y:1.8/2,z:U+2.2/2,w:.28,h:1.8,d:2.2+.28}),X.push({x:Re,y:1.8+.04,z:U+2.2/2,w:.28+.08,h:.08,d:2.2+.28+.08})}let Y=Math.min(2.15,L*.36),re=1.74;for(let Ie=0;Ie<T;Ie++){let Re=-o/2+Ie*L,Se=Re+L,xe=(Re+Se)/2,ne=xe-Y/2,K=xe+Y/2,$=ne-Re;$>.15&&(F.push({x:(Re+ne)/2,y:1.8/2,z:H,w:$,h:1.8,d:.28}),X.push({x:(Re+ne)/2,y:1.8+.04,z:H,w:$+.06,h:.08,d:.28+.08}));let ge=Se-K;ge>.15&&(F.push({x:(K+Se)/2,y:1.8/2,z:H,w:ge,h:1.8,d:.28}),X.push({x:(K+Se)/2,y:1.8+.04,z:H,w:ge+.06,h:.08,d:.28+.08})),F.push({x:ne,y:(1.8+.14)/2,z:H,w:.38,h:1.8+.14,d:.4},{x:K,y:(1.8+.14)/2,z:H,w:.38,h:1.8+.14,d:.4}),X.push({x:xe,y:1.8+.16,z:H,w:Y+.62,h:.14,d:.48});let oe=(Y-.12)/2;me.push({x:xe-oe/2-.03,y:re/2,z:H,w:oe,h:re,d:.12},{x:xe+oe/2+.03,y:re/2,z:H,w:oe,h:re,d:.12})}let ue=new A(Xh(F),EE);ue.castShadow=!0,ue.receiveShadow=!0;let be=new A(Xh(X),ME);be.receiveShadow=!0;let J=new A(Xh(me),vE);J.castShadow=!0;let de=new A(new ee(o,.08,2.2),bE);de.position.set(0,.04,U+2.2/2),de.receiveShadow=!0,n.add(de,ue,be,J)}let k=w.clone();k.material=new z({color:16054267}),k.position.y=l+.12,k.visible=!1,n.add(k),t.snowMeshes.push(k)}else if(c==="sawtooth_factory"){let x=Math.max(2,Math.min(5,Math.round(a/15))),v=a/x,P=Math.min(4.2,v*.28),w=new z({color:8299960,emissive:16769180,emissiveIntensity:0});t.litMaterials.push(w);for(let D=0;D<x;D++){let B=-a/2+v*(D+.5),k=new mn;k.moveTo(-v/2,0),k.lineTo(-v/2+v*.18,P),k.lineTo(v/2,0),k.closePath();let I=new Nn(k,{depth:o-.6,bevelEnabled:!1});I.translate(0,0,-(o-.6)/2),I.rotateY(Math.PI/2);let O=new A(I,M);O.position.set(0,l,B),O.castShadow=!0,Ke(O),n.add(O);let q=new A(new ee(o-2.4,P*.72,.25),w);q.position.set(0,l+P*.45,B-v*.36),q.rotation.x=-.25,n.add(q);let U=O.clone();U.material=new z({color:15988731}),U.position.y=l+.15,U.visible=!1,n.add(U),t.snowMeshes.push(U)}}else if(c==="apt_grey"){let x=new A(new ee(o+.5,.9,a+.5),E);x.position.y=l+.45,Ke(x),n.add(x);let v=Math.max(2,Math.min(4,Math.floor(o/18)));for(let P=0;P<v;P++){let w=-o*.34+o*.68*P/(v-1),D=new A(new ee(4.2,2.5,4.4),E);D.position.set(w,l+1.25,-a*.12),D.castShadow=!0,Ke(D),n.add(D)}S(new ee(o-.4,.35,a-.4),l+.85)}else if(c==="office_building"){let x=new A(new ee(o+.8,1.1,a+.8),E);x.position.y=l+.55,Ke(x),n.add(x),S(new ee(o-.4,.35,a-.4),l+.95)}else if(c==="boiler_house"){let x=new A(new ee(o+.6,1.4,a+.6),M);x.position.y=l+.7,Ke(x),n.add(x);let v=new A(new ee(22,2.6,3.2),new z({color:5659746}));v.position.set(o/2+9,l*.52,0),v.rotation.z=-.34,v.castShadow=!0,Ke(v),n.add(v),S(new ee(o-.5,.35,a-.5),l+1.45)}else{let x=new A(new ee(o+.5,.8,a+.5),M);x.position.y=l+.4,Ke(x),n.add(x),S(new ee(o-.5,.35,a-.5),l+.85)}if(c==="office_building"||c==="public_hall"||c==="apt_red"||c==="apt_grey"){let x=c==="office_building",v=new z({color:15130576}),P=new z({color:x?13620436:9344406}),w=new z({color:x?7286052:c==="apt_red"?3890251:4019550}),D=new z({color:3493210,emissive:16765562,emissiveIntensity:0}),B=new z({color:13946303});t.litMaterials.push(D);let k=Math.min(3.45,Math.max(2.6,l*.34)),I=(O,q,U,H,T)=>{if(H<7.5)return;let L=new Fe;L.position.set(O,0,q),L.rotation.y=U;let F=Math.min(H*.24,T&&x?5.6:3.8),X=T&&x?2.4:1.55,me=new A(new ee(F+1.15,k+.65,.28),v);me.position.set(0,(k+.65)/2,.12),Ke(me),L.add(me);let Y=(F-.14)/2;[-1,1].forEach(de=>{let Ie=de*(Y/2+.04),Re=new A(new ee(Y,k-.12,.12),w);Re.position.set(Ie,(k-.12)/2+.12,.26),L.add(Re);let Se=new A(new ee(Y*.66,k*.44,.05),D);Se.position.set(Ie,k*.62,.31),L.add(Se);let xe=new A(new ee(.08,.36,.08),v);xe.position.set(de*.18,k*.42,.34),L.add(xe)});let re=new A(new ee(F-.1,.42,.08),D);re.position.set(0,k+.18,.28),L.add(re);let ue=new A(new ee(F+1.7,.28,X),P);ue.position.set(0,k+.66,X/2+.05),ue.castShadow=!0,Ke(ue),L.add(ue),[-1,1].forEach(de=>{let Ie=new A(new ee(.24,k+.45,.24),v);Ie.position.set(de*(F/2+.62),(k+.45)/2+.12,X-.18),Ie.castShadow=!0,L.add(Ie)});let be=new A(new ee(F+2.1,.2,X+.55),B);be.position.set(0,.1,(X+.55)/2),be.receiveShadow=!0;let J=new A(new ee(F+1.5,.18,X+.1),B);J.position.set(0,.28,(X+.1)/2),J.receiveShadow=!0,L.add(be,J),n.add(L)};I(0,a/2,0,o,!0),I(0,-a/2,Math.PI,o,!0),I(o/2,0,Math.PI/2,a,!1),I(-o/2,0,-Math.PI/2,a,!1)}if(i.signText){let x=Math.min(o*.78,Math.max(12,i.signText.length*2.5)),v=2.6,P=c==="office_building"||c==="school"||c==="apt_red",w=us(i.signText,P?"#b63a28":"#2d4f49","#fff8e8"),D=new A(new ee(x,v,.45),[M,M,M,M,new Ot({map:w}),new Ot({map:w})]),B=c==="apt_red"?l+4.4:l+2.2;D.position.set(0,B,0),n.add(D)}if(i.memory&&i.memory.showBillboard){let x=qh(i);x.position.set(0,0,a/2+5.2),n.add(x),t.billboards.push(x)}return n}function qh(i){let e=new Fe;e.userData={kind:"building",id:i.id,item:i,isBillboard:!0};let t=new z({color:5981750}),n=new A(new pe(.18,.22,4.2,6),t);n.position.set(-2.6,2.1,0);let s=n.clone();s.position.set(2.6,2.1,0),e.add(n,s);let r=Kf(i.memory.photo||"",i.memory.title||i.name,i.memory.year||"2004"),o=new Ot({map:r}),a=new z({color:6440757}),l=new A(new ee(7.2,5.1,.28),[a,a,a,a,o,o]);return l.position.y=5.4,l.castShadow=!0,Ke(l),e.add(l),e}function np(i,e,t){let n=new Fe;n.userData={kind:"prop",id:i.id,prop:i};let{x:s,z:r}=Ge(i.u,i.v,e);n.position.set(s,0,r);let o=i.scale||1;if(i.type==="chimney"){let a=new A(new pe(2.8,3.8,6,12),new z({color:8023139}));a.position.y=3,a.castShadow=!0,n.add(a);let l=6,c=4.8;for(let h=0;h<l;h++){let d=2.65-h*.22,u=2.65-(h+1)*.22,g=h>=3?h%2===0?13125685:16052195:10718847,y=new A(new pe(u,d,c,12),new z({color:g}));y.position.y=6+c*(h+.5),y.castShadow=!0,n.add(y)}t.smokeEmitters.push({x:s,y:(6+l*c)*o,z:r}),n.scale.setScalar(o)}else if(i.type==="water_tower"){let a=qf(),l=a.clone();l.needsUpdate=!0,l.repeat.set(2,3);let c=a.clone();c.needsUpdate=!0,c.repeat.set(3,1.2);let h=new z({map:l}),d=new z({map:c}),u=new z({color:9275262}),f=new z({color:4145991}),g=new A(new pe(2.05,2.55,16.5,16),h);g.position.y=8.25,g.castShadow=!0,g.receiveShadow=!0,Ke(g),n.add(g);for(let S=0;S<5;S++){let x=3.2+S*2.8,v=2.55-x/16.5*.5+.06,P=new A(new bn(v,.09,6,18),f);P.rotation.x=Math.PI/2,P.position.y=x,n.add(P)}let y=new A(new pe(2.1,2.08,3.2,16),u);y.position.y=18.1,y.castShadow=!0,n.add(y);let m=new A(new pe(4.15,2.15,1.8,18),u);m.position.y=20.6,m.castShadow=!0,Ke(m),n.add(m);let p=new A(new pe(4.2,4.1,5.4,18),d);p.position.y=24.2,p.castShadow=!0,p.receiveShadow=!0,Ke(p),n.add(p);let E=new A(new pe(4.42,4.35,.55,18),u);E.position.y=27.15,Ke(E),n.add(E);let M=new A(new bn(4.15,.06,6,20),f);M.rotation.x=Math.PI/2,M.position.y=28.45;let _=M.clone();_.position.y=27.95,n.add(M,_);for(let S=0;S<12;S++){let x=S/12*Math.PI*2,v=new A(new pe(.045,.045,1.1,5),f);v.position.set(Math.cos(x)*4.15,27.95,Math.sin(x)*4.15),n.add(v)}let b=new A(new pe(.04,.06,3.2,6),f);b.position.set(0,29,0),n.add(b),n.scale.setScalar(o)}else if(i.type==="football_goal"){let a=new z({color:16250352}),l=new z({color:16777215,transparent:!0,opacity:.35,side:Zt}),c=6.8,h=2.6,d=2,u=new A(new pe(.11,.11,h,8),a);u.position.set(-c/2,h/2,0),u.castShadow=!0;let f=u.clone();f.position.x=c/2;let g=new A(new pe(.11,.11,c+.2,8),a);g.rotation.z=Math.PI/2,g.position.set(0,h,0),g.castShadow=!0;let y=new A(new pe(.07,.07,Math.hypot(h,d),6),a);y.position.set(-c/2,h/2,-d/2),y.rotation.x=Math.atan2(d,h);let m=y.clone();m.position.x=c/2;let p=new A(new Pt(c,Math.hypot(h,d)),l);p.position.set(0,h/2,-d/2),p.rotation.x=Math.atan2(d,h);let E=new mn;E.moveTo(0,0),E.lineTo(d,0),E.lineTo(0,h),E.closePath();let M=new Xr(E),_=new A(M,l);_.rotation.y=Math.PI/2,_.position.set(-c/2,0,0);let b=_.clone();b.position.x=c/2,n.add(u,f,g,y,m,p,_,b),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="court_lamp"){let a=new z({color:9344410}),l=new z({color:3885134}),c=new z({color:16775388,emissive:16767098,emissiveIntensity:0});t.litMaterials.push(c);let h=new A(new pe(.32,.42,.8,8),new z({color:10262155}));h.position.y=.4;let d=new A(new pe(.11,.2,9.2,8),a);d.position.y=5,d.castShadow=!0;let u=new A(new ee(1.8,.12,.12),a);u.position.set(.85,9.3,0),u.rotation.z=.14;let f=new A(new ee(1.1,.36,1.45),l);f.position.set(1.65,9.38,0),f.rotation.z=-.35,Ke(f);let g=new A(new Pt(.95,1.28),c);g.rotation.x=Math.PI/2,g.rotation.y=-.35,g.position.set(1.6,9.18,0);let y=new Ot({color:16770204,transparent:!0,opacity:.14,depthWrite:!1,side:Zt}),m=new A(new fn(4.8,9,12,1,!0),y);m.position.set(2.8,4.6,0),m.rotation.z=.18,m.visible=!1,t.lampCones||(t.lampCones=[]),t.lampCones.push(m),n.add(h,d,u,f,g,m),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="basketball_hoop"){let a=new z({color:2909094}),l=new z({color:2255042}),c=new z({color:14637096}),h=new A(new pe(.14,.18,3.6,8),a);h.position.set(0,1.8,-.7),h.castShadow=!0;let d=new A(new ee(.16,.16,1),a);d.position.set(0,3.5,-.25);let u=new A(new ee(2.1,1.35,.14),l);u.position.set(0,3.65,.25),u.castShadow=!0,Ke(u);let f=new A(new bn(.3,.05,6,12),c);f.rotation.x=Math.PI/2,f.position.set(0,3.22,.62),n.add(h,d,u,f),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="playground_gear"){let a=new z({color:3895198}),l=new z({color:16052195}),c=new z({color:14859906}),h=new z({color:15124630}),d=new z({color:14471350}),u=new Fe;u.position.set(1.35,0,0);let f=new A(new ee(4.2,.12,2.4),d);f.position.y=.06,f.receiveShadow=!0,u.add(f);let g=4.4,y=3.4;[-y/2,y/2].forEach(_=>{let b=new A(new pe(.095,.11,g,8),a);b.position.set(_,g/2,0),b.castShadow=!0,u.add(b),[-1,1].forEach(S=>{let x=new A(new pe(.055,.065,1.8,6),a);x.position.set(_,.72,S*.48),x.rotation.x=-S*.56,x.castShadow=!0,u.add(x)})});let m=new A(new pe(.095,.095,y+.35,8),a);m.rotation.z=Math.PI/2,m.position.set(0,g,0),m.castShadow=!0,u.add(m);let p=2.05;[-.52,.52].forEach(_=>{let b=new A(new ee(.16,.18,.16),a);b.position.set(_,g-.05,0);let S=new A(new pe(.032,.032,p,6),l);S.position.set(_,g-p/2-.08,0),S.castShadow=!0;let x=new A(new bn(.24,.048,8,16),c);x.position.set(_,g-p-.28,0),x.castShadow=!0,u.add(b,S,x)}),n.add(u);let E=new Fe;E.position.set(-2.4,0,0);let M=new A(new ee(2.2,.12,4.4),d);M.position.y=.06,M.receiveShadow=!0,E.add(M),[[-.45,-1.4],[.45,-1.4],[-.45,1.4],[.45,1.4]].forEach(([_,b])=>{let S=new A(new pe(.075,.09,1.85,8),a);S.position.set(_,.96,b),S.castShadow=!0,E.add(S)}),[-.45,.45].forEach(_=>{let b=new A(new pe(.07,.07,3.8,8),h);b.rotation.x=Math.PI/2,b.position.set(_,1.92,0),b.castShadow=!0,E.add(b)}),n.add(E),n.scale.setScalar(o)}else if(i.type==="parallel_bars"){let a=new z({color:13221547}),l=new z({color:14602936}),c=new z({color:2909084}),h=new z({color:15124630}),d=new A(new ee(6.4,.14,3.4),a);d.position.y=.07,d.receiveShadow=!0;let u=new A(new ee(5.9,.16,2.9),l);u.position.y=.08,u.receiveShadow=!0,n.add(d,u),[-1.75,1.75].forEach(g=>{let y=new A(new ee(.24,.14,1.45),c);y.position.set(g,.18,0),y.castShadow=!0,n.add(y)}),[[-1.75,-.56],[-1.75,.56],[1.75,-.56],[1.75,.56]].forEach(([g,y])=>{let m=new A(new pe(.085,.105,2.05,8),c);m.position.set(g,1.15,y),m.castShadow=!0;let p=new A(new ee(.22,.16,.22),c);p.position.set(g,2.16,y),n.add(m,p)}),[-.56,.56].forEach(g=>{let y=new A(new pe(.08,.08,4.8,10),h);y.rotation.z=Math.PI/2,y.position.set(0,2.26,g),y.castShadow=!0,n.add(y)}),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="coal_pile"){let a=new z({color:2500652}),l=new z({color:1711135}),c=new A(new fn(13.5,8.2,7),a);c.position.y=4.1,c.rotation.y=.4,c.castShadow=!0,c.receiveShadow=!0,Ke(c),n.add(c);let h=new A(new fn(9.2,5.5,6),l);h.position.set(7.2,2.75,4.2),h.castShadow=!0,n.add(h);let d=new A(new fn(7.8,4.4,6),a);d.position.set(-7.5,2.2,-3.5),d.castShadow=!0,n.add(d),n.scale.setScalar(o)}else if(i.type==="iron_gate"){let a=new z({color:10635835}),l=new z({color:14275266}),c=new z({color:16774095,emissive:16762980,emissiveIntensity:0});t.litMaterials.push(c);let h=new z({color:i.barColor||3884107}),d=i.span||12.6,u=d<8,f=u?.92:1.35,g=u?3.35:3.8;if([-d/2,d/2].forEach(M=>{let _=new A(new ee(f,g,f),a);_.position.set(M,g/2,0),_.castShadow=!0,_.receiveShadow=!0,Ke(_);let b=new A(new ee(f+.24,.24,f+.24),l);b.position.set(M,g+.12,0),Ke(b);let S=new A(new lt(u?.26:.34,10,10),c);S.position.set(M,g+.48,0),n.add(_,b,S)}),i.plaqueText){let M=ep(i.plaqueText,"#faf6ec","#b8251e"),_=Math.min(.62,f*.68),b=Math.min(2.65,g*.78),S=new A(new ee(_+.06,b+.06,.08),new z({color:15130576}));S.position.set(d/2,g*.52,-f/2-.05),S.castShadow=!0;let x=new A(new Pt(_,b),new Ot({map:M}));x.position.set(d/2,g*.52,-f/2-.1),x.rotation.y=Math.PI,n.add(S,x)}let y=(M,_)=>{let b=new Fe,S=2.75,x=_;[.32,1.75,2.25,S-.1].forEach(P=>{let w=new A(new ee(M,.1,.1),h);w.position.set(x*M/2,P,0),w.castShadow=!0,b.add(w)}),[.06,M-.06].forEach(P=>{let w=new A(new ee(.12,S,.12),h);w.position.set(x*P,S/2+.15,0),b.add(w)});let v=Math.max(6,Math.round(M/.42));for(let P=1;P<v;P++){let w=x*(M*(P/v)),D=new A(new pe(.032,.032,S-.22,6),h);D.position.set(w,S/2+.18,0),D.castShadow=!0,b.add(D);let B=new A(new fn(.055,.2,4),h);if(B.position.set(w,S+.14,0),b.add(B),P%2===1){let k=new A(new bn(.18,.028,6,12),h);k.position.set(w,2,0),b.add(k)}}return b},m=d/2-(u?.48:.72),p=y(m,1);p.position.set(-d/2+(u?.45:.68),0,0),p.rotation.y=i.openAngleL!==void 0?i.openAngleL:1.15;let E=y(m,-1);E.position.set(d/2-(u?.45:.68),0,0),E.rotation.y=i.openAngleR!==void 0?i.openAngleR:-.95,n.add(p,E),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="factory_gate"){let a=new z({color:15261903}),l=new z({color:11942954}),c=new A(new ee(2.2,7.6,2.2),a);c.position.set(-7.2,3.8,0),c.castShadow=!0,Ke(c);let h=c.clone();h.position.set(7.2,3.8,0);let d=new A(new ee(17.6,2.4,2.6),l);d.position.set(0,7.6,0),d.castShadow=!0,Ke(d);let u=us(i.signText||"呼和浩特机床附件厂","#b63a28","#fff5dc"),f=new A(new Pt(15.6,2),new Ot({map:u,side:Zt}));f.position.set(0,7.6,1.36);let g=f.clone();g.position.z=-1.36,g.rotation.y=Math.PI;let y=Wh("#e4dccb"),m=new z({map:y.frontMap,emissive:new et(16763506),emissiveMap:y.frontEmissive,emissiveIntensity:0}),p=new z({map:y.sideMap});t.litMaterials.push(m);let E=new A(new ee(5.2,3.6,4.2),[p,p,a,a,m,m]);E.position.set(11.4,1.8,0),E.castShadow=!0,Ke(E);let M=new A(new ee(5.8,.5,4.8),l);M.position.set(11.4,3.8,0),n.add(c,h,d,f,g,E,M),n.scale.setScalar(o)}else if(i.type==="statue"){let a=new z({color:15986403}),l=new z({color:14275010}),c=new z({color:11813938}),h=new z({color:6063438});t.foliageMaterials.push(h);let d=new A(new ee(6.8,.35,6.8),l);d.position.y=.175,d.receiveShadow=!0,Ke(d);let u=new A(new ee(6.1,.38,6.1),h);u.position.y=.22;let f=new A(new ee(4.8,.45,4.8),l);f.position.y=.58,f.receiveShadow=!0,Ke(f);let g=new A(new ee(3.6,.45,3.6),a);g.position.y=1.03,g.receiveShadow=!0,Ke(g);let y=new A(new ee(2.3,3.5,2.3),a);y.position.y=3,y.castShadow=!0,y.receiveShadow=!0,Ke(y);let m=new A(new ee(2.7,.36,2.7),l);m.position.y=4.92,m.castShadow=!0,Ke(m);let p=new A(new ee(1.5,.72,.08),c);p.position.set(0,3.3,1.16);let E=new Fe;E.position.y=5.1;let M=new A(new pe(.95,1.05,.32,12),a);M.position.y=.16;let _=new A(new pe(.58,.86,2.35,10),a);_.position.y=1.48,_.castShadow=!0;let b=new A(new pe(.68,.58,1.55,10),a);b.position.y=3.35,b.scale.set(1.15,1,.72),b.castShadow=!0;let S=new A(new pe(.18,.16,1.55,8),a);S.position.set(-.78,3.15,.05),S.rotation.z=.14,S.castShadow=!0;let x=new A(new pe(.19,.17,1.05,8),a);x.position.set(.84,3.85,.32),x.rotation.z=-.68,x.rotation.x=-.45,x.castShadow=!0;let v=new A(new pe(.16,.13,.95,8),a);v.position.set(1.26,4.48,.62),v.rotation.z=-.32,v.rotation.x=-.35,v.castShadow=!0;let P=new A(new pe(.22,.26,.35,8),a);P.position.y=4.25;let w=new A(new lt(.46,12,12),a);w.position.set(0,4.72,.04),w.scale.set(.95,1.08,1),w.castShadow=!0,E.add(M,_,b,S,x,v,P,w),n.add(d,u,f,g,y,m,p,E),n.rotation.y=i.rot||0,n.scale.setScalar(o)}else if(i.type==="roundabout"){let a=new A(new pe(7.2,7.6,.8,24),new z({color:14275266}));a.position.y=.4,a.receiveShadow=!0;let l=new A(new pe(6.2,6.2,.9,24),new z({color:7115611}));l.position.y=.55;let c=new A(new pn(2.6,1),new z({color:5208647}));c.position.y=2.4,c.castShadow=!0,t.foliageMaterials.push(l.material,c.material),n.add(a,l,c),n.scale.setScalar(o)}else if(i.type==="flagpole"){let a=new A(new ee(5.2,1.04,5.2),new z({color:15130576}));a.position.y=.52,a.receiveShadow=!0;let l=new A(new pe(.14,.2,13.5,8),new z({color:14278112}));l.position.y=7.2;let c=new A(new Pt(3.2,2),new z({color:14169128,side:Zt}));c.position.set(1.65,12.6,0),t.flags.push(c),n.add(a,l,c)}else if(i.type==="bulletin"){let a=new z({color:6051663}),l=new A(new ee(.3,3.2,.3),a);l.position.set(-3.2,1.6,0);let c=l.clone();c.position.x=3.2;let h=new A(new ee(6.8,2.2,.35),new z({color:3497548}));h.position.y=2.4;let d=new A(new ee(7.6,.45,1.4),new z({color:12075824}));d.position.y=3.7,n.add(l,c,h,d)}else if(i.type==="tree"){let a=Math.abs(Math.round(s*13+r*7))%3,l=[5800523,6787411,5010498],c=new z({color:l[a]});if(c.userData.summerColor=l[a],t.foliageMaterials.push(c),i.variant==="poplar"){let h=new A(new pe(.24,.42,4.6,7),new z({color:10195588}));h.position.y=2.3,h.castShadow=!0;let d=new A(new pn(2.15,1),c);d.position.set(0,4.9,0),d.scale.set(.88,1.35,.88),d.castShadow=!0;let u=new A(new pn(1.75,1),c);u.position.set(0,6.9,0),u.scale.set(.82,1.35,.82),u.castShadow=!0;let f=new A(new pn(1.15,1),c);f.position.set(0,8.3,0),f.scale.set(.75,1.25,.75),f.castShadow=!0,n.add(h,d,u,f)}else{let h=new A(new pe(.38,.56,4.4,6),new z({color:8151629}));h.position.y=2.2,h.castShadow=!0;let d=new A(new pn(3.1,1),c);d.position.set(0,6.2,0),d.scale.set(1,1.25,1),d.castShadow=!0;let u=new A(new pn(2.2,1),c);u.position.set(1.2,4.8,.8),u.castShadow=!0,n.add(h,d,u)}n.scale.setScalar(o)}return n}function _o(i=!1){let e=new Fe,t=[4024204,13065029,4947301,14197322,6055544,10181224],n=t[Math.floor(Math.random()*t.length)],s=new z({color:15781800}),r=new z({color:n}),o=new z({color:2897474}),a=new z({color:2435116}),l=new z({color:2301725});if(i){let M=new z({color:2237994}),_=new z({color:13620954}),b=[],S=Y=>{let re=new Fe;re.position.set(0,.46,Y);let ue=new A(new bn(.46,.065,6,14),M);ue.rotation.y=Math.PI/2,ue.castShadow=!0;let be=new A(new ee(.05,.84,.04),_),J=new A(new ee(.05,.04,.84),_);re.add(ue,be,J),e.add(re),b.push(re)};S(.76),S(-.76);let x=new A(new pe(.036,.036,1.05,6),M);x.rotation.x=Math.PI/2,x.position.set(0,.94,.05);let v=new A(new pe(.036,.036,.92,6),M);v.rotation.x=-.82,v.position.set(0,.68,.25);let P=new A(new pe(.036,.036,.86,6),M);P.rotation.x=-.22,P.position.set(0,.76,-.32);let w=new A(new pe(.035,.035,.82,6),M);w.rotation.x=-.26,w.position.set(0,.82,.64);let D=new A(new ee(.24,.09,.34),M);D.position.set(0,1.18,-.38);let B=new A(new pe(.032,.032,.74,8),_);B.rotation.z=Math.PI/2,B.position.set(0,1.24,.56),[-.36,.36].forEach(Y=>{let re=new A(new pe(.042,.042,.16,6),M);re.rotation.z=Math.PI/2,re.position.set(Y,1.24,.52),e.add(re)}),e.add(x,v,P,w,D,B);let k=new Fe;k.position.set(0,1.16,-.28);let I=Y=>{let re=new Fe;re.position.set(Y,.06,.06);let ue=new A(new pe(.11,.095,.72,7),o);ue.position.y=-.34,ue.castShadow=!0;let be=new A(new ee(.16,.1,.28),a);return be.position.set(0,-.7,.08),re.add(ue,be),re},O=I(-.2),q=I(.2);k.add(O,q);let U=new Fe;U.rotation.x=.24;let H=new A(new pe(.29,.32,.84,8),r);H.position.y=.44,H.castShadow=!0,U.add(H);let T=Y=>{let re=new Fe;re.position.set(Y*.34,.74,.04);let ue=new A(new pe(.085,.075,.78,7),r);ue.position.y=-.38,ue.castShadow=!0;let be=new A(new lt(.085,7,7),s);return be.position.y=-.78,re.add(ue,be),re.rotation.x=-1.16,re.rotation.z=Y*.04,re},L=T(-1),F=T(1);U.add(L,F);let X=new A(new lt(.28,9,9),s);X.position.set(0,1.08,.02),X.castShadow=!0;let me=new A(new lt(.295,9,6,0,Math.PI*2,0,Math.PI*.55),l);return me.position.set(0,1.12,.02),U.add(X,me),k.add(U),e.add(k),e.userData={isCyclist:!0,wheels:b,legL:O,legR:q,armL:L,armR:F},e}let c=new Fe;e.add(c);let h=M=>{let _=new Fe;_.position.set(M,.76,0);let b=new A(new pe(.12,.1,.74,7),o);b.position.y=-.37,b.castShadow=!0;let S=new A(new ee(.18,.11,.28),a);return S.position.set(0,-.72,.05),_.add(b,S),_},d=h(-.15),u=h(.15),f=new A(new pe(.3,.34,.84,8),r);f.position.y=1.18,f.castShadow=!0;let g=M=>{let _=new Fe;_.position.set(M,1.5,0);let b=new A(new pe(.088,.078,.64,7),r);b.position.y=-.31,b.castShadow=!0;let S=new A(new lt(.08,7,7),s);return S.position.y=-.65,_.add(b,S),_},y=g(-.37),m=g(.37),p=new A(new lt(.3,9,9),s);p.position.y=1.88,p.castShadow=!0;let E=new A(new lt(.315,9,6,0,Math.PI*2,0,Math.PI*.56),l);return E.position.y=1.92,c.add(d,u,f,y,m,p,E),e.userData={isCyclist:!1,root:c,legL:d,legR:u,armL:y,armR:m},e}function ip(i="red",e=!1){let t=new Fe,n=e?i==="red"?15249976:3775596:i==="red"?14238516:2977476,s=i==="red"?2897472:15921386,r=new z({color:15847336}),o=new z({color:n}),a=new z({color:s}),l=new z({color:16052712}),c=M=>{let _=new Fe;_.position.set(M,.62,0);let b=new A(new pe(.115,.105,.28,7),a);b.position.y=-.14;let S=new A(new pe(.088,.078,.3,7),r);S.position.y=-.42,S.castShadow=!0;let x=new A(new ee(.17,.1,.27),l);return x.position.set(0,-.58,.05),_.add(b,S,x),_},h=c(-.14),d=c(.14),u=new A(new pe(.27,.32,.78,8),o);u.position.y=1,u.castShadow=!0;let f=M=>{let _=new Fe;_.position.set(M,1.3,0);let b=new A(new pe(.085,.08,.22,6),o);b.position.y=-.1;let S=new A(new pe(.07,.062,.36,6),r);S.position.y=-.36,S.castShadow=!0;let x=new A(new lt(.068,6,6),r);return x.position.y=-.56,_.add(b,S,x),_},g=f(-.34),y=f(.34),m=new A(new fn(.18,.32,4),new z({color:14822436}));m.rotation.x=Math.PI,m.position.set(0,1.32,.22);let p=new A(new lt(.29,8,8),r);p.position.y=1.66,p.castShadow=!0;let E=new A(new lt(.3,8,6,0,Math.PI*2,0,Math.PI*.55),new z({color:2301982}));return E.position.y=1.71,t.add(h,d,u,g,y,m,p,E),t.userData.legL=h,t.userData.legR=d,t.userData.armL=g,t.userData.armR=y,t.scale.setScalar(1.05),t}function sp(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,64),e.fillStyle="#1e2226";for(let s=8;s<64;s+=22)for(let r=s/22%2*14;r<128;r+=28)e.beginPath(),e.arc(r,s,7,0,Math.PI*2),e.fill();let t=new Tt(i);t.colorSpace=pt;let n=new A(new lt(.42,12,12),new z({map:t}));return n.castShadow=!0,n}function rp(i=14240568,e=2765885,t=1.05){let n=new Fe,s=new z({color:e}),r=new z({color:15847336}),o=new z({color:i}),a=new z({color:16052712}),l=p=>{let E=new Fe;E.position.set(p,.64,0);let M=new A(new pe(.115,.105,.28,7),s);M.position.y=-.14;let _=new A(new pe(.088,.08,.32,7),r);_.position.y=-.44,_.castShadow=!0;let b=new A(new ee(.17,.1,.28),a);return b.position.set(0,-.6,.05),E.add(M,_,b),E},c=l(-.14),h=l(.14),d=new A(new pe(.28,.33,.84,8),o);d.position.y=1.04,d.castShadow=!0;let u=p=>{let E=new Fe;E.position.set(p*.35,1.36,.04);let M=new A(new pe(.085,.08,.2,6),o);M.position.y=-.09;let _=new A(new pe(.072,.065,.4,6),r);_.position.y=-.36,_.castShadow=!0;let b=new A(new lt(.072,6,6),r);return b.position.y=-.58,E.add(M,_,b),E.rotation.z=-p*.2,E},f=u(-1),g=u(1),y=new A(new lt(.28,8,8),r);y.position.y=1.69,y.castShadow=!0;let m=new A(new lt(.29,8,6,0,Math.PI*2,0,Math.PI*.52),new z({color:2236189}));return m.position.y=1.74,n.add(c,h,d,f,g,y,m),n.userData.legL=c,n.userData.legR=h,n.userData.armL=f,n.userData.armR=g,n.scale.setScalar(t),n}function op(){let i=document.createElement("canvas");i.width=128,i.height=64;let e=i.getContext("2d");e.fillStyle="#e06924",e.fillRect(0,0,128,64),e.strokeStyle="#2a1d15",e.lineWidth=4,e.beginPath(),e.moveTo(0,32),e.lineTo(128,32),e.moveTo(32,0),e.lineTo(32,64),e.moveTo(96,0),e.lineTo(96,64),e.stroke();let t=new Tt(i);t.colorSpace=pt;let n=new A(new lt(.36,10,10),new z({map:t}));return n.castShadow=!0,n}function ap(i="red"){let t=i!=="blue"?{lower:"#c63b2d",lowerHex:12991277,skirt:"#8f281e",skirtHex:9381918,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"1路  呼市机床附件厂",sideText:"呼和浩特公交 · 1路",signTextColor:"#b52b1e"}:{lower:"#2d6aa6",lowerHex:2976422,skirt:"#1e4a76",skirtHex:1985142,upper:"#f4efe2",upperHex:16052194,stripe:"#f6eedb",routeText:"班车  呼市机床附件厂",sideText:"附件厂通勤班车",signTextColor:"#1e548a"},n=new Fe,s=new Fe;n.add(s);let r=[],o=[],a=Se=>{let K=document.createElement("canvas");K.width=512,K.height=192;let $=K.getContext("2d"),ge=document.createElement("canvas");ge.width=512,ge.height=192;let oe=ge.getContext("2d");oe.fillStyle="#000000",oe.fillRect(0,0,512,192),$.fillStyle=t.upper,$.fillRect(0,0,512,98),$.fillStyle=t.lower,$.fillRect(0,98,512,68),$.fillStyle=t.skirt,$.fillRect(0,166,512,26),$.fillStyle=t.stripe,$.fillRect(0,106,512,6),$.fillStyle="rgba(255,255,255,0.45)",$.fillRect(0,115,512,2),$.fillStyle="#faf3e2",$.font='bold 17px "Microsoft YaHei", "SimHei", sans-serif',$.textAlign="center",$.textBaseline="middle",$.fillText(t.sideText,512*.5,140);let Ne=7,Ae=20,Ye=10,Ve=(512-Ae*2-Ye*(Ne-1))/Ne;for(let st=0;st<Ne;st++){let ze=Ae+st*(Ve+Ye);if(Se&&(st===0||st===4)){$.fillStyle=t.upper,$.fillRect(ze,18,Ve,152),$.fillStyle=t.lower,$.fillRect(ze,98,Ve,72),$.strokeStyle="#474c52",$.lineWidth=3,$.strokeRect(ze+1,19,Ve-2,150),$.beginPath(),$.moveTo(ze+Ve*.5,19),$.lineTo(ze+Ve*.5,169),$.stroke();for(let ye=0;ye<2;ye++){let Et=ze+5+ye*(Ve*.5-2),We=Ve*.5-8;$.fillStyle="#334857",$.fillRect(Et,26,We,66),$.fillStyle="rgba(210,235,248,0.22)",$.fillRect(Et+2,28,We-4,22),oe.fillStyle="#ffd984",oe.fillRect(Et+1,27,We-2,64)}}else $.fillStyle="#cfd4d8",$.fillRect(ze-2,22,Ve+4,68),$.fillStyle="#2d4150",$.fillRect(ze+2,26,Ve-4,60),$.fillStyle="rgba(218, 238, 250, 0.24)",$.fillRect(ze+3,27,Ve-6,17),$.fillStyle="#aeb6bc",$.fillRect(ze+1,45,Ve-2,3),$.fillRect(ze+Ve*.5-1,47,2,39),oe.fillStyle="#ffd67a",oe.fillRect(ze+3,27,Ve-6,58)}[118,394].forEach(st=>{$.fillStyle="#232629",$.beginPath(),$.arc(st,192,34,Math.PI,0),$.fill()});let Xe=new Tt(K);Xe.colorSpace=pt;let W=new Tt(ge);return W.colorSpace=pt,{map:Xe,emap:W}},l=()=>{let Se=document.createElement("canvas");Se.width=256,Se.height=48;let xe=Se.getContext("2d");xe.fillStyle="#fffaf0",xe.fillRect(0,0,256,48),xe.strokeStyle="#3d4248",xe.lineWidth=5,xe.strokeRect(2,2,252,44),xe.fillStyle=t.signTextColor,xe.font='bold 24px "Microsoft YaHei", "SimHei", sans-serif',xe.textAlign="center",xe.textBaseline="middle",xe.fillText(t.routeText,128,25);let ne=new Tt(Se);return ne.colorSpace=pt,ne},c=a(!0),h=a(!1),d=new z({map:c.map,emissive:16766328,emissiveMap:c.emap,emissiveIntensity:0}),u=new z({map:h.map,emissive:16766328,emissiveMap:h.emap,emissiveIntensity:0});r.push(d,u);let f=new z({color:t.upperHex}),g=new z({color:t.lowerHex}),y=new z({color:t.skirtHex}),m=new z({color:14015198}),p=new z({color:3225148}),E=new z({color:2834512,emissive:16766336,emissiveIntensity:0});r.push(E);let M=11.2,_=2.95,b=2.72,S=.65,x=[u,d,f,p,f,f],v=new A(new ee(_,b,M),x);v.position.y=S+b/2,v.castShadow=!0,v.receiveShadow=!0,Ke(v,2762274,.25),s.add(v);let P=new A(new ee(_+.04,1.25,.14),g);P.position.set(0,S+.72,M/2+.02);let w=new A(new ee(_+.05,.34,.16),y);w.position.set(0,S+.17,M/2+.03);let D=new A(new ee(_+.06,.1,.16),f);D.position.set(0,S+1.22,M/2+.03);let B=P.clone();B.position.z=-M/2-.02;let k=w.clone();k.position.z=-M/2-.03;let I=D.clone();I.position.z=-M/2-.03,s.add(P,w,D,B,k,I);let O=new A(new ee(_-.22,.24,M-.24),f);O.position.y=S+b+.12,O.castShadow=!0,Ke(O,3880496,.2),s.add(O),[-3.2,0,3.1].forEach(Se=>{let xe=new A(new ee(1.15,.14,.95),f);xe.position.set(0,S+b+.3,Se),xe.rotation.x=-.08,Ke(xe,4933184,.22),s.add(xe)}),[-.64,.64].forEach(Se=>{let xe=new A(new ee(1.16,.92,.08),E);xe.position.set(Se,S+1.88,M/2+.04),s.add(xe);let ne=new A(new ee(.05,.45,.04),p);ne.position.set(Se-.18,S+1.62,M/2+.1),ne.rotation.z=-.45,s.add(ne)});let q=new A(new ee(.12,.96,.1),f);q.position.set(0,S+1.88,M/2+.05),s.add(q);let U=new z({map:l(),emissive:16770216,emissiveIntensity:0});r.push(U);let H=new A(new ee(1.9,.34,.12),p);H.position.set(0,S+2.52,M/2+.04);let T=new A(new Pt(1.82,.28),U);T.position.set(0,S+2.52,M/2+.11),s.add(H,T);let L=new A(new ee(1.2,.44,.08),p);L.position.set(0,S+.68,M/2+.08);let F=new A(new ee(.28,.28,.06),m);F.rotation.z=Math.PI/4,F.position.set(0,S+1.05,M/2+.1),s.add(L,F);let X=new z({color:16775388,emissive:16769162,emissiveIntensity:0});r.push(X);let me=new z({color:15109416}),Y=new Ot({color:16771238,transparent:!0,opacity:.16,depthWrite:!1,side:Zt});[-1.02,1.02].forEach(Se=>{let xe=new A(new pe(.22,.22,.1,14),m);xe.rotation.x=Math.PI/2,xe.position.set(Se,S+.68,M/2+.08);let ne=new A(new pe(.17,.17,.12,14),X);ne.rotation.x=Math.PI/2,ne.position.set(Se,S+.68,M/2+.09);let K=new A(new ee(.22,.12,.08),me);K.position.set(Se*1.18,S+.94,M/2+.08),s.add(xe,ne,K);let $=new A(new fn(1.75,7.2,12,1,!0),Y);$.rotation.x=-Math.PI/2-.08,$.position.set(Se,S+.42,M/2+3.7),$.visible=!1,o.push($),s.add($)}),[-1,1].forEach(Se=>{let xe=new A(new ee(.46,.05,.05),p);xe.position.set(Se*(_/2+.2),S+2.1,M/2+.12);let ne=new A(new ee(.12,.44,.22),p);ne.position.set(Se*(_/2+.42),S+1.92,M/2+.18),s.add(xe,ne)}),[-.85,0,.85].forEach(Se=>{let xe=new A(new ee(.74,.78,.08),E);xe.position.set(Se,S+1.88,-M/2-.04),s.add(xe)});let re=new z({color:14234150,emissive:16726824,emissiveIntensity:0});r.push(re),[-1.08,1.08].forEach(Se=>{let xe=new A(new ee(.32,.2,.1),re);xe.position.set(Se,S+.74,-M/2-.08),s.add(xe)});let ue=new A(new ee(_+.18,.26,.26),m);ue.position.set(0,S+.12,M/2+.16);let be=ue.clone();be.position.z=-M/2-.16,s.add(ue,be);let J=new z({color:2237736}),de=new z({color:14212310}),Ie=[];return[[-_/2+.06,.62,3.35],[_/2-.06,.62,3.35],[-_/2+.06,.62,-3.25],[_/2-.06,.62,-3.25]].forEach(([Se,xe,ne])=>{let K=new Fe;K.position.set(Se,xe,ne);let $=new A(new pe(.62,.62,.36,16),J);$.rotation.z=Math.PI/2,$.castShadow=!0;let ge=new A(new pe(.34,.34,.4,12),de);ge.rotation.z=Math.PI/2;let oe=new A(new ee(.42,.48,.1),p);K.add($,ge,oe),n.add(K),Ie.push(K)}),n.userData.bodyGroup=s,n.userData.wheels=Ie,n.userData.litMaterials=r,n.userData.headlightCones=o,n}function Vt(i={}){let{shirtHex:e=14701122,pantsHex:t=3033707,isGirl:n=!1,hasCap:s=!1,capHex:r=15250744,scale:o=1}=i,a=new Fe,l=new Fe;a.add(l);let c=new z({color:16044715}),h=new z({color:e}),d=new z({color:t}),u=new z({color:2301725}),f=new z({color:16052712}),g=v=>{let P=new Fe;P.position.set(v,.56,0);let w=new A(new pe(.1,.085,.5,7),d);w.position.y=-.25,w.castShadow=!0;let D=new A(new ee(.18,.11,.28),f);return D.position.set(0,-.5,.05),P.add(w,D),P},y=g(-.13),m=g(.13);l.add(y,m);let p=new A(new pe(.24,.27,.64,8),h);if(p.position.y=.88,p.castShadow=!0,l.add(p),n){let v=new A(new fn(.36,.34,10),d);v.position.y=.62,v.castShadow=!0,l.add(v)}let E=v=>{let P=new Fe;P.position.set(v,1.12,0);let w=new A(new pe(.08,.075,.22,6),h);w.position.y=-.1;let D=new A(new pe(.068,.062,.34,6),c);return D.position.y=-.34,D.castShadow=!0,P.add(w,D),P},M=E(-.3),_=E(.3);l.add(M,_);let b=new Fe;b.position.set(0,1.44,0);let S=new A(new lt(.28,10,10),c);S.castShadow=!0;let x=new A(new lt(.295,10,7,0,Math.PI*2,0,Math.PI*.56),u);if(x.position.y=.04,b.add(S,x),n){let v=new z({color:15087922});[-1,1].forEach(P=>{let w=new A(new lt(.065,6,6),v);w.position.set(P*.28,.08,-.04);let D=new A(new lt(.11,7,7),u);D.position.set(P*.36,.02,-.06),D.scale.set(.85,1.25,.85),b.add(w,D)})}else if(s){let v=new z({color:r}),P=new A(new pe(.26,.29,.14,10),v);P.position.y=.22;let w=new A(new ee(.34,.04,.22),v);w.position.set(0,.17,.24),b.add(P,w)}return l.add(b),a.userData={root:l,legL:y,legR:m,armL:M,armR:_,headGroup:b},a.scale.setScalar(o*1.12),a}function lp(i={}){let{shirtHex:e=3892106,pantsHex:t=2897474,isWoman:n=!1,scale:s=1}=i,r=new Fe,o=new Fe;r.add(o);let a=new z({color:15847336}),l=new z({color:e}),c=new z({color:t}),h=new z({color:2367518}),d=b=>{let S=new Fe;S.position.set(b,.78,0);let x=new A(new pe(.13,.11,.78,7),c);return x.position.y=-.39,x.castShadow=!0,S.add(x),S},u=d(-.15),f=d(.15);o.add(u,f);let g=new A(new pe(.32,.35,.88,8),l);g.position.y=1.22,g.castShadow=!0,o.add(g);let y=b=>{let S=new Fe;S.position.set(b,1.56,0);let x=new A(new pe(.095,.085,.72,6),l);x.position.y=-.34,x.castShadow=!0;let v=new A(new lt(.085,6,6),a);return v.position.y=-.72,S.add(x,v),S},m=y(-.4),p=y(.4);o.add(m,p);let E=new Fe;E.position.set(0,1.94,0);let M=new A(new lt(.31,10,10),a);M.castShadow=!0;let _=new A(new lt(.325,10,7,0,Math.PI*2,0,Math.PI*.56),h);if(_.position.y=.04,E.add(M,_),n){let b=new A(new lt(.13,7,7),h);b.position.set(0,-.02,-.32),E.add(b)}return o.add(E),r.userData={root:o,legL:u,legR:f,armL:m,armR:p,headGroup:E},r.scale.setScalar(s*1.1),r}function cp(i="bench"){let e=new Fe,t=new z({color:15716522}),n=i==="bench"?4744314:8080472,s=new z({color:n}),r=new z({color:15525592}),o=new z({color:2896957}),a=new z({color:14212320}),l=new z({color:10910290}),c=new z({color:16184298}),h=new z({color:i==="bench"?15660023:16049103}),d=new z({color:14467194}),u=new Fe;if(u.position.set(0,0,.92),i==="cart"){let F=new z({color:2500909});[-.56,.56].forEach(me=>{let Y=new A(new bn(.32,.055,6,14),F);Y.rotation.y=Math.PI/2,Y.position.set(me,.34,0),Y.castShadow=!0,u.add(Y)});let X=new A(new pe(.04,.04,.48,6),l);X.position.set(0,.24,-.45),u.add(X),[-.36,.36].forEach(me=>{let Y=new A(new pe(.035,.035,.72,6),l);Y.rotation.x=Math.PI/2-.28,Y.position.set(me,.78,-.62),u.add(Y)})}else[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]].forEach(([F,X])=>{let me=new A(new ee(.08,.52,.08),l);me.position.set(F,.26,X),me.castShadow=!0,u.add(me)});let f=.68,g=.52+f/2,y=new A(new ee(1.02,f,.76),c);y.position.y=g,y.castShadow=!0,Ke(y),u.add(y);let m=us("冰  棍","#f7f4eb","#c82b22"),p=new Ot({map:m,side:Zt}),E=new A(new Pt(.86,.42),p);E.position.set(0,g,.39);let M=new A(new Pt(.66,.4),p);M.position.set(-.52,g,0),M.rotation.y=-Math.PI/2;let _=M.clone();_.position.x=.52,_.rotation.y=Math.PI/2,u.add(E,M,_);let b=new A(new ee(1.08,.14,.82),h);b.position.set(0,g+f/2+.06,0),b.castShadow=!0,Ke(b),u.add(b),e.add(u);let S=new Fe,x=i==="bench";if(x){let F=new A(new ee(.68,.08,.42),l);F.position.set(0,.52,-.15);let X=new A(new ee(.08,.52,.36),l);X.position.set(-.24,.26,-.15);let me=X.clone();me.position.x=.24,e.add(F,X,me),S.position.set(0,-.24,-.15)}else S.position.set(0,0,-.18);[-.14,.14].forEach(F=>{let X=new A(new pe(.11,.095,.68,7),o);X.position.set(F,x?.54:.34,x?.18:0),x&&(X.rotation.x=-.65),S.add(X)});let v=new A(new pe(.28,.34,.82,8),s);v.position.y=1.06,v.castShadow=!0;let P=new A(new ee(.46,.62,.08),r);P.position.set(0,.96,.3),S.add(v,P);let w=new Fe;w.position.set(-.36,1.38,0);let D=new A(new pe(.085,.075,.62,6),s);D.position.y=-.3,w.add(D),w.rotation.x=-.35;let B=new Fe;B.position.set(.36,1.38,0);let k=new A(new pe(.085,.075,.62,6),s);k.position.y=-.3,B.add(k);let I=new Fe;I.position.set(0,-.62,.08);let O=new A(new pe(.02,.025,.28,5),l);O.rotation.x=Math.PI/2,O.position.z=.12;let q=new A(new pe(.24,.24,.03,12),d);q.rotation.z=Math.PI/2,q.position.set(0,.04,.32),I.add(O,q),B.add(I),B.rotation.x=-.95,S.add(w,B);let U=new Fe;U.position.set(0,1.72,0);let H=new A(new lt(.29,10,10),t);H.castShadow=!0;let T=new A(new lt(.305,10,7,0,Math.PI*2,0,Math.PI*.58),a);T.position.y=.04;let L=new A(new lt(.13,8,8),a);return L.position.set(0,.02,-.3),U.add(H,T,L),S.add(U),e.add(S),e.userData={armR:B,fanGroup:I,headGroup:U},e.scale.setScalar(1.12),e}function hp(i=4545134){let e=new Fe,t=new z({color:3093819}),n=new z({color:1974564}),s=new z({color:8019008}),r=new z({color:2040358}),o=new z({color:3093562}),a=new z({color:3882820}),l=new z({color:15716522}),c=new z({color:i}),h=new z({color:2502200}),d=[],u=(I,O,q,U)=>{let H=new Fe;H.position.set(O,q,U);let T=new A(new bn(I,.065,6,14),n);T.rotation.y=Math.PI/2,T.castShadow=!0;let L=new A(new ee(.08,I*1.8,.06),t),F=new A(new ee(.08,.06,I*1.8),t);H.add(T,L,F),e.add(H),d.push(H)};u(.46,-.78,.46,.85),u(.46,.78,.46,.85),u(.32,0,.32,-.68);let f=new A(new ee(1.42,.14,1.95),s);f.position.set(0,.66,.65),f.castShadow=!0,Ke(f);let g=new A(new ee(.1,.44,1.95),s);g.position.set(-.68,.92,.65);let y=g.clone();y.position.x=.68;let m=new A(new ee(1.42,.44,.1),s);m.position.set(0,.92,1.6);let p=m.clone();p.position.z=-.3,e.add(f,g,y,m,p);let E=new A(new pn(.68,1),r);E.scale.set(1.05,.72,1.15),E.position.set(-.08,1.06,.92),E.castShadow=!0;let M=new A(new pn(.52,0),o);M.scale.set(1.1,.62,.95),M.position.set(.24,1.02,.36),M.castShadow=!0,e.add(E,M);for(let I=0;I<2;I++)for(let O=0;O<3;O++){let q=new A(new pe(.14,.14,.18,10),a);q.position.set(-.36+O*.32,.84+I*.19,-.05),q.castShadow=!0,e.add(q)}let _=new A(new pe(.03,.03,1.15,6),s);_.position.set(.42,1.48,.62),_.rotation.z=-.38,_.rotation.x=.22;let b=new A(new ee(.32,.04,.36),t);b.position.set(.22,1.06,.78),b.rotation.x=.3,e.add(_,b),[-.5,.5].forEach(I=>{let O=new A(new pe(.038,.038,.92,6),t);O.rotation.x=Math.PI/2-.36,O.position.set(I,.98,-.68),e.add(O)});let S=new Fe;S.position.set(0,0,-1.28);let x=I=>{let O=new Fe;O.position.set(I,.78,0);let q=new A(new pe(.12,.1,.78,7),h);return q.position.y=-.39,q.castShadow=!0,O.add(q),O},v=x(-.16),P=x(.16),w=new Fe;w.position.y=.78,w.rotation.x=.24;let D=new A(new pe(.3,.33,.86,8),c);D.position.y=.44,D.castShadow=!0,w.add(D),[-.36,.36].forEach(I=>{let O=new A(new pe(.085,.08,.72,6),c);O.position.set(I,.62,.32),O.rotation.x=-1.25,O.castShadow=!0,w.add(O)});let B=new A(new lt(.29,10,10),l);B.position.y=1.08,B.castShadow=!0;let k=new A(new pe(.28,.31,.14,10),new z({color:3884109}));return k.position.y=1.32,w.add(B,k),S.add(v,P,w),e.add(S),e.userData={wheels:d,legL:v,legR:P},e.scale.setScalar(1.12),e}function up(i={}){let{shirtHex:e=4945046,pantsHex:t=2897474,isWoman:n=!1,isElder:s=!1,hasBasket:r=!1,hasBag:o=!1,scale:a=1}=i,l=new Fe,c=new Fe;l.add(c);let h=new z({color:15781800}),d=new z({color:e}),u=new z({color:t}),f=new z({color:s?13817562:2301725}),g=x=>{let v=new Fe;v.position.set(x,.78,0);let P=new A(new pe(.12,.1,.78,7),u);return P.position.y=-.39,P.castShadow=!0,v.add(P),v},y=g(-.15),m=g(.15);c.add(y,m);let p=new A(new pe(.3,.34,.86,8),d);p.position.y=1.21,p.castShadow=!0,c.add(p);let E=x=>{let v=new Fe;v.position.set(x,1.54,0);let P=new A(new pe(.09,.08,.68,6),d);return P.position.y=-.33,P.castShadow=!0,v.add(P),v},M=E(-.38),_=E(.38);if(c.add(M,_),r){let x=new Fe;x.position.set(.06,-.72,.08);let v=new A(new pe(.22,.16,.28,8),new z({color:13209419})),P=new A(new pn(.17,0),new z({color:5672268}));P.position.y=.16,x.add(v,P),_.add(x)}if(o){let x=new A(new ee(.36,.42,.18),new z({color:6124114}));x.position.set(0,1.22,-.34),c.add(x)}let b=new A(new lt(.3,10,10),h);b.position.y=1.92,b.castShadow=!0;let S=new A(new lt(.315,10,7,0,Math.PI*2,0,Math.PI*.56),f);if(S.position.y=1.96,c.add(b,S),n){let x=new A(new lt(.12,7,7),f);x.position.set(0,1.9,-.3),c.add(x)}return l.userData={root:c,legL:y,legR:m,armL:M,armR:_},l.scale.setScalar(a*1.08),l}function dp(){let i=new Fe,e=new Fe;i.add(e);let t=new z({color:16044974}),n=new z({color:3055230}),s=new z({color:16447471}),r=new z({color:2767698}),o=new z({color:15920870}),a=new z({color:2235674}),l=new z({color:15911244}),c=new z({color:13191477}),h=new z({color:9394996}),d=new A(new Wr(.68,.92,24),new Ot({color:15906891,transparent:!0,opacity:.42,side:Zt,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.14,i.add(d);let u=k=>{let I=new Fe;I.position.set(k,.8,0);let O=new A(new pe(.125,.105,.72,8),r);O.position.y=-.36,O.castShadow=!0;let q=new A(new ee(.22,.14,.34),o);return q.position.set(0,-.73,.06),q.castShadow=!0,I.add(O,q),I},f=u(-.155),g=u(.155);e.add(f,g);let y=new A(new pe(.32,.36,.88,9),n);y.position.y=1.24,y.castShadow=!0;let m=new A(new pe(.22,.25,.12,8),s);m.position.y=1.7;let p=new A(new ee(.05,.78,.04),s);p.position.set(0,1.24,.34),e.add(y,m,p);let E=new A(new ee(.16,.34,.34),h);E.position.set(-.37,.96,-.02),E.castShadow=!0;let M=new A(new ee(.07,.96,.44),h);M.position.set(-.04,1.32,0),M.rotation.z=.56,e.add(E,M);let _=k=>{let I=new Fe;I.position.set(k,1.56,0);let O=new A(new pe(.095,.082,.6,7),n);O.position.y=-.3,O.castShadow=!0;let q=new A(new lt(.09,7,7),t);return q.position.y=-.63,I.add(O,q),I},b=_(-.4),S=_(.4);e.add(b,S);let x=new Fe;x.position.set(0,1.96,0);let v=new A(new lt(.31,12,12),t);v.castShadow=!0;let P=new A(new lt(.322,10,7,0,Math.PI*2,0,Math.PI*.52),a);P.position.y=.03;let w=new A(new pe(.52,.54,.06,14),l);w.position.y=.22,w.castShadow=!0;let D=new A(new pe(.28,.33,.24,12),l);D.position.y=.35,D.castShadow=!0;let B=new A(new pe(.335,.338,.07,12),c);return B.position.y=.27,x.add(v,P,w,D,B),e.add(x),i.userData={root:e,legL:f,legR:g,armL:b,armR:S,headGroup:x,ring:d},i.scale.setScalar(1.28),i}var _E,EE,ME,vE,bE,fp=Li(()=>{yo();Gl();_E=new is({color:3551274,transparent:!0,opacity:.34}),EE=new z({color:11955284}),ME=new z({color:13616822}),vE=new z({color:3826768}),bE=new z({color:14274750})});function wE(i,e=840){return new Promise((t,n)=>{let s=new FileReader;s.onload=r=>{let o=new Image;o.onload=()=>{let a=Math.min(1,e/o.width),l=Math.round(o.width*a),c=Math.round(o.height*a),h=document.createElement("canvas");h.width=l,h.height=c,h.getContext("2d").drawImage(o,0,0,l,c),t(h.toDataURL("image/jpeg",.84))},o.onerror=n,o.src=r.target.result},s.onerror=n,s.readAsDataURL(i)})}function pp(i){let e=document.getElementById("editorPanel"),t=document.getElementById("presetGrid"),n=document.getElementById("editFormWrap"),s=document.getElementById("editEmptyTip"),r=document.getElementById("placeBanner"),o=document.getElementById("btnDemolishMode"),a=document.getElementById("btnUndoEdit"),l=null,c=null,h=!1,d=!1,u=[];function f(){let H=i.getData();H&&(u.push(JSON.stringify(H)),u.length>25&&u.shift(),g())}function g(){a&&(a.disabled=u.length===0,a.textContent=u.length?`↩️ 撤销(${u.length})`:"↩️ 撤销")}g(),a.addEventListener("click",()=>{if(!u.length){i.showToast("没有可撤销的操作");return}let H=JSON.parse(u.pop());g(),i.replaceData(H,!0),S(null),i.showToast("已撤销上一步操作")}),t.innerHTML="",SE.forEach(H=>{let T=document.createElement("button");T.className="preset-btn",T.textContent=`+ ${H.label}`,T.dataset.key=H.key,T.title=H.isProp?H.label:`${H.label}（${H.w}m × ${H.d}m）`,T.addEventListener("click",()=>{l&&l.key===H.key?y():(y(),m(H))}),t.appendChild(T)});function y(){l=null,c=null,h=!1,d=!1,t.querySelectorAll(".preset-btn").forEach(L=>L.classList.remove("active"));let H=document.getElementById("btnMoveBuilding");H&&H.classList.remove("active");let T=document.getElementById("btnClonePlace");T&&T.classList.remove("active"),o&&o.classList.remove("active"),_()}function m(H){l=H,t.querySelectorAll(".preset-btn").forEach(T=>{T.classList.toggle("active",H&&T.dataset.key===H.key)}),_()}function p(H){h=H;let T=document.getElementById("btnMoveBuilding");T&&T.classList.toggle("active",h),_()}function E(H){c=H?JSON.parse(JSON.stringify(H)):null;let T=document.getElementById("btnClonePlace");T&&T.classList.toggle("active",!!c),_()}function M(H){d=H,o&&o.classList.toggle("active",d),_()}function _(){if(d)r.style.display="flex",r.innerHTML='<span>🔨 <strong>快速拆除模式</strong>：直接点击任意建筑、树木或设施即可拆除（支持撤销）</span><button id="cancelActionBtn">退出拆除</button>',document.getElementById("cancelActionBtn").onclick=()=>y();else if(c)r.style.display="flex",r.innerHTML=`<span>📋 <strong>连续复制模式</strong>：点击卫星图连续摆放同款「${c.name}」（${c.w}×${c.d}m）</span><button id="cancelActionBtn">完成</button>`,document.getElementById("cancelActionBtn").onclick=()=>y();else if(l){r.style.display="flex";let H=l.isProp?"":`（${l.w}×${l.d}m）`;r.innerHTML=`<span>📍 请点击卫星图连续放置：<strong>${l.label}${H}</strong></span><button id="cancelActionBtn">完成</button>`,document.getElementById("cancelActionBtn").onclick=()=>y()}else h?(r.style.display="flex",r.innerHTML='<span>🧭 请点击卫星图上的新位置移动当前建筑</span><button id="cancelActionBtn">取消</button>',document.getElementById("cancelActionBtn").onclick=()=>y()):r.style.display="none"}o.addEventListener("click",()=>{let H=!d;y(),M(H)});let b=!1;function S(H){if(b=!1,!H){s.style.display="block",n.style.display="none";return}s.style.display="none",n.style.display="block";let T=H.memory||{year:"老厂记忆",title:H.name,story:"",photo:"",photoCaption:"",showBillboard:!1};document.getElementById("edName").value=H.name||"",document.getElementById("edZone").value=H.zone||"",document.getElementById("edType").value=H.type||"apt_grey",document.getElementById("edW").value=H.w,document.getElementById("edD").value=H.d,document.getElementById("edFloors").value=H.floors||1,document.getElementById("edHeight").value=+(H.height||10).toFixed(1),document.getElementById("edRot").value=Math.round((H.rot||0)*180/Math.PI),document.getElementById("edWallColor").value=H.wallColor||"#e2d5bf",document.getElementById("edRoofColor").value=H.roofColor||"#7d8c8e",document.getElementById("edSignText").value=H.signText||"",document.getElementById("edMemYear").value=T.year||"老厂记忆",document.getElementById("edMemTitle").value=T.title||"",document.getElementById("edMemStory").value=T.story||"",document.getElementById("edMemBillboard").checked=!!T.showBillboard;let L=document.getElementById("edPhotoPreview");L.src=T.photo||nr(T.title||H.name,T.year||"老厂记忆")}function x(H=!1){var ue,be;let T=i.getSelectedBuilding();if(!T)return;H||f(),T.name=document.getElementById("edName").value.trim()||"未命名建筑",T.zone=document.getElementById("edZone").value.trim()||"大院",T.type=document.getElementById("edType").value,T.w=Math.max(4,parseFloat(document.getElementById("edW").value)||T.w),T.d=Math.max(3,parseFloat(document.getElementById("edD").value)||T.d),T.floors=Math.max(1,parseInt(document.getElementById("edFloors").value,10)||1),T.height=Math.max(2.5,parseFloat(document.getElementById("edHeight").value)||T.floors*3.2),T.rot=(parseFloat(document.getElementById("edRot").value)||0)*Math.PI/180,T.wallColor=document.getElementById("edWallColor").value,T.roofColor=document.getElementById("edRoofColor").value,T.signText=document.getElementById("edSignText").value.trim();let L=document.getElementById("edMemTitle").value.trim(),F=document.getElementById("edMemStory").value.trim(),X=document.getElementById("edMemYear").value.trim()||"老厂记忆",me=document.getElementById("edMemBillboard").checked,Y=T.memory?T.memory.photo:"",re=T.memory&&Array.isArray(T.memory.photos)?T.memory.photos:null;!b&&L&&L!==T.name&&L.length<=18&&(T.name=L,document.getElementById("edName").value=L),T.pinLabel&&(T.pinLabel=T.name),L||F||Y||re&&re.length||me?T.memory={year:X,title:L||T.name,story:F,photo:Y||"",photoCaption:Y?((ue=T.memory)==null?void 0:ue.photoCaption)||"老照片档案":"可在编辑模式上传老照片",photos:re||(Y?[{src:Y,caption:((be=T.memory)==null?void 0:be.photoCaption)||"老照片档案"}]:[]),showBillboard:me}:T.memory=null,H||(T.userEdited=!0,T.customLabel=L&&L.length<=16?L:T.name),i.saveLocal(),i.rebuildScene(T.id),H||i.showToast("已更新建筑与记忆信息，底部快捷标签已同步")}document.getElementById("btnApplyEdit").addEventListener("click",()=>x(!1));let v=null,P=!0,w=(H=!1)=>{if(i.getSelectedBuilding()){if(H){let L=Math.max(1,parseInt(document.getElementById("edFloors").value,10)||1),F=L===1?3.5:+(L*3.1+1).toFixed(1);document.getElementById("edHeight").value=F}P&&(f(),P=!1),clearTimeout(v),v=setTimeout(()=>{x(!0)},90)}};["edW","edD","edHeight","edRot","edWallColor","edRoofColor","edSignText","edName","edMemTitle"].forEach(H=>{let T=document.getElementById(H);T&&(T.addEventListener("focus",()=>{P=!0}),T.addEventListener("input",()=>{H==="edName"&&(b=!0),w(!1)}))});let B=document.getElementById("edFloors");B.addEventListener("focus",()=>{P=!0}),B.addEventListener("input",()=>w(!0)),document.getElementById("edType").addEventListener("change",()=>{P=!0,w(!1)}),document.getElementById("edMemBillboard").addEventListener("change",()=>{P=!0,w(!1)}),document.getElementById("btnMoveBuilding").addEventListener("click",()=>{if(!i.getSelectedBuilding())return;let H=!h;y(),p(H)}),document.getElementById("btnClonePlace").addEventListener("click",()=>{let H=i.getSelectedBuilding();if(!H)return;let T=!c;y(),T&&E(H)});function I(H){let T=i.getSelectedBuilding();if(!T)return;f();let L=i.getData(),F=L.meta.worldSize||566,X=T.type==="bungalow"?5.2:10,me=H==="east"?(T.w+6)/F:0,Y=H==="south"?(T.d+X)/F:0,re=JSON.parse(JSON.stringify(T));re.id=`b_copy_${Date.now()}_${Math.floor(Math.random()*1e3)}`,re.u=+(T.u+me).toFixed(4),re.v=+(T.v+Y).toFixed(4),re.memory=null,L.buildings.push(re),i.saveLocal(),i.rebuildScene(re.id),S(re),i.showToast(`已按相同尺寸（${re.w}×${re.d}m）${H==="south"?"往南顺延复制一排":"往东并排复制一栋"}`)}document.getElementById("btnCloneSouth").addEventListener("click",()=>I("south")),document.getElementById("btnCloneEast").addEventListener("click",()=>I("east"));let O=(H,T)=>{let L=i.getSelectedBuilding();L&&(f(),L.u=+(L.u+H).toFixed(4),L.v=+(L.v+T).toFixed(4),i.saveLocal(),i.rebuildScene(L.id))};document.getElementById("nudgeN").onclick=()=>O(0,-.003),document.getElementById("nudgeS").onclick=()=>O(0,.003),document.getElementById("nudgeW").onclick=()=>O(-.003,0),document.getElementById("nudgeE").onclick=()=>O(.003,0);function q(H){var F;let T=i.getData(),L=T.buildings.find(X=>X.id===H);L&&(f(),T.buildings=T.buildings.filter(X=>X.id!==H),((F=i.getSelectedBuilding())==null?void 0:F.id)===H&&(i.clearSelection(),S(null)),i.saveLocal(),i.rebuildScene(),i.showToast(`已拆除「${L.name}」（可点右上角撤销）`))}function U(H){let T=i.getData(),L=T.props.find(F=>F.id===H);L&&(f(),T.props=T.props.filter(F=>F.id!==H),i.saveLocal(),i.rebuildScene(),i.showToast(`已移除「${L.name||L.type}」（可点右上角撤销）`))}return document.getElementById("btnDeleteBuilding").addEventListener("click",()=>{let H=i.getSelectedBuilding();H&&q(H.id)}),window.addEventListener("keydown",H=>{if(H.key!=="Delete"||document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let T=i.getSelectedBuilding();T&&e.classList.contains("open")&&q(T.id)}),document.getElementById("edPhotoInput").addEventListener("change",async H=>{let T=H.target.files[0],L=i.getSelectedBuilding();if(!(!T||!L)){try{f();let F=await wE(T,840);L.memory?(L.memory.photo=F,L.memory.photoCaption=T.name,Array.isArray(L.memory.photos)||(L.memory.photos=[]),L.memory.photos.unshift({src:F,caption:T.name}),L.memory.showBillboard=!0):L.memory={year:document.getElementById("edMemYear").value||"老厂记忆",title:document.getElementById("edMemTitle").value||L.name,story:document.getElementById("edMemStory").value||"",photo:F,photoCaption:T.name,photos:[{src:F,caption:T.name}],showBillboard:!0},document.getElementById("edMemBillboard").checked=!0,document.getElementById("edPhotoPreview").src=F,i.saveLocal(),i.rebuildScene(L.id),i.showToast("老照片已绑定，并在街角立起实景画框！")}catch{i.showToast("照片读取失败，请重试")}H.target.value=""}}),document.getElementById("btnClearPhoto").addEventListener("click",()=>{let H=i.getSelectedBuilding();!H||!H.memory||(f(),H.memory.photo="",H.memory.photos=[],document.getElementById("edPhotoPreview").src=nr(H.memory.title||H.name,H.memory.year||"老厂记忆"),i.saveLocal(),i.rebuildScene(H.id),i.showToast("已恢复默认复古占位图"))}),document.getElementById("btnExportJson").addEventListener("click",()=>{let H=i.getData(),T=new Blob([JSON.stringify(H,null,2)],{type:"application/json"}),L=document.createElement("a");L.href=URL.createObjectURL(T),L.download=`呼和浩特机床附件厂_记忆大院_${new Date().toISOString().slice(0,10)}.json`,L.click(),URL.revokeObjectURL(L.href),i.showToast("已导出完整社区与老照片存档 JSON")}),document.getElementById("importJsonInput").addEventListener("change",H=>{let T=H.target.files[0];if(!T)return;let L=new FileReader;L.onload=F=>{try{let X=JSON.parse(F.target.result);if(!X.buildings||!Array.isArray(X.buildings))throw new Error("格式不正确");f(),i.replaceData(X),i.showToast(`已导入存档（共 ${X.buildings.length} 栋建筑）`)}catch{i.showToast("JSON 文件格式错误")}},L.readAsText(T,"utf-8"),H.target.value=""}),document.getElementById("btnResetDefault").addEventListener("click",()=>{confirm("确定恢复到默认初始数据吗？（未导出的本地修改将被清空）")&&(u.length=0,g(),i.resetDefault())}),{show(H){e.classList.toggle("open",H),H||y()},isDemolishMode:()=>d,renderSelectedBuilding:S,handleObjectDemolish(H,T){return d?H==="building"?(q(T),!0):H==="prop"?(U(T),!0):!1:!1},handleGroundClick(H,T){if(c){f();let L=i.getData(),F=JSON.parse(JSON.stringify(c));return F.id=`b_clone_${Date.now()}_${Math.floor(Math.random()*1e3)}`,F.u=+H.toFixed(4),F.v=+T.toFixed(4),F.memory=null,L.buildings.push(F),i.saveLocal(),i.rebuildScene(F.id),S(F),i.showToast(`已复制放置「${F.name}」（${F.w}×${F.d}m），可继续点击放置`),!0}if(l){f();let L=i.getData();if(l.isProp){let F={id:`p_custom_${Date.now()}`,type:l.propType,variant:l.variant||"normal",name:l.label,u:+H.toFixed(4),v:+T.toFixed(4),scale:l.scale||1};L.props.push(F),i.saveLocal(),i.rebuildScene(),i.showToast(`已在卫星图放置「${l.label}」，可继续点击摆放`)}else{let F=`b_custom_${Date.now()}`,X={id:F,name:l.label,zone:T<.47?"职工生活区":"生产厂区",type:l.buildType||l.key,u:+H.toFixed(4),v:+T.toFixed(4),w:l.w,d:l.d,floors:l.floors,height:l.height,rot:0,wallColor:l.wallColor,roofColor:l.roofColor,signText:l.signText,memory:null};L.buildings.push(X),i.saveLocal(),i.rebuildScene(F),S(X),i.showToast(`已放置「${X.name}」（${X.w}×${X.d}m），可继续点击放置或点完成`)}return!0}if(h){let L=i.getSelectedBuilding();if(L)return f(),L.u=+H.toFixed(4),L.v=+T.toFixed(4),i.saveLocal(),i.rebuildScene(L.id),y(),i.showToast(`已将「${L.name}」移动到新位置`),!0}return!1}}}var SE,mp=Li(()=>{Gl();SE=[{key:"bungalow_long",buildType:"bungalow",label:"红砖平房·长",w:42.5,d:6.5,floors:1,height:3.5,wallColor:"#c9866b",roofColor:"#9c6e58",signText:""},{key:"bungalow_mid",buildType:"bungalow",label:"红砖平房·中",w:34.5,d:6.5,floors:1,height:3.5,wallColor:"#d49a7c",roofColor:"#8d6552",signText:""},{key:"bungalow_short",buildType:"bungalow",label:"红砖平房·短",w:20,d:6.5,floors:1,height:3.5,wallColor:"#c37f64",roofColor:"#946a55",signText:""},{key:"apt_red",buildType:"apt_red",label:"红顶宿舍楼",w:46,d:14,floors:5,height:16.4,wallColor:"#ddd2c1",roofColor:"#c94c38",signText:""},{key:"apt_grey",buildType:"apt_grey",label:"灰顶板楼",w:48,d:14,floors:5,height:16,wallColor:"#cec4b5",roofColor:"#7a8f8e",signText:""},{key:"auditorium",buildType:"auditorium",label:"红砖红顶礼堂",w:34,d:20,floors:2,height:9.2,wallColor:"#a6493b",roofColor:"#c54330",signText:"职工大礼堂"},{key:"public_hall",buildType:"public_hall",label:"小卖部/公建",w:22,d:12,floors:2,height:7.4,wallColor:"#e8dfc9",roofColor:"#8d9b99",signText:"大院小卖部"},{key:"sawtooth_factory",buildType:"sawtooth_factory",label:"锯齿大厂房",w:68,d:32,floors:2,height:11.5,wallColor:"#d7d1c5",roofColor:"#7c8b8e",signText:"新建车间"},{key:"tree",label:"大白杨树",isProp:!0,propType:"tree",variant:"poplar",scale:.94},{key:"coal_pile",label:"黑煤堆",isProp:!0,propType:"coal_pile",scale:1.2}]});function Gn(i){return String(i||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function gp(i){return Gn(i).replace(/\r?\n/g,"<br>")}function xp({showToast:i}){let e=document.getElementById("btnOpenGuestbook"),t=document.getElementById("gbCountBadge"),n=document.getElementById("guestbookOverlay"),s=document.getElementById("closeGuestbookBtn"),r=document.getElementById("btnToggleAdminLogin"),o=document.getElementById("gbAdminBadgeWrap"),a=document.getElementById("btnAdminLogout"),l=document.getElementById("gbAdminLoginBar"),c=document.getElementById("gbAdminPwd"),h=document.getElementById("btnAdminLoginSubmit"),d=document.getElementById("btnAdminLoginCancel"),u=document.getElementById("gbAdminName"),f=document.getElementById("gbAdminEmailLink"),g=document.getElementById("btnMailtoAdmin"),y=document.getElementById("btnCopyAdminEmail"),m=document.getElementById("gbMailAutoStatus"),p=document.getElementById("btnTestSmtpEmail"),E=document.getElementById("gbForm"),M=document.getElementById("gbName"),_=document.getElementById("gbContact"),b=document.getElementById("gbContent"),S=document.getElementById("gbSubmitBtn"),x=document.getElementById("gbList"),v=document.getElementById("gbListCount"),P=sessionStorage.getItem(zl)||"",w=!1,D={name:"潘强",email:"qiang.pan@cadcamcae.cn"},B=null,k=[],I=null,O=!1;function q(J={}){let de={...J};return P&&(de.Authorization=`Bearer ${P}`),de}function U(){r&&(r.style.display=w?"none":"inline-flex"),o&&(o.style.display=w?"inline-flex":"none"),w&&l&&(l.style.display="none"),u&&(u.textContent=D.name||"潘强");let J=`mailto:${encodeURIComponent(D.email)}?subject=${encodeURIComponent("【呼和浩特机床附件厂3D记忆大院】老街坊留言与资料提供")}`;f&&(f.textContent=D.email,f.href=J),g&&(g.href=J),m&&(w&&B?(m.style.display="inline-flex",m.classList.toggle("enabled",!!B.enabled),B.kvBound===!1?m.textContent="待绑定 Cloudflare KV":m.textContent=B.enabled?"自动提醒已开启":B.kvBound?"自动提醒待配 RESEND_API_KEY":"自动提醒待配置发件箱"):m.style.display="none"),p&&(p.style.display=w?"inline-flex":"none")}function H(){let J=k.length;t&&(t.textContent=J>99?"99+":String(J),t.style.display=J>0?"inline-flex":"none"),v&&(v.textContent=`共 ${J} 条留言`)}function T(){if(H(),!!x){if(k.length===0){x.innerHTML='<div class="gb-empty">还没有留言，欢迎第一位老街坊留下记忆与线索！</div>';return}x.innerHTML=k.map(J=>{let de=w?`<span class="gb-contact-chip" title="仅管理员可见">📞 ${Gn(J.contact||"未填")}</span>`:"",Ie=w?`<button type="button" class="gb-del-btn" data-del-id="${Gn(J.id)}" title="管理员删除该留言">删除</button>`:"",Re="";J.adminReply?Re=`
            <div class="gb-reply-box">
              <div class="gb-reply-head">
                <span class="gb-reply-badge">🏛️ 管理员回复</span>
                <span class="gb-time">${Gn(J.repliedAt||"")}</span>
              </div>
              <div class="gb-reply-body">${gp(J.adminReply)}</div>
            </div>
          `:w||(Re='<div class="gb-wait-tip">⏳ 已收悉，等待管理员核实回复（游客之间不可互相回复）</div>');let Se="";return w&&(I===J.id?Se=`
              <div class="gb-admin-reply-form">
                <textarea class="gb-reply-textarea" data-reply-input="${Gn(J.id)}" rows="2" maxlength="800" placeholder="输入管理员官方回答…">${Gn(J.adminReply||"")}</textarea>
                <div class="gb-admin-reply-btns">
                  <button type="button" class="gb-reply-save-btn" data-reply-save="${Gn(J.id)}">✅ 发布官方回复</button>
                  <button type="button" class="gb-reply-cancel-btn" data-reply-cancel="1">取消</button>
                </div>
              </div>
            `:Se=`
              <div class="gb-admin-actions">
                <button type="button" class="gb-open-reply-btn" data-open-reply="${Gn(J.id)}">
                  ${J.adminReply?"✏️ 修改管理员回复":"✍️ 管理员回复"}
                </button>
              </div>
            `),`
          <article class="gb-item" data-id="${Gn(J.id)}">
            <div class="gb-item-head">
              <div class="gb-author-row">
                <span class="gb-author-avatar">${Gn((J.name||"客").slice(0,1))}</span>
                <strong class="gb-author-name">${Gn(J.name)}</strong>
                ${de}
              </div>
              <div class="gb-item-meta">
                <span class="gb-time">${Gn(J.createdAt||"")}</span>
                ${Ie}
              </div>
            </div>
            <div class="gb-item-content">${gp(J.content)}</div>
            ${Re}
            ${Se}
          </article>
        `}).join("")}}async function L(J=!1){try{let de=await fetch("/api/guestbook",{headers:q()}),Ie=await de.json();if(!de.ok||!Ie.ok)throw new Error(Ie.error||"加载失败");w=!!Ie.isAdmin,Ie.adminContact&&Ie.adminContact.email&&(D=Ie.adminContact),B=Ie.mailStatus||null,!w&&P&&(P="",sessionStorage.removeItem(zl)),k=Array.isArray(Ie.messages)?Ie.messages:[],U(),T()}catch(de){!J&&i&&i(`留言板加载失败：${de.message}`)}}async function F(J){if(J.preventDefault(),O)return;let de=M.value.trim(),Ie=_.value.trim(),Re=b.value.trim();if(!de){i("请先填写您的姓名或称呼"),M.focus();return}if(Ie.length<3){i("请填写有效的联系方式（手机号/微信号等，仅管理员可见）"),_.focus();return}if(Re.length<2){i("请至少输入 2 个字的留言内容"),b.focus();return}O=!0,S.disabled=!0,S.textContent="提交中…";try{let Se=await fetch("/api/guestbook",{method:"POST",headers:q({"Content-Type":"application/json"}),body:JSON.stringify({name:de,contact:Ie,content:Re})}),xe=await Se.json();if(!Se.ok||!xe.ok)throw new Error(xe.error||"提交失败");k.unshift(xe.message),M.value="",_.value="",b.value="",T(),i(xe.emailQueued?`留言提交成功！已自动邮件通知管理员 ${D.name}`:"留言提交成功！管理员核实后将为您回复（也可点上方直接发邮件）")}catch(Se){i(`提交失败：${Se.message}`)}finally{O=!1,S.disabled=!1,S.textContent="📮 提交留言"}}async function X(){let J=c.value.trim();if(!J){i("请输入管理员口令"),c.focus();return}h.disabled=!0;try{let de=await fetch("/api/guestbook/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:J})}),Ie=await de.json();if(!de.ok||!Ie.ok)throw new Error(Ie.error||"口令错误");P=Ie.token,sessionStorage.setItem(zl,P),c.value="",await L(!0),i("管理员登录成功！现可查看联系方式并回复留言")}catch(de){i(de.message||"管理员验证失败"),c.select()}finally{h.disabled=!1}}async function me(){try{await fetch("/api/guestbook/admin/logout",{method:"POST",headers:q()})}catch{}P="",w=!1,I=null,sessionStorage.removeItem(zl),await L(!0),i("已退出管理员模式")}async function Y(J,de){let Ie=String(de||"").trim();if(!Ie){i("请先输入管理员回复内容");return}try{let Re=await fetch(`/api/guestbook/${encodeURIComponent(J)}/reply`,{method:"POST",headers:q({"Content-Type":"application/json"}),body:JSON.stringify({reply:Ie})}),Se=await Re.json();if(!Re.ok||!Se.ok)throw new Error(Se.error||"回复失败");let xe=k.findIndex(ne=>ne.id===J);xe>=0&&(k[xe]=Se.message),I=null,T(),i("管理员回复已发布")}catch(Re){i(`回复失败：${Re.message}`)}}async function re(J){if(window.confirm("确认删除这条留言吗？删除后无法恢复。"))try{let de=await fetch(`/api/guestbook/${encodeURIComponent(J)}`,{method:"DELETE",headers:q()}),Ie=await de.json();if(!de.ok||!Ie.ok)throw new Error(Ie.error||"删除失败");k=k.filter(Re=>Re.id!==J),I===J&&(I=null),T(),i("已删除该条留言")}catch(de){i(`删除失败：${de.message}`)}}function ue(){n&&(n.classList.add("open"),L(!1))}function be(){n&&(n.classList.remove("open"),I=null,l&&(l.style.display="none"))}return e&&(e.onclick=ue),s&&(s.onclick=be),n&&n.addEventListener("click",J=>{J.target===n&&be()}),window.addEventListener("keydown",J=>{J.key==="Escape"&&n&&n.classList.contains("open")&&be()}),E&&E.addEventListener("submit",F),r&&l&&(r.onclick=()=>{let J=l.style.display==="flex";l.style.display=J?"none":"flex",!J&&c&&c.focus()}),d&&l&&(d.onclick=()=>{l.style.display="none"}),h&&(h.onclick=X),c&&c.addEventListener("keydown",J=>{J.key==="Enter"&&(J.preventDefault(),X())}),a&&(a.onclick=me),y&&(y.onclick=async()=>{let J=D.email||"qiang.pan@cadcamcae.cn";try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(J);else{let de=document.createElement("input");de.value=J,document.body.appendChild(de),de.select(),document.execCommand("copy"),document.body.removeChild(de)}i(`已复制管理员邮箱：${J}`)}catch{i(`管理员邮箱：${J}`)}}),p&&(p.onclick=async()=>{p.disabled=!0,p.textContent="发送中…";try{let J=await fetch("/api/guestbook/admin/test-email",{method:"POST",headers:q()}),de=await J.json();J.ok&&de.ok?i(`✅ 测试邮件已成功发往 ${de.to}！`):i(de.error||"请先配置 smtp.local.json 发件箱授权码")}catch(J){i(`测试发信失败：${J.message}`)}finally{p.disabled=!1,p.textContent="📨 测试发信"}}),x&&x.addEventListener("click",J=>{let de=J.target.closest("[data-open-reply]");if(de&&w){I=de.getAttribute("data-open-reply"),T();let xe=x.querySelector(`[data-reply-input="${CSS.escape(I)}"]`);xe&&xe.focus();return}if(J.target.closest("[data-reply-cancel]")){I=null,T();return}let Re=J.target.closest("[data-reply-save]");if(Re&&w){let xe=Re.getAttribute("data-reply-save"),ne=x.querySelector(`[data-reply-input="${CSS.escape(xe)}"]`);Y(xe,ne?ne.value:"");return}let Se=J.target.closest("[data-del-id]");if(Se&&w){let xe=Se.getAttribute("data-del-id");re(xe)}}),L(!0),{open:ue,close:be,reload:()=>L(!0)}}var zl,yp=Li(()=>{zl="hhht_guestbook_admin_token"});function _p(i){if(!i||i==="R")return 0;let e=String(i).match(/^([A-G][#b]?)(-?\d)$/);if(!e)return 0;let t=TE[e[1]],s=(parseInt(e[2],10)+1)*12+t;return 440*Math.pow(2,(s-69)/12)}function RE(i,e=2.1,t=2.6){let n=i.sampleRate,s=Math.floor(n*e),r=i.createBuffer(2,s,n);for(let o=0;o<2;o++){let a=r.getChannelData(o),l=0;for(let c=0;c<s;c++){let h=Math.pow(1-c/s,t),d=Math.random()*2-1;l=l*.72+d*.28,a[c]=l*h*.65}}return r}function AE(i,e=6){let t=i.sampleRate,n=Math.floor(t*e),s=i.createBuffer(2,n,t);for(let r=0;r<2;r++){let o=s.getChannelData(r),a=0,l=0,c=0,h=0,d=0,u=0,f=0;for(let y=0;y<n;y++){let m=Math.random()*2-1;a=.99886*a+m*.0555179,l=.99332*l+m*.0750759,c=.969*c+m*.153852,h=.8665*h+m*.3104856,d=.55*d+m*.5329522,u=-.7616*u-m*.016898,o[y]=(a+l+c+h+d+u+f+m*.5362)*.06,f=m*.115926}let g=Math.floor(t*.15);for(let y=0;y<g;y++){let m=y/g;o[y]=o[y]*m+o[n-g+y]*(1-m)}}return s}function Ep({showToast:i}){let e=null,t=null,n=null,s=null,r=null,o=null,a=!1,l=[],c=null,h=null,d=null,u=null,f=null,g=!1,y=0,m=!0,p=!0,E=.58,M=.52,_="summer",b=null,S=0,x=0,v=0,P=0,w=document.getElementById("btnAudioToggle"),D=document.getElementById("audioFabLabel"),B=document.getElementById("audioPanel"),k=document.getElementById("closeAudioPanelBtn"),I=document.getElementById("btnAudioPlayPause"),O=document.getElementById("btnAudioPrev"),q=document.getElementById("btnAudioNext"),U=document.getElementById("audioTrackTitle"),H=document.getElementById("audioTrackSub"),T=document.getElementById("chkAudioMusic"),L=document.getElementById("chkAudioLeaves"),F=document.getElementById("rngAudioMusic"),X=document.getElementById("rngAudioLeaves");function me(){if(e)return e;let K=window.AudioContext||window.webkitAudioContext;if(!K)return i&&i("当前浏览器不支持 Web Audio 音效"),null;e=new K,t=e.createGain(),t.gain.value=.9,t.connect(e.destination),r=e.createConvolver(),r.buffer=RE(e,2.2,2.5);let $=e.createGain();return $.gain.value=.34,r.connect($),$.connect(t),n=e.createGain(),n.gain.value=m?E:0,n.connect(t),n.connect(r),s=e.createGain(),s.gain.value=p?M:0,s.connect(t),o=AE(e,7),e}function Y(K,$,ge){if(!e||!K||ge<=.04)return;let oe=$,Ne=oe+ge,Ae=e.createGain(),Ye=Math.min(.11,ge*.24),Ve=Math.min(.18,ge*.28),Xe=.24;Ae.gain.setValueAtTime(1e-4,oe),Ae.gain.linearRampToValueAtTime(Xe,oe+Ye),Ae.gain.setValueAtTime(Xe*.88,Math.max(oe+Ye+.01,Ne-Ve)),Ae.gain.exponentialRampToValueAtTime(1e-4,Ne+.04);let W=e.createBiquadFilter();W.type="bandpass",W.frequency.setValueAtTime(Math.min(1850,Math.max(760,K*1.95)),oe),W.Q.value=1.35;let st=e.createBiquadFilter();st.type="lowpass",st.frequency.setValueAtTime(2200,oe),st.Q.value=.7,st.connect(Ae),W.connect(Ae),Ae.connect(n);let ze=e.createOscillator(),it=e.createOscillator(),ye=e.createOscillator();ze.type="sawtooth",it.type="sawtooth",ye.type="triangle",ze.frequency.setValueAtTime(K*.994,oe),ze.frequency.exponentialRampToValueAtTime(K,oe+.055),it.frequency.setValueAtTime(K*.994,oe),it.frequency.exponentialRampToValueAtTime(K,oe+.055),it.detune.setValueAtTime(7.8,oe),ye.frequency.setValueAtTime(K,oe);let Et=e.createGain();Et.gain.value=.34;let We=e.createGain();We.gain.value=.34;let Qe=e.createGain();if(Qe.gain.value=.56,ze.connect(Et),Et.connect(W),Et.connect(st),it.connect(We),We.connect(W),We.connect(st),ye.connect(Qe),Qe.connect(st),ge>.55){let N=e.createOscillator(),R=e.createGain();N.frequency.value=5.1,R.gain.setValueAtTime(0,oe),R.gain.linearRampToValueAtTime(3.2,oe+.32),N.connect(R),R.connect(ze.detune),R.connect(it.detune),N.start(oe),N.stop(Ne+.06)}if(o){let N=e.createBufferSource();N.buffer=o;let R=e.createBiquadFilter();R.type="bandpass",R.frequency.value=1450,R.Q.value=2;let j=e.createGain();j.gain.setValueAtTime(1e-4,oe),j.gain.linearRampToValueAtTime(.032,oe+.04),j.gain.exponentialRampToValueAtTime(1e-4,Math.min(Ne,oe+.18)),N.connect(R),R.connect(j),j.connect(n),N.start(oe,Math.random()*4,Math.min(.22,ge))}ze.start(oe),it.start(oe),ye.start(oe),ze.stop(Ne+.06),it.stop(Ne+.06),ye.stop(Ne+.06)}function re(K,$,ge){if(!e||!K||!K.length)return;let oe=Math.min(.45,ge/Math.max(3,K.length+1));(K.length>=3?[K[0],K[1],K[2],K[1]]:K).forEach((Ae,Ye)=>{let Ve=_p(Ae);if(!Ve)return;let Xe=$+Ye*oe;if(Xe>=$+ge)return;let W=Math.min(ge-Ye*oe+.4,1.8),st=e.createOscillator();st.type="triangle",st.frequency.setValueAtTime(Ve,Xe);let ze=e.createBiquadFilter();ze.type="lowpass",ze.frequency.setValueAtTime(980,Xe),ze.frequency.exponentialRampToValueAtTime(340,Xe+W);let it=e.createGain();it.gain.setValueAtTime(1e-4,Xe),it.gain.linearRampToValueAtTime(Ye===0?.085:.058,Xe+.025),it.gain.exponentialRampToValueAtTime(1e-4,Xe+W),st.connect(ze),ze.connect(it),it.connect(n),st.start(Xe),st.stop(Xe+W+.05)})}function ue(){if(!e||a)return;a=!0,l=[],h=e.createGain(),h.gain.value=.42,f=e.createStereoPanner?e.createStereoPanner():null,f?(h.connect(f),f.connect(s)):h.connect(s);let K=e.createBufferSource();K.buffer=o,K.loop=!0,d=e.createBiquadFilter(),d.type="bandpass",d.frequency.value=2850,d.Q.value=1.15;let $=e.createGain();$.gain.value=.72,K.connect(d),d.connect($),$.connect(h);let ge=e.createBufferSource();ge.buffer=o,ge.loop=!0,u=e.createBiquadFilter(),u.type="bandpass",u.frequency.value=820,u.Q.value=.85;let oe=e.createGain();oe.gain.value=.46,ge.connect(u),u.connect(oe),oe.connect(h);let Ne=e.createBufferSource();Ne.buffer=o,Ne.loop=!0;let Ae=e.createBiquadFilter();Ae.type="highpass",Ae.frequency.value=4400;let Ye=e.createGain();Ye.gain.value=.16,Ne.connect(Ae),Ae.connect(Ye),Ye.connect(h),K.start(0,.2),ge.start(0,2.4),Ne.start(0,4.1),l.push(K,ge,Ne);let Ve=()=>{if(!a||!e)return;let Xe=e.currentTime,W=.5+.24*Math.sin(Xe*.41)+.16*Math.sin(Xe*.19+1.4)+.1*Math.sin(Xe*.93+.7),st=Math.max(.16,Math.min(1,W)),ze=2650,it=760,ye=1;_==="autumn"?(ze=3100,it=880,ye=1.12):_==="winter"?(ze=1650,it=520,ye=.78):_==="dusk"&&(ze=2350,it=680,ye=.94),h&&h.gain.setTargetAtTime(st*.65*ye,Xe,.18),d&&d.frequency.setTargetAtTime(ze+st*950,Xe,.2),u&&u.frequency.setTargetAtTime(it+st*320,Xe,.25),f&&f.pan.setTargetAtTime(Math.sin(Xe*.23)*.42,Xe,.3),c=requestAnimationFrame(Ve)};c=requestAnimationFrame(Ve)}function be(){a=!1,c&&(cancelAnimationFrame(c),c=null),l.forEach(K=>{try{K.stop()}catch{}}),l=[]}function J(){if(!g||!e)return;let K=Xi[y],$=60/K.bpm,ge=e.currentTime+.28;for(;x<ge;){let[oe,Ne]=K.melody[S],Ae=Ne*$;if(m&&oe&&oe!=="R"&&Y(_p(oe),x,Ae*.94),x+=Ae,S++,S>=K.melody.length){y=(y+1)%Xi.length,S=0,v=0,x+=1.6,P=x,ne();break}}for(;P<ge;){let oe=Xi[y].chords;if(!oe||!oe.length)break;let[Ne,Ae]=oe[v%oe.length],Ye=Ae*$;m&&re(Ne,P,Ye),P+=Ye,v++}}function de(){if(!e)return;let K=e.currentTime;n&&n.gain.setTargetAtTime(m?E:1e-4,K,.08),s&&s.gain.setTargetAtTime(p?M:1e-4,K,.12)}function Ie(){let K=me();if(!K)return;K.state==="suspended"&&K.resume(),g=!0,de(),ue(),S=0,v=0;let $=K.currentTime+.08;x=$,P=$,clearInterval(b),b=setInterval(J,90),J(),ne()}function Re(){g=!1,clearInterval(b),b=null,be(),e&&e.state==="running"&&(t.gain.setTargetAtTime(1e-4,e.currentTime,.05),setTimeout(()=>{!g&&e&&e.state==="running"&&(e.suspend(),t.gain.setValueAtTime(.9,e.currentTime))},140)),ne()}function Se(K){if(y=(y+K+Xi.length)%Xi.length,S=0,v=0,g&&e){let $=e.currentTime+.06;x=$,P=$}else Ie();ne(),i&&i(`正在演奏：${Xi[y].title}`)}function xe(K){_=K||"summer"}function ne(){let K=Xi[y];w&&w.classList.toggle("playing",g),D&&(D.textContent=g?`演奏中 · ${K.title.split(" · ")[0]}`:"怀旧口琴"),I&&(I.textContent=g?"⏸ 暂停":"▶ 播放"),U&&(U.textContent=K.title),H&&(H.textContent=K.subtitle),T&&(T.checked=m),L&&(L.checked=p)}return w&&B&&(w.onclick=K=>{K.stopPropagation();let $=!B.classList.contains("open");B.classList.toggle("open",$),!g&&$&&(Ie(),i&&i("🎵 已开启《往事只能回味》复音口琴与白杨树叶沙沙声"))}),k&&B&&(k.onclick=()=>B.classList.remove("open")),document.addEventListener("click",K=>{!B||!B.classList.contains("open")||B.contains(K.target)||w&&w.contains(K.target)||B.classList.remove("open")}),I&&(I.onclick=()=>{g?(Re(),i&&i("已暂停怀旧口琴与风声")):(Ie(),i&&i(`🎵 正在演奏：${Xi[y].title}`))}),O&&(O.onclick=()=>Se(-1)),q&&(q.onclick=()=>Se(1)),T&&(T.onchange=K=>{m=K.target.checked,de()}),L&&(L.onchange=K=>{p=K.target.checked,de()}),F&&(F.value=String(Math.round(E*100)),F.oninput=K=>{E=Number(K.target.value)/100,E>.01&&!m&&(m=!0,T&&(T.checked=!0)),de()}),X&&(X.value=String(Math.round(M*100)),X.oninput=K=>{M=Number(K.target.value)/100,M>.01&&!p&&(p=!0,L&&(L.checked=!0)),de()}),ne(),{startPlayback:Ie,stopPlayback:Re,setSeason:xe,isPlaying:()=>g}}var TE,Xi,Mp=Li(()=>{TE={C:0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11};Xi=[{id:"wangshi",title:"往事只能回味 · 怀旧口琴",subtitle:"复音口琴慢板 · 致敬老厂岁月",bpm:92,melody:[["E5",1],["G5",1],["A5",1.5],["G5",.5],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["D5",1.5],["E5",.5],["D5",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1.5],["E5",.5],["D5",2],["A4",.5],["C5",1],["D5",.5],["E5",1],["D5",1],["G4",3],["R",1],["G4",.5],["C5",1],["C5",.5],["D5",1],["E5",1],["G5",1],["E5",1],["D5",2],["E5",.5],["D5",1],["C5",.5],["A4",1],["C5",.5],["D5",.5],["C5",3],["R",1],["G5",.5],["G5",1],["G5",.5],["A5",1],["G5",.5],["E5",.5],["D5",1],["E5",2.5],["R",.5],["E5",.5],["E5",1],["E5",.5],["G5",1],["E5",.5],["D5",.5],["C5",1],["D5",2.5],["R",.5],["G4",.5],["C5",.5],["C5",.5],["D5",.5],["E5",1],["G5",1],["E5",1],["D5",.5],["C5",.5],["A4",1],["G4",1],["A4",.5],["C5",.5],["D5",1],["E5",1],["D5",.5],["C5",.5],["A4",.5],["C5",.5],["C5",2.5],["R",.5],["E5",1.5],["D5",.5],["C5",2],["R",2]],chords:[[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["E2","B2","G3"],4],[["A2","E3","C4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],2],[["G2","D3","B3"],2],[["F2","C3","A3"],2],[["G2","D3","B3"],2],[["C3","G3","E4"],4],[["C3","G3","E4"],4],[["C3","G3","C4"],2]]},{id:"songbie",title:"送别 · 夕阳白杨口琴",subtitle:"长亭外古道边 · 校园黄昏回忆",bpm:72,melody:[["G4",1],["E4",.5],["G4",.5],["C5",2],["A4",1],["C5",1],["G4",2],["G4",1],["C4",.5],["D4",.5],["E4",1],["D4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5],["A4",1],["C5",1],["C5",2],["B4",1],["A4",.5],["B4",.5],["C5",2],["A4",.5],["B4",.5],["C5",.5],["A4",.5],["A4",.5],["G4",.5],["E4",.5],["C4",.5],["D4",3.5],["R",.5],["G4",1],["E4",.5],["G4",.5],["C5",1.5],["B4",.5],["A4",1],["C5",1],["G4",2],["G4",1],["D4",.5],["E4",.5],["F4",1.5],["B3",.5],["C4",3.5],["R",.5]],chords:[[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["C3","G3","E4"],4],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],4],[["G2","D3","B3"],2],[["C3","G3","E4"],2],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","B3"],4],[["C3","G3","E4"],4],[["F2","C3","A3"],2],[["C3","G3","E4"],2],[["G2","D3","F3"],4],[["C3","G3","E4"],4]]},{id:"moscow",title:"莫斯科郊外的晚上 · 老厂夏夜",subtitle:"国营老厂经典口琴小调",bpm:76,melody:[["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",2],["A4",3],["R",1],["C5",1],["E5",1],["G5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",3.5],["R",.5],["F5",1],["G5",1],["A5",2],["G5",1],["F5",1],["E5",1],["C5",1],["D5",1],["E5",1],["F5",2],["E5",1],["D5",1],["C5",2],["A4",1],["C5",1],["E5",1],["C5",1],["D5",2],["C5",1],["B4",1],["E5",2],["D5",1],["B4",1],["A4",3.5],["R",.5]],chords:[[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4],[["C3","G3","E4"],4],[["D2","A2","F3"],4],[["E2","B2","G#3"],4],[["D2","A2","F3"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],4],[["C3","G3","E4"],4],[["A2","E3","C4"],4],[["D2","A2","F3"],2],[["E2","B2","G#3"],2],[["E2","B2","G#3"],4],[["A2","E3","C4"],4]]}]});var lM=Jp(()=>{yo();Gf();fp();Gl();mp();yp();Mp();var du="hhht_machine_tool_2004_v28",CE=document.getElementById("canvasWrap"),Fn=new Ar;Fn.background=new et(15722712);Fn.fog=new Rr(15722712,72e-5);var It=new yn(42,window.innerWidth/window.innerHeight,.5,2200);It.position.set(295,290,325);var fu=/MicroMessenger|Mobile|Android|iPhone|iPad/i.test(navigator.userAgent||""),Wt;try{Wt=new go({antialias:!fu,powerPreference:"high-performance"})}catch{Wt=new go({antialias:!1})}Wt.setSize(window.innerWidth,window.innerHeight);Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,fu?1.5:2));Wt.shadowMap.enabled=!0;Wt.shadowMap.type=qa;Wt.toneMapping=so;Wt.toneMappingExposure=1.06;CE.appendChild(Wt.domElement);var Nt=new kl(It,Wt.domElement);Nt.enableDamping=!0;Nt.dampingFactor=.07;Nt.maxPolarAngle=Math.PI/2-.04;Nt.minDistance=16;Nt.maxDistance=880;Nt.screenSpacePanning=!1;Nt.zoomToCursor=!0;Nt.mouseButtons={LEFT:Yn.PAN,MIDDLE:Yn.ROTATE,RIGHT:null};Nt.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN};Nt.rotateSpeed=.78;Nt.panSpeed=.95;Nt.target.set(0,0,10);var Wl=new $r(16775659,10195070,.92);Fn.add(Wl);var Rn=new jr(16773590,1.45);Rn.position.set(220,310,190);Rn.castShadow=!0;var vp=fu?1024:2048;Rn.shadow.mapSize.set(vp,vp);Rn.shadow.camera.near=40;Rn.shadow.camera.far=1100;var ec=360;Rn.shadow.camera.left=-ec;Rn.shadow.camera.right=ec;Rn.shadow.camera.top=ec;Rn.shadow.camera.bottom=-ec;Rn.shadow.bias=-45e-5;Fn.add(Rn);var Xl=null,ut=null,Ut="orbit",pu="summer",$i=.52,Ci=!1,li=null,Lp=!0,Qh=!0,Zl=null,vo=null,Xt=new Fe,qi=new Fe,ct=new Fe,eu=new Fe;Fn.add(Xt,qi,ct,eu);var Ai=null,tu=null,Zi=null,jt={litMaterials:[],foliageMaterials:[],snowMeshes:[],billboards:[],flags:[],smokeEmitters:[],lampCones:[]},ql=new Map,Vl=[],Mo=[],gt={players:[],ball:null,ballPos:new G,ballTarget:new G,ballStart:new G,passT:0,passDur:1.2,pauseTimer:0,bounds:null},nu=[],lr=[],iu=[],su=[],rr={jumpRope:null,rubberBand:null,hideSeek:null},ds={fireworks:null,marbles:null,chickenFights:[]},jn={barsPlayers:[],ringsPlayer:null,spectators:[]},Un={grannies:[],iceBuyerKid:null,coalTrikes:[],pedestrians:[]},ru=[],Ee={mesh:null,pinEl:null,pos:new G,yaw:0,stops:[],queue:[],currentNodeId:"ew_7",targetStop:null,nextPreviewStop:null,path:[],pathIdx:0,mode:"walk",dwellTimer:0,follow:!1,speed:7.4},fe={mesh:null,pos:new G(-88,0,195),yaw:0,pitch:-.18,camDist:20,targetCamDist:20,fpFov:46,targetFpFov:46,targetPoint:null,keys:{w:!1,s:!1,a:!1,d:!1},firstPerson:!1,dragging:!1,lastX:0,lastY:0},Qt=null;function ou(i){for(;Xt.children.length;)Xt.remove(Xt.children[0]);let e=i.meta.worldSize||600,t=new Pt(e*4,e*4),n=new z({color:15196105}),s=new A(t,n);s.rotation.x=-Math.PI/2,s.position.y=-.35,s.receiveShadow=!0,Xt.add(s),tu=s;let r=new A(new ee(e+12,8,e+12),new z({color:13286560}));r.position.y=-4.25,r.receiveShadow=!0,Xt.add(r);let o=new A(new Pt(e,e),new z({color:14537400}));o.rotation.x=-Math.PI/2,o.position.y=-.08,o.receiveShadow=!0,o.userData={kind:"ground"},Xt.add(o);let l=new Yr().load(i.meta.satelliteImage||"./assets/satellite_2004.jpg");l.colorSpace=pt,l.anisotropy=8,Ai=new A(new Pt(e,e),new z({map:l,transparent:!0,opacity:$i,depthWrite:!1})),Ai.rotation.x=-Math.PI/2,Ai.position.y=.04,Ai.receiveShadow=!0,Ai.userData={kind:"ground"},Xt.add(Ai);let c=new z({color:12367528,transparent:!0,opacity:.72}),h=new z({color:13354164,transparent:!0,opacity:.66});(i.roads||[]).forEach(b=>{let S=Ge(b.u1,b.v1,e),x=Ge(b.u2,b.v2,e),v=x.x-S.x,P=x.z-S.z,w=Math.hypot(v,P),D=new A(new Pt(b.width||10,w),b.style==="avenue"?c:h);D.rotation.x=-Math.PI/2,D.rotation.z=-Math.atan2(v,P),D.position.set((S.x+x.x)/2,.09,(S.z+x.z)/2),D.receiveShadow=!0,Xt.add(D)});let d=Zf(),u=$f(),f=Jf();(i.zones||[]).forEach(b=>{let S=((b.u1+b.u2)/2-.5)*e,x=((b.v1+b.v2)/2-.5)*e,v=Math.abs(b.u2-b.u1)*e,P=Math.abs(b.v2-b.v1)*e;if(b.type==="playground"){let w=new A(new Pt(v,P),new z({map:d,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(S,.14,x),w.receiveShadow=!0,Xt.add(w)}else if(b.type==="basketball_courts"){let w=new A(new Pt(v,P),new z({map:u,transparent:!0,opacity:.94}));w.rotation.x=-Math.PI/2,w.position.set(S,.15,x),w.receiveShadow=!0,Xt.add(w)}else if(b.type==="coal_yard"){let w=new A(new Pt(v,P),new z({map:f,transparent:!0,opacity:.92}));w.rotation.x=-Math.PI/2,w.position.set(S,.14,x),w.receiveShadow=!0,Xt.add(w)}else if(b.type==="plaza"){let w=new A(new Pt(v,P),new z({color:14274487,transparent:!0,opacity:.8}));w.rotation.x=-Math.PI/2,w.position.set(S,.12,x),w.receiveShadow=!0,Xt.add(w)}else if(b.type==="triangle_garden"){let w=new mn;w.moveTo(-v/2,-P/2),w.lineTo(v/2,-P/2),w.lineTo(v/2,P/2),w.closePath();let D=new Nn(w,{depth:.5,bevelEnabled:!1});D.rotateX(Math.PI/2);let B=new z({color:6786902});jt.foliageMaterials.push(B);let k=new A(D,B);k.position.set(S,.55,x),k.receiveShadow=!0,Xt.add(k)}});let g=Wf(),y=new z({color:9585461}),m=new z({color:8614760}),p=3,E=(b,S,x,v)=>{let P=Ge(b,S,e),w=Ge(x,v,e),D=w.x-P.x,B=w.z-P.z,k=Math.hypot(D,B);if(k<1)return;let I=g.clone();I.needsUpdate=!0,I.repeat.set(Math.max(1,Math.round(k/8)),1);let O=new z({map:I}),q=new A(new ee(.65,p,k),[O,O,m,y,y,y]);q.position.set((P.x+w.x)/2,p/2,(P.z+w.z)/2),q.rotation.y=Math.atan2(D,B),q.castShadow=!0,q.receiveShadow=!0,Xt.add(q);let U=Math.max(2,Math.floor(k/12)+1),H=new ee(.95,p+.18,.95);for(let T=0;T<U;T++){let L=T/(U-1),F=new A(H,y);F.position.set(P.x+D*L,(p+.18)/2,P.z+B*L),F.castShadow=!0,Xt.add(F)}};E(.082,.025,.082,.31),E(.082,.334,.082,.962),E(.965,.025,.965,.31),E(.965,.334,.965,.962),E(.082,.025,.965,.025),E(.082,.962,.326,.962),E(.382,.962,.965,.962),E(.082,.468,.424,.468),E(.448,.468,.642,.468),E(.678,.468,.965,.468),E(.7755,.34,.78,.34);let M=(b,S,x,v,P=2.2)=>{let w=Ge(b,S,e),D=Ge(x,v,e),B=D.x-w.x,k=D.z-w.z,I=Math.hypot(B,k);if(I<.8)return;let O=g.clone();O.needsUpdate=!0,O.repeat.set(Math.max(1,Math.round(I/7)),1);let q=new z({map:O}),U=new A(new ee(.45,P,I),[q,q,m,y,y,y]);U.position.set((w.x+D.x)/2,P/2,(w.z+D.z)/2),U.rotation.y=Math.atan2(B,k),U.castShadow=!0,U.receiveShadow=!0,Xt.add(U);let H=Math.max(2,Math.floor(I/10)+1),T=new ee(.68,P+.14,.68);for(let L=0;L<H;L++){let F=L/(H-1),X=new A(T,y);X.position.set(w.x+B*F,(P+.14)/2,w.z+k*F),X.castShadow=!0,Xt.add(X)}};M(.546,.352,.546,.376),M(.68,.352,.68,.376),M(.546,.388,.546,.425),M(.68,.388,.68,.425),M(.606,.425,.622,.425),M(.7,.3543,.7,.3652,2.8),M(.7,.379,.7,.3898,2.8),M(.7,.4036,.7,.468,2.8),((b,S,x,v)=>{let P=Ge(b,S,e),w=Ge(x,v,e),D=w.x-P.x,B=w.z-P.z,k=Math.hypot(D,B);if(k<1)return;let I=new Fe;I.position.set(P.x,0,P.z),I.rotation.y=Math.atan2(D,B);let O=new z({color:12367272}),q=new z({color:10260096}),U=new z({color:12108490}),H=new A(new ee(.42,.55,k),O);H.position.set(0,.275,k/2),H.castShadow=!0,H.receiveShadow=!0,I.add(H),[.72,1.92,2.28].forEach(ue=>{let be=new A(new ee(.09,.08,k),U);be.position.set(0,ue,k/2),be.castShadow=!0,I.add(be)});let T=Math.max(2,Math.round(k/5)),L=new ee(.56,2.55,.56),F=new ee(.68,.14,.68);for(let ue=0;ue<=T;ue++){let be=k*ue/T,J=new A(L,q);J.position.set(0,1.275,be),J.castShadow=!0;let de=new A(F,O);de.position.set(0,2.6,be),I.add(J,de)}let X=.42,me=new pe(.028,.028,1.9,5),Y=new fn(.048,.16,4),re=new bn(.14,.024,5,10);for(let ue=.35;ue<k-.3;ue+=X){let be=ue%(k/T);if(be<.34||be>k/T-.34)continue;let J=new A(me,U);J.position.set(0,1.5,ue),J.castShadow=!0;let de=new A(Y,U);if(de.position.set(0,2.5,ue),I.add(J,de),Math.round(ue/X)%2===0){let Ie=new A(re,U);Ie.rotation.y=Math.PI/2,Ie.position.set(0,2.1,ue),I.add(Ie)}}Xt.add(I)})(.866,.339,.965,.339)}function Yl(i=null){for(;qi.children.length;)qi.remove(qi.children[0]);ql.clear(),jt.litMaterials.length=0,jt.foliageMaterials.length=0,jt.snowMeshes.length=0,jt.billboards.length=0,jt.flags.length=0,jt.smokeEmitters.length=0,jt.lampCones.length=0;let e=ut.meta.worldSize||600;(ut.buildings||[]).forEach(t=>{let n=tp(t,e,jt);qi.add(n),ql.set(t.id,n)}),(ut.props||[]).forEach(t=>{let n=np(t,e,jt);qi.add(n)}),jt.billboards.forEach(t=>{t.visible=Qh}),Bp(pu,!0),i&&ql.has(i)?hr(i):Qn(),eM(),jl(),JE(),oM()}function PE(){for(;ct.children.length;)ct.remove(ct.children[0]);Mo.length=0;let i=ut.meta.worldSize||600,e=[{u1:.354,v1:.5,u2:.354,v2:.95},{u1:.12,v1:.322,u2:.96,v2:.322},{u1:.66,v1:.48,u2:.66,v2:.94},{u1:.14,v1:.746,u2:.88,v2:.746}];for(let r=0;r<12;r++){let o=e[r%e.length],a=Ge(o.u1,o.v1,i),l=Ge(o.u2,o.v2,i),c=_o(!0);ct.add(c),Mo.push({mesh:c,points:[a,l],t:Math.random(),dir:Math.random()>.5?1:-1,speed:.015+Math.random()*.014,laneOffset:(Math.random()-.5)*3.8})}let t=[[Ge(.44,.1,i),Ge(.438,.322,i),Ge(.436,.468,i),Ge(.434,.486,i),Ge(.362,.486,i),Ge(.355,.54,i),Ge(.355,.84,i)],[Ge(.69,.322,i),Ge(.44,.322,i),Ge(.436,.468,i),Ge(.442,.505,i),Ge(.442,.562,i),Ge(.655,.562,i)],[Ge(.18,.322,i),Ge(.436,.322,i),Ge(.436,.468,i),Ge(.432,.486,i),Ge(.358,.486,i),Ge(.354,.562,i),Ge(.18,.562,i)]];for(let r=0;r<14;r++){let o=t[r%t.length],a=_o(!0);ct.add(a);let l=[],c=0;for(let d=0;d<o.length-1;d++){let u=Math.hypot(o[d+1].x-o[d].x,o[d+1].z-o[d].z);l.push(u),c+=u}let h=r%2===0?1:-1;Mo.push({mesh:a,points:o,segLens:l,totalLen:c,t:(r/14+Math.random()*.05)%1,dir:h,speed:(8.5+r%4*1.4)/Math.max(1,c),laneOffset:h*(1.2+r%3*.75)})}let n={u1:.46,v1:.385,u2:.525,v2:.412};for(let r=0;r<4;r++){let o=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),a=Ge(n.u1+Math.random()*(n.u2-n.u1),n.v1+Math.random()*(n.v2-n.v1),i),l=_o(!1);ct.add(l),Mo.push({mesh:l,points:[o,a],t:Math.random(),dir:1,speed:.04+Math.random()*.03,laneOffset:0})}IE(i),DE(i),NE(i),UE(i),OE(i),GE(i),VE(i),XE(i),KE(i),fe.mesh=_o(!1);let s=new A(new pe(.32,.36,.2,10),new z({color:13191477}));s.position.y=2.18,fe.mesh.add(s),fe.mesh.scale.setScalar(1.3),fe.mesh.position.copy(fe.pos),fe.mesh.visible=!1,Fn.add(fe.mesh)}function IE(i){gt.players=[];let e=Ge(.794,.398,i),t=Ge(.93,.45,i),n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=t.x-e.x,o=t.z-e.z;gt.bounds={minX:e.x,maxX:t.x,minZ:e.z,maxZ:t.z,cx:n,cz:s,fw:r,fh:o};let a=[{rx:-.47,rz:0,keeper:!0},{rx:-.32,rz:-.3},{rx:-.34,rz:0},{rx:-.32,rz:.3},{rx:-.14,rz:-.34},{rx:-.12,rz:.04},{rx:-.14,rz:.34},{rx:.06,rz:-.26},{rx:.14,rz:0},{rx:.06,rz:.26}],l=[{rx:.47,rz:0,keeper:!0},{rx:.32,rz:-.3},{rx:.34,rz:0},{rx:.32,rz:.3},{rx:.14,rz:-.34},{rx:.12,rz:-.04},{rx:.14,rz:.34},{rx:-.06,rz:-.26},{rx:-.14,rz:0},{rx:-.06,rz:.26}],c=(d,u)=>{u.forEach((f,g)=>{let y=ip(d,!!f.keeper),m=n+f.rx*r,p=s+f.rz*o;y.position.set(m,0,p),ct.add(y),gt.players.push({mesh:y,team:d,isKeeper:!!f.keeper,homeX:m,homeZ:p,speed:f.keeper?5.2:6.2+g%3*.9,phase:g*1.1+(d==="blue"?.5:0)})})};c("red",a),c("blue",l);let h=sp();gt.ball=h,gt.ballPos.set(n,.42,s),gt.ballStart.copy(gt.ballPos),gt.ballTarget.set(n+12,.42,s-5),gt.passT=0,gt.passDur=1.4,h.position.copy(gt.ballPos),ct.add(h)}function LE(i,e){if(!gt.ball||!gt.bounds)return;let t=gt.bounds;if(gt.pauseTimer>0)gt.pauseTimer-=i;else if(gt.passT+=i/gt.passDur,gt.passT>=1){gt.passT=0,gt.ballStart.copy(gt.ballTarget);let l=gt.players.filter(y=>!y.isKeeper),c=l[Math.floor(Math.random()*l.length)],h=(Math.random()-.5)*10,d=(Math.random()-.5)*8,u=Math.max(t.minX+3,Math.min(t.maxX-3,c.mesh.position.x+h)),f=Math.max(t.minZ+2,Math.min(t.maxZ-2,c.mesh.position.z+d));gt.ballTarget.set(u,.42,f);let g=gt.ballStart.distanceTo(gt.ballTarget);gt.passDur=Math.max(.85,Math.min(2.2,g/15)),gt.pauseTimer=.25+Math.random()*.35}else{let l=gt.passT;gt.ballPos.lerpVectors(gt.ballStart,gt.ballTarget,l);let c=Math.sin(l*Math.PI)*1.9;gt.ballPos.y=.42+c,gt.ball.position.copy(gt.ballPos),gt.ball.rotation.x+=i*7,gt.ball.rotation.z+=i*5}let n=gt.ballPos,s=null,r=1/0,o=null,a=1/0;for(let l of gt.players){if(l.isKeeper)continue;let c=Math.hypot(l.mesh.position.x-n.x,l.mesh.position.z-n.z);l.team==="red"&&c<r&&(r=c,s=l),l.team==="blue"&&c<a&&(a=c,o=l)}for(let l of gt.players){let c,h;l.isKeeper?(c=l.homeX,h=t.cz+Math.max(-3,Math.min(3,(n.z-t.cz)*.55))):l===s||l===o?(c=n.x+(l.team==="red"?-.9:.9),h=n.z):(c=l.homeX+(n.x-t.cx)*.38+Math.sin(e*1.2+l.phase)*2.4,h=l.homeZ+(n.z-t.cz)*.34+Math.cos(e*1.1+l.phase)*2.2,c=Math.max(t.minX+3,Math.min(t.maxX-3,c)),h=Math.max(t.minZ+1.5,Math.min(t.maxZ-1.5,h)));let d=c-l.mesh.position.x,u=h-l.mesh.position.z,f=Math.hypot(d,u);if(f>.35){let g=Math.min(f,l.speed*i);l.mesh.position.x+=d/f*g,l.mesh.position.z+=u/f*g,l.mesh.rotation.y=Math.atan2(d,u);let y=Math.sin(e*11+l.phase)*.58;l.mesh.userData.legL.rotation.x=y,l.mesh.userData.legR.rotation.x=-y,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=-y*.85,l.mesh.userData.armR.rotation.x=y*.85,l.mesh.userData.armL.rotation.z=.14,l.mesh.userData.armR.rotation.z=-.14)}else l.mesh.rotation.y=Math.atan2(n.x-l.mesh.position.x,n.z-l.mesh.position.z),l.mesh.userData.legL.rotation.x=0,l.mesh.userData.legR.rotation.x=0,l.mesh.userData.armL&&l.mesh.userData.armR&&(l.mesh.userData.armL.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armR.rotation.x=l.isKeeper?-.45:0,l.mesh.userData.armL.rotation.z=l.isKeeper?.55:.12,l.mesh.userData.armR.rotation.z=l.isKeeper?-.55:-.12)}}function DE(i){nu.length=0;let e=[{name:"小学1号场",u1:.896,u2:.9145,v1:.347,v2:.377,teamA:14238516,teamB:2977476,scale:.95},{name:"小学2号场",u1:.9255,u2:.944,v1:.347,v2:.377,teamA:3902556,teamB:14913580,scale:.95},{name:"广场西灯光场",u1:.4645,u2:.4855,v1:.354,v2:.389,teamA:13123378,teamB:3040440,scale:1.14},{name:"广场东灯光场",u1:.4975,u2:.5185,v1:.354,v2:.389,teamA:2849400,teamB:14261030,scale:1.14}],t=[{rx:0,rz:-.08},{rx:-.34,rz:-.18},{rx:.34,rz:-.18},{rx:-.22,rz:-.34},{rx:.22,rz:-.34}],n=[{rx:0,rz:.08},{rx:-.32,rz:.16},{rx:.32,rz:.16},{rx:-.2,rz:.32},{rx:.2,rz:.32}];e.forEach((s,r)=>{let o=Ge(s.u1,s.v1,i),a=Ge(s.u2,s.v2,i),l=(o.x+a.x)/2,c=(o.z+a.z)/2,h=a.x-o.x,d=a.z-o.z,u=[],f=(y,m,p,E)=>{m.forEach((M,_)=>{let b=rp(p,E,s.scale),S=l+M.rx*h,x=c+M.rz*d;b.position.set(S,0,x),ct.add(b),u.push({mesh:b,team:y,roleIdx:_,rx:M.rx,rz:M.rz,speed:4.8+_%3*.7,phase:r*1.7+y*2.1+_*.9})})};f(0,t,s.teamA,2699834),f(1,n,s.teamB,15986662);let g=op();g.position.set(l,1.2,c),ct.add(g),nu.push({bounds:{minX:o.x,maxX:a.x,minZ:o.z,maxZ:a.z,cx:l,cz:c,cw:h,ch:d},hoopNorth:new G(l,3.25,o.z+.6),hoopSouth:new G(l,3.25,a.z-.6),players:u,ball:g,attackTeam:r%2,carrierIdx:r%2===0?0:5,mode:"dribble",timer:1+r*.4,flightT:0,flightDur:.75,flightStart:new G(l,1.2,c),flightEnd:new G(l,1.2,c),nextCarrierIdx:0})})}function HE(i,e){for(let t of nu){let n=t.bounds,s=t.attackTeam===0?-1:1;t.players.forEach((o,a)=>{let l=o.team===t.attackTeam,c=s*(l?n.ch*.24:n.ch*.28),h=o.rx*n.cw*(l?.95:.72),d=Math.abs(o.rz)*n.ch*.58*s,u=n.cx+h+Math.sin(e*1.45+o.phase)*1.35,f=n.cz+c*.35+d+Math.cos(e*1.3+o.phase)*1.15;a===t.carrierIdx&&t.mode==="dribble"&&(u=n.cx+Math.sin(e*1.2+o.phase)*(n.cw*.28),f=n.cz+s*(n.ch*.26)),u=Math.max(n.minX+.8,Math.min(n.maxX-.8,u)),f=Math.max(n.minZ+1.1,Math.min(n.maxZ-1.1,f));let g=u-o.mesh.position.x,y=f-o.mesh.position.z,m=Math.hypot(g,y);if(m>.2){let p=Math.min(m,o.speed*i);o.mesh.position.x+=g/m*p,o.mesh.position.z+=y/m*p,o.mesh.rotation.y=Math.atan2(g,y);let E=Math.sin(e*10+o.phase)*.45;o.mesh.userData.legL.rotation.x=E,o.mesh.userData.legR.rotation.x=-E}else{let p=s<0?n.minZ:n.maxZ;o.mesh.rotation.y=Math.atan2(n.cx-o.mesh.position.x,p-o.mesh.position.z),o.mesh.userData.legL.rotation.x=0,o.mesh.userData.legR.rotation.x=0}if(a===t.carrierIdx&&t.mode==="shoot"&&t.flightT<.35)o.mesh.position.y=Math.sin(t.flightT/.35*Math.PI)*.75,o.mesh.userData.armL.rotation.x=-2.4,o.mesh.userData.armR.rotation.x=-2.4;else{o.mesh.position.y=0;let p=l?-.45:-1.1+Math.sin(e*4+o.phase)*.25;o.mesh.userData.armL.rotation.x=p,o.mesh.userData.armR.rotation.x=a===t.carrierIdx?-.7+Math.sin(e*14)*.35:p}});let r=t.players[t.carrierIdx];if(t.mode==="dribble"){let o=Math.abs(Math.sin(e*9.5+t.carrierIdx))*1.05,a=Math.sin(r.mesh.rotation.y),l=Math.cos(r.mesh.rotation.y);if(t.ball.position.set(r.mesh.position.x+a*.65,.36+o,r.mesh.position.z+l*.65),t.timer-=i,t.timer<=0)if(t.flightStart.copy(t.ball.position),t.flightT=0,Math.random()<.42)t.mode="shoot",t.flightDur=.95,t.flightEnd.copy(t.attackTeam===0?t.hoopNorth:t.hoopSouth);else{t.mode="pass",t.flightDur=.55;let c=t.attackTeam===0?0:5,h=c+Math.floor(Math.random()*5);h===t.carrierIdx&&(h=c+(h-c+1)%5),t.nextCarrierIdx=h;let d=t.players[h];t.flightEnd.set(d.mesh.position.x,1.35,d.mesh.position.z)}}else t.mode==="pass"?(t.flightT+=i/t.flightDur,t.flightT>=1?(t.carrierIdx=t.nextCarrierIdx,t.mode="dribble",t.timer=1.1+Math.random()*1.1):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*1.35,t.ball.rotation.x+=i*9)):t.mode==="shoot"&&(t.flightT+=i/t.flightDur,t.flightT>=1?(t.attackTeam=1-t.attackTeam,t.carrierIdx=t.attackTeam===0?Math.floor(Math.random()*5):5+Math.floor(Math.random()*5),t.mode="dribble",t.timer=1.5+Math.random()*1.2):(t.ball.position.lerpVectors(t.flightStart,t.flightEnd,t.flightT),t.ball.position.y+=Math.sin(t.flightT*Math.PI)*3.1,t.ball.rotation.x+=i*12))}}function NE(i){lr.length=0,iu.length=0,su.length=0;let t=[[.354,.484],[.349,.496],[.349,.53],[.349,.625],[.349,.725],[.349,.812],[.34,.83],[.3328,.852],[.34,.874],[.349,.89],[.349,.935],[.349,.962],[.3515,.974],[.354,.978],[.3565,.974],[.359,.962],[.359,.935],[.359,.89],[.367,.872],[.369,.852],[.367,.832],[.359,.812],[.359,.725],[.359,.625],[.359,.53],[.359,.496]].map(([o,a])=>{let l=Ge(o,a,i);return new G(l.x,0,l.z)}),n=new Ws(t,!0,"centripetal",.5),s=n.getLength();[{color:"red",startU:.14,speedMps:15.2},{color:"blue",startU:.64,speedMps:14.6}].forEach((o,a)=>{let l=ap(o.color);ct.add(l),l.userData.litMaterials&&iu.push(...l.userData.litMaterials),l.userData.headlightCones&&su.push(...l.userData.headlightCones);let c=n.getPointAt(o.startU),h=n.getTangentAt(o.startU);l.position.copy(c),l.rotation.y=Math.atan2(h.x,h.z),lr.push({mesh:l,curve:n,totalLen:s,u:o.startU,speedMps:o.speedMps,phase:a*2.1})})}function BE(i,e){if(!lr.length)return;let t=.62;for(let n of lr){let s=n.speedMps*i;n.u=(n.u+s/n.totalLen)%1;let r=n.curve.getPointAt(n.u),o=n.curve.getTangentAt(n.u);n.mesh.position.set(r.x,0,r.z),n.mesh.rotation.y=Math.atan2(o.x,o.z);let a=s/t;if(n.mesh.userData.wheels)for(let l of n.mesh.userData.wheels)l.rotation.x+=a;n.mesh.userData.bodyGroup&&(n.mesh.userData.bodyGroup.position.y=Math.sin(e*9.5+n.phase)*.035)}}function UE(i){let e=Ge(.347,.236,i),t=Vt({shirtHex:15099203,pantsHex:3101560,isGirl:!0,scale:1});t.position.set(e.x,0,e.z-2.45),t.rotation.y=0;let n=Vt({shirtHex:3901112,pantsHex:3622742,hasCap:!0,capHex:14240568,scale:1.02});n.position.set(e.x,0,e.z+2.45),n.rotation.y=Math.PI;let s=Vt({shirtHex:15776060,pantsHex:3034734,isGirl:!0,scale:.96});s.position.set(e.x,0,e.z),s.rotation.y=Math.PI*.5;let r=[],o=new z({color:16246468}),a=16;for(let M=0;M<a;M++){let _=new A(new pe(.045,.045,1,6),o);ct.add(_),r.push(_)}ct.add(t,n,s),rr.jumpRope={center:e,turnerN:t,turnerS:n,jumper:s,ropeSegs:r};let l=Ge(.347,.194,i),c=Vt({shirtHex:15235980,pantsHex:3953267,isGirl:!0,scale:.98});c.position.set(l.x,0,l.z-2.35),c.rotation.y=0,c.userData.legL.rotation.z=-.18,c.userData.legR.rotation.z=.18;let h=Vt({shirtHex:5940854,pantsHex:3820131,isGirl:!0,scale:.98});h.position.set(l.x,0,l.z+2.35),h.rotation.y=Math.PI,h.userData.legL.rotation.z=-.18,h.userData.legR.rotation.z=.18;let d=Vt({shirtHex:14239803,pantsHex:2837872,isGirl:!0,scale:.95});d.position.set(l.x,0,l.z),d.rotation.y=Math.PI*.5;let f=[new z({color:16018565}),new z({color:16240455})].map(M=>{let _=new A(new pe(.032,.032,1,6),M),b=new A(new pe(.032,.032,1,6),M);return ct.add(_,b),{segA:_,segB:b}});ct.add(c,h,d),rr.rubberBand={center:l,holderN:c,holderS:h,jumper:d,bands:f};let g=Ge(.3522,.157,i),y=Vt({shirtHex:3766453,pantsHex:3095368,hasCap:!0,capHex:15777340,scale:1.04});y.position.set(g.x,0,g.z),ct.add(y);let m=[Ge(.3522,.157,i),Ge(.347,.156,i),Ge(.3465,.146,i),Ge(.347,.162,i),Ge(.3465,.171,i),Ge(.35,.168,i),Ge(.348,.157,i),Ge(.3522,.157,i)],E=[{u:.3418,v:.148,peekDirX:1,shirtHex:14900546,pantsHex:3493219,isGirl:!1,hasCap:!0,capHex:4557670},{u:.3418,v:.168,peekDirX:1,shirtHex:15900472,pantsHex:3360606,isGirl:!0},{u:.3522,v:.169,peekDirX:-1,shirtHex:5677940,pantsHex:3032412,isGirl:!1}].map((M,_)=>{let b=Ge(M.u,M.v,i),S=Vt(M);return S.position.set(b.x,0,b.z),S.rotation.y=M.peekDirX>0?Math.PI*.5:-Math.PI*.5,ct.add(S),{mesh:S,baseX:b.x,baseZ:b.z,peekDirX:M.peekDirX,phase:_*1.9}});rr.hideSeek={seeker:y,countSpot:g,patrolWaypoints:m,hiders:E}}function Zh(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=Math.hypot(n,s,r)||.001;i.position.set((e.x+t.x)*.5,(e.y+t.y)*.5,(e.z+t.z)*.5),i.scale.set(1,o,1);let a=new G(n/o,s/o,r/o);i.quaternion.setFromUnitVectors(new G(0,1,0),a)}function FE(i,e){let t=rr.jumpRope;if(t){let r=e*5,o=Math.sin(r),a=Math.cos(r);t.turnerN.userData.armR.rotation.x=-.8+o*.65,t.turnerN.userData.armR.rotation.z=-.25+a*.35,t.turnerS.userData.armR.rotation.x=-.8+o*.65,t.turnerS.userData.armR.rotation.z=-.25+a*.35;let{x:l,z:c}=t.center,h=1.05+o*.24,d=a*.26,u=t.ropeSegs.length,f=[];for(let m=0;m<=u;m++){let p=m/u,E=Math.sin(p*Math.PI),M=l+d+a*1.48*E,_=Math.max(.08,h+.35*E+o*1.38*E),b=c-2.15+4.3*p;f.push(new G(M,_,b))}for(let m=0;m<u;m++)Zh(t.ropeSegs[m],f[m],f[m+1]);let g=Math.max(0,-o-.1)/.9,y=Math.pow(g,.85)*.78;t.jumper.userData.root.position.y=y,t.jumper.userData.legL.rotation.x=g*.55,t.jumper.userData.legR.rotation.x=g*.55,t.jumper.userData.armL.rotation.z=.28+g*.52,t.jumper.userData.armR.rotation.z=-.28-g*.52}let n=rr.rubberBand;if(n){let r=e*4.4,o=Math.abs(Math.sin(r)),a=Math.sin(r*.5),{x:l,z:c}=n.center;n.jumper.position.set(l+a*.42,0,c+Math.sin(r*.25)*.35),n.jumper.userData.root.position.y=o*.48,n.jumper.userData.legL.rotation.x=Math.sin(r)*.55,n.jumper.userData.legR.rotation.x=-Math.sin(r)*.55,n.jumper.userData.armL.rotation.z=.35+o*.45,n.jumper.userData.armR.rotation.z=-.35-o*.45,n.holderN.userData.headGroup.rotation.y=Math.sin(r*.5)*.16,n.holderS.userData.headGroup.rotation.y=-Math.sin(r*.5)*.16;let h=.48,d=(1-o)*.12;[-.24,.24].forEach((u,f)=>{let g=new G(l+u,h,c-2.28),y=new G(l+u,h,c+2.28),m=f===0&&a<0||f===1&&a>=0?d:0,p=new G(l+u+a*.08,h-m,n.jumper.position.z);Zh(n.bands[f].segA,g,p),Zh(n.bands[f].segB,p,y)})}let s=rr.hideSeek;if(s){let r=e%14,o=r<5,a=s.seeker;if(o)a.position.set(s.countSpot.x,0,s.countSpot.z),a.rotation.y=Math.PI*.5,a.userData.root.position.y=0,a.userData.armL.rotation.x=-2.25,a.userData.armR.rotation.x=-2.25,a.userData.armL.rotation.z=-.35,a.userData.armR.rotation.z=.35,a.userData.legL.rotation.x=0,a.userData.legR.rotation.x=0,a.userData.headGroup.rotation.y=Math.sin(e*3.5)*.12;else{let l=(r-5)/9,c=s.patrolWaypoints,h=c.length-1,d=Math.min(h-1e-4,l*h),u=Math.floor(d),f=d-u,g=c[u],y=c[u+1],m=g.x+(y.x-g.x)*f,p=g.z+(y.z-g.z)*f;a.position.set(m,0,p);let E=y.x-g.x,M=y.z-g.z;Math.hypot(E,M)>.01&&(a.rotation.y=Math.atan2(E,M));let _=Math.sin(e*11);a.userData.root.position.y=Math.abs(_)*.12,a.userData.legL.rotation.x=_*.65,a.userData.legR.rotation.x=-_*.65,a.userData.armL.rotation.x=-_*.55,a.userData.armR.rotation.x=_*.55,a.userData.armL.rotation.z=.12,a.userData.armR.rotation.z=-.12,a.userData.headGroup.rotation.y=Math.sin(e*4.5)*.52}for(let l of s.hiders){let c=Math.hypot(a.position.x-l.baseX,a.position.z-l.baseZ),h=!o&&c<7.2,d=Math.max(0,Math.sin(e*1.9+l.phase));if(h)l.mesh.position.x+=(l.baseX-l.mesh.position.x)*Math.min(1,i*8),l.mesh.userData.root.position.y+=(-.34-l.mesh.userData.root.position.y)*Math.min(1,i*8),l.mesh.userData.armL.rotation.x=-.8,l.mesh.userData.armR.rotation.x=-.8,l.mesh.userData.armR.rotation.z=-.15;else{let u=l.baseX+l.peekDirX*(.35+d*.65);l.mesh.position.x+=(u-l.mesh.position.x)*Math.min(1,i*5),l.mesh.userData.root.position.y+=(-.08-l.mesh.userData.root.position.y)*Math.min(1,i*5),l.mesh.userData.headGroup.rotation.y=Math.sin(e*3+l.phase)*.45,l.mesh.userData.armL.rotation.x=0,l.mesh.userData.armR.rotation.x=o?-2.2:-.35,l.mesh.userData.armR.rotation.z=o?-.45+Math.sin(e*8+l.phase)*.32:-.18}}}}function OE(i){let e=Ge(.691,.232,i),t=new z({color:14232610}),n=new z({color:16042056}),s=new z({color:3811876}),r=new G(e.x-1.35,0,e.z+.55),o=new A(new pe(.16,.2,.56,10),t);o.position.set(r.x,.28,r.z);let a=new A(new pe(.175,.175,.12,10),n);a.position.set(r.x,.36,r.z),ct.add(o,a);let l=[],c=[16771704,16754232,16734774,16775368];for(let T=0;T<16;T++){let L=new A(new lt(.095,6,6),new Ot({color:c[T%c.length]}));ct.add(L),l.push({mesh:L,seed:T*.618,ang:T/16*Math.PI*2*2.3,rad:.35+T%5*.24,maxH:2.3+T%4*.65})}let h=new G(e.x+1.25,0,e.z+.65);for(let T=0;T<7;T++){let L=new A(new pe(.055,.055,.26,6),t);L.rotation.z=Math.PI/2,L.rotation.y=T%2===0?.55:-.55,L.position.set(h.x+(T%2===0?-.14:.14),.06,h.z-.55+T*.18),ct.add(L)}for(let T=0;T<20;T++){let L=T*2.399%(Math.PI*2),F=.4+T*37%10*.16,X=new A(new ee(.14,.02,.09),T%4===0?n:t);X.position.set(h.x+Math.cos(L)*F,.02,h.z+Math.sin(L)*F),X.rotation.y=L,ct.add(X)}let d=new A(new lt(.45,8,8),new Ot({color:16765514,transparent:!0,opacity:.9}));d.position.set(h.x,.28,h.z);let u=new A(new pn(.65,1),new z({color:15461092,transparent:!0,opacity:.45}));u.position.set(h.x,.9,h.z),ct.add(d,u);let f=new G(e.x,0,e.z-.35),g=new A(new pe(.12,.12,.46,8),t);g.position.set(f.x,.23,f.z),ct.add(g);let y=new A(new pe(.1,.13,.52,8),new Ot({color:16769126})),m=new A(new fn(.18,1.35,8),new Ot({color:16749614,transparent:!0,opacity:.85}));m.position.y=-.85,y.add(m),ct.add(y);let p=new A(new lt(.75,10,10),new Ot({color:16770170,transparent:!0,opacity:.95}));p.position.set(f.x,.45,f.z),ct.add(p);let E=[],M=[16730942,16767050,4973567,16740064,7798650],_=24;for(let T=0;T<_;T++){let L=Math.acos(1-2*(T+.5)/_),F=Math.PI*(1+Math.sqrt(5))*T,X=Math.sin(L)*Math.cos(F),me=Math.cos(L),Y=Math.sin(L)*Math.sin(F),re=new Ot({color:M[T%M.length],transparent:!0,opacity:1}),ue=new A(new lt(.24,7,7),re);ct.add(ue),E.push({mesh:ue,dir:new G(X,me,Y),speed:4.8+T%3*.9})}let b=Vt({shirtHex:14238774,pantsHex:2834004,hasCap:!0,capHex:2911925,scale:1.02});ct.add(b);let x=[{dx:-3.25,dz:-1.15,shirtHex:15777340,pantsHex:3033705,isGirl:!0},{dx:-3.15,dz:1.85,shirtHex:4558438,pantsHex:3226954,hasCap:!0,capHex:14240568},{dx:3.25,dz:-1.25,shirtHex:15234187,pantsHex:3493230,isGirl:!0},{dx:3.2,dz:1.9,shirtHex:3832504,pantsHex:2963268,hasCap:!0,capHex:15777340},{dx:-.65,dz:3.35,shirtHex:15105598,pantsHex:2967652,isGirl:!1}].map((T,L)=>{let F=Vt({...T,scale:.98}),X=e.x+T.dx,me=e.z+T.dz;return F.position.set(X,0,me),F.rotation.y=Math.atan2(e.x-X,e.z-me),ct.add(F),{mesh:F,phase:L*1.15}});ds.fireworks={center:e,fountPos:r,fountainSparks:l,crkPos:h,crackerFlash:d,crackerSmoke:u,etjPos:f,etjRocket:y,etjGroundFlash:p,burstStars:E,lighter:b,watchers:x};let v=Ge(.691,.192,i),P=new z({color:9403490}),w=new z({color:12429706});[[0,0],[-.75,-.45],[.72,.48]].forEach(([T,L])=>{let F=new A(new pe(.24,.28,.04,12),w);F.position.set(v.x+T,.02,v.z+L);let X=new A(new pe(.16,.16,.05,10),P);X.position.set(v.x+T,.025,v.z+L),ct.add(F,X)});let B=[2525414,15221304,3192936,15909424,10182117,3065014,16743226],k=(T,L,F)=>{let X=new A(new lt(.115,10,10),new z({color:T,emissive:T,emissiveIntensity:.18}));return X.position.set(L,.115,F),X.castShadow=!0,ct.add(X),X},I=k(B[0],v.x-.9,v.z),O=k(B[1],v.x+.15,v.z+.1);[[-.45,.62],[.58,-.52],[-.22,-.7],[.82,-.1],[-.62,-.18]].forEach(([T,L],F)=>{k(B[(F+2)%B.length],v.x+T,v.z+L)});let U=[{ang:.25,shirtHex:3963064,pantsHex:2898764,hasCap:!0,capHex:15099203},{ang:1.85,shirtHex:14702916,pantsHex:2966361,hasCap:!1},{ang:3.4,shirtHex:4954475,pantsHex:2766920,hasCap:!0,capHex:15777340},{ang:4.95,shirtHex:15444280,pantsHex:3360606,isGirl:!1}].map((T,L)=>{let F=Vt({...T,scale:.98}),X=1.55,me=v.x+Math.cos(T.ang)*X,Y=v.z+Math.sin(T.ang)*X;return F.position.set(me,0,Y),F.rotation.y=Math.atan2(v.x-me,v.z-Y),F.userData.root.position.y=-.3,F.userData.legL.rotation.x=-.78,F.userData.legR.rotation.x=-.78,ct.add(F),{mesh:F,x:me,z:Y,phase:L*1.5}});ds.marbles={center:v,kids:U,shooterMarble:I,targetMarble:O},ds.chickenFights=[],[{center:Ge(.6882,.156,i),axis:"z",a:{shirtHex:14239803,pantsHex:2767954,hasCap:!0,capHex:15909432},b:{shirtHex:3503285,pantsHex:2897476,hasCap:!1},phase:0},{center:Ge(.6938,.149,i),axis:"z",a:{shirtHex:5022059,pantsHex:2965588,hasCap:!1},b:{shirtHex:15440696,pantsHex:3160906,hasCap:!0,capHex:3503285},phase:1.45}].forEach(T=>{let L=Vt({...T.a,scale:1.02}),F=Vt({...T.b,scale:1.02});L.rotation.y=0,F.rotation.y=Math.PI,[L,F].forEach(X=>{X.userData.legR.rotation.x=-1.32,X.userData.legR.rotation.z=-.45,X.userData.armL.rotation.x=-.95,X.userData.armR.rotation.x=-.95,X.userData.armL.rotation.z=-.22,X.userData.armR.rotation.z=.22}),ct.add(L,F),ds.chickenFights.push({center:T.center,kidA:L,kidB:F,phase:T.phase})})}function kE(i,e){let t=ds.fireworks;if(t){for(let M of t.fountainSparks){let _=(e*1.85+M.seed)%1,b=.56+Math.sin(_*Math.PI)*M.maxH,S=_*M.rad;M.mesh.position.set(t.fountPos.x+Math.cos(M.ang+e*1.4)*S,b,t.fountPos.z+Math.sin(M.ang+e*1.4)*S),M.mesh.scale.setScalar(Math.max(.15,(1-_)*1.35))}let r=Math.sin(e*26)>.55;t.crackerFlash.visible=r,r&&(t.crackerFlash.scale.setScalar(.55+Math.random()*.75),t.crackerFlash.position.z=t.crkPos.z+Math.sin(e*9)*.45);let o=e*.45%1;t.crackerSmoke.position.set(t.crkPos.x+o*.8,.6+o*2.8,t.crkPos.z),t.crackerSmoke.scale.setScalar(.6+o*1.9),t.crackerSmoke.material.opacity=.45*(1-o);let a=e%4.4,l=t.etjPos.x,c=t.etjPos.z-3.25,h=t.etjPos.x-.55,d=t.etjPos.z-.85,u=t.lighter;if(a<.9){let M=Math.min(1,a/.45);u.position.set(l+(h-l)*M,0,c+(d-c)*M),u.rotation.y=Math.atan2(t.etjPos.x-u.position.x,t.etjPos.z-u.position.z),u.userData.root.position.y=-.22*M,u.userData.armR.rotation.x=-1.25,u.userData.armL.rotation.x=-.3,u.userData.legL.rotation.x=Math.sin(e*12)*.4*(1-M),u.userData.legR.rotation.x=-Math.sin(e*12)*.4*(1-M)}else if(a<1.55){let M=(a-.9)/.65;u.position.set(h+(l-h)*M,0,d+(c-d)*M),u.rotation.y=Math.PI;let _=Math.sin(e*18);u.userData.root.position.y=Math.abs(_)*.16,u.userData.legL.rotation.x=_*.78,u.userData.legR.rotation.x=-_*.78,u.userData.armL.rotation.x=-2.4,u.userData.armR.rotation.x=-2.4}else{u.position.set(l,0,c),u.rotation.y=0,u.userData.legL.rotation.x=0,u.userData.legR.rotation.x=0;let M=a>2.55?Math.max(0,Math.sin((a-2.55)*10)):0;u.userData.root.position.y=M*.34,u.userData.armL.rotation.x=-2.55,u.userData.armR.rotation.x=-2.55,u.userData.headGroup.rotation.x=-.45}let f=a>=1.5&&a<1.9;if(t.etjGroundFlash.visible=f,f){let M=(a-1.5)/.4;t.etjGroundFlash.scale.setScalar(.6+M*1.8),t.etjGroundFlash.material.opacity=1-M}let g=a>=1.72&&a<2.55;t.etjRocket.visible=g;let y=14.5;if(g){let M=(a-1.72)/.8299999999999998,_=1-Math.pow(1-M,1.8);t.etjRocket.position.set(t.etjPos.x,.5+_*(y-.5),t.etjPos.z)}let m=a>=2.55&&a<4.25;for(let M of t.burstStars)if(M.mesh.visible=m,m){let _=(a-2.55)/1.7000000000000002,b=(1-Math.pow(1-_,2.2))*M.speed,S=_*_*3.8;M.mesh.position.set(t.etjPos.x+M.dir.x*b,y+M.dir.y*b-S,t.etjPos.z+M.dir.z*b),M.mesh.scale.setScalar(Math.max(.15,(1-_*.75)*1.4)),M.mesh.material.opacity=Math.max(0,1-_*_)}let p=a>=1.35&&a<2.65,E=a>=1.85&&a<4.15;for(let M of t.watchers){let _=M.mesh.userData;p?(_.armL.rotation.x=-2.35,_.armR.rotation.x=-2.35,_.armL.rotation.z=-.35,_.armR.rotation.z=.35):(_.armL.rotation.x=m?-2.7:-.25,_.armR.rotation.x=m?-2.7:-.25,_.armL.rotation.z=m?.45:.15,_.armR.rotation.z=m?-.45:-.15),_.headGroup.rotation.x=E?-.48:0;let b=m?Math.max(0,Math.sin(e*7.5+M.phase))*.32:0;_.root.position.y=b}}let n=ds.marbles;if(n){let r=Math.floor(e/2.4)%n.kids.length,o=e%2.4/2.4,a=n.kids[r];n.kids.forEach((g,y)=>{let m=g.mesh.userData;if(y===r){let p=o>.32&&o<.52?-1.45:-.85;m.armR.rotation.x=p,m.armL.rotation.x=-.45,m.headGroup.rotation.x=.35}else m.armR.rotation.x=-.5+Math.sin(e*4+g.phase)*.15,m.armL.rotation.x=-.5,m.headGroup.rotation.x=.28,m.headGroup.rotation.y=Math.sin(e*2.2+g.phase)*.28});let l=n.center.x+(a.x-n.center.x)*.62,c=n.center.z+(a.z-n.center.z)*.62,h=n.center.x+(n.center.x-a.x)*.08,d=n.center.z+(n.center.z-a.z)*.08,u=n.center.x+(n.center.x-a.x)*.55,f=n.center.z+(n.center.z-a.z)*.55;if(o<.35)n.shooterMarble.position.set(l,.115,c),n.targetMarble.position.set(h,.115,d);else if(o<.62){let g=(o-.35)/.27;n.shooterMarble.position.set(l+(h-l)*g,.115,c+(d-c)*g),n.targetMarble.position.set(h,.115,d)}else{let g=Math.min(1,(o-.62)/.3),y=1-Math.pow(1-g,2);n.shooterMarble.position.set(h,.115,d),n.targetMarble.position.set(h+(u-h)*y,.115,d+(f-d)*y)}}for(let s of ds.chickenFights){let r=(e+s.phase)%2.2,o=1.25,a=0,l=0;if(r<1.1){let c=r/1.1;o=1.25-c*.72,a=Math.abs(Math.sin(c*Math.PI*3))*.36,l=.12}else if(r<1.38){let c=(r-1.1)/.28;o=.53+Math.sin(c*Math.PI)*.12,a=Math.sin(c*Math.PI)*.42,l=-.22*Math.sin(c*Math.PI)}else{let c=(r-1.38)/.82;o=.53+c*.72,a=Math.abs(Math.sin(c*Math.PI*2))*.28,l=-.1*(1-c)}s.kidA.position.set(s.center.x,0,s.center.z-o),s.kidB.position.set(s.center.x,0,s.center.z+o),s.kidA.userData.root.position.y=a,s.kidB.userData.root.position.y=a,s.kidA.userData.root.rotation.x=l,s.kidB.userData.root.rotation.x=l}}function GE(i){jn.barsPlayers=[],jn.ringsPlayer=null,jn.spectators=[];let e=ut&&ut.props||[],t=e.find(s=>s.id==="p_school_parallel_bars");if(t){let s=Ge(t.u,t.v,i),o=2.26*(t.scale||1.12),a=Vt({shirtHex:14700350,pantsHex:2834006,hasCap:!0,capHex:15909176,scale:1.04}),l=1.04*1.12,c=o-.62*l;a.position.set(s.x,c,s.z),a.rotation.y=0,a.userData.armL.rotation.z=-.3,a.userData.armR.rotation.z=.3,ct.add(a),jn.barsPlayers.push({mesh:a,baseX:s.x,baseY:c,baseZ:s.z,phase:0,swingAmp:.92,travelAmp:.45});let h=Vt({shirtHex:3901112,pantsHex:3227986,isGirl:!0,scale:.96});h.position.set(s.x+2,0,s.z+.5),h.rotation.y=-Math.PI*.55,ct.add(h),jn.spectators.push({mesh:h,phase:.6})}let n=e.find(s=>s.id==="p_playground_gear");if(n){let s=Ge(n.u,n.v,i),r=n.scale||1,o=s.x-2.4*r,a=s.z,l=1.92*r,c=Vt({shirtHex:4561256,pantsHex:2899023,hasCap:!0,capHex:14240568,scale:.96}),h=.96*1.12,d=l-.62*h;c.position.set(o,d,a),c.rotation.y=0,c.userData.armL.rotation.z=-.24,c.userData.armR.rotation.z=.24,ct.add(c),jn.barsPlayers.push({mesh:c,baseX:o,baseY:d,baseZ:a,phase:1.7,swingAmp:.85,travelAmp:.35});let u=s.x+1.35*r,f=s.z,g=1.89*r,y=Vt({shirtHex:3503288,pantsHex:2766406,hasCap:!1,scale:.98}),m=.98*1.12,p=g-1.6*m;y.position.set(u,p,f),y.rotation.y=0,y.userData.armL.rotation.x=Math.PI,y.userData.armR.rotation.x=Math.PI,y.userData.armL.rotation.z=-.18,y.userData.armR.rotation.z=.18,ct.add(y),jn.ringsPlayer={mesh:y,baseX:u,baseY:p,baseZ:f};let E=Vt({shirtHex:15776060,pantsHex:3295075,isGirl:!0,scale:.95});E.position.set(u+.2,0,f+2.35),E.rotation.y=Math.PI,ct.add(E),jn.spectators.push({mesh:E,phase:2.1})}}function zE(i,e){for(let n of jn.barsPlayers){let s=n.mesh.userData,r=Math.sin(e*3.8+n.phase),o=(Math.sin(e*1.9+n.phase)*.5+.5)*.22;n.mesh.position.set(n.baseX,n.baseY-o,n.baseZ+Math.sin(e*.95+n.phase)*n.travelAmp),s.legL.rotation.x=r*n.swingAmp,s.legR.rotation.x=r*n.swingAmp,s.root.rotation.x=-r*.2,s.armL.rotation.x=r*.16,s.armR.rotation.x=r*.16,s.headGroup.rotation.x=r*.12}let t=jn.ringsPlayer;if(t){let n=t.mesh.userData,s=Math.sin(e*2.2)*.5+.5,r=Math.sin(e*3.4);t.mesh.position.set(t.baseX,t.baseY+s*.34,t.baseZ),n.armL.rotation.z=-.18-s*.32,n.armR.rotation.z=.18+s*.32,n.legL.rotation.x=-.58-s*.55+r*.36,n.legR.rotation.x=-.58-s*.55+r*.36,n.root.rotation.x=r*.16,n.headGroup.rotation.x=-.18}for(let n of jn.spectators){let s=n.mesh.userData,r=Math.max(0,Math.sin(e*5.2+n.phase));s.root.position.y=r*.14,s.armL.rotation.x=-1.6-r*.5,s.armR.rotation.x=-1.6-r*.5,s.headGroup.rotation.x=-.25}}function VE(i){Un.grannies=[],Un.iceBuyerKid=null,Un.coalTrikes=[],Un.pedestrians=[],[{variant:"bench",u:.7618,v:.3338,rotY:Math.PI-.38},{variant:"cart",u:.7765,v:.3338,rotY:Math.PI+.35}].forEach((a,l)=>{let c=cp(a.variant),h=Ge(a.u,a.v,i);c.position.set(h.x,0,h.z),c.rotation.y=a.rotY,ct.add(c),Un.grannies.push({mesh:c,phase:l*1.6})});let t=Vt({shirtHex:14897730,pantsHex:2901864,hasCap:!0,capHex:15909432,scale:.96}),n=Ge(.7634,.3304,i);t.position.set(n.x,0,n.z),t.rotation.y=-.42,ct.add(t),Un.iceBuyerKid=t,[{u1:.56,v1:.322,u2:.92,v2:.322,startT:.52,dir:-1,lane:1.8,speedMps:3.1,shirt:4545648},{u1:.14,v1:.322,u2:.46,v2:.322,startT:.38,dir:1,lane:-1.8,speedMps:2.9,shirt:5398872},{u1:.691,v1:.275,u2:.691,v2:.458,startT:.45,dir:-1,lane:1.9,speedMps:2.8,shirt:6050634}].forEach((a,l)=>{let c=Ge(a.u1,a.v1,i),h=Ge(a.u2,a.v2,i),d=Math.hypot(h.x-c.x,h.z-c.z)||1,u=hp(a.shirt);ct.add(u),Un.coalTrikes.push({mesh:u,p1:c,p2:h,totalLen:d,t:a.startT,dir:a.dir,lane:a.lane,speedMps:a.speedMps,phase:l*2})});let r=[{shirtHex:13194307,pantsHex:2897990,isWoman:!0,hasBasket:!0},{shirtHex:4156305,pantsHex:2700094,isWoman:!1,hasBag:!0},{shirtHex:6123106,pantsHex:2962748,isElder:!0,isWoman:!1},{shirtHex:14261059,pantsHex:3360606,isWoman:!0,hasBasket:!1},{shirtHex:4947301,pantsHex:2897474,isWoman:!1,hasBag:!1},{shirtHex:12085370,pantsHex:3160906,isWoman:!0,hasBasket:!0},{shirtHex:5858936,pantsHex:2633784,isElder:!0,isWoman:!0},{shirtHex:3897e3,pantsHex:2898764,isWoman:!1,hasBag:!0}];[{u1:.7,v1:.322,u2:.94,v2:.322,t:.24,dir:1,lane:-3.6},{u1:.68,v1:.322,u2:.92,v2:.322,t:.42,dir:-1,lane:3.6},{u1:.46,v1:.322,u2:.8,v2:.322,t:.78,dir:-1,lane:-3.5},{u1:.44,v1:.322,u2:.78,v2:.322,t:.35,dir:1,lane:3.7},{u1:.2,v1:.322,u2:.56,v2:.322,t:.55,dir:1,lane:-3.6},{u1:.14,v1:.322,u2:.48,v2:.322,t:.25,dir:-1,lane:3.6},{u1:.52,v1:.322,u2:.86,v2:.322,t:.68,dir:1,lane:-3.4},{u1:.12,v1:.322,u2:.42,v2:.322,t:.72,dir:-1,lane:-3.5},{u1:.44,v1:.1,u2:.44,v2:.45,t:.22,dir:1,lane:3.2},{u1:.44,v1:.1,u2:.44,v2:.45,t:.58,dir:-1,lane:-3.2},{u1:.44,v1:.26,u2:.44,v2:.46,t:.42,dir:1,lane:3},{u1:.44,v1:.08,u2:.44,v2:.31,t:.75,dir:-1,lane:-3},{u1:.691,v1:.28,u2:.691,v2:.45,t:.18,dir:1,lane:-3.1},{u1:.691,v1:.28,u2:.691,v2:.45,t:.52,dir:-1,lane:3.1},{u1:.691,v1:.31,u2:.691,v2:.46,t:.8,dir:-1,lane:-2.9},{u1:.541,v1:.32,u2:.541,v2:.46,t:.4,dir:1,lane:2.2}].forEach((a,l)=>{let c=r[l%r.length],h=l===0||l===6,d=h?Vt({shirtHex:c.shirtHex,pantsHex:c.pantsHex,isGirl:l===6,hasCap:l===0,scale:.96}):up({...c,scale:c.isElder?.94:1}),u=Ge(a.u1,a.v1,i),f=Ge(a.u2,a.v2,i),g=Math.hypot(f.x-u.x,f.z-u.z)||1;ct.add(d),Un.pedestrians.push({mesh:d,p1:u,p2:f,totalLen:g,t:a.t,dir:a.dir,lane:a.lane,speedMps:c.isElder?1.85:h?2.75:2.35+l%3*.25,phase:l*1.4})})}function WE(i,e){for(let t of Un.grannies){let n=t.mesh.userData;n.fanGroup&&(n.fanGroup.rotation.y=Math.sin(e*4.2+t.phase)*.52),n.armR&&(n.armR.rotation.x=-.92+Math.sin(e*4.2+t.phase)*.16),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.4+t.phase)*.28)}if(Un.iceBuyerKid){let t=Un.iceBuyerKid.userData,n=Math.max(0,Math.sin(e*4.5));t.root.position.y=n*.12,t.armR.rotation.x=-1.15+Math.sin(e*3)*.18}for(let t of Un.coalTrikes){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData;if(d.wheels){let f=n/.44;for(let g of d.wheels)g.rotation.x+=f}let u=Math.sin(e*5.6+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.52,d.legR.rotation.x=-u*.52)}for(let t of Un.pedestrians){let n=t.speedMps*i;t.t+=n/t.totalLen*t.dir,t.t>1&&(t.t=1,t.dir=-1),t.t<0&&(t.t=0,t.dir=1);let s=t.p1.x+(t.p2.x-t.p1.x)*t.t,r=t.p1.z+(t.p2.z-t.p1.z)*t.t,o=(t.p2.x-t.p1.x)*t.dir,a=(t.p2.z-t.p1.z)*t.dir,l=Math.hypot(o,a)||1,c=-a/l,h=o/l;t.mesh.position.set(s+c*t.lane,0,r+h*t.lane),t.mesh.rotation.y=Math.atan2(o,a);let d=t.mesh.userData,u=Math.sin(e*5.8+t.phase);d.legL&&d.legR&&(d.legL.rotation.x=u*.48,d.legR.rotation.x=-u*.48),d.armL&&d.armR&&(d.armL.rotation.x=-u*.34,d.armR.rotation.x=u*.28),d.root&&(d.root.position.y=Math.abs(u)*.05)}}function XE(i){ru.length=0;let e=(ut&&ut.buildings||[]).find(o=>o.type==="auditorium");if(!e)return;let t=Ge(e.u,e.v,i),n=t.x+e.w/2,s=t.z+Math.min(e.d*.22,3.6);[{kind:"adult",shirtHex:3497864,pantsHex:2503232,isWoman:!1,dz:0,dx:1.12,role:"buyer"},{kind:"adult",shirtHex:13191741,pantsHex:3490383,isWoman:!0,dz:1.12,dx:1.46,role:"chat"},{kind:"child",shirtHex:15777340,pantsHex:3100013,hasCap:!0,capHex:3898296,dz:2.05,dx:1.32,role:"kid"},{kind:"adult",shirtHex:6121840,pantsHex:2896955,isWoman:!1,dz:3.12,dx:1.52,role:"wait"},{kind:"adult",shirtHex:14253416,pantsHex:3689054,isWoman:!0,dz:4.18,dx:1.36,role:"peek"},{kind:"child",shirtHex:15100548,pantsHex:3492718,isGirl:!0,dz:5.08,dx:1.54,role:"kid"},{kind:"adult",shirtHex:4551516,pantsHex:2700092,isWoman:!1,dz:6.12,dx:1.42,role:"wait"},{kind:"adult",shirtHex:4876684,pantsHex:2963525,isWoman:!1,dz:7.22,dx:1.62,role:"tail"}].forEach((o,a)=>{let l=o.kind==="child"?Vt({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isGirl:!!o.isGirl,hasCap:!!o.hasCap,capHex:o.capHex,scale:.96}):lp({shirtHex:o.shirtHex,pantsHex:o.pantsHex,isWoman:!!o.isWoman,scale:1}),c=n+o.dx,h=s+o.dz;l.position.set(c,.14,h);let d=o.role==="buyer"?-Math.PI*.5:Math.PI;l.rotation.y=d,ct.add(l),ru.push({mesh:l,role:o.role,baseX:c,baseZ:h,baseRotY:d,phase:a*1.35})})}function qE(i,e){for(let t of ru){let n=t.mesh.userData;if(!n)continue;let s=Math.sin(e*2.4+t.phase);if(t.role==="buyer")n.armR.rotation.x=-1.15+Math.sin(e*3.8)*.22,n.armL.rotation.x=-.55,n.headGroup.rotation.x=.08+Math.sin(e*2.5)*.06;else if(t.role==="kid"){let r=Math.max(0,Math.sin(e*5.2+t.phase));n.root.position.y=r*.24,n.armL.rotation.z=.22+r*.28,n.armR.rotation.z=-.22-r*.28,n.headGroup.rotation.y=Math.sin(e*2.8+t.phase)*.35}else t.role==="peek"?(t.mesh.position.x=t.baseX+Math.sin(e*1.4+t.phase)*.18,n.headGroup.rotation.y=-.28+s*.22):t.role==="chat"?(t.mesh.rotation.y=t.baseRotY+Math.sin(e*1.2+t.phase)*.36,n.headGroup.rotation.y=Math.sin(e*2.2+t.phase)*.35):(n.headGroup.rotation.y=s*.28,n.armL.rotation.x=s*.08,n.armR.rotation.x=-s*.08)}}var ui={ew_10:{u:.186,v:.322},ew_9:{u:.262,v:.322},ew_8:{u:.347,v:.322},ew_7:{u:.44,v:.322},ew_6:{u:.541,v:.322},ew_5:{u:.616,v:.322},ew_4:{u:.691,v:.322},ew_3:{u:.77,v:.322},ew_2:{u:.853,v:.322},ew_1:{u:.952,v:.322},al_10:{u:.186,v:.229},al_9:{u:.262,v:.22},al_8:{u:.347,v:.194},al_7:{u:.44,v:.187},al_6_hall:{u:.541,v:.275},al_6:{u:.541,v:.187},al_5:{u:.616,v:.175},al_4:{u:.691,v:.19},al_3:{u:.772,v:.16},al_2_shop:{u:.853,v:.291},al_2:{u:.853,v:.145},al_1:{u:.952,v:.103},mid_gate_n:{u:.436,v:.452},plaza_e:{u:.541,v:.365},kinder_e:{u:.691,v:.375},kinder_s:{u:.691,v:.456},school_gate_out:{u:.77,v:.334},school_gate_in:{u:.77,v:.354},school_yard_w:{u:.77,v:.378},school_front:{u:.823,v:.378},school_gym:{u:.878,v:.378},fac_w_n:{u:.354,v:.484},mid_gate_s:{u:.436,v:.484},fac_off_n:{u:.522,v:.478},fac_e_gate:{u:.656,v:.482},fac_w_mid:{u:.354,v:.562},fac_mid_c:{u:.442,v:.562},fac_off_s:{u:.522,v:.562},fac_e_n:{u:.656,v:.562},fac_boiler_s:{u:.798,v:.562},fac_w_s:{u:.354,v:.746},fac_main_s:{u:.502,v:.746},fac_tool_n:{u:.566,v:.746},fac_e_s:{u:.656,v:.746},fac_wood_s:{u:.768,v:.746},fac_w_south:{u:.354,v:.885}},YE=[["ew_10","ew_9"],["ew_9","ew_8"],["ew_8","ew_7"],["ew_7","ew_6"],["ew_6","ew_5"],["ew_5","ew_4"],["ew_4","ew_3"],["ew_3","ew_2"],["ew_2","ew_1"],["ew_10","al_10"],["ew_9","al_9"],["ew_8","al_8"],["ew_7","al_7"],["ew_6","al_6_hall"],["al_6_hall","al_6"],["ew_5","al_5"],["ew_4","al_4"],["ew_3","al_3"],["ew_2","al_2_shop"],["al_2_shop","al_2"],["ew_1","al_1"],["ew_7","mid_gate_n"],["ew_6","plaza_e"],["ew_4","kinder_e"],["kinder_e","kinder_s"],["ew_3","school_gate_out"],["school_gate_out","school_gate_in"],["school_gate_in","school_yard_w"],["school_yard_w","school_front"],["school_front","school_gym"],["mid_gate_n","mid_gate_s"],["kinder_s","fac_e_gate"],["fac_w_n","mid_gate_s"],["mid_gate_s","fac_off_n"],["fac_off_n","fac_e_gate"],["fac_w_n","fac_w_mid"],["mid_gate_s","fac_mid_c"],["fac_w_mid","fac_mid_c"],["fac_mid_c","fac_off_s"],["fac_off_s","fac_e_n"],["fac_e_n","fac_boiler_s"],["fac_e_gate","fac_e_n"],["fac_e_n","fac_e_s"],["fac_w_mid","fac_w_s"],["fac_w_s","fac_w_south"],["fac_w_s","fac_main_s"],["fac_main_s","fac_tool_n"],["fac_tool_n","fac_e_s"],["fac_e_s","fac_wood_s"]],ZE=(()=>{let i={};return Object.keys(ui).forEach(e=>{i[e]=[]}),YE.forEach(([e,t])=>{let n=ui[e],s=ui[t];if(!n||!s)return;let r=Math.hypot(n.u-s.u,n.v-s.v);i[e].push({id:t,w:r}),i[t].push({id:e,w:r})}),i})();function Dp(i,e){let t="ew_7",n=1/0;for(let[s,r]of Object.entries(ui)){let o=Math.hypot(r.u-i,r.v-e);o<n&&(n=o,t=s)}return t}function $E(i,e){if(i===e)return[i];let t={},n={},s=new Set;for(Object.keys(ui).forEach(a=>{t[a]=1/0}),t[i]=0;;){let a=null,l=1/0;for(let c of Object.keys(ui))!s.has(c)&&t[c]<l&&(l=t[c],a=c);if(!a||a===e)break;s.add(a);for(let c of ZE[a]||[]){let h=l+c.w;h<t[c.id]&&(t[c.id]=h,n[c.id]=a)}}let r=[],o=e;for(;o&&(r.push(o),o!==i);)o=n[o];return r.reverse(),r.length>0&&r[0]===i?r:[i,e]}function Hp(i){if(!ut)return[];let e=[],t=new Set,n={b_red_auditorium:"al_6_hall",b_primary_school:"school_front",b_school_guard:"school_gate_out",b_kinder_nw:"plaza_e",b_mid_gate_guard:"mid_gate_s",b_factory_office:"fac_off_s",b_main_workshop:"fac_main_s",b_sc_ws_2:"fac_tool_n",b_east_long_wh:"fac_wood_s",b_boiler_house:"fac_boiler_s",b_power_substation:"fac_e_n",bungalow_2排_13:"al_2_shop",bungalow_教工排房_3:"kinder_e"};return(ut.buildings||[]).forEach(r=>{if(!r.showPin&&!r.pinLabel&&!r.memory&&!r.userEdited)return;let o=r.userEdited&&(r.customLabel||r.name)||r.pinLabel||r.name;if(!o)return;let a=n[r.id]||Dp(r.u,r.v),l=ui[a],c=Ge(l.u,l.v,i),h=Ge(r.u,r.v,i),d=`b_${r.id}`;t.has(d)||(t.add(d),e.push({id:d,label:o,nodeId:a,standPos:c,lookPos:h}))}),[{id:"sc_fireworks",label:"放烟花与弹珠胡同",nodeId:"al_4",lookU:.691,lookV:.195},{id:"sc_jumprope",label:"7/8排跳绳捉迷藏",nodeId:"al_8",lookU:.347,lookV:.194},{id:"sc_popsicle",label:"校门买冰棍摊",nodeId:"school_gate_out",lookU:.77,lookV:.34},{id:"sc_gym",label:"操场双杠与吊环",nodeId:"school_gym",lookU:.878,lookV:.369},{id:"sc_bus",label:"南门公交大道",nodeId:"fac_w_south",lookU:.354,lookV:.895}].forEach(r=>{let o=ui[r.nodeId];o&&e.push({id:r.id,label:r.label,nodeId:r.nodeId,standPos:Ge(o.u,o.v,i),lookPos:Ge(r.lookU,r.lookV,i)})}),e}function $l(){let i=[...Ee.stops];for(let e=i.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[i[e],i[t]]=[i[t],i[e]]}Ee.targetStop&&i.length>1&&i[0].id===Ee.targetStop.id&&i.push(i.shift()),Ee.queue=i}function JE(){if(!ut||!Ee.mesh)return;let i=ut.meta.worldSize||600;if(Ee.stops=Hp(i),Ee.targetStop){let e=Ee.stops.find(t=>t.id===Ee.targetStop.id);e&&(Ee.targetStop.label=e.label)}$l(),cr()}function mu(){if(!Ee.stops.length)return;Ee.queue.length||$l();let i=Ee.queue.shift();Ee.queue.length||$l(),Ee.nextPreviewStop=Ee.queue[0]||null;let e=ut.meta.worldSize||600,t=Yh(Ee.pos.x,Ee.pos.z,e),n=Ee.currentNodeId||Dp(t.u,t.v),s=$E(n,i.nodeId),r=[];s.forEach((o,a)=>{let l=ui[o];if(!l)return;let c=Ge(l.u,l.v,e);a===0&&Math.hypot(c.x-Ee.pos.x,c.z-Ee.pos.z)<2.2||r.push({x:c.x,z:c.z,nodeId:o})}),r.length===0&&r.push({x:i.standPos.x,z:i.standPos.z,nodeId:i.nodeId}),Ee.targetStop=i,Ee.path=r,Ee.pathIdx=0,Ee.mode="walk",cr()}function cr(){let i=document.getElementById("roamerHud"),e=Ee.targetStop?Ee.targetStop.label:"大院街区",t=Ee.nextPreviewStop?Ee.nextPreviewStop.label:"下一处标注地标";if(Ee.pinEl){let o=Ee.mode==="dwell"?`📍 正在溜达：${e}`:`🚶 前往：${e}`;Ee.pinEl.innerHTML=`<span class="roamer-dot"></span><span>${o}</span>`}if(!i)return;if(!Ee.follow){i.style.display="none";return}i.style.display="flex";let n=Ee.mode==="dwell"?`正在参观 <strong>「${e}」</strong> · 下一站 ${t}`:`正在溜达前往 <strong>「${e}」</strong>`;i.innerHTML=`
    <span>🚶 ${n}</span>
    <button id="btnRoamerNext" class="roamer-hud-btn" title="立刻前往下一个标注地点">⏭️ 去下一站</button>
    <button id="btnRoamerStop" class="roamer-hud-btn stop" title="停止跟拍小人">✕ 退出跟拍</button>
  `;let s=document.getElementById("btnRoamerNext"),r=document.getElementById("btnRoamerStop");s&&(s.onclick=()=>{mu()}),r&&(r.onclick=()=>{So()})}function Np(){if(!Ee.mesh)return;Ut!=="orbit"&&ur("orbit"),Qn(),Ee.follow=!0,ic("lm_roamer");let i=Ee.pos;ar([i.x+24,24,i.z+30],[i.x,1.8,i.z]),cr(),An("已开始跟着小人溜达！可随时滚轮缩放或中键旋转查看四周")}function So(i=!1){Ee.follow&&(Ee.follow=!1,gu==="lm_roamer"&&ic(""),cr(),i||An("已退出跟拍，小人会继续在大院各标注地点自由溜达"))}function KE(i){Ee.pinEl&&Ee.pinEl.parentNode&&Ee.pinEl.parentNode.removeChild(Ee.pinEl);let e=dp();ct.add(e),Ee.mesh=e;let t=ui.ew_7,n=Ge(t.u,t.v,i);Ee.pos.set(n.x,0,n.z),Ee.currentNodeId="ew_7",e.position.copy(Ee.pos);let s=document.createElement("button");s.className="roamer-pin",s.title="点击跟着这位小人逛大院所有标注地点",s.onclick=o=>{o.stopPropagation(),Np()},document.body.appendChild(s),Ee.pinEl=s,Ee.stops=Hp(i),$l();let r=Ee.queue.findIndex(o=>o.id==="b_red_auditorium"||o.id==="b_primary_school");if(r>0){let[o]=Ee.queue.splice(r,1);Ee.queue.unshift(o)}mu()}function jE(i,e){let t=Ee.mesh;if(!t)return;let n=t.userData,s=Ee.pos.x,r=Ee.pos.z,o=(a,l,c)=>{let h=(l-a+Math.PI*3)%(Math.PI*2)-Math.PI;return a+h*Math.min(1,c)};if(Ee.mode==="walk"){let a=Ee.path[Ee.pathIdx];if(!a)Ee.mode="dwell",Ee.dwellTimer=3.6+Math.random()*1.4,cr();else{let l=a.x-Ee.pos.x,c=a.z-Ee.pos.z,h=Math.hypot(l,c),d=Ee.speed*i;if(h<=d+.35)Ee.pos.x=a.x,Ee.pos.z=a.z,a.nodeId&&(Ee.currentNodeId=a.nodeId),Ee.pathIdx++,Ee.pathIdx>=Ee.path.length&&(Ee.mode="dwell",Ee.dwellTimer=3.8+Math.random()*1.4,cr());else{Ee.pos.x+=l/h*d,Ee.pos.z+=c/h*d;let f=Math.atan2(l,c);Ee.yaw=o(Ee.yaw,f,i*8)}let u=Math.sin(e*7.2);n.legL&&n.legR&&(n.legL.rotation.x=u*.52,n.legR.rotation.x=-u*.52),n.armL&&n.armR&&(n.armL.rotation.x=-u*.42,n.armR.rotation.x=u*.42,n.armR.rotation.z=0),n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*1.6)*.14),n.root&&(n.root.position.y=Math.abs(u)*.08)}}else{if(Ee.dwellTimer-=i,Ee.targetStop&&Ee.targetStop.lookPos){let a=Ee.targetStop.lookPos.x-Ee.pos.x,l=Ee.targetStop.lookPos.z-Ee.pos.z;Math.hypot(a,l)>.5&&(Ee.yaw=o(Ee.yaw,Math.atan2(a,l),i*5))}if(n.legL&&n.legR&&(n.legL.rotation.x*=.85,n.legR.rotation.x*=.85),n.armL&&n.armR){n.armL.rotation.x*=.85;let a=Math.max(0,Math.sin(e*1.8));n.armR.rotation.x=-.35-a*.55}n.headGroup&&(n.headGroup.rotation.y=Math.sin(e*2.1)*.42),n.root&&(n.root.position.y=Math.sin(e*2.5)*.025),Ee.dwellTimer<=0&&mu()}if(t.position.copy(Ee.pos),t.rotation.y=Ee.yaw,n.ring){let a=1+Math.sin(e*3.4)*.1;n.ring.scale.setScalar(a)}if(Ee.follow&&Ut==="orbit"){let a=Ee.pos.x-s,l=Ee.pos.z-r;Qt?(Qt.endPos.x+=a,Qt.endPos.z+=l,Qt.endLook.x+=a,Qt.endLook.z+=l):(It.position.x+=a,It.position.z+=l,Nt.target.x+=a,Nt.target.z+=l)}}function QE(){let e=new Float32Array(2700);for(let s=0;s<900;s++)e[s*3]=(Math.random()-.5)*680,e[s*3+1]=Math.random()*210+5,e[s*3+2]=(Math.random()-.5)*680;let t=new zt;t.setAttribute("position",new sn(e,3));let n=new zs({color:16777215,size:2.3,transparent:!0,opacity:.85});Zi=new Ir(t,n),Zi.visible=!1,Fn.add(Zi)}function Bp(i,e=!1){pu=i,document.querySelectorAll(".season-btn").forEach(r=>{r.classList.toggle("active",r.dataset.season===i)});let t={summer:{sky:15722712,fogDensity:68e-5,sunColor:16773590,sunInt:1.48,sunPos:[220,310,190],hemiSky:16775920,hemiGround:10195070,hemiInt:.92,emissive:0,foliageMode:"summer",snow:!1},dusk:{sky:14198923,fogDensity:88e-5,sunColor:16752222,sunInt:1.35,sunPos:[-280,115,160],hemiSky:16037516,hemiGround:4932178,hemiInt:.65,emissive:.95,foliageMode:"dusk",snow:!1},autumn:{sky:15131864,fogDensity:72e-5,sunColor:16770227,sunInt:1.4,sunPos:[210,220,230],hemiSky:16774365,hemiGround:10455911,hemiInt:.88,emissive:0,foliageMode:"autumn",snow:!1},winter:{sky:14476522,fogDensity:84e-5,sunColor:15791871,sunInt:1.22,sunPos:[180,210,260],hemiSky:15726076,hemiGround:10858941,hemiInt:.96,emissive:.32,foliageMode:"winter",snow:!0}},n=t[i]||t.summer;Fn.background.setHex(n.sky),Fn.fog.color.setHex(n.sky),Fn.fog.density=n.fogDensity,Rn.color.setHex(n.sunColor),Rn.intensity=n.sunInt,Rn.position.set(...n.sunPos),Wl.color.setHex(n.hemiSky),Wl.groundColor.setHex(n.hemiGround),Wl.intensity=n.hemiInt,tu&&tu.material.color.setHex(n.snow?15199730:15196105),jt.litMaterials.forEach(r=>{r.emissiveIntensity=n.emissive}),jt.lampCones.forEach(r=>{r.visible=n.emissive>=.3}),iu.forEach(r=>{r.emissiveIntensity=n.emissive}),su.forEach(r=>{r.visible=n.emissive>=.3});let s=[13606974,14190645,12088883];jt.foliageMaterials.forEach((r,o)=>{n.foliageMode==="autumn"?r.color.setHex(s[o%s.length]):n.foliageMode==="winter"?r.color.setHex(9346451):n.foliageMode==="dusk"?r.color.setHex(4613698):r.color.setHex(r.userData.summerColor||5800523)}),jt.snowMeshes.forEach(r=>{r.visible=n.snow}),Zi&&(Zi.visible=n.snow),Rp&&Rp.setSeason(i),e||An(`已切换氛围：${{summer:"盛夏午后",dusk:"傍晚下班 · 万家灯火",autumn:"呼和浩特深秋金叶",winter:"冬日初雪 · 锅炉供暖季"}[i]}`)}var Jl=document.getElementById("pinLayer"),au=[];function eM(){if(Jl.innerHTML="",au.length=0,!ut)return;let i=ut.meta.worldSize||600;ut.buildings.forEach(e=>{if(!e.showPin&&!e.pinLabel)return;let t=e.pinLabel||e.name,n=document.createElement("button");n.className="memory-pin",n.innerHTML=`<span class="pin-dot"></span><span class="pin-text">${t}</span>`,n.onclick=o=>{o.stopPropagation(),Ut==="edit"?(hr(e.id),Yi.renderSelectedBuilding(e)):(Up(e),cu(e))},Jl.appendChild(n);let{x:s,z:r}=Ge(e.u,e.v,i);au.push({el:n,pos:new G(s,(e.height||10)+5.5,r),building:e})})}function tM(){let i=window.innerWidth,e=window.innerHeight,t=new G;if(Ee.pinEl&&Ee.mesh)if(Ut!=="orbit")Ee.pinEl.style.display="none";else if(t.set(Ee.pos.x,4.4,Ee.pos.z).project(It),t.z>1)Ee.pinEl.style.display="none";else{let n=(t.x*.5+.5)*i,s=(-t.y*.5+.5)*e;n<-100||n>i+100||s<-40||s>e+40?Ee.pinEl.style.display="none":(Ee.pinEl.style.display="flex",Ee.pinEl.style.transform=`translate(-50%, -100%) translate(${n.toFixed(1)}px, ${s.toFixed(1)}px)`)}if(!Lp){Jl.style.display="none";return}Jl.style.display="block";for(let n of au){if(t.copy(n.pos).project(It),t.z>1){n.el.style.display="none";continue}let s=(t.x*.5+.5)*i,r=(-t.y*.5+.5)*e;s<-80||s>i+80||r<-40||r>e+40?n.el.style.display="none":(n.el.style.display="flex",n.el.style.transform=`translate(-50%, -100%) translate(${s.toFixed(1)}px, ${r.toFixed(1)}px)`)}}var gs=document.getElementById("memoryCard"),ps=document.getElementById("photoLightbox"),nM=document.getElementById("lightboxImg"),iM=document.getElementById("lightboxCaption"),lu=null,Tn=[],ci=0;function tc(){let i=document.getElementById("memPhoto"),e=document.getElementById("memCaption"),t=document.getElementById("btnPrevPhoto"),n=document.getElementById("btnNextPhoto"),s=document.getElementById("memPhotoCounter"),r=document.getElementById("memThumbBar"),o=Tn[ci]||Tn[0];i.src=o.src,e.textContent=o.caption||"老社区实拍记忆";let a=Tn.length>1;t.style.display=a?"block":"none",n.style.display=a?"block":"none",s.style.display=a?"inline-block":"none",s.textContent=`${ci+1} / ${Tn.length}`,r.innerHTML="",r.style.display=a?"flex":"none",a&&Tn.forEach((l,c)=>{let h=document.createElement("img");h.className="mem-thumb"+(c===ci?" active":""),h.src=l.src,h.title=l.caption||"",h.onclick=()=>{ci=c,tc()},r.appendChild(h)})}document.getElementById("btnPrevPhoto").onclick=()=>{Tn.length<=1||(ci=(ci-1+Tn.length)%Tn.length,tc())};document.getElementById("btnNextPhoto").onclick=()=>{Tn.length<=1||(ci=(ci+1)%Tn.length,tc())};document.getElementById("memPhoto").onclick=()=>{let i=Tn[ci];i&&(nM.src=i.src,iM.textContent=`${document.getElementById("memTitle").textContent} — ${i.caption||""}`,ps.classList.add("open"))};document.getElementById("closeLightboxBtn").onclick=()=>ps.classList.remove("open");ps.addEventListener("click",i=>{i.target===ps&&ps.classList.remove("open")});function Up(i){lu=i;let e=i.memory||{year:"老厂记忆",title:i.name,story:"这栋老建筑还没有录入文字记忆。点击下方按钮，写下你在这里的故事，或者上传一张当年的老照片吧！",photo:"",photoCaption:"等待老厂友补充照片"};document.getElementById("memZone").textContent=i.zone||"呼和浩特机床附件厂",document.getElementById("memYear").textContent=e.year||"老厂记忆",document.getElementById("memTitle").textContent=e.title||i.name,document.getElementById("memStory").textContent=e.story||"暂无文字故事，欢迎点击下方补充记忆。",Array.isArray(e.photos)&&e.photos.length>0?Tn=e.photos:e.photo?Tn=[{src:e.photo,caption:e.photoCaption||"老社区实拍记忆"}]:Tn=[{src:nr(e.title||i.name,e.year||"老厂记忆"),caption:e.photoCaption||"提示：点击下方「编辑 / 上传老照片」即可替换"}],ci=0,tc(),gs.classList.add("open")}document.getElementById("closeMemoryBtn").onclick=()=>{gs.classList.remove("open"),Ut!=="edit"&&Qn()};document.getElementById("closeEditorBtn").onclick=()=>{ur("orbit")};window.addEventListener("keydown",i=>{i.key==="Escape"&&(ps.classList.contains("open")?ps.classList.remove("open"):gs.classList.contains("open")?gs.classList.remove("open"):Ut==="edit"&&ur("orbit"))});document.getElementById("btnEditFromMemory").onclick=()=>{if(!lu)return;let i=lu;gs.classList.remove("open"),ur("edit"),hr(i.id),Yi.renderSelectedBuilding(i)};function Qn(){Zl=null,vo&&(Fn.remove(vo),vo=null)}function hr(i){Qn(),Zl=i;let e=ql.get(i);e&&(vo=new to(e,14175285),Fn.add(vo))}function sM(){return!Zl||!ut?null:ut.buildings.find(i=>i.id===Zl)||null}var Eo=new Qr,$h=new ve,or={x:0,y:0,button:-1},hi=new Map,Kl=!1,ir=0;function Fp(){So(!0),Ut==="walk"&&ur("orbit"),Qn(),ic("lm_all"),ar([12,565,445],[12,0,-4]),An("已显示全院全景")}Wt.domElement.addEventListener("contextmenu",i=>{i.preventDefault()});Wt.domElement.addEventListener("mousedown",i=>{i.button===1&&i.preventDefault()});Wt.domElement.addEventListener("auxclick",i=>{i.button===1&&i.preventDefault()});Wt.domElement.addEventListener("pointerdown",i=>{if(Qt=null,or={x:i.clientX,y:i.clientY,button:i.button},i.pointerType==="touch"){if(hi.set(i.pointerId,{x:i.clientX,y:i.clientY}),hi.size>=2){Kl=!0,fe.dragging=!1;let e=Array.from(hi.values());ir=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}else Kl=!1,Ut==="walk"&&(fe.dragging=!0,fe.lastX=i.clientX,fe.lastY=i.clientY);return}Ut==="walk"&&(i.button===0||i.button===1)&&(fe.dragging=!0,fe.lastX=i.clientX,fe.lastY=i.clientY)});Wt.domElement.addEventListener("pointermove",i=>{if(i.pointerType==="touch"&&hi.has(i.pointerId)&&(hi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ut==="walk"&&hi.size===2)){let e=Array.from(hi.values()),t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);if(ir>0&&Math.abs(t-ir)>1.5){let n=ir/Math.max(10,t);fe.firstPerson?fe.targetFpFov=Math.max(22,Math.min(72,fe.targetFpFov*n)):fe.targetCamDist=Math.max(6,Math.min(95,fe.targetCamDist*n)),ir=t}return}if(Ut==="walk"&&fe.dragging){let e=i.clientX-fe.lastX,t=i.clientY-fe.lastY;fe.lastX=i.clientX,fe.lastY=i.clientY,fe.yaw-=e*.0055,fe.pitch=Math.max(-.55,Math.min(.35,fe.pitch-t*.0035))}});var Op=i=>{i.pointerType==="touch"?(hi.delete(i.pointerId),hi.size<2&&(ir=0),hi.size===0&&(fe.dragging=!1,setTimeout(()=>{Kl=!1},120))):fe.dragging=!1,i.button===2&&or.button===2&&Math.hypot(i.clientX-or.x,i.clientY-or.y)<=8&&i.target===Wt.domElement&&Fp()};window.addEventListener("pointerup",Op);window.addEventListener("pointercancel",Op);Wt.domElement.addEventListener("click",i=>{if(i.button!==0||Kl||Math.hypot(i.clientX-or.x,i.clientY-or.y)>9)return;let e=Wt.domElement.getBoundingClientRect();if($h.x=(i.clientX-e.left)/e.width*2-1,$h.y=-((i.clientY-e.top)/e.height)*2+1,Eo.setFromCamera($h,It),Ut==="edit"){if(Yi.isDemolishMode()){let s=Eo.intersectObjects(qi.children,!0);if(s.length>0){let r=s[0].object;for(;r&&!r.userData.kind;)r=r.parent;if(r&&Yi.handleObjectDemolish(r.userData.kind,r.userData.id))return}return}let n=Eo.intersectObjects(Xt.children,!0);if(n.length>0){let s=n[0].point,{u:r,v:o}=Yh(s.x,s.z,ut.meta.worldSize);if(Yi.handleGroundClick(r,o))return}}let t=Eo.intersectObjects(qi.children,!0);if(t.length>0){let n=t[0].object;for(;n&&!n.userData.kind;)n=n.parent;if(n&&n.userData.kind==="building"){let s=n.userData.item;if(hr(s.id),Ut==="edit"){Yi.renderSelectedBuilding(s);return}else{Up(s);return}}}if(Ut==="orbit"&&Qn(),Ut==="walk"){let n=Eo.intersectObjects(Xt.children,!0);if(n.length>0){let s=n[0].point,r=ut.meta.worldSize/2-8;fe.targetPoint=new G(Math.max(-r,Math.min(r,s.x)),0,Math.max(-r,Math.min(r,s.z)))}}});var rM=document.getElementById("walkHint");function ur(i){if(i!=="orbit"&&So(!0),Ut=i,document.body.classList.toggle("mode-walk",i==="walk"),document.querySelectorAll(".mode-btn").forEach(e=>{e.classList.toggle("active",e.dataset.mode===i)}),Yi.show(i==="edit"),rM.style.display=i==="walk"?"flex":"none",i==="walk")li!==null&&(Ci=li.show,Jh(li.opacity,!0),li=null),Nt.enabled=!1,gs.classList.remove("open"),Qn(),fe.mesh&&(fe.mesh.visible=!fe.firstPerson,fe.mesh.position.copy(fe.pos)),An("已进入大院漫步！WASD行走，拖拽转视角，滚轮或底部按钮缩放视野");else{Nt.enabled=!0;let e=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(It.fov-e)>.1&&(It.fov=e,It.updateProjectionMatrix()),fe.targetPoint=null,fe.mesh&&(fe.mesh.visible=!1),i==="edit"?(gs.classList.remove("open"),li===null&&(li={show:Ci,opacity:$i}),Ci=!0,$i<.72?Jh(.82,!0):sc(),An("卫星图校准模式：点击任意建筑可改名/调尺寸/上传老照片")):(li!==null&&(Ci=li.show,Jh(li.opacity,!0),li=null),Qn())}}document.querySelectorAll(".mode-btn").forEach(i=>{i.addEventListener("click",()=>ur(i.dataset.mode))});document.getElementById("btnToggleFP").onclick=()=>{if(fe.firstPerson=!fe.firstPerson,fe.mesh&&Ut==="walk"&&(fe.mesh.visible=!fe.firstPerson),!fe.firstPerson){let i=window.innerWidth/Math.max(1,window.innerHeight)<.85?52:42;Math.abs(It.fov-i)>.1&&(It.fov=i,It.updateProjectionMatrix())}document.getElementById("btnToggleFP").textContent=fe.firstPerson?"切第三人称小人":"切第一人称视角"};function nc(i){if(Ut==="walk")if(fe.firstPerson)fe.targetFpFov=Math.max(22,Math.min(72,fe.targetFpFov+i*5));else{let e=i>0?1.22:.82;fe.targetCamDist=Math.max(6,Math.min(95,fe.targetCamDist*e))}}document.getElementById("btnWalkZoomIn").onclick=()=>nc(-1);document.getElementById("btnWalkZoomOut").onclick=()=>nc(1);Wt.domElement.addEventListener("wheel",i=>{if(Qt=null,Ut!=="walk")return;i.preventDefault();let e=Math.sign(i.deltaY);e!==0&&nc(e)},{passive:!1});window.addEventListener("keydown",i=>{if(document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName))return;let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(fe.keys.w=!0,fe.targetPoint=null),(e==="s"||i.key==="ArrowDown")&&(fe.keys.s=!0,fe.targetPoint=null),(e==="a"||i.key==="ArrowLeft")&&(fe.keys.a=!0,fe.targetPoint=null),(e==="d"||i.key==="ArrowRight")&&(fe.keys.d=!0,fe.targetPoint=null)});window.addEventListener("keyup",i=>{let e=i.key.toLowerCase();(e==="w"||i.key==="ArrowUp")&&(fe.keys.w=!1),(e==="s"||i.key==="ArrowDown")&&(fe.keys.s=!1),(e==="a"||i.key==="ArrowLeft")&&(fe.keys.a=!1),(e==="d"||i.key==="ArrowRight")&&(fe.keys.d=!1)});function ar(i,e){if(Ut==="walk"){fe.pos.set(e[0],0,e[2]+18),fe.targetPoint=null;return}Qt={startPos:It.position.clone(),endPos:new G(...i),startLook:Nt.target.clone(),endLook:new G(...e),t:0}}function cu(i,e=!0){if(!i)return;let{x:t,z:n}=Ge(i.u,i.v,ut.meta.worldSize),s=i.height||8,r=Math.max(i.w||18,i.d||14),o=Math.max(30,Math.min(115,r*.95+16)),a=Math.max(18,Math.min(68,r*.45+10)),l=Math.max(22,Math.min(82,s+r*.55+10));ar([t+a,l,n+o],[t,s*.42,n]),e&&Ut!=="walk"&&hr(i.id)}var gu="lm_all";function ic(i){gu=i,document.querySelectorAll("#landmarkBar .lm-btn").forEach(e=>{e.classList.toggle("active",e.dataset.lmId===i)})}function jl(){let i=document.getElementById("landmarkBar");if(!i||!ut)return;i.innerHTML="";let e=ut.buildings||[],t=new Map(e.map(r=>[r.id,r])),n=new Set,s=(r,o,a,l,c,h="")=>{let d=document.createElement("button");d.className="lm-btn"+(l?" is-custom":"")+(h?" "+h:"")+(gu===r?" active":""),d.dataset.lmId=r,d.title=a,d.innerHTML=`<span>${o}</span><span>${a}</span>`,d.onclick=()=>{r!=="lm_roamer"&&So(!0),ic(r),d.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"}),c()},i.appendChild(d)};(ut.landmarks||[]).forEach((r,o)=>{let a=r.name,l=null;if(r.buildingId){if(l=t.get(r.buildingId)||null,!l)return;n.add(l.id),l.userEdited&&(a=l.customLabel||l.name||r.name)}s(r.id,r.icon||"📍",a,!!(l&&l.userEdited),()=>{if(r.dynamicTarget==="bus"&&(Qn(),lr.length>0)){let c=lr[0].mesh.position;ar([c.x+30,22,c.z+34],[c.x,2.2,c.z]),An("已定位至厂区大道正在行驶的老式公交车");return}if(l){let c=r.u!==void 0&&(Math.abs(l.u-r.u)>.004||Math.abs(l.v-r.v)>.004);if(!r.usePresetView||c||l.userEdited){cu(l,!0);return}ar(r.cam,r.look),Ut!=="walk"&&hr(l.id);return}Qn(),ar(r.cam,r.look)}),o===0&&s("lm_roamer","🚶","跟着小人溜达",!1,()=>{Ee.follow?So():Np()},"is-roamer")}),e.forEach(r=>{if(!r.userEdited||n.has(r.id))return;let o=r.customLabel||r.memory&&r.memory.title||r.name||"标注建筑",a=o.length>10?o.slice(0,10)+"…":o,l=`lm_custom_${r.id}`;s(l,"📌",a,!0,()=>{cu(r,!0)})})}var ms=document.getElementById("landmarkBar"),bp=document.getElementById("lmScrollLeft"),Sp=document.getElementById("lmScrollRight");bp&&ms&&(bp.onclick=()=>{ms.scrollBy({left:-260,behavior:"smooth"})});Sp&&ms&&(Sp.onclick=()=>{ms.scrollBy({left:260,behavior:"smooth"})});ms&&ms.addEventListener("wheel",i=>{Math.abs(i.deltaY)>Math.abs(i.deltaX)&&(i.preventDefault(),ms.scrollLeft+=i.deltaY*.9)},{passive:!1});var Ql=document.getElementById("toggleSat");function sc(){let i=Ci&&$i>.01;Ql&&(Ql.checked=i),Ai&&(Ai.material.opacity=$i,Ai.visible=i)}function Jh(i,e=!1){$i=i,e||(Ci=i>.01),sc()}Ql&&Ql.addEventListener("change",i=>{Ci=i.target.checked,Ci&&$i<=.01&&($i=.52),sc(),An(Ci?"已显示卫星底图":"已隐藏卫星底图，呈现纯净 3D 社区地面")});document.querySelectorAll(".season-btn").forEach(i=>{i.addEventListener("click",()=>Bp(i.dataset.season))});document.getElementById("togglePins").addEventListener("change",i=>{Lp=i.target.checked});document.getElementById("toggleBillboards").addEventListener("change",i=>{Qh=i.target.checked,jt.billboards.forEach(e=>{e.visible=Qh})});var wp=null;function An(i){let e=document.getElementById("toast");e.textContent=i,e.classList.add("show"),clearTimeout(wp),wp=setTimeout(()=>e.classList.remove("show"),2600)}function oM(){if(!ut)return;let i=ut.buildings.filter(n=>n.memory).length,e=ut.buildings.reduce((n,s)=>s.memory?Array.isArray(s.memory.photos)&&s.memory.photos.length?n+s.memory.photos.length:n+(s.memory.photo?1:0):n,0),t=document.getElementById("statsText");t&&(t.textContent=`建筑 ${ut.buildings.length} 栋 · 实拍老照片 ${e} 张 · 记忆点 ${i} 个`)}function Tp(){try{localStorage.setItem(du,JSON.stringify(ut))}catch{An("本地缓存空间接近上限，建议及时点击「导出 JSON」备份")}}xp({showToast:An});var Rp=Ep({showToast:An}),Yi=pp({getData:()=>ut,getSelectedBuilding:sM,clearSelection:Qn,saveLocal:Tp,rebuildScene:Yl,showToast:An,replaceData:i=>{ut=i,Tp(),ou(ut),Yl(),jl()},resetDefault:()=>{localStorage.removeItem(du),ut=JSON.parse(JSON.stringify(Xl)),ou(ut),Yl(),jl(),Yi.renderSelectedBuilding(null),An("已恢复默认初始全院数据")}}),Ap=new eo,Kh=0;function kp(){var t;requestAnimationFrame(kp);let i=Math.min(.05,Ap.getDelta()),e=Ap.getElapsedTime();if(Qt){Qt.t+=i*1.9;let n=1-Math.pow(1-Math.min(1,Qt.t),3);It.position.lerpVectors(Qt.startPos,Qt.endPos,n),Nt.target.lerpVectors(Qt.startLook,Qt.endLook,n),Qt.t>=1&&(Qt=null)}if(Ut==="walk"){let n=24*i,s=new G(-Math.sin(fe.yaw),0,-Math.cos(fe.yaw)),r=new G(Math.cos(fe.yaw),0,-Math.sin(fe.yaw)),o=new G;fe.keys.w&&o.add(s),fe.keys.s&&o.sub(s),fe.keys.a&&o.sub(r),fe.keys.d&&o.add(r);let a=!1;if(o.lengthSq()>0)o.normalize().multiplyScalar(n),fe.pos.add(o),fe.mesh.rotation.y=Math.atan2(o.x,o.z),a=!0;else if(fe.targetPoint){let c=fe.targetPoint.clone().sub(fe.pos),h=c.length();h<1.2?fe.targetPoint=null:(c.normalize().multiplyScalar(Math.min(h,n*1.1)),fe.pos.add(c),fe.yaw=Math.atan2(-c.x,-c.z),fe.mesh.rotation.y=Math.atan2(c.x,c.z),a=!0)}if(fe.mesh&&fe.mesh.userData&&fe.mesh.userData.legL){let c=fe.mesh.userData,h=a?Math.sin(e*10)*.52:0;c.legL.rotation.x=h,c.legR.rotation.x=-h,c.armL.rotation.x=-h*.72,c.armR.rotation.x=h*.72}let l=(((t=ut==null?void 0:ut.meta)==null?void 0:t.worldSize)||600)/2-8;if(fe.pos.x=Math.max(-l,Math.min(l,fe.pos.x)),fe.pos.z=Math.max(-l,Math.min(l,fe.pos.z)),fe.mesh&&fe.mesh.position.copy(fe.pos),fe.firstPerson){fe.fpFov+=(fe.targetFpFov-fe.fpFov)*Math.min(1,i*10),Math.abs(It.fov-fe.fpFov)>.05&&(It.fov=fe.fpFov,It.updateProjectionMatrix()),It.position.set(fe.pos.x,3.2,fe.pos.z);let c=new G(fe.pos.x-Math.sin(fe.yaw)*20,3.2+Math.sin(fe.pitch)*14,fe.pos.z-Math.cos(fe.yaw)*20);It.lookAt(c)}else{fe.camDist+=(fe.targetCamDist-fe.camDist)*Math.min(1,i*10);let c=fe.camDist,d=c*.48+1.4-fe.pitch*(c*.55);It.position.set(fe.pos.x+Math.sin(fe.yaw)*c,Math.max(2.6,d),fe.pos.z+Math.cos(fe.yaw)*c),It.lookAt(fe.pos.x,3,fe.pos.z)}}else Nt.update();for(let n of Mo){n.t+=n.speed*n.dir*i,n.t>1&&(n.t=1,n.dir=-1),n.t<0&&(n.t=0,n.dir=1);let s,r,o,a,l=n.points;if(l.length===2)s=l[0].x+(l[1].x-l[0].x)*n.t,r=l[0].z+(l[1].z-l[0].z)*n.t,o=(l[1].x-l[0].x)*n.dir,a=(l[1].z-l[0].z)*n.dir;else{let f=n.t*n.totalLen,g=0;for(;g<n.segLens.length-1&&f>n.segLens[g];)f-=n.segLens[g],g++;let y=n.segLens[g]>0?f/n.segLens[g]:0,m=l[g],p=l[g+1];s=m.x+(p.x-m.x)*y,r=m.z+(p.z-m.z)*y,o=(p.x-m.x)*n.dir,a=(p.z-m.z)*n.dir}let c=Math.hypot(o,a)||1,h=-a/c,d=o/c;n.mesh.position.set(s+h*n.laneOffset,0,r+d*n.laneOffset),n.mesh.rotation.y=Math.atan2(o,a);let u=n.mesh.userData;if(u){if(u.isCyclist){let f=e*9+n.laneOffset;if(u.wheels)for(let g of u.wheels)g.rotation.x+=i*16;u.legL&&u.legR&&(u.legL.rotation.x=-.35+Math.sin(f)*.48,u.legR.rotation.x=-.35-Math.sin(f)*.48)}else if(u.legL&&u.legR){let f=Math.sin(e*6+n.t*15)*.46;u.legL.rotation.x=f,u.legR.rotation.x=-f,u.armL&&u.armR&&(u.armL.rotation.x=-f*.72,u.armR.rotation.x=f*.72)}}}if(LE(i,e),HE(i,e),BE(i,e),FE(i,e),kE(i,e),zE(i,e),WE(i,e),qE(i,e),jE(i,e),Kh+=i,Kh>.42&&jt.smokeEmitters.length>0){Kh=0;for(let n of jt.smokeEmitters){let s=new A(new pn(2.1,1),new z({color:pu==="dusk"?16110781:16053490,transparent:!0,opacity:.72}));s.position.set(n.x,n.y+1,n.z),eu.add(s),Vl.push({mesh:s,age:0,life:6.5,vx:3.4+Math.random()*1.6,vy:4.2+Math.random()*1.4,vz:1.2+Math.random()*1.2})}}for(let n=Vl.length-1;n>=0;n--){let s=Vl[n];if(s.age+=i,s.age>=s.life){eu.remove(s.mesh),s.mesh.geometry.dispose(),s.mesh.material.dispose(),Vl.splice(n,1);continue}s.mesh.position.x+=s.vx*i,s.mesh.position.y+=s.vy*i,s.mesh.position.z+=s.vz*i;let r=s.age/s.life;s.mesh.scale.setScalar(1+r*2.8),s.mesh.material.opacity=.72*(1-r)}if(jt.flags.forEach(n=>{n.rotation.y=Math.sin(e*3.2)*.22}),Zi&&Zi.visible){let n=Zi.geometry.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)-18*i,o=n.getX(s)+Math.sin(e+s)*4*i;r<0&&(r=210),n.setXY(s,o,r)}n.needsUpdate=!0}tM(),Wt.render(Fn,It)}var Gp=!!(window.matchMedia&&window.matchMedia("(pointer: coarse) and (hover: none)").matches);Gp&&document.body.classList.add("is-touch");var bo=document.getElementById("hudTopleft"),fs=document.getElementById("btnHudCollapse"),jh=document.getElementById("controlTipText"),sr=document.getElementById("btnTouchGestureMode"),Cp=document.getElementById("btnTouchZoomIn"),Pp=document.getElementById("btnTouchZoomOut"),Ip=document.getElementById("btnTouchOverview"),hu="rotate",uu=!1;function zp(){let i=window.innerWidth,e=window.innerHeight;return i<=900||e<=520&&i>e}function Vp(i=!1){let e=hu==="pan";Nt.touches=e?{ONE:En.PAN,TWO:En.DOLLY_ROTATE}:{ONE:En.ROTATE,TWO:En.DOLLY_PAN},sr&&(sr.classList.toggle("is-pan",e),sr.innerHTML=e?'<span class="tp-ico">✋</span><span class="tp-lbl">单指移动</span>':'<span class="tp-ico">🔄</span><span class="tp-lbl">单指旋转</span>',sr.title=e?"当前：单指平移大院，双指缩放/旋转（点击切回单指旋转）":"当前：单指旋转视角，双指缩放/平移（点击切换单指移动）"),jh&&(Gp||zp()?jh.textContent=e?"单指平移大院 · 双指缩放与旋转 · 右侧 🗺️ 全览":"单指旋转视角 · 双指缩放与平移 · 右侧 🗺️ 全览":jh.textContent="左键点选/按住平移 · 中键旋转 · 滚轮缩放 · 右键全览"),i||An(e?"✋ 已切换：单指拖动移动大院，双指捏合缩放/旋转":"🔄 已切换：单指拖动旋转视角，双指捏合缩放/平移")}function Wp(i){if(Ut==="walk"){nc(i<1?-1:1);return}Qt=null;let e=It.position.clone().sub(Nt.target),t=Math.max(Nt.minDistance,Math.min(Nt.maxDistance,e.length()*i));e.setLength(t);let n=Nt.target.clone().add(e);Qt={startPos:It.position.clone(),endPos:n,startLook:Nt.target.clone(),endLook:Nt.target.clone(),t:0}}sr&&(sr.onclick=()=>{hu=hu==="rotate"?"pan":"rotate",Vp(!1)});Cp&&(Cp.onclick=()=>Wp(.74));Pp&&(Pp.onclick=()=>Wp(1.35));Ip&&(Ip.onclick=()=>Fp());fs&&bo&&(fs.onclick=()=>{uu=!0;let i=bo.classList.toggle("is-collapsed");fs.textContent=i?"☰":"✕"});document.querySelectorAll("#mobileWalkPad .mwalk-btn").forEach(i=>{let e=i.dataset.dir,t=s=>{s.preventDefault(),fe.keys[e]=!0,fe.targetPoint=null,i.classList.add("pressed")},n=s=>{s&&s.preventDefault(),fe.keys[e]=!1,i.classList.remove("pressed")};i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("pointerleave",n)});function wo(){let i=window.innerWidth,e=Math.max(1,window.innerHeight),t=i/e;It.aspect=t,Ut==="walk"&&fe.firstPerson||(It.fov=t<.85?52:42),It.updateProjectionMatrix(),Wt.setSize(i,e),Wt.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),bo&&(zp()?uu||(bo.classList.add("is-collapsed"),fs&&(fs.textContent="☰")):(bo.classList.remove("is-collapsed"),uu=!1,fs&&(fs.textContent="☰"))),Vp(!0)}window.addEventListener("resize",wo);window.addEventListener("orientationchange",()=>{setTimeout(wo,120),setTimeout(wo,320)});window.visualViewport&&window.visualViewport.addEventListener("resize",wo);wo();async function aM(){Xl=await(await fetch("./data/community.json")).json();let e=localStorage.getItem(du);if(e)try{ut=JSON.parse(e)}catch{ut=JSON.parse(JSON.stringify(Xl))}else ut=JSON.parse(JSON.stringify(Xl));ou(ut),Yl(),PE(),QE(),jl(),sc();let t=document.getElementById("loadingMask");t&&(t.style.display="none"),kp()}aM().catch(i=>{console.error(i),document.getElementById("loadingMask").innerHTML=`<div style="color:#a43b2a">场景加载失败：${i.message}<br>请通过本地服务器访问（运行 node server.js）</div>`})});lM();})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
