var fg=Object.defineProperty;var da=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var pg=(n,t)=>{for(var e in t)fg(n,e,{get:t[e],enumerable:!0})};function mg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function gg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Or(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){let n=Or("canvas");return n.style.display="block",n}function ba(...n){let t="THREE."+n.shift();Br?Br("log",t,...n):console.log(t,...n)}function _p(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=_p(n);let t="THREE."+n.shift();if(Br)Br("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=_p(n);let t="THREE."+n.shift();if(Br)Br("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function zs(...n){let t=n.join(" ");t in jd||(jd[t]=!0,zt(...n))}function Mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ii(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function eu(n,t){return(n%t+t)%t}function xg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function _g(n,t,e){return n!==t?(e-n)/(t-n):0}function Ea(n,t,e){return(1-e)*n+e*t}function Mg(n,t,e,i){return Ea(n,t,1-Math.exp(-e*i))}function yg(n,t=1){return t-Math.abs(eu(n,t*2)-t)}function vg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Eg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function wg(n,t){return n+Math.random()*(t-n)}function bg(n){return n*(.5-Math.random())}function Tg(n){n!==void 0&&(Qd=n);let t=Qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ag(n){return n*Sa}function Rg(n){return n*Gs}function Cg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ig(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function iu(n,t){if(t.constructor===Float32Array)return n;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function su(n,t){if(t.constructor===Float32Array)return n;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Lg(){let n={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dn]:{primaries:t,whitePoint:i,transfer:wa,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:Ce,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),n}function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}function jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function ah(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Us.fromArray(n,r);let o=s.x*Math.abs(Us.x)+s.y*Math.abs(Us.y)+s.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function df(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ii()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Kg(n,t,e,i,s,r,a,o){let l;if(t.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:n}}function zo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Do),n.getVertexPosition(l,Fo),n.getVertexPosition(c,Uo);let h=Kg(n,t,e,i,Do,Fo,Uo,mf);if(h){let u=new B;Ms.getBarycoord(mf,Do,Fo,Uo,u),s&&(h.uv=Ms.getInterpolatedAttribute(s,o,l,c,u,new $t)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,o,l,c,u,new $t)),a&&(h.normal=Ms.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Ms.getNormal(Do,Fo,Uo,d.normal),h.face=d,h.barycoord=u}return h}function Wo(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ll.fromBufferAttribute(o,s),cl.fromBufferAttribute(o,r),e.distanceSqToSegment(ll,cl,ph,bf)>i)return;ph.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ph);if(!(c<t.near||c>t.far))return{distance:c,point:bf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}function Cf(n,t,e,i,s,r,a){let o=Sh.distanceSqToPoint(n);if(o<e){let l=new B;Sh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(If(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let s in i)t[s]=i[s]}return t}function If(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}function _s(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function va(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function nx(n){function t(s,r){return n[s]-n[r]}let e=n.length,i=new Array(e);for(let s=0;s!==e;++s)i[s]=s;return i.sort(t),i}function Pf(n,t,e){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=e[r]*t;for(let l=0;l!==t;++l)s[a++]=n[o+l]}return s}function ix(n,t,e,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(t.push(r.time),e.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(t.push(r.time),e.push(a)),r=n[s++];while(r!==void 0)}function Ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function sx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function rx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ep(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=sx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function ax(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return za;case"quaternion":return bi;case"bool":case"boolean":return Qi;case"string":return es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function ox(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=ax(n.type);if(n.times===void 0){let i=[],s=[];ix(n.keys,i,s,"value"),n.times=i,n.values=s}let e;return t.parse!==void 0?e=t.parse(n):e=new t(n.name,n.times,n.values,n.interpolation),va(n.settings)&&(e.settings={inTangents:_s(n.settings.inTangents,Float32Array),outTangents:_s(n.settings.outTangents,Float32Array)}),e}function Df(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function lu(n,t,e,i){let s=gx(i);switch(e){case Yh:return n*t;case Cl:return n*t/s.components*s.byteLength;case Il:return n*t/s.components*s.byteLength;case Ci:return n*t*2/s.components*s.byteLength;case Pl:return n*t*2/s.components*s.byteLength;case Kh:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Ll:return n*t*4/s.components*s.byteLength;case Ya:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $a:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(n,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case Ol:case Bl:case kl:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zl:case Ja:case Gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ac:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(n){switch(n){case xn:case Vh:return{byteLength:1,components:1};case ta:case Wh:case gi:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case mi:case Tl:case ti:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var zf,Ch,kf,Xa,Sl,Zr,Ai,on,ye,Zs,Jr,Ih,Ph,Lh,Hf,Js,Gf,Vf,Wf,Xf,qf,Yf,Kf,$f,Nh,Dh,Zf,Jf,jf,Qf,tp,ep,np,ip,sp,Jo,jo,Qo,Dr,tl,el,nl,il,qa,rp,ap,Ri,Fh,Uh,Oh,Bh,zh,kh,Hh,xh,op,Gh,js,jr,El,wl,mn,yn,Fr,Ke,bl,Qs,ze,Qr,ai,xn,Vh,Wh,ta,Tl,mi,ti,gi,Al,Rl,tr,Xh,qh,Yh,Kh,Wn,Ki,rs,Cl,Il,Ci,Pl,Ll,Ya,Ka,$a,Za,Nl,Dl,Fl,Ul,Ol,Bl,zl,kl,Hl,Ja,Gl,Vl,Wl,Xl,ql,Yl,Kl,$l,Zl,Jl,jl,Ql,tc,ec,nc,ic,sc,rc,ac,oc,ja,lc,ks,Hs,$o,_h,Mh,yh,vh,lp,$h,Qa,ea,cp,na,hp,Un,Le,Dn,wa,Ce,Zo,up,dp,fp,pp,Zh,mp,gp,Jh,jh,Qh,tu,ri,Ur,jd,Br,yp,vi,bn,Qd,Sa,Gs,er,$t,Me,B,Yc,tf,ee,Kc,ef,nf,de,Mr,sl,Ng,zr,Dg,Zc,an,Te,rl,jn,Ta,al,Yt,yr,ui,Fg,Ug,fs,wo,Zn,sf,rf,gn,Aa,Og,af,vr,Hi,bo,fa,Bg,zg,of,lf,cf,hf,kg,Sr,Jc,ke,Kt,Hg,kr,vp,ps,To,rt,Tn,Ra,Vs,di,Gi,Qc,Vi,Er,wr,uf,th,eh,nh,ih,sh,rh,Ms,Qn,Wi,fi,Ao,br,Tr,Ar,ms,gs,Fs,pa,Ro,Co,Us,Qe,Io,Gg,te,Ca,Ia,kt,Vg,ma,oh,kn,Wg,si,lh,Rr,Jn,ga,pn,re,Hr,Nn,Gr,ch,Xg,qg,pi,Yg,An,Xi,hh,Po,Lo,Ws,Ge,ff,Os,No,pf,Do,Fo,Uo,uh,Oo,mf,Bo,Dt,xa,gf,xf,$g,_f,ko,dh,Mf,fh,Pa,Vr,Si,yf,Zg,La,$i,Cr,vf,Ho,Sf,Jg,_a,Ma,$e,Bs,jg,Go,ys,Ef,ol,Wr,ll,cl,wf,ya,Vo,ph,bf,Xs,Tf,Af,Na,Da,Xr,Rf,Sh,Xo,qo,qs,Fa,Hn,Zi,Ua,Oa,Ae,Ba,Ne,vs,hl,Ei,vn,Ss,Sp,tx,ex,Gn,ul,Ji,Fn,ji,pe,dl,fl,wi,pl,ml,gl,xl,Vn,Qi,za,ts,_l,bi,es,ns,qr,yi,Ml,wp,Ti,qi,Eh,Yr,Ir,yl,ka,Ys,Ks,mh,Ff,Uf,Kr,Yo,Ko,Mi,Ha,xs,Of,Bf,rn,wh,Ga,bh,Va,$s,Th,is,ss,gh,Wa,Pr,Lr,$r,vl,au,lx,ou,cx,hx,ux,dx,fx,px,mx,Ah,Fe,jS,Rh,cu=da(()=>{zf=0,Ch=1,kf=2,Xa=1,Sl=2,Zr=3,Ai=0,on=1,ye=2,Zs=0,Jr=1,Ih=2,Ph=3,Lh=4,Hf=5,Js=100,Gf=101,Vf=102,Wf=103,Xf=104,qf=200,Yf=201,Kf=202,$f=203,Nh=204,Dh=205,Zf=206,Jf=207,jf=208,Qf=209,tp=210,ep=211,np=212,ip=213,sp=214,Jo=0,jo=1,Qo=2,Dr=3,tl=4,el=5,nl=6,il=7,qa=0,rp=1,ap=2,Ri=0,Fh=1,Uh=2,Oh=3,Bh=4,zh=5,kh=6,Hh=7,xh="attached",op="detached",Gh=300,js=301,jr=302,El=303,wl=304,mn=1e3,yn=1001,Fr=1002,Ke=1003,bl=1004,Qs=1005,ze=1006,Qr=1007,ai=1008,xn=1009,Vh=1010,Wh=1011,ta=1012,Tl=1013,mi=1014,ti=1015,gi=1016,Al=1017,Rl=1018,tr=1020,Xh=35902,qh=35899,Yh=1021,Kh=1022,Wn=1023,Ki=1026,rs=1027,Cl=1028,Il=1029,Ci=1030,Pl=1031,Ll=1033,Ya=33776,Ka=33777,$a=33778,Za=33779,Nl=35840,Dl=35841,Fl=35842,Ul=35843,Ol=36196,Bl=37492,zl=37496,kl=37488,Hl=37489,Ja=37490,Gl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Kl=37813,$l=37814,Zl=37815,Jl=37816,jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,ac=36283,oc=36284,ja=36285,lc=36286,ks=2300,Hs=2301,$o=2302,_h=2303,Mh=2400,yh=2401,vh=2402,lp=2500,$h=0,Qa=1,ea=2,cp=3200,na=0,hp=1,Un="",Le="srgb",Dn="srgb-linear",wa="linear",Ce="srgb",Zo=7680,up=519,dp=512,fp=513,pp=514,Zh=515,mp=516,gp=517,Jh=518,jh=519,Qh=35044,tu="300 es",ri=2e3,Ur=2001;jd={},Br=null;yp={[Jo]:Jo,[Qo]:nl,[tl]:tl,[Dr]:el,[jo]:jo,[nl]:Qo,[il]:il,[el]:Dr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,Sa=Math.PI/180,Gs=180/Math.PI;er={DEG2RAD:Sa,RAD2DEG:Gs,generateUUID:Ii,clamp:me,euclideanModulo:eu,mapLinear:xg,inverseLerp:_g,lerp:Ea,damp:Mg,pingpong:yg,smoothstep:vg,smootherstep:Sg,randInt:Eg,randFloat:wg,randFloatSpread:bg,seededRandom:Tg,degToRad:Ag,radToDeg:Rg,isPowerOfTwo:Cg,ceilPowerOfTwo:Ig,floorPowerOfTwo:nu,setQuaternionFromProperEuler:Pg,normalize:su,denormalize:iu},$t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Me=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*M;g<0&&(d=-d,f=-f,p=-p,M=-M,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+M*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new B,tf=new Me,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],M=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*M+o*_+l*S,r[3]=a*g+o*y+l*E,r[6]=a*m+o*v+l*x,r[1]=c*M+h*_+u*S,r[4]=c*g+h*y+u*E,r[7]=c*m+h*v+u*x,r[2]=d*M+f*_+p*S,r[5]=d*g+f*y+p*E,r[8]=d*m+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return t[0]=u*M,t[1]=(s*c-h*i)*M,t[2]=(o*i-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(i*l-c*e)*M,t[8]=(a*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return zs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return zs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new ee,ef=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);de=Lg();sl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Or("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Yi(e[i]/255)*255):e[i]=Yi(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ng=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Dg=0,Zc=new B,an=class n extends vi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=yn,s=yn,r=ze,a=ai,o=Wn,l=xn,c=n.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ii(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mn:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mn:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Gh;an.DEFAULT_ANISOTROPY=1;Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,S=(m+1)/2,E=(h+d)/4,x=(u+M)/4,w=(p+g)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-M)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends vi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends rl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ta=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},al=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Yt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,M,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),a=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,M=c*u;e[0]=d+M*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,M=c*u;e[0]=d-M*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,M=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fg,t,Ug)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),fs.crossVectors(i,Zn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),fs.crossVectors(i,Zn)),fs.normalize(),wo.crossVectors(Zn,fs),s[0]=fs.x,s[4]=wo.x,s[8]=Zn.x,s[1]=fs.y,s[5]=wo.y,s[9]=Zn.y,s[2]=fs.z,s[6]=wo.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],M=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],S=i[15],E=s[0],x=s[4],w=s[8],P=s[12],T=s[1],C=s[5],R=s[9],N=s[13],b=s[2],D=s[6],U=s[10],O=s[14],V=s[3],G=s[7],q=s[11],j=s[15];return r[0]=a*E+o*T+l*b+c*V,r[4]=a*x+o*C+l*D+c*G,r[8]=a*w+o*R+l*U+c*q,r[12]=a*P+o*N+l*O+c*j,r[1]=h*E+u*T+d*b+f*V,r[5]=h*x+u*C+d*D+f*G,r[9]=h*w+u*R+d*U+f*q,r[13]=h*P+u*N+d*O+f*j,r[2]=p*E+M*T+g*b+m*V,r[6]=p*x+M*C+g*D+m*G,r[10]=p*w+M*R+g*U+m*q,r[14]=p*P+M*N+g*O+m*j,r[3]=_*E+y*T+v*b+S*V,r[7]=_*x+y*C+v*D+S*G,r[11]=_*w+y*R+v*U+S*q,r[15]=_*P+y*N+v*O+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],M=t[7],g=t[11],m=t[15],_=l*f-c*d,y=o*f-c*u,v=o*d-l*u,S=a*f-c*h,E=a*d-l*h,x=a*u-o*h;return e*(M*_-g*y+m*v)-i*(p*_-g*S+m*E)+s*(p*y-M*S+m*x)-r*(p*v-M*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],M=t[13],g=t[14],m=t[15],_=e*o-i*a,y=e*l-s*a,v=e*c-r*a,S=i*l-s*o,E=i*c-r*o,x=s*c-r*l,w=h*M-u*p,P=h*g-d*p,T=h*m-f*p,C=u*g-d*M,R=u*m-f*M,N=d*m-f*g,b=_*N-y*R+v*C+S*T-E*P+x*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/b;return t[0]=(o*N-l*R+c*C)*D,t[1]=(s*R-i*N-r*C)*D,t[2]=(M*x-g*E+m*S)*D,t[3]=(d*E-u*x-f*S)*D,t[4]=(l*T-a*N-c*P)*D,t[5]=(e*N-s*T+r*P)*D,t[6]=(g*v-p*x-m*y)*D,t[7]=(h*x-d*v+f*y)*D,t[8]=(a*R-o*T+c*w)*D,t[9]=(i*T-e*R-r*w)*D,t[10]=(p*E-M*v+m*_)*D,t[11]=(u*v-h*E-f*_)*D,t[12]=(o*P-a*C-l*w)*D,t[13]=(e*C-i*P+s*w)*D,t[14]=(M*y-p*S-g*_)*D,t[15]=(h*S-u*y+d*_)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,M=a*h,g=a*u,m=o*u,_=l*c,y=l*h,v=l*u,S=i.x,E=i.y,x=i.z;return s[0]=(1-(M+m))*S,s[1]=(f+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+y)*x,s[9]=(g-_)*x,s[10]=(1-(d+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),l=yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let c=1/a,h=1/o,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,M;if(l)p=r/(a-r),M=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,M;if(l)p=1/(a-r),M=a/(a-r);else if(o===ri)p=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},yr=new B,ui=new Yt,Fg=new B(0,0,0),Ug=new B(1,1,1),fs=new B,wo=new B,Zn=new B,sf=new Yt,rf=new Me,gn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,af=new B,vr=new Me,Hi=new Yt,bo=new B,fa=new B,Bg=new B,zg=new Me,of=new B(1,0,0),lf=new B(0,1,0),cf=new B(0,0,1),hf={type:"added"},kg={type:"removed"},Sr={type:"childadded",child:null},Jc={type:"childremoved",child:null},ke=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new gn,i=new Me,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ee}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(lf,t)}rotateZ(t){return this.rotateOnAxis(cf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(lf,t)}translateZ(t){return this.translateOnAxis(cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bo.copy(t):bo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(fa,bo,this.up):Hi.lookAt(bo,fa,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Hi),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new B(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Kt=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,i),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},To={h:0,s:0,l:0};rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=eu(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=vp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return de.workingToColorSpace(Tn.copy(this),t),Math.round(me(Tn.r*255,0,255))*65536+Math.round(me(Tn.g*255,0,255))*256+Math.round(me(Tn.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Le){de.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+e,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ps),t.getHSL(To);let i=Ea(ps.h,To.h,e),s=Ea(ps.s,To.s,e),r=Ea(ps.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new rt;rt.NAMES=vp;Ra=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vs=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new B,Gi=new B,Qc=new B,Vi=new B,Er=new B,wr=new B,uf=new B,th=new B,eh=new B,nh=new B,ih=new Te,sh=new Te,rh=new Te,Ms=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Gi.subVectors(i,e),Qc.subVectors(t,e);let a=di.dot(di),o=di.dot(Gi),l=di.dot(Qc),c=Gi.dot(Gi),h=Gi.dot(Qc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,i),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Gi.subVectors(t,e),di.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),di.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Er.subVectors(s,i),wr.subVectors(r,i),th.subVectors(t,i);let l=Er.dot(th),c=wr.dot(th);if(l<=0&&c<=0)return e.copy(i);eh.subVectors(t,s);let h=Er.dot(eh),u=wr.dot(eh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Er,a);nh.subVectors(t,r);let f=Er.dot(nh),p=wr.dot(nh);if(p>=0&&f<=p)return e.copy(r);let M=f*c-l*p;if(M<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(wr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return uf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(uf,o);let m=1/(g+M+d);return a=M*m,o=d*m,e.copy(i).addScaledVector(Er,a).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ao.copy(i.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pa),Ro.subVectors(this.max,pa),br.subVectors(t.a,pa),Tr.subVectors(t.b,pa),Ar.subVectors(t.c,pa),ms.subVectors(Tr,br),gs.subVectors(Ar,Tr),Fs.subVectors(br,Ar);let e=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Fs.z,Fs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Fs.z,0,-Fs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Fs.y,Fs.x,0];return!ah(e,br,Tr,Ar,Ro)||(e=[1,0,0,0,1,0,0,0,1],!ah(e,br,Tr,Ar,Ro))?!1:(Co.crossVectors(ms,gs),e=[Co.x,Co.y,Co.z],ah(e,br,Tr,Ar,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new B,new B,new B,new B,new B,new B,new B,new B],fi=new B,Ao=new Qn,br=new B,Tr=new B,Ar=new B,ms=new B,gs=new B,Fs=new B,pa=new B,Ro=new B,Co=new B,Us=new B;Qe=new B,Io=new $t,Gg=0,te=class extends vi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qh,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):iu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):su(t,this.array)}},Ca=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ia=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}},kt=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vg=new Qn,ma=new B,oh=new B,kn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(oh)),this.expandByPoint(ma.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wg=0,si=new Yt,lh=new ke,Rr=new B,Jn=new Qn,ga=new Qn,pn=new B,re=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mg(t)?Ia:Ca)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Jn.min,ga.min),Jn.expandByPoint(pn),pn.addVectors(Jn.max,ga.max),Jn.expandByPoint(pn)):(Jn.expandByPoint(ga.min),Jn.expandByPoint(ga.max))}Jn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),pn.add(Rr)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;let h=new B,u=new B,d=new B,f=new $t,p=new $t,M=new $t,g=new B,m=new B;function _(P,T,C){c[P]=c[T]=c[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,T),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),M.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),M.sub(f);let R=1/(p.x*M.y-M.x*p.y);isFinite(R)&&(g.copy(u).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-M.x).multiplyScalar(R),o[P].add(g),o[T].add(g),o[C].add(g),l[P].add(m),l[T].add(m),l[C].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,T=y.length;P<T;++P){let C=y[P],R=C.start,N=C.count;for(let b=R,D=R+N;b<D;b+=3)_(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let v=new B,S=new B,E=new B,x=new B;function w(P){E.fromBufferAttribute(s,P),x.copy(E);let T=o[P];v.copy(T),v.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(x,T);let R=S.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,R)}for(let P=0,T=i.count;P<T;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new te(d,h,u)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=df(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Nn=new B,Gr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):iu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):su(t,this.data.array)}},ch=new B,Xg=new B,qg=new ee,pi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ch.subVectors(i,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||qg.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yg=0,An=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Jr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Dh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zo,this.stencilZFail=Zo,this.stencilZPass=Zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xi=new B,hh=new B,Po=new B,Lo=new B,Ws=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hh.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Po),o=Lo.dot(this.direction),l=-Lo.dot(Po),c=Lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hh).addScaledVector(Po,d),f}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,M=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,y=i.z-a.z,v=Math.abs(l),S=Math.abs(c),E=Math.abs(h),x,w,P,T,C,R,N,b,D,U,O,V;if(v>=S&&v>=E?(P=l,R=u,D=p,V=m,l>=0?(x=c,w=h,T=d,C=f,N=M,b=g,U=_,O=y):(x=h,w=c,T=f,C=d,N=g,b=M,U=y,O=_)):S>=E?(P=c,R=d,D=M,V=_,c>=0?(x=h,w=l,T=f,C=u,N=g,b=p,U=y,O=m):(x=l,w=h,T=u,C=f,N=p,b=g,U=m,O=y)):(P=h,R=f,D=g,V=y,h>=0?(x=l,w=c,T=u,C=d,N=p,b=M,U=m,O=_):(x=c,w=l,T=d,C=u,N=M,b=p,U=_,O=m)),P===0)return null;let G=x/P,q=w/P,j=1/P,ct=T-G*R,Rt=C-q*R,$=N-G*D,ht=b-q*D,dt=U-G*V,Ct=O-q*V,Z=dt*ht-Ct*$,st=ct*Ct-Rt*dt,Ut=$*Rt-ht*ct;if(s){if(Z<0||st<0||Ut<0)return null}else if((Z<0||st<0||Ut<0)&&(Z>0||st>0||Ut>0))return null;let at=Z+st+Ut;if(at===0)return null;let ft=j*(Z*R+st*D+Ut*V);return(at>0?ft<0:ft>0)?null:this.at(ft/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ff=new Yt,Os=new Ws,No=new kn,pf=new B,Do=new B,Fo=new B,Uo=new B,uh=new B,Oo=new B,mf=new B,Bo=new B,Dt=class extends ke{constructor(t=new re,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(uh.fromBufferAttribute(u,t),a?Oo.addScaledVector(uh,h):Oo.addScaledVector(uh.sub(e),h))}e.add(Oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),No.copy(i.boundingSphere),No.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(No.containsPoint(Os.origin)===!1&&(Os.intersectSphere(No,pf)===null||Os.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Os.copy(t.ray).applyMatrix4(ff),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let E=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=zo(this,m,t,i,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=zo(this,a,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let E=v,x=v+1,w=v+2;s=zo(this,m,t,i,c,h,u,E,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=p,m=M;g<m;g+=3){let _=g,y=g+1,v=g+2;s=zo(this,a,t,i,c,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};xa=new Te,gf=new Te,xf=new Te,$g=new Te,_f=new Yt,ko=new B,dh=new kn,Mf=new Yt,fh=new Ws,Pa=class extends Dt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ko),this.boundingSphere.expandByPoint(ko)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(s),t.ray.intersectsSphere(dh)!==!1&&(Mf.copy(s).invert(),fh.copy(t.ray).applyMatrix4(Mf),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Te,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===op?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;gf.fromBufferAttribute(s.attributes.skinIndex,t),xf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(xa.copy(e),e.set(0,0,0,0)):(xa.set(e.x,e.y,e.z,1),e.set(0,0,0)),xa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=xf.getComponent(r);if(a!==0){let o=gf.getComponent(r);_f.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector($g.copy(xa).applyMatrix4(_f),a)}}return e.isVector4&&(e.w=xa.w),e.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends an{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ke,h=Ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yf=new Yt,Zg=new Yt,La=class n{constructor(t=[],e=[]){this.uuid=Ii(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Zg;yf.multiplyMatrices(o,e[r]),yf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Si(e,t,t,Wn,ti);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(zt("Skeleton: No bone found with UUID:",r),a=new Vr),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},$i=class extends te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new Yt,vf=new Yt,Ho=[],Sf=new Qn,Jg=new Yt,_a=new Dt,Ma=new kn,$e=class extends Dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Sf.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Ma.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),vf.multiplyMatrices(i,Cr),_a.matrixWorld=vf,_a.raycast(t,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Si(new Float32Array(s*this.count),s,this.count,Cl,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new kn,jg=new $t(.5,.5),Go=new B,ys=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],M=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-p,S-_).normalize(),s[1].setComponents(c+a,f+h,m+p,S+_).normalize(),s[2].setComponents(c+o,f+u,m+M,S+y).normalize(),s[3].setComponents(c-o,f-u,m-M,S-y).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,S-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,S-v).normalize(),e===ri)s[5].setComponents(c+l,f+d,m+g,S+v).normalize();else if(e===Ur)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=jg.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ef=new Yt,ol=class n{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ys),i[s].setFromProjectionMatrix(Ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Wr=class extends An{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ll=new B,cl=new B,wf=new Yt,ya=new Ws,Vo=new kn,ph=new B,bf=new B,Xs=class extends ke{constructor(t=new re,e=new Wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ll.fromBufferAttribute(e,s-1),cl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ll.distanceTo(cl);t.setAttribute("lineDistance",new kt(i,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;wf.copy(s).invert(),ya.copy(t.ray).applyMatrix4(wf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let M=f,g=p-1;M<g;M+=c){let m=h.getX(M),_=h.getX(M+1),y=Wo(this,t,ya,l,m,_,M);y&&e.push(y)}if(this.isLineLoop){let M=h.getX(p-1),g=h.getX(f),m=Wo(this,t,ya,l,M,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let M=f,g=p-1;M<g;M+=c){let m=Wo(this,t,ya,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=Wo(this,t,ya,l,p-1,f,p-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Tf=new B,Af=new B,Na=class extends Xs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Tf.fromBufferAttribute(e,s),Af.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Tf.distanceTo(Af);t.setAttribute("lineDistance",new kt(i,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Da=class extends Xs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rf=new Yt,Sh=new Ws,Xo=new kn,qo=new B,qs=class extends ke{constructor(t=new re,e=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;Rf.copy(s).invert(),Sh.copy(t.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,M=f;p<M;p++){let g=c.getX(p);qo.fromBufferAttribute(u,g),Cf(qo,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,M=f;p<M;p++)qo.fromBufferAttribute(u,p),Cf(qo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Fa=class extends an{constructor(t=[],e=js,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hn=class extends an{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends an{constructor(t,e,i=mi,s,r,a,o=Ke,l=Ke,c,h=Ki,u=1){if(h!==Ki&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ua=class extends Zi{constructor(t,e=mi,i=js,s,r,a=Ke,o=Ke,l,c=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ae=class n extends re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function p(M,g,m,_,y,v,S,E,x,w,P){let T=v/x,C=S/w,R=v/2,N=S/2,b=E/2,D=x+1,U=w+1,O=0,V=0,G=new B;for(let q=0;q<U;q++){let j=q*C-N;for(let ct=0;ct<D;ct++){let Rt=ct*T-R;G[M]=Rt*_,G[g]=j*y,G[m]=b,c.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),u.push(ct/x),u.push(1-q/w),O+=1}}for(let q=0;q<w;q++)for(let j=0;j<x;j++){let ct=d+j+D*q,Rt=d+j+D*(q+1),$=d+(j+1)+D*(q+1),ht=d+(j+1)+D*q;l.push(ct,Rt,ht),l.push(Rt,$,ht),V+=6}o.addGroup(f,V,P),f+=V,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ba=class n extends re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new $t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class n extends re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,M=[],g=i/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function _(){let v=new B,S=new B,E=0,x=(e-t)/i;for(let w=0;w<=r;w++){let P=[],T=w/r,C=T*(e-t)+t;for(let R=0;R<=s;R++){let N=R/s,b=N*l+o,D=Math.sin(b),U=Math.cos(b);S.x=C*D,S.y=-T*i+g,S.z=C*U,u.push(S.x,S.y,S.z),v.set(D,x,U).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-T),P.push(p++)}M.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let T=M[P][w],C=M[P+1][w],R=M[P+1][w+1],N=M[P][w+1];(t>0||P!==0)&&(h.push(T,C,N),E+=3),(e>0||P!==r-1)&&(h.push(C,R,N),E+=3)}c.addGroup(m,E,0),m+=E}function y(v){let S=p,E=new $t,x=new B,w=0,P=v===!0?t:e,T=v===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let C=p;for(let R=0;R<=s;R++){let b=R/s*l+o,D=Math.cos(b),U=Math.sin(b);x.x=P*U,x.y=g*T,x.z=P*D,u.push(x.x,x.y,x.z),d.push(0,T,0),E.x=D*.5+.5,E.y=U*.5*T+.5,f.push(E.x,E.y),p++}for(let R=0;R<s;R++){let N=S+R,b=C+R;v===!0?h.push(b,b+1,N):h.push(b+1,b,N),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class n extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new B,v=new B,S=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],S),l(y,v,S,_)}function l(_,y,v,S){let E=S+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let P=_.clone().lerp(v,w/E),T=y.clone().lerp(v,w/E),C=E-w;for(let R=0;R<=C;R++)R===0&&w===E?x[w][R]=P:x[w][R]=P.clone().lerp(T,R/C)}for(let w=0;w<E;w++)for(let P=0;P<2*(E-w)-1;P++){let T=Math.floor(P/2);P%2===0?(d(x[w][T+1]),d(x[w+1][T]),d(x[w][T])):(d(x[w][T+1]),d(x[w+1][T+1]),d(x[w+1][T]))}}function c(_){let y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new B;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],v=a[_+2],S=a[_+4],E=Math.max(y,v,S),x=Math.min(y,v,S);E>.9&&x<.1&&(y<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let _=new B,y=new B,v=new B,S=new B,E=new $t,x=new $t,w=new $t;for(let P=0,T=0;P<r.length;P+=9,T+=6){_.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),E.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),S.copy(_).add(y).add(v).divideScalar(3);let C=g(S);M(E,T+0,_,C),M(x,T+2,y,C),M(w,T+4,v,C)}}function M(_,y,v,S){S<0&&_.x===1&&(a[y]=_.x-1),v.x===0&&v.z===0&&(a[y]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Ei=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vn=class n extends re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],M=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let y=0;y<c;y++){let v=y*u-r;p.push(v,-_,0),M.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),E=_+1+c*m;f.push(y,v,E),f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(M,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ss=class n extends re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new B,d=new B,f=[],p=[],M=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=a+y*o,S=t*Math.cos(v),E=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let P=w/e,T=s+P*r;u.x=-E*Math.cos(T),u.y=S,u.z=E*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),g.push(P+x,1-y),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let y=h[m][_+1],v=h[m][_],S=h[m+1][_],E=h[m+1][_+1];(m!==0||a>0)&&f.push(y,v,E),(m!==i-1||l<Math.PI)&&f.push(v,S,E)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(M,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};Sp={clone:nr,merge:Rn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends Ji{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){zs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ji=class extends An{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pe=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=na,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=qa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dl=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-i;break;case vh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,l=2*i-e;break;case vh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),M=p*p,g=M*p,m=-d*g+2*d*M-d*p,_=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*M+.5*p,v=f*g-f*M;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[c+S]+y*a[l+S]+v*a[u+S];return r}},ml=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},gl=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends wi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),M=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let M=a[c+p],g=a[l+p],m=f*d+p*2,_=u[m],y=u[m+1],v=t*d+p*2,S=h[v],E=h[v+1],x=rx(i,e,_,S,s);r[p]=Ep(x,M,y,E,g)}return r}};Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),va(t.settings)&&(i.settings={inTangents:_s(t.settings.inTangents,Array),outTangents:_s(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case Hs:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case _h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;va(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;va(this.settings)&&(Nf(this.settings.inTangents,t),Nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let M=e[u+p];if(M!==e[d+p]||M!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Hs;Qi=class extends Vn{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ks;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;za=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};za.prototype.ValueTypeName="color";ts=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};ts.prototype.ValueTypeName="number";_l=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Me.slerpFlat(r,0,a,c-o,a,c,l);return r}},bi=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;es=class extends Vn{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ks;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;ns=class extends Vn{constructor(t,e,i,s){super(t,e,i,s)}};ns.prototype.ValueTypeName="vector";qr=class{constructor(t="",e=-1,i=[],s=lp){this.name=t,this.tracks=i,this.duration=e,this.blendMode=s,this.uuid=Ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],i=t.tracks,s=1/(t.fps||1);for(let a=0,o=i.length;a!==o;++a)e.push(ox(i[a]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],i=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=i.length;r!==a;++r)e.push(Vn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(t,e,i,s){let r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=nx(l);l=Pf(l,1,h),c=Pf(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ts(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,a)}static findByName(t,e){let i=t;if(!Array.isArray(t)){let s=t;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===e)return i[s];return null}static CreateClipsFromMorphTargetSequences(t,e,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){let c=t[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],e,i));return a}resetDuration(){let t=this.tracks,e=0;for(let i=0,s=t.length;i!==s;++i){let r=this.tracks[i];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let i=0;i<this.tracks.length;i++)t.push(this.tracks[i].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};yi={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Df(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Df(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};Ml=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Ml,Ti=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ti.DEFAULT_MATERIAL_NAME="__DEFAULT";qi={},Eh=class extends Error{constructor(t,e){super(t),this.response=e}},Yr=class extends Ti{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=yi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(qi[t]!==void 0){qi[t].push({onLoad:e,onProgress:i,onError:s});return}qi[t]=[],qi[t].push({onLoad:e,onProgress:i,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=qi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,M=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{M+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:M,total:f});for(let E=0,x=h.length;E<x;E++){let w=h[E];w.onProgress&&w.onProgress(S)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Eh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${t}`,c);let h=qi[t];delete qi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=qi[t];if(h===void 0)throw this.manager.itemError(t),c;delete qi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ir=new WeakMap,yl=class extends Ti{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ir.get(a);u===void 0&&(u=[],Ir.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Or("img");function l(){h(),e&&e(this);let u=Ir.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),yi.remove(`image:${t}`);let d=Ir.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},ka=class extends Ti{constructor(t){super(t)}load(t,e,i,s){let r=new an,a=new yl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ys=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Ys{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mh=new Yt,Ff=new B,Uf=new B,Kr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new B,Ko=new Me,Mi=new B,Ha=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Ko,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Ko,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Yo,Ko,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Ko,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new B,Of=new $t,Bf=new $t,rn=class extends Ha{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wh=class extends Kr{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Gs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ga=class extends Ys{constructor(t,e,i=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new wh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},bh=class extends Kr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Va=class extends Ys{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},$s=class extends Ha{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends Kr{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ss=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},gh=new WeakMap,Wa=class extends Ti{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,i,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=yi.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{gh.has(a)===!0?(s&&s(gh.get(a)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),gh.set(l,c),yi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});yi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Pr=-90,Lr=1,$r=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Pr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new rn(Pr,Lr,t,e);r.layers=this.layers,this.add(r);let a=new rn(Pr,Lr,t,e);a.layers=this.layers,this.add(a);let o=new rn(Pr,Lr,t,e);o.layers=this.layers,this.add(o);let l=new rn(Pr,Lr,t,e);l.layers=this.layers,this.add(l);let c=new rn(Pr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},au="\\[\\]\\.:\\/",lx=new RegExp("["+au+"]","g"),ou="[^"+au+"]",cx="[^"+au.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",ou),ux=/(WCOD+)?/.source.replace("WCOD",cx),dx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),px=new RegExp("^"+hx+ux+dx+fx+"$"),mx=["material","materials","bones","map"],Ah=class{constructor(t,e,i){let s=i||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(t){let e=px.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Ah;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];jS=new Float32Array(1),Rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function qp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yx(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],M=u[f];M.start<=p.start+p.count+1?p.count=Math.max(p.count,M.start+M.count-p.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let M=u[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function ey(n,t,e,i,s,r){let a=new rt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let v=_.backgroundBlurriness>0;y=t.get(y,v)}return y}function p(_){let y=!1,v=f(_);v===null?g(a,o):v&&v.isColor&&(g(v,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(_,y){let v=f(y);v&&v.isCubeTexture?(c===void 0&&(c=new Dt(new Ae(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:nr(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=de.getTransfer(v.colorSpace)!==Ce,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new vn(2,2),new Gn({name:"BackgroundMaterial",uniforms:nr(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=de.getTransfer(v.colorSpace)!==Ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(hc,ru(n)),e.buffers.color.setClear(hc.r,hc.g,hc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:M,dispose:m}}function ny(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,R,N,b,D){let U=!1,O=u(C,b,N,R);r!==O&&(r=O,c(r.object)),U=f(C,b,N,D),U&&p(C,b,N,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(C,R,N,b),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,R,N,b){let D=b.wireframe===!0,U=i[R.id];U===void 0&&(U={},i[R.id]=U);let O=C.isInstancedMesh===!0?C.id:0,V=U[O];V===void 0&&(V={},U[O]=V);let G=V[N.id];G===void 0&&(G={},V[N.id]=G);let q=G[D];return q===void 0&&(q=d(l()),G[D]=q),q}function d(C){let R=[],N=[],b=[];for(let D=0;D<e;D++)R[D]=0,N[D]=0,b[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:b,object:C,attributes:{},index:null}}function f(C,R,N,b){let D=r.attributes,U=R.attributes,O=0,V=N.getAttributes();for(let G in V)if(V[G].location>=0){let j=D[G],ct=U[G];if(ct===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor)),j===void 0||j.attribute!==ct||ct&&j.data!==ct.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function p(C,R,N,b){let D={},U=R.attributes,O=0,V=N.getAttributes();for(let G in V)if(V[G].location>=0){let j=U[G];j===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let ct={};ct.attribute=j,j&&j.data&&(ct.data=j.data),D[G]=ct,O++}r.attributes=D,r.attributesNum=O,r.index=b}function M(){let C=r.newAttributes;for(let R=0,N=C.length;R<N;R++)C[R]=0}function g(C){m(C,0)}function m(C,R){let N=r.newAttributes,b=r.enabledAttributes,D=r.attributeDivisors;N[C]=1,b[C]===0&&(n.enableVertexAttribArray(C),b[C]=1),D[C]!==R&&(n.vertexAttribDivisor(C,R),D[C]=R)}function _(){let C=r.newAttributes,R=r.enabledAttributes;for(let N=0,b=R.length;N<b;N++)R[N]!==C[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function y(C,R,N,b,D,U,O){O===!0?n.vertexAttribIPointer(C,R,N,D,U):n.vertexAttribPointer(C,R,N,b,D,U)}function v(C,R,N,b){M();let D=b.attributes,U=N.getAttributes(),O=R.defaultAttributeValues;for(let V in U){let G=U[V];if(G.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){let j=q.normalized,ct=q.itemSize,Rt=t.get(q);if(Rt===void 0)continue;let $=Rt.buffer,ht=Rt.type,dt=Rt.bytesPerElement,Ct=ht===n.INT||ht===n.UNSIGNED_INT||q.gpuType===Tl;if(q.isInterleavedBufferAttribute){let Z=q.data,st=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Ut=q.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)m(G.location+at,Z.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let at=0;at<G.locationSize;at++)g(G.location+at);n.bindBuffer(n.ARRAY_BUFFER,$);for(let at=0;at<G.locationSize;at++)y(G.location+at,ct/G.locationSize,ht,j,st*dt,(Ut+ct/G.locationSize*at)*dt,Ct)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)m(G.location+Z,q.meshPerAttribute);C.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<G.locationSize;Z++)g(G.location+Z);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Z=0;Z<G.locationSize;Z++)y(G.location+Z,ct/G.locationSize,ht,j,ct*dt,ct/G.locationSize*Z*dt,Ct)}}else if(O!==void 0){let j=O[V];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(G.location,j);break;case 3:n.vertexAttrib3fv(G.location,j);break;case 4:n.vertexAttrib4fv(G.location,j);break;default:n.vertexAttrib1fv(G.location,j)}}}}_()}function S(){P();for(let C in i){let R=i[C];for(let N in R){let b=R[N];for(let D in b){let U=b[D];for(let O in U)h(U[O].object),delete U[O];delete b[D]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let R=i[C.id];for(let N in R){let b=R[N];for(let D in b){let U=b[D];for(let O in U)h(U[O].object),delete U[O];delete b[D]}}delete i[C.id]}function x(C){for(let R in i){let N=i[R];for(let b in N){let D=N[b];if(D[C.id]===void 0)continue;let U=D[C.id];for(let O in U)h(U[O].object),delete U[O];delete D[C.id]}}}function w(C){for(let R in i){let N=i[R],b=C.isInstancedMesh===!0?C.id:0,D=N[b];if(D!==void 0){for(let U in D){let O=D[U];for(let V in O)h(O[V].object),delete O[V];delete D[U]}delete N[b],Object.keys(N).length===0&&delete i[R]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:g,disableUnusedAttributes:_}}function iy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xn&&x!==ti&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:E}}function ry(n){let t=this,e=null,i=0,s=!1,r=!1,a=new pi,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,v=m.clippingState||null;l.value=v,v=h(p,d,y,f);for(let S=0;S!==y;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let M=u!==null?u.length:0,g=null;if(M!==0){if(g=l.value,p!==!0||g===null){let m=f+M*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==M;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Tp(n,t,e){return new no(n,{minFilter:ai,generateMipmaps:t,type:gi,colorSpace:Dn,depthBuffer:e})}function io(n,t,e){return new Gn({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:on,blending:Zs,depthTest:!1,depthWrite:!1})}function uy(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kp}u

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
	`)}function dy(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function fy(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oy}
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
	`)}function Ap(){return io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rp(){return io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function py(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===El||f===wl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let M=new no(p.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===El||f===wl,M=f===js||f===jr;if(p||M){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new sa(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||M&&_&&l(_)?(i===null&&(i=new sa(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===El?d.mapping=js:f===wl&&(d.mapping=jr),d}function l(d){let f=0,p=6;for(let M=0;M<p;M++)d[M]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function my(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&zs("WebGLRenderer: "+i+" extension not supported."),s}}}function gy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(t.remove(M),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(p){let M=p.attributes;for(let g in M)t.update(M[g],n.ARRAY_BUFFER)}function u(p){let M=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=M!==null?M.array.length:g.array.length/3-1,y=g.count>=65535?Ia:Ca,v=new y(Math.ceil(_/3)*6,1),S=v.array;if(M!==null){let x=M.array;m=M.version;for(let w=0,P=0;w<_;w+=3){let T=x[w+0],C=x[w+1],R=x[w+2];S[P++]=T,S[P++]=C,S[P++]=C,S[P++]=R,S[P++]=R,S[P++]=T}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let P=x+0,T=x+1,C=x+2;S[w++]=P,S[w++]=T,S[w++]=T,S[w++]=C,S[w++]=C,S[w++]=P}}v.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function d(p){let M=r.get(p);if(M){let g=p.index;g!==null&&M.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let M=s[p].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function xy(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let M=0;for(let g=0;g<f;g++)M+=d[g];e.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function My(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),M===!0&&(y=3);let v=o.attributes.position.count*y,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*u),x=new Ta(E,v,S,u);x.type=ti,x.needsUpdate=!0;let w=y*4;for(let T=0;T<u;T++){let C=g[T],R=m[T],N=_[T],b=v*S*4*T;for(let D=0;D<C.count;D++){let U=D*w;f===!0&&(s.fromBufferAttribute(C,D),E[b+U+0]=s.x,E[b+U+1]=s.y,E[b+U+2]=s.z,E[b+U+3]=0),p===!0&&(s.fromBufferAttribute(R,D),E[b+U+4]=s.x,E[b+U+5]=s.y,E[b+U+6]=s.z,E[b+U+7]=0),M===!0&&(s.fromBufferAttribute(N,D),E[b+U+8]=s.x,E[b+U+9]=s.y,E[b+U+10]=s.z,E[b+U+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new $t(v,S)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function yy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Sy(n,t,e,i,s,r){let a=new jn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new re;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Dt(h,u),f=new $s(-1,1,1,-1,0,1),p=null,M=null,g=!1,m,_=null,y=[],v=!1;this.setSize=function(S,E){a.setSize(S,E),o!==null&&o.setSize(S,E),l!==null&&l.setSize(S,E);for(let x=0;x<y.length;x++){let w=y[x];w.setSize&&w.setSize(S,E)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let E=a.width,x=a.height;y.length>0&&o===null&&(o=new jn(E,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(E,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Zi(E,x),r===!0&&(c.format=rs,c.type=tr)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){let T=y[P];T.setSize&&T.setSize(E,x),w&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(S,E){if(g||S.toneMapping===Ri&&y.length===0)return!1;if(_=E,E!==null){let x=E.width,w=E.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ri,!0},this.hasRenderPass=function(){return v},this.end=function(S,E){S.toneMapping=m,g=!0;let x=a,w=o;for(let P=0;P<y.length;P++){let T=y[P];T.enabled!==!1&&(T.render(S,w,x,E),T.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,u.defines={},de.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let P=vy[M];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function ra(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function fc(n,t){let e=Ip[t];e===void 0&&(e=new Int32Array(t),Ip[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function Ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Np.set(i),n.uniformMatrix2fv(this.addr,!1,Np),cn(e,i)}}function Ry(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Lp.set(i),n.uniformMatrix3fv(this.addr,!1,Lp),cn(e,i)}}function Cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Pp.set(i),n.uniformMatrix4fv(this.addr,!1,Pp),cn(e,i)}}function Iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function Dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function pc(n){return n.version===0&&(n.compareFunction=jh,n.needsUpdate=!0),n}function By(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pc(Jp):r=Zp,e.setTexture2D(t||r,s)}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||tm,s)}function ky(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pc(jp):r=em,e.setTextureCube(t||r,s)}function Hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qp,s)}function Gy(n){switch(n){case 5126:return Ey;case 35664:return wy;case 35665:return by;case 35666:return Ty;case 35674:return Ay;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Dy;case 36294:return Fy;case 36295:return Uy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Hy}}function Vy(n,t){n.uniform1fv(this.addr,t)}function Wy(n,t){let e=ra(t,this.size,2);n.uniform2fv(this.addr,e)}function Xy(n,t){let e=ra(t,this.size,3);n.uniform3fv(this.addr,e)}function qy(n,t){let e=ra(t,this.size,4);n.uniform4fv(this.addr,e)}function Yy(n,t){let e=ra(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ky(n,t){let e=ra(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $y(n,t){let e=ra(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zy(n,t){n.uniform1iv(this.addr,t)}function Jy(n,t){n.uniform2iv(this.addr,t)}function jy(n,t){n.uniform3iv(this.addr,t)}function Qy(n,t){n.uniform4iv(this.addr,t)}function tv(n,t){n.uniform1uiv(this.addr,t)}function ev(n,t){n.uniform2uiv(this.addr,t)}function nv(n,t){n.uniform3uiv(this.addr,t)}function iv(n,t){n.uniform4uiv(this.addr,t)}function sv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=pc(Jp):a=Zp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function rv(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tm,r[a])}function av(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pc(jp):a=em;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ov(n,t,e){let i=this.cache,s=t.length,r=fc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qp,r[a])}function lv(n){switch(n){case 5126:return Vy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Ky;case 35676:return $y;case 5124:case 35670:return Zy;case 35667:case 35671:return Jy;case 35668:case 35672:return jy;case 35669:case 35673:return Qy;case 5125:return tv;case 36294:return ev;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}function Dp(n,t){n.seq.push(t),n.map[t.id]=t}function cv(n,t,e){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dp(e,c===void 0?new du(o,n,t):new fu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new pu(o),Dp(e,u)),e=u}}}function Fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function dv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function fv(n){de._getMatrix(Up,de.workingColorSpace,n);let t=`mat3( ${Up.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case wa:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Op(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dv(n.getShaderSource(t),o)}else return r}function pv(n,t){let e=fv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function gv(n,t){let e=mv[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xv(){de.getLuminanceCoefficients(uc);let n=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function Mv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function eo(n){return n!==""}function Bp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function mu(n){return n.replace(vv,Sv)}function Sv(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}function kp(n){return n.replace(Ev,wv)}function wv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tv(n){return bv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Rv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Iv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[n.combine]||"ENVMAP_BLENDING_NONE"}function Pv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rv(e),u=Iv(e),d=_v(e),f=Mv(r),p=s.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(M=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[Hp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?he.tonemapping_pars_fragment:"",e.toneMapping!==Ri?gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,pv("linearToOutputTexel",e.outputColorSpace),xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=mu(a),a=Bp(a,e),a=zp(a,e),o=mu(o),o=Bp(o,e),o=zp(o,e),a=kp(a),o=kp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+M+a,y=m+g+o,v=Fp(s,s.VERTEX_SHADER,_),S=Fp(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(T){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(S)||"",b=C.trim(),D=R.trim(),U=N.trim(),O=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,S);else{let G=Op(s,v,"vertex"),q=Op(s,S,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+G+`
`+q)}else b!==""?zt("WebGLProgram: Program Info Log:",b):(D===""||U==="")&&(V=!1);V&&(T.diagnostics={runnable:O,programLog:b,vertexShader:{log:D,prefix:M},fragmentShader:{log:U,prefix:g}})}s.deleteShader(v),s.deleteShader(S),x=new ia(s,p),w=yv(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,hv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}function Nv(n){return n===Ci||n===Ja||n===ja}function Dv(n,t,e,i,s,r){let a=new Aa,o=new gu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,P,T,C,R){let N=T.fog,b=C.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||D,U),V=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,j=q!==void 0?q.length:0,ct=0;b.morphAttributes.position!==void 0&&(ct=1),b.morphAttributes.normal!==void 0&&(ct=2),b.morphAttributes.color!==void 0&&(ct=3);let Rt,$,ht,dt;if(V){let Et=Li[V];Rt=Et.vertexShader,$=Et.fragmentShader}else{Rt=x.vertexShader,$=x.fragmentShader;let Et=o.getVertexShaderStage(x),Pe=o.getFragmentShaderStage(x);o.update(x,Et,Pe),ht=Et.id,dt=Pe.id}let Ct=n.getRenderTarget(),Z=n.state.buffers.depth.getReversed(),st=C.isInstancedMesh===!0,Ut=C.isBatchedMesh===!0,at=!!x.map,ft=!!x.matcap,At=!!O,Tt=At&&O.isPMREMTexture===!0,Qt=!!x.aoMap,Zt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,Ee=!!x.displacementMap,we=!!x.emissiveMap,ae=!!x.metalnessMap,Jt=!!x.roughnessMap,le=x.anisotropy>0,k=x.clearcoat>0,ne=x.diffuseRoughness>0,ie=x.dispersion>0,ue=x.retroreflectivity>0,pt=x.iridescence>0,Mt=x.sheen>0,Ot=x.transmission>0,Gt=le&&!!x.anisotropyMap,F=k&&!!x.clearcoatMap,A=k&&!!x.clearcoatNormalMap,W=k&&!!x.clearcoatRoughnessMap,it=ne&&!!x.diffuseRoughnessMap,nt=pt&&!!x.iridescenceMap,mt=pt&&!!x.iridescenceThicknessMap,vt=Mt&&!!x.sheenColorMap,Q=Mt&&!!x.sheenRoughnessMap,tt=!!x.specularMap,xt=!!x.specularColorMap,z=!!x.specularIntensityMap,et=Ot&&!!x.transmissionMap,J=Ot&&!!x.thicknessMap,_t=!!x.gradientMap,lt=!!x.alphaMap,gt=x.alphaTest>0,Vt=!!x.alphaHash,ce=!!x.extensions,ot=Ri;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Wt=Tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,oe={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:$,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:dt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ut,batchingColor:Ut&&C._colorsTexture!==null,instancing:st,instancingColor:st&&C.instanceColor!==null,instancingMorph:st&&C.morphTexture!==null,outputColorSpace:Ct===null?n.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:at,matcap:ft,envMap:At,envMapMode:At&&O.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Wt.length-1:null,envMapSize:Tt?Wt[0].width:null,aoMap:Qt,lightMap:Zt,bumpMap:Xt,normalMap:qt,displacementMap:Ee,emissiveMap:we,normalMapObjectSpace:qt&&x.normalMapType===hp,normalMapTangentSpace:qt&&x.normalMapType===na,packedNormalMap:qt&&x.normalMapType===na&&Nv(x.normalMap.format),metalnessMap:ae,roughnessMap:Jt,anisotropy:le,anisotropyMap:Gt,clearcoat:k,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:ne,diffuseRoughnessMap:it,dispersion:ie,retroreflection:ue,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:mt,sheen:Mt,sheenColorMap:vt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:z,transmission:Ot,transmissionMap:et,thicknessMap:J,gradientMap:_t,opaque:x.transparent===!1&&x.blending===Jr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:gt,alphaHash:Vt,combine:x.combine,mapUv:at&&f(x.map.channel),aoMapUv:Qt&&f(x.aoMap.channel),lightMapUv:Zt&&f(x.lightMap.channel),bumpMapUv:Xt&&f(x.bumpMap.channel),normalMapUv:qt&&f(x.normalMap.channel),displacementMapUv:Ee&&f(x.displacementMap.channel),emissiveMapUv:we&&f(x.emissiveMap.channel),metalnessMapUv:ae&&f(x.metalnessMap.channel),roughnessMapUv:Jt&&f(x.roughnessMap.channel),anisotropyMapUv:Gt&&f(x.anisotropyMap.channel),clearcoatMapUv:F&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:xt&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:lt&&f(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(qt||le),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!b.attributes.uv&&(at||lt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:R.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:at&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Ce,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function M(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],P;if(w){let T=Li[w];P=Sp.clone(T.uniforms)}else P=x.uniforms;return P}function y(x,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new Pv(n,w,x,s),c.push(P),h.set(w,P)),P}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:E}}function Fv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Uv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,M,g,m){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:m},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=M,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function l(d,f,p,M,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(d,f,p,M,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(d,f,p,M,g,m){let _=o(d,f,p,M,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Uv),i.length>1&&i.sort(f||Gp),s.length>1&&s.sort(f||Gp)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ov(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vp,n.set(i,[a])):s>=r.length?(a=new Vp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new rt};break;case"SpotLight":e={position:new B,direction:new B,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function zv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function Hv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Gv(n){let t=new Bv,e=zv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new Yt,a=new Yt;function o(c){let h=0,u=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,p=0,M=0,g=0,m=0,_=0,y=0,v=0,S=0,E=0,x=0,w=0,P=0,T=0;c.sort(Hv);for(let R=0,N=c.length;R<N;R++){let b=c[R],D=b.color,U=b.intensity,O=b.distance,V=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ci?V=b.shadow.map.texture:V=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(b.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(b.sh.coefficients[G],U);T++}else if(b.isSunLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,j=e.get(b);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=V;let ct=q.getViewportCount();for(let Rt=0;Rt<ct;Rt++)i.sunShadowMatrix[M+Rt]=q.getMatrix(Rt),i.sunShadowCascade[M+Rt]=q._cascadeData[Rt];M+=ct,p++}i.sun[f]=G,f++}else if(b.isDirectionalLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,j=e.get(b);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=b.shadow.matrix,S++}i.directional[g]=G,g++}else if(b.isSpotLight){let G=t.get(b);G.position.setFromMatrixPosition(b.matrixWorld),G.color.copy(D).multiplyScalar(U),G.distance=O,G.coneCos=Math.cos(b.angle),G.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),G.decay=b.decay,i.spot[_]=G;let q=b.shadow;if(b.map&&(i.spotLightMap[w]=b.map,w++,q.updateMatrices(b),b.castShadow&&P++),i.spotLightMatrix[_]=q.matrix,b.castShadow){let j=e.get(b);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=V,x++}_++}else if(b.isRectAreaLight){let G=t.get(b);G.color.copy(D).multiplyScalar(U),G.halfWidth.set(b.width*.5,0,0),G.halfHeight.set(0,b.height*.5,0),i.rectArea[y]=G,y++}else if(b.isPointLight){let G=t.get(b);if(G.color.copy(b.color).multiplyScalar(b.intensity),G.distance=b.distance,G.decay=b.decay,b.castShadow){let q=b.shadow,j=e.get(b);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=b.shadow.matrix,E++}i.point[m]=G,m++}else if(b.isHemisphereLight){let G=t.get(b);G.skyColor.copy(b.color).multiplyScalar(U),G.groundColor.copy(b.groundColor).multiplyScalar(U),i.hemi[v]=G,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==y||C.hemiLength!==v||C.numSunShadows!==p||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=y,C.hemiLength=v,C.numSunShadows=p,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=T,i.version=kv++)}function l(c,h){let u=0,d=0,f=0,p=0,M=0,g=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let v=c[_];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=i.rectArea[M];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Wp(n){let t=new Gv(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wp(n),t.set(s,[o])):r>=a.length?(o=new Wp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Kv(n,t,e){let i=new ys,s=new $t,r=new $t,a=new Te,o=new dl,l=new fl,c={},h=e.maxTextureSize,u={[Ai]:on,[on]:Ai,[ye]:ye},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new re;p.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Dt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xa;let m=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Sl&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xa);let P=n.getRenderTarget(),T=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(D=>D.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,D=E.length;b<D;b++){let U=E[b],O=U.shadow;if(O===void 0){zt("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zr){if(U.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new jn(s.x,s.y,{format:Ci,type:gi,minFilter:ze,magFilter:ze,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Zi(s.x,s.y,ti),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Ki,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke}else U.isPointLight?(O.map=new no(s.x),O.map.depthTexture=new Ua(s.x,mi)):(O.map=new jn(s.x,s.y),O.map.depthTexture=new Zi(s.x,s.y,mi)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Ki,this.type===Xa?(O.map.depthTexture.compareFunction=G?Jh:Zh,O.map.depthTexture.minFilter=ze,O.map.depthTexture.magFilter=ze):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,w);let j=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let ct=0;ct<q;ct++){let Rt=O.getCamera(ct);if(U.isPointLight){let $=O.camera,ht=O.matrix,dt=U.distance||$.far;dt!==$.far&&($.far=dt,$.updateProjectionMatrix()),to.setFromMatrixPosition(U.matrixWorld),$.position.copy(to),uu.copy($.position),uu.add(qv[ct]),$.up.copy(Yv[ct]),$.lookAt(uu),$.updateMatrixWorld(),ht.makeTranslation(-to.x,-to.y,-to.z),Xp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Xp,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,ct),n.clear();else{ct===0&&(n.setRenderTarget(O.map),n.clear());let $=O.getViewport(ct);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),R.viewport(a)}i=O.getFrustum(ct),v(x,w,Rt,U,j,this.type)}O.isPointLightShadow!==!0&&this.type===Zr&&_(O,w),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,T,C)};function _(E,x){let w=t.update(M);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new jn(s.x,s.y,{format:Ci,type:gi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,d,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,f,M,null)}function y(E,x,w,P){let T=null,C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let R=T.uuid,N=x.uuid,b=c[R];b===void 0&&(b={},c[R]=b);let D=b[N];D===void 0&&(D=T.clone(),b[N]=D,x.addEventListener("dispose",S)),T=D}if(T.visible=x.visible,T.wireframe=x.wireframe,P===Zr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:u[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=n.properties.get(T);R.light=w}return T}function v(E,x,w,P,T,C){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===Zr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let b=t.update(E),D=E.material;if(Array.isArray(D)){let U=b.groups;for(let O=0,V=U.length;O<V;O++){let G=U[O],q=D[G.materialIndex];if(q&&q.visible){let j=y(E,q,P,C);E.onBeforeShadow(n,E,x,w,b,j,G),n.renderBufferDirect(w,null,b,j,E,G),E.onAfterShadow(n,E,x,w,b,j,G)}}}else if(D.visible){let U=y(E,D,P,C);E.onBeforeShadow(n,E,x,w,b,U,null),n.renderBufferDirect(w,null,b,U,E,null),E.onAfterShadow(n,E,x,w,b,U,null)}}let N=E.children;for(let b=0,D=N.length;b<D;b++)v(N[b],x,w,P,T,C)}function S(E){E.target.removeEventListener("dispose",S);for(let w in c){let P=c[w],T=E.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function $v(n,t){function e(){let z=!1,et=new Te,J=null,_t=new Te(0,0,0,0);return{setMask:function(lt){J!==lt&&!z&&(n.colorMask(lt,lt,lt,lt),J=lt)},setLocked:function(lt){z=lt},setClear:function(lt,gt,Vt,ce,ot){ot===!0&&(lt*=ce,gt*=ce,Vt*=ce),et.set(lt,gt,Vt,ce),_t.equals(et)===!1&&(n.clearColor(lt,gt,Vt,ce),_t.copy(et))},reset:function(){z=!1,J=null,_t.set(-1,0,0,0)}}}function i(){let z=!1,et=!1,J=null,_t=null,lt=null;return{setReversed:function(gt){if(et!==gt){let Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),et=gt;let ce=lt;lt=null,this.setClear(ce)}},getReversed:function(){return et},setTest:function(gt){gt?Z(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(gt){J!==gt&&!z&&(n.depthMask(gt),J=gt)},setFunc:function(gt){if(et&&(gt=yp[gt]),_t!==gt){switch(gt){case Jo:n.depthFunc(n.NEVER);break;case jo:n.depthFunc(n.ALWAYS);break;case Qo:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_t=gt}},setLocked:function(gt){z=gt},setClear:function(gt){lt!==gt&&(lt=gt,et&&(gt=1-gt),n.clearDepth(gt))},reset:function(){z=!1,J=null,_t=null,lt=null,et=!1}}}function s(){let z=!1,et=null,J=null,_t=null,lt=null,gt=null,Vt=null,ce=null,ot=null;return{setTest:function(Wt){z||(Wt?Z(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(Wt){et!==Wt&&!z&&(n.stencilMask(Wt),et=Wt)},setFunc:function(Wt,oe,Et){(J!==Wt||_t!==oe||lt!==Et)&&(n.stencilFunc(Wt,oe,Et),J=Wt,_t=oe,lt=Et)},setOp:function(Wt,oe,Et){(gt!==Wt||Vt!==oe||ce!==Et)&&(n.stencilOp(Wt,oe,Et),gt=Wt,Vt=oe,ce=Et)},setLocked:function(Wt){z=Wt},setClear:function(Wt){ot!==Wt&&(n.clearStencil(Wt),ot=Wt)},reset:function(){z=!1,et=null,J=null,_t=null,lt=null,gt=null,Vt=null,ce=null,ot=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],M=null,g=!1,m=null,_=null,y=null,v=null,S=null,E=null,x=null,w=new rt(0,0,0),P=0,T=!1,C=null,R=null,N=null,b=null,D=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let q=null,j={},ct=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),$=new Te().fromArray(ct),ht=new Te().fromArray(Rt);function dt(z,et,J,_t){let lt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(z,gt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<J;Vt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,_t,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(et+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return gt}let Ct={};Ct[n.TEXTURE_2D]=dt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ct[n.TEXTURE_CUBE_MAP]=dt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[n.TEXTURE_2D_ARRAY]=dt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ct[n.TEXTURE_3D]=dt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(n.DEPTH_TEST),a.setFunc(Dr),Xt(!1),qt(Ch),Z(n.CULL_FACE),Qt(Zs);function Z(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function st(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Ut(z,et){return d[z]!==et?(n.bindFramebuffer(z,et),d[z]=et,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=et),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=et),!0):!1}function at(z,et){let J=p,_t=!1;if(z){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let lt=z.textures;if(J.length!==lt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Vt=lt.length;gt<Vt;gt++)J[gt]=n.COLOR_ATTACHMENT0+gt;J.length=lt.length,_t=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,_t=!0);_t&&n.drawBuffers(J)}function ft(z){return M!==z?(n.useProgram(z),M=z,!0):!1}let At={[Js]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};At[Wf]=n.MIN,At[Xf]=n.MAX;let Tt={[qf]:n.ZERO,[Yf]:n.ONE,[Kf]:n.SRC_COLOR,[Nh]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[Zf]:n.DST_ALPHA,[$f]:n.ONE_MINUS_SRC_COLOR,[Dh]:n.ONE_MINUS_SRC_ALPHA,[Qf]:n.ONE_MINUS_DST_COLOR,[Jf]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function Qt(z,et,J,_t,lt,gt,Vt,ce,ot,Wt){if(z===Zs){g===!0&&(st(n.BLEND),g=!1);return}if(g===!1&&(Z(n.BLEND),g=!0),z!==Hf){if(z!==m||Wt!==T){if((_!==Js||S!==Js)&&(n.blendEquation(n.FUNC_ADD),_=Js,S=Js),Wt)switch(z){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",z);break}else switch(z){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ih:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ph:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",z);break}y=null,v=null,E=null,x=null,w.set(0,0,0),P=0,m=z,T=Wt}return}lt=lt||et,gt=gt||J,Vt=Vt||_t,(et!==_||lt!==S)&&(n.blendEquationSeparate(At[et],At[lt]),_=et,S=lt),(J!==y||_t!==v||gt!==E||Vt!==x)&&(n.blendFuncSeparate(Tt[J],Tt[_t],Tt[gt],Tt[Vt]),y=J,v=_t,E=gt,x=Vt),(ce.equals(w)===!1||ot!==P)&&(n.blendColor(ce.r,ce.g,ce.b,ot),w.copy(ce),P=ot),m=z,T=!1}function Zt(z,et){z.side===ye?st(n.CULL_FACE):Z(n.CULL_FACE);let J=z.side===on;et&&(J=!J),Xt(J),z.blending===Jr&&z.transparent===!1?Qt(Zs):Qt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let _t=z.stencilWrite;o.setTest(_t),_t&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),we(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(z){C!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),C=z)}function qt(z){z!==zf?(Z(n.CULL_FACE),z!==R&&(z===Ch?n.cullFace(n.BACK):z===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=z}function Ee(z){z!==N&&(O&&n.lineWidth(z),N=z)}function we(z,et,J){z?(Z(n.POLYGON_OFFSET_FILL),(b!==et||D!==J)&&(b=et,D=J,a.getReversed()&&(et=-et,J=-J),n.polygonOffset(et,J))):st(n.POLYGON_OFFSET_FILL)}function ae(z){z?Z(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Jt(z){z===void 0&&(z=n.TEXTURE0+U-1),q!==z&&(n.activeTexture(z),q=z)}function le(z,et,J){J===void 0&&(q===null?J=n.TEXTURE0+U-1:J=q);let _t=j[J];_t===void 0&&(_t={type:void 0,texture:void 0},j[J]=_t),(_t.type!==z||_t.texture!==et)&&(q!==J&&(n.activeTexture(J),q=J),n.bindTexture(z,et||Ct[z]),_t.type=z,_t.texture=et)}function k(){let z=j[q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ne(){try{n.compressedTexImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function ue(){try{n.texSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function pt(){try{n.texSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function Mt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function Gt(){try{n.texStorage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function F(){try{n.texStorage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function A(){try{n.texImage2D(...arguments)}catch(z){jt("WebGLState:",z)}}function W(){try{n.texImage3D(...arguments)}catch(z){jt("WebGLState:",z)}}function it(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function nt(z,et){u[z]!==et&&(n.pixelStorei(z,et),u[z]=et)}function mt(z){$.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function vt(z){ht.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ht.copy(z))}function Q(z,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let _t=J.get(z);_t===void 0&&(_t=n.getUniformBlockIndex(et,z.name),n.uniformBlockBinding(et,_t,_t),J.set(z,_t))}function tt(z,et,J){let lt=c.get(et).get(z);l[lt]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,J),l[lt]=J)}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,j={},d={},l={},f=new WeakMap,p=[],M=null,g=!1,m=null,_=null,y=null,v=null,S=null,E=null,x=null,w=new rt(0,0,0),P=0,T=!1,C=null,R=null,N=null,b=null,D=null,$.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:st,bindFramebuffer:Ut,drawBuffers:at,useProgram:ft,setBlending:Qt,setMaterial:Zt,setFlipSided:Xt,setCullFace:qt,setLineWidth:Ee,setPolygonOffset:we,setScissorTest:ae,activeTexture:Jt,bindTexture:le,unbindTexture:k,compressedTexImage2D:ne,compressedTexImage3D:ie,texImage2D:A,texImage3D:W,pixelStorei:nt,getParameter:it,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Gt,texStorage3D:F,texSubImage2D:ue,texSubImage3D:pt,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Ot,scissor:mt,viewport:vt,reset:xt}}function Zv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,M=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,A){return g?new OffscreenCanvas(F,A):Or("canvas")}function _(F,A,W){let it=1,nt=Gt(F);if((nt.width>W||nt.height>W)&&(it=W/Math.max(nt.width,nt.height)),it<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let mt=Math.floor(it*nt.width),vt=Math.floor(it*nt.height);d===void 0&&(d=m(mt,vt));let Q=A?m(mt,vt):d;return Q.width=mt,Q.height=vt,Q.getContext("2d").drawImage(F,0,0,mt,vt),zt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+mt+"x"+vt+")."),Q}else return"data"in F&&zt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),F;return F}function y(F){return F.generateMipmaps}function v(F){n.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(F,A,W,it,nt,mt=!1){if(F!==null){if(n[F]!==void 0)return n[F];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let vt;it&&(vt=t.get("EXT_texture_norm16"),vt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===n.RED&&(W===n.FLOAT&&(Q=n.R32F),W===n.HALF_FLOAT&&(Q=n.R16F),W===n.UNSIGNED_BYTE&&(Q=n.R8),W===n.UNSIGNED_SHORT&&vt&&(Q=vt.R16_EXT),W===n.SHORT&&vt&&(Q=vt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.R8UI),W===n.UNSIGNED_SHORT&&(Q=n.R16UI),W===n.UNSIGNED_INT&&(Q=n.R32UI),W===n.BYTE&&(Q=n.R8I),W===n.SHORT&&(Q=n.R16I),W===n.INT&&(Q=n.R32I)),A===n.RG&&(W===n.FLOAT&&(Q=n.RG32F),W===n.HALF_FLOAT&&(Q=n.RG16F),W===n.UNSIGNED_BYTE&&(Q=n.RG8),W===n.UNSIGNED_SHORT&&vt&&(Q=vt.RG16_EXT),W===n.SHORT&&vt&&(Q=vt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RG8UI),W===n.UNSIGNED_SHORT&&(Q=n.RG16UI),W===n.UNSIGNED_INT&&(Q=n.RG32UI),W===n.BYTE&&(Q=n.RG8I),W===n.SHORT&&(Q=n.RG16I),W===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),W===n.UNSIGNED_INT&&(Q=n.RGB32UI),W===n.BYTE&&(Q=n.RGB8I),W===n.SHORT&&(Q=n.RGB16I),W===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),W===n.UNSIGNED_INT&&(Q=n.RGBA32UI),W===n.BYTE&&(Q=n.RGBA8I),W===n.SHORT&&(Q=n.RGBA16I),W===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&(W===n.UNSIGNED_SHORT&&vt&&(Q=vt.RGB16_EXT),W===n.SHORT&&vt&&(Q=vt.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),A===n.RGBA){let tt=mt?wa:de.getTransfer(nt);W===n.FLOAT&&(Q=n.RGBA32F),W===n.HALF_FLOAT&&(Q=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Q=tt===Ce?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&vt&&(Q=vt.RGBA16_EXT),W===n.SHORT&&vt&&(Q=vt.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(F,A){let W;return F?A===null||A===mi||A===tr?W=n.DEPTH24_STENCIL8:A===ti?W=n.DEPTH32F_STENCIL8:A===ta&&(W=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mi||A===tr?W=n.DEPTH_COMPONENT24:A===ti?W=n.DEPTH_COMPONENT32F:A===ta&&(W=n.DEPTH_COMPONENT16),W}function w(F,A){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ke&&F.minFilter!==ze?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function P(F){let A=new WeakRef(F);i.get(F).__ref=A,p.add(A),M.register(F,A,A)}function T(F){let A=i.get(F).__ref;A!==void 0&&(p.delete(A),M.unregister(A))}function C(F){N(F.target)}function R(F){b(F.target)}function N(F){F.removeEventListener("dispose",C),T(F),U(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function b(F){F.removeEventListener("dispose",R),T(F),V(F)}function D(){for(let F of p){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?b(A):N(A))}p.clear(),u.clear()}function U(F){let A=i.get(F);if(A.__webglInit===void 0)return;let W=F.source,it=f.get(W);if(it){let nt=it[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(F),Object.keys(it).length===0&&f.delete(W)}i.remove(F)}function O(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let W=F.source,it=f.get(W);delete it[A.__cacheKey],a.memory.textures--}function V(F){let A=i.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=F.depthTexture;if(W&&W.renderTarget===F&&N(W),F.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let mt=0;mt<A.__webglFramebuffer[nt].length;mt++)n.deleteFramebuffer(A.__webglFramebuffer[nt][mt]);else n.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)n.deleteFramebuffer(A.__webglFramebuffer[nt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let it=F.textures;for(let nt=0,mt=it.length;nt<mt;nt++){let vt=i.get(it[nt]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(it[nt])}i.remove(F)}let G=0;function q(){G=0}function j(){return G}function ct(F){G=F}function Rt(){let F=G;return F>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,F}function $(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function ht(F,A){let W=i.get(F);if(F.isVideoTexture&&Mt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let it=F.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(W,F,A);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+A)}function dt(F,A){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Zt(W,F,A);return}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+A)}function Ct(F,A){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Zt(W,F,A);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+A)}function Z(F,A){let W=i.get(F);if(F.version>0&&W.__version!==F.version){Xt(W,F,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+A)}let st={[mn]:n.REPEAT,[yn]:n.CLAMP_TO_EDGE,[Fr]:n.MIRRORED_REPEAT},Ut={[Ke]:n.NEAREST,[bl]:n.NEAREST_MIPMAP_NEAREST,[Qs]:n.NEAREST_MIPMAP_LINEAR,[ze]:n.LINEAR,[Qr]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},at={[dp]:n.NEVER,[jh]:n.ALWAYS,[fp]:n.LESS,[Zh]:n.LEQUAL,[pp]:n.EQUAL,[Jh]:n.GEQUAL,[mp]:n.GREATER,[gp]:n.NOTEQUAL};function ft(F,A){if(A.type===ti&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ze||A.magFilter===Qr||A.magFilter===Qs||A.magFilter===ai||A.minFilter===ze||A.minFilter===Qr||A.minFilter===Qs||A.minFilter===ai)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,st[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,st[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,st[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Ut[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Ut[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,at[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ke||A.minFilter!==Qs&&A.minFilter!==ai||A.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function At(F,A){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",C),P(A));let it=A.source,nt=f.get(it);nt===void 0&&(nt={},f.set(it,nt));let mt=$(A);if(mt!==F.__cacheKey){nt[mt]===void 0&&(nt[mt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[mt].usedTimes++;let vt=nt[F.__cacheKey];vt!==void 0&&(nt[F.__cacheKey].usedTimes--,vt.usedTimes===0&&O(A)),F.__cacheKey=mt,F.__webglTexture=nt[mt].texture}return W}function Tt(F,A,W){return Math.floor(Math.floor(F/W)/A)}function Qt(F,A,W,it){let mt=F.updateRanges;if(mt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,W,it,A.data);else{mt.sort((z,et)=>z.start-et.start);let vt=0;for(let z=1;z<mt.length;z++){let et=mt[vt],J=mt[z],_t=et.start+et.count,lt=Tt(J.start,A.width,4),gt=Tt(et.start,A.width,4);J.start<=_t+1&&lt===gt&&Tt(J.start+J.count-1,A.width,4)===lt?et.count=Math.max(et.count,J.start+J.count-et.start):(++vt,mt[vt]=J)}mt.length=vt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let z=0,et=mt.length;z<et;z++){let J=mt[z],_t=Math.floor(J.start/4),lt=Math.ceil(J.count/4),gt=_t%A.width,Vt=Math.floor(_t/A.width),ce=lt,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(n.TEXTURE_2D,0,gt,Vt,ce,ot,W,it,A.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function Zt(F,A,W){let it=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(it=n.TEXTURE_3D);let nt=At(F,A),mt=A.source;e.bindTexture(it,F.__webglTexture,n.TEXTURE0+W);let vt=i.get(mt);if(mt.version!==vt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ot=de.getPrimaries(de.workingColorSpace),Wt=A.colorSpace===Un?null:de.getPrimaries(A.colorSpace),oe=A.colorSpace===Un||ot===Wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=_(A.image,!1,s.maxTextureSize);tt=Ot(A,tt);let xt=r.convert(A.format,A.colorSpace),z=r.convert(A.type),et=E(A.internalFormat,xt,z,A.normalized,A.colorSpace,A.isVideoTexture);ft(it,A);let J,_t=A.mipmaps,lt=A.isVideoTexture!==!0,gt=vt.__version===void 0||nt===!0,Vt=mt.dataReady,ce=w(A,tt);if(A.isDepthTexture)et=x(A.format===rs,A.type),gt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,xt,z,null));else if(A.isDataTexture)if(_t.length>0){lt&&gt&&e.texStorage2D(n.TEXTURE_2D,ce,et,_t[0].width,_t[0].height);for(let ot=0,Wt=_t.length;ot<Wt;ot++)J=_t[ot],lt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,xt,z,J.data):e.texImage2D(n.TEXTURE_2D,ot,et,J.width,J.height,0,xt,z,J.data);A.generateMipmaps=!1}else lt?(gt&&e.texStorage2D(n.TEXTURE_2D,ce,et,tt.width,tt.height),Vt&&Qt(A,tt,xt,z)):e.texImage2D(n.TEXTURE_2D,0,et,tt.width,tt.height,0,xt,z,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){lt&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,et,_t[0].width,_t[0].height,tt.depth);for(let ot=0,Wt=_t.length;ot<Wt;ot++)if(J=_t[ot],A.format!==Wn)if(xt!==null)if(lt){if(Vt)if(A.layerUpdates.size>0){let oe=lu(J.width,J.height,A.format,A.type);for(let Et of A.layerUpdates){let Pe=J.data.subarray(Et*oe/J.data.BYTES_PER_ELEMENT,(Et+1)*oe/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,Et,J.width,J.height,1,xt,Pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,xt,J.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,tt.depth,xt,z,J.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,et,J.width,J.height,tt.depth,0,xt,z,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{lt&&gt&&e.texStorage2D(n.TEXTURE_2D,ce,et,_t[0].width,_t[0].height);for(let ot=0,Wt=_t.length;ot<Wt;ot++)J=_t[ot],A.format!==Wn?xt!==null?lt?Vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,xt,J.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,et,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,J.width,J.height,xt,z,J.data):e.texImage2D(n.TEXTURE_2D,ot,et,J.width,J.height,0,xt,z,J.data)}else if(A.isDataArrayTexture)if(lt){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,et,tt.width,tt.height,tt.depth),Vt)if(A.layerUpdates.size>0){let ot=lu(tt.width,tt.height,A.format,A.type);for(let Wt of A.layerUpdates){let oe=tt.data.subarray(Wt*ot/tt.data.BYTES_PER_ELEMENT,(Wt+1)*ot/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Wt,tt.width,tt.height,1,xt,z,oe)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,z,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,xt,z,tt.data);else if(A.isData3DTexture)lt?(gt&&e.texStorage3D(n.TEXTURE_3D,ce,et,tt.width,tt.height,tt.depth),Vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,z,tt.data)):e.texImage3D(n.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,xt,z,tt.data);else if(A.isFramebufferTexture){if(gt)if(lt)e.texStorage2D(n.TEXTURE_2D,ce,et,tt.width,tt.height);else{let ot=tt.width,Wt=tt.height;for(let oe=0;oe<ce;oe++)e.texImage2D(n.TEXTURE_2D,oe,et,ot,Wt,0,xt,z,null),ot>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ot=n.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),tt.parentNode!==ot){ot.appendChild(tt),u.add(A),ot.onpaint=Wt=>{let oe=Wt.changedElements;for(let Et of u)oe.includes(Et.image)&&(Et.needsUpdate=!0)},ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,tt);else{let oe=n.RGBA,Et=n.RGBA,Pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,oe,Et,Pe,tt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(lt&&gt){let ot=Gt(_t[0]);e.texStorage2D(n.TEXTURE_2D,ce,et,ot.width,ot.height)}for(let ot=0,Wt=_t.length;ot<Wt;ot++)J=_t[ot],lt?Vt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,xt,z,J):e.texImage2D(n.TEXTURE_2D,ot,et,xt,z,J);A.generateMipmaps=!1}else if(lt){if(gt){let ot=Gt(tt);e.texStorage2D(n.TEXTURE_2D,ce,et,ot.width,ot.height)}Vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,z,tt)}else e.texImage2D(n.TEXTURE_2D,0,et,xt,z,tt);y(A)&&A.mipmapsAutoUpdate===!0&&v(it),vt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Xt(F,A,W){if(A.image.length!==6)return;let it=At(F,A),nt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+W);let mt=i.get(nt);if(nt.version!==mt.__version||it===!0){e.activeTexture(n.TEXTURE0+W);let vt=de.getPrimaries(de.workingColorSpace),Q=A.colorSpace===Un?null:de.getPrimaries(A.colorSpace),tt=A.colorSpace===Un||vt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,et=[];for(let Et=0;Et<6;Et++)!xt&&!z?et[Et]=_(A.image[Et],!0,s.maxCubemapSize):et[Et]=z?A.image[Et].image:A.image[Et],et[Et]=Ot(A,et[Et]);let J=et[0],_t=r.convert(A.format,A.colorSpace),lt=r.convert(A.type),gt=E(A.internalFormat,_t,lt,A.normalized,A.colorSpace),Vt=A.isVideoTexture!==!0,ce=mt.__version===void 0||it===!0,ot=nt.dataReady,Wt=w(A,J);ft(n.TEXTURE_CUBE_MAP,A);let oe;if(A.isDepthTexture){if(gt=x(A.format===rs,A.type),ce)if(Vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,J.width,J.height,0,_t,lt,null)}else if(xt){Vt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,gt,J.width,J.height);for(let Et=0;Et<6;Et++){oe=et[Et].mipmaps;for(let Pe=0;Pe<oe.length;Pe++){let dn=oe[Pe];A.format!==Wn?_t!==null?Vt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe,0,0,dn.width,dn.height,_t,dn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe,gt,dn.width,dn.height,0,dn.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe,0,0,dn.width,dn.height,_t,lt,dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe,gt,dn.width,dn.height,0,_t,lt,dn.data)}}}else{if(oe=A.mipmaps,Vt&&ce){oe.length>0&&Wt++;let Et=Gt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Wt,gt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(z){Vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,et[Et].width,et[Et].height,_t,lt,et[Et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,et[Et].width,et[Et].height,0,_t,lt,et[Et].data);for(let Pe=0;Pe<oe.length;Pe++){let us=oe[Pe].image[Et].image;Vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe+1,0,0,us.width,us.height,_t,lt,us.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe+1,gt,us.width,us.height,0,_t,lt,us.data)}}else{Vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,_t,lt,et[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,gt,_t,lt,et[Et]);for(let Pe=0;Pe<oe.length;Pe++){let dn=oe[Pe];Vt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe+1,0,0,_t,lt,dn.image[Et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pe+1,gt,_t,lt,dn.image[Et])}}}y(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),mt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function qt(F,A,W,it,nt,mt){let vt=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),tt=E(W.internalFormat,vt,Q,W.normalized,W.colorSpace),xt=i.get(A),z=i.get(W);if(z.__renderTarget=A,!xt.__hasExternalTextures){let et=Math.max(1,A.width>>mt),J=Math.max(1,A.height>>mt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,mt,tt,et,J,A.depth,0,vt,Q,null):e.texImage2D(nt,mt,tt,et,J,0,vt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,nt,z.__webglTexture,0,ue(A)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,nt,z.__webglTexture,mt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(F,A,W){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let it=A.depthTexture,nt=it&&it.isDepthTexture?it.type:null,mt=x(A.stencilBuffer,nt),vt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(A),mt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(A),mt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,mt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,vt,n.RENDERBUFFER,F)}else{let it=A.textures;for(let nt=0;nt<it.length;nt++){let mt=it[nt],vt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),tt=E(mt.internalFormat,vt,Q,mt.normalized,mt.colorSpace);pt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue(A),tt,A.width,A.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue(A),tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(F,A,W){let it=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(A.depthTexture);nt.__renderTarget=A;let mt=it?A.depthTexture.image[0]:A.depthTexture.image;(!nt.__webglTexture||mt.width!==A.width||mt.height!==A.height)&&(mt.width=A.width,mt.height=A.height,A.depthTexture.needsUpdate=!0),it?Z(A.depthTexture,0):ht(A.depthTexture,0);let vt=nt.__webglTexture,Q=ue(A),tt=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,xt=A.depthTexture.format===rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ki)pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,vt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,vt,0);else if(A.depthTexture.format===rs)pt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,tt,vt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xt,tt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(F){let A=i.get(F),W=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let it=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),it){let nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,it.removeEventListener("dispose",nt)};it.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=it}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)we(A.__webglFramebuffer[it],F,it);else F.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],F,0):we(A.__webglFramebuffer,F,0);else if(W){A.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[it]),A.__webglDepthbuffer[it]===void 0)A.__webglDepthbuffer[it]=n.createRenderbuffer(),Ee(A.__webglDepthbuffer[it],F,!1);else{let nt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,mt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ee(A.__webglDepthbuffer,F,!1);else{let nt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,mt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,mt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(F,A,W){let it=i.get(F);A!==void 0&&qt(it.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ae(F)}function le(F){let A=F.texture,W=i.get(F),it=i.get(A);F.addEventListener("dispose",R),P(F);let nt=F.textures,mt=F.isWebGLCubeRenderTarget===!0,vt=nt.length>1;if(vt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=A.version,a.memory.textures++),mt){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let tt=0;tt<A.mipmaps.length;tt++)W.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else W.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)W.__webglFramebuffer[Q]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(vt)for(let Q=0,tt=nt.length;Q<tt;Q++){let xt=i.get(nt[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&pt(F)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];W.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let xt=r.convert(tt.format,tt.colorSpace),z=r.convert(tt.type),et=E(tt.internalFormat,xt,z,tt.normalized,tt.colorSpace,F.isXRRenderTarget===!0),J=ue(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,et,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(mt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ft(n.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)qt(W.__webglFramebuffer[Q][tt],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else qt(W.__webglFramebuffer[Q],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let Q=0,tt=nt.length;Q<tt;Q++){let xt=nt[Q],z=i.get(xt),et=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(et=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,z.__webglTexture),ft(et,xt),qt(W.__webglFramebuffer,F,xt,n.COLOR_ATTACHMENT0+Q,et,0),y(xt)&&v(et)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Q=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,it.__webglTexture),ft(Q,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)qt(W.__webglFramebuffer[tt],F,A,n.COLOR_ATTACHMENT0,Q,tt);else qt(W.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,Q,0);y(A)?v(Q):A.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ae(F)}function k(F){let A=F.textures;for(let W=0,it=A.length;W<it;W++){let nt=A[W];if(y(nt)&&nt.mipmapsAutoUpdate===!0){let mt=S(F),vt=i.get(nt).__webglTexture;e.bindTexture(mt,vt),v(mt),e.unbindTexture()}}}let ne=[];function ie(F){if(F.samples>0){if(pt(F)===!1){let A=F.textures,W=F.width,it=F.height,nt=n.COLOR_BUFFER_BIT,mt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=i.get(F),Q=A.length>1;if(Q)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let z=i.get(A[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,z,0)}n.blitFramebuffer(0,0,W,it,0,0,W,it,nt,n.NEAREST),l===!0&&(ne.length=0,ne.push(n.COLOR_ATTACHMENT0+xt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ne.push(mt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,vt.__webglColorRenderbuffer[xt]);let z=i.get(A[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,z,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ue(F){return Math.min(s.maxSamples,F.samples)}function pt(F){let A=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Mt(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function Ot(F,A){let W=F.colorSpace,it=F.format,nt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==Dn&&W!==Un&&(de.getTransfer(W)===Ce?(it!==Wn||nt!==xn)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),A}function Gt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=ct,this.setTexture2D=ht,this.setTexture2DArray=dt,this.setTexture3D=Ct,this.setTextureCube=Z,this.rebindTextures=Jt,this.setupRenderTarget=le,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=pt,this.dispose=D}function Jv(n,t){function e(i,s=Un){let r,a=de.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Wh)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===Tl)return n.INT;if(i===mi)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===gi)return n.HALF_FLOAT;if(i===Yh)return n.ALPHA;if(i===Kh)return n.RGB;if(i===Wn)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===rs)return n.DEPTH_STENCIL;if(i===Cl)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===Ci)return n.RG;if(i===Pl)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===Ya||i===Ka||i===$a||i===Za)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Dl||i===Fl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ol||i===Bl||i===zl||i===kl||i===Hl||i===Ja||i===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ol||i===Bl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===kl)return r.COMPRESSED_R11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ja)return r.COMPRESSED_RG11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Kl||i===$l||i===Zl||i===Jl||i===jl||i===Ql||i===tc||i===ec||i===nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===sc||i===rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===oc||i===ja||i===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function e1(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ru(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function n1(n,t,e,i){let s={},r={};function a(_,y){let v=y.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,y){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let y=n.createBuffer(),v=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,x=v.length;E<x;E++){let w=v[E];if(Array.isArray(w))for(let P=0,T=w.length;P<T;P++)h(w[P],E,P,S);else h(w,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,S){if(d(_,y,v,S)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let T=x[P],C=M(T,!0);u(T,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,_.__data)}}function u(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function d(_,y,v,S){let E=_.value,x=y+"_"+v;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let w=S[x],P=!1;for(let T=0;T<E.length;T++)f(E[T],w,T)===!0&&(P=!0);return P}return f(E,S,x)}function f(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let S=y[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let x=0,w=y.length;x<w;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,C=P.length;T<C;T++){let R=P[T],N=Array.isArray(R.value)?R.value:[R.value],b=Array.isArray(y[x])||Array.isArray(R.value),D=v;for(let O=0,V=N.length;O<V;O++){let G=N[O],q=M(G,b),j=v%S,ct=j%q.boundary,Rt=j+ct;v+=ct,Rt!==0&&S-Rt<q.storage&&(v+=S-Rt),O===0&&(D=v),v+=q.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((v-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let E=v%S;return E>0&&(v+=S-E),_.__size=v,_.__cache={},this}function M(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let y=_.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}function s1(){return Pi===null&&(Pi=new Si(i1,16,16,Ci,gi),Pi.name="DFG_LUT",Pi.minFilter=ze,Pi.magFilter=ze,Pi.wrapS=yn,Pi.wrapT=yn,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var vx,Sx,Ex,wx,bx,Tx,Ax,Rx,Cx,Ix,Px,Lx,Nx,Dx,Fx,Ux,Ox,Bx,zx,kx,Hx,Gx,Vx,Wx,Xx,qx,Yx,Kx,$x,Zx,Jx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,M_,y_,v_,S_,E_,w_,b_,T_,A_,R_,C_,I_,P_,L_,N_,D_,F_,U_,O_,B_,z_,k_,H_,G_,V_,W_,X_,q_,Y_,K_,$_,Z_,J_,j_,Q_,tM,eM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,xM,_M,MM,yM,vM,SM,EM,wM,bM,TM,AM,RM,CM,IM,PM,LM,NM,DM,FM,UM,OM,BM,zM,kM,HM,GM,VM,WM,XM,qM,YM,KM,$M,ZM,JM,jM,QM,he,wt,Li,hc,ty,Yp,no,bp,ay,oy,Kp,$p,ly,cy,hy,sa,vy,Zp,Jp,jp,Qp,tm,em,Cp,Ip,Pp,Lp,Np,du,fu,pu,hu,ia,hv,uv,Up,mv,uc,vv,Ev,bv,Av,Cv,Lv,gu,xu,kv,Wv,Xv,qv,Yv,Xp,to,uu,jv,Qv,_u,Mu,t1,nm,i1,Pi,dc,Xn=da(()=>{cu();cu();vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sx=`#ifdef USE_ALPHAHASH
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
#endif`,Ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ax=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d_=`#ifdef USE_ENVMAP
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,__=`uniform sampler2D dfgLUT;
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
}`,M_=`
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D_=`#if defined( USE_MORPHCOLORS )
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
#endif`,F_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,hM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform float backgroundBlurriness;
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,NM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,FM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,BM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,HM=`#define NORMAL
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
}`,GM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
}`,qM=`#define TOON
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
}`,YM=`#define TOON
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
}`,KM=`uniform float size;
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
}`,$M=`uniform vec3 diffuse;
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
}`,ZM=`#include <common>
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
}`,JM=`uniform vec3 color;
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
}`,jM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:vx,alphahash_pars_fragment:Sx,alphamap_fragment:Ex,alphamap_pars_fragment:wx,alphatest_fragment:bx,alphatest_pars_fragment:Tx,aomap_fragment:Ax,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Ix,begin_vertex:Px,beginnormal_vertex:Lx,bsdfs:Nx,iridescence_fragment:Dx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:zx,color_fragment:kx,color_pars_fragment:Hx,color_pars_vertex:Gx,color_vertex:Vx,common:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Kx,emissivemap_pars_fragment:$x,colorspace_fragment:Zx,colorspace_pars_fragment:Jx,envmap_fragment:jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:t_,envmap_pars_vertex:e_,envmap_physical_pars_fragment:d_,envmap_vertex:n_,fog_vertex:i_,fog_pars_vertex:s_,fog_fragment:r_,fog_pars_fragment:a_,gradientmap_pars_fragment:o_,lightmap_pars_fragment:l_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:h_,lights_pars_begin:u_,lights_toon_fragment:f_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:x_,lights_physical_pars_fragment:__,lights_fragment_begin:M_,lights_fragment_maps:y_,lights_fragment_end:v_,lightprobes_pars_fragment:S_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:b_,logdepthbuf_vertex:T_,map_fragment:A_,map_pars_fragment:R_,map_particle_fragment:C_,map_particle_pars_fragment:I_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:L_,morphinstance_vertex:N_,morphcolor_vertex:D_,morphnormal_vertex:F_,morphtarget_pars_vertex:U_,morphtarget_vertex:O_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:k_,normal_pars_vertex:H_,normal_vertex:G_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:K_,packing:$_,premultiplied_alpha_fragment:Z_,project_vertex:J_,dithering_fragment:j_,dithering_pars_fragment:Q_,roughnessmap_fragment:tM,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:sM,shadowmask_pars_fragment:rM,skinbase_vertex:aM,skinning_pars_vertex:oM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:hM,specularmap_pars_fragment:uM,tonemapping_fragment:dM,tonemapping_pars_fragment:fM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:xM,uv_vertex:_M,worldpos_vertex:MM,background_vert:yM,background_frag:vM,backgroundCube_vert:SM,backgroundCube_frag:EM,cube_vert:wM,cube_frag:bM,depth_vert:TM,depth_frag:AM,distance_vert:RM,distance_frag:CM,equirect_vert:IM,equirect_frag:PM,linedashed_vert:LM,linedashed_frag:NM,meshbasic_vert:DM,meshbasic_frag:FM,meshlambert_vert:UM,meshlambert_frag:OM,meshmatcap_vert:BM,meshmatcap_frag:zM,meshnormal_vert:kM,meshnormal_frag:HM,meshphong_vert:GM,meshphong_frag:VM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:KM,points_frag:$M,shadow_vert:ZM,shadow_frag:JM,sprite_vert:jM,sprite_frag:QM},wt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Li={basic:{uniforms:Rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Rn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Rn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Rn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new rt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Rn([wt.points,wt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Rn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Rn([wt.common,wt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Rn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Rn([wt.sprite,wt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Rn([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Rn([wt.lights,wt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Li.physical={uniforms:Rn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};hc={r:0,b:0,g:0},ty=new Yt,Yp=new ee;Yp.set(-1,0,0,0,1,0,0,0,1);no=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Zs});r.uniforms.tEquirect.value=e;let a=new Dt(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=ze),new $r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},bp=256,ay=3,oy=20,Kp=256,$p=16,ly=3,cy=new B,hy=new rt,sa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Dt(new Ae(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=cy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(hy));let g=new $r(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bp,nu(t))}_fromTexture(t,e){t.mapping===js||t.mapping===jr?this._setSize(t.image.length===0?bp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Tp(t,!1,!1),i=Math.log2(t)-ay;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===js||t.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=dy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-ly)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};vy={[Fh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[kh]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};Zp=new an,Jp=new Zi(1,1),jp=new Ua(1),Qp=new Ta,tm=new al,em=new Fa,Cp=[],Ip=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Np=new Float32Array(4);du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gy(e.type)}},fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;ia=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};hv=37297,uv=0;Up=new ee;mv={[Fh]:"Linear",[Uh]:"Reinhard",[Oh]:"Cineon",[Bh]:"ACESFilmic",[kh]:"AgX",[Hh]:"Neutral",[zh]:"Custom"};uc=new B;vv=/^[ \t]*#include +<([\w\d./]+)>/gm;Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;bv={[Xa]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};Av={[jr]:"ENVMAP_MODE_REFRACTION"};Cv={[qa]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};Lv=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=Lv++,this.code=t,this.usedTimes=0}};kv=0;Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,qv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Yv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Xp=new Yt,to=new B,uu=new B;jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends vi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,M=typeof XRWebGLBinding<"u",g=new _u,m={},_=e.getContextAttributes(),y=null,v=null,S=[],E=[],x=new $t,w=null,P=null,T=new rn;T.viewport=new Te;let C=new rn;C.viewport=new Te;let R=[T,C],N=new vl,b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=S[$];return ht===void 0&&(ht=new kr,S[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=S[$];return ht===void 0&&(ht=new kr,S[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=S[$];return ht===void 0&&(ht=new kr,S[$]=ht),ht.getHandSpace()};function U($){let ht=E.indexOf($.inputSource);if(ht===-1)return;let dt=S[ht];dt!==void 0&&(dt.update($.inputSource,$.frame,c||a),dt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let $=0;$<S.length;$++){let ht=E[$];ht!==null&&(E[$]=null,S[$].disconnect(ht))}b=null,D=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ct=null,Z=null;_.depth&&(Z=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=_.stencil?rs:Ki,Ct=_.stencil?tr:mi);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new jn(d.textureWidth,d.textureHeight,{format:Wn,type:xn,depthTexture:new Zi(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new jn(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let ht=0;ht<$.removed.length;ht++){let dt=$.removed[ht],Ct=E.indexOf(dt);Ct>=0&&(E[Ct]=null,S[Ct].disconnect(dt))}for(let ht=0;ht<$.added.length;ht++){let dt=$.added[ht],Ct=E.indexOf(dt);if(Ct===-1){for(let st=0;st<S.length;st++)if(st>=E.length){E.push(dt),Ct=st;break}else if(E[st]===null){E[st]=dt,Ct=st;break}if(Ct===-1)break}let Z=S[Ct];Z&&Z.connect(dt)}}function G($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ht=$.near,dt=$.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),N.near=C.near=T.near=ht,N.far=C.far=T.far=dt,(b!==N.near||D!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),b=N.near,D=N.far),N.layers.mask=$.layers.mask|6,T.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Ct=$.parent,Z=N.cameras;G(N,Ct);for(let st=0;st<Z.length;st++)G(Z[st],Ct);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),q($,N,Ct)};function q($,ht,dt){dt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(dt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function($){return m[$]};let j=null;function ct($,ht){if(h=ht.getViewerPose(c||a),p=ht,h!==null){let dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ct=!1;dt.length!==N.cameras.length&&(N.cameras.length=0,Ct=!0);for(let at=0;at<dt.length;at++){let ft=dt[at],At=null;if(f!==null)At=f.getViewport(ft);else{let Qt=u.getViewSubImage(d,ft);At=Qt.viewport,at===0&&(t.setRenderTargetTextures(v,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(v))}let Tt=R[at];Tt===void 0&&(Tt=new rn,Tt.layers.enable(at),Tt.viewport=new Te,R[at]=Tt),Tt.matrix.fromArray(ft.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(ft.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(At.x,At.y,At.width,At.height),at===0&&(N.matrix.copy(Tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ct===!0&&N.cameras.push(Tt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let at=u.getDepthInformation(dt[0]);at&&at.isValid&&at.texture&&g.init(at,s.renderState)}if(Z&&Z.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let at=0;at<dt.length;at++){let ft=dt[at].camera;if(ft){let At=m[ft];At||(At=new Oa,m[ft]=At);let Tt=u.getCameraImage(ft);At.sourceTexture=Tt}}}}for(let dt=0;dt<S.length;dt++){let Ct=E[dt],Z=S[dt];Ct!==null&&Z!==void 0&&Z.update(Ct,ht,c||a)}j&&j($,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Rt=new qp;Rt.setAnimationLoop(ct),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},t1=new Yt,nm=new ee;nm.set(-1,0,0,0,1,0,0,0,1);i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;dc=class{constructor(t={}){let{canvas:e=xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let M=f,g=new Set([Ll,Pl,Il]),m=new Set([xn,mi,ta,tr,Al,Rl]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,E=null,x=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,R=null,N=null,b=null,D=null;this._outputColorSpace=Le;let U=0,O=0,V=null,G=-1,q=null,j=new Te,ct=new Te,Rt=null,$=new rt(0),ht=0,dt=e.width,Ct=e.height,Z=1,st=null,Ut=null,at=new Te(0,0,dt,Ct),ft=new Te(0,0,dt,Ct),At=!1,Tt=new ys,Qt=new ol,Zt=!1,Xt=!1,qt=new Yt,Ee=new B,we=new Te,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function le(){return V===null?Z:1}let k=i;function ne(I,H){return e.getContext(I,H)}let ie,ue,pt,Mt,Ot,Gt,F,A,W,it,nt,mt,vt,Q,tt,xt,z,et,J,_t,lt,gt,Vt;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Et,!1),k===null){let H="webgl2";if(k=ne(H,I),k===null)throw ne(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(I){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),jt("WebGLRenderer: "+I.message),I}function ce(){ie=new my(k),ie.init(),lt=new Jv(k,ie),ue=new sy(k,ie,t,lt),pt=new $v(k,ie),ue.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),N=k.createFramebuffer(),b=k.createFramebuffer(),D=k.createFramebuffer(),Mt=new _y(k),Ot=new Fv,Gt=new Zv(k,ie,pt,Ot,ue,lt,Mt),F=new py(T),A=new yx(k),gt=new ny(k,A),W=new gy(k,A,Mt,gt),it=new yy(k,W,A,gt,Mt),et=new My(k,ue,Gt),tt=new ry(Ot),nt=new Dv(T,F,ie,ue,gt,tt),mt=new e1(T,Ot),vt=new Ov,Q=new Vv(ie),z=new ey(T,F,pt,it,p,l),xt=new Kv(T,it,ue),Vt=new n1(k,Mt,ue,pt),J=new iy(k,ie,Mt),_t=new xy(k,ie,Mt),Mt.programs=nt.programs,T.capabilities=ue,T.extensions=ie,T.properties=Ot,T.renderLists=vt,T.shadowMap=xt,T.state=pt,T.info=Mt}M!==xn&&(P=new Sy(M,e.width,e.height,o,s,r));let ot=new Mu(T,k);this.xr=ot,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=ie.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ie.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(I){I!==void 0&&(Z=I,this.setSize(dt,Ct,!1))},this.getSize=function(I){return I.set(dt,Ct)},this.setSize=function(I,H,K=!0){if(ot.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=I,Ct=H,e.width=Math.floor(I*Z),e.height=Math.floor(H*Z),K===!0&&(e.style.width=I+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(dt*Z,Ct*Z).floor()},this.setDrawingBufferSize=function(I,H,K){dt=I,Ct=H,Z=K,e.width=Math.floor(I*K),e.height=Math.floor(H*K),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(M===xn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(at)},this.setViewport=function(I,H,K,X){I.isVector4?at.set(I.x,I.y,I.z,I.w):at.set(I,H,K,X),pt.viewport(j.copy(at).multiplyScalar(le()).round())},this.getScissor=function(I){return I.copy(ft)},this.setScissor=function(I,H,K,X){I.isVector4?ft.set(I.x,I.y,I.z,I.w):ft.set(I,H,K,X),pt.scissor(ct.copy(ft).multiplyScalar(le()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(I){pt.setScissorTest(At=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){Ut=I},this.getClearColor=function(I){return I.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,K=!0){let X=0;if(I){let Y=!1;if(V!==null){let St=V.texture.format;Y=g.has(St)}if(Y){let St=V.texture.type,It=m.has(St),yt=z.getClearColor(),bt=z.getClearAlpha(),Bt=yt.r,se=yt.g,ge=yt.b;It?(_[0]=Bt,_[1]=se,_[2]=ge,_[3]=bt,k.clearBufferuiv(k.COLOR,0,_)):(y[0]=Bt,y[1]=se,y[2]=ge,y[3]=bt,k.clearBufferiv(k.COLOR,0,y))}else X|=k.COLOR_BUFFER_BIT}H&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),z.dispose(),vt.dispose(),Q.dispose(),Gt.dispose(),Ot.dispose(),F.dispose(),it.dispose(),W.dispose(),gt.dispose(),Vt.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Gd),ot.removeEventListener("sessionend",Vd),Ls.stop()};function Wt(I){I.preventDefault(),ba("WebGLRenderer: Context Lost."),C=!0}function oe(){ba("WebGLRenderer: Context Restored."),C=!1;let I=Mt.autoReset,H=xt.enabled,K=xt.autoUpdate,X=xt.needsUpdate,Y=xt.type;ce(),Mt.autoReset=I,xt.enabled=H,xt.autoUpdate=K,xt.needsUpdate=X,xt.type=Y}function Et(I){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Pe(I){let H=I.target;H.removeEventListener("dispose",Pe),dn(H)}function dn(I){us(I),Ot.remove(I)}function us(I){let H=Ot.get(I).programs;H!==void 0&&(H.forEach(function(K){nt.releaseProgram(K)}),I.isShaderMaterial&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,K,X,Y,St){H===null&&(H=ae);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,yt=hg(I,H,K,X,Y);pt.setMaterial(X,It);let bt=K.index,Bt=1;if(X.wireframe===!0){if(bt=W.getWireframeAttribute(K),bt===void 0)return;Bt=2}let se=K.drawRange,ge=K.attributes.position,Pt=se.start*Bt,xe=(se.start+se.count)*Bt;St!==null&&(Pt=Math.max(Pt,St.start*Bt),xe=Math.min(xe,(St.start+St.count)*Bt)),bt!==null?(Pt=Math.max(Pt,0),xe=Math.min(xe,bt.count)):ge!=null&&(Pt=Math.max(Pt,0),xe=Math.min(xe,ge.count));let je=xe-Pt;if(je<0||je===1/0)return;gt.setup(Y,X,yt,K,bt);let Be,De=J;if(bt!==null&&(Be=A.get(bt),De=_t,De.setIndex(Be)),Y.isMesh)X.wireframe===!0?(pt.setLineWidth(X.wireframeLinewidth*le()),De.setMode(k.LINES)):De.setMode(k.TRIANGLES);else if(Y.isLine){let En=X.linewidth;En===void 0&&(En=1),pt.setLineWidth(En*le()),Y.isLineSegments?De.setMode(k.LINES):Y.isLineLoop?De.setMode(k.LINE_LOOP):De.setMode(k.LINE_STRIP)}else Y.isPoints?De.setMode(k.POINTS):Y.isSprite&&De.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))De.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let En=Y._multiDrawStarts,Lt=Y._multiDrawCounts,Ln=Y._multiDrawCount,be=bt?A.get(bt).bytesPerElement:1,Ns=Ot.get(X).currentProgram.getUniforms();for(let wn=0;wn<Ln;wn++)Ns.setValue(k,"_gl_DrawID",wn),De.render(En[wn]/be,Lt[wn])}else if(Y.isInstancedMesh)De.renderInstances(Pt,je,Y.count);else if(K.isInstancedBufferGeometry){let En=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Lt=Math.min(K.instanceCount,En);De.renderInstances(Pt,je,Lt)}else De.render(Pt,je)};function Hd(I,H,K,X){R!==null&&I.isNodeMaterial&&R.setObject(X,I),Zt===!0&&tt.setState(I,K,!1),I.transparent===!0&&I.side===ye&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,ua(I,H,X),I.side=Ai,I.needsUpdate=!0,ua(I,H,X),I.side=ye):ua(I,H,X)}this.compile=function(I,H,K=null){K===null&&(K=I),R!==null&&R.renderStart(I,H,K),E=Q.get(K),E.init(H),w.push(E),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),I!==K&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Xt=this.localClippingEnabled,Zt=tt.init(this.clippingPlanes,Xt),Zt===!0&&tt.setGlobalState(this.clippingPlanes,H),R!==null&&xt.render(E.state.shadowsArray,K,H);let X=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let St=Y.material;if(St)if(Array.isArray(St))for(let It=0;It<St.length;It++){let yt=St[It];Hd(yt,K,H,Y),X.add(yt)}else Hd(St,K,H,Y),X.add(St)}),E=w.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(I,H,K=null){let X=this.compile(I,H,K);return new Promise(Y=>{function St(){if(X.forEach(function(It){let bt=Ot.get(It).currentProgram;(bt===void 0||bt.isReady())&&X.delete(It)}),X.size===0){Y(I);return}setTimeout(St,10)}ie.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Xc=null;function lg(I){Xc&&Xc(I)}function Gd(){Ls.stop()}function Vd(){Ls.start()}let Ls=new qp;Ls.setAnimationLoop(lg),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(I){Xc=I,ot.setAnimationLoop(I),I===null?Ls.stop():Ls.start()},ot.addEventListener("sessionstart",Gd),ot.addEventListener("sessionend",Vd),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;R!==null&&R.renderStart(I,H);let K=ot.enabled===!0&&ot.isPresenting===!0,X=P!==null&&(V===null||K)&&P.begin(T,V);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(H),H=ot.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,H,V),E=Q.get(I,w.length),E.init(H),E.state.textureUnits=Gt.getTextureUnits(),w.push(E),qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Qt.setFromArrayCamera(H):Tt.setFromProjectionMatrix(qt,ri,H.reversedDepth),Xt=this.localClippingEnabled,Zt=tt.init(this.clippingPlanes,Xt),S=vt.get(I,x.length),S.init(),x.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&qc(It,H,-1/0,T.sortObjects)}qc(I,H,0,T.sortObjects),S.finish(),R!==null&&R.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(st,Ut),Jt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Jt&&z.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&tt.beginShadows();let Y=E.state.shadowsArray;if(xt.render(Y,I,H),Zt===!0&&tt.endShadows(),(X&&P.hasRenderPass())===!1){let It=S.opaque,yt=S.transmissive;if(E.setupLights(),H.isArrayCamera){let bt=H.cameras;if(yt.length>0)for(let Bt=0,se=bt.length;Bt<se;Bt++){let ge=bt[Bt];Xd(It,yt,I,ge)}Jt&&z.render(I);for(let Bt=0,se=bt.length;Bt<se;Bt++){let ge=bt[Bt];Wd(S,I,ge,ge.viewport)}}else yt.length>0&&Xd(It,yt,I,H),Jt&&z.render(I),Wd(S,I,H)}V!==null&&O===0&&(Gt.updateMultisampleRenderTarget(V),Gt.updateRenderTargetMipmap(V)),X&&P.end(T),I.isScene===!0&&I.onAfterRender(T,I,H),gt.resetDefaultState(),G=-1,q=null,w.pop(),w.length>0?(E=w[w.length-1],Gt.setTextureUnits(E.state.textureUnits),Zt===!0&&tt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,R!==null&&R.renderEnd()};function qc(I,H,K,X){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let It=H.isArrayCamera?Qt:Tt;if(!I.frustumCulled||I.intersectsFrustum(It)){X&&we.setFromMatrixPosition(I.matrixWorld).applyMatrix4(qt);let yt=it.update(I),bt=I.material;bt.visible&&S.push(I,yt,bt,K,we.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let It=H.isArrayCamera?Qt:Tt;if(!I.frustumCulled||I.intersectsFrustum(It)){let yt=it.update(I),bt=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),we.copy(I.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),we.copy(yt.boundingSphere.center)),we.applyMatrix4(I.matrixWorld).applyMatrix4(qt)),Array.isArray(bt)){let Bt=yt.groups;for(let se=0,ge=Bt.length;se<ge;se++){let Pt=Bt[se],xe=bt[Pt.materialIndex];xe&&xe.visible&&S.push(I,yt,xe,K,we.z,Pt,H)}}else bt.visible&&S.push(I,yt,bt,K,we.z,null,H)}}}let St=I.children;for(let It=0,yt=St.length;It<yt;It++)qc(St[It],H,K,X)}function Wd(I,H,K,X){let{opaque:Y,transmissive:St,transparent:It}=I;E.setupLightsView(K),Zt===!0&&tt.setGlobalState(T.clippingPlanes,K),X&&pt.viewport(j.copy(X)),Y.length>0&&So(Y,H,K),St.length>0&&So(St,H,K),It.length>0&&So(It,H,K),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Xd(I,H,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new jn(1,1,{generateMipmaps:!0,type:Pt?gi:xn,minFilter:ai,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let St=E.state.transmissionRenderTarget[X.id],It=X.viewport||j;St.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let yt=T.getRenderTarget(),bt=T.getActiveCubeFace(),Bt=T.getActiveMipmapLevel();T.setRenderTarget(St),T.getClearColor($),ht=T.getClearAlpha(),ht<1&&T.setClearColor(16777215,.5),T.clear(),Jt&&z.render(K);let se=T.toneMapping;T.toneMapping=Ri;let ge=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Zt===!0&&tt.setGlobalState(T.clippingPlanes,X),So(I,K,X),Gt.updateMultisampleRenderTarget(St),Gt.updateRenderTargetMipmap(St),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let xe=0,je=H.length;xe<je;xe++){let Be=H[xe],{object:De,geometry:En,material:Lt,group:Ln}=Be;if(Lt.side===ye&&De.layers.test(X.layers)){let be=Lt.side;Lt.side=on,Lt.needsUpdate=!0,qd(De,K,X,En,Lt,Ln),Lt.side=be,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Gt.updateMultisampleRenderTarget(St),Gt.updateRenderTargetMipmap(St))}T.setRenderTarget(yt,bt,Bt),T.setClearColor($,ht),ge!==void 0&&(X.viewport=ge),T.toneMapping=se}function So(I,H,K){let X=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,St=I.length;Y<St;Y++){let It=I[Y],{object:yt,geometry:bt,group:Bt}=It,se=It.material;se.allowOverride===!0&&X!==null&&(se=X),yt.layers.test(K.layers)&&qd(yt,H,K,bt,se,Bt)}}function qd(I,H,K,X,Y,St){R!==null&&Y.isNodeMaterial&&R.setObject(I,Y),I.onBeforeRender(T,H,K,X,Y,St),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(T,H,K,X,I,St),Y.transparent===!0&&Y.side===ye&&Y.forceSinglePass===!1?(Y.side=on,Y.needsUpdate=!0,T.renderBufferDirect(K,H,X,Y,I,St),Y.side=Ai,Y.needsUpdate=!0,T.renderBufferDirect(K,H,X,Y,I,St),Y.side=ye):T.renderBufferDirect(K,H,X,Y,I,St),I.onAfterRender(T,H,K,X,Y,St)}function Yd(I){let H=0;for(let K of I)K.texture!==null&&H++;return H}function ua(I,H,K){H.isScene!==!0&&(H=ae);let X=Ot.get(I),Y=E.state.lights,St=E.state.shadowsArray,It=Y.state.version,yt=nt.getParameters(I,Y.state,St,H,K,E.state.lightProbeGridArray),bt=nt.getProgramCacheKey(yt),Bt=X.programs;X.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let se=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;X.envMap=F.get(I.envMap||X.environment,se),X.envMapRotation=X.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,Bt===void 0&&(I.addEventListener("dispose",Pe),Bt=new Map,X.programs=Bt,X.programVariants=new Map);let ge=Bt.get(bt);if(ge!==void 0){if(X.currentProgram===ge&&X.lightsStateVersion===It)return $d(I,yt),ge}else yt.uniforms=nt.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,K,yt),I.onBeforeCompile(yt,T),ge=nt.acquireProgram(yt,bt),Bt.set(bt,ge),X.uniforms=yt.uniforms;let Pt=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Pt.clippingPlanes=tt.uniform),$d(I,yt),X.needsLights=dg(I),X.lightsStateVersion=It,X.needsLights&&(Pt.ambientLightColor.value=Y.state.ambient,Pt.lightProbe.value=Y.state.probe,Pt.sunLights.value=Y.state.sun,Pt.sunLightShadows.value=Y.state.sunShadow,Pt.directionalLights.value=Y.state.directional,Pt.directionalLightShadows.value=Y.state.directionalShadow,Pt.spotLights.value=Y.state.spot,Pt.spotLightShadows.value=Y.state.spotShadow,Pt.rectAreaLights.value=Y.state.rectArea,Pt.ltc_1.value=Y.state.rectAreaLTC1,Pt.ltc_2.value=Y.state.rectAreaLTC2,Pt.pointLights.value=Y.state.point,Pt.pointLightShadows.value=Y.state.pointShadow,Pt.hemisphereLights.value=Y.state.hemi,Pt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pt.sunShadowCascade.value=Y.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Y.state.spotLightMatrix,Pt.spotLightMap.value=Y.state.spotLightMap,Pt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Yd(E.state.lightProbeGridArray),X.currentProgram=ge,X.uniformsList=null,ge}function cg(I,H,K,X,Y){let St=Ot.get(I),It=St.currentProgram.id+","+X+","+Y,yt=St.programVariants.get(It);return yt===void 0?(yt=ua(I,H,K),St.programVariants.set(It,yt)):(St.currentProgram=yt,St.uniformsList=null,St.outputColorSpace=X,St.toneMapping=Y),yt}function Kd(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=ia.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function $d(I,H){let K=Ot.get(I);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function hg(I,H,K,X,Y){H.isScene!==!0&&(H=ae),Gt.resetTextureUnits();let St=H.fog,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,yt=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:de.workingColorSpace,bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Bt=F.get(X.envMap||It,bt),se=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ge=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pt=!!K.morphAttributes.position,xe=!!K.morphAttributes.normal,je=!!K.morphAttributes.color,Be=Ri;X.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Be=T.toneMapping);let De=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,En=De!==void 0?De.length:0,Lt=Ot.get(X),Ln=E.state.lights;if(Zt===!0&&(Xt===!0||I!==q)){let He=I===q&&X.id===G;tt.setState(X,I,He)}let be=!1,Ns=!1;X.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Ln.state.version||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==Bt||X.fog===!0&&Lt.fog!==St||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==tt.numPlanes||Lt.numIntersection!==tt.numIntersection)||Lt.vertexAlphas!==se||Lt.vertexTangents!==ge||Lt.morphTargets!==Pt||Lt.morphNormals!==xe||Lt.morphColors!==je||Lt.morphTargetsCount!==En||Lt.numLightProbeGrids!==Yd(E.state.lightProbeGridArray)?be=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==Be)&&(Ns=!0):(be=!0,Lt.__version=X.version);let wn=Lt.currentProgram;(be===!0||Ns===!0)&&(wn=Ns===!0?cg(X,H,Y,yt,Be):ua(X,H,Y),R&&X.isNodeMaterial&&R.onUpdateProgram(X,wn,Lt));let Eo=!1,ds=!1,Ds=!1,ve=wn.getUniforms(),Mn=Lt.uniforms;if(pt.useProgram(wn.program)&&(Eo=!0,ds=!0,Ds=!0),X.id!==G&&(G=X.id,ds=!0),Eo||q!==I){pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ve.setValue(k,"projectionMatrix",I.projectionMatrix),ve.setValue(k,"viewMatrix",I.matrixWorldInverse);let fn=ve.map.cameraPosition;fn!==void 0&&fn.setValue(k,Ee.setFromMatrixPosition(I.matrixWorld)),ue.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),q!==I&&(q=I,ds=!0,Ds=!0)}if(Lt.needsLights&&(Ln.state.sunShadowMap.length>0&&ve.setValue(k,"sunShadowMap",Ln.state.sunShadowMap,Gt),Ln.state.directionalShadowMap.length>0&&ve.setValue(k,"directionalShadowMap",Ln.state.directionalShadowMap,Gt),Ln.state.spotShadowMap.length>0&&ve.setValue(k,"spotShadowMap",Ln.state.spotShadowMap,Gt),Ln.state.pointShadowMap.length>0&&ve.setValue(k,"pointShadowMap",Ln.state.pointShadowMap,Gt)),Y.isSkinnedMesh){ve.setOptional(k,Y,"bindMatrix"),ve.setOptional(k,Y,"bindMatrixInverse");let He=Y.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ve.setValue(k,"boneTexture",He.boneTexture,Gt))}Y.isBatchedMesh&&(ve.setOptional(k,Y,"batchingTexture"),ve.setValue(k,"batchingTexture",Y._matricesTexture,Gt),ve.setOptional(k,Y,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",Y._indirectTexture,Gt),ve.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",Y._colorsTexture,Gt));let hi=K.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&et.update(Y,K,wn),(ds||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,ve.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(Mn.envMapIntensity.value=H.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=s1()),ds){if(ve.setValue(k,"toneMappingExposure",T.toneMappingExposure),Lt.needsLights&&ug(Mn,Ds),St&&X.fog===!0&&mt.refreshFogUniforms(Mn,St),mt.refreshMaterialUniforms(Mn,X,Z,Ct,E.state.transmissionRenderTarget[I.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let He=v,fn=0;for(let ki of E.state.lightProbeGridArray)ki.texture!==null&&(He.textures[fn]=ki.texture,He.min[fn]=ki.boundingBox.min,He.max[fn]=ki.boundingBox.max,He.resolution[fn]=ki.resolution,fn++);for(let ki in He)He[ki].length=fn;Mn.probesSH.value=He.textures,Mn.probesMin.value=He.min,Mn.probesMax.value=He.max,Mn.probesResolution.value=He.resolution}ia.upload(k,Kd(Lt),Mn,Gt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ia.upload(k,Kd(Lt),Mn,Gt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(k,"center",Y.center),ve.setValue(k,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(k,"normalMatrix",Y.normalMatrix),ve.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let He=X.uniformsGroups;for(let fn=0,ki=He.length;fn<ki;fn++){let Jd=He[fn];Vt.update(Jd,wn),Vt.bind(Jd,wn)}}return wn}function ug(I,H){I.ambientLightColor.needsUpdate=H,I.lightProbe.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function dg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,H,K){let X=Ot.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ot.get(I.texture).__webglTexture=H,Ot.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let K=Ot.get(I);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,K=0){V=I,U=H,O=K;let X=null,Y=!1,St=!1;if(I){let yt=Ot.get(I);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(k.FRAMEBUFFER,yt.__webglFramebuffer),j.copy(I.viewport),ct.copy(I.scissor),Rt=I.scissorTest,pt.viewport(j),pt.scissor(ct),pt.setScissorTest(Rt),G=-1;return}else if(yt.__webglFramebuffer===void 0)Gt.setupRenderTarget(I);else if(yt.__hasExternalTextures)Gt.rebindTextures(I,Ot.get(I.texture).__webglTexture,Ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let se=I.depthTexture;if(yt.__boundDepthTexture!==se){if(se!==null&&Ot.has(se)&&(I.width!==se.image.width||I.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(I)}}let bt=I.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(St=!0);let Bt=Ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?X=Bt[H][K]:X=Bt[H],Y=!0):I.samples>0&&Gt.useMultisampledRTT(I)===!1?X=Ot.get(I).__webglMultisampledFramebuffer:Array.isArray(Bt)?X=Bt[K]:X=Bt,j.copy(I.viewport),ct.copy(I.scissor),Rt=I.scissorTest}else j.copy(at).multiplyScalar(Z).floor(),ct.copy(ft).multiplyScalar(Z).floor(),Rt=At;if(K!==0&&(X=N),pt.bindFramebuffer(k.FRAMEBUFFER,X)&&pt.drawBuffers(I,X),pt.viewport(j),pt.scissor(ct),pt.setScissorTest(Rt),Y){let yt=Ot.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,yt.__webglTexture,K)}else if(St){let yt=H;for(let bt=0;bt<I.textures.length;bt++){let Bt=Ot.get(I.textures[bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+bt,Bt.__webglTexture,K,yt)}}else if(I!==null&&K!==0){let yt=Ot.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,K)}G=-1};function Zd(I){let H=Ot.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=ue.textureFormatReadable(I.format),H.__typeReadable=ue.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,K,X,Y,St,It,yt=0){if(!(I&&I.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It],Array.isArray(bt)&&(bt=bt[0])),bt){pt.bindFramebuffer(k.FRAMEBUFFER,bt);try{let Bt=I.textures[yt],se=Bt.format,ge=Bt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let Pt=Zd(Bt);if(Pt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-X&&K>=0&&K<=I.height-Y&&k.readPixels(H,K,X,Y,lt.convert(se),lt.convert(ge),St)}finally{let Bt=V!==null?Ot.get(V).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,H,K,X,Y,St,It,yt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&It!==void 0&&(bt=bt[It],Array.isArray(bt)&&(bt=bt[0])),bt)if(H>=0&&H<=I.width-X&&K>=0&&K<=I.height-Y){pt.bindFramebuffer(k.FRAMEBUFFER,bt);let Bt=I.textures[yt],se=Bt.format,ge=Bt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+yt);let Pt=Zd(Bt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,xe),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(H,K,X,Y,lt.convert(se),lt.convert(ge),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let je=V!==null?Ot.get(V).__webglFramebuffer:null;pt.bindFramebuffer(k.FRAMEBUFFER,je);let Be=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Mp(k,Be,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,xe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(xe),k.deleteSync(Be),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(I.image.width*X),St=Math.floor(I.image.height*X),It=H!==null?H.x:0,yt=H!==null?H.y:0;Gt.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,It,yt,Y,St),pt.unbindTexture()},this.copyTextureToTexture=function(I,H,K=null,X=null,Y=0,St=0){let It,yt,bt,Bt,se,ge,Pt,xe,je,Be=I.isCompressedTexture?I.mipmaps[St]:I.image;if(K!==null)It=K.max.x-K.min.x,yt=K.max.y-K.min.y,bt=K.isBox3?K.max.z-K.min.z:1,Bt=K.min.x,se=K.min.y,ge=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-Y);It=Math.floor(Be.width*ve),yt=Math.floor(Be.height*ve),I.isDataArrayTexture?bt=Be.depth:I.isData3DTexture?bt=Math.floor(Be.depth*ve):bt=1,Bt=0,se=0,ge=0}X!==null?(Pt=X.x,xe=X.y,je=X.z):(Pt=0,xe=0,je=0);let De=lt.convert(H.format),En=lt.convert(H.type),Lt;H.isData3DTexture?(Gt.setTexture3D(H,0),Lt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Gt.setTexture2DArray(H,0),Lt=k.TEXTURE_2D_ARRAY):(Gt.setTexture2D(H,0),Lt=k.TEXTURE_2D),pt.activeTexture(k.TEXTURE0),pt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),pt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),pt.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=pt.getParameter(k.UNPACK_ROW_LENGTH),be=pt.getParameter(k.UNPACK_IMAGE_HEIGHT),Ns=pt.getParameter(k.UNPACK_SKIP_PIXELS),wn=pt.getParameter(k.UNPACK_SKIP_ROWS),Eo=pt.getParameter(k.UNPACK_SKIP_IMAGES);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Be.width),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Be.height),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),pt.pixelStorei(k.UNPACK_SKIP_ROWS,se),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,ge);let ds=I.isDataArrayTexture||I.isData3DTexture,Ds=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let ve=Ot.get(I),Mn=Ot.get(H),hi=Ot.get(ve.__renderTarget),He=Ot.get(Mn.__renderTarget);pt.bindFramebuffer(k.READ_FRAMEBUFFER,hi.__webglFramebuffer),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let fn=0;fn<bt;fn++)ds&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,Y,ge+fn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ot.get(H).__webglTexture,St,je+fn)),k.blitFramebuffer(Bt,se,Bt+It,se+yt,Pt,xe,Pt+It,xe+yt,k.DEPTH_BUFFER_BIT,k.NEAREST);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||Ot.has(I)){let ve=Ot.get(I),Mn=Ot.get(H);pt.bindFramebuffer(k.READ_FRAMEBUFFER,b),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,D);for(let hi=0;hi<bt;hi++)ds?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,Y,ge+hi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,Y),Ds?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mn.__webglTexture,St,je+hi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mn.__webglTexture,St),Y!==0?k.blitFramebuffer(Bt,se,Bt+It,se+yt,Pt,xe,Pt+It,xe+yt,k.COLOR_BUFFER_BIT,k.NEAREST):Ds?k.copyTexSubImage3D(Lt,St,Pt,xe,je+hi,Bt,se,It,yt):k.copyTexSubImage2D(Lt,St,Pt,xe,Bt,se,It,yt);pt.bindFramebuffer(k.READ_FRAMEBUFFER,null),pt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ds?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Lt,St,Pt,xe,je,It,yt,bt,De,En,Be.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Lt,St,Pt,xe,je,It,yt,bt,De,Be.data):k.texSubImage3D(Lt,St,Pt,xe,je,It,yt,bt,De,En,Be):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,Pt,xe,It,yt,De,En,Be.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,Pt,xe,Be.width,Be.height,De,Be.data):k.texSubImage2D(k.TEXTURE_2D,St,Pt,xe,It,yt,De,En,Be);pt.pixelStorei(k.UNPACK_ROW_LENGTH,Ln),pt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,be),pt.pixelStorei(k.UNPACK_SKIP_PIXELS,Ns),pt.pixelStorei(k.UNPACK_SKIP_ROWS,wn),pt.pixelStorei(k.UNPACK_SKIP_IMAGES,Eo),St===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Lt),pt.unbindTexture()},this.initRenderTarget=function(I){Ot.get(I).__webglFramebuffer===void 0&&Gt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Gt.setTextureCube(I,0):I.isData3DTexture?Gt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Gt.setTexture2DArray(I,0):Gt.setTexture2D(I,0),pt.unbindTexture()},this.resetState=function(){U=0,O=0,V=null,pt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}});function Uu(n,t){if(t===$h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(t===ea||t===Qa){let e=n.getIndex();if(e===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),e=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=e.count-2,s=[];if(t===ea)for(let r=1;r<=i;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),n}var Lm=da(()=>{Xn()});function Nm(n){let t=new Map,e=new Map,i=n.clone();return Dm(n,i,function(s,r){t.set(r,s),e.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Dm(n,t,e){e(n,t);for(let i=0;i<n.children.length;i++)Dm(n.children[i],t.children[i],e)}var Fm=da(()=>{Xn()});var Hm={};pg(Hm,{GLTFLoader:()=>ku});function T1(){let n={};return{get:function(t){return n[t]},add:function(t,e){n[t]=e},remove:function(t){delete n[t]},removeAll:function(){n={}}}}function We(n,t,e){let i=n.json.materials[t];return i.extensions&&i.extensions[e]?i.extensions[e]:null}function C1(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ji({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ai})),n.DefaultMaterial}function or(n,t,e){for(let i in e.extensions)n[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function Ui(n,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(n.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function I1(n,t,e){let i=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(i){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function P1(n,t){if(n.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)n.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(n.morphTargetInfluences.length===e.length){n.morphTargetDictionary={};for(let i=0,s=e.length;i<s;i++)n.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function L1(n){let t,e=n.extensions&&n.extensions[fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+zu(e.attributes):t=n.indices+":"+zu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)t+=":"+zu(n.targets[i]);return t}function zu(n){let t="",e=Object.keys(n).sort();for(let i=0,s=e.length;i<s;i++)t+=e[i]+":"+n[e[i]]+";";return t}function ud(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function N1(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function F1(n,t,e){let i=t.attributes,s=new Qn;if(i.POSITION!==void 0){let o=e.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new B(l[0],l[1],l[2]),new B(c[0],c[1],c[2])),o.normalized){let h=ud(ca[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new B,l=new B;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let M=ud(ca[d.componentType]);l.multiplyScalar(M)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new kn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function zm(n,t,e){let i=t.attributes,s=[];function r(a,o){return e.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=hd[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(t.indices!==void 0&&!n.index){let a=e.getDependency("accessor",t.indices).then(function(o){n.setIndex(o)});s.push(a)}return de.workingColorSpace!==Dn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${de.workingColorSpace}" not supported.`),Ui(n,t),F1(n,t,e),Promise.all(s).then(function(){return t.targets!==void 0?I1(n,t.targets,e):n})}var ku,fe,Hu,Gu,Vu,Wu,Xu,qu,Yu,Ku,$u,Zu,Ju,ju,Qu,td,ed,nd,id,yc,sd,km,co,Um,rd,ad,od,ld,vc,A1,cd,li,ca,Om,Bm,Ou,hd,bs,R1,Bu,D1,dd,Gm=da(()=>{Xn();Lm();Fm();ku=class extends Ti{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Wu(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new Vu(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new yc(e,fe.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new yc(e,fe.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new sd(e)})}load(t,e,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ss.extractUrlBase(t);a=ss.resolveURL(c,this.path)}else a=ss.extractUrlBase(t);this.manager.itemStart(t);let o=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Yr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,a,function(h){e(h),r.manager.itemEnd(t)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,s){let r,a={},o={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===km){try{a[fe.KHR_BINARY_GLTF]=new rd(t)}catch(u){s&&s(u);return}r=JSON.parse(a[fe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new dd(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case fe.KHR_MATERIALS_UNLIT:a[u]=new Gu;break;case fe.KHR_DRACO_MESH_COMPRESSION:a[u]=new ad(r,this.dracoLoader);break;case fe.KHR_TEXTURE_TRANSFORM:a[u]=new od;break;case fe.KHR_MESH_QUANTIZATION:a[u]=new ld;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(t,e){let i=this;return new Promise(function(s,r){i.parse(t,e,s,r)})}};fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hu=class{constructor(t){this.parser=t,this.name=fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let i=0,s=e.length;i<s;i++){let r=e[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,i="light:"+t,s=e.cache.get(i);if(s)return s;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new rt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new is(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Va(h),c.distance=u;break;case"spot":c=new Ga(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(i,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,i=this.parser,r=i.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(e.cache,o,l)})}},Gu=class{constructor(){this.name=fe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ge}extendParams(t,e,i){let s=[];t.color=new rt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Dn),t.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(t,"map",r.baseColorTexture,Le))}return Promise.all(s)}},Vu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);return i===null||i.emissiveStrength!==void 0&&(e.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Wu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(e.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new $t(r,r)}return Promise.all(s)}},Xu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},qu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);return i===null||(e.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Yu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(e.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(e.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Ku=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SHEEN}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];if(e.sheenColor=new rt(0,0,0),e.sheenRoughness=0,e.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return i.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",i.sheenColorTexture,Le)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},$u=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(e.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Zu=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_VOLUME}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",i.thicknessTexture)),e.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return e.attenuationColor=new rt().setRGB(r[0],r[1],r[2],Dn),Promise.all(s)}},Ju=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_IOR}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);return i===null||(e.ior=i.ior!==void 0?i.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},ju=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];e.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return e.specularColor=new rt().setRGB(r[0],r[1],r[2],Dn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",i.specularColorTexture,Le)),Promise.all(s)}},Qu=class{constructor(t){this.parser=t,this.name=fe.EXT_MATERIALS_BUMP}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return e.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",i.bumpTexture)),Promise.all(s)}},td=class{constructor(t){this.parser=t,this.name=fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return We(this.parser,t,this.name)!==null?Fn:null}extendMaterialParams(t,e){let i=We(this.parser,t,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(e.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(e.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},ed=class{constructor(t){this.parser=t,this.name=fe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,i=e.json,s=i.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}},nd=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}},id=class{constructor(t){this.parser=t,this.name=fe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,i=this.parser,s=i.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let a=r.extensions[e],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(t,a.source,l)}},yc=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},sd=class{constructor(t){this.name=fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=e.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let M=new Yt,g=new B,m=new Me,_=new B(1,1,1),y=new $e(p.geometry,p.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&_.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,M.compose(g,m,_));let v=null;for(let S in l)if(S==="_COLOR_0"){let E=l[S];y.instanceColor=new $i(E.array,E.itemSize,E.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let x=y.geometry;v=new re,v.name=x.name;for(let w in x.attributes)v.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)v.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)v.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),y.geometry=v}let E=l[S];v.setAttribute(S,new $i(E.array,E.itemSize,E.normalized))}ke.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},km="glTF",co=12,Um={JSON:1313821514,BIN:5130562},rd=class{constructor(t){this.name=fe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,co),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-co,r=new DataView(t,co),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Um.JSON){let c=new Uint8Array(t,co+a,o);this.content=i.decode(c)}else if(l===Um.BIN){let c=co+a;this.body=t.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ad=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let i=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=hd[h]||h.toLowerCase();o[u]=a[h]}for(let h in t.attributes){let u=hd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[t.attributes[h]],f=ca[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let M=f.attributes[p],g=l[p];g!==void 0&&(M.normalized=g)}u(f)},o,c,Dn,d)})})}},od=class{constructor(){this.name=fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let i=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*i,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*i,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},ld=class{constructor(){this.name=fe.KHR_MESH_QUANTIZATION}},vc=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let a=0;a!==s;a++)e[a]=i[r+a];return e}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-e,u=(i-e)/h,d=u*u,f=d*u,p=t*c,M=p-c,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+u;for(let v=0;v!==o;v++){let S=a[M+v+o],E=a[M+v+l]*h,x=a[p+v+o],w=a[p+v]*h;r[v]=_*S+y*E+g*x+m*w}return r}},A1=new Me,cd=class extends vc{interpolate_(t,e,i,s){let r=super.interpolate_(t,e,i,s);return A1.fromArray(r).normalize().toArray(r),r}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Om={9728:Ke,9729:ze,9984:bl,9985:Qr,9986:Qs,9987:ai},Bm={33071:yn,33648:Fr,10497:mn},Ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},R1={CUBICSPLINE:void 0,LINEAR:Hs,STEP:ks},Bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};D1=new Yt,dd=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new T1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return or(r,o,s),Ui(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let a=e[s].joints;for(let o=0,l=a.length;o<l;o++)t[a[o]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let a=t[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){let s=t(e[i]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let i=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&i.push(r)}return i}getDependency(t,e){let i=t+":"+e,s=this.cache.get(i);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(i,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let i=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,a){return i.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[fe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(ss.resolveURL(e.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){let s=e.byteLength||0,r=e.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(t){let e=this,i=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ou[s.type],o=ca[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new te(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Ou[s.type],c=ca[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,M,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=e.cache.get(_);y||(M=new c(o,m*f,s.count*f/h),y=new Hr(M,f/h),e.cache.add(_,y)),g=new Gr(y,l,d%f/h,p)}else o===null?M=new c(s.count*l):M=new c(o,d,s.count*l),g=new te(M,l,p);if(s.sparse!==void 0){let m=Ou.SCALAR,_=ca[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new _(a[1],y,s.sparse.count*m),E=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new te(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,w=S.length;x<w;x++){let P=S[x];if(g.setX(P,E[x*l]),l>=2&&g.setY(P,E[x*l+1]),l>=3&&g.setZ(P,E[x*l+2]),l>=4&&g.setW(P,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){let e=this.json,i=this.options,r=e.textures[t].source,a=e.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,i){let s=this,r=this.json,a=r.textures[t],o=r.images[e],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Om[d.magFilter]||ze,h.minFilter=Om[d.minFilter]||ai,h.wrapS=Bm[d.wrapS]||mn,h.wrapT=Bm[d.wrapT]||mn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ke&&h.minFilter!==ze,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let i=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());let a=s.images[t],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let M=f;e.isImageBitmapLoader===!0&&(M=function(g){let m=new an(g);m.needsUpdate=!0,f(m)}),e.load(ss.resolveURL(d,r.path),M,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Ui(d,a),d.userData.mimeType=a.mimeType||N1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[fe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[fe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[fe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),t[e]=a,a})}assignFinalMaterial(t){let e=t.geometry,i=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Xr,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(t.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Wr,An.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return Ji}loadMaterial(t){let e=this,i=this.json,s=this.extensions,r=i.materials[t],a,o={},l=r.extensions||{},c=[];if(l[fe.KHR_MATERIALS_UNLIT]){let u=s[fe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,e))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new rt(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Dn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,Le)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=ye);let h=r.alphaMode||Bu.OPAQUE;if(h===Bu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Bu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ge&&(c.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new $t(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ge&&(c.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ge){let u=r.emissiveFactor;o.emissive=new rt().setRGB(u[0],u[1],u[2],Dn)}return r.emissiveTexture!==void 0&&a!==Ge&&c.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Le)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ui(u,r),e.associations.set(u,{materials:t}),r.extensions&&or(s,u,r),u})}createUniqueName(t){let e=Fe.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return zm(l,o,e)})}let a=[];for(let o=0,l=t.length;o<l;o++){let c=t[o],h=L1(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[fe.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=zm(new re,c,e),c.mode===li.TRIANGLE_STRIP?d=d.then(f=>Uu(f,Qa)):c.mode===li.TRIANGLE_FAN&&(d=d.then(f=>Uu(f,ea))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let e=this,i=this.json,s=this.extensions,r=i.meshes[t],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?C1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(e.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let M=h[f],g=a[f],m,_=c[f];if(g.mode===li.TRIANGLES||g.mode===li.TRIANGLE_STRIP||g.mode===li.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,v=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&v?new Pa(M,_):new Dt(M,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===li.LINES)m=new Na(M,_);else if(g.mode===li.LINE_STRIP)m=new Xs(M,_);else if(g.mode===li.LINE_LOOP)m=new Da(M,_);else if(g.mode===li.POINTS)m=new qs(M,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&P1(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Ui(m,r),g.extensions&&or(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&or(s,u[0],r),u[0];let d=new Kt;r.extensions&&or(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e,i=this.json.cameras[t],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new rn(er.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(e=new $s(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),Ui(e,i),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],i=[];for(let s=0,r=e.joints.length;s<r;s++)i.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Yt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new La(o,l)})}loadAnimation(t){let e=this.json,i=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],M=f.target,g=M.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;M.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),h.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],M=u[3],g=u[4],m=[];for(let y=0,v=d.length;y<v;y++){let S=d[y],E=f[y],x=p[y],w=M[y],P=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let T=i._createAnimationTracks(S,E,x,w,P);if(T)for(let C=0;C<T.length;C++)m.push(T[C])}let _=new qr(r,void 0,m);return Ui(_,s),_})}createNodeMesh(t){let e=this.json,i=this,s=e.nodes[t];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(t){let e=this.json,i=this,s=e.nodes[t],r=i._loadNodeShallow(t),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,D1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new B().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,i=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Vr:c.length>1?h=new Kt:c.length===1?h=c[0]:h=new ke,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ui(h,r),r.extensions&&or(i,h,r),r.matrix!==void 0){let u=new Yt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,i=this.json.scenes[t],s=this,r=new Kt;i.name&&(r.name=s.createUniqueName(i.name)),Ui(r,i),i.extensions&&or(e,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Nm(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof An||d instanceof an)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,i,s,r){let a=[],o=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(o);let h;switch(bs[r.path]){case bs.weights:h=ts;break;case bs.rotation:h=bi;break;case bs.translation:case bs.scale:h=ns;break;default:i.itemSize===1?h=ts:h=ns;break}let u=s.interpolation!==void 0?R1[s.interpolation]:Hs,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let M=new h(l[f]+"."+bs[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let i=ud(e.constructor),s=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)s[r]=e[r]*i;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){let s=this instanceof bi?cd:vc;return new s(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});Xn();var L={topSpeed:21,accel:10,brake:15,coastDrag:.9,slopeGravity:.45,grassDrag:5,grassTop:.6,steerRate:2.1,gripLat:12,bermGrip:.7,slideScrub:.6,tapeDrag:9,tapeWobble:.35,tapeBounce:.3,tapeAirLoss:.12,gravity:14,launchScale:1,liftSpeed:1.5,soak:.07,liftOff:.03,airPitchRate:2.6,airAssist:.55,scrubVy:.72,airLeanMax:.75,airLeanRate:2.2,airWhipMax:.42,airWhipRate:1.1,airStraighten:5,landSmooth:.42,landCrash:1.05,landWhipCrash:.4,landLeanCrash:.75,landSideSmooth:.45,roughScrub:.45,hardImpact:12.5,crashImpact:19,wobbleTime:.9,crashTime:1.8,fenceNet:4,fenceNetReach:45,fenceNetJump:7.8,camRiderEye:[.12,1.72],camRiderDown:.36,camRiderFov:70,camRiderFovSpeed:8,camRiderPitch:.55,camRiderPitchRate:6,camRiderRoll:.45,camRiderBendLook:.3,camRiderShake:.004,camRiderBump:.012,camRiderBody:.55,camRiderClear:.45,camGroundClear:.9,camRiderGap:1.6,camRiderHard:1.15,camPackLift:1,camFenceGap:.6,camRespawnGlide:.8,lodFar:30,bikeTravel:.22,bikeTravelScale:.9,riderSitLean:.3,riderSitDrop:.1,riderPoseRate:4,camRigAt:[.74,-.6],camRigShoulder:[.32,-.52,.27],tagMaxDist:60,tagNear:14,tagMinScale:.6,tagBehindScale:.62,tagBehindAlpha:.45,lensRoost:60,lensCrash:26,whoopsHeight:.45,keyThrRampUp:.18,keyThrRampDown:.1,keyBrakeRamp:.12,keySteerRamp:.16,keySteerRelease:.09,keySteerCurve:1.3,keyPitchRamp:.12,padDeadZone:.08,padSteerExpo:.35,padThrExpo:.2,padSmooth:.05,aiLatAcc:14,aiBrake:11,aiAccel:6,aiWhoopsSpeed:18,aiJumpDepth:.9,aiPitchError:.5,aiPace:{"B. MARSH":1.06,"K. RENNARD":1.02,"T. OLVERA":.98,"L. QUARRY":.94},aiForm:.02,aiMistake:.1,aiMistakeErr:.62,aiRubber:.01,sndEngine:"2T",sndGearTops:[9,13.3,16.4,18.9,21.9],sndIdleRpm:1800,sndShiftRpm2T:9200,sndLimiter2T:12e3,sndShiftRpm4T:9300,sndLimiter4T:10500,sndPartShift:.7,sndDownRpm:.62,sndDownRpmBrake:.8,sndSlowing:2.5,sndShiftGap:.6,sndDipTime:.12,sndDipDepth:.85,sndKnock:.5,sndBlipSize:.18,sndBlipTime:.16,sndLimiterRate:16,sndLimiterDrop:.05,sndOverrun:.6,sndAirRevRate:26e3,sndAirRevFall:9e3,sndAirRevGain:.4,sndClutchRpm:6200,sndEngineLevel:.55,sndOthersLevel:.5,sndOthersMax:3,sndOthersRange:80,sndDoppler:.6,sndDetune:[0,-.035,.022,-.014,.041],sndRiderCamEngine:1.2,sndRiderCamWind:1.6,sndThump:.6,sndDirt:.1,sndWind:.07,sndCrowd:.05,sndWhoops:.3,sndSampleLevel:.35,useReferenceSamples:!1,wearPerPass:22,wearStart:30,wearLanding:70,wearUpload:.25,wearDark:.42,wearRut:.55,dirtDamp:.3,dirtDry:.22,sunElevation:36,sunAzimuth:215,fogNear:140,fogFar:520,cloudDrift:.004,cloudCover:.55,crowdBob:.06,flagWave:1,dustSize:1,dustAmount:1,dustDryBoost:.8,dustPlume:2.2,roostRate:35,parkGrassTop:.85,parkGrassDrag:1.2,parkWearPerPass:26,parkMinimap:!0,wheelies:!0,wheelieThr:.85,wheelieStart:.5,wheelieMinV:2.5,wheelieMaxV:16.4,wheelieLand:.3,wheeliePop:.8,wheelieUp:1.1,wheelieDown:.6,wheelieDrop:1.4,wheelieSettle:.8,wheelieBal:[.7,.96],wheelieTip:.8,wheelieLoop:1.22,wheelieBrake:3,wheelieResp:6,wheelieRespDown:14,wheelieAccel:.12,wheelieSteer:.6,tricks:!0,flipStart:1.3,flipAccBack:5,flipAccFront:4,flipRateMax:4.6,flipDamp:.5,flipAssist:.9,flipPivot:.8,noHandOn:7,noHandOff:6,noHandLand:.35,noHandWarn:.4,trickBackPts:1e3,trickFrontPts:1200,trickNoHandPts:500,trickWheeliePts:150,trickMinNoHand:.2,trickMinWheelie:.8,comboStep:.5,comboMax:5,comboWindow:4};var _n=5,On=_n+2.2,im=.84,Ue=On+1.8,Ve=1.1,r1=.5,a1=[{t:"S",len:95,name:"start straight",feats:[]},{t:"A",r:17,a:120,bank:1.6,name:"turn 1 berm"},{t:"S",len:80,name:"back chute",feats:[{k:"table",at:26,H:1.2,face:22,top:7,land:15,name:"small table"}]},{t:"A",r:24,a:-30,bank:0,name:"right kink"},{t:"S",len:110,name:"big jump straight",feats:[{k:"table",at:34,H:2.5,face:27,top:13,land:18,name:"big table"}]},{t:"A",r:15,a:150,bank:1.8,name:"bowl berm"},{t:"S",len:70,name:"whoops",feats:[{k:"whoops",at:18,n:7,gap:3.6,name:"whoops"}]},{t:"A",r:8.5,a:-150,bank:0,name:"flat hairpin"},{t:"S",len:110,name:"step-up straight",feats:[{k:"step",at:22,H:2.2,face:30,plateau:32,down:16,name:"step-up"}]},{t:"A",r:23,a:180,bank:1.5,name:"top berm"},{t:"S",len:75,name:"table straight",feats:[{k:"table",at:22,H:1.8,face:25,top:10,land:15,name:"medium table"}]},{t:"A",r:28,a:40,bank:0,name:"left flick"},{t:"A",r:28,a:-40,bank:0,name:"right flick"},{t:"S",len:60,name:"back stretch",fit:"X",feats:[]},{t:"A",r:22,a:90,bank:.9,name:"last turn"},{t:"S",len:13,name:"run to the line",fit:"Y",feats:[]}];function mc(n){let t=0,e=0,i=0;for(let s of n)if(s.t==="S")t+=Math.cos(i)*s.len,e-=Math.sin(i)*s.len;else{let r=s.a*Math.PI/180,a=Math.sign(r),o=s.r,l=t+Math.cos(i+a*Math.PI/2)*o,c=e-Math.sin(i+a*Math.PI/2)*o,h=i+r;t=l+Math.cos(h-a*Math.PI/2)*o,e=c-Math.sin(h-a*Math.PI/2)*o,i=h}return{x:t,z:e,th:i}}function o1(n){let t=n.map(s=>({...s})),e=t.findIndex(s=>s.fit==="X"),i=t.findIndex(s=>s.fit==="Y");for(let s=0;s<4;s++){let r=mc(t),a=1;t[e].len+=a;let o=mc(t);t[e].len-=a,t[i].len+=a;let l=mc(t);t[i].len-=a;let c=(o.x-r.x)/a,h=(l.x-r.x)/a,u=(o.z-r.z)/a,d=(l.z-r.z)/a,f=c*d-h*u,p=-r.x,M=-r.z;t[e].len+=(d*p-h*M)/f,t[i].len+=(-u*p+c*M)/f}return t}var as=n=>n*Math.PI/180;function l1(n){return n.k==="table"?n.H/Math.tan(as(n.face))+n.top+n.land:n.k==="step"?n.H/Math.tan(as(n.face))+n.plateau+n.down:n.k==="whoops"?n.n*n.gap:0}function sm(n,t){if(t<0)return 0;if(n.k==="table"){let e=n.H/Math.tan(as(n.face));if(t<e){let s=t/e;return n.H*(s<.3?s*s/.6:.15+(s-.3)*(.85/.7))}if(t<e+n.top)return n.H;let i=t-e-n.top;if(i<n.land){let s=i/n.land;return n.H*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="step"){let e=n.H/Math.tan(as(n.face));if(t<e){let s=t/e;return n.H*(s<.25?s*s/.5:.125+(s-.25)*(.875/.75))}if(t<e+n.plateau)return n.H;let i=t-e-n.plateau;if(i<n.down){let s=i/n.down;return n.H*(1-s*s*(3-2*s))}return 0}if(n.k==="whoops"){if(t>n.n*n.gap)return 0;let e=t/n.gap;return L.whoopsHeight*.5*(1-Math.cos(e*Math.PI*2))}return 0}function ir(n,t){return 3.2*Math.sin(n*.011+.6)*Math.cos(t*.013-.4)+1.6*Math.sin(n*.027+t*.019+1.1)+.6*Math.sin(t*.05-n*.012)}function rm(){let n=o1(a1),t=[],e=[],i=[],s=[],r=[],a=[],o=0,l=0,c=0,h=[],u=[],d=0;for(let S=0;S<n.length;S++){let E=n[S],x=E.t==="S"?E.len:Math.abs(as(E.a))*E.r;if(u.push({...E,s0:d,s1:d+x}),E.t==="S")for(let w of E.feats)h.push({...w,s0:d+w.at,s1:d+w.at+l1(w),seg:S});d+=x}let f=d,p=Math.round(f/r1),M=f/p;{let S=0,E=0,x=0;for(let w of u){w.x=S,w.z=E,w.th=x;let P=mc([w]),T=Math.cos(x),C=Math.sin(x),R=P.x*T+P.z*C,N=-P.x*C+P.z*T;S+=R,E+=N,x+=P.th}}let g=0;for(let S=0;S<p;S++){let E=S*M;for(;g<u.length-1&&E>=u[g].s1;)g++;let x=u[g],w=E-x.s0,P=0;if(x.t==="S")o=x.x+Math.cos(x.th)*w,l=x.z-Math.sin(x.th)*w,c=x.th;else{let C=Math.sign(x.a);P=C/x.r;let R=x.x+Math.cos(x.th+C*Math.PI/2)*x.r,N=x.z-Math.sin(x.th+C*Math.PI/2)*x.r;c=x.th+P*w,o=R+Math.cos(c-C*Math.PI/2)*x.r,l=N-Math.sin(c-C*Math.PI/2)*x.r}t.push(o),e.push(l),i.push(c),s.push(P),a.push(g);let T=0;if(x.t==="A"&&x.bank){let C=w/(x.s1-x.s0);T=x.bank*Math.min(1,C/.35,(1-C)/.35)}r.push(T*Math.sign(x.a||1))}let _=t.map((S,E)=>ir(S,e[E])).slice(),y=Math.round(30/M);for(let S=0;S<3;S++){let E=new Array(p),x=0;for(let w=-y;w<=y;w++)x+=_[(w+p)%p];for(let w=0;w<p;w++)E[w]=x/(2*y+1),x+=_[(w+y+1)%p]-_[(w-y+p)%p];_=E}let v={total:f,N:p,ds:M,xs:t,zs:e,ths:i,ks:s,bank:r,base:_,segs:u,feats:h,segOf:a,startS:f-25};v.featAt=S=>{let E=0;for(let x of h)S>=x.s0-1&&S<=x.s1+1&&(E+=sm(x,S-x.s0));return E},v.surf=(S,E)=>{let x=(Math.round(S/M)%p+p)%p,w=r[x],P=0;if(w!==0){let C=-Math.sign(w)*E;P=Math.abs(w)*Math.max(0,Math.min(1.3,(C+_n*.6)/(_n*1.6)))**1.6}let T=Math.max(0,Math.min(1,(_n+3.6-Math.abs(E))/2.1));return _[x]+v.featAt(S)*T+P},v.L=n,c1(v),d1(v);for(let S of h)S.k!=="whoops"&&(S.sLand=h1(S));return f1(v),v}function c1(n){let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let g=0;g<n.N;g++)t=Math.min(t,n.xs[g]),e=Math.max(e,n.xs[g]),i=Math.min(i,n.zs[g]),s=Math.max(s,n.zs[g]);let r=70,a=.5,o=Math.floor((t-r)/2)*2,l=Math.floor((i-r)/2)*2,c=Math.ceil((e+r-o)/a)+1,h=Math.ceil((s+r-l)/a)+1,u=new Int32Array(c*h).fill(-1),d=new Float32Array(c*h).fill(1e9),f=new Float32Array(c*h),p=26;for(let g=0;g<n.N;g++){let m=n.xs[g],_=n.zs[g],y=Math.max(0,Math.floor((m-p-o)/a)),v=Math.min(c-1,Math.ceil((m+p-o)/a)),S=Math.max(0,Math.floor((_-p-l)/a)),E=Math.min(h-1,Math.ceil((_+p-l)/a)),x=-Math.sin(n.ths[g]),w=-Math.cos(n.ths[g]);for(let P=S;P<=E;P++)for(let T=y;T<=v;T++){let C=o+T*a-m,R=l+P*a-_,N=C*C+R*R,b=P*c+T;N<d[b]&&(d[b]=N,u[b]=g,f[b]=C*x+R*w)}}let M=new Float32Array(c*h);for(let g=0;g<h;g++)for(let m=0;m<c;m++){let _=g*c+m,y=o+m*a,v=l+g*a,S=ir(y,v);if(u[_]<0){M[_]=S;continue}let E=f[_],x=Math.abs(E),w=n.surf(u[_]*n.ds,E),P=Math.max(0,Math.min(1,(x-(On+2))/14)),T=P*P*(3-2*P);M[_]=w*(1-T)+S*T}Object.assign(n,{gx0:o,gz0:l,gnx:c,gnz:h,G:a,gh:M,gnear:u,gside:f})}function so(n,t,e){let i=(t-n.gx0)/n.G,s=(e-n.gz0)/n.G,r=Math.floor(i),a=Math.floor(s);if(r<0||a<0||r>=n.gnx-1||a>=n.gnz-1)return n.outer(t,e);let o=i-r,l=s-a,c=n.gnx,h=n.gh,u=a*c+r,d=h[u],f=h[u+1],p=h[u+c],M=h[u+c+1];return o+l<=1?d+(f-d)*o+(p-d)*l:M+(p-M)*(1-o)+(f-M)*(1-l)}function Nt(n,t,e){if(n.tri)return so(n,t,e);let i=(t-n.gx0)/n.G,s=(e-n.gz0)/n.G,r=Math.floor(i),a=Math.floor(s);if(r<0||a<0||r>=n.gnx-1||a>=n.gnz-1)return ir(t,e);let o=i-r,l=s-a,c=n.gnx,h=n.gh,u=a*c+r;return(h[u]*(1-o)+h[u+1]*o)*(1-l)+(h[u+c]*(1-o)+h[u+c+1]*o)*l}function yu(n,t,e,i){return i.x=(Nt(n,t+.35,e)-Nt(n,t-.35,e))/(2*.35),i.z=(Nt(n,t,e+.35)-Nt(n,t,e-.35))/(2*.35),i}function ei(n,t,e,i){let s=Math.round((t-n.gx0)/n.G),r=Math.round((e-n.gz0)/n.G);if(s<0||r<0||s>=n.gnx||r>=n.gnz)return i.i=-1,i;let a=r*n.gnx+s;if(i.i=n.gnear[a],i.i>=0){let o=i.i,l=-Math.sin(n.ths[o]),c=-Math.cos(n.ths[o]),h=t-n.xs[o],u=e-n.zs[o];i.d=h*l+u*c,i.s=o*n.ds+(h*Math.cos(n.ths[o])-u*Math.sin(n.ths[o]))}return i}function h1(n){let t=n.H/Math.tan(as(n.face));return n.s0+t+(n.k==="table"?n.top+n.land*L.aiJumpDepth:n.plateau+n.down*.5*L.aiJumpDepth)}function u1(n){let t=Math.tan(as(n.face))*(n.k==="table"?1.2142857142857144:1.1666666666666667)*L.launchScale,e=n.H/Math.tan(as(n.face)),i=n.k==="table"?n.top+n.land*L.aiJumpDepth:n.plateau+n.down*.5*L.aiJumpDepth,s=n.H-sm(n,e+i);return Math.sqrt(L.gravity*i*i/(2*(i*t+s)))}function d1(n){let t=n.N,e=new Float32Array(t),i=L.topSpeed*1.02;for(let s=0;s<t;s++){let r=0;for(let o=-4;o<=4;o++)r=Math.max(r,Math.abs(n.ks[(s+o+t)%t]));let a=Math.abs(n.bank[s])>.3?1+L.bermGrip*.85:1;e[s]=r>0?Math.min(i,Math.sqrt(L.aiLatAcc*a/r)):i}for(let s of n.feats){if(s.k==="whoops"){for(let o=s.s0-4;o<s.s1;o+=n.ds){let l=(Math.round(o/n.ds)%t+t)%t;e[l]=Math.min(e[l],L.aiWhoopsSpeed)}continue}let r=u1(s),a=s.H/Math.tan(as(s.face));for(let o=s.s0-6;o<=s.s0+a;o+=n.ds){let l=(Math.round(o/n.ds)%t+t)%t;e[l]=Math.min(e[l],r)}s.vJump=r}for(let s=0;s<2;s++)for(let r=2*t-1;r>=0;r--){let a=r%t,o=(r+1)%t;e[a]=Math.min(e[a],Math.sqrt(e[o]*e[o]+2*L.aiBrake*n.ds))}for(let s=0;s<2;s++)for(let r=0;r<2*t;r++){let a=r%t,o=(r+1)%t;e[o]=Math.min(e[o],Math.sqrt(e[a]*e[a]+2*L.aiAccel*n.ds))}n.vt=e}function f1(n){let e=[],i=[],s=(h,u,d,f)=>{let p=Math.round((h-n.gx0)/n.G),M=Math.round((u-n.gz0)/n.G);if(p<0||M<0||p>=n.gnx||M>=n.gnz)return!1;let g=M*n.gnx+p,m=n.gnear[g];if(m<0)return!1;let _=Math.abs(m-d);return _=Math.min(_,n.N-_),_*n.ds<8&&Math.abs(n.gside[g]-Ue*f)<.8},r=h=>n.feats.some(u=>u.k!=="whoops"&&u.H>=1.5&&h>=u.s0-4&&h<=u.s0+52),a=[];for(let h of n.feats)if(h.k!=="whoops")for(let u=h.s0-4;u<=h.s0+80;u+=4){let d=(Math.round(u/n.ds)%n.N+n.N)%n.N;a.push([n.xs[d],n.zs[d]])}let o=(h,u)=>{if(r(h.s))return Ve+L.fenceNetJump;let d=(h.x+u.x)/2,f=(h.z+u.z)/2,p=L.fenceNetReach**2;return a.some(([M,g])=>(M-d)**2+(g-f)**2<p)?Ve+L.fenceNet:Ve};for(let h of[1,-1]){let u=[];for(let p=0;p<n.total-.5;p+=2){let M=Math.round(p/n.ds)%n.N,g=n.ths[M],m=n.xs[M]-Math.sin(g)*Ue*h,_=n.zs[M]-Math.cos(g)*Ue*h;u.push(s(m,_,M,h)?{x:m,z:_,s:p}:null)}let d=u.length,f=u.findIndex(p=>p);for(let p=0;p<d;p++){let M=u[(f+p)%d];if(!M)continue;let g=1;for(;g<d&&!u[(f+p+g)%d];)g++;let m=u[(f+p+g)%d];e.push({x0:M.x,z0:M.z,x1:m.x,z1:m.z,side:h,s:M.s,top:o(M,m)}),g>1&&i.push({side:h,s:M.s,bridged:+Math.hypot(m.x-M.x,m.z-M.z).toFixed(1),dropped:g-1})}}let l=4,c=new Map;e.forEach((h,u)=>{let d=Math.floor(Math.min(h.x0,h.x1)/l),f=Math.floor(Math.max(h.x0,h.x1)/l),p=Math.floor(Math.min(h.z0,h.z1)/l),M=Math.floor(Math.max(h.z0,h.z1)/l);for(let g=d;g<=f;g++)for(let m=p;m<=M;m++){let _=g*100003+m;c.has(_)||c.set(_,[]),c.get(_).push(u)}}),Object.assign(n,{fences:e,fenceGaps:i,fenceCells:c,fenceCell:l})}function vu(n,t,e,i,s,r=.35){let a=n.fenceCell,o=new Set,l=Math.floor((Math.min(t,i)-r)/a),c=Math.floor((Math.max(t,i)+r)/a),h=Math.floor((Math.min(e,s)-r)/a),u=Math.floor((Math.max(e,s)+r)/a),d=-1,f=2;for(let p=l;p<=c;p++)for(let M=h;M<=u;M++){let g=n.fenceCells.get(p*100003+M);if(g)for(let m of g){if(o.has(m))continue;o.add(m);let _=n.fences[m],y=i-t,v=s-e,S=_.x1-_.x0,E=_.z1-_.z0,x=y*E-v*S;if(Math.abs(x)>1e-9){let R=((_.x0-t)*E-(_.z0-e)*S)/x,N=((_.x0-t)*v-(_.z0-e)*y)/x;if(R>=0&&R<=1&&N>=0&&N<=1){R<f&&(f=R,d=m);continue}}let w=S*S+E*E,P=Math.max(0,Math.min(1,((i-_.x0)*S+(s-_.z0)*E)/w)),T=_.x0+S*P-i,C=_.z0+E*P-s;T*T+C*C<r*r&&f>1&&(f=1,d=m)}}return d}var tn=(n,t,e)=>Math.max(t,Math.min(e,n)),hm=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n},ro=.72,aa={x:0,z:0},en={i:-1,s:0,d:0};function ao(n,t,e){let i={x:0,z:0,y:0,th:0,v:0,vy:0,vx:0,vz:0,pitch:0,pitchRate:0,lean:0,air:!1,airT:0,comp:0,compV:0,wobble:0,crash:0,crashTh:0,ghost:0,prog:0,lastI:0,land:"",landT:0,landErr:0,steerVis:0,wheelRot:0,onDirt:!0,scrubbing:!1,lastLandOK:0,velTh:0,whip:0,inTape:!0,outside:!1,crashWhy:"",landSide:0,wheelie:0,wheelieRate:0,wheelieT:0,wheelieD:0,lastWheelieT:0,lastWheelieD:0,sinceLand:9,flip:!1,pitch0:0,rot:0,flipVis:0,flipsBack:0,flipsFront:0,noHand:0,noHandHeld:!1,stats:{jumps:0,clean:0,rough:0,crashes:0,maxAir:0,fence:0,tape:0,sideRough:0,sideCrash:0}};return Su(i,n,t,e),i}function Su(n,t,e,i){let s=t.N,r=(Math.round(e/t.ds)%s+s)%s,a=t.ths[r];return n.x=t.xs[r]-Math.sin(a)*i,n.z=t.zs[r]-Math.cos(a)*i,n.th=a,n.y=Nt(t,n.x,n.z),n.air=!1,n.vy=0,n.vyG=0,n.lastI=r,n.whip=0,n.inTape=!0,n.outside=!1,n.velTh=a,n}function oa(n,t,e,i){let s=Math.cos(i)*ro,r=-Math.sin(i)*ro;return Math.atan2(Nt(n,t+s,e+r)-Nt(n,t-s,e-r),2*ro)}function la(n,t){let e=t.x,i=t.z,s=t.y,r=t.vy,a=1/30,o=t.air?t.velTh:t.th;for(let l=0;l<4;l+=a)if(e+=t.vx*a,i+=t.vz*a,r-=L.gravity*a,s+=r*a,s<=Nt(n,e,i))return{t:l,pitch:oa(n,e,i,o),x:e,z:i};return{t:4,pitch:0,x:e,z:i}}function Eu(n){return Math.hypot(n.whip/L.landWhipCrash,n.lean/L.landLeanCrash)}function wu(n){n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0,n.flip=!1,n.rot=0,n.flipVis=0,n.noHand=0,n.noHandHeld=!1}var am=.31;function gc(n,t){if(t.f=0,t.u=0,n.wheelie>0){let e=n.pitch,i=e-n.wheelie;t.f+=ro*(Math.cos(e)-Math.cos(i))+am*(Math.sin(e)-Math.sin(i)),t.u+=ro*(Math.sin(e)-Math.sin(i))+am*(Math.cos(i)-Math.cos(e))}if(n.flip&&n.flipVis>0){let e=L.flipPivot,i=n.flipVis;t.f+=e*(Math.sin(n.pitch)-Math.sin(n.pitch0))*i,t.u+=e*(Math.cos(n.pitch0)-Math.cos(n.pitch))*i}return t}function um(n,t){let e=n.stats;n.crash=L.crashTime,n.crashTh=n.th,n.v=Math.min(n.v*.1,1.5),n.air=!1,n.vy=0,n.land="CRASH",n.landT=1.6,n.crashWhy=t,n.respawnCentre=!0,n.whip=0,e.crashes++,e.fence++}function bu(n,t,e,i){let s=n.stats;if(n.landT=Math.max(0,n.landT-i),n.ghost=Math.max(0,n.ghost-i),n.crash>0){(n.flip||n.wheelie>0||n.noHand>0)&&wu(n),n.crash-=i,n.v=Math.max(0,n.v-14*i);let r=n.x+Math.cos(n.crashTh)*n.v*i,a=n.z-Math.sin(n.crashTh)*n.v*i;if(n.v>0&&vu(e,n.x,n.z,r,a)>=0?n.v=0:(n.x=r,n.z=a),n.y=Nt(e,n.x,n.z),n.air=!1,n.vy=0,n.crash<=0){ei(e,n.x,n.z,en);let o=en.i>=0?en.i:n.lastI;e.park?e.respawn(n):n.respawnCentre?Su(n,e,n.lastI*e.ds,0):Su(n,e,o*e.ds-2,tn(en.d||0,-2,2)*.3),n.v=3,n.pitch=oa(e,n.x,n.z,n.th),n.wobble=0,n.ghost=1.5,n.lean=0,n.respawnCentre=!1,n.crashWhy=""}sr(n,e);return}if(n.air){n.airT+=i,n.vy-=L.gravity*i,n.px=n.x,n.pz=n.z,n.x+=n.vx*i,n.z+=n.vz*i,n.y+=n.vy*i;let r=tn(t.steer||0,-1,1),a=Math.abs(r),o=(d,f,p)=>d+tn(f-d,-p*i,p*i),l=Math.exp(-L.airStraighten*i*(1-a));n.whip=a>.05?o(n.whip,r*L.airWhipMax,L.airWhipRate*a):n.whip*l,n.lean=a>.05?o(n.lean,r*L.airLeanMax,L.airLeanRate*a):n.lean*l,n.th=n.velTh+n.whip;let c=tn(t.pitch||0,-1,1),h=e.park&&L.tricks;if(h&&(n.noHandHeld=!!t.noHand,n.noHand=tn(n.noHand+(t.noHand?L.noHandOn:-L.noHandOff)*i,0,1)),n.flip)x1(n,e,c,i);else{let d=-c*L.airPitchRate;if(L.airAssist>0&&Math.abs(c)<.9){let p=la(e,n),M=Math.max(.15,p.t),g=tn((p.pitch-n.pitch)/M*L.airAssist*1.6,-L.airPitchRate,L.airPitchRate);d+=g*(1-Math.abs(c)/.9)}n.pitchRate+=(d-n.pitchRate)*Math.min(1,i*7);let f=n.pitch+n.pitchRate*i;h&&(f>L.flipStart&&c<-.5||f<-L.flipStart&&c>.5)?(n.flip=!0,n.pitch=f,n.rot=f-n.pitch0):n.pitch=tn(f,-1.4,1.4)}if(s.maxAir=Math.max(s.maxAir,n.airT),om(n,e,n.px,n.pz)){sr(n,e);return}if(e.park&&lm(n,e)){sr(n,e);return}let u=Nt(e,n.x,n.z);n.y<=u?p1(n,e,u):cm(n,e)}else{ei(e,n.x,n.z,en);let r=en.i>=0?Math.abs(en.d):99;n.onDirt=e.park?e.dirtAt(n.x,n.z)>.35:r<_n+.8;let a=oa(e,n.x,n.z,n.th),o=L.topSpeed*(n.onDirt?1:e.park?L.parkGrassTop:L.grassTop)*(n.wobble>0?.85:1),l=t.throttle*L.accel*Math.max(0,1-(n.v/o)**2);n.wheelie>0&&(l*=1-L.wheelieAccel),n.v>o&&(l-=(n.v-o)*1.5),l-=L.coastDrag*(1-t.throttle)+(n.onDirt?0:(e.park?L.parkGrassDrag:L.grassDrag)*Math.min(1,n.v/6)),l-=t.brake*L.brake,l-=Math.sin(a)*9.81*L.slopeGravity,n.v=Math.max(0,n.v+l*i),t.brake>.5&&n.v<.3&&t.throttle<.05&&(n.v=0);let c=1;if(en.i>=0&&e.bank[en.i]!==0&&Math.sign(e.bank[en.i])===Math.sign(t.steer)&&(c=1+L.bermGrip*Math.min(1,Math.abs(e.bank[en.i])/1.2)),e.park){yu(e,n.x,n.z,aa);let E=Math.sign(t.steer)*(aa.x*Math.sin(n.th)+aa.z*Math.cos(n.th));c=1+L.bermGrip*tn(E/.58,0,1)}let h=t.steer;n.wobble>0&&(h+=Math.sin(n.wobble*22)*.35*Math.min(1,n.wobble/.4)),n.wheelie>0&&(h*=1-L.wheelieSteer*Math.min(1,n.wheelie/.5));let u=L.gripLat*c/Math.max(1,n.v),d=Math.min(L.steerRate,u)*Math.min(1,n.v/1.5),f=tn(h,-1,1)*d,p=n.v*Math.abs(tn(h,-1,1))*L.steerRate-L.gripLat*c;if(p>0&&(n.v=Math.max(0,n.v-Math.min(p,14)*L.slideScrub*i)),n.sliding=p>0?Math.min(1,p/10):0,n.th+=f*i,n.lean+=(tn(Math.atan(n.v*f/9.81),-.95,.95)-n.lean)*Math.min(1,i*8),n.sinceLand+=i,n.noHand>0&&(n.noHand=Math.max(0,n.noHand-L.noHandOff*i),n.noHandHeld=!1),(n.wheelie>0||L.wheelies&&m1(n,t))&&g1(n,t,i)){sr(n,e);return}let M=n.vyG||0,g=n.x+Math.cos(n.th)*n.v*i,m=n.z-Math.sin(n.th)*n.v*i,_=Nt(e,g,m),y=n.y+M*i-.5*L.gravity*i*i,v=n.x,S=n.z;if(n.x=g,n.z=m,y>_+L.liftOff&&M>L.liftSpeed)n.air=!0,n.airT=0,n.scrubbing=!!t.scrub,n.vy=M*L.launchScale*(t.scrub?L.scrubVy:1),n.vx=Math.cos(n.th)*n.v,n.vz=-Math.sin(n.th)*n.v,n.velTh=n.th,n.whip=0,n.y=y,n.pitch=a*(t.scrub?.6:1),n.pitchRate=0,n.wheelie>0&&(n.pitch+=n.wheelie,n.pitchRate=n.wheelieRate,fm(n)),n.pitch0=n.pitch,n.rot=0,n.flip=!1,n.flipVis=0,n.flipsBack=0,n.flipsFront=0,s.jumps++;else{let E=(_-n.y)/i;n.vyG=(n.vyG||0)+(E-(n.vyG||0))*Math.min(1,i/L.soak),n.y=_;let x=oa(e,n.x,n.z,n.th);n.pitch+=((n.wheelie>0?x+n.wheelie:x)-n.pitch)*Math.min(1,i*18)}if(n.wobble=Math.max(0,n.wobble-i),om(n,e,v,S)){sr(n,e);return}if(e.park&&lm(n,e)){sr(n,e);return}cm(n,e)}n.v=n.air?Math.hypot(n.vx,n.vz):n.v,n.compV+=(-n.comp*260-n.compV*24)*i,n.comp=tn(n.comp+n.compV*i,-.05,.28),n.wheelRot+=n.v*i/.36,sr(n,e)}function p1(n,t,e){let i=n.stats;if(n.y=e,n.air=!1,n.vyG=0,n.outside){n.th=n.velTh,um(n,"FENCE"),n.pitch=oa(t,n.x,n.z,n.th);return}let s=Eu(n),r=n.whip;n.landSide=s,n.th=n.velTh,n.whip=0;let a=oa(t,n.x,n.z,n.th),o=n.pitch-a,l=!1;if(n.flip){let _=Math.round(o/(2*Math.PI)),y=o-_*2*Math.PI,v=Math.abs(y)<=L.landCrash?_:Math.trunc(o/(2*Math.PI));o=y,n.flipsBack=Math.max(0,v),n.flipsFront=Math.max(0,-v),n.flip=!1,l=!0}let c=n.noHandHeld||n.noHand>L.noHandLand;n.noHandHeld=!1,n.noHand=0,n.sinceLand=0,n.landErr=o;let h=Math.hypot(n.vx,n.vz);yu(t,n.x,n.z,aa);let u=-aa.x,d=-aa.z,f=Math.hypot(u,1,d),p=-(n.vx*u+n.vy*1+n.vz*d)/f,M=h*Math.cos(a)+n.vy*Math.sin(a),g=Math.max(0,M);if(n.airT<.25){n.v=Math.max(g,h*.97),n.pitch=a,n.compV+=p*.3,l&&(n.rot=0);return}let m=Math.abs(o);if(n.landVn=p,n.compV+=Math.min(p,14)*.9,m>L.landCrash||p>L.crashImpact||s>1||c){n.crash=L.crashTime,n.crashTh=n.th+r,n.v=g*.55,n.land="CRASH",n.landT=1.6,i.crashes++,n.crashWhy=s>1&&m<=L.landCrash&&p<=L.crashImpact?"SIDEWAYS":"ANGLE",c&&m<=L.landCrash&&p<=L.crashImpact&&s<=1&&(n.crashWhy="NO HANDS"),n.crashWhy==="SIDEWAYS"&&i.sideCrash++,n.pitch=a;return}if(m>L.landSmooth||p>L.hardImpact||s>L.landSideSmooth){let _=(s-L.landSideSmooth)/(1-L.landSideSmooth);_>0&&m<=L.landSmooth&&p<=L.hardImpact&&i.sideRough++;let y=Math.max((m-L.landSmooth)/(L.landCrash-L.landSmooth),(p-L.hardImpact)/(L.crashImpact-L.hardImpact),_);g*=1-L.roughScrub*tn(.35+.65*y,0,1),n.wobble=L.wobbleTime*(.5+.5*tn(y,0,1)),n.land="ROUGH",n.landT=1.2,i.rough++}else n.land="CLEAN",n.landT=1,i.clean++,g=Math.max(g,h*.96),n.lastLandOK=1;n.v=g,n.pitch=a,n.pitchRate=0,l&&(n.rot=0)}function dm(n){return tn(Math.max(n.lean||0,-(n.pitch||0)),0,1)}function m1(n,t){return dm(t)>=L.wheelieStart&&t.throttle>=L.wheelieThr&&n.v>=L.wheelieMinV&&n.v<=L.wheelieMaxV&&n.sinceLand>L.wheelieLand&&!(n.wobble>0)}function fm(n){n.lastWheelieT=n.wheelieT,n.lastWheelieD=n.wheelieD,n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0}function g1(n,t,e){let i=L,s=dm(t),r=n.wheelie;r>0||(n.wheelieRate=i.wheeliePop,n.wheelieT=0,n.wheelieD=0);let a;if(t.throttle>=i.wheelieThr){let o=(i.wheelieBal[0]+i.wheelieBal[1])/2;a=i.wheelieUp*s-i.wheelieDown*(1-s)-(s>.05?i.wheelieSettle*(r-o):0)}else a=-i.wheelieDrop;if(r>i.wheelieBal[1]){let o=(r-i.wheelieBal[1])/(i.wheelieLoop-i.wheelieBal[1]);a+=i.wheelieTip*o*o}if(a-=(t.brake||0)*i.wheelieBrake,n.wheelieRate+=(a-n.wheelieRate)*Math.min(1,e*(a<n.wheelieRate?i.wheelieRespDown:i.wheelieResp)),n.wheelie=r+n.wheelieRate*e,n.wheelieT+=e,n.wheelieD+=n.v*e,n.wheelie<=0)return fm(n),!1;if(n.wheelie>i.wheelieLoop){let o=n.stats;return n.crash=L.crashTime,n.crashTh=n.th,n.v*=.4,n.land="CRASH",n.landT=1.6,n.crashWhy="LOOPED",o.crashes++,n.lastWheelieT=0,n.lastWheelieD=0,n.wheelie=0,n.wheelieRate=0,n.wheelieT=0,n.wheelieD=0,!0}return!1}function x1(n,t,e,i){let s;Math.abs(e)>.1?s=-e*(e<0?L.flipAccBack:L.flipAccFront):s=-n.pitchRate*L.flipDamp,n.pitchRate=tn(n.pitchRate+s*i,-L.flipRateMax,L.flipRateMax);let r=la(t,n);if(Math.abs(e)<=.1&&Math.abs(n.rot)>Math.PI){let o=hm(n.pitch-r.pitch);if(Math.abs(o)<L.flipAssist){let l=tn(-o/Math.max(.15,r.t)*L.airAssist*1.6,-L.airPitchRate,L.airPitchRate);n.pitchRate+=(l-n.pitchRate)*Math.min(1,i*7)}}n.pitch+=n.pitchRate*i,n.rot=n.pitch-n.pitch0;let a=Math.min(1,r.t/.35);n.flipVis=tn(n.flipVis+tn(a-n.flipVis,-8*i,4*i),0,1)}function om(n,t,e,i){let s=vu(t,e,i,n.x,n.z);if(s<0)return!1;let r=t.fences[s],a=Nt(t,(r.x0+r.x1)/2,(r.z0+r.z1)/2),o=a+r.top;if(n.fenceY=n.y-a,n.air&&n.y>o&&!t.park)return _1(e,i,n.x,n.z,r)&&(n.outside=!0,n.overK=s,n.overY=n.y-(o-r.top)),!1;let l=r.x1-r.x0,c=r.z1-r.z0,h=Math.hypot(l,c)||1,u=-c/h,d=l/h,f=Math.sign((e-r.x0)*u+(i-r.z0)*d)||1,p=tn(((n.x-r.x0)*l+(n.z-r.z0)*c)/(h*h),0,1);n.x=r.x0+l*p+u*f*.45,n.z=r.z0+c*p+d*f*.45,n.y=Nt(t,n.x,n.z),n.fenceK=s;let M=Math.atan2(-c,l);return-Math.sin(M)*u*f+-Math.cos(M)*d*f<0&&(M+=Math.PI),n.th=M,um(n,"FENCE"),!0}function lm(n,t){let e=t.solidHit(n.x,n.z,n.y);if(e<0)return!1;let i=t.solids[e],s=n.x-i.x,r=n.z-i.z,a=Math.hypot(s,r)||1;s/=a,r/=a,n.x=i.x+s*(i.r+.45),n.z=i.z+r*(i.r+.45),n.y=Nt(t,n.x,n.z),n.treeK=e;let o=n.stats;return n.crash=L.crashTime,n.crashTh=n.th,n.v=Math.min(n.v*.1,1.5),n.air=!1,n.vy=0,n.land="CRASH",n.landT=1.6,n.crashWhy="TREE",n.whip=0,o.crashes++,!0}function _1(n,t,e,i,s){let r=e-n,a=i-t,o=s.x1-s.x0,l=s.z1-s.z0,c=r*l-a*o;if(Math.abs(c)<1e-9)return!1;let h=((s.x0-n)*l-(s.z0-t)*o)/c,u=((s.x0-n)*a-(s.z0-t)*r)/c;return h>=0&&h<=1&&u>=0&&u<=1}function cm(n,t){if(ei(t,n.x,n.z,en),en.i<0)return;let e=On-.4,i=Math.abs(en.d);if(!n.inTape){i<e-.1&&(n.inTape=!0);return}if(i>e){let s=en.i,r=i-e,a=Math.sign(en.d),o=-Math.sin(t.ths[s]),l=-Math.cos(t.ths[s]),c=Nt(t,n.x-o*a*r,n.z-l*a*r);if(n.air&&n.y-c>im){n.inTape=!1;return}if(n.x-=o*a*r,n.z-=l*a*r,n.air){let u=n.vx*o+n.vz*l;Math.sign(u)===a&&(n.vx-=o*u*(1+L.tapeBounce),n.vz-=l*u*(1+L.tapeBounce),n.vx*=1-L.tapeAirLoss,n.vz*=1-L.tapeAirLoss,n.velTh=Math.atan2(-n.vz,n.vx),n.th=n.velTh+n.whip,n.wobble=Math.max(n.wobble,L.tapeWobble),n.stats.tape++)}else{let u=hm(n.th-t.ths[s]),d=n.v*Math.sin(Math.abs(u));Math.sign(u)===a&&d>2.5&&n.wobble<=0&&(n.wobble=L.tapeWobble,n.stats.tape++),Math.sign(u)===a&&Math.abs(u)>.05&&(n.th-=u*.5),n.v=Math.max(0,n.v-L.tapeDrag*(1/120))}let h=Nt(t,n.x,n.z);n.air?n.y<h&&(n.y=h):n.y=h}}function sr(n,t){if(ei(t,n.x,n.z,en),en.i<0)return;let e=en.i-n.lastI;e>t.N/2?e-=t.N:e<-t.N/2&&(e+=t.N),Math.abs(e)<80&&(n.prog+=e*t.ds,n.lastI=en.i)}var Tu={i:-1,s:0,d:0},M1=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n};function Au(n,t,e=Math.random){return{lane:n,pace:t,base:t,bonus:0,rnd:e,err:0,wasAir:!1,mistakes:0,out:{throttle:0,brake:0,steer:0,pitch:0,scrub:!1},laneDrift:0,t:0}}function pm(n){return n.pace=n.base*(1+(n.rnd()*2-1)*L.aiForm),n.bonus=0,n.mistakes=0,n.t=0,n.wasAir=!1,n.pace}function mm(n,t){n.bonus=L.aiRubber*Math.max(0,Math.min(1,(t-25)/50))}function Ru(n,t,e,i,s=!0){let r=n.out;if(!s||t.crash>0)return r.throttle=0,r.brake=s?0:1,r.steer=0,r.pitch=0,r;n.t+=i;let a=e.N;ei(e,t.x,t.z,Tu);let o=Tu.i>=0?Tu.i:t.lastI;n.laneDrift=Math.sin(n.t*.23+n.lane*3.1)*1.2;let l=0;for(let E=0;E<30;E+=3)l=Math.max(l,Math.abs(e.ks[(o+E)%a]));let c=Math.max(.25,1-l*7),h=(n.lane*Math.max(0,1-n.t/10)+n.laneDrift)*c,u=Math.max(5,t.v*.55),d=(o+Math.round(u/e.ds))%a,f=o*e.ds;for(let E of e.feats){if(E.sLand===void 0||e.segOf[o]!==E.seg)continue;let x=E.s0-f;if(x>40||f>E.sLand)continue;let w=Math.max(0,Math.min(1,(x-6)/24));h*=w,w<1&&(d=(Math.round(E.sLand/e.ds)%a+a)%a);break}let p=e.ths[d],M=e.xs[d]-Math.sin(p)*h,g=e.zs[d]-Math.cos(p)*h,m=Math.atan2(-(g-t.z),M-t.x),_=M1(m-t.th);r.steer=Math.max(-1,Math.min(1,_*2.6));let y=(o+Math.round(Math.max(2,t.v*.25)/e.ds))%a,S=e.vt[y]*(n.pace+n.bonus)-t.v;if(r.throttle=S>.3?1:S>-.6?.45:0,r.brake=S<-1.2?Math.min(1,-S/4):0,r.scrub=!1,t.air){n.wasAir||(n.err=(n.rnd()*2-1)*L.aiPitchError,t.vy>4&&n.rnd()<L.aiMistake&&(n.err=(n.rnd()<.5?-1:1)*L.aiMistakeErr,n.mistakes++));let E=la(e,t),w=E.pitch+n.err-t.pitch;r.pitch=Math.max(-1,Math.min(1,-w*3/Math.max(.2,E.t))),r.steer=0}else r.pitch=0;return n.wasAir=t.air,r}Xn();Xn();var Es=_n+1.3;function oo(n,t){let e=n*374761393+t*668265263|0;return e=(e^e>>>13)*1274126177|0,((e^e>>>16)>>>0)/4294967295}function gm(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=n-i,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a),c=oo((i%e+e)%e,s),h=oo(((i+1)%e+e)%e,s),u=oo((i%e+e)%e,s+1),d=oo(((i+1)%e+e)%e,s+1);return(c*(1-o)+h*o)*(1-l)+(u*(1-o)+d*o)*l}var xc=class{constructor(t,e){let[i,s]=e.wear;this.T=t,this.W=i,this.H=s,this.pxAlong=t.total/s,this.pxAcross=Es*2/i,this.data=new Uint8Array(i*s*2),this.base=new Uint8Array(i*s),this.gain=new Float32Array(s).fill(1),this.acc=new Float32Array(i*s),this.bake(),this.tex=new Si(this.data,i,s,Ci,xn),this.tex.wrapS=yn,this.tex.wrapT=mn,this.tex.magFilter=ze,this.tex.minFilter=ze,this.tex.generateMipmaps=!1,this.tex.needsUpdate=!0,this.last=new WeakMap,this.dry=new WeakMap,this.upT=0,this.dirty=!1,this.reset()}bake(){let{T:t,W:e,H:i,data:s,base:r,gain:a}=this,o=Math.round(t.total/9),l=c=>t.segs.find(h=>c>=h.s0&&c<h.s1)||t.segs[0];for(let c=0;c<i;c++){let h=(c+.5)*this.pxAlong,u=l(h),d=1,f=0;for(let g of t.feats)if(g.k==="whoops"){if(h>=g.s0&&h<=g.s1){let m=(h-g.s0)/g.gap,_=(.5*(1-Math.cos(m*Math.PI*2)))**2;d+=1.6*_}}else{let m=g.sLand||g.s1;if(Math.abs(h-m)<6){let y=1-Math.abs(h-m)/6;d+=1.8*y,f=Math.max(f,y)}let _=g.s0+g.H/Math.tan(g.face*Math.PI/180);h>_-3&&h<_+.5&&(d+=.8)}let p=u.t==="A"&&u.bank?u.bank*Math.sign(u.a):0,M=p?Math.min(1,(h-u.s0)/((u.s1-u.s0)*.3),(u.s1-h)/((u.s1-u.s0)*.3)):0;p&&(d+=.6*M),a[c]=d;for(let g=0;g<e;g++){let m=-Es+(g+.5)*this.pxAcross,y=128+(gm(h/9,m/3.2+7,o)*.65+gm(h/3.5,m/1.3+3,Math.round(t.total/3.5))*.35-.5)*190;if(p){let S=-Math.sign(p)*m,E=Math.exp(-(((S-2.2)/1.1)**2))*M;y+=85*E}f>0&&(y+=(oo(Math.floor(h*2),Math.floor(m*2+50))-.4)*110*f),s[(c*e+g)*2+1]=Math.max(0,Math.min(255,y));let v=Math.exp(-((m/2.4)**2))*.8+Math.exp(-(((m-2.2)/1.2)**2))*.25+Math.exp(-(((m+2.2)/1.2)**2))*.25;r[c*e+g]=Math.min(255,L.wearStart*v*d+(p?40*Math.exp(-(((-Math.sign(p)*m-2.2)/1.2)**2))*M:0))}}}reset(){for(let t=0;t<this.W*this.H;t++)this.data[t*2]=this.base[t],this.acc[t]=this.base[t];this.tex.needsUpdate=!0,this.last=new WeakMap}stamp(t,e,i,s=0,r=2){let{W:a,H:o}=this,l=t/this.pxAlong-.5,c=(e+Es)/this.pxAcross-.5,h=Math.round(l),u=Math.round(c);for(let d=-s;d<=s;d++){let f=((h+d)%o+o)%o,p=this.gain[f];for(let M=-r;M<=r;M++){let g=u+M;if(g<0||g>=a)continue;let m=Math.exp(-((c-g)**2)/(r*r*.35+.3))*(s?Math.exp(-((d/(s+.5))**2)):1),_=f*a+g,y=Math.min(255,this.acc[_]+i*m*p);this.acc[_]=y,this.data[_*2]=y}}this.dirty=!0}paint(t,e){let i=this._tp||(this._tp={i:-1,s:0,d:0});for(let s of t){if(!s)continue;if(ei(this.T,s.x,s.z,i),i.i<0){this.dry.set(s,0);continue}let r=Math.floor((i.s%this.T.total+this.T.total)%this.T.total/this.pxAlong),a=Math.floor((i.d+Es)/this.pxAcross),o=a>=0&&a<this.W?this.data[(r*this.W+a)*2+1]:128;this.dry.set(s,Math.max(0,Math.min(1,(150-o)/90)));let l=this.last.get(s);if(s.air||s.crash>0||Math.abs(i.d)>Es){this.last.delete(s);continue}if(l){let c=Math.min(2,Math.hypot(s.x-l.x,s.z-l.z));c>.001&&this.stamp((i.s%this.T.total+this.T.total)%this.T.total,i.d,L.wearPerPass*c/this.pxAlong),l.x=s.x,l.z=s.z}else this.last.set(s,{x:s.x,z:s.z})}this.upT+=e,this.dirty&&this.upT>=L.wearUpload&&(this.tex.needsUpdate=!0,this.dirty=!1,this.upT=0)}land(t){let e=this._tp||(this._tp={i:-1,s:0,d:0});ei(this.T,t.x,t.z,e),!(e.i<0||Math.abs(e.d)>Es)&&this.stamp((e.s%this.T.total+this.T.total)%this.T.total,e.d,L.wearLanding,2,4)}dryOf(t){return this.dry.get(t)||0}};function xm(n,t,e){n.userData.rutTex=e,n.userData.wear=t,n.onBeforeCompile=i=>{i.uniforms.wearMap={value:t.tex},i.uniforms.rutMap={value:e},i.uniforms.wearDark={value:L.wearDark},i.uniforms.wearRut={value:L.wearRut},i.uniforms.dirtDamp={value:L.dirtDamp},i.uniforms.dirtDry={value:L.dirtDry},i.vertexShader=`attribute vec2 wuv;
varying vec2 vWuv;
varying vec2 vRut;
`+i.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vWuv = wuv; vRut = uv;`),i.fragmentShader=`uniform sampler2D wearMap; uniform sampler2D rutMap; uniform float wearDark, wearRut, dirtDamp, dirtDry;
varying vec2 vWuv;
varying vec2 vRut;
`+i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec2 wm = texture2D(wearMap, vWuv).rg;
  float st = wm.g * 2.0 - 1.0;
  float damp = max(st, 0.0), dry = max(-st, 0.0);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.78, 0.74, 0.72), damp * dirtDamp / 0.3);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.16, 1.12, 1.1) + vec3(0.012), dry * dirtDry / 0.22);
  float w = smoothstep(0.0, 0.85, wm.r);
  float rut = texture2D(rutMap, vRut).r - 0.5;
  diffuseColor.rgb *= (1.0 - wearDark * w) * (1.0 + wearRut * w * rut * 2.0);`)},n.customProgramCacheKey=()=>"mx-dirt-r6"}Xn();var y1=4161476,_m=13360617,v1=13031135;function Mm(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function S1(n){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=e.createImageData(n,n),s=i.data,r=[];for(let o=0;o<5;o++){let l=4<<o,c=Mm(91+o*13),h=new Float32Array(l*l);for(let u=0;u<h.length;u++)h[u]=c();r.push({P:l,a:h})}for(let o=0;o<n;o++)for(let l=0;l<n;l++){let c=0,h=.5,u=0;for(let{P:f,a:p}of r){let M=l/n*f,g=o/n*f,m=Math.floor(M),_=Math.floor(g),y=M-m,v=g-_,S=y*y*(3-2*y),E=v*v*(3-2*v),x=m%f,w=(m+1)%f,P=_%f,T=(_+1)%f;c+=h*((p[P*f+x]*(1-S)+p[P*f+w]*S)*(1-E)+(p[T*f+x]*(1-S)+p[T*f+w]*S)*E),u+=h,h*=.5}let d=(o*n+l)*4;s[d]=s[d+1]=s[d+2]=255,s[d+3]=Math.round(c/u*255)}e.putImageData(i,0,0);let a=new Hn(t);return a.wrapS=a.wrapT=mn,a.colorSpace=Un,a}function E1(){let n=L.sunElevation*Math.PI/180,t=L.sunAzimuth*Math.PI/180;return new B(Math.cos(n)*Math.cos(t),Math.sin(n),Math.cos(n)*Math.sin(t))}function _c(n,t,e,i={}){let s=new rt(v1);n.background=new rt(_m),n.fog=new Ra(s,i.fogNear??L.fogNear,i.fogFar??L.fogFar);let r=E1(),a=new Gn({uniforms:{zen:{value:new rt(y1)},hor:{value:new rt(_m)},haze:{value:s},sunDir:{value:r},clouds:{value:S1(e.name==="LOW"?128:256)},cOff:{value:new $t},cover:{value:L.cloudCover}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform vec3 zen, hor, haze, sunDir; uniform sampler2D clouds; uniform vec2 cOff; uniform float cover; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir); float h = d.y;
        vec3 col = mix(hor, zen, pow(clamp(h, 0.0, 1.0), 0.5));
        col = mix(haze, col, smoothstep(-0.03, 0.06, h));
        float c = max(dot(d, sunDir), 0.0);
        col += vec3(1.0, 0.92, 0.75) * (pow(c, 5.0) * 0.16 + pow(c, 60.0) * 0.35);
        float a = 0.0;
        if (h > 0.0) {
          vec2 uv = d.xz / (h + 0.09) * 0.11 + cOff;
          float n = texture2D(clouds, uv).a * 0.7 + texture2D(clouds, uv * 2.7 + 0.3).a * 0.3;
          a = smoothstep(1.0 - cover * 0.62, 1.04 - cover * 0.3, n) * smoothstep(0.0, 0.22, h);
          vec3 cl = mix(vec3(0.68, 0.72, 0.78), vec3(1.0, 0.99, 0.97), smoothstep(0.35, 0.9, n) * 0.6 + 0.4 * c);
          col = mix(col, cl, a * 0.9);
        }
        col = mix(col, vec3(1.0, 0.97, 0.9) * 1.5, smoothstep(0.99935, 0.99965, c) * (1.0 - a));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,side:on,depthWrite:!1,depthTest:!1,fog:!1}),o=new Dt(new Ss(i.dome||850,32,16),a);o.renderOrder=-10,o.frustumCulled=!1,n.add(o);let l=t.gx0+t.gnx*t.G/2,c=t.gz0+t.gnz*t.G/2,h=[],u=[],d=[],f=Mm(404),p=[{R:445,base:3099180,haze:.42,h:y=>9+5*Math.sin(y*7+1)+4*Math.sin(y*23)},{R:560,base:5204562,haze:.62,h:y=>24+16*Math.sin(y*3+2)+8*Math.sin(y*9+.4)},{R:650,base:7309208,haze:.78,h:y=>55+30*Math.sin(y*2+4)+14*Math.sin(y*5+1)}],M=new rt,g=new rt;for(let y of p){let v=y.R>600?128:256,S=h.length/3,E=M.set(y.base).lerp(s,y.haze).clone();g.copy(s);for(let x=0;x<=v;x++){let w=x/v*Math.PI*2,P=y.R<500?f()*3.5:0,T=y.R*(i.ringScale||1),C=l+Math.cos(w)*T,R=c+Math.sin(w)*T;if(h.push(C,-40,R,C,y.h(w)+P,R),u.push(g.r,g.g,g.b,E.r,E.g,E.b),x<v){let N=S+x*2;d.push(N,N+2,N+1,N+1,N+2,N+3)}}}let m=new re;m.setAttribute("position",new kt(h,3)),m.setAttribute("color",new kt(u,3)),m.setIndex(d);let _=new Dt(m,new Ge({vertexColors:!0,fog:!1,side:ye}));return _.renderOrder=-5,n.add(_),{dome:o,mat:a,ringMesh:_,sun:r,animate:!!e.clouds}}function Mc(n,t,e){if(n.dome.position.copy(e.position),n.animate){let i=n.mat.uniforms.cOff.value;i.x+=L.cloudDrift*t,i.y+=L.cloudDrift*.35*t}}Xn();function wm(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var w1=new Yt,ym=new Me,vm=new B,Sm=new B,Em=new gn,Ie=n=>new rt(n),oi=class{constructor(){this.p=[],this.n=[],this.c=[],this.t=[],this.extra={}}add(t,e,i,s=0,r=null){let a=t.index?t.toNonIndexed():t.clone();a.applyMatrix4(e),a.attributes.normal||a.computeVertexNormals();let o=a.attributes.position.array,l=a.attributes.normal.array;for(let c=0;c<o.length;c++)this.p.push(o[c]),this.n.push(l[c]);for(let c=0;c<o.length/3;c++)this.c.push(i.r,i.g,i.b),this.t.push(s);if(r)for(let c in r){let h=this.extra[c]||(this.extra[c]=[]),u=r[c];for(let d=0;d<o.length/3;d++)h.push(...u(o[d*3],o[d*3+1],o[d*3+2],d))}a.dispose()}build(){let t=new re;t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("color",new kt(this.c,3)),t.setAttribute("tint",new kt(this.t,1));for(let e in this.extra)t.setAttribute(e,new kt(this.extra[e],this.extra[e].length/(this.p.length/3)));return t}},Ht=(n,t,e,i=0,s=1,r=1,a=1,o=0,l=0)=>(Em.set(o,i,l,"YXZ"),ym.setFromEuler(Em),vm.set(n,t,e),Sm.set(s,r,a),w1.clone().compose(vm,ym,Sm));function ws(n,t,e){let i=Math.round((t-n.gx0)/n.G),s=Math.round((e-n.gz0)/n.G);if(i<0||s<0||i>=n.gnx||s>=n.gnz)return 99;let r=s*n.gnx+i;return n.gnear[r]<0?99:Math.abs(n.gside[r])}var ni=(n,t,e)=>Nt(n,t,e);function os(n,t,e){let i=(Math.round(t/n.ds)%n.N+n.N)%n.N,s=n.ths[i];return{x:n.xs[i]-Math.sin(s)*e,z:n.zs[i]-Math.cos(s)*e,th:s}}function rr(n={},t=null){let e=new pe({vertexColors:!0,...n});return e.onBeforeCompile=i=>{i.uniforms.time={value:0},e.userData.shader=i,i.vertexShader=`attribute float tint;
uniform float time;
`+(t?t.pars:"")+i.vertexShader.replace("#include <color_vertex>",`vColor = vec4(1.0);
  vColor.rgb *= color;
  #ifdef USE_INSTANCING_COLOR
    vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, tint);
  #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t?t.body:""))},e.customProgramCacheKey=()=>"mx-tint-"+(t?t.key:"0"),e}function Cu(){let n=new oi,t=new oi,e=Ie(14143423),i=Ie(9076590);n.add(new Ne(.17,.3,6,6),Ht(0,3,0,0,1,1,1,.05,.04),e),n.add(new Ne(.07,.12,2.6,5),Ht(.7,5.1,.1,0,1,1,1,0,-.7),i),n.add(new Ne(.07,.12,2.4,5),Ht(-.6,5.4,-.2,.6,1,1,1,0,.65),i);let s=[6123588,6847049,5399867,7636048,5925955];return[[1.6,6.6,.2,1.9],[-1.4,7,-.4,1.8],[.1,8,.3,1.9],[.4,6.4,-1.3,1.5],[-.5,6.3,1.3,1.4]].forEach(([r,a,o,l],c)=>{n.add(new Ei(l,0),Ht(r,a,o,c,1.2,.72,1.2),Ie(s[c]),1)}),t.add(new Ne(.14,.24,3.2,5),Ht(0,1.6,0),Ie(5914672)),[[2.4,3.2,3.2],[1.9,3,5.2],[1.3,2.8,7]].forEach(([r,a,o],l)=>t.add(new vs(r,a,7),Ht(0,o,0,l),Ie([3033898,3429422,3824691][l]),1)),{gum:n.build(),pine:t.build(),gumR:3,pineR:2.5}}function Iu(){let n=document.createElement("canvas");n.width=512,n.height=128*ar.length;let t=n.getContext("2d");ar.forEach((i,s)=>{let r=s*128;t.fillStyle=i.bg,t.fillRect(0,r,512,128),t.fillStyle=i.fg,t.globalAlpha=.9,t.fillRect(0,r+6,512,5),t.fillRect(0,r+117,512,5),t.globalAlpha=1;let a=64;for(t.font=`bold italic ${a}px Helvetica Neue, Arial, sans-serif`;t.measureText(i.name).width>470&&a>20;)a-=2,t.font=`bold italic ${a}px Helvetica Neue, Arial, sans-serif`;t.textAlign="center",t.textBaseline="middle",t.fillText(i.name,256,r+66),t.fillStyle="rgba(220,220,220,0.9)";for(let o of[10,502])for(let l of[18,110])t.beginPath(),t.arc(o,r+l,4,0,7),t.fill()});let e=new Hn(n);return e.colorSpace=Le,e.anisotropy=8,e}function Pu(){let n=document.createElement("canvas");n.width=64,n.height=64;let t=n.getContext("2d"),e=wm(55);for(let s=0;s<26;s++){let r=8+e()*48,a=30+e()*32,o=(e()-.5)*22,l=150+e()*90|0;t.strokeStyle=e()<.2?`rgb(${l},${l-10},${l*.55|0})`:`rgb(${l*.55|0},${l},${l*.4|0})`,t.lineWidth=1.5+e()*1.5,t.beginPath(),t.moveTo(r,64),t.quadraticCurveTo(r+o*.3,64-a*.6,r+o,64-a),t.stroke()}let i=new Hn(n);return i.colorSpace=Le,i}function bm(n,t,e,i={}){let s={time:[],obstacles:[],counts:{}},r=wm(2026),a=t.gx0+t.gnx*t.G/2,o=t.gz0+t.gnz*t.G/2,l=[],c=(_,y,v)=>l.every(S=>(_-S.x)**2+(y-S.z)**2>(S.r+v)**2),h=_=>t.feats.find(y=>y.name===_),u=(_,y,v)=>{for(let S of[1,-1]){let E=!0;for(let x=y;x<=v&&E;x+=1.5)for(let w=-6;w<=6;w+=3){let P=os(t,_+w,x*S);ws(t,P.x,P.z)<Ue+1.2&&(E=!1)}if(E)return S}return 0},d=new oi,f=new Ae(1,1,1),p=new Ne(1,1,1,10),M=new vs(1,1,4);{let _=h("big table"),y=_.s0+8,v=u(y,Ue+3,Ue+9);if(v){let S=os(t,y,(Ue+5.5)*v),E=ni(t,S.x,S.z),x=S.th,w=Ie(9278619),P=Ie(9071176),T=Ie(15263976);for(let[C,R]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(f,Ht(S.x+C*.9*Math.cos(x)+R*.9*Math.sin(x),E+2.4,S.z-C*.9*Math.sin(x)+R*.9*Math.cos(x),x,.14,4.8,.14),w);d.add(f,Ht(S.x,E+4.8,S.z,x,2.4,.16,2.4),P),d.add(f,Ht(S.x,E+5.3,S.z,x,2.3,.9,2.3),Ie(15764004)),d.add(f,Ht(S.x,E+6.1,S.z,x,2.8,.12,2.8),T),d.add(f,Ht(S.x,E+2.4,S.z,x+.6,.12,4.8,.12,0,.5),w),l.push({x:S.x,z:S.z,r:3}),s.obstacles.push({x:S.x,z:S.z,r:1.7,top:E+6.2})}}{let _=null;for(let[y,v]of[["start straight",.5],["back stretch",.5],["back stretch",.3],["step-up straight",.6],["start straight",.25]]){let S=t.segs.find(x=>x.name===y),E=S.s0+(S.s1-S.s0)*v;for(let x of[1,-1]){let w=os(t,E,(Ue+26)*x),P=!0;for(let T=0;T<6.28&&P;T+=.5)for(let C of[0,8,16])ws(t,w.x+Math.cos(T)*C,w.z+Math.sin(T)*C)<Ue+6&&(P=!1);if(P){_={...w,sg:x};break}}if(_)break}if(_){let{x:y,z:v,th:S}=_,E=Math.cos(S),x=-Math.sin(S),w=-Math.sin(S),P=-Math.cos(S),T=(b,D)=>({x:y+E*b+w*D*_.sg,z:v+x*b+P*D*_.sg}),C=[11740702,1851284,15921906,1862458,15764004,1907999,16172101];for(let b=0;b<7;b++){let D=T(-15+b*5,-5),U=ni(t,D.x,D.z);for(let[O,V]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(f,Ht(D.x+O*1.4,U+1.1,D.z+V*1.4,0,.07,2.2,.07),Ie(13619151));d.add(M,Ht(D.x,U+2.6,D.z,Math.PI/4,2.2,1,2.2),Ie(C[b]))}let R=[15921906,14277081,2306639,11740702,15921906,3815994,15262416,15921906,1862458];for(let b=0;b<9;b++){let D=T(-18+b*4.4,4),U=ni(t,D.x,D.z),O=S+Math.PI/2;d.add(f,Ht(D.x,U+1.15,D.z,O,2,1.9,4.2),Ie(R[b])),d.add(f,Ht(D.x+Math.cos(S)*0-w*2.4*_.sg,U+.85,D.z-P*2.4*_.sg,O,1.9,1.3,1.2),Ie(R[b])),d.add(f,Ht(D.x-w*2*_.sg,U+1.35,D.z-P*2*_.sg,O,1.7,.55,.3),Ie(2765888));for(let V of[-1.4,1.4])for(let G of[-1,1])d.add(p,Ht(D.x+w*V*_.sg+E*G*1,U+.35,D.z+P*V*_.sg+x*G*1,S,.35,.25,.35,0,Math.PI/2),Ie(1710618))}let N=[1519984,13115434,15624722,2071110,15909376,13115434,1519984,15624722,2071110,15909376,8006282,1907999];for(let b=0;b<12;b++){let D=T(-16+b*2.6,-9),U=ni(t,D.x,D.z),O=S+Math.PI/2+(r()-.5)*.3;d.add(f,Ht(D.x,U+.75,D.z,O,.25,.45,1.3),Ie(N[b]));for(let V of[-.65,.65])d.add(p,Ht(D.x+Math.sin(O)*V,U+.38,D.z+Math.cos(O)*V,O,.36,.1,.36,0,Math.PI/2),Ie(1447446))}for(let b=0;b<5;b++){let D=T(22+b*1.4,-2),U=ni(t,D.x,D.z);d.add(f,Ht(D.x,U+1.15,D.z,S,1.2,2.3,1.2),Ie(b%2?3108277:3836490)),d.add(f,Ht(D.x,U+2.35,D.z,S,1.3,.12,1.3),Ie(15658734))}l.push({x:T(0,0).x,z:T(0,0).z,r:26}),s.pit={x:y,z:v}}}{let _=[];for(let y of t.segs)if(y.t==="A"&&Math.abs(y.a)>=90)for(let v=y.s0+4;v<y.s1-2;v+=5)_.push({s:v,sg:-Math.sign(y.a),kind:"hay"});for(let y of t.feats)if(y.k!=="whoops")for(let v of[1,-1])for(let S=(y.sLand||y.s1)-4;S<(y.sLand||y.s1)+10;S+=4.5)_.push({s:S,sg:v,kind:"tyre"});for(let y of _){let v=os(t,y.s,(Ue+.9)*y.sg);if(ws(t,v.x,v.z)<Ue+.6)continue;let S=ni(t,v.x,v.z);if(y.kind==="hay")for(let[E,x]of[[-.65,.25],[.65,.25],[0,.75]])d.add(f,Ht(v.x+Math.cos(v.th)*E,S+x,v.z-Math.sin(v.th)*E,v.th,1.25,.5,.55),Ie(13217893));else{for(let E=0;E<4;E++)d.add(p,Ht(v.x,S+.13+E*.25,v.z,0,.36,.24,.36),Ie(E%2?1842204:2763306));d.add(p,Ht(v.x,S+1.02,v.z,0,.2,.02,.2),Ie(14820122))}}}let g=[];for(let[_,y]of[[t.startS+1,3],[0,2]])for(let v of[1,-1])for(let S=0;S<y;S++){let E=os(t,_-4+S*4,(Ue+1.2)*v);if(ws(t,E.x,E.z)<Ue+.8)continue;let x=ni(t,E.x,E.z);d.add(p,Ht(E.x,x+3.5,E.z,0,.05,7,.05),Ie(14211288)),g.push({x:E.x,y:x+6.9,z:E.z,th:E.th,k:g.length})}let m=new Dt(d.build(),new pe({vertexColors:!0}));m.castShadow=m.receiveShadow=!!e.shadows,n.add(m),s.props=m;{let _=new oi,y=[14820122,16172101,1851284,15921906,1862458,15764004],v=new vn(1.5,.95,6,1);v.translate(.75,-.48,0);for(let x of g){let w=x.th+Math.PI/2+x.k%2*.3,P=Ht(x.x,x.y,x.z,w),T=Math.sin(w),C=Math.cos(w);_.add(v,P,Ie(y[x.k%y.length]),0,{fx:(R,N,b,D)=>[v.attributes.position.array[(v.index?v.index.array[D]:D)*3]/1.5],fn:()=>[T,0,C],ph:()=>[x.k*1.7]})}let S=rr({side:ye},{key:"flag",pars:`attribute float fx; attribute vec3 fn; attribute float ph;
`,body:`transformed += fn * sin(time * 7.0 + fx * 5.0 + ph) * 0.16 * fx * ${L.flagWave.toFixed(3)};
transformed.y -= fx * fx * 0.08;`}),E=new Dt(_.build(),S);n.add(E),s.time.push(S)}{let _=[],y=[],v=[],E=ar.length;for(let P of[1,-1]){let T=t.fences.filter(R=>R.side===P),C=0;for(let R of T){let N=Math.hypot(R.x1-R.x0,R.z1-R.z0);if(N>4.5){C+=N;continue}let b=(Math.round(R.s/t.ds)%t.N+t.N)%t.N,D=-Math.sin(t.ths[b])*P*.07,U=-Math.cos(t.ths[b])*P*.07,O=0;for(;O<N-1e-4;){let V=C+O,G=Math.floor(V/4.8),q=V-G*4.8,j=Math.min(N,O+(4.8-q));if((G*2654435761>>>0)%100<62&&q<4.8-.25){let Rt=Math.floor(G/3)%E,$=O/N,ht=Math.min(j,O+(4.8-.25-q))/N,dt=R.x0+(R.x1-R.x0)*$+D,Ct=R.z0+(R.z1-R.z0)*$+U,Z=R.x0+(R.x1-R.x0)*ht+D,st=R.z0+(R.z1-R.z0)*ht+U,Ut=Nt(t,dt,Ct),at=Nt(t,Z,st),ft=q/(4.8-.25),At=(q+(ht-$)*N)/(4.8-.25),Tt=1-(Rt+1)/E,Qt=1-Rt/E,Zt=P>0?ft:1-ft,Xt=P>0?At:1-At,qt=_.length/3;_.push(dt,Ut+.12,Ct,dt,Ut+1.04,Ct,Z,at+.12,st,Z,at+1.04,st),y.push(Zt,Tt,Zt,Qt,Xt,Tt,Xt,Qt),v.push(qt,qt+2,qt+1,qt+1,qt+2,qt+3),s.obstacles.push({x:(dt+Z)/2,z:(Ct+st)/2,r:.05+Math.hypot(Z-dt,st-Ct)/2,top:Math.max(Ut,at)+1.04,seg:[dt,Ct,Z,st]})}O=j}C+=N}}let x=new re;x.setAttribute("position",new kt(_,3)),x.setAttribute("uv",new kt(y,2)),x.setIndex(v),x.computeVertexNormals();let w=new Dt(x,new pe({map:Iu(),side:ye}));n.add(w),s.banners=w,s.counts.bannerQuads=v.length/6}{let _=new oi,y=[14725264,12946532,9263675];_.add(f,Ht(0,.42,0,0,.34,.84,.22),Ie(2830138)),_.add(f,Ht(0,1.12,0,0,.46,.6,.26),Ie(16777215),1),_.add(f,Ht(.3,1.1,0,0,.12,.55,.14,0,.15),Ie(16777215),1),_.add(f,Ht(-.3,1.1,0,0,.12,.55,.14,0,-.15),Ie(16777215),1),_.add(new Ei(.14,0),Ht(0,1.58,0),Ie(y[0])),_.add(f,Ht(0,1.73,0,0,.3,.06,.3),Ie(16777215),1);let v=_.build(),S=[14168618,2908083,15921906,1907999,15909376,3116878,15624722,8006282,8832488,15196883],E=[];E.push({s0:t.startS-30,s1:t.startS+20,w:3}),E.push({s0:2,s1:50,w:2});for(let R of["big table","step-up","medium table","small table"]){let N=h(R);E.push({s0:N.s0-6,s1:(N.sLand||N.s1)+8,w:R==="big table"?3:2})}let x=[];for(let R of E)for(let N=R.s0;N<R.s1;N+=.85)for(let b=0;b<7;b++)for(let D of[1,-1]){if(r()<.45)continue;let U=(Ue+1.6+b*.95+r()*.3)*D,O=os(t,N+(r()-.5)*.5,U);ws(t,O.x,O.z)<Ue+1.2||!l.every(V=>(O.x-V.x)**2+(O.z-V.z)**2>V.r*V.r)||x.push({p:O,sg:D,w:R.w+r()})}x.sort((R,N)=>N.w-R.w);let w=Math.min(e.crowd,x.length),P=rr({},{key:"crowd",pars:"",body:`#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
 transformed.y += max(0.0, sin(time * (5.0 + mod(ph, 3.0)) + ph)) * ${L.crowdBob.toFixed(3)} * (1.0 + mod(ph, 1.0));
#endif`}),T=new $e(v,P,w),C=new rt;for(let R=0;R<w;R++){let{p:N,sg:b}=x[R],D=ni(t,N.x,N.z),U=.92+r()*.16;T.setMatrixAt(R,Ht(N.x,D,N.z,N.th+(b>0?-Math.PI/2:Math.PI/2)+(r()-.5)*.6,U,U,U)),T.setColorAt(R,C.set(S[Math.floor(r()*S.length)])),s.obstacles.push({x:N.x,z:N.z,r:.35,top:D+1.9})}T.computeBoundingSphere(),n.add(T),s.crowd=T,s.time.push(P),s.counts.crowd=w;for(let R of x.slice(0,w))l.push({x:R.p.x,z:R.p.z,r:1.5})}{let _=Cu(),y=e.trees,v=[],S=[],E=(T,C,R,N)=>{let b=(R?_.pineR:_.gumR)*N;return ws(t,T,C)<Ue+2.5+b||!c(T,C,b)||Math.hypot(T-a,C-o)>425?!1:((R?S:v).push([T,C,N,r()*6.283]),!0)},x=0;for(;v.length+S.length<y*.62&&x++<4e3;){let T=r()*t.total,C=r()<.5?1:-1,R=os(t,T,(Ue+6+r()*30)*C),N=r()<.35?1:0,b=3+Math.floor(r()*7);for(let D=0;D<b;D++)E(R.x+(r()-.5)*18,R.z+(r()-.5)*18,N,.8+r()*.55)}for(x=0;v.length+S.length<y&&x++<2e4;){let T=r()*6.283,C=150+r()*270;E(a+Math.cos(T)*C,o+Math.sin(T)*C,r()<.4?1:0,.9+r()*.6)}let w=rr(),P=new rt;for(let[T,C,R]of[[v,_.gum,0],[S,_.pine,1]]){let N=new $e(C,w,T.length);T.forEach(([b,D,U,O],V)=>{N.setMatrixAt(V,Ht(b,ni(t,b,D)-.3,D,O,U,U*(.9+V%5*.06),U)),N.setColorAt(V,P.setRGB(.82+V*37%30/100,.86+V*53%26/100,.8+V*29%24/100)),s.obstacles.push({x:b,z:D,r:(R?_.pineR:_.gumR)*U,top:ni(t,b,D)+9*U,tree:!0})}),N.computeBoundingSphere(),N.castShadow=!!e.shadows,n.add(N)}s.counts.trees=v.length+S.length}{let _=new $e(new Ei(1,1),new pe({color:16777215,flatShading:!0}),e.bushes),y=new rt,v=0,S=0;for(;v<e.bushes&&S++<2e4;){let T=os(t,r()*t.total,(Ue+1.6+r()*25)*(r()<.5?1:-1)),C=.5+r()*.8;ws(t,T.x,T.z)<Ue+.9+C||!c(T.x,T.z,C)||(_.setMatrixAt(v,Ht(T.x,ni(t,T.x,T.z)+C*.35,T.z,r()*6,C*1.3,C*.75,C)),_.setColorAt(v,y.set([4151852,5072435,6056760,3625002][v%4])),s.obstacles.push({x:T.x,z:T.z,r:C*1.3,top:ni(t,T.x,T.z)+C*1.1}),v++)}_.count=v,_.computeBoundingSphere(),n.add(_);let E=new vn(.8,.55);E.translate(0,.27,0);let x=E.clone().rotateY(Math.PI/2),w=new re;{let T=E.toNonIndexed(),C=x.toNonIndexed();for(let R of["position","normal","uv"]){let N=T.attributes[R].array,b=C.attributes[R].array,D=new Float32Array(N.length+b.length);D.set(N),D.set(b,N.length),w.setAttribute(R,new te(D,T.attributes[R].itemSize))}}{let T=w.attributes.normal.array;for(let C=0;C<T.length;C+=3)T[C]=0,T[C+1]=1,T[C+2]=0}let P=new $e(w,new pe({map:Pu(),alphaTest:.5,side:ye}),e.tufts);for(v=0,S=0;v<e.tufts&&S++<3e4;){let T=r()<.7,C=r()<.5?1:-1,R=os(t,r()*t.total,(T?On+.4+r()*12:Ue+2+r()*45)*C),N=ws(t,R.x,R.z);if(N<On+.3||Math.abs(N-Ue)<.3)continue;let b=.6+r()*.8;P.setMatrixAt(v,Ht(R.x,ni(t,R.x,R.z)-.03,R.z,r()*3,b,b*(.8+r()*.5),b)),P.setColorAt(v,y.setRGB(.5+r()*.2,.55+r()*.18,.42+r()*.15)),v++}P.count=v,P.computeBoundingSphere(),n.add(P),s.counts.bushes=_.count,s.counts.tufts=v}return s}function Tm(n,t){for(let e of n.time)e.userData.shader&&(e.userData.shader.uniforms.time.value=t)}function Di(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,e.getContext("2d",{willReadFrequently:!0}),e}function lo(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Fi(n,t){let e=new Hn(n);return e.colorSpace=Le,t&&(e.wrapS=e.wrapT=mn),e.anisotropy=4,e}var ar=[{name:"IRONBARK TYRES",bg:"#b3261e",fg:"#fff"},{name:"DUSTBOWL ENERGY",bg:"#1d1d1f",fg:"#f6c445"},{name:"GRITLINE OILS",bg:"#f2f2f2",fg:"#1c3f94"},{name:"SALTBUSH MOTO SPARES",bg:"#1c6b3a",fg:"#fff"},{name:"ROOSTER GOGGLES",bg:"#f08a24",fg:"#111"},{name:"WATTLE FLAT FUEL",bg:"#23324f",fg:"#8fd3ff"}];function Lu(n,t=!0){let e=n,i=Di(n,e),s=i.getContext("2d"),r=lo(11),a=n/512;s.fillStyle="#8a5a37",s.fillRect(0,0,n,e);let o=["rgba(98,62,36,0.28)","rgba(150,96,56,0.24)","rgba(160,128,96,0.2)","rgba(86,56,34,0.3)","rgba(170,108,60,0.2)"];for(let p=0;p<70;p++){let M=r()*n,g=r()*e,m=(25+r()*90)*a,_=o[p%o.length];for(let y of[-e,0,e]){let v=s.createRadialGradient(M,g+y,0,M,g+y,m);v.addColorStop(0,_),v.addColorStop(1,_.replace(/[\d.]+\)$/,"0)")),s.fillStyle=v,s.fillRect(M-m,g+y-m,m*2,m*2)}}let l=s.getImageData(0,0,n,e),c=l.data;for(let p=0;p<c.length;p+=4){let M=(r()-.5)*30;c[p]+=M,c[p+1]+=M*.85,c[p+2]+=M*.7}s.putImageData(l,0,0);for(let p=0;p<2600*a*a;p++){let M=r()*n,g=r()*e,m=(.6+r()*2.2)*a;s.fillStyle=r()<.55?"rgba(58,36,20,0.5)":"rgba(156,114,78,0.45)",s.beginPath(),s.ellipse(M,g,m,m*(.6+r()*.5),r()*3,0,7),s.fill()}let h=["#9c9282","#857a6a","#b2a793","#6d6457","#a08c74"];for(let p=0;p<300*a*a;p++){let M=r()*n,g=r()*e,m=(.6+r()*1.4)*a,_=r()*3;s.fillStyle="rgba(40,26,14,0.45)",s.beginPath(),s.ellipse(M+m*.35,g+m*.35,m,m*.75,_,0,7),s.fill(),s.fillStyle=h[p%h.length],s.beginPath(),s.ellipse(M,g,m,m*.75,_,0,7),s.fill(),s.fillStyle="rgba(235,228,212,0.3)",s.beginPath(),s.ellipse(M-m*.3,g-m*.3,m*.35,m*.25,_,0,7),s.fill()}for(let p of[.32,.41,.5,.58,.67]){let M=(2+r()*3)*a,g=(3+r()*6)*a,m=r()*6;s.strokeStyle="rgba(52,32,18,0.28)",s.lineWidth=M,s.beginPath();for(let _=0;_<=e;_+=8){let y=p*n+Math.sin(_/e*Math.PI*2+m)*g;_===0?s.moveTo(y,_):s.lineTo(y,_)}s.stroke()}if(!t)return Fi(i,!0);let u=s.getImageData(0,0,n,e),d=u.data;for(let p=0;p<e;p++)for(let M=0;M<n;M++){let g=M/(n-1),m=Math.min(g,1-g),_=Math.max(0,Math.min(1,(m-.02)/.1+(r()-.5)*.25));d[(p*n+M)*4+3]=255*_}s.putImageData(u,0,0);let f=Fi(i,!0);return f.wrapS=yn,f}function Nu(n){let t=n*2,e=Di(n,t),i=e.getContext("2d"),s=lo(19),r=n/256;i.fillStyle="rgb(128,128,128)",i.fillRect(0,0,n,t);for(let o=0;o<26;o++){let l=.14+s()*.72,c=(2+s()*5)*r,h=(2+s()*7)*r,u=s()*6,d=1+Math.floor(s()*2);for(let f=0;f<2;f++){i.strokeStyle=f?"rgba(205,205,205,0.55)":`rgba(30,30,30,${.35+s()*.35})`,i.lineWidth=f?1.2*r:c,i.beginPath();for(let p=0;p<=t;p+=6){let M=l*n+Math.sin(p/t*Math.PI*2*d+u)*h+(f?c*.6:0);p===0?i.moveTo(M,p):i.lineTo(M,p)}i.stroke()}}let a=new Hn(e);return a.wrapT=mn,a.wrapS=yn,a.colorSpace=Un,a.anisotropy=4,a}function Du(n=256){let t=Di(n,n),e=t.getContext("2d"),i=lo(5),s=n/256;e.fillStyle="#b4b89c",e.fillRect(0,0,n,n);for(let r=0;r<6500*s*s;r++){let a=110+i()*130|0,o=i()<.12;e.fillStyle=o?`rgba(${a+40},${a+25},${a*.5|0},0.5)`:`rgba(${a*.8|0},${a},${a*.62|0},0.5)`,e.fillRect(i()*n,i()*n,(1+i()*1.5)*s,(1.5+i()*3.5)*s)}for(let r=0;r<60;r++){let a=i()*n,o=i()*n,l=(6+i()*20)*s;e.fillStyle=i()<.5?"rgba(70,90,50,0.16)":"rgba(190,180,120,0.12)",e.beginPath(),e.arc(a,o,l,0,7),e.fill()}return Fi(t,!0)}function b1(){let n=Di(64,8),t=n.getContext("2d");for(let e=0;e<4;e++)t.fillStyle=e%2?"#ffffff":"#e2231a",t.fillRect(e*16,0,16,8);return Fi(n,!0)}function Am(n){let t=Di(512,96),e=t.getContext("2d");e.fillStyle=n.bg,e.fillRect(0,0,512,96),e.fillStyle=n.fg,e.font="bold italic 54px Helvetica Neue, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";let i=54;for(;e.measureText(n.name).width>480&&i>20;)i-=2,e.font=`bold italic ${i}px Helvetica Neue, Arial, sans-serif`;return e.fillText(n.name,256,50),Fi(t,!1)}function Fu(){let n=Di(64,64),t=n.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(40,44,48,0.5)",t.lineWidth=1.6;for(let i=-64;i<=128;i+=16)t.beginPath(),t.moveTo(i,0),t.lineTo(i+64,64),t.stroke(),t.beginPath(),t.moveTo(i,64),t.lineTo(i+64,0),t.stroke();let e=Fi(n,!0);return e.anisotropy=8,e}function Rm(){let n=Di(64,64),t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.5,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Fi(n,!1)}function Cm(n,t,e){let i={};i.sky=_c(n,t,e),n.add(new Ks(15265520,9073492,1.2));let s=new is(16772300,3.1);if(s.position.copy(i.sky.sun).multiplyScalar(150),n.add(s),n.add(s.target),i.sunLight=s,e.shadows){s.castShadow=!0,s.shadow.mapSize.set(2048,2048);let Z=s.shadow.camera;Z.left=-38,Z.right=38,Z.top=38,Z.bottom=-38,Z.near=20,Z.far=320,s.shadow.bias=-6e-4,s.shadow.normalBias=.03}i.wear=new xc(t,e);let r=2,a=Math.floor((t.gnx-1)/r)+1,o=Math.floor((t.gnz-1)/r)+1,l=new Float32Array(a*o*3),c=new Float32Array(a*o*3),h=new Float32Array(a*o*2),u=lo(3),d=new rt(5603124),f=new rt(8165957),p=new rt(7228464),M=new rt,g=new rt(10656350),m=new rt(9868394);for(let Z=0;Z<o;Z++)for(let st=0;st<a;st++){let Ut=Z*r*t.gnx+st*r,at=Z*a+st,ft=t.gx0+st*r*t.G,At=t.gz0+Z*r*t.G,Tt=t.gh[Ut],Qt=t.gnear[Ut],Zt=Qt>=0?Math.abs(t.gside[Ut]):99;Zt<_n+1.2&&(Tt-=.12),l[at*3]=ft,l[at*3+1]=Tt,l[at*3+2]=At,h[at*2]=ft/6,h[at*2+1]=At/6;let Xt=.5+.5*Math.sin(ft*.09+Math.sin(At*.05)*2)*Math.cos(At*.07);M.copy(d).lerp(f,Xt*.8+u()*.2);let qt=.5+.5*Math.sin(ft*.05+1.3+Math.sin(At*.031)*2.4)*Math.sin(At*.043-.7+Math.cos(ft*.02));M.lerp(g,Math.max(0,qt-.55)*1.6+u()*.05),M.lerp(m,Math.max(0,Math.min(1,1-Math.abs(Zt-(On+Ue)/2)/((Ue-On)/2+.8)))*.55);let Ee=Math.max(0,Math.min(1,(On+1.5-Zt)/3));M.lerp(p,Ee*.85),c[at*3]=M.r,c[at*3+1]=M.g,c[at*3+2]=M.b}let _=new Uint32Array((a-1)*(o-1)*6),y=0;for(let Z=0;Z<o-1;Z++)for(let st=0;st<a-1;st++){let Ut=Z*a+st,at=Ut+1,ft=Ut+a,At=ft+1;_[y++]=Ut,_[y++]=ft,_[y++]=at,_[y++]=at,_[y++]=ft,_[y++]=At}let v=new re;v.setAttribute("position",new te(l,3)),v.setAttribute("color",new te(c,3)),v.setAttribute("uv",new te(h,2)),v.setIndex(new te(_,1)),v.computeVertexNormals();let S=Du(e.name==="LOW"?128:256),E=new Dt(v,new pe({vertexColors:!0,map:S}));E.receiveShadow=!!e.shadows,n.add(E);{let Z=t.gx0+t.gnx*t.G/2,st=t.gz0+t.gnz*t.G/2,Ut=10,at=44,ft=at*2+1,At=t.gx0+1,Tt=t.gx0+(t.gnx-1)*t.G-1,Qt=t.gz0+1,Zt=t.gz0+(t.gnz-1)*t.G-1,Xt=new Float32Array(ft*ft*3),qt=new Float32Array(ft*ft*3),Ee=new Float32Array(ft*ft*2),we=lo(8);for(let le=0;le<ft;le++)for(let k=0;k<ft;k++){let ne=Z+(k-at)*Ut,ie=st+(le-at)*Ut,ue=le*ft+k,pt=ne>At&&ne<Tt&&ie>Qt&&ie<Zt,Mt=ne>At+Ut&&ne<Tt-Ut&&ie>Qt+Ut&&ie<Zt-Ut;Xt[ue*3]=ne,Xt[ue*3+1]=Mt?-30:ir(ne,ie)-(pt?.6:0),Xt[ue*3+2]=ie,Ee[ue*2]=ne/6,Ee[ue*2+1]=ie/6;let Ot=.5+.5*Math.sin(ne*.09+Math.sin(ie*.05)*2)*Math.cos(ie*.07);M.copy(d).lerp(f,Ot*.8+we()*.2);let Gt=.5+.5*Math.sin(ne*.05+1.3+Math.sin(ie*.031)*2.4)*Math.sin(ie*.043-.7+Math.cos(ne*.02));M.lerp(g,Math.max(0,Gt-.55)*1.6),qt[ue*3]=M.r,qt[ue*3+1]=M.g,qt[ue*3+2]=M.b}let ae=[];for(let le=0;le<ft-1;le++)for(let k=0;k<ft-1;k++){let ne=le*ft+k,ie=ne+1,ue=ne+ft,pt=ue+1;ae.push(ne,ue,ie,ie,ue,pt)}let Jt=new re;Jt.setAttribute("position",new te(Xt,3)),Jt.setAttribute("color",new te(qt,3)),Jt.setAttribute("uv",new te(Ee,2)),Jt.setIndex(ae),Jt.computeVertexNormals(),n.add(new Dt(Jt,new pe({vertexColors:!0,map:S})))}let x=new Dt(new vn(4e3,4e3),new pe({color:6523453}));x.rotation.x=-Math.PI/2,x.position.set(t.gx0+t.gnx*t.G/2,-6,t.gz0+t.gnz*t.G/2),n.add(x);let w=.015;i.ribLift=w;let P=Es,T=Math.round(P*2/.5)+1,C=t.N+1,R=new Float32Array(C*T*3),N=new Float32Array(C*T*2),b=new Float32Array(C*T*2);for(let Z=0;Z<C;Z++){let st=Z%t.N,Ut=t.ths[st],at=-Math.sin(Ut),ft=-Math.cos(Ut);for(let At=0;At<T;At++){let Tt=-P+At*.5,Qt=t.xs[st]+at*Tt,Zt=t.zs[st]+ft*Tt,Xt=Z*T+At;R[Xt*3]=Qt,R[Xt*3+1]=Nt(t,Qt,Zt)+w,R[Xt*3+2]=Zt,N[Xt*2]=At/(T-1),N[Xt*2+1]=Z*t.ds/12,b[Xt*2]=At/(T-1),b[Xt*2+1]=Z/t.N}}let D=new Uint32Array((C-1)*(T-1)*6);y=0;for(let Z=0;Z<C-1;Z++)for(let st=0;st<T-1;st++){let Ut=Z*T+st,at=Ut+1,ft=Ut+T,At=ft+1;D[y++]=Ut,D[y++]=at,D[y++]=ft,D[y++]=at,D[y++]=At,D[y++]=ft}let U=new re;U.setAttribute("position",new te(R,3)),U.setAttribute("uv",new te(N,2)),U.setAttribute("wuv",new te(b,2)),U.setIndex(new te(D,1)),U.computeVertexNormals();let O=new pe({map:Lu(e.dirtTex||512),transparent:!0,depthWrite:!0,alphaTest:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});xm(O,i.wear,Nu(e.dirtTex>=512?256:128));let V=new Dt(U,O);O.side=ye,V.receiveShadow=!!e.shadows,n.add(V),i.ground=E,i.ribbon=V;let G=new Ne(.04,.04,1,5),q=[],j=[],ct=[],Rt=[];for(let Z of[1,-1]){let st=j.length/3,Ut=0;for(let at=0;at<=t.total;at+=3){let ft=Math.round(at/t.ds)%t.N,At=t.ths[ft],Tt=-Math.sin(At),Qt=-Math.cos(At),Zt=t.xs[ft]+Tt*On*Z,Xt=t.zs[ft]+Qt*On*Z,qt=Nt(t,Zt,Xt);if(Math.round(at)%6===0&&q.push([Zt,qt+.5,Xt]),j.push(Zt,qt+.72,Xt,Zt,qt+.84,Xt),ct.push(at/1.2,0,at/1.2,1),Ut>0){let Ee=st+(Ut-1)*2;Rt.push(Ee,Ee+1,Ee+2,Ee+1,Ee+3,Ee+2)}Ut++}}let $=new re;$.setAttribute("position",new kt(j,3)),$.setAttribute("uv",new kt(ct,2)),$.setIndex(Rt),$.computeVertexNormals(),n.add(new Dt($,new Ge({map:b1(),side:ye})));let ht=new $e(G,new pe({color:15262416}),q.length),dt=new Yt;q.forEach((Z,st)=>{dt.makeTranslation(Z[0],Z[1],Z[2]),ht.setMatrixAt(st,dt)}),n.add(ht);{let Z=[],st=[],Ut=[[Ve-.14,Ve],[.42,.56]],at=[];t.fences.forEach((Mt,Ot)=>{let Gt=Nt(t,Mt.x0,Mt.z0),F=Nt(t,Mt.x1,Mt.z1);for(let[A,W]of Ut){let it=Z.length/3;Z.push(Mt.x0,Gt+A,Mt.z0,Mt.x0,Gt+W,Mt.z0,Mt.x1,F+A,Mt.z1,Mt.x1,F+W,Mt.z1),st.push(it,it+1,it+2,it+1,it+3,it+2)}Ot%2===0&&at.push([Mt.x0,Gt+Ve/2,Mt.z0])});let ft=new re;ft.setAttribute("position",new kt(Z,3)),ft.setIndex(st),ft.computeVertexNormals();let At=new Dt(ft,new pe({color:11569754,side:ye}));n.add(At);let Tt=new $e(new Ae(.12,Ve,.12),new pe({color:7164470}),at.length);at.forEach((Mt,Ot)=>{dt.makeTranslation(Mt[0],Mt[1],Mt[2]),Tt.setMatrixAt(Ot,dt)}),n.add(Tt),i.fence=At;let Qt=[],Zt=[],Xt=[],qt=[],Ee=[],we=[],ae=0;t.fences.forEach((Mt,Ot)=>{let Gt=Nt(t,Mt.x0,Mt.z0),F=Nt(t,Mt.x1,Mt.z1),A=Math.hypot(Mt.x1-Mt.x0,Mt.z1-Mt.z0),W=Qt.length/3;Qt.push(Mt.x0,Gt+Ve,Mt.z0,Mt.x0,Gt+Mt.top,Mt.z0,Mt.x1,F+Ve,Mt.z1,Mt.x1,F+Mt.top,Mt.z1),Zt.push(ae,Ve,ae,Mt.top,ae+A,Ve,ae+A,Mt.top),Xt.push(W,W+1,W+2,W+1,W+3,W+2);let it=qt.length/3;qt.push(Mt.x0,Gt+Mt.top-.1,Mt.z0,Mt.x0,Gt+Mt.top,Mt.z0,Mt.x1,F+Mt.top-.1,Mt.z1,Mt.x1,F+Mt.top,Mt.z1),Ee.push(it,it+1,it+2,it+1,it+3,it+2),Ot%2===0&&we.push([Mt.x0,Gt,Mt.z0,Mt.top]),ae+=A});let Jt=new re;Jt.setAttribute("position",new kt(Qt,3)),Jt.setAttribute("uv",new kt(Zt,2)),Jt.setIndex(Xt);let le=new Dt(Jt,new Ge({map:Fu(),transparent:!0,depthWrite:!1,side:ye,fog:!0}));le.renderOrder=2,n.add(le);let k=new re;k.setAttribute("position",new kt(qt,3)),k.setIndex(Ee),n.add(new Dt(k,new Ge({color:2764081,side:ye})));let ne=new $e(new Ne(.05,.06,1,6),new pe({color:10133928}),we.length),ie=new B,ue=new Me,pt=new B;we.forEach((Mt,Ot)=>{pt.set(Mt[0],Mt[1]+Mt[3]/2,Mt[2]),ie.set(1,Mt[3],1),dt.compose(pt,ue,ie),ne.setMatrixAt(Ot,dt)}),n.add(ne),i.net=le}i.scenery=bm(n,t,e);let Ct=ar.map(Z=>new pe({map:Am(Z),side:ye}));{let st=t.ths[0],Ut=-Math.sin(st),at=-Math.cos(st),ft=Nt(t,t.xs[0],t.zs[0]),At=Di(64,256),Tt=At.getContext("2d");Tt.fillStyle="#1d1d1f",Tt.fillRect(0,0,64,256),Tt.fillStyle="#f6c445";for(let ae=-64;ae<256;ae+=32)Tt.beginPath(),Tt.moveTo(0,ae),Tt.lineTo(64,ae+32),Tt.lineTo(64,ae+48),Tt.lineTo(0,ae+16),Tt.fill();let Qt=new ji({map:Fi(At),shininess:30,specular:3355443});i.camObstacles=[];for(let ae of[1,-1]){let Jt=new Dt(new Ae(.35,6,.35),Qt);Jt.position.set(t.xs[0]+Ut*(_n+1.6)*ae,ft+3,t.zs[0]+at*(_n+1.6)*ae),n.add(Jt),i.camObstacles.push({x:Jt.position.x,z:Jt.position.z,r:.25,top:ft+6})}let Zt=Am({name:"FINISH  \xB7  DUSTBOWL ENERGY",bg:"#1d1d1f",fg:"#f6c445"});{let ae=Zt.image.getContext("2d");for(let Jt of[0,472])for(let le=0;le<5;le++)for(let k=0;k<12;k++)ae.fillStyle=(le+k)%2?"#f2f2f2":"#111",ae.fillRect(Jt+le*8,k*8,8,8);Zt.needsUpdate=!0}let Xt=new Dt(new vn((_n+1.6)*2,1.4),new pe({map:Zt,side:ye}));Xt.position.set(t.xs[0],ft+5.6,t.zs[0]),Xt.rotation.y=st-Math.PI/2,n.add(Xt);let qt=Di(64,8),Ee=qt.getContext("2d");for(let ae=0;ae<16;ae++)for(let Jt=0;Jt<2;Jt++)Ee.fillStyle=(ae+Jt)%2?"#fff":"#111",Ee.fillRect(ae*4,Jt*4,4,4);let we=new Dt(new vn(_n*2,.8),new Ge({map:Fi(qt),polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));we.rotation.order="YXZ",we.rotation.set(-Math.PI/2,st+Math.PI/2,0,"YXZ"),we.position.set(t.xs[0],ft+.07,t.zs[0]),n.add(we)}{let Z=Math.round(t.startS/t.ds)%t.N,st=t.ths[Z],Ut=-Math.sin(st),at=-Math.cos(st),ft=Math.cos(st),At=-Math.sin(st),Tt=t.xs[Z]+ft*.9,Qt=t.zs[Z]+At*.9,Zt=Nt(t,Tt,Qt),Xt=new Kt;Xt.position.set(Tt,Zt,Qt),Xt.rotation.y=st,n.add(Xt);let qt=new ji({color:10133929,specular:10132122,shininess:60}),Ee=new Dt(new Ae(.25,.2,_n*2+1),qt);Ee.position.y=.12,Xt.add(Ee);let we=[],ae=new pe({color:14211288});for(let Jt=-4;Jt<=4;Jt++){let le=new Kt;le.position.set(.1,.12,Jt*1.1),Xt.add(le);let k=Di(64,64),ne=k.getContext("2d");ne.fillStyle=Jt%2?"#dedede":"#c23b22",ne.fillRect(0,0,64,64),ne.strokeStyle="rgba(0,0,0,0.35)",ne.lineWidth=4,ne.strokeRect(2,2,60,60),ne.fillStyle=Jt%2?"#1d1d1f":"#ffffff",ne.font="bold 40px Helvetica Neue, Arial, sans-serif",ne.textAlign="center",ne.textBaseline="middle",ne.fillText(String(Jt+5),32,35);let ie=new Dt(new Ae(.06,.6,.95),new ji({map:Fi(k),shininess:40,specular:4473924}));ie.position.y=.3,le.add(ie),we.push(le)}for(let Jt of[1,-1]){let le=new Dt(new vn(4,1),Ct[Jt>0?0:3]);le.position.set(-1.5,1.2,Jt*(_n+3.4)),le.rotation.y=-Math.PI/2+Jt*.5,Xt.add(le),Xt.updateMatrixWorld(!0);for(let k of[-1.6,0,1.6]){let ne=new B(k,0,0);le.localToWorld(ne),i.camObstacles.push({x:ne.x,z:ne.z,r:.9,top:Zt+1.8})}}i.gate={plates:we,down:0}}return i}function Im(n,t,e,i,s,r,a){Mc(n.sky,t,i),Tm(n.scenery,e),a&&n.wear.paint(s,t),n.sunLight.castShadow&&r&&(n.sunLight.target.position.set(r.x,r.y,r.z),n.sunLight.position.copy(n.sky.sun).multiplyScalar(150).add(n.sunLight.target.position))}function Pm(n,t,e){let i=t?1:0;n.down+=(i-n.down)*Math.min(1,e*9);for(let s of n.plates)s.rotation.z=-n.down*Math.PI/2}Xn();var ho=null,Xm=null,lr={cam:new B,farAll:!1,dist:30},qm=()=>ho;async function Ym(n,t="mx_bike.glb"){try{let{GLTFLoader:e}=await Promise.resolve().then(()=>(Gm(),Hm)),i=await new e().loadAsync(t),s=i.scene.getObjectByName("mx_bike")||i.scene,a={ex:s.userData||{},NEAR:{},FAR:{}};for(let o of["NEAR","FAR"]){let l=s.getObjectByName(o);if(l)for(let c of l.children){let h=null;c.traverse(u=>{u.isMesh&&!h&&(h=u.geometry)}),h&&(!h.attributes.slot&&h.attributes._slot&&h.setAttribute("slot",h.attributes._slot),a[o][c.name.replace(/_\d+$/,"")]={at:c.position.clone(),geo:h})}}if(!a.NEAR.body||!a.NEAR.torso)throw new Error("mx_bike.glb is missing pieces");return ho=a,Xm=U1(n),!0}catch(e){return console.warn("bike model not loaded, using the block bike:",e.message),ho=null,!1}}function U1(n){let t=new Vs,e=new Ss(10,24,12),i=[],s=new rt(11127014),r=new rt(15789280),a=new rt(6180404),o=e.attributes.position;for(let h=0;h<o.count;h++){let u=o.getY(h)/10,d=u>0?r.clone().lerp(s,Math.min(1,u*1.6)):r.clone().lerp(a,Math.min(1,-u*3));i.push(d.r,d.g,d.b)}e.setAttribute("color",new kt(i,3)),t.add(new Dt(e,new Ge({vertexColors:!0,side:on})));let l=new sa(n),c=l.fromScene(t,.02).texture;return l.dispose(),e.dispose(),c}function O1(n){let t=[new rt(0),new rt(n.main),new rt(n.accent),new rt(n.helmet),new rt(n.helmet2)],e=new Ji({vertexColors:!0,roughness:1,metalness:1,envMap:Xm,envMapIntensity:.85});return e.userData.pal=t,e.onBeforeCompile=i=>{i.uniforms.uPal={value:t},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float slot;
varying float vSlot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSlot = slot;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vSlot;
uniform vec3 uPal[5];`).replace("#include <color_fragment>",`#include <color_fragment>
int sl = int(vSlot + 0.5);
if (sl >= 1 && sl <= 4) diffuseColor.rgb = uPal[sl];`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = sl == 5 ? 0.34 : (sl == 0 ? 0.8 : (sl >= 3 ? 0.3 : 0.42));`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = sl == 5 ? 0.72 : 0.0;`)},e.customProgramCacheKey=()=>"mxpaint1",e}function Km(n,t,e=L.lodFar){lr.cam.copy(n),lr.farAll=t,lr.dist=e}var cr=25*Math.PI/180,Vm=new Me,Wm=new Me,B1=new Me,z1=new Me,ls=new B,cs=new B,k1=new gn,H1=new B(1,0,0),Sc={f:0,u:0},G1=new B;function $m(n,t={}){if(!ho)return W1(n.main,n.helmet);let e=ho,i=e.ex,s=O1(n),r=new Kt,a=new Kt,o=new Kt,l=new Kt;r.add(a),a.add(o),o.add(l);let c={},h=(R,N,b)=>{let D=new Kt;D.position.copy(b||e.NEAR[R].at),N.add(D);let U=new Dt(e.NEAR[R].geo,s);D.add(U);let O=e.FAR[R]?new Dt(e.FAR[R].geo,s):null;return O&&(O.visible=!1,D.add(O)),c[R]={n:D,near:U,far:O},D},u=R=>e.NEAR[R].at;h("body",l);let d=h("shock",l),f=h("swingarm",l),p=h("wheelR",f,u("wheelR").clone().sub(u("swingarm"))),M=new Kt;M.position.copy(u("fork")),M.rotation.z=cr,l.add(M);let g=new Kt;M.add(g);let m=new Kt;m.rotation.z=-cr,g.add(m),h("fork",m,new B);let _=h("forkLow",m,new B),y=h("wheelF",_,u("wheelF").clone().sub(u("fork"))),v=new Kt;l.add(v);let S=h("torso",v);h("head",S,u("head").clone().sub(u("torso")));let E=(R,N)=>{let b=new Kt;b.position.copy(u(R)),v.add(b);let D=new B(...N).sub(u(R)),U=new Kt;U.quaternion.setFromUnitVectors(H1,D.clone().normalize()),b.add(U);let O=new Kt;U.add(O);let V=new Kt;return V.quaternion.copy(U.quaternion).invert(),O.add(V),h(R,V,new B),{pv:b,sc:O,rest:D,restDir:D.clone().normalize(),restLen:D.length(),joint:u(R).clone(),end:new B(...N)}},x=i.gloveL||[.348,1.124,-.36],w=i.gloveR||[.348,1.124,.36],P=i.pegs||[-.05,.4,0],T={armL:E("armL",x),armR:E("armR",w),legL:E("legL",[P[0]+.035,P[1]+.02,-.17]),legR:E("legR",[P[0]+.035,P[1]+.02,.17])};r.traverse(R=>{R.isMesh&&(R.castShadow=!1,R.receiveShadow=!1)});let C=Zm();return{real:!0,root:r,pitchG:a,leanG:o,body:l,forkTilt:M,steer:g,forkLow:_,swing:f,shock:d,wheelR:p,wheelF:y,rider:v,torso:S,limbs:T,pieces:c,mat:s,blob:C,torsoAt:u("torso").clone(),swingAt:u("swingarm").clone(),axleR:u("wheelR").clone(),forkAt:u("fork").clone(),crouch:0,far:null,forceNear:!!t.forceNear,tris:0}}function Zm(){let n=new Dt(new Ba(1,16),new Ge({color:0,transparent:!0,opacity:.32,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.scale.set(1.1,.45,1),n}function Jm(n,t,e,i,s=1/60){n.root.position.set(t.x,t.y,t.z),n.root.rotation.y=t.th,(t.wheelie>0||t.flip)&&!(t.crash>0)&&(gc(t,Sc),n.root.position.x+=Math.cos(t.th)*Sc.f,n.root.position.z-=Math.sin(t.th)*Sc.f,n.root.position.y+=Sc.u);let r=t.pitch,a=t.lean,o=t.comp;t.crash>0&&(a=1.35,r=0,o=0),n.pitchG.rotation.z=r,n.leanG.rotation.x=-a+(t.wobble>0?Math.sin(i*25)*.06:0);let l=Math.max(-.5,Math.min(.5,t.steerVis||0));if(!n.real)n.body.position.y=-o*.9,n.fork.rotation.y=l,n.wR.rotation.z=-t.wheelRot,n.wF.rotation.z=-t.wheelRot;else{let u=Math.max(-.04,Math.min(L.bikeTravel,o*L.bikeTravelScale));n.body.position.y=-u;let d=n.axleR.x-n.swingAt.x,f=n.axleR.y-n.swingAt.y,p=Math.hypot(d,f),M=Math.atan2(f,d),g=Math.PI-Math.asin(Math.max(-1,Math.min(1,(f+u)/p)));n.swing.rotation.z=g-(M<0?M+2*Math.PI:M),n.shock.scale.y=1-u*.55;let m=u/Math.cos(cr);n.forkLow.position.set(-Math.sin(cr)*m,Math.cos(cr)*m,0),n.steer.rotation.y=l,n.wheelR.rotation.z=-t.wheelRot,n.wheelF.rotation.z=-t.wheelRot;let _=!n.forceNear&&(lr.farAll||lr.cam.distanceToSquared(n.root.position)>lr.dist*lr.dist);if(_!==n.far){n.far=_;for(let y in n.pieces){let v=n.pieces[y];v.far&&(v.near.visible=!_,v.far.visible=_)}}V1(n,t,l,s)}let c=Math.max(0,t.y-e);n.blob.position.set(t.x,e+.06,t.z),n.blob.rotation.z=t.th;let h=1+c*.15;n.blob.scale.set(1.1*h,.45*h,1),n.blob.material.opacity=.32/(1+c*.5)}function V1(n,t,e,i){let s=Math.abs(t.compV||0)>1.2||t.air||(t.airT||0)>0,r=t.crash>0?.6:!t.air&&!s&&Math.abs(t.lean)>L.riderSitLean?1:0;n.crouch+=(r-n.crouch)*Math.min(1,i*L.riderPoseRate);let a=n.crouch,o=-.05*a,l=-L.riderSitDrop*a,c=.14*a;n.torso.position.set(n.torsoAt.x+o,n.torsoAt.y+l,n.torsoAt.z),n.torso.rotation.z=c,Vm.setFromAxisAngle(cs.set(0,0,1),c),Wm.setFromEuler(k1.set(0,0,cr)).multiply(B1.setFromAxisAngle(cs.set(0,1,0),e)).multiply(z1.setFromAxisAngle(cs.set(0,0,1),-cr));for(let h of["armL","armR","legL","legR"]){let u=n.limbs[h],d=h[0]==="a";if(d?ls.copy(u.joint).sub(n.torsoAt).applyQuaternion(Vm).add(n.torsoAt):ls.copy(u.joint),ls.x+=o,ls.y+=l,d?cs.copy(u.end).sub(n.forkAt).applyQuaternion(Wm).add(n.forkAt):cs.copy(u.end),h==="armL"&&t.noHand>0&&!(t.crash>0)){let p=t.noHand*t.noHand*(3-2*t.noHand);cs.lerp(G1.set(ls.x-.05,ls.y+.12,ls.z-.6),p)}cs.sub(ls),u.pv.position.copy(ls);let f=cs.length();u.pv.quaternion.setFromUnitVectors(u.restDir,cs.multiplyScalar(1/f)),u.sc.scale.x=f/u.restLen}}var Ze=(n,t,e)=>new Ae(n,t,e);function W1(n,t){let e=S=>new pe({color:S}),i=e(n),s=e(2237480),r=e(11186360),a=e(1447446),o=e(n),l=e(15856113),c=e(t),h=e(1052688),u=e(1710618),d=new Kt,f=new Kt,p=new Kt,M=new Kt;d.add(f),f.add(p),p.add(M);let g=(S,E,x,w,P,T,C=0,R=0)=>{let N=new Dt(E,x);return N.position.set(w,P,T),N.rotation.z=C,N.rotation.y=R,S.add(N),N},m=(S,E)=>{let x=new Kt,w=new Dt(new Ne(S,S,E,14),a);w.rotation.x=Math.PI/2,x.add(w);let P=new Dt(new Ne(S*.72,S*.72,E+.01,12),r);return P.rotation.x=Math.PI/2,x.add(P),x.add(new Dt(Ze(S*1.3,.03,E+.03),s)),x},_=m(.37,.15);_.position.set(-.72,.37,0),p.add(_);let y=m(.38,.1);y.position.set(.74,.38,0),p.add(y),g(M,Ze(.42,.34,.24),s,-.02,.5,0),g(M,Ze(.9,.06,.08),r,-.05,.72,0,.12),g(M,Ze(.62,.05,.05),r,-.42,.4,.1,-.25),g(M,Ze(.62,.05,.05),r,-.42,.4,-.1,-.25),g(M,Ze(.48,.2,.3),i,.15,.86,0,-.1),g(M,Ze(.72,.07,.24),s,-.32,.95,0,.05),g(M,Ze(.55,.05,.22),i,-.86,1,0,.32),g(M,Ze(.36,.26,.04),l,-.4,.8,.14),g(M,Ze(.36,.26,.04),l,-.4,.8,-.14),g(M,new Ne(.045,.06,.7,7),r,-.55,.72,.16,Math.PI/2+.35);let v=new Kt;v.position.set(.48,1.02,0),M.add(v);for(let S of[-.08,.08])g(v,new Ne(.03,.03,.85,6),r,.13,-.33,S,.4);g(v,Ze(.04,.04,.8),s,-.04,.12,0),g(v,Ze(.5,.04,.2),i,.38,-.22,0,-.25),g(v,Ze(.04,.24,.22),l,.1,.02,0,.35),g(M,Ze(.5,.4,.36),o,-.08,1.33,0,-.75),g(M,new Ss(.17,12,10),c,.18,1.62,0),g(M,Ze(.16,.06,.2),c,.33,1.6,0,-.3),g(M,Ze(.08,.1,.2),h,.3,1.58,0),g(M,Ze(.3,.2,.34),o,-.3,1.1,0);for(let S of[-.2,.2])g(M,Ze(.46,.09,.09),o,.2,1.3,S,-.5),g(M,Ze(.4,.13,.13),o,-.1,.92,S*.9,.55),g(M,Ze(.13,.4,.12),o,.02,.66,S*.9,.2),g(M,Ze(.24,.1,.12),u,.02,.47,S*.9);return d.traverse(S=>{S.isMesh&&(S.castShadow=!1)}),{real:!1,root:d,pitchG:f,leanG:p,body:M,fork:v,wR:_,wF:y,blob:Zm()}}Xn();var ha=["CHASE","RIDER","TRACKSIDE"],X1=0,uo=1,fd=2,ur={i:-1,s:0,d:0},xi=new B,NT=new Me,Ec=new Me,pd=new Me,jm=new gn(0,0,0,"YZX"),Qm=new gn(0,0,0,"YZX"),qn=new B,Ts=new B,q1=new B,wc={f:0,u:0};function t0(n,t,e,i,s){let r=n.fenceCell,a=new Set,o=Math.floor(Math.min(t,i)/r),l=Math.floor(Math.max(t,i)/r),c=Math.floor(Math.min(e,s)/r),h=Math.floor(Math.max(e,s)/r),u=2,d=i-t,f=s-e;for(let p=o;p<=l;p++)for(let M=c;M<=h;M++){let g=n.fenceCells.get(p*100003+M);if(g)for(let m of g){if(a.has(m))continue;a.add(m);let _=n.fences[m],y=_.x1-_.x0,v=_.z1-_.z0,S=d*v-f*y;if(Math.abs(S)<1e-9)continue;let E=((_.x0-t)*v-(_.z0-e)*y)/S,x=((_.x0-t)*f-(_.z0-e)*d)/S;E>=0&&E<=1&&x>=0&&x<=1&&E<u&&(u=E)}}return u}function hr(n,t,e){return n.park?n.inside(t,e):(ei(n,t,e,ur),ur.i>=0&&Math.abs(ur.d)<Ue)}function e0(n,t){let e=Math.max(t.y+.2,Math.min(t.y+1.7,n.y));return Math.hypot(n.x-t.x,n.y-e,n.z-t.z)}var bc=class{constructor(t,e,i=[]){this.cam=t,this.T=e,this.obstacles=i,this.rig=null,this.mode=0,this.pos=new B,this.look=new B,this.snap=!0,this.fov=62,this.th=0,this.pitch=0,this.side=null,this.sideS=0,this.minClear=1e9,this.lift=0,this.lastX=null,this.lastZ=null,this.glide=0,this.cuts=0,this.hp=0,this.time=0,this.riderOn=!1}cycle(){this.mode=(this.mode+1)%ha.length,this.snap=!0}get name(){return ha[this.mode]}update(t,e,i=[],s=null){let r=this.T;this.lastX!==null&&Math.hypot(t.x-this.lastX,t.z-this.lastZ)>3&&(this.glide=L.camRespawnGlide,this.mode!==X1&&(this.snap=!0)),this.lastX=t.x,this.lastZ=t.z,this.time+=e;let a=t.outside||!hr(r,t.x,t.z);if(this.mode===uo&&t.crash<=0&&!a){this.rider(t,e,s,i);return}this.riderOn&&(this.riderOn=!1,this.pos.copy(this.cam.position),this.look.copy(this.cam.position).add(xi.set(0,0,-6).applyQuaternion(this.cam.quaternion))),this.rig&&(this.rig.root.visible=!1),this.cam.near!==.1&&(this.cam.near=.1,this.cam.updateProjectionMatrix());let o=t.crash>0?t.crashTh:t.air?t.velTh:t.th;this.snap&&(this.th=o,this.pitch=0,this.lift=0);let l=o-this.th;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;this.th+=l*Math.min(1,e*4.5);let c=Math.max(-.35,Math.min(.35,(t.flip?0:t.pitch-(t.wheelie||0))*.3));this.pitch+=(c-this.pitch)*Math.min(1,e*(t.air?1.5:3.5));let h=Math.cos(this.th),u=-Math.sin(this.th),d=60+Math.min(12,t.v*.5),f=8;if(this.mode!==fd){let p=this.mode===uo,M=p?4.5:4.9,g=p?2.2:2,m=0;for(let v of i){let S=v.x-t.x,E=v.z-t.z,x=-(S*h+E*u),w=Math.abs(S*u-E*h);x>.5&&x<M+1.5&&w<1.6&&(m=Math.max(m,1-w/1.6))}this.lift+=(m*L.camPackLift-this.lift)*Math.min(1,e*3);let _=Math.cos(this.pitch),y=Math.sin(this.pitch);qn.set(t.x-h*M*_,t.y+g+this.lift-M*y,t.z-u*M*_),Ts.set(t.x+h*7,t.y+.9+7*y*.5,t.z+u*7),p&&(Ts.set(t.x,t.y+.5,t.z),d=66,f=4)}else if(r.park){let p=Math.cos(t.air?t.velTh:t.th),M=-Math.sin(t.air?t.velTh:t.th),g=this.side?(this.side.x-t.x)*p+(this.side.z-t.z)*M:-99;(!this.side||g<-14||Math.hypot(this.side.x-t.x,this.side.z-t.z)>70)&&(this.pickParkSide(t,p,M),this.snap=!0),qn.copy(this.side),Ts.set(t.x,t.y+.8,t.z),d=er.clamp(2*Math.atan(6/Math.max(1,this.side.distanceTo(Ts)))*180/Math.PI,18,60),f=1e3}else{ei(r,t.x,t.z,ur);let p=(ur.i>=0?ur.i:t.lastI)*r.ds,M=this.side?this.sideS-p:-1;M>r.total/2?M-=r.total:M<-r.total/2&&(M+=r.total),(!this.side||M<-12||M>60)&&(this.pickSide(p,t),this.snap=!0),qn.copy(this.side),Ts.set(t.x,t.y+.8,t.z),d=er.clamp(2*Math.atan(6/Math.max(1,this.side.distanceTo(Ts)))*180/Math.PI,18,60),f=1e3}if(this.mode!==fd&&!a){let p=t0(r,t.x,t.z,qn.x,qn.z);if(p<=1){let M=Math.hypot(qn.x-t.x,qn.z-t.z)||1,g=Math.max(0,p-L.camFenceGap/M);qn.x=t.x+(qn.x-t.x)*g,qn.z=t.z+(qn.z-t.z)*g,qn.y+=(1-g)*1.2}}this.snap&&(this.pos.copy(qn),this.look.copy(Ts),this.fov=d,this.snap=!1,this.glide=0,this.cuts++),this.glide>0&&(this.glide-=e,f=Math.min(f,2.5)),this.pos.lerp(qn,Math.min(1,1-Math.exp(-f*e))),this.look.lerp(Ts,1-Math.exp(-(this.glide>0?5:12)*e)),this.guard(t,i,this.mode===fd,a),this.fov+=(d-this.fov)*(1-Math.exp(-3*e)),this.cam.position.copy(this.pos),this.cam.lookAt(this.look),Math.abs(this.cam.fov-this.fov)>.01&&(this.cam.fov=this.fov,this.cam.updateProjectionMatrix())}guard(t,e,i,s=!1){let r=this.T,a=this.pos,o=()=>{if(i||s)return;let c=t0(r,t.x,t.z,a.x,a.z);if(c<=1){let h=Math.hypot(a.x-t.x,a.z-t.z)||1,u=Math.max(0,c-L.camFenceGap/h);a.x=t.x+(a.x-t.x)*u,a.z=t.z+(a.z-t.z)*u}};o();for(let c=0;c<2;c++)for(let h of e){let u=e0(a,h);if(u>=L.camRiderGap)continue;let d=Math.max(h.y+.2,Math.min(h.y+1.7,a.y)),f=a.x-h.x,p=a.z-h.z,M=Math.hypot(f,p)||1;f/=M,p/=M;let g=L.camRiderGap-u,m=Math.max(0,L.camRiderHard-u),_=Math.max(g*.35,m);a.x+=f*_*.6,a.z+=p*_*.6,a.y+=_*.9}for(let c of this.obstacles){let h=a.x-c.x,u=a.z-c.z,d=Math.hypot(h,u),f=c.r+.5;if(d<f&&a.y<c.top+.5&&(c.bot===void 0||a.y>c.bot-.5)){let p=(f-d)/(d||1);a.x+=h*p,a.z+=u*p}}o();let l=Nt(r,a.x,a.z)+L.camGroundClear-a.y;if(!i)for(let c=1;c<6;c++){let h=c/6,u=a.x+(t.x-a.x)*h,d=a.z+(t.z-a.z)*h,f=a.y+(t.y+1-a.y)*h,p=Nt(r,u,d)+.5;p>f&&(l=Math.max(l,(p-f)/(1-h)))}l>0&&(a.y+=l),hr(r,a.x,a.z)?(this.lastIn||(this.lastIn=new B),this.lastIn.copy(a)):this.lastIn&&a.copy(this.lastIn),this.minClear=Math.min(this.minClear,a.y-Nt(r,a.x,a.z))}pickParkSide(t,e,i){let s=this.T;for(let r of[30,24,36,18,42])for(let a of Math.random()<.5?[1,-1]:[-1,1]){let o=t.x+e*r-i*8*a,l=t.z+i*r+e*8*a;if(!(!s.inside(o,l)||!hr(s,o,l))&&!this.obstacles.some(c=>c.tree&&Math.hypot(o-c.x,l-c.z)<c.r+1.5)){this.side=new B(o,Nt(s,o,l)+3.2,l);return}}this.side=new B(t.x-e*8,Nt(s,t.x-e*8,t.z-i*8)+5,t.z-i*8)}pickSide(t,e){let i=this.T;for(let r of[32,26,38,20,44])for(let a of Math.random()<.5?[1,-1]:[-1,1]){let o=t+r,l=(Math.round(o/i.ds)%i.N+i.N)%i.N,c=i.ths[l],h=(On+.9)*a,u=i.xs[l]-Math.sin(c)*h,d=i.zs[l]-Math.cos(c)*h;if(!hr(i,u,d))continue;let f=Math.abs(ur.i-l);if(f=Math.min(f,i.N-f),!(f*i.ds>6)){this.side=new B(u,Nt(i,u,d)+3.2,d),this.sideS=l*i.ds;return}}let s=(Math.round((t+30)/i.ds)%i.N+i.N)%i.N;this.side=new B(i.xs[s],Nt(i,i.xs[s],i.zs[s])+5,i.zs[s]),this.sideS=s*i.ds}rider(t,e,i,s=[]){let r=this.T,a=this.cam,o=t.lean||0,l=t.v||0,c=this.time,h=t.pitch*(t.flip?1:L.camRiderPitch);for((this.snap||!this.riderOn)&&(this.hp=h,this.cuts++,this.snap=!1);h-this.hp>Math.PI;)this.hp+=2*Math.PI;for(;this.hp-h>Math.PI;)this.hp-=2*Math.PI;this.hp+=(h-this.hp)*Math.min(1,e*(t.flip?14:L.camRiderPitchRate)),Qm.set(-o,t.th,this.hp,"YZX"),Ec.setFromEuler(Qm);let u=L.camRiderEye;xi.set(u[0],u[1]-(t.comp||0)*.5,0).applyQuaternion(Ec);let d=Math.min(1,l/L.topSpeed),f=Math.min(1,Math.abs(t.compV||0)/2.5),p=L.camRiderShake*d+L.camRiderBump*f+(t.wobble>0?.01:0),M=(Math.sin(c*41)*.6+Math.sin(c*67+1.3)*.4)*p,g=(Math.sin(c*53+.7)*.6+Math.sin(c*89+2.1)*.4)*p,m=t.y+xi.y+g*.4,_=t.x+xi.x,y=t.z+xi.z,v=0,S=0,E=0;(t.wheelie>0||t.flip)&&(gc(t,wc),v=Math.cos(t.th)*wc.f,E=-Math.sin(t.th)*wc.f,S=wc.u,_+=v,m+=S,y+=E);for(let C of s){let R=e0(q1.set(_,m,y),C);if(R<L.camRiderBody){let N=_-C.x,b=y-C.z,D=Math.hypot(N,b)||1;N/=D,b/=D,_+=N*(L.camRiderBody-R),y+=b*(L.camRiderBody-R)}}if(!hr(r,_,y))for(let C=1;C<=8&&!hr(r,_,y);C++)_+=(t.x-_)*.35,y+=(t.z-y)*.35;this.lastIn||(this.lastIn=new B),hr(r,_,y)&&this.lastIn.set(_,m,y),m=Math.max(m,Nt(r,_,y)+L.camRiderClear),a.position.set(_,m,y);let w=(t.air?t.velTh:t.th)+o*L.camRiderBendLook+M;jm.set(-L.camRiderDown+this.hp+g,w-Math.PI/2,o*L.camRiderRoll+M*.5,"YZX"),a.quaternion.setFromEuler(jm);let P=L.camRiderFov+Math.min(L.camRiderFovSpeed,l*.4);this.riderOn||(this.fov=P,this.riderOn=!0),this.fov+=(P-this.fov)*(1-Math.exp(-4*e));let T=!1;if(Math.abs(a.fov-this.fov)>.01&&(a.fov=this.fov,T=!0),a.near!==.05&&(a.near=.05,T=!0),T&&a.updateProjectionMatrix(),this.pos.copy(a.position),xi.set(0,0,-6).applyQuaternion(a.quaternion),this.look.copy(a.position).add(xi),this.minClear=Math.min(this.minClear,m-Nt(r,_,y)),this.rig){let C=this.rig;C.root.visible=!0,pd.copy(a.quaternion).invert(),C.root.quaternion.copy(pd).multiply(Ec),xi.set(L.camRiderEye[0],L.camRiderEye[1]-(t.comp||0)*.5,0).applyQuaternion(Ec),C.root.position.set(t.x+v+xi.x-a.position.x,t.y+S+xi.y-a.position.y,t.z+E+xi.z-a.position.z).applyQuaternion(pd),C.pose(t,i,e)}}};Xn();var dr=25*Math.PI/180;function n0(n,t){let e=qm();if(!e||!t)return Y1(n);let i=new Kt,s=S=>e.NEAR[S].at,r=new Kt;r.position.set(L.camRigAt[0],L.camRigAt[1],0),r.rotation.z=dr,i.add(r);let a=new Kt;r.add(a);let o=new Kt;o.rotation.z=-dr,a.add(o);let l=(S,E,x)=>{let w=new Dt(e.NEAR[S].geo,t);return w.position.copy(x),E.add(w),w};l("fork",o,new B);let c=new Kt;o.add(c),l("forkLow",c,new B);let h=new Kt;h.position.copy(s("wheelF")).sub(s("fork")),c.add(h),l("wheelF",h,new B);let u=e.ex,d=[];for(let[S,E]of[["armL",u.gloveL||[.348,1.124,-.36]],["armR",u.gloveR||[.348,1.124,.36]]]){let x=new B(L.camRigShoulder[0],L.camRigShoulder[1],L.camRigShoulder[2]*Math.sign(E[2])),w=new Kt;w.position.copy(x),i.add(w);let P=new B(...E).sub(s(S)),T=new Kt;T.quaternion.setFromUnitVectors(new B(1,0,0),P.clone().normalize()),w.add(T);let C=new Kt;T.add(C);let R=new Kt;R.quaternion.copy(T.quaternion).invert(),C.add(R),l(S,R,new B),d.push({pv:w,sc:C,restDir:P.clone().normalize(),restLen:P.length(),grip:new B(...E).sub(s("fork"))})}let f=new B(L.camRigAt[0],L.camRigAt[1],0),p=new Me,M=new Me,g=new Me,m=new Me,_=new B;g.setFromAxisAngle(new B(0,0,1),dr),m.setFromAxisAngle(new B(0,0,1),-dr);let y=new B(0,1,0),v=new B;return i.traverse(S=>{S.isMesh&&(S.frustumCulled=!1,S.renderOrder=5)}),i.visible=!1,{root:i,fork:a,wheel:h,hands:d,real:!0,pose(S){a.rotation.y=Math.max(-.5,Math.min(.5,S.steerVis||0)),p.copy(g).multiply(M.setFromAxisAngle(y,a.rotation.y)).multiply(m);for(let w of d){if(_.copy(w.grip).applyQuaternion(p).add(f),w===d[0]&&S.noHand>0){let T=S.noHand*S.noHand*(3-2*S.noHand);_.lerp(v.set(w.pv.position.x+.2,w.pv.position.y+.05,w.pv.position.z-.7),T)}_.sub(w.pv.position);let P=_.length();w.pv.quaternion.setFromUnitVectors(w.restDir,_.multiplyScalar(1/P)),w.sc.scale.x=P/w.restLen}h.rotation.z=-(S.wheelRot||0);let E=Math.max(-.04,Math.min(L.bikeTravel,(S.comp||0)*L.bikeTravelScale)),x=E/Math.cos(dr);c.position.set(-Math.sin(dr)*x,Math.cos(dr)*x,0)}}}function Y1(n){let t=m=>new pe({color:m}),e=t(n),i=t(1908514),s=t(11844290),r=t(1381653),a=t(2500652),o=t(15856113),l=t(n),c=new Kt,h=(m,_,y,v,S,E)=>{let x=new Dt(_,y);return x.position.set(v,S,E),m.add(x),x},u=new Kt;u.position.set(.74,-.56,0),c.add(u);for(let m of[-1,1]){let _=h(u,new Ne(.013,.013,.4,8),s,-.02,.06,m*.2);_.rotation.x=Math.PI/2,_.rotation.y=m*.14}h(u,new Ae(.05,.05,.17),i,0,.1,0),h(u,new Ae(.07,.05,.16),i,.03,.03,0);let d=[];for(let m of[-1,1]){let _=h(u,new Ne(.02,.02,.12,8),i,-.05,.06,m*.36);_.rotation.x=Math.PI/2;let y=new Kt;y.position.set(-.05,.06,m*.35),u.add(y),h(y,new Ae(.08,.06,.1),a,0,.01,0),h(y,new Ae(.05,.03,.09),a,.055,-.01,0);let v=h(y,new Ae(.42,.06,.065),l,-.25,-.07,m*.05);v.rotation.z=.3,v.rotation.y=-m*.18,h(y,new Ae(.07,.07,.08),o,-.07,-.005,0),d.push(y)}let f=h(u,new Ae(.03,.2,.24),o,.1,-.16,0);f.rotation.z=.35;for(let m of[-1,1])h(u,new Ne(.026,.026,.95,8),s,.2,-.47,m*.1).rotation.z=.4,h(u,new Ne(.034,.034,.36,8),i,.33,-.8,m*.1).rotation.z=.4;h(u,new Ae(.5,.03,.15),e,.34,-.5,0).rotation.z=-.22;let p=new Kt;p.position.set(.5,-.98,0),u.add(p);let M=h(p,new Ne(.38,.38,.1,22),r,0,0,0);M.rotation.x=Math.PI/2;let g=h(p,new Ne(.28,.28,.105,18),s,0,0,0);return g.rotation.x=Math.PI/2,h(p,new Ae(.5,.03,.11),i,0,0,0),h(p,new Ae(.03,.5,.11),i,0,0,0),c.traverse(m=>{m.isMesh&&(m.frustumCulled=!1,m.renderOrder=5)}),c.visible=!1,{root:c,fork:u,wheel:p,hands:d,real:!1,pose(m){u.rotation.y=Math.max(-.5,Math.min(.5,m.steerVis||0)),p.rotation.z=-(m.wheelRot||0),u.position.y=-.5+(m.comp||0)*.25}}}var Tc=class{constructor(t){this.c=t,this.g=t?t.getContext("2d"):null,this.dots=[],this.dirty=!1,t&&(this.c.width=window.innerWidth,this.c.height=window.innerHeight)}update(t,e,i,s){if(s&&t&&t.crash<=0&&t.v>4){let r=Math.cos(t.th),a=-Math.sin(t.th),o=0;for(let l of e){let c=l.b;if(c.crash>0||c.v<5||c.air)continue;let h=c.x-t.x,u=c.z-t.z,d=h*r+u*a,f=Math.abs(h*a-u*r);d>.5&&d<16&&f<3.5&&(o+=(.3+(l.c&&l.c.throttle||0)*.7)*(1-d/16)*(1-f/3.5))}this.spawn(o*i*L.lensRoost,!1)}else this.dots.length&&!s&&(this.dots.length=0);this.draw(i)}splat(){this.spawn(L.lensCrash,!0)}spawn(t,e){if(this.c)for(;t>0&&this.dots.length<70&&!(t<1&&Math.random()>t);){t-=1;let i=this.c.width,s=this.c.height,r=Math.random()<(e?.4:.25);this.dots.push({x:i*(.06+Math.random()*.88),y:s*(.1+Math.random()*.8),r:(r?7+Math.random()*9:2.5+Math.random()*4)*s/720,life:(e?1.4:.4)+Math.random()*(r?1.4:.7),age:0,streak:Math.random()<.4?(Math.random()-.5)*30*s/720:0,shade:62+Math.random()*45})}}draw(t){let e=this.g;if(!e)return;if(!this.dots.length){this.dirty&&(e.clearRect(0,0,this.c.width,this.c.height),this.dirty=!1);return}let i=window.innerWidth,s=window.innerHeight;(this.c.width!==i||this.c.height!==s)&&(this.c.width=i,this.c.height=s),e.clearRect(0,0,i,s);for(let r=this.dots.length-1;r>=0;r--){let a=this.dots[r];if(a.age+=t,a.age>=a.life){this.dots.splice(r,1);continue}let o=Math.min(1,(1-a.age/a.life)*1.6)*.85;e.fillStyle=`rgba(${a.shade*1.05+20|0},${a.shade*.78+8|0},${a.shade*.55+4|0},${o.toFixed(3)})`,e.beginPath(),e.arc(a.x,a.y,a.r,0,6.283),e.fill(),a.streak&&(e.beginPath(),e.ellipse(a.x+a.streak*.5,a.y-Math.abs(a.streak)*.3,a.r*.5,Math.abs(a.streak)*.5+1,.6,0,6.283),e.fill())}this.dirty=!0}clear(){this.dots.length=0,this.draw(0)}};Xn();var i0=12345,Oe=()=>(i0=i0*1664525+1013904223>>>0)/4294967296,Ac=class{constructor(t,e,i=200,s=null){this.n=e,this.i=0,this.ground=s,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.size0=new Float32Array(e),this.kind=new Float32Array(e);let r=new re;this.aPos=new te(this.p,3),this.aA=new te(new Float32Array(e),1),this.aS=new te(new Float32Array(e),1),this.aK=new te(this.kind,1),r.setAttribute("position",this.aPos),r.setAttribute("alpha",this.aA),r.setAttribute("size",this.aS),r.setAttribute("kind",this.aK);let a=new Gn({uniforms:{map:{value:Rm()},color:{value:new rt(14734012)},clump:{value:new rt(7227948)},scale:{value:400},maxPx:{value:i}},vertexShader:"attribute float alpha; attribute float size; attribute float kind; varying float vA; varying float vK; uniform float scale; uniform float maxPx; void main(){ vA = alpha; vK = kind; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = min(size * scale / -mv.z, maxPx); gl_Position = projectionMatrix * mv; }",fragmentShader:"uniform sampler2D map; uniform vec3 color; uniform vec3 clump; varying float vA; varying float vK; void main(){ vec4 t = texture2D(map, gl_PointCoord); float a = vK > 0.5 ? step(0.3, t.a) * vA : t.a * vA; vec3 c = vK > 0.5 ? clump : color * (0.92 + 0.12 * (1.0 - gl_PointCoord.y)); gl_FragColor = vec4(c, a); if (gl_FragColor.a < 0.01) discard; }",transparent:!0,depthWrite:!1,fog:!1});this.pts=new qs(r,a),this.pts.frustumCulled=!1,this.pts.renderOrder=3,t.add(this.pts),this.maxPx0=i}setScale(t,e=1){this.pts.material.uniforms.scale.value=t*.55,this.pts.material.uniforms.maxPx.value=this.maxPx0*e}emit(t,e,i,s,r,a,o,l=.35,c=0){let h=this.i;this.i=(this.i+1)%this.n,this.p[h*3]=t,this.p[h*3+1]=e,this.p[h*3+2]=i,this.v[h*3]=s,this.v[h*3+1]=r,this.v[h*3+2]=a,this.life[h]=o,this.max[h]=o,this.size0[h]=l,this.kind[h]=c}fromBike(t,e,i,s=.5){if(t.air||t.crash>0&&t.v<1)return;let r=e?e.throttle:.5,a=e?Math.abs(e.steer||0):0,o=t.onDirt?1:.4,l=1+L.dustDryBoost*s,c=(t.crash>0?40:L.dustAmount*o*l*(5+t.v*1.6+r*16))*i,h=Math.floor(c)+(Oe()<c%1?1:0),u=Math.cos(t.th),d=-Math.sin(t.th),f=(.55+Math.min(1,t.v/20)*.55)*L.dustSize;for(;h-- >0;){let p=(Oe()-.5)*.5;this.emit(t.x-u*.9+d*p,t.y+.35,t.z-d*.9-u*p,-u*t.v*.3+(Oe()-.5)*1.8,.8+Oe()*1.4,-d*t.v*.3+(Oe()-.5)*1.8,1.3+Oe()*1.4,f*(.7+Oe()*.6),0)}if(t.onDirt&&t.crash<=0){let p=Math.min(1,Math.max(r*Math.max(0,1-t.v/14),a*Math.min(1,t.v/10)*r)),M=L.roostRate*p*i,g=Math.floor(M)+(Oe()<M%1?1:0),m=Math.sign(e?-(e.steer||0):0),_=-Math.sin(t.th),y=-Math.cos(t.th);for(;g-- >0;){let v=3+Oe()*4+t.v*.2,S=m*(1+Oe()*2.5);this.emit(t.x-u*.9,t.y+.2,t.z-d*.9,-u*v+_*S+(Oe()-.5),2+Oe()*3.5,-d*v+y*S+(Oe()-.5),.9+Oe()*.5,.05+Oe()*.06,1),Oe()<.5&&this.emit(t.x-u*1.1,t.y+.3,t.z-d*1.1,-u*v*.4+_*S*.5,.8+Oe(),-d*v*.4+y*S*.5,1.2+Oe(),f*1.1,0)}}}puff(t,e,i,s){let r=Math.round(s*L.dustPlume);for(let a=0;a<r;a++){let o=Oe()*6.283,l=1.5+Oe()*3.5;this.emit(t+Math.cos(o)*.4,e+.15,i+Math.sin(o)*.4,Math.cos(o)*l,.3+Oe()*1.4,Math.sin(o)*l,1.4+Oe()*1.4,(.8+Oe()*.8)*L.dustSize,0)}for(let a=0;a<s;a++){let o=Oe()*6.283,l=2+Oe()*3;this.emit(t,e+.2,i,Math.cos(o)*l,2+Oe()*3,Math.sin(o)*l,1,.06+Oe()*.08,1)}}update(t){let e=this.aA.array,i=this.aS.array,s=this.p,r=this.v;for(let a=0;a<this.n;a++){if(this.life[a]<=0){e[a]!==0&&(e[a]=0);continue}this.life[a]-=t;let o=Math.max(0,this.life[a]/this.max[a]);if(this.kind[a]>.5){if(r[a*3+1]-=14*t,r[a*3]*=1-t*.3,r[a*3+2]*=1-t*.3,s[a*3]+=r[a*3]*t,s[a*3+1]+=r[a*3+1]*t,s[a*3+2]+=r[a*3+2]*t,this.ground&&r[a*3+1]<0&&s[a*3+1]<this.ground(s[a*3],s[a*3+2])){this.life[a]=0,e[a]=0;continue}e[a]=Math.min(1,o*4),i[a]=this.size0[a]}else r[a*3]*=1-t*1.5,r[a*3+2]*=1-t*1.5,r[a*3+1]=r[a*3+1]*(1-t*1.2)+.2*t,s[a*3]+=r[a*3]*t,s[a*3+1]+=r[a*3+1]*t,s[a*3+2]+=r[a*3+2]*t,e[a]=.34*o*Math.min(1,(1-o)*7),i[a]=this.size0[a]*(1+(1-o)*4.5)}this.aPos.needsUpdate=!0,this.aA.needsUpdate=!0,this.aS.needsUpdate=!0,this.aK.needsUpdate=!0}};var Se={on:!1,thr:!1,brake:!1,steer:0,pitch:0,steerHeld:!1,scrub:!1,lean:!1,noHand:!1},md=null;function a0(n){md=n}function po(){Se.on||(Se.on=!0,document.body.classList.add("touch"))}var mo=document.createElement("div");mo.id="touchCtl";mo.className="hidden";mo.innerHTML='<div id="tSteer"><div id="tBase"><span class="tLab">STEER &#9664; &#9654;<br><small>AIR: &#9650; NOSE DOWN &middot; &#9660; NOSE UP</small></span></div><div id="tKnob"></div></div><div id="tBrake"><span>BRAKE</span></div><div id="tThr"><span>THROTTLE</span></div><div id="tWheelie" class="tHold"><span>WHEELIE<small>LEAN BACK</small></span></div><div id="tNoHand" class="tHold"><span>NO-HANDER<small>IN THE AIR</small></span></div><button type="button" id="tPause" class="tBtn">PAUSE</button><button type="button" id="tCam" class="tBtn">CAMERA</button><button type="button" id="tPlaza" class="tBtn">PLAZA</button>';document.body.appendChild(mo);var gd=document.createElement("div");gd.id="rotateMsg";gd.innerHTML='<div style="font-size:48px">&#x21bb;</div><div>Turn your phone sideways</div>';document.body.appendChild(gd);var As=n=>document.getElementById(n),Oi=As("tSteer"),o0=As("tBase"),l0=As("tKnob");function Ic(n,t){let e=null;n.addEventListener("pointerdown",s=>{s.preventDefault(),po(),e=s.pointerId,Se[t]=!0,n.classList.add("down");try{n.setPointerCapture(s.pointerId)}catch{}});let i=s=>{s.pointerId===e&&(e=null,Se[t]=!1,n.classList.remove("down"))};return n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("lostpointercapture",i),()=>{e=null,Se[t]=!1,n.classList.remove("down")}}var K1=Ic(As("tThr"),"thr"),$1=Ic(As("tBrake"),"brake"),Z1=Ic(As("tWheelie"),"lean"),J1=Ic(As("tNoHand"),"noHand"),fo=null,Rc=0,Cc=0,s0=n=>{let t=Math.abs(n);return t<=6?0:Math.sign(n)*Math.min(1,(t-6)/64)};function c0(n,t){let e=Math.max(-70,Math.min(70,n)),i=Math.max(-70,Math.min(70,t));l0.style.transform=`translate(${Rc+e}px, ${Cc+i}px)`,o0.style.transform=`translate(${Rc}px, ${Cc}px)`}Oi.addEventListener("pointerdown",n=>{if(n.preventDefault(),po(),fo!==null)return;fo=n.pointerId;let t=Oi.getBoundingClientRect();Rc=n.clientX-t.left,Cc=n.clientY-t.top,Se.steerHeld=!0,Se.steer=0,Se.pitch=0,Oi.classList.add("held"),c0(0,0);try{Oi.setPointerCapture(n.pointerId)}catch{}});Oi.addEventListener("pointermove",n=>{if(n.pointerId!==fo)return;let t=Oi.getBoundingClientRect(),e=n.clientX-t.left-Rc,i=n.clientY-t.top-Cc;Se.steer=-s0(e),Se.pitch=-s0(i),c0(e,i)});function h0(){fo=null,Se.steerHeld=!1,Se.steer=0,Se.pitch=0,Oi.classList.remove("held"),o0.style.transform="",l0.style.transform=""}var xd=n=>{n.pointerId===fo&&h0()};Oi.addEventListener("pointerup",xd);Oi.addEventListener("pointercancel",xd);Oi.addEventListener("lostpointercapture",xd);var _d=(n,t)=>As(n).addEventListener("click",e=>{e.preventDefault(),md&&md(t)});_d("tPause","KeyP");_d("tCam","KeyC");_d("tPlaza","KeyR");var r0=null;function u0(n){let t=Se.on&&n;t!==r0&&(r0=t,mo.classList.toggle("hidden",!t)),t||(Se.thr&&K1(),Se.brake&&$1(),Se.steerHeld&&h0(),Se.lean&&Z1(),Se.noHand&&J1())}try{window.matchMedia("(pointer: coarse)").matches&&po()}catch{}window.addEventListener("touchstart",po,{capture:!0,passive:!0});window.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&po()},{capture:!0,passive:!0});document.addEventListener("contextmenu",n=>{Se.on&&n.preventDefault()});document.addEventListener("gesturestart",n=>{Se.on&&n.preventDefault()});var go=new Set,Yn=new Set,j1=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"]);window.addEventListener("keydown",n=>{j1.has(n.code)&&n.preventDefault(),n.repeat||Yn.add(n.code),go.add(n.code)});window.addEventListener("keyup",n=>go.delete(n.code));window.addEventListener("blur",()=>go.clear());var Bn={A:0,B:1,X:2,Y:3,LB:4,RB:5,LT:6,RT:7,BACK:8,START:9,UP:12,DOWN:13,LEFT:14,RIGHT:15},f0=new Uint8Array(17),hs=new Uint8Array(17),qe={active:!1,lx:0,ly:0,ry:0,rt:0,lt:0,used:!1};function Q1(){qe.active=!1;let n=navigator.getGamepads?navigator.getGamepads():[],t=null;for(let i of n)if(i&&i.connected&&i.mapping==="standard"){t=i;break}if(f0.set(hs),hs.fill(0),!t){qe.lx=qe.ly=qe.ry=qe.rt=qe.lt=0;return}qe.active=!0,qe.lx=t.axes[0]||0,qe.ly=t.axes[1]||0,qe.ry=t.axes[3]||0;let e=i=>t.buttons[i]?t.buttons[i].value:0;qe.rt=e(Bn.RT)<.02?0:e(Bn.RT),qe.lt=e(Bn.LT)<.02?0:e(Bn.LT);for(let i=0;i<17&&i<t.buttons.length;i++)hs[i]=t.buttons[i].pressed?1:0;(qe.rt>.1||Math.abs(qe.lx)>.2||hs.some(i=>i))&&(qe.used=!0)}var fr=n=>hs[n]&&!f0[n],d0=null,Je={poll:Q1,isDown:n=>go.has(n),endFrame(){Yn.clear()},force(n){d0=n},forced:()=>d0,tap(n){Yn.add(n)},raw(n={}){let t=e=>go.has(e);return n.keyThr=t("KeyW")?1:0,n.keyBrake=t("KeyS")?1:0,n.keySteer=(t("KeyA")||t("ArrowLeft")?1:0)-(t("KeyD")||t("ArrowRight")?1:0),n.keyPitch=(t("ArrowUp")||t("KeyE")?1:0)-(t("ArrowDown")||t("KeyQ")||t("ShiftLeft")||t("ShiftRight")||hs[Bn.LB]||Se.lean?1:0),n.noHand=t("KeyH")||!!hs[Bn.B]||Se.noHand,n.scrub=t("Space")||!!hs[Bn.A]||!!hs[Bn.RB]||Se.scrub,n.padThr=qe.rt,n.padBrake=qe.lt,n.padSteer=-qe.lx,n.padPitch=Math.abs(qe.ry)>Math.abs(qe.ly)?-qe.ry:-qe.ly,Se.thr&&(n.keyThr=1),Se.brake&&(n.keyBrake=1),Se.steerHeld&&(n.padSteer=Se.steer,n.padPitch=Se.pitch),n},confirm:()=>Yn.has("Enter")||Yn.has("Space")||fr(Bn.A),camera:()=>Yn.has("KeyC")||fr(Bn.Y),restart:()=>Yn.has("KeyR")||fr(Bn.X),pause:()=>Yn.has("KeyP")||Yn.has("Escape")||fr(Bn.START),mute:()=>Yn.has("KeyN"),engine:()=>Yn.has("KeyV"),quality:()=>Yn.has("KeyG")||fr(Bn.BACK),freeRide:()=>Yn.has("KeyF")||fr(Bn.B),menu:()=>Yn.has("KeyM")||fr(Bn.B)};var Pc=(n,t,e)=>Math.max(t,Math.min(e,n));function x0(){return{thr:0,brk:0,ks:0,kp:0,ps:0,pp:0,pt:0,pb:0}}function p0(n){let t=L.padDeadZone,e=Math.abs(n);return e<=t?0:Math.sign(n)*Math.min(1,(e-t)/(1-t))}function tS(n,t){let e=Math.abs(n);return Math.sign(n)*(e*(1-t)+e*e*e*t)}function m0(n,t,e,i,s){return t>n?Math.min(t,n+e/i):Math.max(t,n-e/s)}function g0(n,t,e,i,s){if(t!==0)return n!==0&&Math.sign(n)!==Math.sign(t)?Pc(n+t*e/s,-1,1):Pc(n+t*e/i,-1,1);let r=e/s;return Math.abs(n)<=r?0:n-Math.sign(n)*r}function _0(n,t,e,i={}){let s=L,r=Math.min(1,e/s.padSmooth);n.thr=m0(n.thr,t.keyThr||0,e,s.keyThrRampUp,s.keyThrRampDown),n.brk=m0(n.brk,t.keyBrake||0,e,s.keyBrakeRamp,.06);let a=(t.padThr||0)*(1-s.padThrExpo)+(t.padThr||0)**2*s.padThrExpo;n.pt+=(a-n.pt)*r,a===0&&n.pt<.003&&(n.pt=0),n.pb+=((t.padBrake||0)-n.pb)*r,!t.padBrake&&n.pb<.003&&(n.pb=0),i.throttle=Math.max(n.thr,n.pt),i.brake=Math.max(n.brk,n.pb),n.ks=g0(n.ks,t.keySteer||0,e,s.keySteerRamp,s.keySteerRelease);let o=tS(p0(Pc(t.padSteer||0,-1,1)),s.padSteerExpo);n.ps+=(o-n.ps)*r,o===0&&Math.abs(n.ps)<.003&&(n.ps=0),i.steer=t.keySteer||n.ks?Math.sign(n.ks)*Math.abs(n.ks)**s.keySteerCurve:n.ps,n.kp=g0(n.kp,t.keyPitch||0,e,s.keyPitchRamp,s.keyPitchRamp*.7);let l=p0(Pc(t.padPitch||0,-1,1));return n.pp+=(l-n.pp)*r,l===0&&Math.abs(n.pp)<.003&&(n.pp=0),i.pitch=t.keyPitch||n.kp?n.kp:n.pp,i.scrub=!!t.scrub,i.noHand=!!t.noHand,i}var pr=(n,t=0,e=1)=>Math.max(t,Math.min(e,n));function M0(n){let t=n==="4T"?"4T":"2T";return{kind:t,idle:L.sndIdleRpm,shift:t==="4T"?L.sndShiftRpm4T:L.sndShiftRpm2T,limiter:t==="4T"?L.sndLimiter4T:L.sndLimiter2T,perRev:t==="4T"?120:60}}function yd(n){let t=M0(n);return{spec:t,gear:0,rpm:t.idle,t:0,lastShift:-9,dip:0,blip:0,landDip:0,limPhase:0,limCut:!1,cut:0,load:0,overrun:0,slip:0,air:!1,airFrom:0,decel:0,lastV:0,limiting:!1,events:[],wasStopped:!0}}function vd(n,t){let e=M0(t);n.rpm=n.rpm/n.spec.shift*e.shift,n.spec=e}var Md=(n,t,e)=>t/L.sndGearTops[e]*n.spec.shift;function Sd(n,t,e){let i=n.spec,s=L.sndGearTops,r=s.length,a=pr(t.thr||0),o=pr(t.brake||0),l=Math.max(0,t.v||0);n.t+=e,n.events.length=0,n.dip=Math.max(0,n.dip-e),n.blip=Math.max(0,n.blip-e),n.landDip=Math.max(0,n.landDip-e);let c,h=.03,u=a,d=0;if(n.slip=0,n.air&&!t.air&&!t.crashed&&(n.events.push({type:"land",k:pr(t.landK??.5)}),n.landDip=.07),n.air=!!t.air,n.air||(n.airFrom=0),n.decel+=((n.lastV-l)/e-n.decel)*(1-Math.exp(-e/.15)),n.lastV=l,t.crashed||l<.3&&a<.05&&!t.air)c=i.idle*(1+.025*Math.sin(n.t*5.3)*Math.sin(n.t*2.1)),h=n.rpm>i.idle*1.5?.35:.15,u=.08,(t.crashed||l<.3)&&(n.gear=0),n.wasStopped=!0;else if(t.clutchIn)c=i.idle+(i.limiter*.82-i.idle)*a,h=c>n.rpm?.07:.22,n.gear=0,n.wasStopped=!0;else if(t.air){n.airFrom||(n.airFrom=n.rpm);let f=Math.min(i.limiter,n.airFrom*(1+L.sndAirRevGain*a));a>.1?c=n.rpm<f?Math.min(f,n.rpm+L.sndAirRevRate*a*e):Math.max(f,n.rpm-L.sndAirRevFall*e):c=Math.max(i.idle*1.4,n.rpm-L.sndAirRevFall*e),h=1e-4,u=a>.1?.55+.45*a:.05}else{if(n.t-n.lastShift>=L.sndShiftGap&&n.dip<=0&&n.blip<=0){let M=Md(n,l,n.gear),g=i.shift*(L.sndPartShift+(1-L.sndPartShift)*pr(a/.8)),m=i.shift*(o>.2||n.decel>L.sndSlowing?L.sndDownRpmBrake:L.sndDownRpm);a>.2&&n.gear<r-1&&M>=g?(n.events.push({type:"up",from:n.gear+1,to:n.gear+2,rpm:n.rpm}),n.gear++,n.lastShift=n.t,n.dip=L.sndDipTime):n.gear>0&&M<m&&Md(n,l,n.gear-1)<i.shift*.95&&(n.events.push({type:"down",from:n.gear+1,to:n.gear,rpm:n.rpm}),n.gear--,n.lastShift=n.t,n.blip=L.sndBlipTime)}let p=Md(n,l,n.gear);if(c=p,n.gear===0){let M=a>.05?i.idle+(L.sndClutchRpm-i.idle)*Math.min(1,a*1.3):i.idle*1.05;p<M&&(n.slip=pr((M-p)/M)*(a>.05?1:0),c=M),n.wasStopped&&a>.5&&n.events.push({type:"launch"})}n.wasStopped=!1,c=Math.max(c,i.idle),h=n.slip>0?.06:.025,n.dip>0?(d=L.sndDipDepth,u=a*(1-L.sndDipDepth),h=L.sndDipTime*.35):n.blip>0&&(1-n.blip/L.sndBlipTime<.4?(c=p*(1+L.sndBlipSize),h=.02,u=Math.max(a,.85)):h=.04),n.landDip>0&&(d=Math.max(d,.45),h=.035)}if(n.limiting=!1,c>=i.limiter*.995&&a>.3&&!t.crashed){n.limiting=!0;let f=n.limPhase%1;n.limPhase+=L.sndLimiterRate*e,n.limCut=n.limPhase%1<.5,n.limCut&&f>=.5&&n.events.push({type:"limiter"}),c=n.limCut?i.limiter*(1-L.sndLimiterDrop):i.limiter,h=.01,n.limCut&&(d=1,u=0)}return c=Math.min(c,i.limiter),n.rpm+=(c-n.rpm)*(1-Math.exp(-e/h)),n.rpm=pr(n.rpm,i.idle*.9,i.limiter),n.overrun=a<.15&&!t.crashed?pr((n.rpm-.35*i.shift)/(.65*i.shift))*(1-a/.15)*(1+.5*o):0,n.cut+=(d-n.cut)*(1-Math.exp(-e/.006)),n.load+=(u-n.load)*(1-Math.exp(-e/.03)),n}var Cn=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),y0={"2T":{name:"TWO-STROKE",drive:2.6,f1:[1350,2.5,.45],f2:[2900,5,.55],dry:.95,lp:[1300,5200,2600],rasp:[2900,1.2,.7],lump:.75,level:.9},"4T":{name:"FOUR-STROKE 450",drive:3.2,f1:[430,2,.9],f2:[1150,3,.32],dry:.85,lp:[700,2600,1500],rasp:[1500,1,.28],lump:.35,level:1}};function eS(n,t){let s=new Float32Array(1024);for(let l=0;l<1024;l++){let c=l/1024;t==="2T"?s[l]=Math.exp(-c/.09)*Math.sin(2*Math.PI*c/.11)+(c>.45?-.45*Math.exp(-(c-.45)/.07)*Math.sin(2*Math.PI*(c-.45)/.09):0):s[l]=1.2*Math.exp(-c/.05)*Math.sin(2*Math.PI*c/.075)+(c>.5?.3*Math.exp(-(c-.5)/.05)*Math.sin(2*Math.PI*(c-.5)/.08):0)}let r=0;for(let l=0;l<1024;l++)r+=s[l]/1024;for(let l=0;l<1024;l++)s[l]-=r;let a=new Float32Array(97),o=new Float32Array(97);for(let l=1;l<=96;l++){let c=0,h=0;for(let u=0;u<1024;u++){let d=2*Math.PI*l*u/1024;c+=s[u]*Math.cos(d),h+=s[u]*Math.sin(d)}a[l]=c*2/1024,o[l]=h*2/1024}return n.createPeriodicWave(a,o)}function nS(n,t=7){let e=t>>>0,i=()=>(e=e*1664525+1013904223>>>0)/4294967296,s=n.sampleRate,r=n.createBuffer(1,s*2,s),a=r.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=i()*2-1;let o=[];for(let u=0;u<6;u++){let d=u>=4,f=Math.round(s*(d?.09:.03+.02*i())),p=n.createBuffer(1,f,s),M=p.getChannelData(0),g=(d?260:700+1500*i())/s,m=d?.995:.985,_=2*m*Math.cos(2*Math.PI*g),y=0,v=0;for(let S=0;S<f;S++){let E=Math.exp(-S/(s*(d?.018:.006))),x=(i()*2-1)*E,w=x+_*y-m*m*v;v=y,y=w,M[S]=w*(1-m)*(d?2.4:3)}o.push(p)}let l=Math.round(s*.12),c=n.createBuffer(1,l,s),h=c.getChannelData(0);for(let u=0;u<l;u++){let d=u/s;h[u]=Math.sin(2*Math.PI*(75-120*d)*d)*Math.exp(-d/.025)*.8+(i()*2-1)*Math.exp(-d/.004)*.35}return{noise:r,pops:o,knock:c,rnd:i}}function Lc(n,t,e,i="2T",s=!1){let r={ctx:n,bank:t,kind:i,lite:s,nodes:[]},a=y0[i]||y0["2T"],o=u=>{let d=n.createGain();return d.gain.value=u,d},l=(u,d,f)=>{let p=n.createBiquadFilter();return p.type=u,p.frequency.value=d,p.Q.value=f,p};r.osc=n.createOscillator(),r.osc.setPeriodicWave(eS(n,i)),r.osc.frequency.value=30,r.lump=o(1),r.lfo=n.createOscillator(),r.lfo.type="square",r.lfoG=o(0),r.lfo.connect(r.lfoG),r.lfoG.connect(r.lump.gain),r.shaper=n.createWaveShaper();let c=new Float32Array(1024);for(let u=0;u<1024;u++){let d=u/512-1;c[u]=Math.tanh(d*a.drive)/Math.tanh(a.drive)}r.shaper.curve=c,r.pre=o(.7),r.osc.connect(r.pre),r.pre.connect(r.lump),r.lump.connect(r.shaper),r.noise=n.createBufferSource(),r.noise.buffer=t.noise,r.noise.loop=!0,r.raspBp=l("bandpass",a.rasp[0],a.rasp[1]),r.raspG=o(0),r.gate=n.createOscillator(),r.gate.type="sawtooth",r.gateG=o(0),r.gateSh=n.createWaveShaper();let h=new Float32Array(256);for(let u=0;u<256;u++){let d=u/128-1;h[u]=d>.35?((d-.35)/.65)**2:0}return r.gateSh.curve=h,r.gate.connect(r.gateSh),r.gateSh.connect(r.gateG),r.gateG.connect(r.raspG.gain),r.noise.connect(r.raspBp),r.raspBp.connect(r.raspG),r.raspG.connect(r.shaper),r.lp=l("lowpass",2e3,.9),r.shaper.connect(r.lp),r.sum=o(1),r.dry=o(a.dry),r.lp.connect(r.dry),r.dry.connect(r.sum),r.f1=l("bandpass",a.f1[0],a.f1[1]),r.f1g=o(a.f1[2]),r.lp.connect(r.f1),r.f1.connect(r.f1g),r.f1g.connect(r.sum),s||(r.f2=l("bandpass",a.f2[0],a.f2[1]),r.f2g=o(a.f2[2]),r.shaper.connect(r.f2),r.f2.connect(r.f2g),r.f2g.connect(r.sum)),r.amp=o(0),r.fx=o(1),r.sum.connect(r.amp),r.amp.connect(r.fx),r.air=l("lowpass",18e3,.7),r.out=o(1),r.pan=n.createStereoPanner?n.createStereoPanner():null,r.fx.connect(r.air),r.air.connect(r.out),r.pan?(r.out.connect(r.pan),r.pan.connect(e)):r.out.connect(e),r.osc.start(),r.lfo.start(),r.noise.start(),r.gate.start(),r.char=a,r.popAcc=0,r}function v0(n,t,e,i){let s=n.char,r=.012,a=Math.max(8,t.hz);n.osc.frequency.setTargetAtTime(a,e,r),n.gate.frequency.setTargetAtTime(a,e,r),n.lfo.frequency.setTargetAtTime(a*.5,e,r);let o=Cn(t.load),l=Cn(t.rf),c=Cn(t.slip||0);n.lfoG.gain.setTargetAtTime(s.lump*(1-o)*Cn(1-l*1.6)*.5,e,.05),n.lp.frequency.setTargetAtTime(Math.min(16e3,s.lp[0]+s.lp[1]*o+s.lp[2]*l+2200*c),e,.02),n.raspG.gain.setTargetAtTime(0,e,.02),n.gateG.gain.setTargetAtTime(s.rasp[2]*(.25+.75*o)*(.4+.6*l)+.5*c,e,.02);let h=t.level*s.level*(.3+.7*Math.pow(o,.7))*(.65+.35*l)*(1-Cn(t.cut));n.amp.gain.setTargetAtTime(h,e,t.cut>.5?.004:.012),n.pan&&n.pan.pan.setTargetAtTime(Cn(t.pan||0,-1,1),e,.03),n.out.gain.setTargetAtTime(t.out??1,e,.03),n.air.frequency.setTargetAtTime(t.airLp||18e3,e,.05);let u=L.sndOverrun*Cn(t.overrun||0)*22;for(n.popAcc+=u*i;n.popAcc>0&&n.bank.rnd()<n.popAcc;)n.popAcc-=1,Ed(n,e+n.bank.rnd()*i,t.level*(t.out??1),n.bank.rnd()<.12);n.popAcc>1&&(n.popAcc=0)}function wd(n,t,e,i,s=1){let r=n.ctx.createBufferSource();r.buffer=t,r.playbackRate.value=s;let a=n.ctx.createGain();a.gain.value=i,r.connect(a),a.connect(n.air),r.start(Math.max(e,n.ctx.currentTime)),r.onended=()=>{try{a.disconnect()}catch{}}}function Ed(n,t,e,i=!1){let s=n.bank.pops,r=i?s[4+(n.bank.rnd()*2|0)]:s[n.bank.rnd()*4|0];wd(n,r,t,e*(i?.9:.55)*(.6+.4*n.bank.rnd()),.85+.3*n.bank.rnd())}function S0(n,t,e){wd(n,n.bank.knock,t,e*L.sndKnock*.6,1)}function E0(n,t,e,i,s=1){t&&wd(n,t,e,i,s)}function w0(n,t,e=0){let i=n.spec;return{hz:n.rpm/i.perRev*(1+e),rf:(n.rpm-i.idle)/(i.limiter-i.idle),load:n.load,cut:n.cut,overrun:n.overrun,slip:n.slip,level:t}}function b0(n,t,e,i,s){for(let r of t.events)r.type==="up"?(S0(n,e,i),s&&s.shift&&E0(n,s.shift,e,i*L.sndSampleLevel,t.rpm/s.shiftRpm)):r.type==="down"?(S0(n,e,i*.7),Ed(n,e+.05,i*.8,!1)):r.type==="limiter"&&n.bank.rnd()<.35?Ed(n,e,i*.5,!1):r.type==="launch"&&s&&s.burst&&E0(n,s.burst,e,i*L.sndSampleLevel,.9)}function iS(n,t,e){let i={ctx:n,bank:t},s=y=>{let v=n.createGain();return v.gain.value=y,v},r=(y,v,S)=>{let E=n.createBiquadFilter();return E.type=y,E.frequency.value=v,E.Q.value=S,E},a=(y=1)=>{let v=n.createBufferSource();return v.buffer=t.noise,v.loop=!0,v.playbackRate.value=y,v.start(),v};i.out=s(1),i.out.connect(e),i.windG=s(0);let o=r("lowpass",520,.6),l=r("bandpass",1300,.7),c=a(.93);c.connect(o),o.connect(i.windG),c.connect(l),l.connect(i.windG),i.windG.connect(i.out),i.windBp=l,i.dirtG=s(0);let h=r("bandpass",2600,.8),u=r("highpass",900,.7);a(1.07).connect(h),h.connect(u),u.connect(i.dirtG),i.dirtG.connect(i.out),i.crowdG=s(0);let f=r("bandpass",650,.7),p=r("lowpass",1800,.7);a(.61).connect(f),f.connect(p),p.connect(i.crowdG),i.crowdG.connect(i.out),i.whoopG=s(0);let g=r("lowpass",260,1.2),m=r("bandpass",1100,1.5),_=a(.77);return _.connect(g),g.connect(i.whoopG),_.connect(m),m.connect(i.whoopG),i.whoopG.connect(i.out),i}function T0(n,t,e){let i=Cn(t.v/L.topSpeed,0,1.3);n.windG.gain.setTargetAtTime(L.sndWind*i*i*(t.wind||1),e,.1),n.windBp.frequency.setTargetAtTime(900+900*i,e,.2),n.dirtG.gain.setTargetAtTime(t.ground?L.sndDirt*Math.pow(i,1.5):0,e,t.ground?.05:.12),n.crowdG.gain.setTargetAtTime(L.sndCrowd*Cn(t.crowd||0),e,.4),n.whoopG.gain.setTargetAtTime(L.sndWhoops*Cn(t.susp||0),e,.02)}function sS(n,t,e){let i=n.ctx,s=i.createOscillator(),r=i.createGain(),a=i.createBufferSource(),o=i.createGain(),l=i.createBiquadFilter(),c=L.sndThump*(.35+.65*Cn(e));s.type="sine",s.frequency.setValueAtTime(95,t),s.frequency.exponentialRampToValueAtTime(38,t+.22),r.gain.setValueAtTime(1e-4,t),r.gain.exponentialRampToValueAtTime(c,t+.006),r.gain.exponentialRampToValueAtTime(5e-4,t+.3),s.connect(r),r.connect(n.out),s.start(t),s.stop(t+.32),a.buffer=n.bank.noise,l.type="lowpass",l.frequency.value=700+1200*Cn(e),o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(c*.5,t+.004),o.gain.exponentialRampToValueAtTime(5e-4,t+.16),a.connect(l),l.connect(o),o.connect(n.out),a.start(t,n.bank.rnd()),a.stop(t+.18)}var Nc=class{constructor(t,e,i="2T",s=null){this.ctx=t,this.kind=i,this.samples=s,this.bank=nS(t),this.bus=t.createGain(),this.bus.connect(e),this.voice=Lc(t,this.bank,this.bus,i,!1),this.pool=[];for(let r=0;r<L.sndOthersMax;r++)this.pool.push({v:Lc(t,this.bank,this.bus,i,!0),owner:null,idle:0});this.amb=iS(t,this.bank,this.bus),this.gb=yd(i),this.others=new Map,this.lastL=null,this.lastVyG=0,this.chatter=0,this.wasAir=!1,this.cost=0}setKind(t){if(t===this.kind)return;this.kind=t,vd(this.gb,t);for(let s of this.others.values())vd(s.gb,t);let e=[this.voice,...this.pool.map(s=>s.v)];this.voice=Lc(this.ctx,this.bank,this.bus,t,!1);for(let s of this.pool)s.v=Lc(this.ctx,this.bank,this.bus,t,!0),s.owner=null;let i=this.ctx.currentTime;for(let s of e)s.amp.gain.setTargetAtTime(0,i,.02),setTimeout(()=>rS(s),300)}step(t,e,i){let s=typeof performance<"u"?performance.now():0,r=t.player,a=t.listener,o=t.run!==!1,l=this.gb;Sd(l,r,i);let c=o?L.sndEngineLevel*(a.riderCam?L.sndRiderCamEngine:1):0,h=w0(l,c,L.sndDetune[0]||0);h.out=1,h.pan=0,v0(this.voice,h,e,i),o&&b0(this.voice,l,e,c,this.samples),o&&this.wasAir&&!r.air&&!r.crashed&&sS(this.amb,e,r.landK??.5),this.wasAir=!!r.air;let u=Math.abs((r.vyG||0)-this.lastVyG)/Math.max(i,.001);this.lastVyG=r.vyG||0;let d=r.air?0:Cn(u/25+Math.abs(r.comp||0)*3);this.chatter+=(d-this.chatter)*(1-Math.exp(-i/.06)),T0(this.amb,{v:o?r.v:0,ground:!r.air&&!r.crashed,susp:o?this.chatter:0,crowd:t.crowd||0,wind:a.riderCam?L.sndRiderCamWind:1},e);let f=this.lastL?{x:(a.x-this.lastL.x)/i,z:(a.z-this.lastL.z)/i}:{x:0,z:0};this.lastL={x:a.x,z:a.z};let p=[];for(let m of t.others||[]){let _=this.others.get(m.id);_||(_={gb:yd(this.kind),d:null,dop:1},this.others.set(m.id,_)),Sd(_.gb,m,i);let y=m.x-a.x,v=(m.y||0)-(a.y||0),S=m.z-a.z,E=Math.hypot(y,v,S),x=_.d===null?0:(_.d-E)/i;_.d=E,_.dop+=(1+L.sndDoppler*Cn(x,-60,60)/343-_.dop)*(1-Math.exp(-i/.08)),_.pan=Cn((y*(a.rx||0)+S*(a.rz||0))/Math.max(E,1)*.85,-.85,.85),_.dist=E,_.o=m,E<L.sndOthersRange&&p.push([E,m.id,_])}p.sort((m,_)=>m[0]-_[0]);let M=p.slice(0,this.pool.length),g=new Set(M.map(m=>m[1]));for(let m of this.pool)m.owner!==null&&!g.has(m.owner)?(m.idle+=i,m.idle>.15&&(m.owner=null,m.idle=0)):m.idle=0;for(let m of M)if(!this.pool.some(_=>_.owner===m[1])){let _=this.pool.find(y=>y.owner===null);_&&(_.owner=m[1])}for(let m of this.pool){let _=m.owner!==null?this.others.get(m.owner):null;if(!_||!g.has(m.owner)||!o){m.v.amp.gain.setTargetAtTime(0,e,.04);continue}let y=_.dist,v=Cn((L.sndOthersRange-y)/30),S=L.sndOthersLevel*Math.min(1,6/(y+1))*v,E=w0(_.gb,L.sndEngineLevel,L.sndDetune[_.o.id]||0);E.hz*=_.dop,E.out=S,E.pan=_.pan,E.airLp=Math.max(1500,18e3*Math.exp(-y/35)),v0(m.v,E,e,i),y<25&&b0(m.v,_.gb,e,L.sndEngineLevel*S,null)}s&&(this.cost=performance.now()-s)}silence(t){for(let e of[this.voice,...this.pool.map(i=>i.v)])e.amp.gain.setTargetAtTime(0,t,.05);T0(this.amb,{v:0,ground:!1,susp:0,crowd:0},t)}};function rS(n){for(let t of[n.osc,n.lfo,n.noise,n.gate])try{t.stop()}catch{}try{n.pan?n.pan.disconnect():n.out.disconnect()}catch{}}var A0=1,R0=0,nn={quiet:/[?&]quiet=1/.test(location.search),muted:!1,ctx:null,mix:null,kind:L.sndEngine,costSum:0,costN:0,startT:0,start(){if(this.quiet)return;if(this.ctx){this.ctx.state==="suspended"&&!document.hidden&&this.ctx.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let t=this.ctx=new n;this.master=t.createGain(),this.master.gain.value=this.muted?0:.6;let e=t.createDynamicsCompressor();e.threshold.value=-6,e.knee.value=4,e.ratio.value=12,e.attack.value=.003,e.release.value=.15,this.master.connect(e),e.connect(t.destination),this.mix=new Nc(t,this.master,this.kind,null),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})},armUnlock(){if(this.quiet)return;let n=()=>{this.start();for(let t of["pointerdown","touchend","keydown"])window.removeEventListener(t,n,!0)};for(let t of["pointerdown","touchend","keydown"])window.addEventListener(t,n,!0)},setMuted(n){this.muted=n,this.master&&this.master.gain.setTargetAtTime(n?0:.6,this.ctx.currentTime,.03)},setKind(n){this.kind=n==="4T"?"4T":"2T",this.mix&&this.mix.setKind(this.kind)},update(n){if(!this.mix||this.ctx.state!=="running")return;let t=this.ctx.currentTime,e=Math.min(.1,Math.max(.001,n.dt));if(!n.run||!n.player){this.mix.silence(t);return}let i=n.state==="countdown",s=n.T,r=(p,M,g)=>{let m=p.b,_=p.c||{};return{id:g,v:m.v,thr:M,brake:_.brake||0,air:m.air,crashed:m.crash>0,clutchIn:i,landK:m.land==="CRASH"?1:Math.max(m.land==="ROUGH"?.7:.25,Math.min(1,(m.landVn||0)/L.crashImpact)),x:m.x,y:m.y,z:m.z,vyG:m.vyG||0,comp:m.comp||0}},a=n.camera.matrixWorld.elements,o=Math.hypot(a[0],a[2])||1;A0=a[0]/o,R0=a[2]/o;let l=r(n.player,i?n.thr:n.player.c?n.player.c.throttle:n.thr,0),c=n.others.map(p=>r(p,i?Math.max(0,Math.sin(n.time*2.3+p.k*1.7))*.8:p.c?p.c.throttle:0,p.k)),h=(n.player.b.prog%s.total+s.total)%s.total,u=Math.min(Math.abs(h-s.total),h,Math.abs(h-(s.total-25))),d=n.crowd!==void 0?n.crowd:i?1:Math.max(0,1-u/70)*.8,f=n.camera.position;this.mix.step({run:!0,player:l,others:c,listener:{x:f.x,y:f.y,z:f.z,rx:A0,rz:R0,riderCam:n.riderCam},crowd:d},t,e),this.costSum+=this.mix.cost,this.costN++}};var xo=[{name:"LOW",dpr:1,trees:220,dust:600,crowd:120,tufts:250,bushes:60,dirtTex:256,wear:[32,1024],shadows:!1,clouds:!1,maxPuff:90},{name:"MEDIUM",dpr:1.5,trees:650,dust:1600,crowd:340,tufts:900,bushes:160,dirtTex:512,wear:[64,2048],shadows:!1,clouds:!0,maxPuff:180},{name:"HIGH",dpr:2,trees:1100,dust:2600,crowd:520,tufts:1600,bushes:260,dirtTex:512,wear:[64,2048],shadows:!0,clouds:!0,maxPuff:260}],bd="mxmayhem.settings.v1",C0="mxproto.settings.v1";function aS(){try{let n=localStorage.getItem(C0);n!==null&&(localStorage.setItem(bd,n),localStorage.removeItem(C0))}catch{}}function I0(n){aS();try{let t=JSON.parse(localStorage.getItem(bd)||"{}");return{q:typeof t.q=="number"?t.q:n?0:1,muted:!!t.muted,cam:t.cam|0,engine:t.engine==="4T"||t.engine==="2T"?t.engine:null}}catch{return{q:n?0:1,muted:!1,cam:0,engine:null}}}function mr(n){try{localStorage.setItem(bd,JSON.stringify(n))}catch{}}var In=n=>n*Math.PI/180,Kn=(n,t,e)=>Math.max(t,Math.min(e,n)),gr=(n,t,e)=>{let i=Kn((e-n)/(t-n),0,1);return i*i*(3-2*i)};function P0(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var zn={x0:-340,x1:340,z0:-290,z1:290,r:45},Pn=30,oS={x0:-380,z0:-330,nx:761,nz:661,G:1},lS=7,cS=[{x:-175,z:-165,h:7.5,r:55},{x:180,z:-175,h:6,r:60},{x:-215,z:150,h:5.5,r:55},{x:-40,z:-120,h:3.5,r:40},{x:60,z:125,h:4,r:40},{x:-110,z:60,h:3,r:35},{x:265,z:205,h:5,r:40}],ci={x:15,z:-235,r:48,depth:2.4},Bi=[[150,310],[152,270],[148,235],[128,212],[90,202],[45,198],[5,206],[-25,222]];function hS(n,t){let e=1e9;for(let i=0;i<Bi.length-1;i++){let[s,r]=Bi[i],[a,o]=Bi[i+1],l=a-s,c=o-r,h=Kn(((n-s)*l+(t-r)*c)/(l*l+c*c),0,1);e=Math.min(e,Math.hypot(n-s-l*h,t-r-c*h))}return e}function Dc(n,t){let e=2.2*Math.sin(n*.011+.6)*Math.cos(t*.013-.4)+1.1*Math.sin(n*.027+t*.019+1.1)+.5*Math.sin(t*.05-n*.012);for(let r of cS)e+=r.h*Math.exp(-((n-r.x)**2+(t-r.z)**2)/(r.r*r.r));e-=10*gr(150,215,n)*(1-gr(70,125,Math.abs(t)));let i=Math.hypot(n-ci.x,t-ci.z);e-=ci.depth*(1-gr(ci.r-14,ci.r+8,i));let s=hS(n,t);return e-=2.2*(1-gr(2.5,9,s)),e}var uS=[{id:1,name:"BEGINNER LINE",diff:"EASY",col:"#2fa84f",heading:240,hw:4,jw:6,blend:14,base:"nat",smooth:40,layout:[{t:"S",len:120,feats:[{k:"roller",at:14,n:3,H:.55,L:7,v:11},{k:"table",at:58,H:1.1,face:22,top:6,land:12,name:"small table",v:12},{k:"roller",at:96,n:2,H:.5,L:7,v:11}]},{t:"A",r:22,a:-180,bank:1.4},{t:"S",len:85,feats:[{k:"roller",at:25,n:3,H:.5,L:7,v:11}]}]},{id:2,name:"RHYTHM LANE",diff:"HARD",col:"#1d1d1f",heading:120,hw:6,jw:7,blend:14,base:"nat",smooth:60,layout:[{t:"S",len:240,feats:[{k:"double",at:40,name:"triple",H1:1.6,face:30,b1:3,gap:9,Hm:1.2,Lm:5,H2:1.6,up2:3,dn2:9,v:15.5},{k:"double",at:105,name:"double",H1:1.3,face:30,b1:2.5,gap:4,H2:1.3,up2:2.5,dn2:7,v:12.5},{k:"table",at:150,H:.9,face:24,top:3,land:5,name:"rhythm 1",v:11},{k:"table",at:164,H:.9,face:24,top:3,land:5,name:"rhythm 2",v:11},{k:"table",at:178,H:.9,face:24,top:3,land:5,name:"rhythm 3",v:11},{k:"table",at:192,H:.9,face:24,top:3,land:5,name:"rhythm 4",v:11}]}]},{id:3,name:"WHOOPS AND BERMS",diff:"MEDIUM",col:"#2a6fd6",heading:60,hw:5,jw:6,blend:14,base:"nat",smooth:40,layout:[{t:"S",len:95,feats:[{k:"whoops",at:28,n:12,gap:3.6,H:.45,name:"whoops",v:14}]},{t:"A",r:18,a:70,bank:1.6},{t:"A",r:18,a:-140,bank:1.6},{t:"S",len:30,feats:[]},{t:"A",r:16,a:120,bank:1.7},{t:"S",len:28,feats:[]},{t:"A",r:16,a:-150,bank:1.7},{t:"S",len:30,feats:[]}]},{id:4,name:"BIG TABLES",diff:"HARD",col:"#1d1d1f",heading:180,hw:5,jw:8.6,blend:14,base:"nat",smooth:60,layout:[{t:"S",len:270,feats:[{k:"table",at:50,H:2.5,face:27,top:13,land:18,name:"big table",v:17},{k:"step",at:130,H:2.2,face:30,plateau:32,down:16,name:"step-up",v:16.6},{k:"table",at:225,H:1.8,face:25,top:10,land:15,name:"medium table",v:15.8}]}]},{id:5,name:"BIG AIR",diff:"EXPERT",col:"#c8202a",heading:0,hw:9,jw:10,blend:40,base:"flat",layout:[{t:"S",len:270,feats:[{k:"kicker",at:95,H:4.2,face:31,deck:32,deckH:3.2,land:27,drop:11,name:"big kicker",v:20.4},{k:"table",at:215,H:2.6,face:30,top:6,land:14,name:"small kicker",v:12.5}]}]},{id:6,name:"CROSS-COUNTRY",diff:"MEDIUM",col:"#2a6fd6",heading:300,hw:2.4,jw:4,blend:10,base:"nat",smooth:8,layout:[{t:"S",len:35,feats:[]},{t:"A",r:40,a:30,bank:0},{t:"S",len:45,feats:[{k:"table",at:20,H:.8,face:26,top:.6,land:7,name:"log hop",v:12}]},{t:"A",r:35,a:-40,bank:0},{t:"S",len:40,feats:[]},{t:"A",r:30,a:70,bank:.6},{t:"S",len:60,feats:[{k:"table",at:28,H:1,face:26,top:.6,land:8,name:"rock lip",v:12.5}]},{t:"A",r:35,a:-100,bank:.6},{t:"S",len:10,feats:[]},{t:"A",r:35,a:-80,bank:0},{t:"S",len:80,feats:[{k:"table",at:12,H:.9,face:26,top:.6,land:8,name:"root jump",v:12}]}]}],Td=n=>n<.3?n*n/.6:.15+(n-.3)*(.85/.7);function dS(n){return n.k==="table"?n.H/Math.tan(In(n.face))+n.top+n.land:n.k==="step"?n.H/Math.tan(In(n.face))+n.plateau+n.down:n.k==="whoops"?n.n*n.gap:n.k==="roller"?n.n*n.L:n.k==="double"?n.H1/Math.tan(In(n.face))+n.b1+n.gap+n.up2+n.dn2:n.k==="kicker"?n.H/Math.tan(In(n.face))+1.5+n.deck+n.deckH/Math.tan(In(n.land)):0}function fS(n){return n.s0+(n.k==="double"?n.H1:n.H)/Math.tan(In(n.face))}function pS(n,t){if(t<0)return 0;if(n.k==="table"){let e=n.H/Math.tan(In(n.face));if(t<e)return n.H*Td(t/e);if(t<e+n.top)return n.H;let i=t-e-n.top;if(i<n.land){let s=i/n.land;return n.H*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="step"){let e=n.H/Math.tan(In(n.face));if(t<e){let s=t/e;return n.H*(s<.25?s*s/.5:.125+(s-.25)*(.875/.75))}if(t<e+n.plateau)return n.H;let i=t-e-n.plateau;if(i<n.down){let s=i/n.down;return n.H*(1-s*s*(3-2*s))}return 0}if(n.k==="whoops")return t>n.n*n.gap?0:n.H*.5*(1-Math.cos(t/n.gap*Math.PI*2));if(n.k==="roller")return t>n.n*n.L?0:n.H*.5*(1-Math.cos(t/n.L*Math.PI*2));if(n.k==="double"){let e=n.H1/Math.tan(In(n.face));if(t<e)return n.H1*Td(t/e);let i=t-e;if(i<n.b1){let s=i/n.b1;return n.H1*(1-s*s*(3-2*s))}if(i-=n.b1,i<n.gap){if(n.Hm){let s=(n.gap-n.Lm)/2;if(i>s&&i<s+n.Lm)return n.Hm*.5*(1-Math.cos((i-s)/n.Lm*Math.PI*2))}return 0}if(i-=n.gap,i<n.up2){let s=i/n.up2;return n.H2*s*s*(3-2*s)}if(i-=n.up2,i<n.dn2){let s=i/n.dn2;return n.H2*(1-s*s*(3-2*s)*.35-s*.65)}return 0}if(n.k==="kicker"){let e=n.H/Math.tan(In(n.face));if(t<e)return n.H*Td(t/e);let i=t-e;if(i<1.5){let a=i/1.5;return n.H+(n.deckH-n.H)*a*a*(3-2*a)}if(i-=1.5,i<n.deck)return n.deckH;i-=n.deck;let s=Math.tan(In(n.land)),r=n.deckH/s;return i<r?Math.max(0,i<2?n.deckH-s*i*i/4:n.deckH-s*(i-2/2)):0}return 0}function mS(n,t,e,i){if(n.t==="S")return{x:t+Math.cos(i)*n.len,z:e-Math.sin(i)*n.len,th:i};let s=In(n.a),r=Math.sign(s),a=n.r,o=t+Math.cos(i+r*Math.PI/2)*a,l=e-Math.sin(i+r*Math.PI/2)*a,c=i+s;return{x:o+Math.cos(c-r*Math.PI/2)*a,z:l-Math.sin(c-r*Math.PI/2)*a,th:c}}function gS(n,t){let i=In(n.heading),s={...n,xs:[],zs:[],ths:[],ks:[],bank:[],feats:[],segs:[]},r=Math.cos(i)*Pn,a=-Math.sin(i)*Pn,o=i,l=0;for(let d of n.layout){let f=d.t==="S"?d.len:Math.abs(In(d.a))*d.r;if(s.segs.push({...d,s0:l,s1:l+f,x:r,z:a,th:o}),d.t==="S")for(let M of d.feats||[])s.feats.push({...M,s0:l+M.at,s1:l+M.at+dS(M)});let p=mS(d,r,a,o);r=p.x,a=p.z,o=p.th,l+=f}s.total=l;let c=Math.round(l/.5)+1;s.N=c,s.ds=l/(c-1);let h=0;for(let d=0;d<c;d++){let f=d*s.ds;for(;h<s.segs.length-1&&f>=s.segs[h].s1;)h++;let p=s.segs[h],M=f-p.s0,g,m,_,y=0;if(p.t==="S")g=p.x+Math.cos(p.th)*M,m=p.z-Math.sin(p.th)*M,_=p.th;else{let S=Math.sign(p.a);y=S/p.r;let E=p.x+Math.cos(p.th+S*Math.PI/2)*p.r,x=p.z-Math.sin(p.th+S*Math.PI/2)*p.r;_=p.th+y*M,g=E+Math.cos(_-S*Math.PI/2)*p.r,m=x-Math.sin(_-S*Math.PI/2)*p.r}s.xs.push(g),s.zs.push(m),s.ths.push(_),s.ks.push(y);let v=0;if(p.t==="A"&&p.bank){let S=M/(p.s1-p.s0);v=p.bank*Math.min(1,S/.35,(1-S)/.35)}s.bank.push(v*Math.sign(p.a||1))}let u=new Float64Array(c);if(n.base==="flat")u.fill(t);else{let d=s.xs.map((p,M)=>Dc(p,s.zs[M])),f=Math.max(1,Math.round(n.smooth/2/s.ds));for(let p=0;p<3;p++){let M=new Array(c);for(let g=0;g<c;g++){let m=0,_=0;for(let y=Math.max(0,g-f);y<=Math.min(c-1,g+f);y++)m+=d[y],_++;M[g]=m/_}d=M}for(let p=0;p<c;p++){let M=gr(0,40,p*s.ds);u[p]=t*(1-M)+d[p]*M}}for(let d of s.feats)if(d.k==="kicker"){let f=Math.tan(In(d.land)),p=6,M=0;for(let g=0;g<c;g++){let m=g*s.ds-d.s1;if(m>0){let _=f*Kn((d.drop/f+p/2-m)/p,0,1);M=Math.min(d.drop,M+_*s.ds)}u[g]-=M}d.dropEnd=d.s1+d.drop/f+p/2}s.base=u;for(let d of s.feats)d.lip=fS(d),d.trail=s.id;return s}function xS(n,t,e){let i=t.k==="whoops"||t.k==="roller"?n.hw+1:n.jw;return Kn((i+2.1-Math.abs(e))/2.1,0,1)}function _S(n,t,e){let i=t*n.ds,s=n.base[t];for(let a of n.feats)i>=a.s0-1&&i<=a.s1+1&&(s+=pS(a,i-a.s0)*xS(n,a,e));let r=n.bank[t];if(r!==0){let a=-Math.sign(r)*e;s+=Math.abs(r)*Math.max(0,Math.min(1.3,(a+n.hw*.6)/(n.hw*1.6)))**1.6}return s}function L0(){let n=Dc(0,0),t=uS.map(y=>gS(y,n)),{x0:e,z0:i,nx:s,nz:r,G:a}=oS,o=s*r,l=new Float32Array(o).fill(1e9),c=new Int8Array(o).fill(-1),h=new Int32Array(o),u=new Float32Array(o);for(let y=0;y<t.length;y++){let v=t[y],S=Math.max(v.hw,v.jw)+2+v.blend+2;for(let E=0;E<v.N;E++){let x=v.xs[E],w=v.zs[E],P=-Math.sin(v.ths[E]),T=-Math.cos(v.ths[E]),C=Math.max(0,Math.floor((x-S-e)/a)),R=Math.min(s-1,Math.ceil((x+S-e)/a)),N=Math.max(0,Math.floor((w-S-i)/a)),b=Math.min(r-1,Math.ceil((w+S-i)/a));for(let D=N;D<=b;D++)for(let U=C;U<=R;U++){let O=e+U*a-x,V=i+D*a-w,G=O*O+V*V;if(G>S*S)continue;let q=D*s+U;G<l[q]&&(l[q]=G,c[q]=y,h[q]=E,u[q]=O*P+V*T)}}}let d=new Float32Array(o),f=new Uint8Array(o),p=new Uint8Array(o),M=new Uint8Array(o),g=P0(77);for(let y=0;y<r;y++)for(let v=0;v<s;v++){let S=y*s+v,E=e+v*a,x=i+y*a,w=Dc(E,x),P=0;if(c[S]>=0){let R=t[c[S]],N=u[S],b=Math.abs(N),D=h[S],U=_S(R,D,N),O=Math.max(R.hw,R.jw)+2,V=gr(0,1,(b-O)/R.blend);w=U*(1-V)+w*V;let G=R.hw,q=D*R.ds;for(let j of R.feats)q>=j.s0-2&&q<=(j.dropEnd||j.s1)+2&&j.k!=="whoops"&&j.k!=="roller"&&(G=Math.max(G,R.jw+.5));q<6&&(G*=1),P=Kn((G+.8+(g()-.5)*.9-b)/1.6,0,1),M[S]=Math.round(Kn(Math.exp(-((N/(R.hw*.55))**2))*70+Math.exp(-(((b-R.hw*.55)/1.2)**2))*25,0,255)*P)}let T=Math.hypot(E,x),C=gr(Pn,Pn+16,T);w=n*(1-C)+w*C,P=Math.max(P,Kn((Pn+2+(g()-.5)*2-T)/3,0,1)),d[S]=w,f[S]=Math.round(P*255)}let m=[];for(let y of t)for(let v of y.feats){if(v.k==="whoops"||v.k==="roller"||!(v.H>=1.5||v.H1>=1.2||v.k==="kicker"))continue;let S=MS(v);m.push({trail:y.id,s:S,f:v});let E=Math.round(S/y.ds),x=y.ths[E],w=-Math.sin(x),P=-Math.cos(x),T=Math.cos(x),C=-Math.sin(x),R=(v.k==="kicker"?y.hw+3:y.jw)-.5;for(let N=-R;N<=R;N+=.25)for(let b of[-.3,0,.3]){let D=y.xs[E]+w*N+T*b,U=y.zs[E]+P*N+C*b,O=Math.round((D-e)/a),V=Math.round((U-i)/a);O>=0&&V>=0&&O<s&&V<r&&Math.floor((N+R)/1.2)%2===0&&(p[V*s+O]=255)}}let _={park:!0,tri:!0,gx0:e,gz0:i,gnx:s,gnz:r,G:a,gh:d,gnear:new Int32Array(o).fill(-1),gside:u,dirt:f,paint:p,wear0:M,trails:t,H0:n,marks:m,N:1,ds:1,total:1,startS:0,feats:[],segs:[],bank:[0],xs:[0],zs:[0],ths:[0],ks:[0]};return _.outer=(y,v)=>Dc(y,v),_.dirtAt=(y,v)=>{let S=Math.round((y-e)/a),E=Math.round((v-i)/a);return S<0||E<0||S>=s||E>=r?0:f[E*s+S]/255},_.trailAt=(y,v)=>{let S=Math.round((y-e)/a),E=Math.round((v-i)/a);if(S<0||E<0||S>=s||E>=r)return null;let x=E*s+S;return c[x]>=0&&Math.abs(u[x])<t[c[x]].jw+4?{tr:t[c[x]],i:h[x],d:u[x]}:null},_.inside=(y,v)=>Ad(y,v,0),vS(_),SS(_),_.respawn=y=>ES(_,y),_}function MS(n){return n.k==="table"?n.lip+n.top+n.land*.45:n.k==="step"?n.lip+n.plateau*.4:n.k==="double"?n.lip+n.b1+n.gap+n.up2+n.dn2*.4:n.k==="kicker"?n.s1+(n.dropEnd-n.s1)*.35:n.s1}function yS(n=4){let{x0:t,x1:e,z0:i,z1:s,r}=zn,a=[],o=[[e-r,i+r,-Math.PI/2],[e-r,s-r,0],[t+r,s-r,Math.PI/2],[t+r,i+r,Math.PI]],l=(h,u,d,f)=>{let p=Math.hypot(d-h,f-u),M=Math.max(1,Math.round(p/n));for(let g=0;g<M;g++)a.push([h+(d-h)*g/M,u+(f-u)*g/M])},c=(h,u,d)=>{let f=Math.max(2,Math.round(r*Math.PI/2/n));for(let p=0;p<f;p++){let M=d+Math.PI/2*p/f;a.push([h+Math.cos(M)*r,u+Math.sin(M)*r])}};return l(t+r,i,e-r,i),c(o[0][0],o[0][1],o[0][2]),l(e,i+r,e,s-r),c(o[1][0],o[1][1],o[1][2]),l(e-r,s,t+r,s),c(o[2][0],o[2][1],o[2][2]),l(t,s-r,t,i+r),c(o[3][0],o[3][1],o[3][2]),a}function Ad(n,t,e=0){let{x0:i,x1:s,z0:r,z1:a,r:o}=zn,l=Kn(n,i+o,s-o),c=Kn(t,r+o,a-o);return Math.hypot(n-l,t-c)<o-e}function vS(n){let t=yS(4),e=[];for(let r=0;r<t.length;r++){let a=t[r],o=t[(r+1)%t.length];e.push({x0:a[0],z0:a[1],x1:o[0],z1:o[1],side:1,s:r*4,top:Ve+lS})}let i=4,s=new Map;e.forEach((r,a)=>{let o=Math.floor(Math.min(r.x0,r.x1)/i),l=Math.floor(Math.max(r.x0,r.x1)/i),c=Math.floor(Math.min(r.z0,r.z1)/i),h=Math.floor(Math.max(r.z0,r.z1)/i);for(let u=o;u<=l;u++)for(let d=c;d<=h;d++){let f=u*100003+d;s.has(f)||s.set(f,[]),s.get(f).push(a)}}),Object.assign(n,{fences:e,fenceGaps:[],fenceCells:s,fenceCell:i})}function SS(n){let t=P0(4242),e=[],i=(h,u,d)=>{if(!Ad(h,u,6+d)||Math.hypot(h,u)<Pn+22+d||Math.hypot(h-ci.x,u-ci.z)<ci.r+6)return!1;for(let f of n.trails){let p=(f.id===6?f.hw+3.5:Math.max(f.hw,f.jw)+9+(f.id===5?10:0))+d;for(let M=0;M<f.N;M+=4)if((f.xs[M]-h)**2+(f.zs[M]-u)**2<p*p)return!1}return!e.some(f=>(f.x-h)**2+(f.z-u)**2<(f.R+d)**2*.5)},s=(h,u,d,f)=>{let p=(d?2.5:3)*f;return i(h,u,d?2.4*f:1.2)?(e.push({x:h,z:u,kind:d,s:f,R:p,ry:t()*6.283,y:0}),!0):!1},r=0;for(;e.length<300&&r++<3e4;){let h=t(),u,d,{x0:f,x1:p,z0:M,z1:g}=zn,m=8+t()*42;h<.27?(u=f+8+t()*(p-f-16),d=M+m):h<.54?(u=f+8+t()*(p-f-16),d=g-m):h<.77?(d=M+8+t()*(g-M-16),u=f+m):(d=M+8+t()*(g-M-16),u=p-m),s(u,d,t()<.35?1:0,.8+t()*.6)}let a=n.trails.find(h=>h.id===6);r=0;let o=0;for(;o<180&&r++<2e4;){let h=Math.floor(t()*a.N),u=t()<.5?1:-1,d=(a.hw+4.5+t()*22)*u;if(h*a.ds<20)continue;let f=a.ths[h],p=a.xs[h]-Math.sin(f)*d,M=a.zs[h]-Math.cos(f)*d;s(p,M,t()<.15?1:0,.75+t()*.55)&&o++}for(r=0,o=0;o<40&&r++<8e3;){let h=(t()-.5)*620,u=(t()-.5)*520;s(h,u,t()<.3?1:0,.8+t()*.5)&&o++}for(let h of e)h.y=so(n,h.x,h.z);n.trees=e,n.solids=e.map(h=>h.kind?{x:h.x,z:h.z,r:2.2*h.s,top:4.8*h.s}:{x:h.x,z:h.z,r:.32*h.s,top:5.2*h.s});let l=8,c=new Map;n.solids.forEach((h,u)=>{for(let d=Math.floor((h.x-h.r)/l);d<=Math.floor((h.x+h.r)/l);d++)for(let f=Math.floor((h.z-h.r)/l);f<=Math.floor((h.z+h.r)/l);f++){let p=d*100003+f;c.has(p)||c.set(p,[]),c.get(p).push(u)}}),n.solidHit=(h,u,d,f=.4)=>{let p=c.get(Math.floor(h/l)*100003+Math.floor(u/l));if(!p)return-1;for(let M of p){let g=n.solids[M];if((h-g.x)**2+(u-g.z)**2<(g.r+f)**2&&d<e[M].y+g.top)return M}return-1}}function ES(n,t){let e=t.x,i=t.z,s=t.crashTh;if(t.respawnCentre&&t.fenceK!==void 0&&n.fences[t.fenceK]){let r=n.fences[t.fenceK],a=r.x1-r.x0,o=r.z1-r.z0,l=Math.hypot(a,o)||1,c=-o/l,h=a/l,u=(r.x0+r.x1)/2,d=(r.z0+r.z1)/2;c*-u+h*-d<0&&(c=-c,h=-h),e=u+c*7,i=d+h*7,s=Math.atan2(-h,c)}else if(t.treeK!==void 0&&t.treeK>=0){let r=n.solids[t.treeK],a=t.x-r.x,o=t.z-r.z,l=Math.hypot(a,o)||1;a/=l,o/=l,e=r.x+a*(r.r+2.5),i=r.z+o*(r.r+2.5),s=Math.atan2(-o,a)}Ad(e,i,4)||(e*=.9,i*=.9),t.x=e,t.z=i,t.th=s,t.velTh=s,t.y=so(n,e,i),t.air=!1,t.vy=0,t.vyG=0,t.whip=0,t.inTape=!0,t.outside=!1,t.treeK=-1}function _o(n,t){let e=n.trails[(t%n.trails.length+n.trails.length)%n.trails.length],i=In(e.heading);return{x:Math.cos(i)*(Pn-16),z:-Math.sin(i)*(Pn-16),th:i,tr:e}}function Mo(n,t,e,i,s){t.x=e,t.z=i,t.th=s,t.velTh=s,t.y=so(n,e,i),t.air=!1,t.vy=0,t.vyG=0,t.v=0,t.whip=0,t.lean=0,t.pitch=0,t.inTape=!0,t.outside=!1,t.crash=0,t.wobble=0,t.ghost=0,t.treeK=-1,wu(t)}function wS(n){let t=n.N,e=new Float32Array(t),i=L.topSpeed*1.02;for(let s=0;s<t;s++){let r=0;for(let o=-6;o<=6;o++)r=Math.max(r,Math.abs(n.ks[Kn(s+o,0,t-1)]));let a=Math.abs(n.bank[s])>.3?1+L.bermGrip*.85:1;e[s]=r>0?Math.min(i,Math.sqrt(L.aiLatAcc*.85*a/r)):i}for(let s of n.feats){let r=s.s0-10,a=s.k==="whoops"||s.k==="roller"?s.s1:s.lip;for(let o=r;o<=a;o+=n.ds){let l=Kn(Math.round(o/n.ds),0,t-1);e[l]=Math.min(e[l],s.v)}}for(let s=t-2;s>=0;s--)e[s]=Math.min(e[s],Math.sqrt(e[s+1]**2+2*L.aiBrake*n.ds));e[0]=Math.min(e[0],6);for(let s=1;s<t;s++)e[s]=Math.min(e[s],Math.sqrt(e[s-1]**2+2*L.aiAccel*1.4*n.ds));return n.vt=e,e}function N0(n,t,e={}){return t.vt||wS(t),{T:n,tr:t,i:0,onTrail:!1,vScale:e.vScale||1,fixedV:e.fixedV||null,done:!1}}function bS(n,t){let e=n.tr,i=n.i,s=1e18;for(let r=Math.max(0,n.i-20);r<Math.min(e.N,n.i+80);r++){let a=(e.xs[r]-t.x)**2+(e.zs[r]-t.z)**2;a<s&&(s=a,i=r)}return n.i=i,Math.sqrt(s)}function D0(n,t,e){let i=n.tr,s={throttle:0,brake:0,steer:0,pitch:0,scrub:!1};if(t.crash>0)return s;let r,a,o;if(!n.onTrail){let h=Math.round(6/i.ds);r=i.xs[h],a=i.zs[h],o=7,(t.x-r)**2+(t.z-a)**2<25&&(n.onTrail=!0,n.i=h)}if(n.onTrail){bS(n,t),n.i>=i.N-3&&(n.done=!0);let h=Math.min(i.N-1,n.i+Math.round((4+t.v*.45)/i.ds));r=i.xs[h],a=i.zs[h],o=n.fixedV&&n.i*i.ds<n.fixedV.until?n.fixedV.v:i.vt[n.i]*n.vScale}if(t.air)return s;let c=Math.atan2(-(a-t.z),r-t.x)-t.th;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;return s.steer=Kn(c*2.6,-1,1),t.v<o-.3?s.throttle=Kn((o-t.v)*.8+.25,0,1):t.v>o+.4?s.brake=Kn((t.v-o)*.35,0,1):s.throttle=.35,s}Xn();function Uc(n){let t=n;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}var Sn=n=>new rt(n),Fc=128,Rd=class{constructor(t){this.T=t,this.W=t.gnx,this.H=t.gnz;let e=this.W*this.H;this.data=new Uint8Array(e*4),this.acc=new Float32Array(e);for(let i=0;i<e;i++){let s=t.gx0+i%this.W*t.G,r=t.gz0+Math.floor(i/this.W)*t.G,a=Math.hypot(s-ci.x,r-ci.z);this.data[i*4+1]=t.dirt[i],this.data[i*4+2]=t.paint[i],this.data[i*4+3]=Math.round(255*Math.max(0,Math.min(1,(ci.r-6-a)/10)))}this.tex=new Si(this.data,this.W,this.H,Wn,xn),this.tex.magFilter=ze,this.tex.minFilter=ze,this.tex.generateMipmaps=!1,this.tex.colorSpace=Un,this.last=null,this.upT=0,this.dirty=!1,this.rows=new Set,this.reset()}reset(){let{data:t,acc:e,T:i}=this;for(let s=0;s<e.length;s++)e[s]=i.wear0[s],t[s*4]=i.wear0[s];this.tex.needsUpdate=!0,this.last=null}stamp(t,e,i,s=1.2){let{T:r,W:a,H:o}=this,l=(t-r.gx0)/r.G,c=(e-r.gz0)/r.G,h=Math.ceil(s+1),u=Math.round(l),d=Math.round(c);for(let f=d-h;f<=d+h;f++){if(f<0||f>=o)continue;let p=1e9,M=-1;for(let g=u-h;g<=u+h;g++){if(g<0||g>=a)continue;let m=Math.exp(-((g-l)**2+(f-c)**2)/(s*s*.6));if(m<.03)continue;let _=f*a+g,y=Math.min(255,this.acc[_]+i*m);this.acc[_]=y,this.data[_*4]=y,p=Math.min(p,g),M=Math.max(M,g)}M>=0&&this.tex.addUpdateRange((f*a+p)*4,(M-p+1)*4)}this.dirty=!0}paint(t,e){if(!t||t.air||t.crash>0)this.last=null;else if(this.last){let i=Math.min(2,Math.hypot(t.x-this.last.x,t.z-this.last.z));i>.05&&(this.stamp(t.x,t.z,L.parkWearPerPass*i),this.last.x=t.x,this.last.z=t.z)}else this.last={x:t.x,z:t.z};this.upT+=e,this.dirty&&this.upT>=L.wearUpload&&(this.tex.needsUpdate=!0,this.dirty=!1,this.upT=0)}land(t){t&&this.stamp(t.x,t.z,L.wearLanding,2.2)}dryOf(t){return t&&t.onDirt?.6:.2}};function TS(n=256){let t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d"),i=Uc(31);e.fillStyle="#d7c6a4",e.fillRect(0,0,n,n);for(let l=0;l<40;l++)e.fillStyle=i()<.5?"rgba(170,150,115,0.25)":"rgba(235,225,200,0.25)",e.beginPath(),e.arc(i()*n,i()*n,10+i()*40,0,7),e.fill();let s=7,r=[];for(let l=0;l<=s;l++)for(let c=0;c<=s;c++)r.push([(c+(c%s?(i()-.5)*.7:0))*n/s,(l+(l%s?(i()-.5)*.7:0))*n/s]);e.strokeStyle="rgba(95,78,55,0.75)",e.lineWidth=1.6;let a=(l,c)=>r[c*(s+1)+l];for(let l=0;l<=s;l++)for(let c=0;c<=s;c++)for(let[h,u]of[[1,0],[0,1]]){if(c+h>s||l+u>s)continue;let d=a(c,l),f=a(c+h,l+u);e.beginPath(),e.moveTo(d[0],d[1]),e.lineTo((d[0]+f[0])/2+(i()-.5)*6,(d[1]+f[1])/2+(i()-.5)*6),e.lineTo(f[0],f[1]),e.stroke()}let o=new Hn(t);return o.wrapS=o.wrapT=mn,o.colorSpace=Le,o.anisotropy=4,o}function AS(n,t,e){let i=new pe({vertexColors:!0,map:Du(e.name==="LOW"?128:256)}),s=Lu(e.dirtTex||512,!1),r=Nu(e.dirtTex>=512?256:128),a=TS(e.name==="LOW"?128:256);return r.wrapS=mn,i.onBeforeCompile=o=>{o.uniforms.pkMask={value:t.tex},o.uniforms.pkDirt={value:s},o.uniforms.pkRut={value:r},o.uniforms.pkClay={value:a},o.uniforms.pkBox={value:new Te(n.gx0-n.G/2,n.gz0-n.G/2,1/(n.gnx*n.G),1/(n.gnz*n.G))},o.uniforms.wearDark={value:L.wearDark},o.uniforms.wearRut={value:L.wearRut},o.vertexShader=`varying vec2 vPk;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPk = transformed.xz;`),o.fragmentShader=`uniform sampler2D pkMask, pkDirt, pkRut, pkClay; uniform vec4 pkBox; uniform float wearDark, wearRut;
varying vec2 vPk;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  vec4 mk = texture2D(pkMask, (vPk - pkBox.xy) * pkBox.zw);
  vec3 dc = texture2D(pkDirt, vPk / 12.0).rgb;
  float w = smoothstep(0.0, 0.85, mk.r);
  float rut = texture2D(pkRut, vPk / vec2(5.0, 11.0)).r - 0.5;
  vec3 dirtCol = dc * (1.0 - wearDark * w) * (1.0 + wearRut * w * rut * 2.0);
  float cover = max(smoothstep(0.08, 0.7, mk.g), w * 0.85);
  vec3 cl = texture2D(pkClay, vPk / 9.0).rgb;
  diffuseColor.rgb = mix(diffuseColor.rgb, cl, mk.a * (1.0 - cover));
  diffuseColor.rgb = mix(diffuseColor.rgb, dirtCol, cover);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.91, 0.86), mk.b * 0.75);`)},i.customProgramCacheKey=()=>"mx-park-ground-r7",i}function RS(n,t,e,i){let{gnx:s,gnz:r,gh:a,G:o}=t,l=[],c=new rt(5603124),h=new rt(8165957),u=new rt(10656350),d=new rt(4877102),f=new rt,p=Uc(3);for(let M=0;M<r-1;M+=Fc)for(let g=0;g<s-1;g+=Fc){let m=Math.min(s-1,g+Fc),_=Math.min(r-1,M+Fc),y=m-g+1,v=_-M+1,S=new Float32Array(y*v*3),E=new Float32Array(y*v*3),x=new Float32Array(y*v*3),w=new Float32Array(y*v*2);for(let N=0;N<v;N++)for(let b=0;b<y;b++){let D=g+b,U=M+N,O=U*s+D,V=N*y+b,G=t.gx0+D*o,q=t.gz0+U*o;S[V*3]=G,S[V*3+1]=a[O],S[V*3+2]=q;let j=(a[U*s+Math.min(s-1,D+1)]-a[U*s+Math.max(0,D-1)])/((Math.min(s-1,D+1)-Math.max(0,D-1))*o),ct=(a[Math.min(r-1,U+1)*s+D]-a[Math.max(0,U-1)*s+D])/((Math.min(r-1,U+1)-Math.max(0,U-1))*o),Rt=Math.hypot(j,1,ct);E[V*3]=-j/Rt,E[V*3+1]=1/Rt,E[V*3+2]=-ct/Rt,w[V*2]=G/6,w[V*2+1]=q/6;let $=.5+.5*Math.sin(G*.09+Math.sin(q*.05)*2)*Math.cos(q*.07);f.copy(c).lerp(h,$*.8+p()*.2);let ht=.5+.5*Math.sin(G*.05+1.3+Math.sin(q*.031)*2.4)*Math.sin(q*.043-.7+Math.cos(G*.02));f.lerp(u,Math.max(0,ht-.55)*1.6+p()*.05);let dt=1e9;for(let Ct=0;Ct<Bi.length-1;Ct++){let[Z,st]=Bi[Ct],[Ut,at]=Bi[Ct+1],ft=Ut-Z,At=at-st,Tt=Math.max(0,Math.min(1,((G-Z)*ft+(q-st)*At)/(ft*ft+At*At)));dt=Math.min(dt,Math.hypot(G-Z-ft*Tt,q-st-At*Tt))}dt<14&&f.lerp(d,(1-dt/14)*.6),x[V*3]=f.r,x[V*3+1]=f.g,x[V*3+2]=f.b}let P=new(y*v>65535?Uint32Array:Uint16Array)((y-1)*(v-1)*6),T=0;for(let N=0;N<v-1;N++)for(let b=0;b<y-1;b++){let D=N*y+b,U=D+1,O=D+y,V=O+1;P[T++]=D,P[T++]=O,P[T++]=U,P[T++]=U,P[T++]=O,P[T++]=V}let C=new re;C.setAttribute("position",new te(S,3)),C.setAttribute("normal",new te(E,3)),C.setAttribute("color",new te(x,3)),C.setAttribute("uv",new te(w,2)),C.setIndex(new te(P,1)),C.computeBoundingSphere(),C.computeBoundingBox();let R=new Dt(C,e);R.receiveShadow=!!i.shadows,R.matrixAutoUpdate=!1,n.add(R),l.push(R)}{let _=new Float32Array(59643),y=new Float32Array(19881*3),v=new Float32Array(19881*2),S=[],E=t.gx0+1,x=t.gx0+(s-1)*o-1,w=t.gz0+1,P=t.gz0+(r-1)*o-1;for(let R=0;R<141;R++)for(let N=0;N<141;N++){let b=(N-70)*10,D=(R-70)*10,U=R*141+N,O=b>E&&b<x&&D>w&&D<P,V=b>E+10&&b<x-10&&D>w+10&&D<P-10;_[U*3]=b,_[U*3+1]=V?-40:t.outer(b,D)-(O?.6:0),_[U*3+2]=D,v[U*2]=b/6,v[U*2+1]=D/6;let G=.5+.5*Math.sin(b*.09+Math.sin(D*.05)*2)*Math.cos(D*.07);if(f.copy(c).lerp(h,G*.8),y[U*3]=f.r,y[U*3+1]=f.g,y[U*3+2]=f.b,N<140&&R<140){let q=U,j=U+1,ct=U+141,Rt=ct+1;S.push(q,ct,j,j,ct,Rt)}}let T=new re;T.setAttribute("position",new te(_,3)),T.setAttribute("color",new te(y,3)),T.setAttribute("uv",new te(v,2)),T.setIndex(S),T.computeVertexNormals(),n.add(new Dt(T,new pe({vertexColors:!0,map:e.map})));let C=new Dt(new vn(5e3,5e3),new pe({color:6523453}));C.rotation.x=-Math.PI/2,C.position.set(0,-12,0),n.add(C)}return l}function CS(n,t,e){let i=[],s=[],r=[],a=[],o=[],l=[],c=[],h=[],u=[],d=[[Ve-.14,Ve],[.42,.56]],f=0;t.fences.forEach((b,D)=>{let U=Nt(t,b.x0,b.z0),O=Nt(t,b.x1,b.z1),V=Math.hypot(b.x1-b.x0,b.z1-b.z0);for(let[j,ct]of d){let Rt=i.length/3;i.push(b.x0,U+j,b.z0,b.x0,U+ct,b.z0,b.x1,O+j,b.z1,b.x1,O+ct,b.z1),s.push(Rt,Rt+1,Rt+2,Rt+1,Rt+3,Rt+2)}r.push([b.x0,U+Ve/2,b.z0]);let G=a.length/3;a.push(b.x0,U+Ve,b.z0,b.x0,U+b.top,b.z0,b.x1,O+Ve,b.z1,b.x1,O+b.top,b.z1),o.push(f,Ve,f,b.top,f+V,Ve,f+V,b.top),l.push(G,G+1,G+2,G+1,G+3,G+2);let q=c.length/3;c.push(b.x0,U+b.top-.1,b.z0,b.x0,U+b.top,b.z0,b.x1,O+b.top-.1,b.z1,b.x1,O+b.top,b.z1),h.push(q,q+1,q+2,q+1,q+3,q+2),D%2===0&&u.push([b.x0,U,b.z0,b.top]),f+=V});let p=new re;p.setAttribute("position",new kt(i,3)),p.setIndex(s),p.computeVertexNormals(),e.fence=new Dt(p,new pe({color:11569754,side:ye})),n.add(e.fence);let M=new Yt,g=new $e(new Ae(.12,Ve,.12),new pe({color:7164470}),r.length);r.forEach((b,D)=>{M.makeTranslation(b[0],b[1],b[2]),g.setMatrixAt(D,M)}),n.add(g);let m=new re;m.setAttribute("position",new kt(a,3)),m.setAttribute("uv",new kt(o,2)),m.setIndex(l),e.net=new Dt(m,new Ge({map:Fu(),transparent:!0,depthWrite:!1,side:ye,fog:!0})),e.net.renderOrder=2,n.add(e.net);let _=new re;_.setAttribute("position",new kt(c,3)),_.setIndex(h),n.add(new Dt(_,new Ge({color:2764081,side:ye})));let y=new $e(new Ne(.05,.06,1,6),new pe({color:10133928}),u.length),v=new B,S=new Me,E=new B;u.forEach((b,D)=>{E.set(b[0],b[1]+b[3]/2,b[2]),v.set(1,b[3],1),M.compose(E,S,v),y.setMatrixAt(D,M)}),n.add(y);let x=[],w=[],P=[],T=4.8,C=ar.length,R=0;t.fences.forEach(b=>{let D=Math.hypot(b.x1-b.x0,b.z1-b.z0),U=(b.x0+b.x1)/2,O=(b.z0+b.z1)/2,V=-(b.z1-b.z0)/D,G=(b.x1-b.x0)/D;V*-U+G*-O<0&&(V=-V,G=-G);let q=Math.floor(R/T);if(R+=D,(q*2654435761>>>0)%100>55)return;let j=Math.floor(q/3)%C,ct=V*.08,Rt=G*.08,$=b.x0+ct,ht=b.z0+Rt,dt=b.x1+ct,Ct=b.z1+Rt,Z=Nt(t,b.x0,b.z0),st=Nt(t,b.x1,b.z1),Ut=(dt-$)*G+(Ct-ht)*-V<0,at=1-(j+1)/C,ft=1-j/C,At=Ut?1:0,Tt=Ut?0:1,Qt=x.length/3;x.push($,Z+.12,ht,$,Z+1.04,ht,dt,st+.12,Ct,dt,st+1.04,Ct),w.push(At,at,At,ft,Tt,at,Tt,ft),P.push(Qt,Qt+2,Qt+1,Qt+1,Qt+2,Qt+3)});let N=new re;N.setAttribute("position",new kt(x,3)),N.setAttribute("uv",new kt(w,2)),N.setIndex(P),N.computeVertexNormals(),n.add(new Dt(N,new pe({map:Iu(),side:ye}))),e.counts.bannerQuads=P.length/6}var IS={EASY:["#2fa84f","circle"],MEDIUM:["#2a6fd6","square"],HARD:["#111111","diamond"],EXPERT:["#111111","double"]};function PS(n){let i=document.createElement("canvas");i.width=512,i.height=256*n.length;let s=i.getContext("2d"),r=Uc(9);n.forEach((o,l)=>{let c=l*256;for(let g=0;g<4;g++){let m=c+g*256/4;s.fillStyle=["#8a5a32","#7d5230","#93623a","#85582f"][g],s.fillRect(0,m,512,256/4);for(let _=0;_<26;_++){s.strokeStyle=`rgba(${r()<.5?"60,36,18":"170,120,80"},0.35)`,s.lineWidth=1+r()*1.5,s.beginPath();let y=m+4+r()*(256/4-8);s.moveTo(0,y),s.bezierCurveTo(512*.3,y+(r()-.5)*6,512*.7,y+(r()-.5)*6,512,y+(r()-.5)*4),s.stroke()}s.fillStyle="rgba(30,18,8,0.55)",s.fillRect(0,m,512,3)}s.fillStyle="rgba(40,40,40,0.8)";for(let g of[18,494])for(let m=0;m<4;m++)s.beginPath(),s.arc(g,c+m*256/4+256/8,5,0,7),s.fill();let[h,u]=IS[o.diff],d=78,f=c+128;s.fillStyle="#f4efe2",s.beginPath(),s.arc(d,f,52,0,7),s.fill(),s.fillStyle=h;let p=(g,m)=>{s.beginPath(),s.moveTo(g,f-m),s.lineTo(g+m,f),s.lineTo(g,f+m),s.lineTo(g-m,f),s.closePath(),s.fill()};u==="circle"?(s.beginPath(),s.arc(d,f,32,0,7),s.fill()):u==="square"?s.fillRect(d-28,f-28,56,56):u==="diamond"?p(d,36):(p(d-18,24),p(d+18,24)),s.fillStyle="#f6ead0",s.textAlign="left",s.textBaseline="middle",s.font="bold 30px Helvetica Neue, Arial, sans-serif",s.fillText(`TRAIL ${o.id}`,150,c+52);let M=54;for(s.font=`900 ${M}px Helvetica Neue, Arial, sans-serif`;s.measureText(o.name).width>340&&M>24;)M-=2,s.font=`900 ${M}px Helvetica Neue, Arial, sans-serif`;s.fillText(o.name,150,c+122),s.font="bold 34px Helvetica Neue, Arial, sans-serif",s.fillStyle=o.diff==="EASY"?"#9cf0a8":o.diff==="MEDIUM"?"#a9cbff":"#ffd27a",s.fillText(o.diff,150,c+196)});let a=new Hn(i);return a.colorSpace=Le,a.anisotropy=8,a}function LS(n,t,e){let i=new oi,s=[],r=[],a=[],o=[],l=PS(t.trails),c=t.trails.length,h=new Ae(1,1,1);for(let p of t.trails){let M=Math.round(5/p.ds),g=p.ths[M],m=-Math.sin(g),_=-Math.cos(g),y=-(Math.max(p.hw,p.jw)+3.2),v=p.xs[M]+m*y,S=p.zs[M]+_*y,E=Nt(t,v,S),x=Math.cos(g),w=-Math.sin(g),P=2.4,T=1.2,C=E+2.6;for(let ct of[-1,1]){let Rt=v+m*ct*(P/2-.15),$=S+_*ct*(P/2-.15);i.add(h,Ht(Rt,E+1.3,$,g,.14,2.6,.14),Sn(5978656)),e.camObstacles.push({x:Rt,z:$,r:.12,top:E+2.7})}i.add(h,Ht(v+x*.03,C+.06,S+w*.03,g,.2,.12,P+.3),Sn(4861720));let R=s.length/3,N=-x*.09,b=-w*.09,D=p.id-1,U=1-(D+1)/c,O=1-D/c,V=v-m*(-P/2)+N,G=S-_*(-P/2)+b,q=v-m*(P/2)+N,j=S-_*(P/2)+b;s.push(V,C-T,G,V,C,G,q,C-T,j,q,C,j),r.push(0,U,0,O,1,U,1,O);for(let ct=0;ct<4;ct++)a.push(-x,0,-w);o.push(R,R+2,R+1,R+1,R+2,R+3),p.sign={x:v,z:S,y:C-T/2,th:g}}let u=new Dt(i.build(),new pe({vertexColors:!0}));n.add(u);let d=new re;d.setAttribute("position",new kt(s,3)),d.setAttribute("uv",new kt(r,2)),d.setAttribute("normal",new kt(a,3)),d.setIndex(o);let f=new Dt(d,new pe({map:l,side:ye}));n.add(f),e.signs=f}function F0(n,t,e){let i={counts:{},camObstacles:[],park:!0},s=e.name==="LOW";i.sky=_c(n,t,e,{ringScale:1.28,dome:900,fogNear:s?90:L.fogNear,fogFar:s?300:L.fogFar}),n.add(new Ks(15265520,9073492,1.2));let r=new is(16772300,3.1);if(r.position.copy(i.sky.sun).multiplyScalar(150),n.add(r),n.add(r.target),i.sunLight=r,e.shadows){r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let y=r.shadow.camera;y.left=-38,y.right=38,y.top=38,y.bottom=-38,y.near=20,y.far=320,r.shadow.bias=-6e-4,r.shadow.normalBias=.03}i.wear=new Rd(t);let a=AS(t,i.wear,e);i.tiles=RS(n,t,a,e),i.ground=i.tiles,i.groundMat=a,CS(n,t,i),LS(n,t,i);let o=Uc(2027),l=new rt;{let y=Cu(),v=rr();for(let S of[0,1]){let E=t.trees.filter(w=>w.kind===S),x=new $e(S?y.pine:y.gum,v,E.length);E.forEach((w,P)=>{x.setMatrixAt(P,Ht(w.x,w.y-.3,w.z,w.ry,w.s,w.s,w.s)),x.setColorAt(P,l.setRGB(.82+P*37%30/100,.86+P*53%26/100,.8+P*29%24/100))}),x.computeBoundingSphere(),x.castShadow=!!e.shadows,n.add(x)}i.counts.trees=t.trees.length;for(let S of t.trees)S.kind?i.camObstacles.push({x:S.x,z:S.z,r:2.5*S.s,top:S.y+8.6*S.s,tree:!0}):(i.camObstacles.push({x:S.x,z:S.z,r:.35*S.s,top:S.y+6*S.s,tree:!0}),i.camObstacles.push({x:S.x,z:S.z,r:2.6*S.s,bot:S.y+4.6*S.s,top:S.y+9*S.s,tree:!0}))}let c=new oi,h=new Ae(1,1,1),u=new Ne(1,1,1,10),d=new vs(1,1,4),f=[],p=(y,v,S,E)=>i.camObstacles.push({x:y,z:v,r:S,top:E});for(let[y,v]of[[30,"tent"],[90,"vans"],[150,"tent"],[210,"loos"],[270,"tent"],[330,"flags"]]){let S=y*Math.PI/180,E=Pn+12,x=Math.cos(S)*E,w=-Math.sin(S)*E,P=Nt(t,x,w),T=S+Math.PI/2;if(v==="tent")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*4,N=w-Math.sin(T)*C*4,b=Nt(t,R,N);for(let[D,U]of[[-1,-1],[1,-1],[-1,1],[1,1]])c.add(h,Ht(R+D*1.4,b+1.1,N+U*1.4,0,.07,2.2,.07),Sn(13619151));c.add(d,Ht(R,b+2.6,N,Math.PI/4,2.2,1,2.2),Sn([11740702,1851284,15764004][C+1])),p(R,N,2.3,b+3.2)}else if(v==="vans")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*3.2,N=w-Math.sin(T)*C*3.2,b=Nt(t,R,N),D=S;c.add(h,Ht(R,b+1.15,N,D,2,1.9,4.2),Sn([15921906,2306639,11740702][C+1])),c.add(h,Ht(R+Math.cos(S)*2.4,b+.85,N-Math.sin(S)*2.4,D,1.9,1.3,1.2),Sn([15921906,2306639,11740702][C+1])),p(R,N,2.4,b+2.2),p(R+Math.cos(S)*2.4,N-Math.sin(S)*2.4,1.3,b+1.6)}else if(v==="loos")for(let C=-1;C<=1;C++){let R=x+Math.cos(T)*C*1.4,N=w-Math.sin(T)*C*1.4,b=Nt(t,R,N);c.add(h,Ht(R,b+1.15,N,S,1.2,2.3,1.2),Sn(C%2?3108277:3836490)),c.add(h,Ht(R,b+2.35,N,S,1.3,.12,1.3),Sn(15658734)),p(R,N,.9,b+2.5)}else for(let C=-2;C<=2;C++){let R=x+Math.cos(T)*C*3,N=w-Math.sin(T)*C*3,b=Nt(t,R,N);c.add(u,Ht(R,b+3.5,N,0,.05,7,.05),Sn(14211288)),f.push({x:R,y:b+6.9,z:N,th:T,k:f.length}),p(R,N,.1,b+7.5)}}for(let y of t.marks){let v=t.trails.find(T=>T.id===y.trail),S=Math.round(y.s/v.ds),E=v.ths[S],x=-Math.sin(E),w=-Math.cos(E),P=(y.f.k==="kicker"?v.hw+3:v.jw)+1.4;for(let T of[1,-1]){let C=v.xs[S]+x*P*T,R=v.zs[S]+w*P*T,N=Nt(t,C,R);c.add(u,Ht(C,N+.8,R,0,.025,1.6,.025),Sn(15658734)),f.push({x:C,y:N+1.6,z:R,th:E,k:f.length,small:!0}),p(C,R,.08,N+1.8)}}let M=new Dt(c.build(),new pe({vertexColors:!0}));M.castShadow=M.receiveShadow=!!e.shadows,n.add(M);let g=new oi,m=[14820122,16172101,1851284,15921906,1862458,15764004];for(let y of f){let v=y.small?.5:1,S=new vn(1.5*v,.95*v,6,1);S.translate(.75*v,-.48*v,0);let E=y.th+Math.PI/2+y.k%2*.3,x=Math.sin(E),w=Math.cos(E);g.add(S,Ht(y.x,y.y,y.z,E),Sn(y.small?15764004:m[y.k%m.length]),0,{fx:(P,T,C,R)=>[S.attributes.position.array[(S.index?S.index.array[R]:R)*3]/(1.5*v)],fn:()=>[x,0,w],ph:()=>[y.k*1.7]})}let _=rr({side:ye},{key:"flag",pars:`attribute float fx; attribute vec3 fn; attribute float ph;
`,body:`transformed += fn * sin(time * 7.0 + fx * 5.0 + ph) * 0.16 * fx * ${L.flagWave.toFixed(3)};
transformed.y -= fx * fx * 0.08;`});n.add(new Dt(g.build(),_)),i.time=[_];{let y=new oi,v=new Ae(1,1,1);y.add(v,Ht(0,.42,0,0,.34,.84,.22),Sn(2830138)),y.add(v,Ht(0,1.12,0,0,.46,.6,.26),Sn(16777215),1),y.add(v,Ht(.3,1.1,0,0,.12,.55,.14,0,.15),Sn(16777215),1),y.add(v,Ht(-.3,1.1,0,0,.12,.55,.14,0,-.15),Sn(16777215),1),y.add(new Ei(.14,0),Ht(0,1.58,0),Sn(14725264)),y.add(v,Ht(0,1.73,0,0,.3,.06,.3),Sn(16777215),1);let S=[14168618,2908083,15921906,1907999,15909376,3116878,15624722,8006282,8832488,15196883],E=[],x=(D,U,O,V,G)=>{for(let q=0;q<V;q++){let j=D+(o()-.5)*G,ct=U+(o()-.5)*G*.5;t.solidHit(j,ct,Nt(t,j,ct),.6)>=0||E.push({x:j,z:ct,face:O+(o()-.5)*.6})}},w=t.trails.find(D=>D.id===5),P=w.feats.find(D=>D.k==="kicker");for(let D of[1,-1]){let U=Math.round((P.s1+4)/w.ds),O=w.ths[U],V=-Math.sin(O),G=-Math.cos(O),q=(w.hw+16)*D;x(w.xs[U]+V*q,w.zs[U]+G*q,O+(D>0?-Math.PI/2:Math.PI/2),40,14)}let T=t.trails.find(D=>D.id===2),C=T.feats[0];{let D=Math.round((C.lip+8)/T.ds),U=T.ths[D],O=-Math.sin(U),V=-Math.cos(U),G=T.jw+10;x(T.xs[D]+O*G,T.zs[D]+V*G,U-Math.PI/2,30,12)}for(let D of[0,60,120,180,240,300].map(U=>U+18)){let U=D*Math.PI/180,O=Pn+6;x(Math.cos(U)*O,-Math.sin(U)*O,U+Math.PI,10,5)}let R=Math.min(E.length,s?50:e.name==="HIGH"?190:120),N=rr({},{key:"crowd",pars:"",body:`#ifdef USE_INSTANCING
 float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z * 2.3;
 transformed.y += max(0.0, sin(time * (5.0 + mod(ph, 3.0)) + ph)) * ${L.crowdBob.toFixed(3)} * (1.0 + mod(ph, 1.0));
#endif`}),b=new $e(y.build(),N,R);for(let D=0;D<R;D++){let U=E[Math.floor(D*E.length/R)],O=Nt(t,U.x,U.z),V=.92+o()*.16;b.setMatrixAt(D,Ht(U.x,O,U.z,U.face,V,V,V)),b.setColorAt(D,l.set(S[Math.floor(o()*S.length)])),p(U.x,U.z,.35,O+1.9)}b.computeBoundingSphere(),n.add(b),i.time.push(N),i.counts.crowd=R}{let y=s?70:e.name==="HIGH"?300:180,v=s?350:e.name==="HIGH"?2200:1300,S=new $e(new Ei(1,1),new pe({color:16777215,flatShading:!0}),y),E=0,x=0;for(;E<y&&x++<2e4;){let R=(o()-.5)*640,N=(o()-.5)*540,b=.5+o()*.8;if(t.dirtAt(R,N)>.02||t.trailAt(R,N)||Math.hypot(R,N)<Pn+15||t.solidHit(R,N,Nt(t,R,N),b+1)>=0)continue;let D=Nt(t,R,N);S.setMatrixAt(E,Ht(R,D+b*.35,N,o()*6,b*1.3,b*.75,b)),S.setColorAt(E,l.set([4151852,5072435,6056760,3625002][E%4])),p(R,N,b*1.3,D+b*1.1),E++}S.count=E,S.computeBoundingSphere(),n.add(S);let w=new vn(.8,.55);w.translate(0,.27,0);let P=w.clone().rotateY(Math.PI/2),T=new re;{let R=w.toNonIndexed(),N=P.toNonIndexed();for(let b of["position","normal","uv"]){let D=R.attributes[b].array,U=N.attributes[b].array,O=new Float32Array(D.length+U.length);O.set(D),O.set(U,D.length),T.setAttribute(b,new te(O,R.attributes[b].itemSize))}}{let R=T.attributes.normal.array;for(let N=0;N<R.length;N+=3)R[N]=0,R[N+1]=1,R[N+2]=0}let C=new $e(T,new pe({map:Pu(),alphaTest:.5,side:ye}),v);for(E=0,x=0;E<v&&x++<4e4;){let R=o()<.6,N=t.trails[Math.floor(o()*t.trails.length)],b=Math.floor(o()*N.N),D=(N.hw+1+o()*25)*(o()<.5?1:-1),U=R?N.xs[b]-Math.sin(N.ths[b])*D:(o()-.5)*660,O=R?N.zs[b]-Math.cos(N.ths[b])*D:(o()-.5)*560;if(t.dirtAt(U,O)>.05||Math.hypot(U,O)<Pn+3)continue;let V=.6+o()*.8;C.setMatrixAt(E,Ht(U,Nt(t,U,O)-.03,O,o()*3,V,V*(.8+o()*.5),V)),C.setColorAt(E,l.setRGB(.5+o()*.2,.55+o()*.18,.42+o()*.15)),E++}C.count=E,C.computeBoundingSphere(),n.add(C),i.counts.bushes=S.count,i.counts.tufts=E}{let y=[],v=[];for(let x=0;x<Bi.length-1;x++){let[w,P]=Bi[x],[T,C]=Bi[x+1],R=Math.hypot(T-w,C-P),N=-(C-P)/R,b=(T-w)/R;for(let D=0;D<=R;D+=2){let U=w+(T-w)*D/R,O=P+(C-P)*D/R,V=Nt(t,U,O)+.16,G=y.length/3;y.push(U+N*3.2,V,O+b*3.2,U-N*3.2,V,O-b*3.2),(D>0||x>0)&&v.push(G-2,G,G-1,G-1,G,G+1)}}let S=new re;S.setAttribute("position",new kt(y,3)),S.setIndex(v),S.computeVertexNormals();let E=new Dt(S,new ji({color:6258566,specular:10466491,shininess:60,transparent:!0,opacity:.78,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));E.renderOrder=1,n.add(E),i.water=E}return i}function U0(n,t,e,i,s){Mc(n.sky,t,i);for(let r of n.time)r.userData.shader&&(r.userData.shader.uniforms.time.value=e);n.wear.paint(s,t),n.sunLight.castShadow&&s&&(n.sunLight.target.position.set(s.x,s.y,s.z),n.sunLight.position.copy(n.sky.sun).multiplyScalar(150).add(n.sunLight.target.position))}function NS(n){return Math.min(L.comboMax,1+L.comboStep*Math.max(0,n-1))}function z0(n){return Math.round((n.back||0)*L.trickBackPts+(n.front||0)*L.trickFrontPts+(n.noHand||0)*L.trickNoHandPts+(n.wheelie||0)*L.trickWheeliePts)}function k0(n){let t=[],e=(i,s,r)=>i===1?s:`${i}x ${r}`;return n.back&&t.push(e(n.back,"BACKFLIP","BACKFLIP")),n.front&&t.push(e(n.front,"FRONT FLIP","FRONT FLIP")),n.noHand&&t.push(`NO-HANDER ${n.noHand.toFixed(1)} s`),n.wheelie&&t.push(`WHEELIE ${n.wheelie.toFixed(1)} s${n.dist?` / ${Math.round(n.dist)} m`:""}`),t.join(" + ")}function H0(n={}){return{chain:0,chainPts:0,idle:0,total:0,noHand:0,last:null,lost:null,best:{trick:n.trick||0,chain:n.chain||0,wheelie:n.wheelie||0,wheelieT:n.wheelieT||0},changed:!1,wasAir:!1,wasCrash:!1,wheelieOn:!1}}function O0(n,t){let e=z0(t);if(e<=0)return null;n.chain++,n.idle=0;let i=NS(n.chain),s=Math.round(e*i);return n.chainPts+=s,n.total+=s,n.last={name:k0(t),base:e,mult:i,pts:s,chain:n.chain,parts:t},s>n.best.trick&&(n.best.trick=s,n.changed=!0),n.chainPts>n.best.chain&&(n.best.chain=n.chainPts,n.changed=!0),n.last}function B0(n){n.chain=0,n.chainPts=0,n.idle=0}function G0(n,t,e){let i=null,s=t.crash>0;if(s&&!n.wasCrash){let r={back:t.flipsBack||0,front:t.flipsFront||0,noHand:n.noHand,wheelie:n.wheelieOn&&t.wheelieT||0};n.lost=z0(r)>0||t.crashWhy==="LOOPED"||t.crashWhy==="NO HANDS"?{name:k0(r)||"TRICK"}:null,n.noHand=0,n.wheelieOn=!1,B0(n)}if(!s){if(t.air?(t.noHand||0)>.9&&(n.noHand+=e):n.wasAir&&(i=O0(n,{back:t.flipsBack||0,front:t.flipsFront||0,noHand:n.noHand>=L.trickMinNoHand?n.noHand:0}),n.noHand=0),(t.wheelie||0)>0&&!t.air)n.wheelieOn=!0;else if(n.wheelieOn){n.wheelieOn=!1;let r=t.lastWheelieT||0,a=t.lastWheelieD||0;a>n.best.wheelie&&(n.best.wheelie=a,n.best.wheelieT=r,n.changed=!0),r>=L.trickMinWheelie&&(i=O0(n,{wheelie:r,dist:a})||i)}!t.air&&!n.wheelieOn&&n.chain>0&&(n.idle+=e,n.idle>L.comboWindow&&B0(n))}return n.wasAir=t.air&&!s,n.wasCrash=s,i}var Ld=3,Cd=1/120,Ft=n=>document.getElementById(n),j0="mxmayhem.mode",Fd="mxmayhem.go",zi=(()=>{try{return window.sessionStorage}catch{return null}})(),Q0=/[?&]mode=park/.test(location.search)?"park":/[?&]mode=race/.test(location.search)?"race":zi&&zi.getItem(j0)==="park"?"park":"race",Xe=Q0==="park",DS=!!(zi&&zi.getItem(Fd)==="1");zi&&zi.removeItem(Fd);document.body.classList.toggle("park",Xe);var Ye=I0(Se.on);nn.muted=Ye.muted;nn.kind=Ye.engine||L.sndEngine;nn.armUnlock();a0(n=>Je.tap(n));var V0=[{name:"YOU",paint:{main:1519984,accent:15921906,helmet:15921906,helmet2:1519984},you:!0},{name:"B. MARSH",paint:{main:13115434,accent:15921906,helmet:15921906,helmet2:13115434},pace:L.aiPace["B. MARSH"]},{name:"K. RENNARD",paint:{main:15624722,accent:1842206,helmet:1842206,helmet2:15624722},pace:L.aiPace["K. RENNARD"]},{name:"T. OLVERA",paint:{main:2071110,accent:15921906,helmet:2071110,helmet2:15921906},pace:L.aiPace["T. OLVERA"]},{name:"L. QUARRY",paint:{main:15909376,accent:1842206,helmet:15909376,helmet2:1842206},pace:L.aiPace["L. QUARRY"]}].map(n=>({...n,color:n.paint.main,helmet:n.paint.helmet})),Ud=[0,-2,2,-4,4],_e=Xe?L0():rm(),Is=new dc({canvas:Ft("game"),antialias:!0,powerPreference:"high-performance"});Is.outputColorSpace=Le;var Ps=new Vs,ii=xo[Math.min(xo.length-1,Ye.q)],$n=new rn(62,1,.1,Xe&&ii.name==="LOW"?340:900);ii.shadows&&(Is.shadowMap.enabled=!0,Is.shadowMap.type=Sl);var _i=Xe?F0(Ps,_e,ii):Cm(Ps,_e,ii);Ps.add($n);var sn=new bc($n,_e,_i.camObstacles);sn.mode=Ye.cam%ha.length;var Gc=new Tc(Ft("lensDirt")),vo=new Ac(Ps,ii.dust,ii.maxPuff,(n,t)=>Nt(_e,n,t)),FS=/[?&]oldbikes=1/.test(location.search)?!1:await Ym(Is),un=(Xe?V0.slice(0,1):V0).map((n,t)=>{let e=$m(n.paint,{forceNear:n.you});Ps.add(e.root),Ps.add(e.blob),ii.shadows&&(e.root.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),e.blob.visible=!1);let i=document.createElement("div");return i.className="tag"+(n.you?" you":""),i.innerHTML=`<span class="chip" style="background:#${n.color.toString(16).padStart(6,"0")}"></span>${n.name}`,Ft("tags").appendChild(i),{...n,k:t,m:e,tag:i,b:null,ai:n.you?null:Au(Ud[t]*.6,n.pace),laps:[],lapStart:0,finish:0,c:null}}),Re=un[0];sn.rig=n0(Re.color,Re.m.mat);$n.add(sn.rig.root);var Nd=un.slice(1),US=()=>Nd.map(n=>n.b),OS=x0(),BS={},yo={throttle:0,brake:0,steer:0,pitch:0,scrub:!1},zS=Au(0,1),ut={state:"title",t:0,raceT:0,count:0,paused:!1,autopilot:/[?&]auto=1/.test(location.search),timeScale:1,frames:[],finishedAt:0,lastLand:"",trail:0,pilot:null,air:0,bestAir:0,onTrail:""},tg="mxmayhem.tricks.v1",hn=H0((()=>{try{return JSON.parse(localStorage.getItem(tg)||"{}")||{}}catch{return{}}})()),kS=()=>{try{localStorage.setItem(tg,JSON.stringify(hn.best))}catch{}},HS=n=>{for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n};function eg(){let n=window.innerWidth,t=window.innerHeight;Is.setPixelRatio(Math.min(window.devicePixelRatio||1,ii.dpr)),Is.setSize(n,t,!1),$n.aspect=n/t,$n.updateProjectionMatrix(),vo.setScale(t*Math.min(window.devicePixelRatio||1,ii.dpr),Math.min(window.devicePixelRatio||1,ii.dpr)),document.body.classList.toggle("portrait",Se.on&&t>n)}window.addEventListener("resize",eg);eg();function _r(){if(Xe){Vc(0);return}for(let n of un)n.b=ao(_e,_e.startS-1.2,Ud[n.k]),n.b.prog=-25+1.2-1.2,n.laps=[],n.lapStart=0,n.finish=0,n.lastLaps=0,n.ai&&pm(n.ai);ut.raceT=0,ut.count=3.6,ut.state="countdown",ut.finishedAt=0,sn.snap=!0,_i.gate.down=0,_i.wear.reset();for(let n of _i.gate.plates)n.rotation.z=0;Ft("result").classList.add("hidden"),Ft("title").classList.add("hidden"),Ft("hud").classList.remove("hidden"),Cs("","")}function Vc(n){ut.trail=(n%_e.trails.length+_e.trails.length)%_e.trails.length;let t=_o(_e,ut.trail);Re.b||(Re.b=ao(_e,0,0)),Mo(_e,Re.b,t.x,t.z,t.th),ut.state="ride",ut.raceT=0,ut.air=0,ut.paused=!1,hn.chain=0,hn.chainPts=0,hn.noHand=0,hn.wasAir=!1,hn.wheelieOn=!1,ut.pilot=ut.autopilot?N0(_e,t.tr):null,sn.snap=!0,Ft("result").classList.add("hidden"),Ft("title").classList.add("hidden"),Ft("pause").classList.add("hidden"),Ft("hud").classList.remove("hidden"),Cs("",""),GS(`TRAIL ${t.tr.id}: ${t.tr.name} (${t.tr.diff}) AHEAD`)}var zc=0;function GS(n){let t=Ft("trailTag");t&&(t.textContent=n,t.classList.remove("hidden"),zc=3)}function Od(){ut.paused=!1,ut.state="title",Ft("pause").classList.add("hidden"),Ft("result").classList.add("hidden"),Ft("hud").classList.add("hidden"),Ft("title").classList.remove("hidden"),Cs("","");for(let n of un)n.tag.style.display="none",n.b=null,Bd(n);if(Xe){let n=_o(_e,ut.trail);Mo(_e,Re.b,n.x,n.z,n.th)}sn.snap=!0}function Hc(n){if(n==="park"===Xe){nn.start(),_r();return}zi&&(zi.setItem(j0,n),zi.setItem(Fd,"1"));let t=new URL(location.href);t.searchParams.delete("mode"),zi||t.searchParams.set("mode",n),location.replace(t.toString())}function Cs(n,t){let e=Ft("banner");e.textContent=n,e.className=n?t||"":"hidden"}function Wc(){return un.slice().sort((n,t)=>n.finish&&t.finish?n.finish-t.finish:n.finish?-1:t.finish?1:t.b.prog-n.b.prog)}var Dd=n=>{let t=Math.floor(n/60),e=n-t*60;return`${t}:${e<10?"0":""}${e.toFixed(2)}`};function VS(n){if(Xe){WS(n);return}let t=ut.state==="race"||ut.state==="done";for(let e of un){let i=e.b,s;e.you&&!ut.autopilot?(s=Je.forced()||yo,t||(s={throttle:0,brake:1,steer:0,pitch:0,scrub:!1})):e.you?s=Ru(zS,i,_e,n,t):(mm(e.ai,Re.b.prog-i.prog),s=Ru(e.ai,i,_e,n,t&&!(e.finish&&ut.raceT-e.finish>4))),e.c=s;let r=i.air,a=i.crash>0;if(bu(i,s,_e,n),i.steerVis=(i.steerVis||0)+((s.steer||0)*.35-(i.steerVis||0))*Math.min(1,n*10),r&&!i.air&&(vo.puff(i.x,i.y,i.z,i.crash>0?40:18),_i.wear.land(i),e.you&&(ut.lastLand=i.land,i.land==="CLEAN"&&Cs("",""))),!a&&i.crash>0&&e.you&&(ut.lastLand="CRASH",sn.mode===uo&&Gc.splat()),t&&!e.finish){let o=Math.floor(i.prog/_e.total);i.prog>=0&&o>e.laps.length&&(e.laps.push(ut.raceT-e.lapStart),e.lapStart=ut.raceT),e.laps.length>=Ld&&(e.finish=ut.raceT)}}for(let e=0;e<un.length;e++)for(let i=e+1;i<un.length;i++){let s=un[e].b,r=un[i].b;if(s.air||r.air||s.crash>0||r.crash>0||s.ghost>0||r.ghost>0)continue;let a=r.x-s.x,o=r.z-s.z,l=Math.hypot(a,o);if(l<1.15&&l>1e-4&&Math.abs(s.y-r.y)<1){let c=(1.15-l)/2,h=a/l,u=o/l;s.x-=h*c,s.z-=u*c,r.x+=h*c,r.z+=u*c,s.y=Nt(_e,s.x,s.z),r.y=Nt(_e,r.x,r.z)}}t&&(ut.raceT+=n)}function WS(n){let t=Re.b,e;if(ut.pilot){if(ut.pilot.done&&!t.air){Vc(ut.trail+1);return}e=D0(ut.pilot,t,n)}else e=window.__ctlHook&&window.__ctlHook(t,n)||Je.forced()||yo;Re.c=e;let i=t.air,s=t.crash>0;bu(t,e,_e,n);let r=G0(hn,t,n);r&&J0(`${r.name}`,`+${r.pts.toLocaleString("en-AU")}${r.mult>1?` (x${r.mult})`:""}`,"good"),hn.lost&&(J0(`BAILED: ${hn.lost.name}`,"COMBO LOST","bad"),hn.lost=null),hn.changed&&(hn.changed=!1,kS()),t.steerVis=(t.steerVis||0)+((e.steer||0)*.35-(t.steerVis||0))*Math.min(1,n*10),t.air&&(ut.air=t.airT),i&&!t.air&&(vo.puff(t.x,t.y,t.z,t.crash>0?40:18),_i.wear.land(t),ut.lastLand=t.land,t.airT>.25&&t.crash<=0&&(ut.bestAir=Math.max(ut.bestAir,t.airT))),!s&&t.crash>0&&sn.mode===uo&&Gc.splat(),ut.raceT+=n}var Oc=0,W0=performance.now(),Rs=new B,X0=[];function ng(n){requestAnimationFrame(ng);let t=performance.now(),e=Math.min(.1,(n-W0)/1e3);if(W0=n,Je.poll(),Je.mute()&&og(),Je.engine()&&ag(),Je.quality()){Ye.q=(Ye.q+1)%xo.length,mr(Ye),location.reload();return}Je.camera()&&(sn.cycle(),Ye.cam=sn.mode,mr(Ye),zd()),ut.state==="title"?Je.confirm()?(nn.start(),Xe?Hc("park"):_r()):Je.freeRide()&&Hc(Xe?"race":"park"):ut.state==="result"?(Je.confirm()||Je.restart())&&(nn.start(),_r()):(Je.pause()&&(ut.paused=!ut.paused,Ft("pause").classList.toggle("hidden",!ut.paused)),ut.paused&&Je.confirm()&&(ut.paused=!1,Ft("pause").classList.add("hidden")),ut.paused&&Je.menu()?Od():Je.restart()&&(ut.paused=!1,Ft("pause").classList.add("hidden"),Xe?Vc(ut.trail+1):_r()));let i=!ut.paused&&ut.state!=="title"&&ut.state!=="result";if(_0(OS,Je.raw(BS),e,yo),i){let a=e*ut.timeScale;if(ut.state==="countdown"){ut.count-=a;let l=Math.ceil(ut.count-.6);Cs(ut.count>.6?l>0?String(l):"READY":"GO!",ut.count>.6?"warn":"go"),ut.count<=.6&&(ut.state="race")}else ut.state==="race"&&ut.raceT>1.2&&Ft("banner").textContent==="GO!"&&Cs("","");Oc+=a;let o=0;for(;Oc>=Cd&&o<40;)VS(Cd),Oc-=Cd,o++;o>=40&&(Oc=0),Re.finish&&ut.state==="race"&&(ut.state="done",ut.finishedAt=ut.raceT,Cs(`FINISHED  P${Wc().indexOf(Re)+1}`,"go")),ut.state==="done"&&(un.every(l=>l.finish)||ut.raceT-ut.finishedAt>15)&&ZS()}Xe||Pm(_i.gate,ut.state!=="countdown"&&ut.state!=="title",e),Km($n.position,ii.name==="LOW");for(let a of un)Jm(a.m,a.b,Nt(_e,a.b.x,a.b.z),n/1e3,e),i&&a.b&&vo.fromBike(a.b,a.c,e*ut.timeScale,_i.wear.dryOf(a.b));if(vo.update(e*ut.timeScale),Re.b){sn.update(Re.b,e,US(),Re.c||yo);let a=sn.riderOn;Re.m.root.visible=!a,Gc.update(Re.b,Nd,e,a&&i),window.__camProbe&&window.__camProbe($n,sn)}for(let a=0;a<un.length;a++)X0[a]=un[a].b;Xe?U0(_i,e*ut.timeScale,n/1e3,$n,i&&ut.state==="ride"?Re.b:null):Im(_i,e*ut.timeScale,n/1e3,$n,X0,Re.b,i&&(ut.state==="race"||ut.state==="done")),Is.render(Ps,$n),Re.b&&(Xe?XS(e):YS(),$S());let s=Xe&&Re.b?Math.max(0,1-Math.hypot(Re.b.x,Re.b.z)/90)*.7:void 0;nn.update({run:i&&ut.state!=="title"&&ut.state!=="result",state:ut.state,dt:e,time:n/1e3,T:_e,thr:yo.throttle,player:Re,others:Nd,camera:$n,riderCam:sn.riderOn,crowd:s}),u0(i),Je.endFrame();let r=performance.now()-t;ut.frames.push(r),ut.frames.length>600&&ut.frames.shift()}function Bd(n){if(Xe){let t=_o(_e,ut.trail);return n.b=ao(_e,0,0),Mo(_e,n.b,t.x,t.z,t.th),n.b}return n.b=ao(_e,_e.startS-1.2,Ud[n.k]),n.b}var ig=n=>n.land==="CRASH"?n.crashWhy==="FENCE"?"INTO THE FENCE! BACK ON IN A SEC":n.crashWhy==="TREE"?"INTO A TREE! BACK ON IN A SEC":n.crashWhy==="LOOPED"?"LOOPED OUT! BACK ON IN A SEC":n.crashWhy==="NO HANDS"?"HAND OFF THE BARS! BACK ON IN A SEC":n.crashWhy==="SIDEWAYS"?"LANDED SIDEWAYS! BACK ON IN A SEC":"CRASH! BACK ON IN A SEC":n.land==="ROUGH"?"ROUGH LANDING":"CLEAN",Id=0,q0="";function XS(n){let t=Re.b;Ft("speedNum").textContent=Math.round(t.v*3.6);let e=_e.trailAt(t.x,t.z),s=`${Math.hypot(t.x,t.z)<Pn+4?"THE PLAZA":e?`TRAIL ${e.tr.id}: ${e.tr.name}`:"OPEN GROUND"}|AIR ${(t.air?t.airT:ut.air).toFixed(1)} s \xB7 BEST ${ut.bestAir.toFixed(1)} s`;if(s!==q0){let[o,l]=s.split("|");Ft("parkWhere").textContent=o,Ft("parkAir").textContent=l,q0=s}let r=rg(t);sg(t),KS(t,r,n);let a=Ft("landTag");t.landT>0&&t.land?(a.textContent=ig(t),a.className=t.land.toLowerCase()):a.className="hidden",zc>0&&(zc-=n,zc<=0&&Ft("trailTag").classList.add("hidden")),Id-=n,Id<=0&&L.parkMinimap&&(Id=1/15,qS(t))}var xr=null;function qS(n){let t=Ft("minimap");if(!t)return;let e=t.clientWidth||170,i=t.clientHeight||146,s=Math.min(2,window.devicePixelRatio||1);t.width!==Math.round(e*s)&&(t.width=Math.round(e*s),t.height=Math.round(i*s),xr=null);let r=t.width,a=t.height,o=r/(zn.x1-zn.x0+20),l=a/(zn.z1-zn.z0+20),c=Math.min(o,l),h=y=>r/2+y*c,u=y=>a/2+y*c;if(!xr){xr=document.createElement("canvas"),xr.width=r,xr.height=a;let y=xr.getContext("2d");y.fillStyle="rgba(28,44,22,0.82)",y.beginPath(),y.roundRect(h(zn.x0),u(zn.z0),(zn.x1-zn.x0)*c,(zn.z1-zn.z0)*c,zn.r*c),y.fill(),y.strokeStyle="rgba(255,255,255,0.55)",y.lineWidth=1.2*s,y.stroke(),y.fillStyle="rgba(190,150,100,0.9)",y.beginPath(),y.arc(h(0),u(0),Math.max(3,Pn*c),0,7),y.fill();for(let v of _e.trails){y.lineCap="round",y.lineJoin="round",y.strokeStyle="rgba(255,255,255,0.65)",y.lineWidth=3.4*s,y.beginPath();for(let w=0;w<v.N;w+=6)w?y.lineTo(h(v.xs[w]),u(v.zs[w])):y.moveTo(h(v.xs[w]),u(v.zs[w]));y.stroke(),y.strokeStyle=v.col,y.lineWidth=2*s,y.stroke();let S=Math.round(14/v.ds),E=h(v.xs[S]),x=u(v.zs[S]);y.fillStyle="#f6c445",y.beginPath(),y.arc(E,x,5.5*s,0,7),y.fill(),y.fillStyle="#111",y.font=`bold ${8*s}px Helvetica Neue, Arial, sans-serif`,y.textAlign="center",y.textBaseline="middle",y.fillText(String(v.id),E,x+.5)}}let d=t.getContext("2d");d.clearRect(0,0,r,a),d.drawImage(xr,0,0);let f=n.air?n.velTh:n.th,p=h(n.x),M=u(n.z),g=Math.cos(f),m=-Math.sin(f),_=7*s;d.fillStyle="#ffcf33",d.strokeStyle="#111",d.lineWidth=1.2*s,d.beginPath(),d.moveTo(p+g*_,M+m*_),d.lineTo(p-g*_*.6-m*_*.55,M-m*_*.6+g*_*.55),d.lineTo(p-g*_*.6+m*_*.55,M-m*_*.6-g*_*.55),d.closePath(),d.fill(),d.stroke()}var Y0="";function YS(){let n=Re.b,t=Wc(),e=t.indexOf(Re)+1,i=t.map((a,o)=>`<div class="pRow${a.you?" me":""}"><span class="pNum">${o+1}</span><span class="chip" style="background:#${a.color.toString(16).padStart(6,"0")}"></span><span class="pName">${a.name}</span></div>`).join("");i!==Y0&&(Ft("posTable").innerHTML=i,Y0=i);let s=Math.min(Ld,Math.max(1,Re.laps.length+1));Ft("lapText").textContent=`LAP ${s}/${Ld}`,Ft("posText").textContent=`P${e} / ${un.length}`,Ft("timer").textContent=Dd(Re.finish||ut.raceT),Ft("speedNum").textContent=Math.round(n.v*3.6),rg(n),sg(n);let r=Ft("landTag");n.landT>0&&n.land?(r.textContent=ig(n),r.className=n.land.toLowerCase()):r.className="hidden"}var K0=!1,Pd=-1;function sg(n){let t=Ft("wheelieBar");if(!t)return;let e=n.wheelie>0&&!n.air&&!(n.crash>0);if(e!==K0&&(K0=e,t.classList.toggle("hidden",!e),Pd=-1),!e)return;let i=Math.round(n.wheelie*180/Math.PI);if(i===Pd)return;Pd=i;let s=Math.min(2,window.devicePixelRatio||1),r=t.clientWidth||260,a=t.clientHeight||44;t.width!==Math.round(r*s)&&(t.width=Math.round(r*s),t.height=Math.round(a*s));let o=t.getContext("2d"),l=t.width,c=t.height,h=75*Math.PI/180,u=10*s,d=l-10*s,f=_=>u+(d-u)*Math.min(1,Math.max(0,_/h));o.clearRect(0,0,l,c),o.fillStyle="rgba(12,14,18,0.6)",o.beginPath(),o.roundRect(0,0,l,c,8*s),o.fill();let p=22*s,M=12*s;o.fillStyle="#5a6270",o.fillRect(u,p,d-u,M),o.fillStyle="#e8a33a",o.fillRect(f(L.wheelieBal[1]),p,f(L.wheelieLoop)-f(L.wheelieBal[1]),M),o.fillStyle="#d63a2a",o.fillRect(f(L.wheelieLoop),p,d-f(L.wheelieLoop),M),o.fillStyle="#2fa84f",o.fillRect(f(L.wheelieBal[0]),p,f(L.wheelieBal[1])-f(L.wheelieBal[0]),M);let g=f(n.wheelie),m=n.wheelie>=L.wheelieBal[0]&&n.wheelie<=L.wheelieBal[1];o.fillStyle=n.wheelie>L.wheelieBal[1]?"#ff5040":"#fff",o.fillRect(g-3*s,p-4*s,6*s,M+8*s),o.fillStyle="#fff",o.font=`800 ${11*s}px Helvetica Neue, Arial, sans-serif`,o.textBaseline="top",o.textAlign="left",o.fillText(`WHEELIE ${Math.round(n.wheelie*180/Math.PI)}\xB0`,u,5*s),o.textAlign="right",o.fillStyle=m?"#7dff9a":n.wheelie>L.wheelieBal[1]?"#ff8070":"#d8dde6",o.fillText(m?"BALANCED":n.wheelie>L.wheelieBal[1]?"EASE OFF!":"LEAN BACK",d,5*s)}var kc=0,$0="",Z0="";function J0(n,t,e){let i=Ft("trickPop");i&&(i.innerHTML=`<div class="tpName">${n}</div><div class="tpPts">${t}</div>`,i.className=e,kc=2.2)}function KS(n,t,e){let i=l=>Math.round(l).toLocaleString("en-AU"),s=n.wheelie>0&&!n.air?`WHEELIE ${n.wheelieT.toFixed(1)} s &middot; ${Math.round(n.wheelieD)} m`:`BEST WHEELIE ${Math.round(hn.best.wheelie)} m`,r=`<div id="tbScore">TRICKS ${i(hn.total)}</div><div id="tbCombo">${hn.chain?`COMBO ${i(hn.chainPts)} &middot; NEXT TRICK x${Math.min(L.comboMax,1+L.comboStep*hn.chain)}`:"NO COMBO"}</div><div id="tbBest">BEST TRICK ${i(hn.best.trick)} &middot; ${s}</div>`;r!==$0&&(Ft("trickBox").innerHTML=r,$0=r);let a="";if(n.air&&!(n.crash>0)){let l=[];n.flip&&l.push(`${n.rot>0?"BACKFLIP":"FRONT FLIP"} ${(Math.abs(n.rot)/(2*Math.PI)).toFixed(1)}`),n.noHand>.9&&l.push("NO-HANDER"),a=l.join(" + ")}if(a!==Z0){let l=Ft("trickLive");l.textContent=a,l.classList.toggle("hidden",!a),Z0=a}let o=!!(n.air&&t&&n.noHand>0&&t.t<L.noHandWarn);Ft("grabWarn").classList.toggle("hidden",!o),kc>0&&(kc-=e,kc<=0&&(Ft("trickPop").className="hidden"))}function rg(n){let t=Ft("airMeter"),e=null;if(n.air&&n.airT>.15){t.classList.remove("hidden"),e=window.__MX.predict(n);let i=n.flip?HS(n.pitch-e.pitch):n.pitch-e.pitch,s=Math.max(-1,Math.min(1,i/L.landCrash));Ft("airMark").style.left=`${50+s*48}%`,Ft("airMark").className=Math.abs(i)<L.landSmooth?"ok":Math.abs(i)<L.landCrash?"warn":"bad",Ft("airHint").textContent=i>L.landSmooth?"NOSE DOWN":i<-L.landSmooth?"NOSE UP":"GOOD";let r=Eu(n),a=Ft("airSide");a.textContent=r<L.landSideSmooth?"BIKE STRAIGHT":r<1?"STRAIGHTEN UP":"TOO SIDEWAYS",a.className=r<L.landSideSmooth?"":r<1?"warn":"bad"}else t.classList.add("hidden");return e}var Bc=[];function $S(){let n=window.innerWidth,t=window.innerHeight,e=Math.min(1,Math.max(.5,t/720));Bc.length=0;for(let s of un){let r=s.b;Rs.set(r.x,r.y+2.25,r.z);let a=$n.position.distanceTo(Rs);if(Rs.project($n),!(Rs.z<1&&a<L.tagMaxDist&&Math.abs(Rs.x)<1.1&&Math.abs(Rs.y)<1.1&&!(s.you&&(sn.riderOn||a<9)))){s.tag.style.display="none",s.tagShow=0;continue}(s.tag.style.display==="none"||!s.tagW)&&(s.tag.style.display="",s.tagW=s.tag.offsetWidth||90,s.tagH=s.tag.offsetHeight||20),Bc.push({r:s,d:a,x:(Rs.x*.5+.5)*n,y:(-Rs.y*.5+.5)*t,s:Math.max(L.tagMinScale,Math.min(1,L.tagNear/a))*e})}Bc.sort((s,r)=>s.d-r.d);let i=[];for(let s of Bc){let r=s.s,a=s.d>L.tagMaxDist-15?Math.max(0,(L.tagMaxDist-s.d)/15):1,o=u=>({x0:s.x-s.r.tagW*u/2-2,x1:s.x+s.r.tagW*u/2+2,y0:s.y-s.r.tagH*u-2,y1:s.y+2}),l=u=>i.some(d=>u.x0<d.x1&&u.x1>d.x0&&u.y0<d.y1&&u.y1>d.y0),c=o(r),h=!0;l(c)&&(r*=L.tagBehindScale,a=Math.min(a,L.tagBehindAlpha),c=o(r),h=!1),i.push(c),s.r.tagFull=h,s.r.tagRect=c,s.r.tagShow=a,s.r.tag.style.transform=`translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px) translate(-50%, -100%) scale(${r.toFixed(3)})`,s.r.tag.style.opacity=a.toFixed(2),s.r.tag.style.zIndex=String(100-Math.round(s.d))}}function zd(){Ft("camTag").innerHTML=Xe?`FREE RIDE &middot; ${ha[sn.mode]} CAM &middot; C / Y: CAMERA &middot; SHIFT / LB: LEAN BACK &middot; H / B: NO-HANDER &middot; R / X: PLAZA &middot; P: PAUSE`:`${ha[sn.mode]} CAM &middot; C / Y: CAMERA &middot; SHIFT / LB: WHEELIE &middot; P: PAUSE &middot; R: RESTART &middot; MX MAYHEM`}zd();function ZS(){ut.state="result";let t=Wc().map((i,s)=>{let r=i.laps.length?Math.min(...i.laps):0,a=i.finish?Dd(i.finish):"DNF";return`<tr class="${i.you?"me":""}"><td>${s+1}</td><td><span class="chip" style="background:#${i.color.toString(16).padStart(6,"0")}"></span>${i.name}</td><td>${a}</td><td>${r?Dd(r):"-"}</td><td>${i.b.stats.crashes}</td></tr>`}).join("");Ft("resTable").innerHTML=`<tr><th>POS</th><th>RIDER</th><th>TIME</th><th>BEST LAP</th><th>CRASHES</th></tr>${t}`;let e=Re.b.stats;Ft("resSub").textContent=`Your landings: ${e.clean} clean, ${e.rough} rough, ${e.crashes} crash${e.crashes===1?"":"es"}. Longest air ${e.maxAir.toFixed(1)} s.`,Ft("result").classList.remove("hidden"),Ft("hud").classList.add("hidden"),Cs("","");for(let i of un)i.tag.style.display="none"}Bd(Re);for(let n of un)n.b||Bd(n);Ft("title").classList.remove("hidden");Ft("startBtn").addEventListener("click",()=>{nn.start(),Hc("race")});Ft("freeBtn").addEventListener("click",()=>{nn.start(),Hc("park")});Ft("menuBtn").addEventListener("click",()=>Od());Ft("startBtn").classList.toggle("alt",Xe);Ft("freeBtn").classList.toggle("alt",!Xe);Xe&&(Ft("startBtn").innerHTML="RACE <small>(F / B / tap)</small>",Ft("freeBtn").innerHTML="FREE RIDE <small>(Enter / A / tap)</small>");Ft("modeTip").textContent=Xe?"Free ride: one open park, six trails, no clock. Ride anywhere; R takes you back to the plaza facing the next trail.":"Race: four riders, three laps, one gate drop. Or pick FREE RIDE to practise jumps in the open park.";Ft("againBtn").addEventListener("click",()=>{nn.start(),_r()});Ft("resumeBtn").addEventListener("click",()=>{ut.paused=!1,Ft("pause").classList.add("hidden")});Ft("qualTag").textContent=`GRAPHICS: ${ii.name} (G)`;function kd(){for(let n of document.querySelectorAll(".engBtn"))n.textContent=`ENGINE: ${nn.kind==="4T"?"FOUR-STROKE 450":"TWO-STROKE"} (V)`;for(let n of document.querySelectorAll(".sndBtn"))n.textContent=`SOUND: ${Ye.muted?"OFF":"ON"} (N)`}function ag(){nn.setKind(nn.kind==="4T"?"2T":"4T"),Ye.engine=nn.kind,mr(Ye),kd()}function og(){Ye.muted=!Ye.muted,nn.setMuted(Ye.muted),mr(Ye),kd()}for(let n of document.querySelectorAll(".engBtn"))n.addEventListener("click",()=>{nn.start(),ag()});for(let n of document.querySelectorAll(".sndBtn"))n.addEventListener("click",()=>{nn.start(),og()});kd();Ft("qualTag").addEventListener("click",()=>{Ye.q=(Ye.q+1)%xo.length,mr(Ye),location.reload()});window.__MX={T:_e,riders:un,G:ut,cam:sn,TUNE:L,renderer:Is,scene:Ps,camera:$n,Q:ii,input:Je,audio:nn,world:_i,lens:Gc,settings:Ye,realBikes:FS,setCam:n=>{sn.mode=n,sn.snap=!0,Ye.cam=n,mr(Ye),zd()},predict:n=>la(_e,n),start:()=>_r(),mode:Q0,park:Xe,toTitle:()=>Od(),ride:n=>Vc(n),plazaSpot:n=>_o(_e,n),placeAt:(n,t,e,i)=>Mo(_e,n,t,e,i),force:n=>Je.force(n),tricks:hn,get state(){return ut.state},get player(){return Re.b},standings:()=>Wc().map(n=>n.name)};window.__mxBooted=!0;DS&&(nn.start(),_r());requestAnimationFrame(ng);
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
